(()=>{var N0=0,Ju=1,D0=2;var wr=1,U0=2,go=3,rr=0,di=1,_s=2,Tr=0,xo=1,Ku=2,ju=3,Qu=4,F0=5;var Ar=100,O0=101,B0=102,z0=103,k0=104,G0=200,V0=201,H0=202,W0=203,ef=204,tf=205,X0=206,q0=207,Y0=208,Z0=209,$0=210,J0=211,K0=212,j0=213,Q0=214,Kl=0,jl=1,Ql=2,eo=3,ec=4,tc=5,nc=6,ic=7,Fc=0,ep=1,tp=2,ys=0,nf=1,sf=2,rf=3,of=4,af=5,lf=6,cf=7;var hf=300,Er=301,_o=302,Oc=303,Bc=304,sc=1e3,hs=1001,rc=1002,Hn=1003,np=1004;var Ha=1005;var hi=1006,zc=1007;var Bs=1008;var yi=1009,uf=1010,ff=1011,yo=1012,kc=1013,es=1014,ki=1015,ts=1016,Gc=1017,Vc=1018,Rr=1020,df=35902,pf=35899,mf=1021,gf=1022,ns=1023,Ns=1026,zs=1027,Hc=1028,Wc=1029,or=1030,Xc=1031;var qc=1033,Wa=33776,Xa=33777,qa=33778,Ya=33779,Yc=35840,Zc=35841,$c=35842,Jc=35843,Kc=36196,jc=37492,Qc=37496,eh=37488,th=37489,Za=37490,nh=37491,ih=37808,sh=37809,rh=37810,oh=37811,ah=37812,lh=37813,ch=37814,hh=37815,uh=37816,fh=37817,dh=37818,ph=37819,mh=37820,gh=37821,xh=36492,_h=36494,yh=36495,vh=36283,Mh=36284,$a=36285,Sh=36286;var la=2300,oc=2301,$l=2302,Bu=2303,zu=2400,ku=2401,Gu=2402;var ip=3200;var bh=0,sp=1,ks="",ci="srgb",ca="srgb-linear",ha="linear",Zt="srgb";var Jl=7680;var rp=519,op=512,ap=513,lp=514,xf=515,cp=516,hp=517,_f=518,yf=519,up=35044,vf=35048;var Mf="300 es",Bi=2e3,to=2001;function H1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function W1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fp(){let i=ua("canvas");return i.style.display="block",i}var jd={},no=null;function Sf(...i){let e="THREE."+i.shift();no?no("log",e,...i):console.log(e,...i)}function dp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ot(...i){i=dp(i);let e="THREE."+i.shift();if(no)no("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ht(...i){i=dp(i);let e="THREE."+i.shift();if(no)no("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ra(...i){let e=i.join(" ");e in jd||(jd[e]=!0,ot(...i))}function pp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var mp={[Kl]:Kl,[Ql]:nc,[ec]:ec,[eo]:tc,[jl]:jl,[nc]:Ql,[ic]:ic,[tc]:eo},us=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fu=Math.PI/180,ac=180/Math.PI;function vo(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ei[i&255]+ei[i>>8&255]+ei[i>>16&255]+ei[i>>24&255]+"-"+ei[e&255]+ei[e>>8&255]+"-"+ei[e>>16&15|64]+ei[e>>24&255]+"-"+ei[t&63|128]+ei[t>>8&255]+"-"+ei[t>>16&255]+ei[t>>24&255]+ei[n&255]+ei[n>>8&255]+ei[n>>16&255]+ei[n>>24&255]).toLowerCase()}function It(i,e,t){return Math.max(e,Math.min(t,i))}function X1(i,e){return(i%e+e)%e}function du(i,e,t){return(1-t)*i+t*e}function gp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function bf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function q1(i,e){if(e.constructor===Float32Array)return i;let t=bf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Y1(i,e){if(e.constructor===Float32Array)return i;let t=bf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ce=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fs=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],x=r[o+2],_=r[o+3];if(u!==_||l!==f||c!==d||h!==x){let m=l*f+c*d+h*x+u*_;m<0&&(f=-f,d=-d,x=-x,_=-_,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);g=Math.sin(g*y)/S,a=Math.sin(a*y)/S,l=l*g+f*a,c=c*g+d*a,h=h*g+x*a,u=u*g+_*a}else{l=l*g+f*a,c=c*g+d*a,h=h*g+x*a,u=u*g+_*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],x=r[o+3];return e[t]=a*x+h*u+l*d-c*f,e[t+1]=l*x+h*f+c*u-a*d,e[t+2]=c*x+h*d+a*f-l*u,e[t+3]=h*x-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),x=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u-f*d*x;break;case"YXZ":this._x=f*h*u+c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u+f*d*x;break;case"ZXY":this._x=f*h*u-c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u-f*d*x;break;case"ZYX":this._x=f*h*u-c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u+f*d*x;break;case"YZX":this._x=f*h*u+c*d*x,this._y=c*d*u+f*h*x,this._z=c*h*x-f*d*u,this._w=c*h*u-f*d*x;break;case"XZY":this._x=f*h*u-c*d*x,this._y=c*d*u-f*h*x,this._z=c*h*x+f*d*u,this._w=c*h*u+f*d*x;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(It(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Qd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Qd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return pu.copy(this).projectOnVector(e),this.sub(pu)}reflect(e){return this.sub(pu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(It(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pu=new z,Qd=new fs,ut=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],x=n[8],_=s[0],m=s[3],g=s[6],y=s[1],S=s[4],M=s[7],A=s[2],E=s[5],v=s[8];return r[0]=o*_+a*y+l*A,r[3]=o*m+a*S+l*E,r[6]=o*g+a*M+l*v,r[1]=c*_+h*y+u*A,r[4]=c*m+h*S+u*E,r[7]=c*g+h*M+u*v,r[2]=f*_+d*y+x*A,r[5]=f*m+d*S+x*E,r[8]=f*g+d*M+x*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,x=t*u+n*f+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ra("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mu.makeScale(e,t)),this}rotate(e){return ra("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mu.makeRotation(-e)),this}translate(e,t){return ra("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mu=new ut,e0=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),t0=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Z1(){let i={enabled:!0,workingColorSpace:ca,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Zt&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Zt&&(s.r=Qr(s.r),s.g=Qr(s.g),s.b=Qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ks?ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ca]:{primaries:e,whitePoint:n,transfer:ha,toXYZ:e0,fromXYZ:t0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ci},outputColorSpaceConfig:{drawingBufferColorSpace:ci}},[ci]:{primaries:e,whitePoint:n,transfer:Zt,toXYZ:e0,fromXYZ:t0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ci}}}),i}var Ut=Z1();function Ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zr,lc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zr===void 0&&(zr=ua("canvas")),zr.width=e.width,zr.height=e.height;let s=zr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=zr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ua("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ls(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ls(t[n]/255)*255):t[n]=Ls(t[n]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$1=0,io=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$1++}),this.uuid=vo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(gu(s[o].image)):r.push(gu(s[o]))}else r=gu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function gu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?lc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}var J1=0,xu=new z,ui=class i extends us{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hs,s=hs,r=hi,o=Bs,a=ns,l=yi,c=i.DEFAULT_ANISOTROPY,h=ks){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:J1++}),this.uuid=vo(),this.name="",this.source=new io(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ce(0,0),this.repeat=new Ce(1,1),this.center=new Ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xu).x}get height(){return this.source.getSize(xu).y}get depth(){return this.source.getSize(xu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==hf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case sc:e.x=e.x-Math.floor(e.x);break;case hs:e.x=e.x<0?0:1;break;case rc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case sc:e.y=e.y-Math.floor(e.y);break;case hs:e.y=e.y<0?0:1;break;case rc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ui.DEFAULT_IMAGE=null;ui.DEFAULT_MAPPING=hf;ui.DEFAULT_ANISOTROPY=1;var cn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],x=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(x+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(d+1)/2,A=(g+1)/2,E=(h+f)/4,v=(u+_)/4,T=(x+m)/4;return S>M&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=v/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=T/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=v/r,s=T/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-x)*(m-x)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-x)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=It(this.x,e.x,t.x),this.y=It(this.y,e.y,t.y),this.z=It(this.z,e.z,t.z),this.w=It(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=It(this.x,e,t),this.y=It(this.y,e,t),this.z=It(this.z,e,t),this.w=It(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(It(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cc=class extends us{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new cn(0,0,e,t),this.scissorTest=!1,this.viewport=new cn(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ui({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:hi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new io(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fi=class extends cc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fa=class extends ui{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var hc=class extends ui{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Hn,this.minFilter=Hn,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Gt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,x,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,x,_,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,x,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=x,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/kr.setFromMatrixColumn(e,0).length(),r=1/kr.setFromMatrixColumn(e,1).length(),o=1/kr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,x=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+x*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=x+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,x=c*h,_=c*u;t[0]=f+_*a,t[4]=x*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-x,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,x=c*h,_=c*u;t[0]=f-_*a,t[4]=-o*u,t[8]=x+d*a,t[1]=d+x*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,x=a*h,_=a*u;t[0]=l*h,t[4]=x*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,x=a*l,_=a*c;t[0]=l*h,t[4]=_-f*u,t[8]=x*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+x,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*l,d=o*c,x=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-x,t[2]=x*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(K1,e,j1)}lookAt(e,t,n){let s=this.elements;return Ti.subVectors(e,t),Ti.lengthSq()===0&&(Ti.z=1),Ti.normalize(),Js.crossVectors(n,Ti),Js.lengthSq()===0&&(Math.abs(n.z)===1?Ti.x+=1e-4:Ti.z+=1e-4,Ti.normalize(),Js.crossVectors(n,Ti)),Js.normalize(),wl.crossVectors(Ti,Js),s[0]=Js.x,s[4]=wl.x,s[8]=Ti.x,s[1]=Js.y,s[5]=wl.y,s[9]=Ti.y,s[2]=Js.z,s[6]=wl.z,s[10]=Ti.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],x=n[2],_=n[6],m=n[10],g=n[14],y=n[3],S=n[7],M=n[11],A=n[15],E=s[0],v=s[4],T=s[8],N=s[12],P=s[1],R=s[5],F=s[9],Z=s[13],D=s[2],G=s[6],K=s[10],Y=s[14],ue=s[3],j=s[7],le=s[11],he=s[15];return r[0]=o*E+a*P+l*D+c*ue,r[4]=o*v+a*R+l*G+c*j,r[8]=o*T+a*F+l*K+c*le,r[12]=o*N+a*Z+l*Y+c*he,r[1]=h*E+u*P+f*D+d*ue,r[5]=h*v+u*R+f*G+d*j,r[9]=h*T+u*F+f*K+d*le,r[13]=h*N+u*Z+f*Y+d*he,r[2]=x*E+_*P+m*D+g*ue,r[6]=x*v+_*R+m*G+g*j,r[10]=x*T+_*F+m*K+g*le,r[14]=x*N+_*Z+m*Y+g*he,r[3]=y*E+S*P+M*D+A*ue,r[7]=y*v+S*R+M*G+A*j,r[11]=y*T+S*F+M*K+A*le,r[15]=y*N+S*Z+M*Y+A*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],x=e[3],_=e[7],m=e[11],g=e[15],y=l*d-c*f,S=a*d-c*u,M=a*f-l*u,A=o*d-c*h,E=o*f-l*h,v=o*u-a*h;return t*(_*y-m*S+g*M)-n*(x*y-m*A+g*E)+s*(x*S-_*A+g*v)-r*(x*M-_*E+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],x=e[12],_=e[13],m=e[14],g=e[15],y=t*a-n*o,S=t*l-s*o,M=t*c-r*o,A=n*l-s*a,E=n*c-r*a,v=s*c-r*l,T=h*_-u*x,N=h*m-f*x,P=h*g-d*x,R=u*m-f*_,F=u*g-d*_,Z=f*g-d*m,D=y*Z-S*F+M*R+A*P-E*N+v*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/D;return e[0]=(a*Z-l*F+c*R)*G,e[1]=(s*F-n*Z-r*R)*G,e[2]=(_*v-m*E+g*A)*G,e[3]=(f*E-u*v-d*A)*G,e[4]=(l*P-o*Z-c*N)*G,e[5]=(t*Z-s*P+r*N)*G,e[6]=(m*M-x*v-g*S)*G,e[7]=(h*v-f*M+d*S)*G,e[8]=(o*F-a*P+c*T)*G,e[9]=(n*P-t*F-r*T)*G,e[10]=(x*E-_*M+g*y)*G,e[11]=(u*M-h*E-d*y)*G,e[12]=(a*N-o*R-l*T)*G,e[13]=(t*R-n*N+s*T)*G,e[14]=(_*S-x*A-m*y)*G,e[15]=(h*A-u*S+f*y)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,x=r*u,_=o*h,m=o*u,g=a*u,y=l*c,S=l*h,M=l*u,A=n.x,E=n.y,v=n.z;return s[0]=(1-(_+g))*A,s[1]=(d+M)*A,s[2]=(x-S)*A,s[3]=0,s[4]=(d-M)*E,s[5]=(1-(f+g))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(x+S)*v,s[9]=(m-y)*v,s[10]=(1-(f+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=kr.set(s[0],s[1],s[2]).length(),a=kr.set(s[4],s[5],s[6]).length(),l=kr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ji.copy(this);let c=1/o,h=1/a,u=1/l;return Ji.elements[0]*=c,Ji.elements[1]*=c,Ji.elements[2]*=c,Ji.elements[4]*=h,Ji.elements[5]*=h,Ji.elements[6]*=h,Ji.elements[8]*=u,Ji.elements[9]*=u,Ji.elements[10]*=u,t.setFromRotationMatrix(Ji),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Bi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),x,_;if(l)x=r/(o-r),_=o*r/(o-r);else if(a===Bi)x=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===to)x=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Bi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),x,_;if(l)x=1/(o-r),_=o/(o-r);else if(a===Bi)x=-2/(o-r),_=-(o+r)/(o-r);else if(a===to)x=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},kr=new z,Ji=new Gt,K1=new z(0,0,0),j1=new z(1,1,1),Js=new z,wl=new z,Ti=new z,n0=new Gt,i0=new fs,Ds=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(It(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-It(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(It(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-It(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(It(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-It(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return n0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(n0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return i0.setFromEuler(this),this.setFromQuaternion(i0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ds.DEFAULT_ORDER="XYZ";var da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Q1=0,s0=new z,Gr=new fs,As=new Gt,Tl=new z,Ko=new z,eg=new z,tg=new fs,r0=new z(1,0,0),o0=new z(0,1,0),a0=new z(0,0,1),l0={type:"added"},ng={type:"removed"},Vr={type:"childadded",child:null},_u={type:"childremoved",child:null},Zn=class i extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=vo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Ds,n=new fs,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Gt},normalMatrix:{value:new ut}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.multiply(Gr),this}rotateOnWorldAxis(e,t){return Gr.setFromAxisAngle(e,t),this.quaternion.premultiply(Gr),this}rotateX(e){return this.rotateOnAxis(r0,e)}rotateY(e){return this.rotateOnAxis(o0,e)}rotateZ(e){return this.rotateOnAxis(a0,e)}translateOnAxis(e,t){return s0.copy(e).applyQuaternion(this.quaternion),this.position.add(s0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(r0,e)}translateY(e){return this.translateOnAxis(o0,e)}translateZ(e){return this.translateOnAxis(a0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(As.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tl.copy(e):Tl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?As.lookAt(Ko,Tl,this.up):As.lookAt(Tl,Ko,this.up),this.quaternion.setFromRotationMatrix(As),s&&(As.extractRotation(s.matrixWorld),Gr.setFromRotationMatrix(As),this.quaternion.premultiply(Gr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(l0),Vr.child=e,this.dispatchEvent(Vr),Vr.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ng),_u.child=e,this.dispatchEvent(_u),_u.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),As.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),As.multiply(e.parent.matrixWorld)),e.applyMatrix4(As),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(l0),Vr.child=e,this.dispatchEvent(Vr),Vr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,e,eg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,tg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Zn.DEFAULT_UP=new z(0,1,0);Zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ps=class extends Zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ig={type:"move"},so=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ps,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ps,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ps,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,x=.005;c.inputState.pinching&&f>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ig)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ps;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ks={h:0,s:0,l:0},Al={h:0,s:0,l:0};function yu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var _t=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ci){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ut.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ut.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ut.workingColorSpace){if(e=X1(e,1),t=It(t,0,1),n=It(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=yu(o,r,e+1/3),this.g=yu(o,r,e),this.b=yu(o,r,e-1/3)}return Ut.colorSpaceToWorking(this,s),this}setStyle(e,t=ci){function n(r){r!==void 0&&parseFloat(r)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ci){let n=xp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ci){return Ut.workingToColorSpace(ti.copy(this),e),Math.round(It(ti.r*255,0,255))*65536+Math.round(It(ti.g*255,0,255))*256+Math.round(It(ti.b*255,0,255))}getHexString(e=ci){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ut.workingColorSpace){Ut.workingToColorSpace(ti.copy(this),t);let n=ti.r,s=ti.g,r=ti.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ut.workingColorSpace){return Ut.workingToColorSpace(ti.copy(this),t),e.r=ti.r,e.g=ti.g,e.b=ti.b,e}getStyle(e=ci){Ut.workingToColorSpace(ti.copy(this),e);let t=ti.r,n=ti.g,s=ti.b;return e!==ci?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ks),this.setHSL(Ks.h+e,Ks.s+t,Ks.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ks),e.getHSL(Al);let n=du(Ks.h,Al.h,t),s=du(Ks.s,Al.s,t),r=du(Ks.l,Al.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ti=new _t;_t.NAMES=xp;var pa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new _t(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ma=class extends Zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ds,this.environmentIntensity=1,this.environmentRotation=new Ds,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ki=new z,Es=new z,vu=new z,Rs=new z,Hr=new z,Wr=new z,c0=new z,Mu=new z,Su=new z,bu=new z,wu=new cn,Tu=new cn,Au=new cn,tr=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ki.subVectors(e,t),s.cross(Ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ki.subVectors(s,t),Es.subVectors(n,t),vu.subVectors(e,t);let o=Ki.dot(Ki),a=Ki.dot(Es),l=Ki.dot(vu),c=Es.dot(Es),h=Es.dot(vu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,x=(o*h-a*l)*f;return r.set(1-d-x,x,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Rs)===null?!1:Rs.x>=0&&Rs.y>=0&&Rs.x+Rs.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Rs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Rs.x),l.addScaledVector(o,Rs.y),l.addScaledVector(a,Rs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return wu.setScalar(0),Tu.setScalar(0),Au.setScalar(0),wu.fromBufferAttribute(e,t),Tu.fromBufferAttribute(e,n),Au.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(wu,r.x),o.addScaledVector(Tu,r.y),o.addScaledVector(Au,r.z),o}static isFrontFacing(e,t,n,s){return Ki.subVectors(n,t),Es.subVectors(e,t),Ki.cross(Es).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ki.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),Ki.cross(Es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Hr.subVectors(s,n),Wr.subVectors(r,n),Mu.subVectors(e,n);let l=Hr.dot(Mu),c=Wr.dot(Mu);if(l<=0&&c<=0)return t.copy(n);Su.subVectors(e,s);let h=Hr.dot(Su),u=Wr.dot(Su);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Hr,o);bu.subVectors(e,r);let d=Hr.dot(bu),x=Wr.dot(bu);if(x>=0&&d<=x)return t.copy(r);let _=d*c-l*x;if(_<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(Wr,a);let m=h*x-d*u;if(m<=0&&u-h>=0&&d-x>=0)return c0.subVectors(r,s),a=(u-h)/(u-h+(d-x)),t.copy(s).addScaledVector(c0,a);let g=1/(m+_+f);return o=_*g,a=f*g,t.copy(n).addScaledVector(Hr,o).addScaledVector(Wr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ds=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ji):ji.fromBufferAttribute(r,o),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),El.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),El.copy(n.boundingBox)),El.applyMatrix4(e.matrixWorld),this.union(El)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jo),Rl.subVectors(this.max,jo),Xr.subVectors(e.a,jo),qr.subVectors(e.b,jo),Yr.subVectors(e.c,jo),js.subVectors(qr,Xr),Qs.subVectors(Yr,qr),_r.subVectors(Xr,Yr);let t=[0,-js.z,js.y,0,-Qs.z,Qs.y,0,-_r.z,_r.y,js.z,0,-js.x,Qs.z,0,-Qs.x,_r.z,0,-_r.x,-js.y,js.x,0,-Qs.y,Qs.x,0,-_r.y,_r.x,0];return!Eu(t,Xr,qr,Yr,Rl)||(t=[1,0,0,0,1,0,0,0,1],!Eu(t,Xr,qr,Yr,Rl))?!1:(Cl.crossVectors(js,Qs),t=[Cl.x,Cl.y,Cl.z],Eu(t,Xr,qr,Yr,Rl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Cs=[new z,new z,new z,new z,new z,new z,new z,new z],ji=new z,El=new ds,Xr=new z,qr=new z,Yr=new z,js=new z,Qs=new z,_r=new z,jo=new z,Rl=new z,Cl=new z,yr=new z;function Eu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){yr.fromArray(i,r);let a=s.x*Math.abs(yr.x)+s.y*Math.abs(yr.y)+s.z*Math.abs(yr.z),l=e.dot(yr),c=t.dot(yr),h=n.dot(yr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Dn=new z,Il=new Ce,sg=0,Ri=class extends us{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=up,this.updateRanges=[],this.gpuType=ki,this.version=0,this._normalizationScale=e!==void 0?bf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Il.fromBufferAttribute(this,t),Il.applyMatrix3(e),this.setXY(t,Il.x,Il.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix3(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):q1(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Y1(e,this.array)}};var ga=class extends Ri{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xa=class extends Ri{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var $t=class extends Ri{constructor(e,t,n){super(new Float32Array(e),t,n)}},rg=new ds,Qo=new z,Ru=new z,Qi=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):rg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qo.subVectors(e,this.center);let t=Qo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ru.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qo.copy(e.center).add(Ru)),this.expandByPoint(Qo.copy(e.center).sub(Ru))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},og=0,Oi=new Gt,Cu=new Zn,Zr=new z,Ai=new ds,ea=new ds,Vn=new z,$n=class i extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=vo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(H1(e)?xa:ga)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Oi.makeRotationFromQuaternion(e),this.applyMatrix4(Oi),this}rotateX(e){return Oi.makeRotationX(e),this.applyMatrix4(Oi),this}rotateY(e){return Oi.makeRotationY(e),this.applyMatrix4(Oi),this}rotateZ(e){return Oi.makeRotationZ(e),this.applyMatrix4(Oi),this}translate(e,t,n){return Oi.makeTranslation(e,t,n),this.applyMatrix4(Oi),this}scale(e,t,n){return Oi.makeScale(e,t,n),this.applyMatrix4(Oi),this}lookAt(e){return Cu.lookAt(e),Cu.updateMatrix(),this.applyMatrix4(Cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ai.setFromBufferAttribute(r),this.morphTargetsRelative?(Vn.addVectors(this.boundingBox.min,Ai.min),this.boundingBox.expandByPoint(Vn),Vn.addVectors(this.boundingBox.max,Ai.max),this.boundingBox.expandByPoint(Vn)):(this.boundingBox.expandByPoint(Ai.min),this.boundingBox.expandByPoint(Ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(Ai.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ea.setFromBufferAttribute(a),this.morphTargetsRelative?(Vn.addVectors(Ai.min,ea.min),Ai.expandByPoint(Vn),Vn.addVectors(Ai.max,ea.max),Ai.expandByPoint(Vn)):(Ai.expandByPoint(ea.min),Ai.expandByPoint(ea.max))}Ai.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Vn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Vn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Vn.fromBufferAttribute(a,c),l&&(Zr.fromBufferAttribute(e,c),Vn.add(Zr)),s=Math.max(s,n.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ri(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)a[N]=new z,l[N]=new z;let h=new z,u=new z,f=new z,d=new Ce,x=new Ce,_=new Ce,m=new z,g=new z;function y(N,P,R){c[N]=c[P]=c[R]=1,h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,R),d.fromBufferAttribute(r,N),x.fromBufferAttribute(r,P),_.fromBufferAttribute(r,R),u.sub(h),f.sub(h),x.sub(d),_.sub(d);let F=1/(x.x*_.y-_.x*x.y);isFinite(F)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(f,-x.y).multiplyScalar(F),g.copy(f).multiplyScalar(x.x).addScaledVector(u,-_.x).multiplyScalar(F),a[N].add(m),a[P].add(m),a[R].add(m),l[N].add(g),l[P].add(g),l[R].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let N=0,P=S.length;N<P;++N){let R=S[N],F=R.start,Z=R.count;for(let D=F,G=F+Z;D<G;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let M=new z,A=new z,E=new z,v=new z;function T(N){E.fromBufferAttribute(s,N),v.copy(E);let P=a[N];M.copy(P),M.sub(E.multiplyScalar(E.dot(P))).normalize(),A.crossVectors(v,P);let F=A.dot(l[N])<0?-1:1;o.setXYZW(N,M.x,M.y,M.z,F)}for(let N=0,P=n.count;N<P;++N)c[N]&&T(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ri(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,l=new z,c=new z,h=new z,u=new z;if(e)for(let f=0,d=e.count;f<d;f+=3){let x=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,x),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vn.fromBufferAttribute(e,t),Vn.normalize(),e.setXYZ(t,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,x=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let g=0;g<h;g++)f[x++]=c[d++]}return new Ri(f,h,u)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Iu=new z,ag=new z,lg=new ut,Ei=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Iu.subVectors(n,t).cross(ag.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Iu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lg.getNormalMatrix(e),s=this.coplanarPoint(Iu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},cg=0,Us=class extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=vo(),this.name="",this.type="Material",this.blending=xo,this.side=rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ef,this.blendDst=tf,this.blendEquation=Ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _t(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jl,this.stencilZFail=Jl,this.stencilZPass=Jl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new _t().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ei().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Is=new z,Pu=new z,Pl=new z,Ll=new z,_a=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Is.copy(this.origin).addScaledVector(this.direction,t),Is.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Pu.copy(e).add(t).multiplyScalar(.5),Pl.copy(t).sub(e).normalize(),Ll.copy(this.origin).sub(Pu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Pl),a=Ll.dot(this.direction),l=-Ll.dot(Pl),c=Ll.lengthSq(),h=Math.abs(1-o*o),u,f,d,x;if(h>0)if(u=o*l-a,f=o*a-l,x=r*h,u>=0)if(f>=-x)if(f<=x){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-x?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=x?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Pu).addScaledVector(Pl,f),d}intersectSphere(e,t){if(e.radius<0)return null;Is.subVectors(e.center,this.origin);let n=Is.dot(this.direction),s=Is.dot(Is)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Is)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,x=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=n.x-o.x,y=n.y-o.y,S=n.z-o.z,M=Math.abs(l),A=Math.abs(c),E=Math.abs(h),v,T,N,P,R,F,Z,D,G,K,Y,ue;if(M>=A&&M>=E?(N=l,F=u,G=x,ue=g,l>=0?(v=c,T=h,P=f,R=d,Z=_,D=m,K=y,Y=S):(v=h,T=c,P=d,R=f,Z=m,D=_,K=S,Y=y)):A>=E?(N=c,F=f,G=_,ue=y,c>=0?(v=h,T=l,P=d,R=u,Z=m,D=x,K=S,Y=g):(v=l,T=h,P=u,R=d,Z=x,D=m,K=g,Y=S)):(N=h,F=d,G=m,ue=S,h>=0?(v=l,T=c,P=u,R=f,Z=x,D=_,K=g,Y=y):(v=c,T=l,P=f,R=u,Z=_,D=x,K=y,Y=g)),N===0)return null;let j=v/N,le=T/N,he=1/N,Le=P-j*F,Je=R-le*F,Q=Z-j*G,Re=D-le*G,Ge=K-j*ue,nt=Y-le*ue,De=Ge*Re-nt*Q,it=Le*nt-Je*Ge,un=Q*Je-Re*Le;if(s){if(De<0||it<0||un<0)return null}else if((De<0||it<0||un<0)&&(De>0||it>0||un>0))return null;let lt=De+it+un;if(lt===0)return null;let Tt=he*(De*F+it*G+un*ue);return(lt>0?Tt<0:Tt>0)?null:this.at(Tt/lt,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ps=class extends Us{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ds,this.combine=Fc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},h0=new Gt,vr=new _a,Nl=new Qi,u0=new z,Dl=new z,Ul=new z,Fl=new z,Lu=new z,Ol=new z,f0=new z,Bl=new z,ni=class extends Zn{constructor(e=new $n,t=new ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ol.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Lu.fromBufferAttribute(u,e),o?Ol.addScaledVector(Lu,h):Ol.addScaledVector(Lu.sub(t),h))}t.add(Ol)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nl.copy(n.boundingSphere),Nl.applyMatrix4(r),vr.copy(e.ray).recast(e.near),!(Nl.containsPoint(vr.origin)===!1&&(vr.intersectSphere(Nl,u0)===null||vr.origin.distanceToSquared(u0)>(e.far-e.near)**2))&&(h0.copy(r).invert(),vr.copy(e.ray).applyMatrix4(h0),!(n.boundingBox!==null&&vr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,_=f.length;x<_;x++){let m=f[x],g=o[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,A=S;M<A;M+=3){let E=a.getX(M),v=a.getX(M+1),T=a.getX(M+2);s=zl(this,g,e,n,c,h,u,E,v,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=x,g=_;m<g;m+=3){let y=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);s=zl(this,o,e,n,c,h,u,y,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,_=f.length;x<_;x++){let m=f[x],g=o[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,A=S;M<A;M+=3){let E=M,v=M+1,T=M+2;s=zl(this,g,e,n,c,h,u,E,v,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let x=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=x,g=_;m<g;m+=3){let y=m,S=m+1,M=m+2;s=zl(this,o,e,n,c,h,u,y,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function hg(i,e,t,n,s,r,o,a){let l;if(e.side===di?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===rr,a),l===null)return null;Bl.copy(a),Bl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Bl);return c<t.near||c>t.far?null:{distance:c,point:Bl.clone(),object:i}}function zl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Dl),i.getVertexPosition(l,Ul),i.getVertexPosition(c,Fl);let h=hg(i,e,t,n,Dl,Ul,Fl,f0);if(h){let u=new z;tr.getBarycoord(f0,Dl,Ul,Fl,u),s&&(h.uv=tr.getInterpolatedAttribute(s,a,l,c,u,new Ce)),r&&(h.uv1=tr.getInterpolatedAttribute(r,a,l,c,u,new Ce)),o&&(h.normal=tr.getInterpolatedAttribute(o,a,l,c,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new z,materialIndex:0};tr.getNormal(Dl,Ul,Fl,f.normal),h.face=f,h.barycoord=u}return h}var ya=class extends ui{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Hn,h=Hn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var va=class extends Ri{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$r=new Gt,d0=new Gt,kl=[],p0=new ds,ug=new Gt,ta=new ni,na=new Qi,ro=class extends ni{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new va(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ug)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ds),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),p0.copy(e.boundingBox).applyMatrix4($r),this.boundingBox.union(p0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$r),na.copy(e.boundingSphere).applyMatrix4($r),this.boundingSphere.union(na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ta.geometry=this.geometry,ta.material=this.material,ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(n),e.ray.intersectsSphere(na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,$r),d0.multiplyMatrices(n,$r),ta.matrixWorld=d0,ta.raycast(e,kl);for(let o=0,a=kl.length;o<a;o++){let l=kl[o];l.instanceId=r,l.object=this,t.push(l)}kl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new va(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ya(new Float32Array(s*this.count),s,this.count,Hc,ki));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Mr=new Qi,fg=new Ce(.5,.5),Gl=new z,ms=class{constructor(e=new Ei,t=new Ei,n=new Ei,s=new Ei,r=new Ei,o=new Ei){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],x=r[8],_=r[9],m=r[10],g=r[11],y=r[12],S=r[13],M=r[14],A=r[15];if(s[0].setComponents(c-o,d-h,g-x,A-y).normalize(),s[1].setComponents(c+o,d+h,g+x,A+y).normalize(),s[2].setComponents(c+a,d+u,g+_,A+S).normalize(),s[3].setComponents(c-a,d-u,g-_,A-S).normalize(),n)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,g-m,A-M).normalize();else if(s[4].setComponents(c-l,d-f,g-m,A-M).normalize(),t===Bi)s[5].setComponents(c+l,d+f,g+m,A+M).normalize();else if(t===to)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mr)}intersectsSprite(e){Mr.center.set(0,0,0);let t=fg.distanceTo(e.center);return Mr.radius=.7071067811865476+t,Mr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Gl.x=s.normal.x>0?e.max.x:e.min.x,Gl.y=s.normal.y>0?e.max.y:e.min.y,Gl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Gl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},m0=new Gt,uc=class i{constructor(){this.coordinateSystem=Bi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];m0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ms),n[s].setFromProjectionMatrix(m0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ms),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var oo=class extends Us{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fc=new z,dc=new z,g0=new Gt,ia=new _a,Vl=new Qi,Nu=new z,x0=new z,pc=class extends Zn{constructor(e=new $n,t=new oo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)fc.fromBufferAttribute(t,s-1),dc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=fc.distanceTo(dc);e.setAttribute("lineDistance",new $t(n,1))}else ot("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Vl.copy(n.boundingSphere),Vl.applyMatrix4(s),Vl.radius+=r,e.ray.intersectsSphere(Vl)===!1)return;g0.copy(s).invert(),ia.copy(e.ray).applyMatrix4(g0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let _=d,m=x-1;_<m;_+=c){let g=h.getX(_),y=h.getX(_+1),S=Hl(this,e,ia,l,g,y,_);S&&t.push(S)}if(this.isLineLoop){let _=h.getX(x-1),m=h.getX(d),g=Hl(this,e,ia,l,_,m,x-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),x=Math.min(f.count,o.start+o.count);for(let _=d,m=x-1;_<m;_+=c){let g=Hl(this,e,ia,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=Hl(this,e,ia,l,x-1,d,x-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(fc.fromBufferAttribute(a,s),dc.fromBufferAttribute(a,r),t.distanceSqToSegment(fc,dc,Nu,x0)>n)return;Nu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Nu);if(!(c<e.near||c>e.far))return{distance:c,point:x0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var _0=new z,y0=new z,Ma=class extends pc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)_0.fromBufferAttribute(t,s),y0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+_0.distanceTo(y0);e.setAttribute("lineDistance",new $t(n,1))}else ot("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Sa=class extends ui{constructor(e=[],t=Er,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ba=class extends ui{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fs=class extends ui{constructor(e,t,n=es,s,r,o,a=Hn,l=Hn,c,h=Ns,u=1){if(h!==Ns&&h!==zs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new io(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wa=class extends Fs{constructor(e,t=es,n=Er,s,r,o=Hn,a=Hn,l,c=Ns){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ta=class extends ui{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gs=class i extends $n{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;x("z","y","x",-1,-1,n,t,e,o,r,0),x("z","y","x",1,-1,n,t,-e,o,r,1),x("x","z","y",1,1,e,n,t,s,o,2),x("x","z","y",1,-1,e,n,-t,s,o,3),x("x","y","z",1,-1,e,t,n,s,r,4),x("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function x(_,m,g,y,S,M,A,E,v,T,N){let P=M/v,R=A/T,F=M/2,Z=A/2,D=E/2,G=v+1,K=T+1,Y=0,ue=0,j=new z;for(let le=0;le<K;le++){let he=le*R-Z;for(let Le=0;Le<G;Le++){let Je=Le*P-F;j[_]=Je*y,j[m]=he*S,j[g]=D,c.push(j.x,j.y,j.z),j[_]=0,j[m]=0,j[g]=E>0?1:-1,h.push(j.x,j.y,j.z),u.push(Le/v),u.push(1-le/T),Y+=1}}for(let le=0;le<T;le++)for(let he=0;he<v;he++){let Le=f+he+G*le,Je=f+he+G*(le+1),Q=f+(he+1)+G*(le+1),Re=f+(he+1)+G*le;l.push(Le,Je,Re),l.push(Je,Q,Re),ue+=6}a.addGroup(d,ue,N),d+=ue,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ao=class i extends $n{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],x=0,_=[],m=n/2,g=0;y(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(d,2));function y(){let M=new z,A=new z,E=0,v=(t-e)/n;for(let T=0;T<=r;T++){let N=[],P=T/r,R=P*(t-e)+e;for(let F=0;F<=s;F++){let Z=F/s,D=Z*l+a,G=Math.sin(D),K=Math.cos(D);A.x=R*G,A.y=-P*n+m,A.z=R*K,u.push(A.x,A.y,A.z),M.set(G,v,K).normalize(),f.push(M.x,M.y,M.z),d.push(Z,1-P),N.push(x++)}_.push(N)}for(let T=0;T<s;T++)for(let N=0;N<r;N++){let P=_[N][T],R=_[N+1][T],F=_[N+1][T+1],Z=_[N][T+1];(e>0||N!==0)&&(h.push(P,R,Z),E+=3),(t>0||N!==r-1)&&(h.push(R,F,Z),E+=3)}c.addGroup(g,E,0),g+=E}function S(M){let A=x,E=new Ce,v=new z,T=0,N=M===!0?e:t,P=M===!0?1:-1;for(let F=1;F<=s;F++)u.push(0,m*P,0),f.push(0,P,0),d.push(.5,.5),x++;let R=x;for(let F=0;F<=s;F++){let D=F/s*l+a,G=Math.cos(D),K=Math.sin(D);v.x=N*K,v.y=m*P,v.z=N*G,u.push(v.x,v.y,v.z),f.push(0,P,0),E.x=G*.5+.5,E.y=K*.5*P+.5,d.push(E.x,E.y),x++}for(let F=0;F<s;F++){let Z=A+F,D=R+F;M===!0?h.push(D,D+1,Z):h.push(D+1,D,Z),T+=3}c.addGroup(g,T,M===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var mc=class i extends $n{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new z,M=new z,A=new z;for(let E=0;E<t.length;E+=3)d(t[E+0],S),d(t[E+1],M),d(t[E+2],A),l(S,M,A,y)}function l(y,S,M,A){let E=A+1,v=[];for(let T=0;T<=E;T++){v[T]=[];let N=y.clone().lerp(M,T/E),P=S.clone().lerp(M,T/E),R=E-T;for(let F=0;F<=R;F++)F===0&&T===E?v[T][F]=N:v[T][F]=N.clone().lerp(P,F/R)}for(let T=0;T<E;T++)for(let N=0;N<2*(E-T)-1;N++){let P=Math.floor(N/2);N%2===0?(f(v[T][P+1]),f(v[T+1][P]),f(v[T][P])):(f(v[T][P+1]),f(v[T+1][P+1]),f(v[T+1][P]))}}function c(y){let S=new z;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(y),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let y=new z;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let M=m(y)/2/Math.PI+.5,A=g(y)/Math.PI+.5;o.push(M,1-A)}x(),u()}function u(){for(let y=0;y<o.length;y+=6){let S=o[y+0],M=o[y+2],A=o[y+4],E=Math.max(S,M,A),v=Math.min(S,M,A);E>.9&&v<.1&&(S<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,S){let M=y*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function x(){let y=new z,S=new z,M=new z,A=new z,E=new Ce,v=new Ce,T=new Ce;for(let N=0,P=0;N<r.length;N+=9,P+=6){y.set(r[N+0],r[N+1],r[N+2]),S.set(r[N+3],r[N+4],r[N+5]),M.set(r[N+6],r[N+7],r[N+8]),E.set(o[P+0],o[P+1]),v.set(o[P+2],o[P+3]),T.set(o[P+4],o[P+5]),A.copy(y).add(S).add(M).divideScalar(3);let R=m(A);_(E,P+0,y,R),_(v,P+2,S,R),_(T,P+4,M,R)}}function _(y,S,M,A){A<0&&y.x===1&&(o[S]=y.x-1),M.x===0&&M.z===0&&(o[S]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ot("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ce:new z);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],o=[],a=new z,l=new Gt;for(let d=0;d<=e;d++){let x=d/e;s[d]=this.getTangentAt(x,new z)}r[0]=new z,o[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(It(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,x))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(It(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let x=1;x<=e;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],d*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},lo=class extends Ci{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ce){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},gc=class extends lo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function wf(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var v0=new z,M0=new z,Du=new wf,Uu=new wf,Fu=new wf,xc=class extends Ci{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(M0.subVectors(s[0],s[1]).add(s[0]),c=M0);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(v0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=v0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),x<1e-4&&(x=_),m<1e-4&&(m=_),Du.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,x,_,m),Uu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,x,_,m),Fu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,x,_,m)}else this.curveType==="catmullrom"&&(Du.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Uu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Fu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Du.calc(l),Uu.calc(l),Fu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function S0(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function dg(i,e){let t=1-i;return t*t*e}function pg(i,e){return 2*(1-i)*i*e}function mg(i,e){return i*i*e}function oa(i,e,t,n){return dg(i,e)+pg(i,t)+mg(i,n)}function gg(i,e){let t=1-i;return t*t*t*e}function xg(i,e){let t=1-i;return 3*t*t*i*e}function _g(i,e){return 3*(1-i)*i*i*e}function yg(i,e){return i*i*i*e}function aa(i,e,t,n,s){return gg(i,e)+xg(i,t)+_g(i,n)+yg(i,s)}var Aa=class extends Ci{constructor(e=new Ce,t=new Ce,n=new Ce,s=new Ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(aa(e,s.x,r.x,o.x,a.x),aa(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_c=class extends Ci{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(aa(e,s.x,r.x,o.x,a.x),aa(e,s.y,r.y,o.y,a.y),aa(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ea=class extends Ci{constructor(e=new Ce,t=new Ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yc=class extends Ci{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends Ci{constructor(e=new Ce,t=new Ce,n=new Ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ce){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(oa(e,s.x,r.x,o.x),oa(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vc=class extends Ci{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(oa(e,s.x,r.x,o.x),oa(e,s.y,r.y,o.y),oa(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends Ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ce){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(S0(a,l.x,c.x,h.x,u.x),S0(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ce().fromArray(s))}return this}},Vu=Object.freeze({__proto__:null,ArcCurve:gc,CatmullRomCurve3:xc,CubicBezierCurve:Aa,CubicBezierCurve3:_c,EllipseCurve:lo,LineCurve:Ea,LineCurve3:yc,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:vc,SplineCurve:Ca}),Mc=class extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Vu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ia=class extends Mc{constructor(e){super(),this.type="Path",this.currentPoint=new Ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ea(this.currentPoint.clone(),new Ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ra(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Aa(this.currentPoint.clone(),new Ce(e,t),new Ce(n,s),new Ce(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ca(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new lo(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},co=class extends Ia{constructor(e){super(e),this.uuid=vo(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ia().fromJSON(s))}return this}};function vg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=_p(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Tg(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<s;f+=t){let d=i[f],x=i[f+1];d<a&&(a=d),x<l&&(l=x),d>h&&(h=d),x>u&&(u=x)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Pa(r,o,t,a,l,c,0),o}function _p(i,e,t,n,s){let r;if(s===Fg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=b0(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=b0(o/n|0,i[o],i[o+1],r);return r&&ho(r,r.next)&&(Na(r),r=r.next),r}function br(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(ho(t,t.next)||bn(t.prev,t,t.next)===0)){if(Na(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Pa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Ig(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Sg(i,n,s,r):Mg(i)){e.push(l.i,i.i,c.i),Na(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=bg(br(i),e),Pa(i,e,t,n,s,r,2)):o===2&&wg(i,e,t,n,s,r):Pa(br(i),e,t,n,s,r,1);break}}}function Mg(i){let e=i.prev,t=i,n=i.next;if(bn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),x=n.next;for(;x!==e;){if(x.x>=h&&x.x<=f&&x.y>=u&&x.y<=d&&sa(s,a,r,l,o,c,x.x,x.y)&&bn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Sg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(bn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),x=Math.min(h,u,f),_=Math.max(a,l,c),m=Math.max(h,u,f),g=Hu(d,x,e,t,n),y=Hu(_,m,e,t,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=g&&M&&M.z<=y;){if(S.x>=d&&S.x<=_&&S.y>=x&&S.y<=m&&S!==s&&S!==o&&sa(a,h,l,u,c,f,S.x,S.y)&&bn(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=_&&M.y>=x&&M.y<=m&&M!==s&&M!==o&&sa(a,h,l,u,c,f,M.x,M.y)&&bn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=_&&S.y>=x&&S.y<=m&&S!==s&&S!==o&&sa(a,h,l,u,c,f,S.x,S.y)&&bn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=_&&M.y>=x&&M.y<=m&&M!==s&&M!==o&&sa(a,h,l,u,c,f,M.x,M.y)&&bn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function bg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ho(n,s)&&vp(n,t,t.next,s)&&La(n,s)&&La(s,n)&&(e.push(n.i,t.i,s.i),Na(t),Na(t.next),t=i=s),t=t.next}while(t!==i);return br(t)}function wg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ng(o,a)){let l=Mp(o,a);o=br(o,o.next),l=br(l,l.next),Pa(o,e,t,n,s,r,0),Pa(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Tg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=_p(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Lg(c))}s.sort(Ag);for(let r=0;r<s.length;r++)t=Eg(s[r],t);return t}function Ag(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Eg(i,e){let t=Rg(i,e);if(!t)return e;let n=Mp(t,i);return br(n,n.next),br(t,t.next)}function Rg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(ho(i,t))return t;do{if(ho(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&yp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);La(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Cg(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Cg(i,e){return bn(i.prev,i,e.prev)<0&&bn(e.next,i,i.next)<0}function Ig(i,e,t,n){let s=i;do s.z===0&&(s.z=Hu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Pg(s)}function Pg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Hu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Lg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function yp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function sa(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&yp(i,e,t,n,s,r,o,a)}function Ng(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Dg(i,e)&&(La(i,e)&&La(e,i)&&Ug(i,e)&&(bn(i.prev,i,e.prev)||bn(i,e.prev,e))||ho(i,e)&&bn(i.prev,i,i.next)>0&&bn(e.prev,e,e.next)>0)}function bn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ho(i,e){return i.x===e.x&&i.y===e.y}function vp(i,e,t,n){let s=Xl(bn(i,e,t)),r=Xl(bn(i,e,n)),o=Xl(bn(t,n,i)),a=Xl(bn(t,n,e));return!!(s!==r&&o!==a||s===0&&Wl(i,t,e)||r===0&&Wl(i,n,e)||o===0&&Wl(t,i,n)||a===0&&Wl(t,e,n))}function Wl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Xl(i){return i>0?1:i<0?-1:0}function Dg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&vp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function La(i,e){return bn(i.prev,i,i.next)<0?bn(i,e,i.next)>=0&&bn(i,i.prev,e)>=0:bn(i,e,i.prev)<0||bn(i,i.next,e)<0}function Ug(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Mp(i,e){let t=Wu(i.i,i.x,i.y),n=Wu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function b0(i,e,t,n){let s=Wu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Xu=class{static triangulate(e,t,n=2){return vg(e,t,n)}},Sr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];w0(e),T0(n,e);let o=e.length;t.forEach(w0);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,T0(n,t[l]);let a=Xu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function w0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function T0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Da=class i extends $n{constructor(e=new co([new Ce(.5,.5),new Ce(-.5,.5),new Ce(-.5,-.5),new Ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new $t(s,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Og,S,M=!1,A,E,v,T;if(g){S=g.getSpacedPoints(h),M=!0,f=!1;let ce=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,ce),E=new z,v=new z,T=new z}f||(m=0,d=0,x=0,_=0);let N=a.extractPoints(c),P=N.shape,R=N.holes;if(!Sr.isClockWise(P)){P=P.reverse();for(let ce=0,ve=R.length;ce<ve;ce++){let xe=R[ce];Sr.isClockWise(xe)&&(R[ce]=xe.reverse())}}function Z(ce){let xe=10000000000000001e-36,ke=ce[0];for(let Ie=1;Ie<=ce.length;Ie++){let xt=Ie%ce.length,Ke=ce[xt],Ct=Ke.x-ke.x,Lt=Ke.y-ke.y,Wt=Ct*Ct+Lt*Lt,B=Math.max(Math.abs(Ke.x),Math.abs(Ke.y),Math.abs(ke.x),Math.abs(ke.y)),Ln=xe*B*B;if(Wt<=Ln){ce.splice(xt,1),Ie--;continue}ke=Ke}}Z(P),R.forEach(Z);let D=R.length,G=P;for(let ce=0;ce<D;ce++){let ve=R[ce];P=P.concat(ve)}function K(ce,ve,xe){return ve||ht("ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(ve,xe)}let Y=P.length;function ue(ce,ve,xe){let ke,Ie,xt,Ke=ce.x-ve.x,Ct=ce.y-ve.y,Lt=xe.x-ce.x,Wt=xe.y-ce.y,B=Ke*Ke+Ct*Ct,Ln=Ke*Wt-Ct*Lt;if(Math.abs(Ln)>Number.EPSILON){let At=Math.sqrt(B),tn=Math.sqrt(Lt*Lt+Wt*Wt),Te=ve.x-Ct/At,Tn=ve.y+Ke/At,st=xe.x-Wt/tn,ft=xe.y+Lt/tn,I=((st-Te)*Wt-(ft-Tn)*Lt)/(Ke*Wt-Ct*Lt);ke=Te+Ke*I-ce.x,Ie=Tn+Ct*I-ce.y;let b=ke*ke+Ie*Ie;if(b<=2)return new Ce(ke,Ie);xt=Math.sqrt(b/2)}else{let At=!1;Ke>Number.EPSILON?Lt>Number.EPSILON&&(At=!0):Ke<-Number.EPSILON?Lt<-Number.EPSILON&&(At=!0):Math.sign(Ct)===Math.sign(Wt)&&(At=!0),At?(ke=-Ct,Ie=Ke,xt=Math.sqrt(B)):(ke=Ke,Ie=Ct,xt=Math.sqrt(B/2))}return new Ce(ke/xt,Ie/xt)}let j=[];for(let ce=0,ve=G.length,xe=ve-1,ke=ce+1;ce<ve;ce++,xe++,ke++)xe===ve&&(xe=0),ke===ve&&(ke=0),j[ce]=ue(G[ce],G[xe],G[ke]);let le=[],he,Le=j.concat();for(let ce=0,ve=D;ce<ve;ce++){let xe=R[ce];he=[];for(let ke=0,Ie=xe.length,xt=Ie-1,Ke=ke+1;ke<Ie;ke++,xt++,Ke++)xt===Ie&&(xt=0),Ke===Ie&&(Ke=0),he[ke]=ue(xe[ke],xe[xt],xe[Ke]);le.push(he),Le=Le.concat(he)}let Je;if(m===0)Je=Sr.triangulateShape(G,R);else{let ce=[],ve=[];for(let xe=0;xe<m;xe++){let ke=xe/m,Ie=d*Math.cos(ke*Math.PI/2),xt=x*Math.sin(ke*Math.PI/2)+_;for(let Ke=0,Ct=G.length;Ke<Ct;Ke++){let Lt=K(G[Ke],j[Ke],xt);it(Lt.x,Lt.y,-Ie),ke===0&&ce.push(Lt)}for(let Ke=0,Ct=D;Ke<Ct;Ke++){let Lt=R[Ke];he=le[Ke];let Wt=[];for(let B=0,Ln=Lt.length;B<Ln;B++){let At=K(Lt[B],he[B],xt);it(At.x,At.y,-Ie),ke===0&&Wt.push(At)}ke===0&&ve.push(Wt)}}Je=Sr.triangulateShape(ce,ve)}let Q=Je.length,Re=x+_;for(let ce=0;ce<Y;ce++){let ve=f?K(P[ce],Le[ce],Re):P[ce];M?(v.copy(A.normals[0]).multiplyScalar(ve.x),E.copy(A.binormals[0]).multiplyScalar(ve.y),T.copy(S[0]).add(v).add(E),it(T.x,T.y,T.z)):it(ve.x,ve.y,0)}for(let ce=1;ce<=h;ce++)for(let ve=0;ve<Y;ve++){let xe=f?K(P[ve],Le[ve],Re):P[ve];M?(v.copy(A.normals[ce]).multiplyScalar(xe.x),E.copy(A.binormals[ce]).multiplyScalar(xe.y),T.copy(S[ce]).add(v).add(E),it(T.x,T.y,T.z)):it(xe.x,xe.y,u/h*ce)}for(let ce=m-1;ce>=0;ce--){let ve=ce/m,xe=d*Math.cos(ve*Math.PI/2),ke=x*Math.sin(ve*Math.PI/2)+_;for(let Ie=0,xt=G.length;Ie<xt;Ie++){let Ke=K(G[Ie],j[Ie],ke);it(Ke.x,Ke.y,u+xe)}for(let Ie=0,xt=R.length;Ie<xt;Ie++){let Ke=R[Ie];he=le[Ie];for(let Ct=0,Lt=Ke.length;Ct<Lt;Ct++){let Wt=K(Ke[Ct],he[Ct],ke);M?it(Wt.x,Wt.y+S[h-1].y,S[h-1].x+xe):it(Wt.x,Wt.y,u+xe)}}}Ge(),nt();function Ge(){let ce=s.length/3;if(f){let ve=0,xe=Y*ve;for(let ke=0;ke<Q;ke++){let Ie=Je[ke];un(Ie[2]+xe,Ie[1]+xe,Ie[0]+xe)}ve=h+m*2,xe=Y*ve;for(let ke=0;ke<Q;ke++){let Ie=Je[ke];un(Ie[0]+xe,Ie[1]+xe,Ie[2]+xe)}}else{for(let ve=0;ve<Q;ve++){let xe=Je[ve];un(xe[2],xe[1],xe[0])}for(let ve=0;ve<Q;ve++){let xe=Je[ve];un(xe[0]+Y*h,xe[1]+Y*h,xe[2]+Y*h)}}n.addGroup(ce,s.length/3-ce,0)}function nt(){let ce=s.length/3,ve=0;De(G,ve),ve+=G.length;for(let xe=0,ke=R.length;xe<ke;xe++){let Ie=R[xe];De(Ie,ve),ve+=Ie.length}n.addGroup(ce,s.length/3-ce,1)}function De(ce,ve){let xe=ce.length;for(;--xe>=0;){let ke=xe,Ie=xe-1;Ie<0&&(Ie=ce.length-1);for(let xt=0,Ke=h+m*2;xt<Ke;xt++){let Ct=Y*xt,Lt=Y*(xt+1),Wt=ve+ke+Ct,B=ve+Ie+Ct,Ln=ve+Ie+Lt,At=ve+ke+Lt;lt(Wt,B,Ln,At)}}}function it(ce,ve,xe){l.push(ce),l.push(ve),l.push(xe)}function un(ce,ve,xe){Tt(ce),Tt(ve),Tt(xe);let ke=s.length/3,Ie=y.generateTopUV(n,s,ke-3,ke-2,ke-1);Rt(Ie[0]),Rt(Ie[1]),Rt(Ie[2])}function lt(ce,ve,xe,ke){Tt(ce),Tt(ve),Tt(ke),Tt(ve),Tt(xe),Tt(ke);let Ie=s.length/3,xt=y.generateSideWallUV(n,s,Ie-6,Ie-3,Ie-2,Ie-1);Rt(xt[0]),Rt(xt[1]),Rt(xt[3]),Rt(xt[1]),Rt(xt[2]),Rt(xt[3])}function Tt(ce){s.push(l[ce*3+0]),s.push(l[ce*3+1]),s.push(l[ce*3+2])}function Rt(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Bg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Vu[s.type]().fromJSON(s)),new i(n,e.options)}},Og={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ce(r,o),new Ce(a,l),new Ce(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],x=e[s*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Ce(o,1-l),new Ce(c,1-u),new Ce(f,1-x),new Ce(_,1-g)]:[new Ce(a,1-l),new Ce(h,1-u),new Ce(d,1-x),new Ce(m,1-g)]}};function Bg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ua=class i extends mc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var xs=class i extends $n{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],x=[],_=[],m=[];for(let g=0;g<h;g++){let y=g*f-o;for(let S=0;S<c;S++){let M=S*u-r;x.push(M,-y,0),_.push(0,0,1),m.push(S/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let S=y+c*g,M=y+c*(g+1),A=y+1+c*(g+1),E=y+1+c*g;d.push(S,M,E),d.push(M,A,E)}this.setIndex(d),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Os=class i extends $n{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new z,f=new z,d=[],x=[],_=[],m=[];for(let g=0;g<=n;g++){let y=[],S=g/n,M=o+S*a,A=e*Math.cos(M),E=Math.sqrt(e*e-A*A),v=0;g===0&&o===0?v=.5/t:g===n&&l===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){let N=T/t,P=s+N*r;u.x=-E*Math.cos(P),u.y=A,u.z=E*Math.sin(P),x.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(N+v,1-S),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let S=h[g][y+1],M=h[g][y],A=h[g+1][y],E=h[g+1][y+1];(g!==0||o>0)&&d.push(S,M,E),(g!==n-1||l<Math.PI)&&d.push(M,A,E)}this.setIndex(d),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(_,3)),this.setAttribute("uv",new $t(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var uo=class i extends $n{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new z,d=new z,x=new z;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),x.subVectors(d,f).normalize(),h.push(x.x,x.y,x.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,S=(s+1)*(_-1)+m,M=(s+1)*_+m;l.push(g,y,M),l.push(y,S,M)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Cr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(A0(s))s.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(A0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ii(i){let e={};for(let t=0;t<i.length;t++){let n=Cr(i[t]);for(let s in n)e[s]=n[s]}return e}function A0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function zg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Tf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ut.workingColorSpace}var Sp={clone:Cr,merge:ii},kg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Gg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zi=class extends Us{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kg,this.fragmentShader=Gg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cr(e.uniforms),this.uniformsGroups=zg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new _t().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new cn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Gt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Sc=class extends zi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Fa=class extends Us{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bh,this.normalScale=new Ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ds,this.combine=Fc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bc=class extends Us{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ip,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wc=class extends Us{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Jr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ql(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var nr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tc=class extends nr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zu,endingEnd:zu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ku:r=e,a=2*t-n;break;case Gu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ku:o=e,l=2*n-t;break;case Gu:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,x=(n-t)/(s-t),_=x*x,m=_*x,g=-f*m+2*f*_-f*x,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*x+1,S=(-1-d)*m+(1.5+d)*_+.5*x,M=d*m-d*_;for(let A=0;A!==a;++A)r[A]=g*o[h+A]+y*o[c+A]+S*o[l+A]+M*o[u+A];return r}},Ac=class extends nr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Ec=class extends nr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Rc=class extends nr{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let x=(n-t)/(s-t),_=1-x;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*x;return r}let f=a*2,d=e-1;for(let x=0;x!==a;++x){let _=o[c+x],m=o[l+x],g=d*f+x*2,y=u[g],S=u[g+1],M=e*f+x*2,A=h[M],E=h[M+1],v=Hg(n,t,y,A,s);r[x]=bp(v,_,S,E,m)}return r}};function bp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Vg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Hg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=bp(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Vg(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ii=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Jr(t,this.TimeBufferType),this.values=Jr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Jr(e.times,Array),values:Jr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ql(e.settings)&&(n.settings={inTangents:Jr(e.settings.inTangents,Array),outTangents:Jr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Rc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case la:t=this.InterpolantFactoryMethodDiscrete;break;case oc:t=this.InterpolantFactoryMethodLinear;break;case $l:t=this.InterpolantFactoryMethodSmooth;break;case Bu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ot("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return la;case this.InterpolantFactoryMethodLinear:return oc;case this.InterpolantFactoryMethodSmooth:return $l;case this.InterpolantFactoryMethodBezier:return Bu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ql(this.settings)&&(E0(this.settings.inTangents,e),E0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ql(this.settings)&&(R0(this.settings.inTangents,e),R0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ht("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ht("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ht("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&W1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ht("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===$l,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let x=0;x!==n;++x){let _=t[u+x];if(_!==t[f+x]||_!==t[d+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ql(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function E0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function R0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=oc;var ir=class extends Ii{constructor(e,t,n){super(e,t,n)}};ir.prototype.ValueTypeName="bool";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=la;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Cc=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}};Cc.prototype.ValueTypeName="color";var Ic=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}};Ic.prototype.ValueTypeName="number";var Pc=class extends nr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)fs.slerpFlat(r,0,o,c-a,o,c,l);return r}},Oa=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Pc(this.times,this.values,this.getValueSize(),e)}};Oa.prototype.ValueTypeName="quaternion";Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var sr=class extends Ii{constructor(e,t,n){super(e,t,n)}};sr.prototype.ValueTypeName="string";sr.prototype.ValueBufferType=Array;sr.prototype.DefaultInterpolation=la;sr.prototype.InterpolantFactoryMethodLinear=void 0;sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends Ii{constructor(e,t,n,s){super(e,t,n,s)}};Lc.prototype.ValueTypeName="vector";var Nc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],x=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wp=new Nc,Dc=class{constructor(e){this.manager=e!==void 0?e:wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Dc.DEFAULT_MATERIAL_NAME="__DEFAULT";var fo=class extends Zn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _t(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ba=class extends fo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _t(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ou=new Gt,C0=new z,I0=new z,za=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ce(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new Gt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new Ce(1,1),this._viewportCount=1,this._viewports=[new cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;C0.setFromMatrixPosition(e.matrixWorld),t.position.copy(C0),I0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(I0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ou.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ou,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===to||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Ou)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Yl=new z,Zl=new fs,cs=new z,ka=class extends Zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Gt,this.projectionMatrix=new Gt,this.projectionMatrixInverse=new Gt,this.coordinateSystem=Bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yl,Zl,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yl,Zl,cs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Yl,Zl,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yl,Zl,cs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},er=new z,P0=new Ce,L0=new Ce,Yn=class extends ka{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ac*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ac*2*Math.atan(Math.tan(fu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){er.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(er.x,er.y).multiplyScalar(-e/er.z),er.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(er.x,er.y).multiplyScalar(-e/er.z)}getViewSize(e,t){return this.getViewBounds(e,P0,L0),t.subVectors(L0,P0)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fu*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var qu=class extends za{constructor(){super(new Yn(90,1,.5,500)),this.isPointLightShadow=!0}},Ga=class extends fo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new qu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Va=class extends ka{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Yu=class extends za{constructor(){super(new Va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},po=class extends fo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zn.DEFAULT_UP),this.updateMatrix(),this.target=new Zn,this.shadow=new Yu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Kr=-90,jr=1,mo=class extends Zn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yn(Kr,jr,e,t);s.layers=this.layers,this.add(s);let r=new Yn(Kr,jr,e,t);r.layers=this.layers,this.add(r);let o=new Yn(Kr,jr,e,t);o.layers=this.layers,this.add(o);let a=new Yn(Kr,jr,e,t);a.layers=this.layers,this.add(a);let l=new Yn(Kr,jr,e,t);l.layers=this.layers,this.add(l);let c=new Yn(Kr,jr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Bi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===to)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Uc=class extends Yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Af="\\[\\]\\.:\\/",Wg=new RegExp("["+Af+"]","g"),Ef="[^"+Af+"]",Xg="[^"+Af.replace("\\.","")+"]",qg=/((?:WC+[\/:])*)/.source.replace("WC",Ef),Yg=/(WCOD+)?/.source.replace("WCOD",Xg),Zg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ef),$g=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ef),Jg=new RegExp("^"+qg+Yg+Zg+$g+"$"),Kg=["material","materials","bones","map"],Zu=class{constructor(e,t,n){let s=n||fn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},fn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Wg,"")}static parseTrackName(e){let t=Jg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Kg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ht("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fn.Composite=Zu;fn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fn.prototype.GetterByBindingType=[fn.prototype._getValue_direct,fn.prototype._getValue_array,fn.prototype._getValue_arrayElement,fn.prototype._getValue_toArray];fn.prototype.SetterByBindingTypeAndVersioning=[[fn.prototype._setValue_direct,fn.prototype._setValue_direct_setNeedsUpdate,fn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_array,fn.prototype._setValue_array_setNeedsUpdate,fn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_arrayElement,fn.prototype._setValue_arrayElement_setNeedsUpdate,fn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_fromArray,fn.prototype._setValue_fromArray_setNeedsUpdate,fn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var QM=new Float32Array(1);var $u=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Rf(i,e,t,n){let s=jg(n);switch(t){case mf:return i*e;case Hc:return i*e/s.components*s.byteLength;case Wc:return i*e/s.components*s.byteLength;case or:return i*e*2/s.components*s.byteLength;case Xc:return i*e*2/s.components*s.byteLength;case gf:return i*e*3/s.components*s.byteLength;case ns:return i*e*4/s.components*s.byteLength;case qc:return i*e*4/s.components*s.byteLength;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zc:case Jc:return Math.max(i,16)*Math.max(e,8)/4;case Yc:case $c:return Math.max(i,8)*Math.max(e,8)/2;case Kc:case jc:case eh:case th:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Qc:case Za:case nh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ih:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case rh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case oh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ah:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case lh:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ch:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case hh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case uh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case fh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case dh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ph:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case mh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case gh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case xh:case _h:case yh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case vh:case Mh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $a:case Sh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jg(i){switch(i){case yi:case uf:return{byteLength:1,components:1};case yo:case ff:case ts:return{byteLength:2,components:1};case Gc:case Vc:return{byteLength:2,components:4};case es:case kc:case ki:return{byteLength:4,components:1};case df:case pf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function qp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function ex(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,x)=>d.start-x.start);let f=0;for(let d=1;d<u.length;d++){let x=u[f],_=u[d];_.start<=x.start+x.count+1?x.count=Math.max(x.count,_.start+_.count-x.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,x=u.length;d<x;d++){let _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var tx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nx=`#ifdef USE_ALPHAHASH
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
#endif`,ix=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ox=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ax=`#ifdef USE_AOMAP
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
#endif`,lx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cx=`#ifdef USE_BATCHING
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
#endif`,hx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,px=`#ifdef USE_IRIDESCENCE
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
#endif`,mx=`#ifdef USE_BUMPMAP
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wx=`#define PI 3.141592653589793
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
} // validated`,Tx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ex=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ix="gl_FragColor = linearToOutputTexel( gl_FragColor );",Px=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Ux=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gx=`#ifdef USE_GRADIENTMAP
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
}`,Vx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qx=`#ifdef USE_ENVMAP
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
				#ifdef ENVMAP_TYPE_PMREM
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
#endif`,Yx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$x=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kx=`PhysicalMaterial material;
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
#endif`,jx=`uniform sampler2D dfgLUT;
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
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
}`,Qx=`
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,e_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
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
#endif`,t_=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,n_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
#endif`,i_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,l_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,c_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h_=`#if defined( USE_POINTS_UV )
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
#endif`,u_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,p_=`#if defined( USE_MORPHCOLORS )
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
#endif`,m_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,g_=`#ifdef USE_MORPHTARGETS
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
#endif`,x_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,__=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,y_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,v_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,b_=`#ifdef USE_NORMALMAP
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
#endif`,w_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,T_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,A_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,E_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,R_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,C_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,I_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,P_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,L_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,N_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,U_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,B_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,z_=`float getShadowMask() {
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
}`,k_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,G_=`#ifdef USE_SKINNING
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
#endif`,V_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H_=`#ifdef USE_SKINNING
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
#endif`,W_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,X_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Z_=`#ifdef USE_TRANSMISSION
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
#endif`,$_=`#ifdef USE_TRANSMISSION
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t2=`uniform sampler2D t2D;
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
}`,n2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i2=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o2=`#include <common>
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
}`,a2=`#if DEPTH_PACKING == 3200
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
}`,l2=`#define DISTANCE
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
}`,c2=`#define DISTANCE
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
}`,h2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f2=`uniform float scale;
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
}`,d2=`uniform vec3 diffuse;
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
}`,p2=`#include <common>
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
}`,m2=`uniform vec3 diffuse;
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
}`,g2=`#define LAMBERT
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
}`,x2=`#define LAMBERT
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
}`,_2=`#define MATCAP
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
}`,y2=`#define MATCAP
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
}`,v2=`#define NORMAL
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
}`,M2=`#define NORMAL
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
}`,S2=`#define PHONG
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
}`,b2=`#define PHONG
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
}`,w2=`#define STANDARD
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
}`,T2=`#define STANDARD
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
}`,A2=`#define TOON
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
}`,E2=`#define TOON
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
}`,R2=`uniform float size;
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
}`,C2=`uniform vec3 diffuse;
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
}`,I2=`#include <common>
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
}`,P2=`uniform vec3 color;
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
}`,L2=`uniform float rotation;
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
}`,N2=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:tx,alphahash_pars_fragment:nx,alphamap_fragment:ix,alphamap_pars_fragment:sx,alphatest_fragment:rx,alphatest_pars_fragment:ox,aomap_fragment:ax,aomap_pars_fragment:lx,batching_pars_vertex:cx,batching_vertex:hx,begin_vertex:ux,beginnormal_vertex:fx,bsdfs:dx,iridescence_fragment:px,bumpmap_pars_fragment:mx,clipping_planes_fragment:gx,clipping_planes_pars_fragment:xx,clipping_planes_pars_vertex:_x,clipping_planes_vertex:yx,color_fragment:vx,color_pars_fragment:Mx,color_pars_vertex:Sx,color_vertex:bx,common:wx,defaultnormal_vertex:Tx,displacementmap_pars_vertex:Ax,displacementmap_vertex:Ex,emissivemap_fragment:Rx,emissivemap_pars_fragment:Cx,colorspace_fragment:Ix,colorspace_pars_fragment:Px,envmap_fragment:Lx,envmap_common_pars_fragment:Nx,envmap_pars_fragment:Dx,envmap_pars_vertex:Ux,envmap_physical_pars_fragment:qx,envmap_vertex:Fx,fog_vertex:Ox,fog_pars_vertex:Bx,fog_fragment:zx,fog_pars_fragment:kx,gradientmap_pars_fragment:Gx,lightmap_pars_fragment:Vx,lights_lambert_fragment:Hx,lights_lambert_pars_fragment:Wx,lights_pars_begin:Xx,lights_toon_fragment:Yx,lights_toon_pars_fragment:Zx,lights_phong_fragment:$x,lights_phong_pars_fragment:Jx,lights_physical_fragment:Kx,lights_physical_pars_fragment:jx,lights_fragment_begin:Qx,lights_fragment_maps:e_,lights_fragment_end:t_,lightprobes_pars_fragment:n_,logdepthbuf_fragment:i_,logdepthbuf_pars_fragment:s_,logdepthbuf_pars_vertex:r_,logdepthbuf_vertex:o_,map_fragment:a_,map_pars_fragment:l_,map_particle_fragment:c_,map_particle_pars_fragment:h_,metalnessmap_fragment:u_,metalnessmap_pars_fragment:f_,morphinstance_vertex:d_,morphcolor_vertex:p_,morphnormal_vertex:m_,morphtarget_pars_vertex:g_,morphtarget_vertex:x_,normal_fragment_begin:__,normal_fragment_maps:y_,normal_pars_fragment:v_,normal_pars_vertex:M_,normal_vertex:S_,normalmap_pars_fragment:b_,clearcoat_normal_fragment_begin:w_,clearcoat_normal_fragment_maps:T_,clearcoat_pars_fragment:A_,iridescence_pars_fragment:E_,opaque_fragment:R_,packing:C_,premultiplied_alpha_fragment:I_,project_vertex:P_,dithering_fragment:L_,dithering_pars_fragment:N_,roughnessmap_fragment:D_,roughnessmap_pars_fragment:U_,shadowmap_pars_fragment:F_,shadowmap_pars_vertex:O_,shadowmap_vertex:B_,shadowmask_pars_fragment:z_,skinbase_vertex:k_,skinning_pars_vertex:G_,skinning_vertex:V_,skinnormal_vertex:H_,specularmap_fragment:W_,specularmap_pars_fragment:X_,tonemapping_fragment:q_,tonemapping_pars_fragment:Y_,transmission_fragment:Z_,transmission_pars_fragment:$_,uv_pars_fragment:J_,uv_pars_vertex:K_,uv_vertex:j_,worldpos_vertex:Q_,background_vert:e2,background_frag:t2,backgroundCube_vert:n2,backgroundCube_frag:i2,cube_vert:s2,cube_frag:r2,depth_vert:o2,depth_frag:a2,distance_vert:l2,distance_frag:c2,equirect_vert:h2,equirect_frag:u2,linedashed_vert:f2,linedashed_frag:d2,meshbasic_vert:p2,meshbasic_frag:m2,meshlambert_vert:g2,meshlambert_frag:x2,meshmatcap_vert:_2,meshmatcap_frag:y2,meshnormal_vert:v2,meshnormal_frag:M2,meshphong_vert:S2,meshphong_frag:b2,meshphysical_vert:w2,meshphysical_frag:T2,meshtoon_vert:A2,meshtoon_frag:E2,points_vert:R2,points_frag:C2,shadow_vert:I2,shadow_frag:P2,sprite_vert:L2,sprite_frag:N2},Oe={common:{diffuse:{value:new _t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new _t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new _t(16777215)},opacity:{value:1},center:{value:new Ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Ms={basic:{uniforms:ii([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:ii([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new _t(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:ii([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new _t(0)},specular:{value:new _t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:ii([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new _t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:ii([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new _t(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:ii([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:ii([Oe.points,Oe.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:ii([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:ii([Oe.common,Oe.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:ii([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:ii([Oe.sprite,Oe.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:ii([Oe.common,Oe.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:ii([Oe.lights,Oe.fog,{color:{value:new _t(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};Ms.physical={uniforms:ii([Ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new _t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new _t(0)},specularColor:{value:new _t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var wh={r:0,b:0,g:0},D2=new Gt,Yp=new ut;Yp.set(-1,0,0,0,1,0,0,0,1);function U2(i,e,t,n,s,r){let o=new _t(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let M=y.backgroundBlurriness>0;S=e.get(S,M)}return S}function x(y){let S=!1,M=d(y);M===null?m(o,a):M&&M.isColor&&(m(M,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,S){let M=d(S);M&&M.isCubeTexture?(c===void 0&&(c=new ni(new gs(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:Cr(Ms.backgroundCube.uniforms),vertexShader:Ms.backgroundCube.vertexShader,fragmentShader:Ms.backgroundCube.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(D2.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yp),c.material.toneMapped=Ut.getTransfer(M.colorSpace)!==Zt,(h!==M||u!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ni(new xs(2,2),new zi({name:"BackgroundMaterial",uniforms:Cr(Ms.background.uniforms),vertexShader:Ms.background.vertexShader,fragmentShader:Ms.background.fragmentShader,side:rr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ut.getTransfer(M.colorSpace)!==Zt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,S){y.getRGB(wh,Tf(i)),t.buffers.color.setClear(wh.r,wh.g,wh.b,S,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:x,addToRenderList:_,dispose:g}}function F2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(R,F,Z,D,G){let K=!1,Y=u(R,D,Z,F);r!==Y&&(r=Y,c(r.object)),K=d(R,D,Z,G),K&&x(R,D,Z,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,M(R,F,Z,D),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function u(R,F,Z,D){let G=D.wireframe===!0,K=n[F.id];K===void 0&&(K={},n[F.id]=K);let Y=R.isInstancedMesh===!0?R.id:0,ue=K[Y];ue===void 0&&(ue={},K[Y]=ue);let j=ue[Z.id];j===void 0&&(j={},ue[Z.id]=j);let le=j[G];return le===void 0&&(le=f(l()),j[G]=le),le}function f(R){let F=[],Z=[],D=[];for(let G=0;G<t;G++)F[G]=0,Z[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:Z,attributeDivisors:D,object:R,attributes:{},index:null}}function d(R,F,Z,D){let G=r.attributes,K=F.attributes,Y=0,ue=Z.getAttributes();for(let j in ue)if(ue[j].location>=0){let he=G[j],Le=K[j];if(Le===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(Le=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(Le=R.instanceColor)),he===void 0||he.attribute!==Le||Le&&he.data!==Le.data)return!0;Y++}return r.attributesNum!==Y||r.index!==D}function x(R,F,Z,D){let G={},K=F.attributes,Y=0,ue=Z.getAttributes();for(let j in ue)if(ue[j].location>=0){let he=K[j];he===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(he=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(he=R.instanceColor));let Le={};Le.attribute=he,he&&he.data&&(Le.data=he.data),G[j]=Le,Y++}r.attributes=G,r.attributesNum=Y,r.index=D}function _(){let R=r.newAttributes;for(let F=0,Z=R.length;F<Z;F++)R[F]=0}function m(R){g(R,0)}function g(R,F){let Z=r.newAttributes,D=r.enabledAttributes,G=r.attributeDivisors;Z[R]=1,D[R]===0&&(i.enableVertexAttribArray(R),D[R]=1),G[R]!==F&&(i.vertexAttribDivisor(R,F),G[R]=F)}function y(){let R=r.newAttributes,F=r.enabledAttributes;for(let Z=0,D=F.length;Z<D;Z++)F[Z]!==R[Z]&&(i.disableVertexAttribArray(Z),F[Z]=0)}function S(R,F,Z,D,G,K,Y){Y===!0?i.vertexAttribIPointer(R,F,Z,G,K):i.vertexAttribPointer(R,F,Z,D,G,K)}function M(R,F,Z,D){_();let G=D.attributes,K=Z.getAttributes(),Y=F.defaultAttributeValues;for(let ue in K){let j=K[ue];if(j.location>=0){let le=G[ue];if(le===void 0&&(ue==="instanceMatrix"&&R.instanceMatrix&&(le=R.instanceMatrix),ue==="instanceColor"&&R.instanceColor&&(le=R.instanceColor)),le!==void 0){let he=le.normalized,Le=le.itemSize,Je=e.get(le);if(Je===void 0)continue;let Q=Je.buffer,Re=Je.type,Ge=Je.bytesPerElement,nt=Re===i.INT||Re===i.UNSIGNED_INT||le.gpuType===kc;if(le.isInterleavedBufferAttribute){let De=le.data,it=De.isInterleavedBuffer===!0?De.stride:De.itemSize,un=le.offset;if(De.isInstancedInterleavedBuffer||De.isInstancedBufferAttribute){for(let lt=0;lt<j.locationSize;lt++)g(j.location+lt,De.meshPerAttribute);R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let lt=0;lt<j.locationSize;lt++)m(j.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let lt=0;lt<j.locationSize;lt++)S(j.location+lt,Le/j.locationSize,Re,he,it*Ge,(un+Le/j.locationSize*lt)*Ge,nt)}else{if(le.isInstancedBufferAttribute){for(let De=0;De<j.locationSize;De++)g(j.location+De,le.meshPerAttribute);R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let De=0;De<j.locationSize;De++)m(j.location+De);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let De=0;De<j.locationSize;De++)S(j.location+De,Le/j.locationSize,Re,he,Le*Ge,Le/j.locationSize*De*Ge,nt)}}else if(Y!==void 0){let he=Y[ue];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(j.location,he);break;case 3:i.vertexAttrib3fv(j.location,he);break;case 4:i.vertexAttrib4fv(j.location,he);break;default:i.vertexAttrib1fv(j.location,he)}}}}y()}function A(){N();for(let R in n){let F=n[R];for(let Z in F){let D=F[Z];for(let G in D){let K=D[G];for(let Y in K)h(K[Y].object),delete K[Y];delete D[G]}}delete n[R]}}function E(R){if(n[R.id]===void 0)return;let F=n[R.id];for(let Z in F){let D=F[Z];for(let G in D){let K=D[G];for(let Y in K)h(K[Y].object),delete K[Y];delete D[G]}}delete n[R.id]}function v(R){for(let F in n){let Z=n[F];for(let D in Z){let G=Z[D];if(G[R.id]===void 0)continue;let K=G[R.id];for(let Y in K)h(K[Y].object),delete K[Y];delete G[R.id]}}}function T(R){for(let F in n){let Z=n[F],D=R.isInstancedMesh===!0?R.id:0,G=Z[D];if(G!==void 0){for(let K in G){let Y=G[K];for(let ue in Y)h(Y[ue].object),delete Y[ue];delete G[K]}delete Z[D],Object.keys(Z).length===0&&delete n[F]}}}function N(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function O2(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function B2(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==ns&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let T=v===ts&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==yi&&v!==ki&&!T&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:x,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,maxSamples:A,samples:E}}function z2(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ei,a=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let x=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,S=y*4,M=g.clippingState||null;l.value=M,M=h(x,f,S,d);for(let A=0;A!==S;++A)M[A]=t[A];g.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,x){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,x!==!0||m===null){let g=d+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,M=d;S!==_;++S,M+=4)o.copy(u[S]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var ja=class extends fi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Sa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gs(5,5,5),r=new zi({name:"CubemapFromEquirect",uniforms:Cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:di,blending:Tr});r.uniforms.tEquirect.value=t;let o=new ni(s,r),a=t.minFilter;return t.minFilter===Bs&&(t.minFilter=hi),new mo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Tp=256,k2=3,G2=20,Zp=256,$p=16,V2=3,H2=new z,W2=new _t,Ah=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new mo(1,10,null),this._boxMesh=new ni(new gs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=H2}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,x=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(W2));let m=new mo(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=x,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ep(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Tp,gp(e))}_fromTexture(e,t){e.mapping===Er||e.mapping===_o?this._setSize(e.image.length===0?Tp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ap(e,!1,!1),n=Math.log2(e)-k2;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ap(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Er||e.mapping===_o?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ep()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=X2(),this._integrationMaterial=q2());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/$p);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-V2)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Zp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Y2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Ap(i,e,t){return new ja(i,{minFilter:Bs,generateMipmaps:e,type:ts,colorSpace:ca,depthBuffer:t})}function Qa(i,e,t){return new zi({name:i,uniforms:e,vertexShader:bt.cube_vert,fragmentShader:t,side:di,blending:Tr,depthTest:!1,depthWrite:!1})}function X2(){return Qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zp}u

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
	`)}function q2(){return Qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:$p}},`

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
	`)}function Y2(){return Qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${G2}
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
	`)}function Ep(){return Qa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rp(){return Qa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Z2(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Oc||d===Bc)if(e.has(f)){let x=e.get(f).texture;return a(x,f.mapping)}else{let x=f.image;if(x&&x.height>0){let _=new ja(x.height);return _.fromEquirectangularTexture(i,f),e.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,x=d===Oc||d===Bc,_=d===Er||d===_o;if(x||_){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Ah(i)),m=x?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return x&&y&&y.height>0||_&&y&&l(y)?(n===null&&(n=new Ah(i)),m=x?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===Oc?f.mapping=Er:d===Bc&&(f.mapping=_o),f}function l(f){let d=0,x=6;for(let _=0;_<x;_++)f[_]!==void 0&&d++;return d===x}function c(f){let d=f.target;d.removeEventListener("dispose",c);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function $2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ra("WebGLRenderer: "+n+" extension not supported."),s}}}function J2(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(x=>delete s[x]);function a(x){l(x.target)}function l(x){x.index!==null&&e.remove(x.index);for(let m in x.attributes)e.remove(x.attributes[m]);x.removeEventListener("dispose",a),delete s[x.id],o.unregister(x);let _=r.get(x);_&&(e.remove(_),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,t.memory.geometries--}function c(x,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(x){let _=x.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function u(x){let _=x.index,m=x.attributes.position,g=0;if(m===void 0)return;let y=_!==null?_.array.length:m.array.length/3-1,S=m.count>=65535?xa:ga,M=new S(Math.ceil(y/3)*6,1),A=M.array;if(_!==null){let v=_.array;g=_.version;for(let T=0,N=0;T<y;T+=3){let P=v[T+0],R=v[T+1],F=v[T+2];A[N++]=P,A[N++]=R,A[N++]=R,A[N++]=F,A[N++]=F,A[N++]=P}}else{g=m.version;for(let v=0,T=0;v<y;v+=3){let N=v+0,P=v+1,R=v+2;A[T++]=N,A[T++]=P,A[T++]=P,A[T++]=R,A[T++]=R,A[T++]=N}}M.version=g;let E=r.get(x);E&&e.remove(E),r.set(x,M)}function f(x){let _=r.get(x);if(_){let m=x.index;m!==null&&_.version<m.version&&u(x)}else u(x);return r.get(x)}function d(){for(let x in s){let _=s[x].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function K2(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function j2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ht("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Q2(i,e,t){let n=new WeakMap,s=new cn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let N=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",N)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;d===!0&&(S=1),x===!0&&(S=2),_===!0&&(S=3);let M=a.attributes.position.count*S,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*A*4*u),v=new fa(E,M,A,u);v.type=ki,v.needsUpdate=!0;let T=S*4;for(let P=0;P<u;P++){let R=m[P],F=g[P],Z=y[P],D=M*A*4*P;for(let G=0;G<R.count;G++){let K=G*T;d===!0&&(s.fromBufferAttribute(R,G),E[D+K+0]=s.x,E[D+K+1]=s.y,E[D+K+2]=s.z,E[D+K+3]=0),x===!0&&(s.fromBufferAttribute(F,G),E[D+K+4]=s.x,E[D+K+5]=s.y,E[D+K+6]=s.z,E[D+K+7]=0),_===!0&&(s.fromBufferAttribute(Z,G),E[D+K+8]=s.x,E[D+K+9]=s.y,E[D+K+10]=s.z,E[D+K+11]=Z.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new Ce(M,A)},n.set(a,f),a.addEventListener("dispose",N)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let x=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ey(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var ty={[nf]:"LINEAR_TONE_MAPPING",[sf]:"REINHARD_TONE_MAPPING",[rf]:"CINEON_TONE_MAPPING",[of]:"ACES_FILMIC_TONE_MAPPING",[lf]:"AGX_TONE_MAPPING",[cf]:"NEUTRAL_TONE_MAPPING",[af]:"CUSTOM_TONE_MAPPING"};function ny(i,e,t,n,s,r){let o=new fi(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new $n;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));let u=new Sc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ni(h,u),d=new Va(-1,1,1,-1,0,1),x=null,_=null,m=!1,g,y=null,S=[],M=!1;this.setSize=function(A,E){o.setSize(A,E),a!==null&&a.setSize(A,E),l!==null&&l.setSize(A,E);for(let v=0;v<S.length;v++){let T=S[v];T.setSize&&T.setSize(A,E)}},this.setEffects=function(A){S=A,M=S.length>0&&S[0].isRenderPass===!0;let E=o.width,v=o.height;S.length>0&&a===null&&(a=new fi(E,v,{type:ts,depthBuffer:!1,stencilBuffer:!1}),l=new fi(E,v,{type:ts,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&S.some(N=>N.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&c===null&&(c=new Fs(E,v),r===!0&&(c.format=zs,c.type=Rr)),o.dispose(),o.depthTexture=T?c:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let N=0;N<S.length;N++){let P=S[N];P.setSize&&P.setSize(E,v),T&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(A,E){if(m||A.toneMapping===ys&&S.length===0)return!1;if(y=E,E!==null){let v=E.width,T=E.height;(o.width!==v||o.height!==T)&&this.setSize(v,T)}return M===!1&&A.setRenderTarget(o),g=A.toneMapping,A.toneMapping=ys,!0},this.hasRenderPass=function(){return M},this.end=function(A,E){A.toneMapping=g,m=!0;let v=o,T=a;for(let N=0;N<S.length;N++){let P=S[N];P.enabled!==!1&&(P.render(A,T,v,E),P.needsSwap!==!1&&(v=T,T=T===a?l:a))}if(x!==A.outputColorSpace||_!==A.toneMapping){x=A.outputColorSpace,_=A.toneMapping,u.defines={},Ut.getTransfer(x)===Zt&&(u.defines.SRGB_TRANSFER="");let N=ty[_];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,A.setRenderTarget(y),A.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Jp=new ui,Kp=new Fs(1,1),jp=new wa(1),Qp=new fa,em=new hc,tm=new Sa,Cp=[],Ip=[],Pp=new Float32Array(16),Lp=new Float32Array(9),Np=new Float32Array(4);function So(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Cp[s];if(r===void 0&&(r=new Float32Array(s),Cp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Un(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Rh(i,e){let t=Ip[e];t===void 0&&(t=new Int32Array(e),Ip[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function iy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;i.uniform2fv(this.addr,e),Fn(t,e)}}function ry(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Un(t,e))return;i.uniform3fv(this.addr,e),Fn(t,e)}}function oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;i.uniform4fv(this.addr,e),Fn(t,e)}}function ay(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Un(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,n))return;Np.set(n),i.uniformMatrix2fv(this.addr,!1,Np),Fn(t,n)}}function ly(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Un(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,n))return;Lp.set(n),i.uniformMatrix3fv(this.addr,!1,Lp),Fn(t,n)}}function cy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Un(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Fn(t,e)}else{if(Un(t,n))return;Pp.set(n),i.uniformMatrix4fv(this.addr,!1,Pp),Fn(t,n)}}function hy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;i.uniform2iv(this.addr,e),Fn(t,e)}}function fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;i.uniform3iv(this.addr,e),Fn(t,e)}}function dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;i.uniform4iv(this.addr,e),Fn(t,e)}}function py(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function my(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Un(t,e))return;i.uniform2uiv(this.addr,e),Fn(t,e)}}function gy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Un(t,e))return;i.uniform3uiv(this.addr,e),Fn(t,e)}}function xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Un(t,e))return;i.uniform4uiv(this.addr,e),Fn(t,e)}}function Ch(i){return i.version===0&&(i.compareFunction=yf,i.needsUpdate=!0),i}function _y(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ch(Kp):r=Jp,t.setTexture2D(e||r,s)}function yy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||em,s)}function vy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ch(jp):r=tm,t.setTextureCube(e||r,s)}function My(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qp,s)}function Sy(i){switch(i){case 5126:return iy;case 35664:return sy;case 35665:return ry;case 35666:return oy;case 35674:return ay;case 35675:return ly;case 35676:return cy;case 5124:case 35670:return hy;case 35667:case 35671:return uy;case 35668:case 35672:return fy;case 35669:case 35673:return dy;case 5125:return py;case 36294:return my;case 36295:return gy;case 36296:return xy;case 35678:case 36198:case 36298:case 36306:case 35682:return _y;case 35679:case 36299:case 36307:return yy;case 35680:case 36300:case 36308:case 36293:return vy;case 36289:case 36303:case 36311:case 36292:return My}}function by(i,e){i.uniform1fv(this.addr,e)}function wy(i,e){let t=So(e,this.size,2);i.uniform2fv(this.addr,t)}function Ty(i,e){let t=So(e,this.size,3);i.uniform3fv(this.addr,t)}function Ay(i,e){let t=So(e,this.size,4);i.uniform4fv(this.addr,t)}function Ey(i,e){let t=So(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ry(i,e){let t=So(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Cy(i,e){let t=So(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Iy(i,e){i.uniform1iv(this.addr,e)}function Py(i,e){i.uniform2iv(this.addr,e)}function Ly(i,e){i.uniform3iv(this.addr,e)}function Ny(i,e){i.uniform4iv(this.addr,e)}function Dy(i,e){i.uniform1uiv(this.addr,e)}function Uy(i,e){i.uniform2uiv(this.addr,e)}function Fy(i,e){i.uniform3uiv(this.addr,e)}function Oy(i,e){i.uniform4uiv(this.addr,e)}function By(i,e,t){let n=this.cache,s=e.length,r=Rh(t,s);Un(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ch(Kp):o=Jp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function zy(i,e,t){let n=this.cache,s=e.length,r=Rh(t,s);Un(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||em,r[o])}function ky(i,e,t){let n=this.cache,s=e.length,r=Rh(t,s);Un(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ch(jp):o=tm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Gy(i,e,t){let n=this.cache,s=e.length,r=Rh(t,s);Un(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Qp,r[o])}function Vy(i){switch(i){case 5126:return by;case 35664:return wy;case 35665:return Ty;case 35666:return Ay;case 35674:return Ey;case 35675:return Ry;case 35676:return Cy;case 5124:case 35670:return Iy;case 35667:case 35671:return Py;case 35668:case 35672:return Ly;case 35669:case 35673:return Ny;case 5125:return Dy;case 36294:return Uy;case 36295:return Fy;case 36296:return Oy;case 35678:case 36198:case 36298:case 36306:case 35682:return By;case 35679:case 36299:case 36307:return zy;case 35680:case 36300:case 36308:case 36293:return ky;case 36289:case 36303:case 36311:case 36292:return Gy}}var Pf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sy(t.type)}},Lf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Vy(t.type)}},Nf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Cf=/(\w+)(\])?(\[|\.)?/g;function Dp(i,e){i.seq.push(e),i.map[e.id]=e}function Hy(i,e,t){let n=i.name,s=n.length;for(Cf.lastIndex=0;;){let r=Cf.exec(n),o=Cf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Dp(t,c===void 0?new Pf(a,i,e):new Lf(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Nf(a),Dp(t,u)),t=u}}}var Mo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Hy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Up(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Wy=37297,Xy=0;function qy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Fp=new ut;function Yy(i){Ut._getMatrix(Fp,Ut.workingColorSpace,i);let e=`mat3( ${Fp.elements.map(t=>t.toFixed(4))} )`;switch(Ut.getTransfer(i)){case ha:return[e,"LinearTransferOETF"];case Zt:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Op(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+qy(i.getShaderSource(e),a)}else return r}function Zy(i,e){let t=Yy(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $y={[nf]:"Linear",[sf]:"Reinhard",[rf]:"Cineon",[of]:"ACESFilmic",[lf]:"AgX",[cf]:"Neutral",[af]:"Custom"};function Jy(i,e){let t=$y[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Th=new z;function Ky(){Ut.getLuminanceCoefficients(Th);let i=Th.x.toFixed(4),e=Th.y.toFixed(4),t=Th.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function Qy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ev(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ka(i){return i!==""}function Bp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function zp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Df(i){return i.replace(tv,nv)}function nv(i,e){let t=bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Df(t)}var iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kp(i){return i.replace(iv,sv)}function sv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var rv={[wr]:"SHADOWMAP_TYPE_PCF",[go]:"SHADOWMAP_TYPE_VSM"};function ov(i){return rv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var av={[_o]:"ENVMAP_MODE_REFRACTION"};function lv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":av[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var cv={[Fc]:"ENVMAP_BLENDING_MULTIPLY",[ep]:"ENVMAP_BLENDING_MIX",[tp]:"ENVMAP_BLENDING_ADD"};function hv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":cv[i.combine]||"ENVMAP_BLENDING_NONE"}function uv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ov(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=lv(t),u=hv(t),f=jy(t),d=Qy(r),x=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ka).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ka).join(`
`),m.length>0&&(m+=`
`)):(_=[Gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),m=[Gp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ys?"#define TONE_MAPPING":"",t.toneMapping!==ys?bt.tonemapping_pars_fragment:"",t.toneMapping!==ys?Jy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,Zy("linearToOutputTexel",t.outputColorSpace),Ky(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ka).join(`
`)),o=Df(o),o=Bp(o,t),o=zp(o,t),a=Df(a),a=Bp(a,t),a=zp(a,t),o=kp(o),a=kp(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Mf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+_+o,S=g+m+a,M=Up(s,s.VERTEX_SHADER,y),A=Up(s,s.FRAGMENT_SHADER,S);s.attachShader(x,M),s.attachShader(x,A),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function E(P){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(x)||"",F=s.getShaderInfoLog(M)||"",Z=s.getShaderInfoLog(A)||"",D=R.trim(),G=F.trim(),K=Z.trim(),Y=!0,ue=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,M,A);else{let j=Op(s,M,"vertex"),le=Op(s,A,"fragment");ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+D+`
`+j+`
`+le)}else D!==""?ot("WebGLProgram: Program Info Log:",D):(G===""||K==="")&&(ue=!1);ue&&(P.diagnostics={runnable:Y,programLog:D,vertexShader:{log:G,prefix:_},fragmentShader:{log:K,prefix:m}})}s.deleteShader(M),s.deleteShader(A),v=new Mo(s,x),T=ev(s,x)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(x,Wy)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Xy++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=A,this}var fv=0,Uf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ff(e),t.set(e,n)),n}},Ff=class{constructor(e){this.id=fv++,this.code=e,this.usedTimes=0}};function dv(i){return i===or||i===Za||i===$a}function pv(i,e,t,n,s,r){let o=new da,a=new Uf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function x(v,T,N,P,R,F){let Z=P.fog,D=R.geometry,G=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,Y=e.get(v.envMap||G,K),ue=f[v.type],j=n.precision;v.precision!==null&&(j=n.getMaxPrecision(v.precision),j!==v.precision&&ot("WebGLProgram.getParameters:",v.precision,"not supported, using",j,"instead."));let le=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,he=le!==void 0?le.length:0,Le=0;D.morphAttributes.position!==void 0&&(Le=1),D.morphAttributes.normal!==void 0&&(Le=2),D.morphAttributes.color!==void 0&&(Le=3);let Je,Q,Re,Ge;if(ue){let Fe=Ms[ue];Je=Fe.vertexShader,Q=Fe.fragmentShader}else{Je=v.vertexShader,Q=v.fragmentShader;let Fe=a.getVertexShaderStage(v),Kt=a.getFragmentShaderStage(v);a.update(v,Fe,Kt),Re=Fe.id,Ge=Kt.id}let nt=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),it=R.isInstancedMesh===!0,un=R.isBatchedMesh===!0,lt=!!v.map,Tt=!!v.matcap,Rt=!!Y,ce=Rt&&Y.isPMREMTexture===!0,ve=!!v.aoMap,xe=!!v.lightMap,ke=!!v.bumpMap&&v.wireframe===!1,Ie=!!v.normalMap,xt=!!v.displacementMap,Ke=!!v.emissiveMap,Ct=!!v.metalnessMap,Lt=!!v.roughnessMap,Wt=v.anisotropy>0,B=v.clearcoat>0,Ln=v.diffuseRoughness>0,At=v.dispersion>0,tn=v.retroreflectivity>0,Te=v.iridescence>0,Tn=v.sheen>0,st=v.transmission>0,ft=Wt&&!!v.anisotropyMap,I=B&&!!v.clearcoatMap,b=B&&!!v.clearcoatNormalMap,W=B&&!!v.clearcoatRoughnessMap,fe=Ln&&!!v.diffuseRoughnessMap,ae=Te&&!!v.iridescenceMap,_e=Te&&!!v.iridescenceThicknessMap,Ae=Tn&&!!v.sheenColorMap,ne=Tn&&!!v.sheenRoughnessMap,se=!!v.specularMap,Me=!!v.specularColorMap,U=!!v.specularIntensityMap,re=st&&!!v.transmissionMap,te=st&&!!v.thicknessMap,Se=!!v.gradientMap,me=!!v.alphaMap,ye=v.alphaTest>0,je=!!v.alphaHash,St=!!v.extensions,pe=ys;v.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(pe=i.toneMapping);let Qe=ce?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,yt={shaderID:ue,shaderType:v.type,shaderName:v.name,vertexShader:Je,fragmentShader:Q,defines:v.defines,customVertexShaderID:Re,customFragmentShaderID:Ge,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:j,batching:un,batchingColor:un&&R._colorsTexture!==null,instancing:it,instancingColor:it&&R.instanceColor!==null,instancingMorph:it&&R.morphTexture!==null,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Ut.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:lt,matcap:Tt,envMap:Rt,envMapMode:Rt&&Y.mapping,envMapPMREM:ce,envMapMaxLod:ce?Qe.length-1:null,envMapSize:ce?Qe[0].width:null,aoMap:ve,lightMap:xe,bumpMap:ke,normalMap:Ie,displacementMap:xt,emissiveMap:Ke,normalMapObjectSpace:Ie&&v.normalMapType===sp,normalMapTangentSpace:Ie&&v.normalMapType===bh,packedNormalMap:Ie&&v.normalMapType===bh&&dv(v.normalMap.format),metalnessMap:Ct,roughnessMap:Lt,anisotropy:Wt,anisotropyMap:ft,clearcoat:B,clearcoatMap:I,clearcoatNormalMap:b,clearcoatRoughnessMap:W,diffuseRoughness:Ln,diffuseRoughnessMap:fe,dispersion:At,retroreflection:tn,iridescence:Te,iridescenceMap:ae,iridescenceThicknessMap:_e,sheen:Tn,sheenColorMap:Ae,sheenRoughnessMap:ne,specularMap:se,specularColorMap:Me,specularIntensityMap:U,transmission:st,transmissionMap:re,thicknessMap:te,gradientMap:Se,opaque:v.transparent===!1&&v.blending===xo&&v.alphaToCoverage===!1,alphaMap:me,alphaTest:ye,alphaHash:je,combine:v.combine,mapUv:lt&&d(v.map.channel),aoMapUv:ve&&d(v.aoMap.channel),lightMapUv:xe&&d(v.lightMap.channel),bumpMapUv:ke&&d(v.bumpMap.channel),normalMapUv:Ie&&d(v.normalMap.channel),displacementMapUv:xt&&d(v.displacementMap.channel),emissiveMapUv:Ke&&d(v.emissiveMap.channel),metalnessMapUv:Ct&&d(v.metalnessMap.channel),roughnessMapUv:Lt&&d(v.roughnessMap.channel),anisotropyMapUv:ft&&d(v.anisotropyMap.channel),clearcoatMapUv:I&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:ne&&d(v.sheenRoughnessMap.channel),specularMapUv:se&&d(v.specularMap.channel),specularColorMapUv:Me&&d(v.specularColorMap.channel),specularIntensityMapUv:U&&d(v.specularIntensityMap.channel),transmissionMapUv:re&&d(v.transmissionMap.channel),thicknessMapUv:te&&d(v.thicknessMap.channel),alphaMapUv:me&&d(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Ie||Wt),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!D.attributes.uv&&(lt||me),fog:!!Z,useFog:v.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&Ie===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:De,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:Le,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:F.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:lt&&v.map.isVideoTexture===!0&&Ut.getTransfer(v.map.colorSpace)===Zt,decodeVideoTextureEmissive:Ke&&v.emissiveMap.isVideoTexture===!0&&Ut.getTransfer(v.emissiveMap.colorSpace)===Zt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===_s,flipSided:v.side===di,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:St&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&v.extensions.multiDraw===!0||un)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function _(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let N in v.defines)T.push(N),T.push(v.defines[N]);return v.isRawShaderMaterial===!1&&(m(T,v),g(T,v),T.push(i.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function m(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function g(v,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let T=f[v.type],N;if(T){let P=Ms[T];N=Sp.clone(P.uniforms)}else N=v.uniforms;return N}function S(v,T){let N=h.get(T);return N!==void 0?++N.usedTimes:(N=new uv(i,T,v,s),c.push(N),h.set(T,N)),N}function M(v){if(--v.usedTimes===0){let T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function A(v){a.remove(v)}function E(){a.dispose()}return{getParameters:x,getProgramCacheKey:_,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:A,programs:c,dispose:E}}function mv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function gv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Vp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Hp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,x,_,m,g){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:x,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=x,y.materialVariant=o(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=m,y.group=g),e++,y}function l(f,d,x,_,m,g,y){y.reversedDepth===!0&&(m=-m);let S=a(f,d,x,_,m,g);x.transmission>0?n.push(S):x.transparent===!0?s.push(S):t.push(S)}function c(f,d,x,_,m,g){let y=a(f,d,x,_,m,g);x.transmission>0?n.unshift(y):x.transparent===!0?s.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||gv),n.length>1&&n.sort(d||Vp),s.length>1&&s.sort(d||Vp)}function u(){for(let f=e,d=i.length;f<d;f++){let x=i[f];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function xv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Hp,i.set(n,[o])):s>=r.length?(o=new Hp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function _v(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new _t};break;case"SpotLight":t={position:new z,direction:new z,color:new _t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new _t,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new _t,groundColor:new _t};break;case"RectAreaLight":t={color:new _t,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function yv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var vv=0;function Mv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Sv(i){let e=new _v,t=yv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new z);let s=new z,r=new Gt,o=new Gt;function a(c){let h=0,u=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let d=0,x=0,_=0,m=0,g=0,y=0,S=0,M=0,A=0,E=0,v=0,T=0,N=0,P=0;c.sort(Mv);for(let F=0,Z=c.length;F<Z;F++){let D=c[F],G=D.color,K=D.intensity,Y=D.distance,ue=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===or?ue=D.shadow.map.texture:ue=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=G.r*K,u+=G.g*K,f+=G.b*K;else if(D.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(D.sh.coefficients[j],K);P++}else if(D.isSunLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let le=D.shadow,he=t.get(D);he.shadowIntensity=le.intensity,he.shadowBias=le.bias,he.shadowNormalBias=le.normalBias,he.shadowRadius=le.radius,he.shadowMapSize.copy(le.mapSize).multiply(le.getFrameExtents()),n.sunShadow[x]=he,n.sunShadowMap[x]=ue;let Le=le.getViewportCount();for(let Je=0;Je<Le;Je++)n.sunShadowMatrix[_+Je]=le.getMatrix(Je),n.sunShadowCascade[_+Je]=le._cascadeData[Je];_+=Le,x++}n.sun[d]=j,d++}else if(D.isDirectionalLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let le=D.shadow,he=t.get(D);he.shadowIntensity=le.intensity,he.shadowBias=le.bias,he.shadowNormalBias=le.normalBias,he.shadowRadius=le.radius,he.shadowMapSize=le.mapSize,n.directionalShadow[m]=he,n.directionalShadowMap[m]=ue,n.directionalShadowMatrix[m]=D.shadow.matrix,A++}n.directional[m]=j,m++}else if(D.isSpotLight){let j=e.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(G).multiplyScalar(K),j.distance=Y,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,n.spot[y]=j;let le=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,le.updateMatrices(D),D.castShadow&&N++),n.spotLightMatrix[y]=le.matrix,D.castShadow){let he=t.get(D);he.shadowIntensity=le.intensity,he.shadowBias=le.bias,he.shadowNormalBias=le.normalBias,he.shadowRadius=le.radius,he.shadowMapSize=le.mapSize,n.spotShadow[y]=he,n.spotShadowMap[y]=ue,v++}y++}else if(D.isRectAreaLight){let j=e.get(D);j.color.copy(G).multiplyScalar(K),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),n.rectArea[S]=j,S++}else if(D.isPointLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let le=D.shadow,he=t.get(D);he.shadowIntensity=le.intensity,he.shadowBias=le.bias,he.shadowNormalBias=le.normalBias,he.shadowRadius=le.radius,he.shadowMapSize=le.mapSize,he.shadowCameraNear=le.camera.near,he.shadowCameraFar=le.camera.far,n.pointShadow[g]=he,n.pointShadowMap[g]=ue,n.pointShadowMatrix[g]=D.shadow.matrix,E++}n.point[g]=j,g++}else if(D.isHemisphereLight){let j=e.get(D);j.skyColor.copy(D.color).multiplyScalar(K),j.groundColor.copy(D.groundColor).multiplyScalar(K),n.hemi[M]=j,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Oe.LTC_FLOAT_1,n.rectAreaLTC2=Oe.LTC_FLOAT_2):(n.rectAreaLTC1=Oe.LTC_HALF_1,n.rectAreaLTC2=Oe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==S||R.hemiLength!==M||R.numSunShadows!==x||R.numDirectionalShadows!==A||R.numPointShadows!==E||R.numSpotShadows!==v||R.numSpotMaps!==T||R.numLightProbes!==P)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=S,n.point.length=g,n.hemi.length=M,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+T-N,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=N,n.numLightProbes=P,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=y,R.rectAreaLength=S,R.hemiLength=M,R.numSunShadows=x,R.numDirectionalShadows=A,R.numPointShadows=E,R.numSpotShadows=v,R.numSpotMaps=T,R.numLightProbes=P,n.version=vv++)}function l(c,h){let u=0,f=0,d=0,x=0,_=0,m=0,g=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let M=c[y];if(M.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),f++}else if(M.isSpotLight){let A=n.spot[x];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),x++}else if(M.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Wp(i){let e=new Sv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function bv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Wp(i),e.set(s,[a])):r>=o.length?(a=new Wp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Tv=`uniform sampler2D shadow_pass;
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
}`,Av=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Ev=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Xp=new Gt,Ja=new z,If=new z;function Rv(i,e,t){let n=new ms,s=new Ce,r=new Ce,o=new cn,a=new bc,l=new wc,c={},h=t.maxTextureSize,u={[rr]:di,[di]:rr,[_s]:_s},f=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ce},radius:{value:4}},vertexShader:wv,fragmentShader:Tv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let x=new $n;x.setAttribute("position",new Ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ni(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wr;let g=this.type;this.render=function(E,v,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===U0&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wr);let N=i.getRenderTarget(),P=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Tr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let Z=g!==this.type;Z&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(G=>G.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,G=E.length;D<G;D++){let K=E[D],Y=K.shadow;if(Y===void 0){ot("WebGLShadowMap:",K,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let ue=Y.getFrameExtents();s.multiply(ue),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ue.x),s.x=r.x*ue.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ue.y),s.y=r.y*ue.y,Y.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=j,Y.map===null||Z===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===go){if(K.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new fi(s.x,s.y,{format:or,type:ts,minFilter:hi,magFilter:hi,generateMipmaps:!1}),Y.map.texture.name=K.name+".shadowMap",Y.map.depthTexture=new Fs(s.x,s.y,ki),Y.map.depthTexture.name=K.name+".shadowMapDepth",Y.map.depthTexture.format=Ns,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Hn,Y.map.depthTexture.magFilter=Hn}else K.isPointLight?(Y.map=new ja(s.x),Y.map.depthTexture=new wa(s.x,es)):(Y.map=new fi(s.x,s.y),Y.map.depthTexture=new Fs(s.x,s.y,es)),Y.map.depthTexture.name=K.name+".shadowMap",Y.map.depthTexture.format=Ns,this.type===wr?(Y.map.depthTexture.compareFunction=j?_f:xf,Y.map.depthTexture.minFilter=hi,Y.map.depthTexture.magFilter=hi):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Hn,Y.map.depthTexture.magFilter=Hn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let le=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();K.isPointLight!==!0&&Y.updateMatrices(K,T);let he=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:T.layers;for(let Le=0;Le<le;Le++){let Je=Y.getCamera(Le);if(K.isPointLight){let Q=Y.camera,Re=Y.matrix,Ge=K.distance||Q.far;Ge!==Q.far&&(Q.far=Ge,Q.updateProjectionMatrix()),Ja.setFromMatrixPosition(K.matrixWorld),Q.position.copy(Ja),If.copy(Q.position),If.add(Av[Le]),Q.up.copy(Ev[Le]),Q.lookAt(If),Q.updateMatrixWorld(),Re.makeTranslation(-Ja.x,-Ja.y,-Ja.z),Xp.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Xp,Q.coordinateSystem,Q.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,Le),i.clear();else{Le===0&&(i.setRenderTarget(Y.map),i.clear());let Q=Y.getViewport(Le);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),F.viewport(o)}n=Y.getFrustum(Le),M(v,T,Je,K,he,this.type)}Y.isPointLightShadow!==!0&&this.type===go&&y(Y,T),Y.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(N,P,R)};function y(E,v){let T=e.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new fi(s.x,s.y,{format:or,type:ts}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(v,null,T,f,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(v,null,T,d,_,null)}function S(E,v,T,N){let P=null,R=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)P=R;else if(P=T.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=P.uuid,Z=v.uuid,D=c[F];D===void 0&&(D={},c[F]=D);let G=D[Z];G===void 0&&(G=P.clone(),D[Z]=G,v.addEventListener("dispose",A)),P=G}if(P.visible=v.visible,P.wireframe=v.wireframe,N===go?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:u[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let F=i.properties.get(P);F.light=T}return P}function M(E,v,T,N,P,R){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===go)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let D=e.update(E),G=E.material;if(Array.isArray(G)){let K=D.groups;for(let Y=0,ue=K.length;Y<ue;Y++){let j=K[Y],le=G[j.materialIndex];if(le&&le.visible){let he=S(E,le,N,R);E.onBeforeShadow(i,E,v,T,D,he,j),i.renderBufferDirect(T,null,D,he,E,j),E.onAfterShadow(i,E,v,T,D,he,j)}}}else if(G.visible){let K=S(E,G,N,R);E.onBeforeShadow(i,E,v,T,D,K,null),i.renderBufferDirect(T,null,D,K,E,null),E.onAfterShadow(i,E,v,T,D,K,null)}}let Z=E.children;for(let D=0,G=Z.length;D<G;D++)M(Z[D],v,T,N,P,R)}function A(E){E.target.removeEventListener("dispose",A);for(let T in c){let N=c[T],P=E.target.uuid;P in N&&(N[P].dispose(),delete N[P])}}}function Cv(i,e){function t(){let U=!1,re=new cn,te=null,Se=new cn(0,0,0,0);return{setMask:function(me){te!==me&&!U&&(i.colorMask(me,me,me,me),te=me)},setLocked:function(me){U=me},setClear:function(me,ye,je,St,pe){pe===!0&&(me*=St,ye*=St,je*=St),re.set(me,ye,je,St),Se.equals(re)===!1&&(i.clearColor(me,ye,je,St),Se.copy(re))},reset:function(){U=!1,te=null,Se.set(-1,0,0,0)}}}function n(){let U=!1,re=!1,te=null,Se=null,me=null;return{setReversed:function(ye){if(re!==ye){let je=e.get("EXT_clip_control");ye?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),re=ye;let St=me;me=null,this.setClear(St)}},getReversed:function(){return re},setTest:function(ye){ye?De(i.DEPTH_TEST):it(i.DEPTH_TEST)},setMask:function(ye){te!==ye&&!U&&(i.depthMask(ye),te=ye)},setFunc:function(ye){if(re&&(ye=mp[ye]),Se!==ye){switch(ye){case Kl:i.depthFunc(i.NEVER);break;case jl:i.depthFunc(i.ALWAYS);break;case Ql:i.depthFunc(i.LESS);break;case eo:i.depthFunc(i.LEQUAL);break;case ec:i.depthFunc(i.EQUAL);break;case tc:i.depthFunc(i.GEQUAL);break;case nc:i.depthFunc(i.GREATER);break;case ic:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=ye}},setLocked:function(ye){U=ye},setClear:function(ye){me!==ye&&(me=ye,re&&(ye=1-ye),i.clearDepth(ye))},reset:function(){U=!1,te=null,Se=null,me=null,re=!1}}}function s(){let U=!1,re=null,te=null,Se=null,me=null,ye=null,je=null,St=null,pe=null;return{setTest:function(Qe){U||(Qe?De(i.STENCIL_TEST):it(i.STENCIL_TEST))},setMask:function(Qe){re!==Qe&&!U&&(i.stencilMask(Qe),re=Qe)},setFunc:function(Qe,yt,Fe){(te!==Qe||Se!==yt||me!==Fe)&&(i.stencilFunc(Qe,yt,Fe),te=Qe,Se=yt,me=Fe)},setOp:function(Qe,yt,Fe){(ye!==Qe||je!==yt||St!==Fe)&&(i.stencilOp(Qe,yt,Fe),ye=Qe,je=yt,St=Fe)},setLocked:function(Qe){U=Qe},setClear:function(Qe){pe!==Qe&&(i.clearStencil(Qe),pe=Qe)},reset:function(){U=!1,re=null,te=null,Se=null,me=null,ye=null,je=null,St=null,pe=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,x=[],_=null,m=!1,g=null,y=null,S=null,M=null,A=null,E=null,v=null,T=new _t(0,0,0),N=0,P=!1,R=null,F=null,Z=null,D=null,G=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ue=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(j)[1]),Y=ue>=1):j.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Y=ue>=2);let le=null,he={},Le=i.getParameter(i.SCISSOR_BOX),Je=i.getParameter(i.VIEWPORT),Q=new cn().fromArray(Le),Re=new cn().fromArray(Je);function Ge(U,re,te,Se){let me=new Uint8Array(4),ye=i.createTexture();i.bindTexture(U,ye),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<te;je++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(re+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return ye}let nt={};nt[i.TEXTURE_2D]=Ge(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=Ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=Ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=Ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),De(i.DEPTH_TEST),o.setFunc(eo),ke(!1),Ie(Ju),De(i.CULL_FACE),ve(Tr);function De(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function it(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function un(U,re){return f[U]!==re?(i.bindFramebuffer(U,re),f[U]=re,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=re),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=re),!0):!1}function lt(U,re){let te=x,Se=!1;if(U){te=d.get(re),te===void 0&&(te=[],d.set(re,te));let me=U.textures;if(te.length!==me.length||te[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,je=me.length;ye<je;ye++)te[ye]=i.COLOR_ATTACHMENT0+ye;te.length=me.length,Se=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,Se=!0);Se&&i.drawBuffers(te)}function Tt(U){return _!==U?(i.useProgram(U),_=U,!0):!1}let Rt={[Ar]:i.FUNC_ADD,[O0]:i.FUNC_SUBTRACT,[B0]:i.FUNC_REVERSE_SUBTRACT};Rt[z0]=i.MIN,Rt[k0]=i.MAX;let ce={[G0]:i.ZERO,[V0]:i.ONE,[H0]:i.SRC_COLOR,[ef]:i.SRC_ALPHA,[$0]:i.SRC_ALPHA_SATURATE,[Y0]:i.DST_COLOR,[X0]:i.DST_ALPHA,[W0]:i.ONE_MINUS_SRC_COLOR,[tf]:i.ONE_MINUS_SRC_ALPHA,[Z0]:i.ONE_MINUS_DST_COLOR,[q0]:i.ONE_MINUS_DST_ALPHA,[J0]:i.CONSTANT_COLOR,[K0]:i.ONE_MINUS_CONSTANT_COLOR,[j0]:i.CONSTANT_ALPHA,[Q0]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(U,re,te,Se,me,ye,je,St,pe,Qe){if(U===Tr){m===!0&&(it(i.BLEND),m=!1);return}if(m===!1&&(De(i.BLEND),m=!0),U!==F0){if(U!==g||Qe!==P){if((y!==Ar||A!==Ar)&&(i.blendEquation(i.FUNC_ADD),y=Ar,A=Ar),Qe)switch(U){case xo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ku:i.blendFunc(i.ONE,i.ONE);break;case ju:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ht("WebGLState: Invalid blending: ",U);break}else switch(U){case xo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ku:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ju:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qu:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",U);break}S=null,M=null,E=null,v=null,T.set(0,0,0),N=0,g=U,P=Qe}return}me=me||re,ye=ye||te,je=je||Se,(re!==y||me!==A)&&(i.blendEquationSeparate(Rt[re],Rt[me]),y=re,A=me),(te!==S||Se!==M||ye!==E||je!==v)&&(i.blendFuncSeparate(ce[te],ce[Se],ce[ye],ce[je]),S=te,M=Se,E=ye,v=je),(St.equals(T)===!1||pe!==N)&&(i.blendColor(St.r,St.g,St.b,pe),T.copy(St),N=pe),g=U,P=!1}function xe(U,re){U.side===_s?it(i.CULL_FACE):De(i.CULL_FACE);let te=U.side===di;re&&(te=!te),ke(te),U.blending===xo&&U.transparent===!1?ve(Tr):ve(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let Se=U.stencilWrite;a.setTest(Se),Se&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ke(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?De(i.SAMPLE_ALPHA_TO_COVERAGE):it(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(U){R!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),R=U)}function Ie(U){U!==N0?(De(i.CULL_FACE),U!==F&&(U===Ju?i.cullFace(i.BACK):U===D0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):it(i.CULL_FACE),F=U}function xt(U){U!==Z&&(Y&&i.lineWidth(U),Z=U)}function Ke(U,re,te){U?(De(i.POLYGON_OFFSET_FILL),(D!==re||G!==te)&&(D=re,G=te,o.getReversed()&&(re=-re,te=-te),i.polygonOffset(re,te))):it(i.POLYGON_OFFSET_FILL)}function Ct(U){U?De(i.SCISSOR_TEST):it(i.SCISSOR_TEST)}function Lt(U){U===void 0&&(U=i.TEXTURE0+K-1),le!==U&&(i.activeTexture(U),le=U)}function Wt(U,re,te){te===void 0&&(le===null?te=i.TEXTURE0+K-1:te=le);let Se=he[te];Se===void 0&&(Se={type:void 0,texture:void 0},he[te]=Se),(Se.type!==U||Se.texture!==re)&&(le!==te&&(i.activeTexture(te),le=te),i.bindTexture(U,re||nt[U]),Se.type=U,Se.texture=re)}function B(){let U=he[le];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Ln(){try{i.compressedTexImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function At(){try{i.compressedTexImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function tn(){try{i.texSubImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function Te(){try{i.texSubImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function Tn(){try{i.compressedTexSubImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function st(){try{i.compressedTexSubImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function ft(){try{i.texStorage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function I(){try{i.texStorage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function b(){try{i.texImage2D(...arguments)}catch(U){ht("WebGLState:",U)}}function W(){try{i.texImage3D(...arguments)}catch(U){ht("WebGLState:",U)}}function fe(U){return u[U]!==void 0?u[U]:i.getParameter(U)}function ae(U,re){u[U]!==re&&(i.pixelStorei(U,re),u[U]=re)}function _e(U){Q.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Q.copy(U))}function Ae(U){Re.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Re.copy(U))}function ne(U,re){let te=c.get(re);te===void 0&&(te=new WeakMap,c.set(re,te));let Se=te.get(U);Se===void 0&&(Se=i.getUniformBlockIndex(re,U.name),i.uniformBlockBinding(re,Se,Se),te.set(U,Se))}function se(U,re,te){let me=c.get(re).get(U);l[me]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,te),l[me]=te)}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},le=null,he={},f={},l={},d=new WeakMap,x=[],_=null,m=!1,g=null,y=null,S=null,M=null,A=null,E=null,v=null,T=new _t(0,0,0),N=0,P=!1,R=null,F=null,Z=null,D=null,G=null,Q.set(0,0,i.canvas.width,i.canvas.height),Re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:De,disable:it,bindFramebuffer:un,drawBuffers:lt,useProgram:Tt,setBlending:ve,setMaterial:xe,setFlipSided:ke,setCullFace:Ie,setLineWidth:xt,setPolygonOffset:Ke,setScissorTest:Ct,activeTexture:Lt,bindTexture:Wt,unbindTexture:B,compressedTexImage2D:Ln,compressedTexImage3D:At,texImage2D:b,texImage3D:W,pixelStorei:ae,getParameter:fe,updateUBOMapping:ne,uniformBlockBinding:se,texStorage2D:ft,texStorage3D:I,texSubImage2D:tn,texSubImage3D:Te,compressedTexSubImage2D:Tn,compressedTexSubImage3D:st,scissor:_e,viewport:Ae,reset:Me}}function Iv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ce,h=new WeakMap,u=new Set,f,d=new WeakMap,x=new Set,_=new FinalizationRegistry(I=>x.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,b){return m?new OffscreenCanvas(I,b):ua("canvas")}function y(I,b,W){let fe=1,ae=ft(I);if((ae.width>W||ae.height>W)&&(fe=W/Math.max(ae.width,ae.height)),fe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let _e=Math.floor(fe*ae.width),Ae=Math.floor(fe*ae.height);f===void 0&&(f=g(_e,Ae));let ne=b?g(_e,Ae):f;return ne.width=_e,ne.height=Ae,ne.getContext("2d").drawImage(I,0,0,_e,Ae),ot("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+_e+"x"+Ae+")."),ne}else return"data"in I&&ot("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),I;return I}function S(I){return I.generateMipmaps}function M(I){i.generateMipmap(I)}function A(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(I,b,W,fe,ae,_e=!1){if(I!==null){if(i[I]!==void 0)return i[I];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ae;fe&&(Ae=e.get("EXT_texture_norm16"),Ae||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=b;if(b===i.RED&&(W===i.FLOAT&&(ne=i.R32F),W===i.HALF_FLOAT&&(ne=i.R16F),W===i.UNSIGNED_BYTE&&(ne=i.R8),W===i.UNSIGNED_SHORT&&Ae&&(ne=Ae.R16_EXT),W===i.SHORT&&Ae&&(ne=Ae.R16_SNORM_EXT)),b===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.R8UI),W===i.UNSIGNED_SHORT&&(ne=i.R16UI),W===i.UNSIGNED_INT&&(ne=i.R32UI),W===i.BYTE&&(ne=i.R8I),W===i.SHORT&&(ne=i.R16I),W===i.INT&&(ne=i.R32I)),b===i.RG&&(W===i.FLOAT&&(ne=i.RG32F),W===i.HALF_FLOAT&&(ne=i.RG16F),W===i.UNSIGNED_BYTE&&(ne=i.RG8),W===i.UNSIGNED_SHORT&&Ae&&(ne=Ae.RG16_EXT),W===i.SHORT&&Ae&&(ne=Ae.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.RG8UI),W===i.UNSIGNED_SHORT&&(ne=i.RG16UI),W===i.UNSIGNED_INT&&(ne=i.RG32UI),W===i.BYTE&&(ne=i.RG8I),W===i.SHORT&&(ne=i.RG16I),W===i.INT&&(ne=i.RG32I)),b===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),W===i.UNSIGNED_INT&&(ne=i.RGB32UI),W===i.BYTE&&(ne=i.RGB8I),W===i.SHORT&&(ne=i.RGB16I),W===i.INT&&(ne=i.RGB32I)),b===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),W===i.UNSIGNED_INT&&(ne=i.RGBA32UI),W===i.BYTE&&(ne=i.RGBA8I),W===i.SHORT&&(ne=i.RGBA16I),W===i.INT&&(ne=i.RGBA32I)),b===i.RGB&&(W===i.UNSIGNED_SHORT&&Ae&&(ne=Ae.RGB16_EXT),W===i.SHORT&&Ae&&(ne=Ae.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),b===i.RGBA){let se=_e?ha:Ut.getTransfer(ae);W===i.FLOAT&&(ne=i.RGBA32F),W===i.HALF_FLOAT&&(ne=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ne=se===Zt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&Ae&&(ne=Ae.RGBA16_EXT),W===i.SHORT&&Ae&&(ne=Ae.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function v(I,b){let W;return I?b===null||b===es||b===Rr?W=i.DEPTH24_STENCIL8:b===ki?W=i.DEPTH32F_STENCIL8:b===yo&&(W=i.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===es||b===Rr?W=i.DEPTH_COMPONENT24:b===ki?W=i.DEPTH_COMPONENT32F:b===yo&&(W=i.DEPTH_COMPONENT16),W}function T(I,b){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Hn&&I.minFilter!==hi?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function N(I){let b=new WeakRef(I);n.get(I).__ref=b,x.add(b),_.register(I,b,b)}function P(I){let b=n.get(I).__ref;b!==void 0&&(x.delete(b),_.unregister(b))}function R(I){Z(I.target)}function F(I){D(I.target)}function Z(I){I.removeEventListener("dispose",R),P(I),K(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function D(I){I.removeEventListener("dispose",F),P(I),ue(I)}function G(){for(let I of x){let b=I.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):Z(b))}x.clear(),u.clear()}function K(I){let b=n.get(I);if(b.__webglInit===void 0)return;let W=I.source,fe=d.get(W);if(fe){let ae=fe[b.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&Y(I),Object.keys(fe).length===0&&d.delete(W)}n.remove(I)}function Y(I){let b=n.get(I);i.deleteTexture(b.__webglTexture);let W=I.source,fe=d.get(W);delete fe[b.__cacheKey],o.memory.textures--}function ue(I){let b=n.get(I);b.__depthDisposeCallback&&b.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&Z(W),I.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(b.__webglFramebuffer[ae]))for(let _e=0;_e<b.__webglFramebuffer[ae].length;_e++)i.deleteFramebuffer(b.__webglFramebuffer[ae][_e]);else i.deleteFramebuffer(b.__webglFramebuffer[ae]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ae])}else{if(Array.isArray(b.__webglFramebuffer))for(let ae=0;ae<b.__webglFramebuffer.length;ae++)i.deleteFramebuffer(b.__webglFramebuffer[ae]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ae=0;ae<b.__webglColorRenderbuffer.length;ae++)b.__webglColorRenderbuffer[ae]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ae]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let fe=I.textures;for(let ae=0,_e=fe.length;ae<_e;ae++){let Ae=n.get(fe[ae]);Ae.__webglTexture&&(i.deleteTexture(Ae.__webglTexture),o.memory.textures--),n.remove(fe[ae])}n.remove(I)}let j=0;function le(){j=0}function he(){return j}function Le(I){j=I}function Je(){let I=j;return I>=s.maxTextures&&ot("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,I}function Q(I){let b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.mipmapsAutoUpdate),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function Re(I,b){let W=n.get(I);if(I.isVideoTexture&&Tn(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let fe=I.image;if(fe===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(W,I,b);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+b)}function Ge(I,b){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){xe(W,I,b);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+b)}function nt(I,b){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){xe(W,I,b);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+b)}function De(I,b){let W=n.get(I);if(I.version>0&&W.__version!==I.version){ke(W,I,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+b)}let it={[sc]:i.REPEAT,[hs]:i.CLAMP_TO_EDGE,[rc]:i.MIRRORED_REPEAT},un={[Hn]:i.NEAREST,[np]:i.NEAREST_MIPMAP_NEAREST,[Ha]:i.NEAREST_MIPMAP_LINEAR,[hi]:i.LINEAR,[zc]:i.LINEAR_MIPMAP_NEAREST,[Bs]:i.LINEAR_MIPMAP_LINEAR},lt={[op]:i.NEVER,[yf]:i.ALWAYS,[ap]:i.LESS,[xf]:i.LEQUAL,[lp]:i.EQUAL,[_f]:i.GEQUAL,[cp]:i.GREATER,[hp]:i.NOTEQUAL};function Tt(I,b){if(b.type===ki&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===hi||b.magFilter===zc||b.magFilter===Ha||b.magFilter===Bs||b.minFilter===hi||b.minFilter===zc||b.minFilter===Ha||b.minFilter===Bs)&&ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,it[b.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,it[b.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,it[b.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,un[b.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,un[b.minFilter]),b.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,lt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Hn||b.minFilter!==Ha&&b.minFilter!==Bs||b.type===ki&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Rt(I,b){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",R),N(b));let fe=b.source,ae=d.get(fe);ae===void 0&&(ae={},d.set(fe,ae));let _e=Q(b);if(_e!==I.__cacheKey){ae[_e]===void 0&&(ae[_e]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ae[_e].usedTimes++;let Ae=ae[I.__cacheKey];Ae!==void 0&&(ae[I.__cacheKey].usedTimes--,Ae.usedTimes===0&&Y(b)),I.__cacheKey=_e,I.__webglTexture=ae[_e].texture}return W}function ce(I,b,W){return Math.floor(Math.floor(I/W)/b)}function ve(I,b,W,fe){let _e=I.updateRanges;if(_e.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,W,fe,b.data);else{_e.sort((U,re)=>U.start-re.start);let Ae=0;for(let U=1;U<_e.length;U++){let re=_e[Ae],te=_e[U],Se=re.start+re.count,me=ce(te.start,b.width,4),ye=ce(re.start,b.width,4);te.start<=Se+1&&me===ye&&ce(te.start+te.count-1,b.width,4)===me?re.count=Math.max(re.count,te.start+te.count-re.start):(++Ae,_e[Ae]=te)}_e.length=Ae+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),Me=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let U=0,re=_e.length;U<re;U++){let te=_e[U],Se=Math.floor(te.start/4),me=Math.ceil(te.count/4),ye=Se%b.width,je=Math.floor(Se/b.width),St=me,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,je),t.texSubImage2D(i.TEXTURE_2D,0,ye,je,St,pe,W,fe,b.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me)}}function xe(I,b,W){let fe=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(fe=i.TEXTURE_3D);let ae=Rt(I,b),_e=b.source;t.bindTexture(fe,I.__webglTexture,i.TEXTURE0+W);let Ae=n.get(_e);if(_e.version!==Ae.__version||ae===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let pe=Ut.getPrimaries(Ut.workingColorSpace),Qe=b.colorSpace===ks?null:Ut.getPrimaries(b.colorSpace),yt=b.colorSpace===ks||pe===Qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let se=y(b.image,!1,s.maxTextureSize);se=st(b,se);let Me=r.convert(b.format,b.colorSpace),U=r.convert(b.type),re=E(b.internalFormat,Me,U,b.normalized,b.colorSpace,b.isVideoTexture);Tt(fe,b);let te,Se=b.mipmaps,me=b.isVideoTexture!==!0,ye=Ae.__version===void 0||ae===!0,je=_e.dataReady,St=T(b,se);if(b.isDepthTexture)re=v(b.format===zs,b.type),ye&&(me?t.texStorage2D(i.TEXTURE_2D,1,re,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,re,se.width,se.height,0,Me,U,null));else if(b.isDataTexture)if(Se.length>0){me&&ye&&t.texStorage2D(i.TEXTURE_2D,St,re,Se[0].width,Se[0].height);for(let pe=0,Qe=Se.length;pe<Qe;pe++)te=Se[pe],me?je&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,te.width,te.height,Me,U,te.data):t.texImage2D(i.TEXTURE_2D,pe,re,te.width,te.height,0,Me,U,te.data);b.generateMipmaps=!1}else me?(ye&&t.texStorage2D(i.TEXTURE_2D,St,re,se.width,se.height),je&&ve(b,se,Me,U)):t.texImage2D(i.TEXTURE_2D,0,re,se.width,se.height,0,Me,U,se.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){me&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,St,re,Se[0].width,Se[0].height,se.depth);for(let pe=0,Qe=Se.length;pe<Qe;pe++)if(te=Se[pe],b.format!==ns)if(Me!==null)if(me){if(je)if(b.layerUpdates.size>0){let yt=Rf(te.width,te.height,b.format,b.type);for(let Fe of b.layerUpdates){let Kt=te.data.subarray(Fe*yt/te.data.BYTES_PER_ELEMENT,(Fe+1)*yt/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Fe,te.width,te.height,1,Me,Kt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,te.width,te.height,se.depth,Me,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,re,te.width,te.height,se.depth,0,te.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?je&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,te.width,te.height,se.depth,Me,U,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,re,te.width,te.height,se.depth,0,Me,U,te.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{me&&ye&&t.texStorage2D(i.TEXTURE_2D,St,re,Se[0].width,Se[0].height);for(let pe=0,Qe=Se.length;pe<Qe;pe++)te=Se[pe],b.format!==ns?Me!==null?me?je&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,te.width,te.height,Me,te.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,re,te.width,te.height,0,te.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?je&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,te.width,te.height,Me,U,te.data):t.texImage2D(i.TEXTURE_2D,pe,re,te.width,te.height,0,Me,U,te.data)}else if(b.isDataArrayTexture)if(me){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,St,re,se.width,se.height,se.depth),je)if(b.layerUpdates.size>0){let pe=Rf(se.width,se.height,b.format,b.type);for(let Qe of b.layerUpdates){let yt=se.data.subarray(Qe*pe/se.data.BYTES_PER_ELEMENT,(Qe+1)*pe/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qe,se.width,se.height,1,Me,U,yt)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,Me,U,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,re,se.width,se.height,se.depth,0,Me,U,se.data);else if(b.isData3DTexture)me?(ye&&t.texStorage3D(i.TEXTURE_3D,St,re,se.width,se.height,se.depth),je&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,Me,U,se.data)):t.texImage3D(i.TEXTURE_3D,0,re,se.width,se.height,se.depth,0,Me,U,se.data);else if(b.isFramebufferTexture){if(ye)if(me)t.texStorage2D(i.TEXTURE_2D,St,re,se.width,se.height);else{let pe=se.width,Qe=se.height;for(let yt=0;yt<St;yt++)t.texImage2D(i.TEXTURE_2D,yt,re,pe,Qe,0,Me,U,null),pe>>=1,Qe>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let pe=i.canvas;if(pe.hasAttribute("layoutsubtree")||pe.setAttribute("layoutsubtree","true"),se.parentNode!==pe){pe.appendChild(se),u.add(b),pe.onpaint=Qe=>{let yt=Qe.changedElements;for(let Fe of u)yt.includes(Fe.image)&&(Fe.needsUpdate=!0)},pe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{let yt=i.RGBA,Fe=i.RGBA,Kt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,yt,Fe,Kt,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(me&&ye){let pe=ft(Se[0]);t.texStorage2D(i.TEXTURE_2D,St,re,pe.width,pe.height)}for(let pe=0,Qe=Se.length;pe<Qe;pe++)te=Se[pe],me?je&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Me,U,te):t.texImage2D(i.TEXTURE_2D,pe,re,Me,U,te);b.generateMipmaps=!1}else if(me){if(ye){let pe=ft(se);t.texStorage2D(i.TEXTURE_2D,St,re,pe.width,pe.height)}je&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Me,U,se)}else t.texImage2D(i.TEXTURE_2D,0,re,Me,U,se);S(b)&&b.mipmapsAutoUpdate===!0&&M(fe),Ae.__version=_e.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function ke(I,b,W){if(b.image.length!==6)return;let fe=Rt(I,b),ae=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let _e=n.get(ae);if(ae.version!==_e.__version||fe===!0){t.activeTexture(i.TEXTURE0+W);let Ae=Ut.getPrimaries(Ut.workingColorSpace),ne=b.colorSpace===ks?null:Ut.getPrimaries(b.colorSpace),se=b.colorSpace===ks||Ae===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Me=b.isCompressedTexture||b.image[0].isCompressedTexture,U=b.image[0]&&b.image[0].isDataTexture,re=[];for(let Fe=0;Fe<6;Fe++)!Me&&!U?re[Fe]=y(b.image[Fe],!0,s.maxCubemapSize):re[Fe]=U?b.image[Fe].image:b.image[Fe],re[Fe]=st(b,re[Fe]);let te=re[0],Se=r.convert(b.format,b.colorSpace),me=r.convert(b.type),ye=E(b.internalFormat,Se,me,b.normalized,b.colorSpace),je=b.isVideoTexture!==!0,St=_e.__version===void 0||fe===!0,pe=ae.dataReady,Qe=T(b,te);Tt(i.TEXTURE_CUBE_MAP,b);let yt;if(b.isDepthTexture){if(ye=v(b.format===zs,b.type),St)if(je)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ye,te.width,te.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,ye,te.width,te.height,0,Se,me,null)}else if(Me){je&&St&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,ye,te.width,te.height);for(let Fe=0;Fe<6;Fe++){yt=re[Fe].mipmaps;for(let Kt=0;Kt<yt.length;Kt++){let kn=yt[Kt];b.format!==ns?Se!==null?je?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Kt,0,0,kn.width,kn.height,Se,kn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Kt,ye,kn.width,kn.height,0,kn.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Kt,0,0,kn.width,kn.height,Se,me,kn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Kt,ye,kn.width,kn.height,0,Se,me,kn.data)}}}else{if(yt=b.mipmaps,je&&St){yt.length>0&&Qe++;let Fe=ft(re[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,ye,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(U){je?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,re[Fe].width,re[Fe].height,Se,me,re[Fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,ye,re[Fe].width,re[Fe].height,0,Se,me,re[Fe].data);for(let Kt=0;Kt<yt.length;Kt++){let Zs=yt[Kt].image[Fe].image;je?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Kt+1,0,0,Zs.width,Zs.height,Se,me,Zs.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Kt+1,ye,Zs.width,Zs.height,0,Se,me,Zs.data)}}else{je?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,Se,me,re[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,ye,Se,me,re[Fe]);for(let Kt=0;Kt<yt.length;Kt++){let kn=yt[Kt];je?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Kt+1,0,0,Se,me,kn.image[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,Kt+1,ye,Se,me,kn.image[Fe])}}}S(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),_e.__version=ae.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Ie(I,b,W,fe,ae,_e){let Ae=r.convert(W.format,W.colorSpace),ne=r.convert(W.type),se=E(W.internalFormat,Ae,ne,W.normalized,W.colorSpace),Me=n.get(b),U=n.get(W);if(U.__renderTarget=b,!Me.__hasExternalTextures){let re=Math.max(1,b.width>>_e),te=Math.max(1,b.height>>_e);ae===i.TEXTURE_3D||ae===i.TEXTURE_2D_ARRAY?t.texImage3D(ae,_e,se,re,te,b.depth,0,Ae,ne,null):t.texImage2D(ae,_e,se,re,te,0,Ae,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Te(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,ae,U.__webglTexture,0,tn(b)):(ae===i.TEXTURE_2D||ae>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,ae,U.__webglTexture,_e),t.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(I,b,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),b.depthBuffer){let fe=b.depthTexture,ae=fe&&fe.isDepthTexture?fe.type:null,_e=v(b.stencilBuffer,ae),Ae=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Te(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tn(b),_e,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,tn(b),_e,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,_e,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,I)}else{let fe=b.textures;for(let ae=0;ae<fe.length;ae++){let _e=fe[ae],Ae=r.convert(_e.format,_e.colorSpace),ne=r.convert(_e.type),se=E(_e.internalFormat,Ae,ne,_e.normalized,_e.colorSpace);Te(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tn(b),se,b.width,b.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,tn(b),se,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,se,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ke(I,b,W){let fe=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ae=n.get(b.depthTexture);ae.__renderTarget=b;let _e=fe?b.depthTexture.image[0]:b.depthTexture.image;(!ae.__webglTexture||_e.width!==b.width||_e.height!==b.height)&&(_e.width=b.width,_e.height=b.height,b.depthTexture.needsUpdate=!0),fe?De(b.depthTexture,0):Re(b.depthTexture,0);let Ae=ae.__webglTexture,ne=tn(b),se=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,Me=b.depthTexture.format===zs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ns)Te(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,se,Ae,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Me,se,Ae,0);else if(b.depthTexture.format===zs)Te(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,se,Ae,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,Me,se,Ae,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ct(I){let b=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){let fe=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),fe){let ae=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,fe.removeEventListener("dispose",ae)};fe.addEventListener("dispose",ae),b.__depthDisposeCallback=ae}b.__boundDepthTexture=fe}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(W)for(let fe=0;fe<6;fe++)Ke(b.__webglFramebuffer[fe],I,fe);else I.texture.mipmaps.length>0?Ke(b.__webglFramebuffer[0],I,0):Ke(b.__webglFramebuffer,I,0);else if(W){b.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[fe]),b.__webglDepthbuffer[fe]===void 0)b.__webglDepthbuffer[fe]=i.createRenderbuffer(),xt(b.__webglDepthbuffer[fe],I,!1);else{let ae=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=b.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,_e)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),xt(b.__webglDepthbuffer,I,!1);else{let ae=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_e),i.framebufferRenderbuffer(i.FRAMEBUFFER,ae,i.RENDERBUFFER,_e)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(I,b,W){let fe=n.get(I);b!==void 0&&Ie(fe.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Ct(I)}function Wt(I){let b=I.texture,W=n.get(I),fe=n.get(b);I.addEventListener("dispose",F),N(I);let ae=I.textures,_e=I.isWebGLCubeRenderTarget===!0,Ae=ae.length>1;if(Ae||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=b.version,o.memory.textures++),_e){W.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(b.mipmaps.length>0){W.__webglFramebuffer[ne]=[];for(let se=0;se<b.mipmaps.length;se++)W.__webglFramebuffer[ne][se]=i.createFramebuffer()}else W.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(b.mipmaps.length>0){W.__webglFramebuffer=[];for(let ne=0;ne<b.mipmaps.length;ne++)W.__webglFramebuffer[ne]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let ne=0,se=ae.length;ne<se;ne++){let Me=n.get(ae[ne]);Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Te(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ne=0;ne<ae.length;ne++){let se=ae[ne];W.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ne]);let Me=r.convert(se.format,se.colorSpace),U=r.convert(se.type),re=E(se.internalFormat,Me,U,se.normalized,se.colorSpace,I.isXRRenderTarget===!0),te=tn(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,re,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,W.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),xt(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_e){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),Tt(i.TEXTURE_CUBE_MAP,b);for(let ne=0;ne<6;ne++)if(b.mipmaps.length>0)for(let se=0;se<b.mipmaps.length;se++)Ie(W.__webglFramebuffer[ne][se],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,se);else Ie(W.__webglFramebuffer[ne],I,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);S(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Ae){for(let ne=0,se=ae.length;ne<se;ne++){let Me=ae[ne],U=n.get(Me),re=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(re=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,U.__webglTexture),Tt(re,Me),Ie(W.__webglFramebuffer,I,Me,i.COLOR_ATTACHMENT0+ne,re,0),S(Me)&&M(re)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ne=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,fe.__webglTexture),Tt(ne,b),b.mipmaps.length>0)for(let se=0;se<b.mipmaps.length;se++)Ie(W.__webglFramebuffer[se],I,b,i.COLOR_ATTACHMENT0,ne,se);else Ie(W.__webglFramebuffer,I,b,i.COLOR_ATTACHMENT0,ne,0);S(b)?M(ne):b.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Ct(I)}function B(I){let b=I.textures;for(let W=0,fe=b.length;W<fe;W++){let ae=b[W];if(S(ae)&&ae.mipmapsAutoUpdate===!0){let _e=A(I),Ae=n.get(ae).__webglTexture;t.bindTexture(_e,Ae),M(_e),t.unbindTexture()}}}let Ln=[];function At(I){if(I.samples>0){if(Te(I)===!1){let b=I.textures,W=I.width,fe=I.height,ae=i.COLOR_BUFFER_BIT,_e=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(I),ne=b.length>1;if(ne)for(let Me=0;Me<b.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let Me=0;Me<b.length;Me++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ae|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ae|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Me]);let U=n.get(b[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,U,0)}i.blitFramebuffer(0,0,W,fe,0,0,W,fe,ae,i.NEAREST),l===!0&&(Ln.length=0,Ln.push(i.COLOR_ATTACHMENT0+Me),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Ln.push(_e),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ln))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let Me=0;Me<b.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[Me]);let U=n.get(b[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,U,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let b=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function tn(I){return Math.min(s.maxSamples,I.samples)}function Te(I){let b=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Tn(I){let b=o.render.frame;h.get(I)!==b&&(h.set(I,b),I.update())}function st(I,b){let W=I.colorSpace,fe=I.format,ae=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==ca&&W!==ks&&(Ut.getTransfer(W)===Zt?(fe!==ns||ae!==yi)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",W)),b}function ft(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Je,this.resetTextureUnits=le,this.getTextureUnits=he,this.setTextureUnits=Le,this.setTexture2D=Re,this.setTexture2DArray=Ge,this.setTexture3D=nt,this.setTextureCube=De,this.rebindTextures=Lt,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=Ie,this.useMultisampledRTT=Te,this.dispose=G}function Pv(i,e){function t(n,s=ks){let r,o=Ut.getTransfer(s);if(n===yi)return i.UNSIGNED_BYTE;if(n===Gc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===df)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uf)return i.BYTE;if(n===ff)return i.SHORT;if(n===yo)return i.UNSIGNED_SHORT;if(n===kc)return i.INT;if(n===es)return i.UNSIGNED_INT;if(n===ki)return i.FLOAT;if(n===ts)return i.HALF_FLOAT;if(n===mf)return i.ALPHA;if(n===gf)return i.RGB;if(n===ns)return i.RGBA;if(n===Ns)return i.DEPTH_COMPONENT;if(n===zs)return i.DEPTH_STENCIL;if(n===Hc)return i.RED;if(n===Wc)return i.RED_INTEGER;if(n===or)return i.RG;if(n===Xc)return i.RG_INTEGER;if(n===qc)return i.RGBA_INTEGER;if(n===Wa||n===Xa||n===qa||n===Ya)if(o===Zt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yc||n===Zc||n===$c||n===Jc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Yc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Zc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kc||n===jc||n===Qc||n===eh||n===th||n===Za||n===nh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Kc||n===jc)return o===Zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Qc)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===eh)return r.COMPRESSED_R11_EAC;if(n===th)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Za)return r.COMPRESSED_RG11_EAC;if(n===nh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ih||n===sh||n===rh||n===oh||n===ah||n===lh||n===ch||n===hh||n===uh||n===fh||n===dh||n===ph||n===mh||n===gh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ih)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===sh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===rh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ah)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ch)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===uh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===dh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ph)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===gh)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xh||n===_h||n===yh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===xh)return o===Zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===_h)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===yh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===vh||n===Mh||n===$a||n===Sh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===vh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Lv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Nv=`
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

}`,Of=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zi({vertexShader:Lv,fragmentShader:Nv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ni(new xs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bf=class extends us{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,x=null,_=typeof XRWebGLBinding<"u",m=new Of,g={},y=t.getContextAttributes(),S=null,M=null,A=[],E=[],v=new Ce,T=null,N=null,P=new Yn;P.viewport=new cn;let R=new Yn;R.viewport=new cn;let F=[P,R],Z=new Uc,D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let Re=A[Q];return Re===void 0&&(Re=new so,A[Q]=Re),Re.getTargetRaySpace()},this.getControllerGrip=function(Q){let Re=A[Q];return Re===void 0&&(Re=new so,A[Q]=Re),Re.getGripSpace()},this.getHand=function(Q){let Re=A[Q];return Re===void 0&&(Re=new so,A[Q]=Re),Re.getHandSpace()};function K(Q){let Re=E.indexOf(Q.inputSource);if(Re===-1)return;let Ge=A[Re];Ge!==void 0&&(Ge.update(Q.inputSource,Q.frame,c||o),Ge.dispatchEvent({type:Q.type,data:Q.inputSource}))}function Y(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",ue);for(let Q=0;Q<A.length;Q++){let Re=E[Q];Re!==null&&(E[Q]=null,A[Q].disconnect(Re))}D=null,G=null,m.reset();for(let Q in g)delete g[Q];if(e.setRenderTarget(S),d=null,f=null,u=null,s=null,M=null,Je.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(v.width,v.height,!1),N!==null){let Q=N.camera;Q.fov=N.fov,Q.zoom=N.zoom,Q.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",ue),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ge=null,nt=null,De=null;y.depth&&(De=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ge=y.stencil?zs:Ns,nt=y.stencil?Rr:es);let it={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(it),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new fi(f.textureWidth,f.textureHeight,{format:ns,type:yi,depthTexture:new Fs(f.textureWidth,f.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,Ge),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ge={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ge),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new fi(d.framebufferWidth,d.framebufferHeight,{format:ns,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Je.setContext(s),Je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ue(Q){for(let Re=0;Re<Q.removed.length;Re++){let Ge=Q.removed[Re],nt=E.indexOf(Ge);nt>=0&&(E[nt]=null,A[nt].disconnect(Ge))}for(let Re=0;Re<Q.added.length;Re++){let Ge=Q.added[Re],nt=E.indexOf(Ge);if(nt===-1){for(let it=0;it<A.length;it++)if(it>=E.length){E.push(Ge),nt=it;break}else if(E[it]===null){E[it]=Ge,nt=it;break}if(nt===-1)break}let De=A[nt];De&&De.connect(Ge)}}function j(Q,Re){Re===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(Re.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let Re=Q.near,Ge=Q.far;m.texture!==null&&(m.depthNear>0&&(Re=m.depthNear),m.depthFar>0&&(Ge=m.depthFar)),Z.near=R.near=P.near=Re,Z.far=R.far=P.far=Ge,(D!==Z.near||G!==Z.far)&&(s.updateRenderState({depthNear:Z.near,depthFar:Z.far}),D=Z.near,G=Z.far),Z.layers.mask=Q.layers.mask|6,P.layers.mask=Z.layers.mask&-5,R.layers.mask=Z.layers.mask&-3;let nt=Q.parent,De=Z.cameras;j(Z,nt);for(let it=0;it<De.length;it++)j(De[it],nt);Z.projectionMatrix.copy(P.projectionMatrix),Z.projectionMatrixInverse.copy(P.projectionMatrixInverse),N===null&&Q.isPerspectiveCamera&&(N={camera:Q,fov:Q.fov,zoom:Q.zoom}),le(Q,Z,nt)};function le(Q,Re,Ge){Ge===null?Q.matrix.copy(Re.matrixWorld):(Q.matrix.copy(Ge.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(Re.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(Re.projectionMatrix),Q.projectionMatrixInverse.copy(Re.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ac*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(Z)},this.getCameraTexture=function(Q){return g[Q]};let he=null;function Le(Q,Re){if(h=Re.getViewerPose(c||o),x=Re,h!==null){let Ge=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let nt=!1;Ge.length!==Z.cameras.length&&(Z.cameras.length=0,nt=!0);for(let lt=0;lt<Ge.length;lt++){let Tt=Ge[lt],Rt=null;if(d!==null)Rt=d.getViewport(Tt);else{let ve=u.getViewSubImage(f,Tt);Rt=ve.viewport,lt===0&&(e.setRenderTargetTextures(M,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(M))}let ce=F[lt];ce===void 0&&(ce=new Yn,ce.layers.enable(lt),ce.viewport=new cn,F[lt]=ce),ce.matrix.fromArray(Tt.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(Tt.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(Rt.x,Rt.y,Rt.width,Rt.height),lt===0&&(Z.matrix.copy(ce.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),nt===!0&&Z.cameras.push(ce)}let De=s.enabledFeatures;if(De&&De.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let lt=u.getDepthInformation(Ge[0]);lt&&lt.isValid&&lt.texture&&m.init(lt,s.renderState)}if(De&&De.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let lt=0;lt<Ge.length;lt++){let Tt=Ge[lt].camera;if(Tt){let Rt=g[Tt];Rt||(Rt=new Ta,g[Tt]=Rt);let ce=u.getCameraImage(Tt);Rt.sourceTexture=ce}}}}for(let Ge=0;Ge<A.length;Ge++){let nt=E[Ge],De=A[Ge];nt!==null&&De!==void 0&&De.update(nt,Re,c||o)}he&&he(Q,Re),Re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Re}),x=null}let Je=new qp;Je.setAnimationLoop(Le),this.setAnimationLoop=function(Q){he=Q},this.dispose=function(){}}},Dv=new Gt,nm=new ut;nm.set(-1,0,0,0,1,0,0,0,1);function Uv(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Tf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,S,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,M)):g.isMeshMatcapMaterial?(r(m,g),x(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===di&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===di&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),S=y.envMap,M=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Dv.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(nm),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===di&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fv(i,e,t,n){let s={},r={};function o(y,S){let M=S.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,S){let M=s[y.id];M===void 0&&(x(y),M=l(y),s[y.id]=M,y.addEventListener("dispose",m));let A=S.program;n.updateUBOMapping(y,A);let E=e.render.frame;r[y.id]!==E&&(c(y),r[y.id]=E)}function l(y){let S=i.createBuffer(),M=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],M=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,v=M.length;E<v;E++){let T=M[E];if(Array.isArray(T))for(let N=0,P=T.length;N<P;N++)h(T[N],E,N,A);else h(T,E,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,S,M,A){if(f(y,S,M,A)===!0){let E=y.__offset,v=y.value;if(Array.isArray(v)){let T=0;for(let N=0;N<v.length;N++){let P=v[N],R=_(P,!0);u(P,y.__data,T),T+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function u(y,S,M){typeof y=="number"||typeof y=="boolean"?S[M]=y:y.isMatrix3?(S[M]=y.elements[0],S[M+1]=y.elements[1],S[M+2]=y.elements[2],S[M+3]=0,S[M+4]=y.elements[3],S[M+5]=y.elements[4],S[M+6]=y.elements[5],S[M+7]=0,S[M+8]=y.elements[6],S[M+9]=y.elements[7],S[M+10]=y.elements[8],S[M+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-M),M):y.toArray(S,M)}function f(y,S,M,A){let E=y.value,v=S+"_"+M;if(Array.isArray(E)){A[v]===void 0&&(A[v]=[]);let T=A[v],N=!1;for(let P=0;P<E.length;P++)d(E[P],T,P)===!0&&(N=!0);return N}return d(E,A,v)}function d(y,S,M){if(S[M]===void 0)return typeof y=="number"||typeof y=="boolean"?S[M]=y:ArrayBuffer.isView(y)?S[M]=y.slice():S[M]=y.clone(),!0;{let A=S[M];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return S[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function x(y){let S=y.uniforms,M=0,A=16;for(let v=0,T=S.length;v<T;v++){let N=Array.isArray(S[v])?S[v]:[S[v]];for(let P=0,R=N.length;P<R;P++){let F=N[P],Z=Array.isArray(F.value)?F.value:[F.value],D=Array.isArray(S[v])||Array.isArray(F.value),G=M;for(let Y=0,ue=Z.length;Y<ue;Y++){let j=Z[Y],le=_(j,D),he=M%A,Le=he%le.boundary,Je=he+Le;M+=Le,Je!==0&&A-Je<le.storage&&(M+=A-Je),Y===0&&(G=M),M+=le.storage}let K=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new K((M-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let E=M%A;return E>0&&(M+=A-E),y.__size=M,y.__cache={},this}function _(y,S){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let S=y.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var Ov=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vs=null;function Bv(){return vs===null&&(vs=new ya(Ov,16,16,or,ts),vs.name="DFG_LUT",vs.minFilter=hi,vs.magFilter=hi,vs.wrapS=hs,vs.wrapT=hs,vs.generateMipmaps=!1,vs.needsUpdate=!0),vs}var Eh=class{constructor(e={}){let{canvas:t=fp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=yi}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let _=d,m=new Set([qc,Xc,Wc]),g=new Set([yi,es,yo,Rr,Gc,Vc]),y=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,E=null,v=[],T=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ys,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,R=!1,F=null,Z=null,D=null,G=null;this._outputColorSpace=ci;let K=0,Y=0,ue=null,j=-1,le=null,he=new cn,Le=new cn,Je=null,Q=new _t(0),Re=0,Ge=t.width,nt=t.height,De=1,it=null,un=null,lt=new cn(0,0,Ge,nt),Tt=new cn(0,0,Ge,nt),Rt=!1,ce=new ms,ve=new uc,xe=!1,ke=!1,Ie=new Gt,xt=new z,Ke=new cn,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function Wt(){return ue===null?De:1}let B=n;function Ln(w,O){return t.getContext(w,O)}let At,tn,Te,Tn,st,ft,I,b,W,fe,ae,_e,Ae,ne,se,Me,U,re,te,Se,me,ye,je;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",yt,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),B===null){let O="webgl2";if(B=Ln(O,w),B===null)throw Ln(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}St()}catch(w){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",yt,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),ht("WebGLRenderer: "+w.message),w}function St(){At=new $2(B),At.init(),me=new Pv(B,At),tn=new B2(B,At,e,me),Te=new Cv(B,At),tn.reversedDepthBuffer&&f&&Te.buffers.depth.setReversed(!0),Z=B.createFramebuffer(),D=B.createFramebuffer(),G=B.createFramebuffer(),Tn=new j2(B),st=new mv,ft=new Iv(B,At,Te,st,tn,me,Tn),I=new Z2(P),b=new ex(B),ye=new F2(B,b),W=new J2(B,b,Tn,ye),fe=new ey(B,W,b,ye,Tn),re=new Q2(B,tn,ft),se=new z2(st),ae=new pv(P,I,At,tn,ye,se),_e=new Uv(P,st),Ae=new xv,ne=new bv(At),U=new U2(P,I,Te,fe,x,l),Me=new Rv(P,fe,tn),je=new Fv(B,Tn,tn,Te),te=new O2(B,At,Tn),Se=new K2(B,At,Tn),Tn.programs=ae.programs,P.capabilities=tn,P.extensions=At,P.properties=st,P.renderLists=Ae,P.shadowMap=Me,P.state=Te,P.info=Tn}_!==yi&&(N=new ny(_,t.width,t.height,a,s,r));let pe=new Bf(P,B);this.xr=pe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=At.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=At.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(w){w!==void 0&&(De=w,this.setSize(Ge,nt,!1))},this.getSize=function(w){return w.set(Ge,nt)},this.setSize=function(w,O,J=!0){if(pe.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}Ge=w,nt=O,t.width=Math.floor(w*De),t.height=Math.floor(O*De),J===!0&&(t.style.width=w+"px",t.style.height=O+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,w,O)},this.getDrawingBufferSize=function(w){return w.set(Ge*De,nt*De).floor()},this.setDrawingBufferSize=function(w,O,J){Ge=w,nt=O,De=J,t.width=Math.floor(w*J),t.height=Math.floor(O*J),this.setViewport(0,0,w,O)},this.setEffects=function(w){if(_===yi){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let O=0;O<w.length;O++)if(w[O].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(he)},this.getViewport=function(w){return w.copy(lt)},this.setViewport=function(w,O,J,H){w.isVector4?lt.set(w.x,w.y,w.z,w.w):lt.set(w,O,J,H),Te.viewport(he.copy(lt).multiplyScalar(Wt()).round())},this.getScissor=function(w){return w.copy(Tt)},this.setScissor=function(w,O,J,H){w.isVector4?Tt.set(w.x,w.y,w.z,w.w):Tt.set(w,O,J,H),Te.scissor(Le.copy(Tt).multiplyScalar(Wt()).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(w){Te.setScissorTest(Rt=w)},this.setOpaqueSort=function(w){it=w},this.setTransparentSort=function(w){un=w},this.getClearColor=function(w){return w.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(w=!0,O=!0,J=!0){let H=0;if(w){let q=!1;if(ue!==null){let Ee=ue.texture.format;q=m.has(Ee)}if(q){let Ee=ue.texture.type,Ve=g.has(Ee),be=U.getClearColor(),Be=U.getClearAlpha(),$e=be.r,gt=be.g,Nt=be.b;Ve?(y[0]=$e,y[1]=gt,y[2]=Nt,y[3]=Be,B.clearBufferuiv(B.COLOR,0,y)):(S[0]=$e,S[1]=gt,S[2]=Nt,S[3]=Be,B.clearBufferiv(B.COLOR,0,S))}else H|=B.COLOR_BUFFER_BIT}O&&(H|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(H|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&B.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),F=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",yt,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),U.dispose(),Ae.dispose(),ne.dispose(),ft.dispose(),st.dispose(),I.dispose(),fe.dispose(),W.dispose(),ye.dispose(),je.dispose(),ae.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Vd),pe.removeEventListener("sessionend",Hd),mr.stop()};function Qe(w){w.preventDefault(),Sf("WebGLRenderer: Context Lost."),R=!0}function yt(){Sf("WebGLRenderer: Context Restored."),R=!1;let w=Tn.autoReset,O=Me.enabled,J=Me.autoUpdate,H=Me.needsUpdate,q=Me.type;St(),Tn.autoReset=w,Me.enabled=O,Me.autoUpdate=J,Me.needsUpdate=H,Me.type=q}function Fe(w){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Kt(w){let O=w.target;O.removeEventListener("dispose",Kt),kn(O)}function kn(w){Zs(w),st.remove(w)}function Zs(w){let O=st.get(w).programs;O!==void 0&&(O.forEach(function(J){ae.releaseProgram(J)}),w.isShaderMaterial&&ae.releaseShaderCache(w))}this.renderBufferDirect=function(w,O,J,H,q,Ee){O===null&&(O=Ct);let Ve=q.isMesh&&q.matrixWorld.determinantAffine()<0,be=k1(w,O,J,H,q);Te.setMaterial(H,Ve);let Be=J.index,$e=1;if(H.wireframe===!0){if(Be=W.getWireframeAttribute(J),Be===void 0)return;$e=2}let gt=J.drawRange,Nt=J.attributes.position,We=gt.start*$e,Dt=(gt.start+gt.count)*$e;Ee!==null&&(We=Math.max(We,Ee.start*$e),Dt=Math.min(Dt,(Ee.start+Ee.count)*$e)),Be!==null?(We=Math.max(We,0),Dt=Math.min(Dt,Be.count)):Nt!=null&&(We=Math.max(We,0),Dt=Math.min(Dt,Nt.count));let Nn=Dt-We;if(Nn<0||Nn===1/0)return;ye.setup(q,H,be,J,Be);let ln,nn=te;if(Be!==null&&(ln=b.get(Be),nn=Se,nn.setIndex(ln)),q.isMesh)H.wireframe===!0?(Te.setLineWidth(H.wireframeLinewidth*Wt()),nn.setMode(B.LINES)):nn.setMode(B.TRIANGLES);else if(q.isLine){let jn=H.linewidth;jn===void 0&&(jn=1),Te.setLineWidth(jn*Wt()),q.isLineSegments?nn.setMode(B.LINES):q.isLineLoop?nn.setMode(B.LINE_LOOP):nn.setMode(B.LINE_STRIP)}else q.isPoints?nn.setMode(B.POINTS):q.isSprite&&nn.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(At.get("WEBGL_multi_draw"))nn.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let jn=q._multiDrawStarts,Xe=q._multiDrawCounts,li=q._multiDrawCount,qt=Be?b.get(Be).bytesPerElement:1,gr=st.get(H).currentProgram.getUniforms();for(let Qn=0;Qn<li;Qn++)gr.setValue(B,"_gl_DrawID",Qn),nn.render(jn[Qn]/qt,Xe[Qn])}else if(q.isInstancedMesh)nn.renderInstances(We,Nn,q.count);else if(J.isInstancedBufferGeometry){let jn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Xe=Math.min(J.instanceCount,jn);nn.renderInstances(We,Nn,Xe)}else nn.render(We,Nn)};function Gd(w,O,J,H){F!==null&&w.isNodeMaterial&&F.setObject(H,w),xe===!0&&se.setState(w,J,!1),w.transparent===!0&&w.side===_s&&w.forceSinglePass===!1?(w.side=di,w.needsUpdate=!0,Jo(w,O,H),w.side=rr,w.needsUpdate=!0,Jo(w,O,H),w.side=_s):Jo(w,O,H)}this.compile=function(w,O,J=null){J===null&&(J=w),F!==null&&F.renderStart(w,O,J),E=ne.get(J),E.init(O),T.push(E),J.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),w!==J&&w.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(E.pushLight(q),q.castShadow&&E.pushShadow(q))}),E.setupLights(),F!==null&&F.updateLights(E.state.lightsArray),ke=this.localClippingEnabled,xe=se.init(this.clippingPlanes,ke),xe===!0&&se.setGlobalState(this.clippingPlanes,O),F!==null&&Me.render(E.state.shadowsArray,J,O);let H=new Set;return w.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let Ee=q.material;if(Ee)if(Array.isArray(Ee))for(let Ve=0;Ve<Ee.length;Ve++){let be=Ee[Ve];Gd(be,J,O,q),H.add(be)}else Gd(Ee,J,O,q),H.add(Ee)}),E=T.pop(),F!==null&&F.renderEnd(),H},this.compileAsync=function(w,O,J=null){let H=this.compile(w,O,J);return new Promise(q=>{function Ee(){if(H.forEach(function(Ve){let Be=st.get(Ve).currentProgram;(Be===void 0||Be.isReady())&&H.delete(Ve)}),H.size===0){q(w);return}setTimeout(Ee,10)}At.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let hu=null;function B1(w){hu&&hu(w)}function Vd(){mr.stop()}function Hd(){mr.start()}let mr=new qp;mr.setAnimationLoop(B1),typeof self<"u"&&mr.setContext(self),this.setAnimationLoop=function(w){hu=w,pe.setAnimationLoop(w),w===null?mr.stop():mr.start()},pe.addEventListener("sessionstart",Vd),pe.addEventListener("sessionend",Hd),this.render=function(w,O){if(O!==void 0&&O.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;F!==null&&F.renderStart(w,O);let J=pe.enabled===!0&&pe.isPresenting===!0,H=N!==null&&(ue===null||J)&&N.begin(P,ue);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(O),O=pe.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,O,ue),E=ne.get(w,T.length),E.init(O),E.state.textureUnits=ft.getTextureUnits(),T.push(E),Ie.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?ve.setFromArrayCamera(O):ce.setFromProjectionMatrix(Ie,Bi,O.reversedDepth),ke=this.localClippingEnabled,xe=se.init(this.clippingPlanes,ke),A=Ae.get(w,v.length),A.init(),v.push(A),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Ve=P.xr.getDepthSensingMesh();Ve!==null&&uu(Ve,O,-1/0,P.sortObjects)}uu(w,O,0,P.sortObjects),A.finish(),F!==null&&F.updateLights(E.state.lightsArray),P.sortObjects===!0&&A.sort(it,un),Lt=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,Lt&&U.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),xe===!0&&se.beginShadows();let q=E.state.shadowsArray;if(Me.render(q,w,O),xe===!0&&se.endShadows(),(H&&N.hasRenderPass())===!1){let Ve=A.opaque,be=A.transmissive;if(E.setupLights(),O.isArrayCamera){let Be=O.cameras;if(be.length>0)for(let $e=0,gt=Be.length;$e<gt;$e++){let Nt=Be[$e];Xd(Ve,be,w,Nt)}Lt&&U.render(w);for(let $e=0,gt=Be.length;$e<gt;$e++){let Nt=Be[$e];Wd(A,w,Nt,Nt.viewport)}}else be.length>0&&Xd(Ve,be,w,O),Lt&&U.render(w),Wd(A,w,O)}ue!==null&&Y===0&&(ft.updateMultisampleRenderTarget(ue),ft.updateRenderTargetMipmap(ue)),H&&N.end(P),w.isScene===!0&&w.onAfterRender(P,w,O),ye.resetDefaultState(),j=-1,le=null,T.pop(),T.length>0?(E=T[T.length-1],ft.setTextureUnits(E.state.textureUnits),xe===!0&&se.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,F!==null&&F.renderEnd()};function uu(w,O,J,H){if(w.visible===!1)return;if(w.layers.test(O.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(O);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Ve=O.isArrayCamera?ve:ce;if(!w.frustumCulled||w.intersectsFrustum(Ve)){H&&Ke.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Ie);let be=fe.update(w),Be=w.material;Be.visible&&A.push(w,be,Be,J,Ke.z,null,O)}}else if(w.isMesh||w.isLine||w.isPoints){let Ve=O.isArrayCamera?ve:ce;if(!w.frustumCulled||w.intersectsFrustum(Ve)){let be=fe.update(w),Be=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ke.copy(w.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Ke.copy(be.boundingSphere.center)),Ke.applyMatrix4(w.matrixWorld).applyMatrix4(Ie)),Array.isArray(Be)){let $e=be.groups;for(let gt=0,Nt=$e.length;gt<Nt;gt++){let We=$e[gt],Dt=Be[We.materialIndex];Dt&&Dt.visible&&A.push(w,be,Dt,J,Ke.z,We,O)}}else Be.visible&&A.push(w,be,Be,J,Ke.z,null,O)}}}let Ee=w.children;for(let Ve=0,be=Ee.length;Ve<be;Ve++)uu(Ee[Ve],O,J,H)}function Wd(w,O,J,H){let{opaque:q,transmissive:Ee,transparent:Ve}=w;E.setupLightsView(J),xe===!0&&se.setGlobalState(P.clippingPlanes,J),H&&Te.viewport(he.copy(H)),q.length>0&&Sl(q,O,J),Ee.length>0&&Sl(Ee,O,J),Ve.length>0&&Sl(Ve,O,J),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Xd(w,O,J,H){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[H.id]===void 0){let We=At.has("EXT_color_buffer_half_float")||At.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[H.id]=new fi(1,1,{generateMipmaps:!0,type:We?ts:yi,minFilter:Bs,samples:Math.max(4,tn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ut.workingColorSpace})}let Ee=E.state.transmissionRenderTarget[H.id],Ve=H.viewport||he;Ee.setSize(Ve.z*P.transmissionResolutionScale,Ve.w*P.transmissionResolutionScale);let be=P.getRenderTarget(),Be=P.getActiveCubeFace(),$e=P.getActiveMipmapLevel();P.setRenderTarget(Ee),P.getClearColor(Q),Re=P.getClearAlpha(),Re<1&&P.setClearColor(16777215,.5),P.clear(),Lt&&U.render(J);let gt=P.toneMapping;P.toneMapping=ys;let Nt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),E.setupLightsView(H),xe===!0&&se.setGlobalState(P.clippingPlanes,H),Sl(w,J,H),ft.updateMultisampleRenderTarget(Ee),ft.updateRenderTargetMipmap(Ee),At.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Dt=0,Nn=O.length;Dt<Nn;Dt++){let ln=O[Dt],{object:nn,geometry:jn,material:Xe,group:li}=ln;if(Xe.side===_s&&nn.layers.test(H.layers)){let qt=Xe.side;Xe.side=di,Xe.needsUpdate=!0,qd(nn,J,H,jn,Xe,li),Xe.side=qt,Xe.needsUpdate=!0,We=!0}}We===!0&&(ft.updateMultisampleRenderTarget(Ee),ft.updateRenderTargetMipmap(Ee))}P.setRenderTarget(be,Be,$e),P.setClearColor(Q,Re),Nt!==void 0&&(H.viewport=Nt),P.toneMapping=gt}function Sl(w,O,J){let H=O.isScene===!0?O.overrideMaterial:null;for(let q=0,Ee=w.length;q<Ee;q++){let Ve=w[q],{object:be,geometry:Be,group:$e}=Ve,gt=Ve.material;gt.allowOverride===!0&&H!==null&&(gt=H),be.layers.test(J.layers)&&qd(be,O,J,Be,gt,$e)}}function qd(w,O,J,H,q,Ee){F!==null&&q.isNodeMaterial&&F.setObject(w,q),w.onBeforeRender(P,O,J,H,q,Ee),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),q.onBeforeRender(P,O,J,H,w,Ee),q.transparent===!0&&q.side===_s&&q.forceSinglePass===!1?(q.side=di,q.needsUpdate=!0,P.renderBufferDirect(J,O,H,q,w,Ee),q.side=rr,q.needsUpdate=!0,P.renderBufferDirect(J,O,H,q,w,Ee),q.side=_s):P.renderBufferDirect(J,O,H,q,w,Ee),w.onAfterRender(P,O,J,H,q,Ee)}function Yd(w){let O=0;for(let J of w)J.texture!==null&&O++;return O}function Jo(w,O,J){O.isScene!==!0&&(O=Ct);let H=st.get(w),q=E.state.lights,Ee=E.state.shadowsArray,Ve=q.state.version,be=ae.getParameters(w,q.state,Ee,O,J,E.state.lightProbeGridArray),Be=ae.getProgramCacheKey(be),$e=H.programs;H.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?O.environment:null,H.fog=O.fog;let gt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;H.envMap=I.get(w.envMap||H.environment,gt),H.envMapRotation=H.environment!==null&&w.envMap===null?O.environmentRotation:w.envMapRotation,$e===void 0&&(w.addEventListener("dispose",Kt),$e=new Map,H.programs=$e,H.programVariants=new Map);let Nt=$e.get(Be);if(Nt!==void 0){if(H.currentProgram===Nt&&H.lightsStateVersion===Ve)return $d(w,be),Nt}else be.uniforms=ae.getUniforms(w),F!==null&&w.isNodeMaterial&&F.build(w,J,be),w.onBeforeCompile(be,P),Nt=ae.acquireProgram(be,Be),$e.set(Be,Nt),H.uniforms=be.uniforms;let We=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(We.clippingPlanes=se.uniform),$d(w,be),H.needsLights=V1(w),H.lightsStateVersion=Ve,H.needsLights&&(We.ambientLightColor.value=q.state.ambient,We.lightProbe.value=q.state.probe,We.sunLights.value=q.state.sun,We.sunLightShadows.value=q.state.sunShadow,We.directionalLights.value=q.state.directional,We.directionalLightShadows.value=q.state.directionalShadow,We.spotLights.value=q.state.spot,We.spotLightShadows.value=q.state.spotShadow,We.rectAreaLights.value=q.state.rectArea,We.ltc_1.value=q.state.rectAreaLTC1,We.ltc_2.value=q.state.rectAreaLTC2,We.pointLights.value=q.state.point,We.pointLightShadows.value=q.state.pointShadow,We.hemisphereLights.value=q.state.hemi,We.sunShadowMatrix.value=q.state.sunShadowMatrix,We.sunShadowCascade.value=q.state.sunShadowCascade,We.directionalShadowMatrix.value=q.state.directionalShadowMatrix,We.spotLightMatrix.value=q.state.spotLightMatrix,We.spotLightMap.value=q.state.spotLightMap,We.pointShadowMatrix.value=q.state.pointShadowMatrix),H.numLightProbeGrids=Yd(E.state.lightProbeGridArray),H.currentProgram=Nt,H.uniformsList=null,Nt}function z1(w,O,J,H,q){let Ee=st.get(w),Ve=Ee.currentProgram.id+","+H+","+q,be=Ee.programVariants.get(Ve);return be===void 0?(be=Jo(w,O,J),Ee.programVariants.set(Ve,be)):(Ee.currentProgram=be,Ee.uniformsList=null,Ee.outputColorSpace=H,Ee.toneMapping=q),be}function Zd(w){if(w.uniformsList===null){let O=w.currentProgram.getUniforms();w.uniformsList=Mo.seqWithValue(O.seq,w.uniforms)}return w.uniformsList}function $d(w,O){let J=st.get(w);J.outputColorSpace=O.outputColorSpace,J.batching=O.batching,J.batchingColor=O.batchingColor,J.instancing=O.instancing,J.instancingColor=O.instancingColor,J.instancingMorph=O.instancingMorph,J.skinning=O.skinning,J.morphTargets=O.morphTargets,J.morphNormals=O.morphNormals,J.morphColors=O.morphColors,J.morphTargetsCount=O.morphTargetsCount,J.numClippingPlanes=O.numClippingPlanes,J.numIntersection=O.numClipIntersection,J.vertexAlphas=O.vertexAlphas,J.vertexTangents=O.vertexTangents,J.toneMapping=O.toneMapping}function k1(w,O,J,H,q){O.isScene!==!0&&(O=Ct),ft.resetTextureUnits();let Ee=O.fog,Ve=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?O.environment:null,be=ue===null?P.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Ut.workingColorSpace,Be=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,$e=I.get(H.envMap||Ve,Be),gt=H.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Nt=!!J.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),We=!!J.morphAttributes.position,Dt=!!J.morphAttributes.normal,Nn=!!J.morphAttributes.color,ln=ys;H.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(ln=P.toneMapping);let nn=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,jn=nn!==void 0?nn.length:0,Xe=st.get(H),li=E.state.lights;if(xe===!0&&(ke===!0||w!==le)){let Sn=w===le&&H.id===j;se.setState(H,w,Sn)}let qt=!1,gr=!1;H.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==li.state.version||q.isBatchedMesh&&Xe.batching===!1||!q.isBatchedMesh&&Xe.batching===!0||q.isBatchedMesh&&Xe.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Xe.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Xe.instancing===!1||!q.isInstancedMesh&&Xe.instancing===!0||q.isSkinnedMesh&&Xe.skinning===!1||!q.isSkinnedMesh&&Xe.skinning===!0||q.isInstancedMesh&&Xe.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Xe.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Xe.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Xe.instancingMorph===!1&&q.morphTexture!==null||Xe.envMap!==$e||H.fog===!0&&Xe.fog!==Ee||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==se.numPlanes||Xe.numIntersection!==se.numIntersection)||Xe.vertexAlphas!==gt||Xe.vertexTangents!==Nt||Xe.morphTargets!==We||Xe.morphNormals!==Dt||Xe.morphColors!==Nn||Xe.morphTargetsCount!==jn||Xe.numLightProbeGrids!==Yd(E.state.lightProbeGridArray)?qt=!0:(Xe.outputColorSpace!==be||Xe.toneMapping!==ln)&&(gr=!0):(qt=!0,Xe.__version=H.version);let Qn=Xe.currentProgram;(qt===!0||gr===!0)&&(Qn=gr===!0?z1(H,O,q,be,ln):Jo(H,O,q),F&&H.isNodeMaterial&&F.onUpdateProgram(H,Qn,Xe));let bl=!1,$s=!1,xr=!1,kt=Qn.getUniforms(),qn=Xe.uniforms;if(Te.useProgram(Qn.program)&&(bl=!0,$s=!0,xr=!0),H.id!==j&&(j=H.id,$s=!0),bl||le!==w){Te.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),kt.setValue(B,"projectionMatrix",w.projectionMatrix),kt.setValue(B,"viewMatrix",w.matrixWorldInverse);let Gn=kt.map.cameraPosition;Gn!==void 0&&Gn.setValue(B,xt.setFromMatrixPosition(w.matrixWorld)),tn.logarithmicDepthBuffer&&kt.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&kt.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),le!==w&&(le=w,$s=!0,xr=!0)}if(Xe.needsLights&&(li.state.sunShadowMap.length>0&&kt.setValue(B,"sunShadowMap",li.state.sunShadowMap,ft),li.state.directionalShadowMap.length>0&&kt.setValue(B,"directionalShadowMap",li.state.directionalShadowMap,ft),li.state.spotShadowMap.length>0&&kt.setValue(B,"spotShadowMap",li.state.spotShadowMap,ft),li.state.pointShadowMap.length>0&&kt.setValue(B,"pointShadowMap",li.state.pointShadowMap,ft)),q.isSkinnedMesh){kt.setOptional(B,q,"bindMatrix"),kt.setOptional(B,q,"bindMatrixInverse");let Sn=q.skeleton;Sn&&(Sn.boneTexture===null&&Sn.computeBoneTexture(),kt.setValue(B,"boneTexture",Sn.boneTexture,ft))}q.isBatchedMesh&&(kt.setOptional(B,q,"batchingTexture"),kt.setValue(B,"batchingTexture",q._matricesTexture,ft),kt.setOptional(B,q,"batchingIdTexture"),kt.setValue(B,"batchingIdTexture",q._indirectTexture,ft),kt.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&kt.setValue(B,"batchingColorTexture",q._colorsTexture,ft));let $i=J.morphAttributes;if(($i.position!==void 0||$i.normal!==void 0||$i.color!==void 0)&&re.update(q,J,Qn),($s||Xe.receiveShadow!==q.receiveShadow)&&(Xe.receiveShadow=q.receiveShadow,kt.setValue(B,"receiveShadow",q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&O.environment!==null&&(qn.envMapIntensity.value=O.environmentIntensity),qn.dfgLUT!==void 0&&(qn.dfgLUT.value=Bv()),$s){if(kt.setValue(B,"toneMappingExposure",P.toneMappingExposure),Xe.needsLights&&G1(qn,xr),Ee&&H.fog===!0&&_e.refreshFogUniforms(qn,Ee),_e.refreshMaterialUniforms(qn,H,De,nt,E.state.transmissionRenderTarget[w.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){let Sn=M,Gn=0;for(let Ts of E.state.lightProbeGridArray)Ts.texture!==null&&(Sn.textures[Gn]=Ts.texture,Sn.min[Gn]=Ts.boundingBox.min,Sn.max[Gn]=Ts.boundingBox.max,Sn.resolution[Gn]=Ts.resolution,Gn++);for(let Ts in Sn)Sn[Ts].length=Gn;qn.probesSH.value=Sn.textures,qn.probesMin.value=Sn.min,qn.probesMax.value=Sn.max,qn.probesResolution.value=Sn.resolution}Mo.upload(B,Zd(Xe),qn,ft)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Mo.upload(B,Zd(Xe),qn,ft),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&kt.setValue(B,"center",q.center),kt.setValue(B,"modelViewMatrix",q.modelViewMatrix),kt.setValue(B,"normalMatrix",q.normalMatrix),kt.setValue(B,"modelMatrix",q.matrixWorld),H.uniformsGroups!==void 0){let Sn=H.uniformsGroups;for(let Gn=0,Ts=Sn.length;Gn<Ts;Gn++){let Kd=Sn[Gn];je.update(Kd,Qn),je.bind(Kd,Qn)}}return Qn}function G1(w,O){w.ambientLightColor.needsUpdate=O,w.lightProbe.needsUpdate=O,w.sunLights.needsUpdate=O,w.sunLightShadows.needsUpdate=O,w.directionalLights.needsUpdate=O,w.directionalLightShadows.needsUpdate=O,w.pointLights.needsUpdate=O,w.pointLightShadows.needsUpdate=O,w.spotLights.needsUpdate=O,w.spotLightShadows.needsUpdate=O,w.rectAreaLights.needsUpdate=O,w.hemisphereLights.needsUpdate=O}function V1(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(w,O,J){let H=st.get(w);H.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),st.get(w.texture).__webglTexture=O,st.get(w.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:J,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,O){let J=st.get(w);J.__webglFramebuffer=O,J.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(w,O=0,J=0){ue=w,K=O,Y=J;let H=null,q=!1,Ee=!1;if(w){let be=st.get(w);if(be.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(B.FRAMEBUFFER,be.__webglFramebuffer),he.copy(w.viewport),Le.copy(w.scissor),Je=w.scissorTest,Te.viewport(he),Te.scissor(Le),Te.setScissorTest(Je),j=-1;return}else if(be.__webglFramebuffer===void 0)ft.setupRenderTarget(w);else if(be.__hasExternalTextures)ft.rebindTextures(w,st.get(w.texture).__webglTexture,st.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let gt=w.depthTexture;if(be.__boundDepthTexture!==gt){if(gt!==null&&st.has(gt)&&(w.width!==gt.image.width||w.height!==gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ft.setupDepthRenderbuffer(w)}}let Be=w.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ee=!0);let $e=st.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray($e[O])?H=$e[O][J]:H=$e[O],q=!0):w.samples>0&&ft.useMultisampledRTT(w)===!1?H=st.get(w).__webglMultisampledFramebuffer:Array.isArray($e)?H=$e[J]:H=$e,he.copy(w.viewport),Le.copy(w.scissor),Je=w.scissorTest}else he.copy(lt).multiplyScalar(De).floor(),Le.copy(Tt).multiplyScalar(De).floor(),Je=Rt;if(J!==0&&(H=Z),Te.bindFramebuffer(B.FRAMEBUFFER,H)&&Te.drawBuffers(w,H),Te.viewport(he),Te.scissor(Le),Te.setScissorTest(Je),q){let be=st.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,be.__webglTexture,J)}else if(Ee){let be=O;for(let Be=0;Be<w.textures.length;Be++){let $e=st.get(w.textures[Be]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Be,$e.__webglTexture,J,be)}}else if(w!==null&&J!==0){let be=st.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,be.__webglTexture,J)}j=-1};function Jd(w){let O=st.get(w);return(O.__readFormat!==w.format||O.__readType!==w.type)&&(O.__readFormat=w.format,O.__readType=w.type,O.__formatReadable=tn.textureFormatReadable(w.format),O.__typeReadable=tn.textureTypeReadable(w.type)),O}this.readRenderTargetPixels=function(w,O,J,H,q,Ee,Ve,be=0){if(!(w&&w.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=st.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ve!==void 0&&(Be=Be[Ve],Array.isArray(Be)&&(Be=Be[0])),Be){Te.bindFramebuffer(B.FRAMEBUFFER,Be);try{let $e=w.textures[be],gt=$e.format,Nt=$e.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+be);let We=Jd($e);if(We.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=w.width-H&&J>=0&&J<=w.height-q&&B.readPixels(O,J,H,q,me.convert(gt),me.convert(Nt),Ee)}finally{let $e=ue!==null?st.get(ue).__webglFramebuffer:null;Te.bindFramebuffer(B.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(w,O,J,H,q,Ee,Ve,be=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=st.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ve!==void 0&&(Be=Be[Ve],Array.isArray(Be)&&(Be=Be[0])),Be)if(O>=0&&O<=w.width-H&&J>=0&&J<=w.height-q){Te.bindFramebuffer(B.FRAMEBUFFER,Be);let $e=w.textures[be],gt=$e.format,Nt=$e.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+be);let We=Jd($e);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Dt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Dt),B.bufferData(B.PIXEL_PACK_BUFFER,Ee.byteLength,B.STREAM_READ),B.readPixels(O,J,H,q,me.convert(gt),me.convert(Nt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Nn=ue!==null?st.get(ue).__webglFramebuffer:null;Te.bindFramebuffer(B.FRAMEBUFFER,Nn);let ln=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await pp(B,ln,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Dt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ee),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Dt),B.deleteSync(ln),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,O=null,J=0){let H=Math.pow(2,-J),q=Math.floor(w.image.width*H),Ee=Math.floor(w.image.height*H),Ve=O!==null?O.x:0,be=O!==null?O.y:0;ft.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,Ve,be,q,Ee),Te.unbindTexture()},this.copyTextureToTexture=function(w,O,J=null,H=null,q=0,Ee=0){let Ve,be,Be,$e,gt,Nt,We,Dt,Nn,ln=w.isCompressedTexture?w.mipmaps[Ee]:w.image;if(J!==null)Ve=J.max.x-J.min.x,be=J.max.y-J.min.y,Be=J.isBox3?J.max.z-J.min.z:1,$e=J.min.x,gt=J.min.y,Nt=J.isBox3?J.min.z:0;else{let kt=Math.pow(2,-q);Ve=Math.floor(ln.width*kt),be=Math.floor(ln.height*kt),w.isDataArrayTexture?Be=ln.depth:w.isData3DTexture?Be=Math.floor(ln.depth*kt):Be=1,$e=0,gt=0,Nt=0}H!==null?(We=H.x,Dt=H.y,Nn=H.z):(We=0,Dt=0,Nn=0);let nn=me.convert(O.format),jn=me.convert(O.type),Xe;O.isData3DTexture?(ft.setTexture3D(O,0),Xe=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(ft.setTexture2DArray(O,0),Xe=B.TEXTURE_2D_ARRAY):(ft.setTexture2D(O,0),Xe=B.TEXTURE_2D),Te.activeTexture(B.TEXTURE0),Te.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),Te.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Te.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let li=Te.getParameter(B.UNPACK_ROW_LENGTH),qt=Te.getParameter(B.UNPACK_IMAGE_HEIGHT),gr=Te.getParameter(B.UNPACK_SKIP_PIXELS),Qn=Te.getParameter(B.UNPACK_SKIP_ROWS),bl=Te.getParameter(B.UNPACK_SKIP_IMAGES);Te.pixelStorei(B.UNPACK_ROW_LENGTH,ln.width),Te.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ln.height),Te.pixelStorei(B.UNPACK_SKIP_PIXELS,$e),Te.pixelStorei(B.UNPACK_SKIP_ROWS,gt),Te.pixelStorei(B.UNPACK_SKIP_IMAGES,Nt);let $s=w.isDataArrayTexture||w.isData3DTexture,xr=O.isDataArrayTexture||O.isData3DTexture;if(w.isDepthTexture){let kt=st.get(w),qn=st.get(O),$i=st.get(kt.__renderTarget),Sn=st.get(qn.__renderTarget);Te.bindFramebuffer(B.READ_FRAMEBUFFER,$i.__webglFramebuffer),Te.bindFramebuffer(B.DRAW_FRAMEBUFFER,Sn.__webglFramebuffer);for(let Gn=0;Gn<Be;Gn++)$s&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,st.get(w).__webglTexture,q,Nt+Gn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,st.get(O).__webglTexture,Ee,Nn+Gn)),B.blitFramebuffer($e,gt,$e+Ve,gt+be,We,Dt,We+Ve,Dt+be,B.DEPTH_BUFFER_BIT,B.NEAREST);Te.bindFramebuffer(B.READ_FRAMEBUFFER,null),Te.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||w.isRenderTargetTexture||st.has(w)){let kt=st.get(w),qn=st.get(O);Te.bindFramebuffer(B.READ_FRAMEBUFFER,D),Te.bindFramebuffer(B.DRAW_FRAMEBUFFER,G);for(let $i=0;$i<Be;$i++)$s?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,kt.__webglTexture,q,Nt+$i):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,kt.__webglTexture,q),xr?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,qn.__webglTexture,Ee,Nn+$i):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,qn.__webglTexture,Ee),q!==0?B.blitFramebuffer($e,gt,$e+Ve,gt+be,We,Dt,We+Ve,Dt+be,B.COLOR_BUFFER_BIT,B.NEAREST):xr?B.copyTexSubImage3D(Xe,Ee,We,Dt,Nn+$i,$e,gt,Ve,be):B.copyTexSubImage2D(Xe,Ee,We,Dt,$e,gt,Ve,be);Te.bindFramebuffer(B.READ_FRAMEBUFFER,null),Te.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else xr?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(Xe,Ee,We,Dt,Nn,Ve,be,Be,nn,jn,ln.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Xe,Ee,We,Dt,Nn,Ve,be,Be,nn,ln.data):B.texSubImage3D(Xe,Ee,We,Dt,Nn,Ve,be,Be,nn,jn,ln):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ee,We,Dt,Ve,be,nn,jn,ln.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ee,We,Dt,ln.width,ln.height,nn,ln.data):B.texSubImage2D(B.TEXTURE_2D,Ee,We,Dt,Ve,be,nn,jn,ln);Te.pixelStorei(B.UNPACK_ROW_LENGTH,li),Te.pixelStorei(B.UNPACK_IMAGE_HEIGHT,qt),Te.pixelStorei(B.UNPACK_SKIP_PIXELS,gr),Te.pixelStorei(B.UNPACK_SKIP_ROWS,Qn),Te.pixelStorei(B.UNPACK_SKIP_IMAGES,bl),Ee===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(Xe),Te.unbindTexture()},this.initRenderTarget=function(w){st.get(w).__webglFramebuffer===void 0&&ft.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ft.setTextureCube(w,0):w.isData3DTexture?ft.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ft.setTexture2DArray(w,0):ft.setTexture2D(w,0),Te.unbindTexture()},this.resetState=function(){K=0,Y=0,ue=null,Te.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ut._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ut._getUnpackColorSpace()}};var el=new z;function Gi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;el.copy(e),el[n]=0,el.normalize();let c=.5*o/(o+a),h=1-el.angleTo(i)/l;return Math.sign(el[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Ih=class i extends gs{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new z,c=new z,h=new z(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,x=u.length/6,_=new z,m=.5/o;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/x)){case 0:_.set(1,0,0),d[y+0]=Gi(_,c,"z","y",r,n),d[y+1]=1-Gi(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),d[y+0]=1-Gi(_,c,"z","y",r,n),d[y+1]=1-Gi(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),d[y+0]=1-Gi(_,c,"x","z",r,e),d[y+1]=Gi(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),d[y+0]=1-Gi(_,c,"x","z",r,e),d[y+1]=1-Gi(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),d[y+0]=1-Gi(_,c,"x","y",r,e),d[y+1]=1-Gi(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),d[y+0]=Gi(_,c,"x","y",r,e),d[y+1]=1-Gi(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var tl=[{id:"lane",name:"\u4E95\u5DF7 \xB7 16 \u53F7\u5355\u95F4",x:-143.4,y:22.7,ny:-1,type:"bed",model:"Bedsit",w:3.78,d:5,text:"18.9 \u33A1 \u6837\u95F4\u3002\u5E8A\u3001\u4E66\u684C\u4E0E\u7089\u53F0\u5171\u7528\u4E00\u6247\u7A97\uFF0C\u6574\u6237\u9762\u79EF\u53E6\u89C1\u751F\u6D3B\u624B\u8D26\u3002"},{id:"shop",name:"\u65E9\u5B89\u4FBF\u5229\u5E97",x:-156.4,y:19.33,ny:1,type:"shop",w:7,d:8,goods:"\u8C46\u4E73\u9762\u5305",cost:5,open:5,end:23,text:"\u65E9\u73ED\u521A\u5230\u7684\u65B0\u9C9C\u9762\u5305\u3002\u4E0A\u591C\u73ED\u7684\u4EBA\uFF0C\u4E5F\u80FD\u8D76\u4E0A\u7B2C\u4E00\u7089\u3002"},{id:"north",name:"\u5317\u5DF7 \xB7 \u591C\u73ED\u5BBF\u820D",x:-132,y:60.34,ny:-1,w:4.1,d:4.65,type:"flat",text:"\u95FB\u9752\u7684\u591C\u73ED\u7ED3\u675F\u540E\u8981\u62C9\u4E0A\u906E\u5149\u5E18\u3002\u4E66\u67B6\u4E0E\u9910\u684C\u90FD\u5728\u5E8A\u8FB9\u3002",bunk:!0},{id:"east",name:"\u4E1C\u5CB8 \xB7 \u51FA\u79DF\u5C4B",x:106,y:-126.64,ny:-1,w:5,d:7,type:"flat",text:"\u9646\u5C9A\u6BCF\u5929\u8FC7\u6CB3\u51FA\u644A\u3002\u6309 P \u8BD5\u8BD5\u5E02\u573A\u8FB9\u7684\u66F4\u65B0\u4F4F\u5B85\u3002",bunk:!0},{id:"studio",name:"\u4E07\u8BED\u8857 \xB7 \u66F4\u65B0\u4F4F\u5B85",x:164,y:45.67,ny:-1,w:6.25,d:8,type:"flat",text:"\u4ECE\u4E1C\u5CB8\u642C\u56DE\u644A\u4F4D\u65C1\uFF0C\u901A\u52E4\u7F29\u77ED\uFF0C\u4F46\u6BCF\u6708\u591A\u652F\u51FA 130 C\u3002",policyC:!0},{id:"villa",name:"\u767D\u6C99\u5CB8 \xB7 \u4E34\u6C34\u4F1A\u5BA2\u5385",x:-12.5,y:-132,ny:-1,w:7,d:6,type:"salon",text:"\u5468\u5C91\u5BB6\u7684\u4F1A\u5BA2\u5385\u3002\u4EC5\u8FD9\u95F4\u8D77\u5C45\u7A7A\u95F4\u5C31\u8D85\u8FC7\u4E95\u5DF7\u4E24\u95F4\u6837\u95F4\u7684\u9762\u79EF\u3002",model:"Salon"},{id:"strand",name:"\u5357\u5CB8 \xB7 \u5496\u5561\u5E08\u4E4B\u5BB6",x:-13,y:-148.75,ny:1,w:6,d:8,type:"flat",text:"\u7530\u79BE\u4E0A\u65E9\u73ED\u3002\u9910\u53F0\u4E0A\u603B\u6709\u4E00\u676F\u8BD5\u51B2\uFF0C\u684C\u8FB9\u8BB0\u7740\u7B2C\u4E00\u73ED\u6E21\u8239\u3002",accent:9979452},{id:"court",name:"\u5317\u82D1 \xB7 \u5BB6\u5EAD\u516C\u5BD3",x:-55,y:93.64,ny:-1,w:8,d:8.5,type:"flat",text:"\u5B89\u5B81\u628A\u9910\u684C\u7559\u4F5C\u5907\u8BFE\u684C\u3002\u5367\u5BA4\u4E0E\u516C\u5171\u8D77\u5C45\u5206\u5F00\uFF0C\u653E\u5B66\u540E\u53EF\u4EE5\u4E00\u8FB9\u505A\u996D\u4E00\u8FB9\u8F85\u5BFC\u529F\u8BFE\u3002",double:!0},{id:"commons",name:"\u677E\u5EAD \xB7 \u5408\u4F5C\u4F4F\u5B85",x:54,y:144.61,ny:-1,w:8,d:8,type:"flat",text:"\u9648\u8DEF\u628A\u9760\u7A97\u4E00\u89D2\u7559\u7ED9\u90BB\u91CC\u6362\u4E66\u3002\u697C\u5916\u7684\u5171\u4EAB\u5EAD\u9662\u5EF6\u7EED\u4E86\u5BA2\u5385\u3002",books:!0},{id:"west",name:"\u8239\u5DE5\u91CC \xB7 \u5408\u79DF\u623F",x:-120,y:-125.5,ny:-1,w:4.5,d:6,type:"flat",text:"\u6C99\u66FC\u628A\u4E0D\u540C\u73ED\u6B21\u7684\u5DE5\u670D\u5206\u5C42\u6536\u597D\u3002\u4E24\u5F20\u5E8A\u5171\u7528\u4E00\u4E2A\u6D17\u624B\u6C60\u3002",bunk:!0,accent:12149822},{id:"SG",name:"\u7EC4\u5C4B \xB7 \u67B6\u7A7A\u5C42\u95E8\u5385",x:-22,y:44.86,ny:-1,w:7.6,d:8,type:"flat",text:"\u97E9\u6885\u7684\u5BA2\u5385\u4E0E\u996D\u684C\u76F8\u8FDE\u3002\u697C\u4E0B\u67B6\u7A7A\u5C42\u7559\u7ED9\u90BB\u5C45\u906E\u9634\u3001\u804A\u5929\u3002",double:!0,accent:3374194},{id:"CN",name:"\u4E0A\u6D77 \xB7 \u5C0F\u533A\u95E8\u5385",x:-17.5,y:7.24,ny:-1,w:8,d:6.8,type:"flat",text:"\u95E8\u7981\u540E\u662F\u4E0A\u697C\u7684\u5165\u53E3\u3002\u9633\u53F0\u8FB9\u7684\u7EFF\u690D\u548C\u667E\u8863\u67B6\u6324\u5728\u4E00\u8D77\u3002",double:!0,accent:8602695},{id:"US",name:"\u5E15\u8428\u8FEA\u7EB3 \xB7 \u95E8\u5ECA",x:7.62,y:-12.62,ny:0,w:9,d:7,type:"flat",text:"\u4ECE\u8349\u576A\u7ECF\u8FC7\u524D\u5ECA\u62B5\u8FBE\u5BA2\u5385\u3002\u82B1\u56ED\u7559\u7ED9\u4E00\u6237\u4EBA\u5BB6\uFF0C\u5BA4\u5185\u53EF\u4EE5\u56F4\u7740\u6C99\u53D1\u8D70\u3002",nx:-1,books:!0,accent:4874621},{id:"JP",name:"\u4E1C\u4EAC \xB7 \u7384\u5173",x:-8.02,y:-16.51,ny:0,w:4,d:7,type:"flat",text:"\u7384\u5173\u5185\u53EA\u6709\u4E00\u6761\u7EB5\u5411\u901A\u9053\u3002\u4F4E\u5E8A\u4E0E\u77EE\u684C\u628A\u6709\u9650\u7684\u7A97\u524D\u7A7A\u95F4\u7559\u51FA\u6765\u3002",nx:1,tatami:!0},{id:"cafe",name:"\u6F6E\u6C50\u9762\u5305\u623F",x:125,y:26.52,ny:1,w:6.4,d:6.6,type:"cafe",text:"\u6BCF\u5929\u65E9\u4E0A\u4E03\u70B9\u5F00\u7089\u3002\u65E7\u6E2F\u6709\u4E86\u5199\u5B57\u697C\uFF0C\u5496\u5561\u7684\u9500\u91CF\u4E5F\u8DDF\u7740\u6DA8\u3002",model:"Bakery",goods:"\u624B\u51B2\u5496\u5561",cost:12,open:7,end:19,exitX:.58,useY:-.2},{id:"supper",name:"\u4E07\u8BED\u665A\u5E02",x:137,y:26.06,ny:1,w:8.3,d:8,type:"shop",text:"\u4ECE\u5357\u5CB8\u8D76\u6765\u7684\u644A\u4E3B\u5E26\u6765\u4E86\u9999\u6599\u548C\u9C9C\u6A59\u3002\u5165\u591C\u540E\u644A\u706F\u4F1A\u4E00\u76F4\u4EAE\u5230\u5341\u4E00\u70B9\u3002",goods:"\u9999\u6A59\u996D\u76D2",cost:9,open:17,end:23,hostAt:[-.89,2.23]},{id:"clinic",name:"\u6CB3\u6E7E\u793E\u533A\u8BCA\u6240",x:119,y:-148.64,ny:1,w:8.4,d:8,type:"service",text:"\u4ECE\u5DE5\u4F5C\u5730\u56DE\u5230\u6CB3\u6E7E\u590D\u8BCA\uFF0C\u8FC7\u6CB3\u7684\u65B9\u5F0F\u4E5F\u51B3\u5B9A\u4E86\u770B\u75C5\u7684\u8017\u65F6\u3002",hostAt:[.24,2.1],action:"\u9886\u53D6\u968F\u8EAB\u6025\u6551\u5305"},{id:"library",name:"\u677E\u5EAD\u56FE\u4E66\u9986",x:61,y:117.74,ny:-1,w:9,d:9,type:"service",text:"\u9760\u7A97\u7684\u5EA7\u4F4D\u5F88\u5B89\u9759\u3002\u4E00\u672C\u300A\u4E24\u5CB8\u4E4B\u95F4\u300B\u8BB0\u5F55\u4E86\u6E21\u53E3\u548C\u7801\u5934\u7684\u8FC7\u53BB\u3002",hostAt:[-.57,2.1],action:"\u501F\u9605\u300A\u4E24\u5CB8\u4E4B\u95F4\u300B"},{id:"cargo",name:"\u897F\u57E0 \xB7 \u5206\u62E3\u4ED3",x:-149.65,y:-31.29,ny:-1,w:11,d:9,type:"service",text:"\u628A\u5305\u88F9\u9001\u5230\u4E95\u5DF7\u4FBF\u5229\u5E97\u3002\u65E9\u73ED\u5F00\u59CB\u524D\uFF0C\u8FD9\u91CC\u6700\u5FD9\u3002",hostAt:[.55,2.12],action:"\u63A5\u5355 \xB7 \u9001\u5F80\u65E9\u5B89\u4FBF\u5229\u5E97"},{id:"office",name:"\u6F6E\u95E8 \xB7 \u8054\u5408\u529E\u516C",x:110,y:-32.42,ny:-1,w:10,d:8,type:"service",text:"\u529E\u516C\u5BA4\u77ED\u73ED\uFF0C\u6BCF\u6B21 30 \u5206\u949F\u3002\u65F6\u95F4\u4F1A\u63A8\u8FDB\uFF0C\u9519\u8FC7\u672B\u73ED\u8F66\u5C31\u53EA\u80FD\u8D70\u8DEF\u56DE\u5BB6\u4E86\u3002",hostAt:[.34,2.18],action:"\u6574\u7406\u8D26\u5355 \xB7 30 \u5206\u949F / 14 C"},{id:"print",name:"\u65E7\u7EBA\u7EC7\u573A \xB7 \u7248\u753B\u5BA4",x:-139,y:93.66,ny:-1,w:8,d:8,type:"service",text:"\u65E7\u8F66\u95F4\u4FDD\u7559\u4E86\u5DE5\u4F5C\u53F0\u3002\u4ECA\u5929\u53EF\u4EE5\u5370\u4E00\u5F20\u63CF\u7ED8\u6EE8\u6C34\u5CB8\u7EBF\u7684\u9650\u91CF\u660E\u4FE1\u7247\u3002",hostAt:[.48,2.13],action:"\u5370\u5236\u660E\u4FE1\u7247"}];var dt=i=>document.getElementById(i),Ne=Math.PI,No=2*Ne,{cos:He,sin:$,abs:oe,min:Mt,max:Ot,hypot:pt,atan2:Rn}=Math,bs=z,An=(i,e,t)=>Ot(e,Mt(i,t)),gi=(i,e,t)=>i+(e-i)*t,Xs=516;function On(){return Xs=Math.imul(Xs,1664525)+1013904223>>>0,Xs/4294967296}var on=i=>i[Math.floor(On()*i.length)],sn=i=>(On()-.5)*i*2,yn=new ma,_n=new Yn(34,1,.06,1600),si=new Eh({canvas:dt("stage"),antialias:!0,alpha:!1,powerPreference:"low-power",preserveDrawingBuffer:!1});si.shadowMap.enabled=!0;si.shadowMap.type=wr;si.shadowMap.autoUpdate=!1;yn.background=new _t(12115674);var Ir=new Ba(16775151,15842477,1.82),pn=new po(16772037,2.1),pd=new po(12839679,.48);pn.castShadow=!0;pn.shadow.mapSize.set(2048,2048);pn.shadow.bias=-28e-5;pn.shadow.normalBias=.025;pn.shadow.radius=3.2;Object.assign(pn.shadow.camera,{left:-27,right:27,top:27,bottom:-27,near:.8,far:115});pd.position.set(-15,8,-20);yn.add(Ir,pn,pn.target,pd);var X=16772551,wt=16775135,tt=16438944,Ye=13981501,hn=10765363,bm=7749435,de=11889728,Ue=14260309,ze=7620402,Jt=9486236,ie=2324088,ge=2637387,mt=5410715,en=4416132,Pe=16758058,zt=6589507,jt=2717528,rt=15764604,Vt=(i,e=1)=>new _t(i).multiplyScalar(e);function Ht(i,e=0,t=0,n=0){return i.position.set(e,t,n),i}function k(i,e,t,n,s=0){let r=new Ps;return i.add(r),r.rotation.y=s,Ht(r,e,t,n)}var Bt=k(yn),Xi=k(yn),wm=k(Bt);Xi.visible=!1;var Tm={value:new cn},md={value:0},Am={value:0},Kf={value:0},Em={value:0},Gv=new Os(.5,9,7),ai=!1,zf=new Map,kf=new Map;function xl(i,e){return zf.has(i)||zf.set(i,e()),zf.get(i)}function Ao(i="clay"){if(kf.has(i))return kf.get(i);let e=new Fa({color:16777215}),t={clay:"diffuseColor.rgb*=.966+.065*n;",glaze:"diffuseColor.rgb*=.89+.14*n;diffuseColor.rgb+=vec3(.16,.13,.11)*smoothstep(.86,.95,sin(q.x*12.+q.z*9.));",steel:"diffuseColor.rgb*=.89+.11*n+.18*sin(q.y*5.);diffuseColor.rgb+=.044;",road:"vec2 patch5=fract(q.xz*vec2(.22,.29));float a5=noise2(q.xz*.6);diffuseColor.rgb*=.68+.067*n+.21*a5+.06*smoothstep(.003,.018,min(patch5.x,patch5.y));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.32,.48,.54),wet*smoothstep(.46,.92,a5)*.51);",wood:"float j=sin((q.y*3.+q.z*.6+q.x*.11+n*.19)*35.);diffuseColor.rgb*=.90+.068*j+.105*n+.11*noise2(vec2(q.x*.84+q.z,q.y*9.));",plaster:"diffuseColor.rgb*=.84+.12*n+.105*noise2(q.xy*2.+q.z)+.022*sin(q.y*32.+n)+.07*smoothstep(0.,2.,q.y);",brick:"vec2 b=q.xy+vec2(q.z,0.);b*=vec2(2.35,4.9);b.x+=.5*mod(floor(b.y),2.);float f=min(fract(b.x)*2.,fract(b.y));diffuseColor.rgb=mix(diffuseColor.rgb*(.92+.18*hash(floor(b))+.05*n),vec3(.88,.65,.46),.29*(1.-smoothstep(.03,.115,f)));",felt:"diffuseColor.rgb*=.92+.078*n+.054*sin((q.x+q.z)*27.+sin(q.y*3.));",grass:"float gf=noise2(q.xz*.82);diffuseColor.rgb=mix(diffuseColor.rgb, vec3(.53,.34,.14),smoothstep(.71,.97,gf)*.73);diffuseColor.rgb*=.69+.36*gf+.16*noise2(q.xz*9.);",paving:"diffuseColor.rgb*=.89+.08*n+.13*noise2(q.xz*1.7);vec2 tile=fract(q.xz*vec2(.88,1.4));diffuseColor.rgb*=.92+.08*smoothstep(.005,.035,min(tile.x,tile.y));float puddle=smoothstep(.48,.8,noise2(q.xz*.91));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.37,.52,.58),(.19+.48*puddle)*wet);diffuseColor.rgb+=wet*puddle*.12*smoothstep(.4,.7,noise2(q.xz*vec2(.4,9.)));",glass:"float l=fract(q.y*.31);float g5=noise2(q.xz*.25+vec2(0.,q.y*.25));diffuseColor.rgb*=.49+.67*l+.38*g5;diffuseColor.rgb+=vec3(.075,.129,.159)*smoothstep(.32,.76,l)*(.6+g5);diffuseColor.rgb+=vec3(.115,.138,.14)*smoothstep(.79,.825,fract((q.x+q.z)*.72+q.y*.42));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.45,.68,.19),light5*.4);",canopy:"diffuseColor.rgb*=.49+.069*clamp(q.y,0.,6.)+.1*n+.29*noise2(q.xz*4.);if(season>0. && !(q.x<0.&&q.x> -76.&&q.z< -32.&&q.z> -76.)){float shift=noise2(q.xz*.21);diffuseColor.rgb=mix(diffuseColor.rgb,season<1.5?vec3(.91,.53,.53):season<2.5?vec3(.82,.27,.045):vec3(.33,.43,.39),smoothstep(.32,.81,shift)*.79);}",water:"vec2 u=q.xz*vec2(1.6,4.2);float a=noise2(u+tm*.62);float s=noise2(u*.84-vec2(.8,1.)*tm*.48);diffuseColor.rgb*=.82+.3*a+.22*s;diffuseColor.rgb+=vec3(.37,.45,.34)*smoothstep(1.48,1.73,a+s);"};return e.customProgramCacheKey=()=>i,e.onBeforeCompile=n=>{Object.assign(n.uniforms,{sight:Tm,season:md,hours5:Um,tm:Am,glow:Kf,wet:Em}),n.vertexShader=`uniform float tm; varying vec3 vp;
`+n.vertexShader.replace("#include <project_vertex>",`
 vec4 p0=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 p0=instanceMatrix*p0;
 #endif
 vp=(modelMatrix*p0).xyz;
 ${i==="canopy"?"transformed.x+=.039*sin(tm*1.56+vp.x+vp.y*.527);":""}
 #include <project_vertex>`),n.fragmentShader=`varying vec3 vp;uniform vec4 sight;uniform float season,hours5;uniform float tm,glow,wet;
 float hash(vec2 p){vec3 p3=fract(p.xyx*.1031);p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);}
 float noise2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
 `+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 vec3 q=vp;
 if(sight.w>0.0 && q.y>sight.y-.82){
 vec3 axis=cameraPosition-sight.xyz, delta=q-sight.xyz;
 float u=dot(delta,axis)/max(.01,dot(axis,axis));
 if(u>0.0 && u<1.05 && dot(delta,delta)>.99){
 float r2=dot(delta-u*axis,delta-u*axis);
 if(r2<.59+.37*u+.057*sin(7.*u)) discard;
 }}
 float n=noise2(vec2(q.x+q.z,q.y+q.z)*14.);
 float key5=hash(floor(vec2((q.x+q.z)*.31,(q.y+.06)*.31)));
 float shut5=smoothstep(20.5+key5*4.,21.+key5*4.,hours5);
 float sleep5=hours5<5.8?1.-smoothstep(4.6+key5,5.8+key5,hours5):shut5;
 float light5=glow*(key5>.83?.92:(1.-sleep5)*smoothstep(.09,.29,key5));
 
 ${t[i]||t.clay}`),(i==="paving"||i==="plaster"||i==="brick")&&(n.fragmentShader=n.fragmentShader.replace("#include <emissivemap_fragment>",`float pool=0.;
 vec2 l=vec2(min(abs(q.x+16.77),abs(q.x+5.78)),q.z+2.34);
 vec2 m=vec2(min(abs(q.x-16.69),abs(q.x-5.76)),q.z-2.36);
 pool=max(0.,1.-min(length(l),length(m))*.4);if(abs(q.x)>20.&&abs(q.x)<45.)pool+=.48*max(0.,1.-abs(q.z)*.29);
 if(q.x>92.&&q.x<187.)pool+=.81*max(0.,1.-abs(q.z+33.)*.22);if(q.x< -89.)pool+=.67*max(0.,1.-abs(q.z+21.)*.41);totalEmissiveRadiance+=vec3(.66,.31,.065)*pool*pool*glow;`)),i==="glass"&&(n.fragmentShader=n.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=light5*(.34+.58*key5)*mix(vec3(1.,.37,.057),vec3(.59,.65,.71),step(.77,key5));"))},kf.set(i,e),e}var Gf=new Map;function ct(i,e,t,n,s,r,o,a,l,c="clay"){let h=t?.isMaterial,u=h?"":c+":"+Vt(t).getHexString();if(!h&&!Gf.has(u)){let d=Ao(c).clone();d.customProgramCacheKey=Ao(c).customProgramCacheKey,d.onBeforeCompile=Ao(c).onBeforeCompile,d.color.copy(Vt(t)),d.userData.style=c,Gf.set(u,d)}let f=new ni(e,h?t:Gf.get(u));return i.add(f),f.scale.set(o,a,l),f.castShadow=!h&&c!=="water",f.receiveShadow=!h,Ht(f,n,s,r)}var Vv=new gs,im=new Os(.5,14,10),Yi=new Os(.5,7,4),Hv=new Ua(.5,0);function C(i,e,t,n,s,r,o,a,l=.05,c="clay"){let h=Vv;if(l>0&&(ai||l>=.04||c==="felt"||c==="paving")){let u=Mt(r,o,a),f=Mt(l,u*.49),d=[r,o,a,f].map(x=>x.toFixed(3)).join("/");h=xl(d,()=>new Ih(r,o,a,1,f).scale(1/r,1/o,1/a))}return ct(i,h,e,t,n,s,r,o,a,c)}function ee(i,e,t,n,s,r,o=r,a=r,l="clay"){return ct(i,ai?r>.27?im:Gv:r>.48?im:r>.21?Yi:Hv,e,t,n,s,r,o,a,l)}function V(i,e,t,n,s,r,o,a=1,l="clay",c=16){let h=xl("cy"+a+"/"+c,()=>new ao(.5*a,.5,1,c));return ct(i,h,e,t,n,s,r,o,r,l)}function Yt(i,e,t,n,s,r,o,a=!1){let l=xl("ring"+r+"/"+o,()=>new uo(r,o,7,28)),c=ct(i,l,e,t,n,s,1,1,1);return a&&(c.rotation.x=Ne/2),c}function et(i,e,t,n,s,r=1,o="clay"){let a=new bs(...t),l=new bs(...n),c=V(i,e,0,0,0,s,a.distanceTo(l),r,o,10);return c.position.lerpVectors(a,l,.5),c.quaternion.setFromUnitVectors(new bs(0,1,0),l.sub(a).normalize()),c}function gd(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new ba(n);return s.colorSpace=ci,s.anisotropy=4,s}var Rm=new ps({transparent:!0,depthWrite:!1,map:gd(64,64,i=>{let e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#45232b88"),e.addColorStop(.47,"#56294042"),e.addColorStop(1,"#5b372000"),i.fillStyle=e,i.fillRect(0,0,64,64)})}),nu=new xs;function bi(i,e,t,n,s,r=.052){let o=ct(i,nu,Rm,e,r,t,n,s,1);return o.rotation.x=-Ne/2,o}function Qt(i,e,t,n,s,r,o,a="#276665",l="#fff6d4"){C(i,ze,t,n,s,r+.1,o+.1,.108,.05,"wood");let c=gd(384,Math.round(384*o/r),(h,u,f)=>{h.fillStyle=a,h.fillRect(0,0,u,f);let d=h.createLinearGradient(0,0,0,f);d.addColorStop(0,"#fff1bc30"),d.addColorStop(1,"#231e251c"),h.fillStyle=d,h.fillRect(0,0,u,f),h.lineWidth=3,h.strokeStyle=l,h.beginPath(),h.roundRect(9,9,u-18,f-18,16),h.stroke(),h.fillStyle=l,h.textAlign="center",h.textBaseline="middle",h.font="800 "+Mt(f*.66,326/e.length)+'px "PingFang SC",system-ui',h.fillText(e,u/2,f*.507,303);for(let x of[24,360])h.fillStyle="#ffcb65",h.beginPath(),h.arc(x,f*.51,6,0,No),h.fill()});return ct(i,nu,new ps({map:c}),t,n,s+.06,r,o,1)}function Yh(i){i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),t=new Map;i.traverse(n=>{if(!n.isMesh||!n.material.userData.style||n.isInstancedMesh)return;let s=n.geometry.uuid+n.material.userData.style;t.has(s)||t.set(s,[]),t.get(s).push(n)});for(let n of t.values()){if(n.length<5)continue;let s=n[0],r=new ro(s.geometry,Ao(s.material.userData.style),n.length);r.castShadow=s.castShadow,r.receiveShadow=!0,n.forEach((o,a)=>{r.setMatrixAt(a,new Gt().multiplyMatrices(e,o.matrixWorld)),r.setColorAt(a,o.material.color),o.removeFromParent()}),i.add(r)}Dm(i)}var xd=[],Cm=[],_d=[],Zh=[];function Xt(i,e,t,n,s=!1){(s?Cm:xd).push([i-t/2,e-n/2,i+t/2,e+n/2])}function Cn(i,e,t,n,s=2.05,r=!1){_d.push({x:i,z:e,name:t,fn:n,reach:s,room:r})}function ri(i,e,t,n,s=.35){let r=new ps({color:16767619});Zh.push(r),ee(i,r,e,t,n,s,s*1.18,s),V(i,ge,e,t+s*.66,n,s*1.38,s*.52,.36)}function gn(i,e,t,n,s=.53,r=13924172,o=!0){let a=k(i,e,t,n);if(V(a,r,0,s*.37,0,s*.69,s*.74,1.31,"glaze",12),V(a,r,0,s*.71,0,s,.154*s),V(a,ze,0,s*.79,0,s*.86,.05*s),s>.38){for(let l=0;l<3;l++)ou(a,(l-1)*s*.26,s*(1.32+.14*He(l*4+e)),s*.22,l%2?X:rt);V(a,X,0,s*.57,0,s*.867,.034,1,"glaze",10)}for(let l=0;l<7;l++){let c=l*2.4,h=k(a,0,s*.8,0,c);ee(h,on([zt,jt,8695368]),s*.24,s*.24,0,s*.32,s*.72,s*.25).rotation.z=-.72,l%3===0&&o&&ee(h,on([rt,X,Pe]),.31*s,s*.59,0,s*.34,s*.34,s*.32)}}function jf(i,e,t,n,s){C(i,de,e,t,n,s,.28,.4,.045,"wood");for(let r=0;r<s/.25;r++){let o=e-s*.5+.12+r*.24;ee(i,on([zt,jt]),o,t+.19,n,.41,.29,.4),ee(i,on([X,rt,Pe]),o,t+.32+sn(.07),n+.09,.16)}}function iu(i,e,t,n,s,r,o,a=0){let l=k(i,e,t,n);C(l,ze,0,0,0,s+.19,r+.16,.16,.072),C(l,X,0,0,.046,s+.15,r+.1,.17,.07),C(l,a===2?4288121:7120305,0,0,.137,s-.1,r-.13,.044,.02,"glass");for(let c of[-1,1])if(a===1){C(l,o,c*(s*.65+.15),0,0,s*.27,r,.14,.044,"wood");for(let h=-2;h<3;h++)C(l,Vt(o,1.17),c*(s*.65+.15),h*r*.153,.08,s*.21,.062,.062,.02)}else a!==2&&C(l,16762247,c*(s*.43-.05),.04,.166,s*.13,r*.79,.034,.015,"felt");C(l,X,0,0,.177,.073,r,.06,.02),C(l,X,0,r*.169,.18,s,.067,.058,.02),C(l,X,0,-r*.5-.072,.059,s+.34,.125,.37,.035),(a===1||a===3)&&jf(l,0,-r*.5-.045,.32,s*.9)}function su(i,e,t,n,s){let r=k(i,e,0,t);C(r,X,0,1.29,0,1.92,2.58,.27,.13),C(r,ze,0,1.216,.12,1.63,2.42,.17,.08),C(r,n,0,1.209,.213,1.46,2.285,.12,.052,"wood"),C(r,3694435,0,1.637,.286,1.117,1.024,.056,.027,"glass");for(let o of[-.2,.2])C(r,tt,o,1.64,.324,.048,1.05,.049,.02);C(r,tt,0,1.65,.326,1.12,.05,.034,.015),C(r,Vt(n,.77),0,.62,.276,1.07,.68,.09,.043),ee(r,Pe,.53,.98,.38,.18),C(r,13676424,0,.082,.413,2.01,.19,.84,.086,"paving"),ri(r,-1.17,2.09,.2,.3),s&&Qt(r,s,1.23,1.77,.108,.61,.45)}function Vo(i,e,t,n,s,r){let o=k(i,e,t,n),a=Math.ceil(s/.437)|1;for(let l=0;l<a;l++){let c=l%2?X:r,h=s*((l+.5)/a-.5);C(o,c,h,-.196,.626,s/a+.015,.125,1.46,.047,"felt").rotation.x=.316,C(o,c,h,-.49,1.283,s/a+.014,.32,.118,.05,"felt"),ct(o,zn,c,h,-.623,1.277,s/a,.223,.122,"felt"),L(o,tt,h,-.53,1.347,s/a,.037,.022),L(o,Vt(c,.77),h-s/a*.46,-.193,.62,.025,.14,1.42,"felt").rotation.x=.316}for(let l of[-1,1])et(o,de,[s*.457*l,-.91,0],[s*.457*l,-.44,1.23],.07)}function Eo(i,e,t,n,s,r,o,a,l){let c=k(i,e,t,n),h=new co;h.moveTo(-s/2,0),h.lineTo(s/2,0),h.lineTo(0,o),h.closePath();let u=new Da(h,{depth:r,bevelThickness:.024,bevelSize:.015,bevelSegments:1});ct(c,u,a,0,0,-r/2,1,1,1,"plaster");let f=pt(o,s/2)+.52;for(let d of[-1,1]){let x=k(c);x.rotation.z=-d*Rn(o,s/2),x.position.y=o,C(x,X,d*f/2,.048,0,f,.251,r+.74,.084),C(x,Vt(l,.78),d*f/2,.195,0,f+.042,.165,r+.84,.058);let _=Math.ceil(f/.55),m=Math.ceil((r+.95)/.63);for(let g=0;g<_;g++){let y=(g+.51)*f/_;C(x,Vt(l,1+sn(.062)),d*y,.31,0,f/_+.073,.127,r+.89,.05);for(let S=0;S<m;S++){let M=(S+.5-m/2)*(r+.89)/m;C(x,Vt(l,1+sn(.125)),d*y,.365,M,f/_+.025,.089,(r+.89)/m-.018,.038).rotation.z=-d*.06}}for(let g of[-1,1])C(x,Vt(l,.84),d*f/2,.241,g*(r/2+.494),f+.13,.23,.143,.065)}C(c,Vt(l,.91),0,o+.377,0,.41,.324,r+1.21,.15)}function sm(i,e,t,n){C(i,12019522,e,t,n,.74,1.94,.82,.085,"brick"),C(i,X,e,t+.78,n,.95,.179,.96,.078),C(i,hn,e,t+.99,n,.85,.253,.87,.076)}var Im=[],zn=new Os(.5,10,6),qi=new Os(.5,6,4);for(let i of[zn,qi]){let e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=e.getY(t),r=e.getZ(t);if(i===zn){let o=1+.084*$(n*17+r*6)*He(s*8-r*14)+.049*$(r*17+n*6);e.setXYZ(t,n*o*(1-.27*s),s*o,r*o*(1-.27*s))}else e.setXYZ(t,n,s+1.24*n*n-.43*oe(r),r*(1-1.18*n))}i.computeVertexNormals()}function ol(i,e,t,n,s=0){let r=k(Bt,0,Mn(e,t),0);$h(r,e,t,n),Xt(e,t,.45,.45),bi(i,e,t,n*.94,n*.77,.082),Im.push({a:r,x:e,z:t,h:n}),rn(r)}function Pm(i,e,t,n,s=0){let r=k(i,e,0,t,s);for(let o=0;o<n;o+=.475)C(r,X,o,.478,0,.29,.96,.13,.062,"wood");for(let o of[.31,.71])C(r,tt,n/2-.08,o,-.06,n,.11,.14,.046,"wood");Xt(e+He(s)*n/2,t-$(s)*n/2,oe(He(s))*n+.14,oe($(s))*n+.14)}function Wv(i,e,t){V(i,ge,e,1.29,t,.128,2.58,.8),V(i,ie,e,.343,t,.328,.623,.599),ri(i,e,2.69,t,.448),ee(i,Pe,e,3.125,t,.139),Xt(e,t,.24,.24)}function Do(i,e,t){for(let n=-1;n<2;n++)C(i,Ue,e,.516,t+.196*n,2.26,.129,.177,.04,"wood");for(let n=0;n<2;n++)C(i,Ue,e,.79+n*.211,t-.302,2.26,.189,.131,.04,"wood");for(let n of[-1,1])C(i,ie,e+n*.849,.304,t,.124,.537,.56,.044),C(i,ie,e+n*.849,.69,t-.332,.127,.861,.115,.044);bi(i,e,t,3,1.48,.096),Xt(e,t,2.24,.68)}function Qf(i,e,t,n=!0){V(i,ze,e,.48,t,.135,.941),V(i,X,e,.952,t,1.32,.115,1,"wood",28);for(let s of[-1,1]){let r=e+s*1.139;V(i,ie,r,.352,t,.412,.57),V(i,Ue,r,.62,t,.682,.118),C(i,ie,r+s*.261,.908,t,.14,.662,.58,.066),V(i,wt,e+s*.367,1.09,t,.217,.18),V(i,ze,e+s*.367,1.186,t,.17,.014)}if(n){V(i,ze,e,1.55,t,.077,3.12);for(let s=0;s<12;s++){let r=s*Ne/6,o=k(i,e,2.86,t,r);ct(o,xl("wedge",()=>new ao(.036,1.596,.64,4,1,!1,-Ne/12,Ne/6)),s%2?X:Ye,0,0,0,1,1,1,"felt"),ee(o,s%2?X:Ye,0,-.31,1.485,.826,.273,.257)}ee(i,Pe,e,3.238,t,.206)}bi(i,e,t,3.27,2.11,.059),Xt(e,t,2.78,1.25)}function yd(i,e,t){let n=k(i,e,0,t);C(n,15112006,0,.777,0,4.08,.931,1.85,.31),C(n,X,-.34,1.43,0,3.37,1.23,1.89,.36),C(n,ie,1.262,1.54,0,.29,.725,1.65,.141,"glass");for(let s of[-1,1]){C(n,ie,.746,1.53,.915*s,.911,.681,.12,.057,"glass"),C(n,Jt,-.887,1.536,.916*s,1.827,.669,.101,.048);for(let r of[-1,1]){let o=V(n,ge,1.262*r,.45,s*.84,.817,.31);o.rotation.x=Ne/2,ee(n,X,r*1.262,.452,s*1,.473,.473,.099)}ee(n,X,2,.842,s*.557,.188,.334,.362)}Qt(n,"\u65E9\u5B89\u914D\u9001",-.842,1.536,1.002,1.411,.487),C(n,ze,2.021,.485,0,.189,.17,1.694,.083),bi(i,e,t,5.9,2.93),Xt(e,t,4.17,2)}var Wn=window.atlas.people,Lm=[[4271664,5076107,3160912,"cap",12153171,"\u5929\u4EAE\u624D\u7761\u3002\u559C\u6B22\u628A\u67DA\u76AE\u667E\u5728\u7A97\u8FB9\uFF0C\u591C\u73ED\u56DE\u6765\u6B63\u597D\u95FB\u5230\u3002"],[5516841,14777154,2709618,"beret",16170376,"\u7231\u7528\u5370\u5237\u8FB9\u89D2\u7EB8\u6298\u5C0F\u8239\u3002\u7A97\u8FB9\u4E24\u53EA\u676F\u5B50\uFF0C\u4E00\u53EA\u7559\u7ED9\u665A\u5F52\u7684\u5BB6\u4EBA\u3002"],[3417651,11551552,4604247,"bun",14980964,"\u5B69\u5B50\u7231\u5403\u644A\u4E0A\u7684\u6700\u540E\u4E00\u4E2A\u6A58\u5B50\u3002\u60F3\u5728\u5E02\u573A\u9644\u8FD1\u627E\u5230\u80FD\u8D1F\u62C5\u7684\u623F\u95F4\u3002"],[3484457,3496048,3422804,"specs",15839104,"\u56DE\u5BB6\u5148\u7ED9\u9633\u53F0\u7684\u9999\u8349\u6D47\u6C34\u3002\u9694\u7740\u6CB3\u80FD\u770B\u89C1\u81EA\u5DF1\u52A0\u73ED\u7684\u529E\u516C\u5BA4\u3002"],[6699301,3838340,7422778,"apron",15113061,"\u7B2C\u4E00\u58F6\u5496\u5561\u603B\u7559\u7ED9\u8D76\u65E9\u73ED\u7684\u4EBA\u3002\u4F34\u4FA3\u5E2E\u5FD9\u7F1D\u4E86\u56F4\u88D9\u4E0A\u7684\u53F6\u5B50\u3002"],[3681323,10310755,3887725,"bob",15974285,"\u6BCF\u5468\u6311\u4E00\u5929\u5E26\u5168\u5BB6\u8D70\u4E00\u6761\u6CA1\u8D70\u8FC7\u7684\u8DEF\uFF0C\u518D\u8BF7\u5B66\u751F\u753B\u4E0B\u5B83\u3002"],[6372406,12030790,4547680,"specs",13732709,"\u559C\u6B22\u6536\u65E7\u5730\u56FE\u3002\u548C\u5BB6\u91CC\u8001\u4EBA\u4E00\u8D77\u8BB0\u4E0B\u642C\u8D70\u7684\u5E97\u94FA\u3002"],[2630709,3902620,3492192,"bun",10968385,"\u7528\u5236\u670D\u5269\u4E0B\u7684\u5E03\u505A\u53D1\u5E26\u3002\u628A\u65E9\u73ED\u65F6\u95F4\u8BB0\u5728\u5408\u79DF\u5C4B\u95E8\u80CC\u540E\u3002"],[4206123,14983463,2378084,"cap",15178343,"\u5934\u76D4\u91CC\u85CF\u4E86\u4E00\u5F20\u624B\u753B\u7684\u8857\u5DF7\u56FE\u3002\u6BCF\u6B21\u9001\u4EF6\u90FD\u4F1A\u770B\u4E00\u773C\u5DF7\u53E3\u7684\u732B\u3002"],[13939873,7833175,6307920,"specs",14985342,"\u66FF\u8001\u4F34\u517B\u4E86\u4E00\u76C6\u8584\u8377\uFF0C\u53BB\u6CB3\u6E7E\u590D\u8BCA\u524D\u4F1A\u5148\u5230\u957F\u6905\u4E0A\u6B47\u4F1A\u513F\u3002"]];function Ur(i,e,t=!1){ai=!0;let n=k(i),s=k(n),r=k(s,0,.818,0),o=[],a=[],l=[],[c,h,u,f,d]=Lm[e],x=16773841;t&&p.coat&&(h=[h,ie,rt,en][p.coat]);let _=(R,F,Z,D,G,K,Y,ue)=>C(R,F,Z,D,G,K,Y,ue,Mt(K,Y,ue)*.36,"felt");ee(r,d,0,0,0,.652,.622,.606),ee(r,c,0,.082,-.086,.711,.637,.618),ee(r,c,0,.205,.038,.696,.362,.617);for(let R=-2;R<=2;R++){let F=R/2;ee(r,c,.133*R,.221-.068*F*F,.231-.1*F*F,.197,.154+.044*$(R*4+e),.164).rotation.z=F*.6+.29}if((f==="bob"||f==="apron")&&ee(r,c,0,-.058,-.139,.73,.61,.521),(f==="bun"||f==="apron")&&(ee(r,h,.1,.327,-.18,.29,.207,.229),ee(r,c,.106,.399,-.211,.308,.29,.31)),["cap","beret"].includes(f)){let R=k(r,0,.292,-.035);R.rotation.z=f==="cap"?0:-.112;let F=f==="cap"?h:2715502;ee(R,F,0,0,0,.779,.31,.724,"felt"),ee(R,Vt(F,.79),0,-.055,.02,.76,.141,.733,"felt"),f==="cap"&&ee(R,F,0,-.06,.302,.616,.078,.42),ee(R,Ue,0,.171,0,.087,.071,.085),ee(R,Pe,.158,.035,.314,.121,.115,.06),ee(R,8961637,.191,.094,.294,.097,.048,.055).rotation.z=.45}for(let R of[-1,1]){ee(r,d,.308*R,-.026,-.008,.104,.153,.1),ee(r,c,.304*R,.078,.068,.082,.218,.142);let F=k(r,.116*R,-.019,.282);F.rotation.y=R*.297,ee(F,3677988,0,0,0,.064,.093,.043),ee(F,16774605,.009,.021,.019,.019),l.push(F),ee(r,15040099,R*.179,-.081,.238,.103,.052,.026).rotation.y=R*.54,ee(r,c,R*.123,.072,.274,.084,.022,.022).rotation.z=R*.124,f==="specs"&&Yt(r,ze,R*.121,-.019,.303,.091,.0115)}f==="specs"&&C(r,ze,0,-.009,.31,.062,.018,.016,0),ee(r,15832680,0,-.069,.303,.043,.038,.039);let m=ct(r,xl("smile",()=>new uo(.046,.008,5,12,Ne*.74)),8599857,0,-.097,.291,1,.77,1);m.rotation.z=Ne*1.13,ee(s,h,0,.247,0,.518,.54,.374,"felt"),V(s,h,0,.188,0,.5,.292,.94,"felt").scale.z=.361,ee(s,Vt(h,.87),0,.055,0,.505,.115,.37,"felt");for(let R of[-1,1])ee(s,x,R*.071,.442,.109,.175,.084,.149,"felt").rotation.z=.42*R,ee(r,c,.251*R,.155,.163,.148,.264,.16).rotation.z=R*.39,e%3===0&&ee(r,c,.281*R,.005,-.107,.189,.34,.237);if(ee(s,x,0,.463,.019,.355,.099,.331),V(s,d,0,.521,.013,.174,.152),_(s,u,0,.019,0,.408,.161,.306),["apron","bun"].includes(f)){_(s,tt,0,.205,.171,.331,.419,.053),_(s,de,0,.128,.205,.226,.138,.044);for(let R of[-1,1])_(s,X,R*.151,.391,.136,.049,.205,.068)}else{for(let R=0;R<3;R++)ee(s,X,0,.341-R*.11,.173,.034);e===3&&_(s,hn,0,.31,.191,.053,.253,.03)}if(t||e===8){let R=e===8?en:11228206;_(s,R,0,.255,-.206,.413,.432,.241),_(s,Ue,0,.164,-.339,.346,.182,.097),_(s,16503428,0,.355,-.326,.354,.09,.057);for(let F of[-1,1])_(s,R,F*.18,.322,.149,.056,.297,.075),_(s,tt,F*.18,.261,.189,.058,.078,.034);ee(s,Pe,0,.164,-.394,.074)}for(let R of[-1,1]){let F=k(s,R*.265,.371,0),Z=k(F,0,-.218,0);ee(F,h,0,-.073,0,.217,.345,.229,"felt"),ee(F,h,0,-.184,0,.185,.184,.21,"felt"),ee(Z,d,-R*.057,-.135,.074,.078,.099,.092),V(Z,tt,0,-.097,0,.178,.044,1,"felt"),_(Z,Vt(h,.82),0,-.041,0,.16,.149,.18),ee(Z,d,0,-.149,.018,.164,.18,.167),o.push([F,Z,R]);let D=k(s,R*.116,0,0),G=k(D,0,-.219,0);_(D,u,0,-.083,0,.202,.299,.246),_(G,u,0,-.078,0,.179,.231,.192),_(G,X,0,-.168,0,.176,.079,.198),_(G,t?bm:ze,0,-.212,.057,.209,.143,.336),_(G,tt,0,-.266,.058,.222,.054,.337),ee(G,X,0,-.168,.134,.13,.027,.074),a.push([D,G,R])}for(let R of[-1,1])_(s,x,R*.084,.45,.166,.15,.094,.074).rotation.z=-R*.5,_(s,Ue,R*.092,.156,.182,.076,.047,.046);let g=k(s,0,.473,.02);ee(g,e%2?hn:Pe,0,0,0,.555,.138,.467,"felt"),_(g,Ye,.123,-.114,.195,.133,.28,.067);let y=k(s,0,.27,.39),S=k(y),M=k(y),A=k(y),E=k(y),v=k(y);for(let R of[-1,1])_(S,ie,.14*R,0,0,.285,.353,.061).rotation.y=R*-.21,_(S,X,.14*R,.012,-.039,.249,.33,.04).rotation.y=R*-.21;_(A,ge,.135,.04,0,.177,.274,.068),_(M,Ue,0,-.086,.021,.651,.37,.389),_(M,wt,0,-.086,.216,.086,.37,.019),V(E,X,.13,.1,0,.17,.215,1.08),V(E,ze,.13,.205,0,.15,.025),et(v,ze,[.19,.25,0],[.42,-.63,.31],.044),_(v,Pe,.42,-.69,.31,.345,.208,.17);let T=e*11,N=0,P=bi(n,0,0,1.16,.832,.023);return n.act=(R,F,Z,D="idle")=>{let G=D==="bike",K=D==="sit",Y=D==="wave",ue=D==="talk",j=D==="work",le=D==="shop";N=gi(N,An(F/Ot(.001,Z)*.8,0,1),Mt(Z*13,1)),T+=F*(G?2.59:5.74),s.position.y=G?.938:K?.589:.514+.051*N*oe($(T))+.008*$(R*3+e),s.rotation.x=G?.254:j?.16+.084*$(R*4):N*.088,s.rotation.z=.045*He(T)*N,s.position.x=.022*N*$(T),r.rotation.z=Y?.115:ue?.089*$(R*3):.036*$(R*1.1+e),m.scale.y=Y?1.12:ue?.72+.3*$(R*16):.72,r.rotation.y=.226*$(R*1.37+e)*(1-N),r.rotation.x=G?-.37:ue?.119*$(R*7):j?.166:-.074+.045*$(R*2.1+e);for(let Le of l)Le.scale.y=(R+e*.744)%4.04<.092?.088:Y?.55:ue?1.14:1;for(let[Le,Je,Q]of a){let Re=He(T)*Q;Le.rotation.x=K?-1.54:G?-1.2+.562*Re:-.649*N*Re,Je.rotation.x=K?1.55:G?1.12+$(T)*Q*.588:.85*N*Ot(0,-Q*$(T))}for(let[Le,Je,Q]of o)Le.rotation.z=Q*(Y&&Q===-1?2.16+.249*$(R*9):.114),Le.rotation.x=G?-1.16:K?-.47:j?-.83+.24*Q*$(R*4):le?-1.07:ue?-.41+.28*$(R*5+Q):.61*N*Q*He(T),Je.rotation.x=G?-.189:j?-.79:-.093-N*.36;let he={read:S,carry:M,sweep:v,phone:A,sip:E}[D];for(let Le of[S,M,v,A,E])Le.scale.setScalar(Le===he?1:0);if(g.scale.setScalar(md.value===3||t&&p.ribbon?1:0),he){for(let[Le,Je,Q]of o)Le.rotation.x=D==="sweep"?-.79+$(R*4)*.27:-1.28,Je.rotation.x=-.39;r.rotation.x=.28+.057*$(R*3),y.position.y=.285+(D==="sip"?.13+.09*$(R*3):.018*$(R*3)),y.rotation.z=D==="sweep"?.42*$(R*4):0}P.visible=D!=="jump"},ai=!1,n.act(e,0,.016),n}function Fr(i){let e=k(i),t=[];for(let n of[-1,1]){let s=k(e,0,.343,n*.557);s.rotation.y=Ne/2,Yt(s,ge,0,0,0,.307,.043),Yt(s,X,0,0,0,.273,.011);for(let r=0;r<6;r++){let o=Ne*r/6;et(s,13876626,[.27*He(o),.27*$(o),0],[-.27*He(o),-.27*$(o),0],.013)}t.push(s)}for(let[n,s]of[[[0,.343,-.557],[0,.871,-.143]],[[0,.343,-.557],[0,.331,0]],[[0,.331,0],[0,.871,-.143]],[[0,.331,0],[0,.746,.394]],[[0,.343,.557],[0,1.111,.373]],[[0,.687,-.108],[0,.751,.411]]])et(e,Ye,n,s,.067);ee(e,ze,0,.872,-.091,.297,.139,.33),et(e,ze,[-.34,1.116,.361],[.34,1.116,.361],.064),C(e,Ue,0,.948,.642,.483,.289,.339,.06,"wood");for(let n=0;n<3;n++)C(e,tt,0,.882+n*.088,.642,.495,.035,.36,.016);return bi(e,0,0,.798,1.94,.02),e.spin=n=>t.forEach(s=>s.rotateZ(-n/.35)),e}function Nm(i){ai=!0;let e=k(i);ee(e,Ue,0,.275,0,.441,.409,.759),ee(e,X,0,.356,.201,.36,.367,.427),ee(e,Ue,0,.539,.295,.529,.44,.411);for(let n of[-1,1]){V(e,Ue,n*.169,.759,.285,.183,.198,.05,"clay",5),ee(e,ge,n*.104,.564,.48,.039,.056,.032),ee(e,X,n*.08,.496,.476,.159,.116,.074);for(let s of[-1,1])ee(e,wt,n*.146,.136,s*.227,.145,.207,.181)}ee(e,rt,0,.52,.529,.044);let t=k(e,0,.31,-.299);for(let n=0;n<7;n++)ee(t,n<5?Ue:X,.071*$(n*.71),.072*n,-n*.047,.147);return e.tick=n=>t.rotation.z=$(n*3)*.61,ai=!1,bi(e,0,0,.976,1.51,.02),e}var _l=[],vd=[];function Xv(){let i=k(Xi);C(i,de,0,-.183,0,4.24,.39,5.43,.118,"wood");for(let t=0;t<16;t++)C(i,Vt(Ue,.94+sn(.131)),0,.009,-2.388+t*.319,3.962,.073,.311,.026,"wood");for(let t of[-1,1])for(let n of[0,1]){let s=k(Xi,n?1.99*t:0,0,n?0:2.575*t,n?-t*Ne/2:t===1?Ne:0),r=n?5.3:4.14;_l.push({o:s,x:n?t:0,z:n?0:t}),C(s,t===-1&&!n?10602669:16769714,0,1.54,0,r,3.16,.174,.067,"plaster");for(let o of[.19,2.993])C(s,de,0,o,.096,r,.181,.148,.042,"wood");if(!n&&t===-1){iu(s,-.499,1.974,.158,1.786,1.49,ie,2),C(s,de,-.5,2.789,.302,2.43,.071,.07,.032);for(let o of[-1,1]){let a=k(s,-.5+o*.903,2.754,.348);for(let l=0;l<5;l++)C(a,l%2?X:tt,l*.096-.186,-.779,l%2*.061,.136,1.529,.074,.032,"felt");vd.push(a)}gn(s,-.814,1.15,.504,.318)}else if(!n)su(s,0,.148,ie,"16");else for(let o of[-1,0,1])C(s,de,o*.847,2.041,.128,.694,.791,.113),C(s,X,o*.847,2.041,.197,.61,.713,.042,.02),ee(s,[ie,Ye,Pe][o+1],o*.847,2.079,.233,.339,.329,.035),ee(s,zt,o*.847+.111,2.254,.241,.189,.093,.032).rotation.z=.774}C(i,ie,-.106,.063,.659,1.664,.037,1.998,.018,"felt");for(let t of[-1,1])for(let n=0;n<3;n++)C(i,tt,-.106,.086,.659+t*(.84-n*.065),1.65,.011,.027,0);C(i,de,1.171,.256,-1.149,1.301,.43,2.341,.107,"wood"),C(i,Ue,1.171,.673,-2.286,1.382,.94,.11,.049),C(i,X,1.171,.576,-1.149,1.305,.308,2.262,.149,"felt"),C(i,wt,1.171,.801,-1.927,1.04,.21,.594,.101,"felt"),C(i,14907218,1.171,.712,-.777,1.347,.294,1.568,.141,"felt");for(let t=0;t<5;t++)C(i,t%2?rt:tt,1.171,.846,-1.34+.251*t,1.214,.039,.095,.017,"felt");Xt(1.171,-1.149,1.37,2.433,!0),C(i,Ue,-1.376,.811,-.783,.896,.108,1.831,.05,"wood");for(let t of[-1,1])C(i,de,-1.376,.431,-.783+t*.783,.859,.747,.128,.05);Xt(-1.376,-.783,.932,1.821,!0);for(let t=0;t<6;t++)C(i,t%2?wt:tt,-1.358,.872+.019*t,-.594,.54,.021,.541,.01).rotation.y=sn(.126);ee(i,Ye,-1.358,.992,-.594,.266,.012,.28),V(i,ie,-1.462,.986,-.136,.18,.232),Yt(i,ie,-1.352,.99,-.136,.06,.021);for(let t=0;t<8;t++)C(i,[ie,Ye,tt,Jt][t%4],-1.622,1.061,-1.472+.065*t,.28,.368+sn(.141),.057,.019);let e=k(i,-.772,0,-.421);V(e,ie,0,.29,0,.181,.531),V(e,de,0,.552,0,.557,.113),Xt(-.767,-.427,.539,.526,!0),C(i,Ue,1.564,.646,1.424,.583,1.152,1.689,.081,"wood"),Xt(1.56,1.42,.633,1.688,!0);for(let t=0;t<4;t++)C(i,de,1.27,.307+t*.239,1.424,.048,.206,1.544,.02),ee(i,Pe,1.228,.307+t*.239,1.424,.079);gn(i,1.533,1.234,1.908,.507);for(let t=0;t<4;t++)C(i,[ie,Ye,Jt,X][t],1.585,1.248+t*.094,1.036,.421,.093,.528,.025);gn(i,-1.51,.056,1.941,.718),Xt(-1.51,1.941,.58,.58,!0),V(i,ze,-.088,2.733,-1.342,.042,.624),V(i,ie,-.088,2.372,-1.342,.669,.338,.382),ri(i,-.088,2.167,-1.342,.239),bi(i,1.075,-1.183,2.049,3.228,.053),bi(i,-1.285,-.833,1.812,2.762,.052),Yh(i)}var al=new Map,rm=new ms,Ph=new Qi,qv=new Gt;function ru(i){i.userData.pieces=[],i.traverse(e=>{if(!e.isMesh||!e.material.userData.style)return;let t=e.material.userData.style,n=e.geometry.uuid+t;if(!al.has(n)){let s=new ro(e.geometry,Ao(t),t==="felt"?150:512);s.instanceMatrix.setUsage(vf),s.frustumCulled=!1,s.receiveShadow=!0,yn.add(s),al.set(n,s)}i.userData.pieces.push([e,al.get(n)]),e.visible=!1})}function Yv(){_n.updateMatrixWorld(),rm.setFromProjectionMatrix(qv.multiplyMatrices(_n.projectionMatrix,_n.matrixWorldInverse));for(let i of al.values())i.count=0;for(let i of[xi,pi,...Wi,...ls.map(e=>e.o)])if(!(!i?.visible||p.inRoom&&i!==xi&&i!==pi)&&(Ph.center.copy(i.position),Ph.center.y+=.92,Ph.radius=1.21,!!rm.intersectsSphere(Ph))){i.updateWorldMatrix(!0,!0);for(let[e,t]of i.userData.pieces){if(t.count>=t.instanceMatrix.count)continue;let n=e,s=!1;for(;n&&n!==i;){if(!n.scale.x){s=!0;break}n=n.parent}if(s)continue;let r=t.count++;t.setMatrixAt(r,e.matrixWorld),t.setColorAt(r,e.material.color)}}for(let i of al.values())(i.visible=i.count>0)&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}function Dm(i){let e=i.matrixWorld.clone().invert(),t=new Map;i.traverse(n=>{if(!n.isMesh||n.isInstancedMesh||!n.material.userData.style)return;let s=n.material.userData.style;t.has(s)||t.set(s,[]),t.get(s).push(n)});for(let[n,s]of t){if(s.length<3)continue;let r=[],o=[],a=[],l=[];for(let d of s){let x=d.geometry,_=new Gt().multiplyMatrices(e,d.matrixWorld);if(_.determinant()===0){d.removeFromParent();continue}let m=new ut().getNormalMatrix(_),g=new bs,y=r.length/3;for(let S=0;S<x.attributes.position.count;S++){g.fromBufferAttribute(x.attributes.position,S).applyMatrix4(_),r.push(g.x,g.y,g.z),g.fromBufferAttribute(x.attributes.normal,S).applyNormalMatrix(m),o.push(g.x,g.y,g.z);let M=d.material.color;a.push(M.r,M.g,M.b)}if(x.index)for(let S of x.index.array)l.push(y+S);else for(let S=0;S<x.attributes.position.count;S++)l.push(y+S);d.removeFromParent()}let c=new $n;for(let[d,x]of Object.entries({position:r,normal:o,color:a}))c.setAttribute(d,new $t(x,3));c.setIndex(l);let h=Ao(n),u=h.clone();u.onBeforeCompile=h.onBeforeCompile,u.customProgramCacheKey=h.customProgramCacheKey,u.vertexColors=!0;let f=new ni(c,u);f.castShadow=!0,f.receiveShadow=!0,i.add(f)}}var Md=new ni(new xs(2,2),new zi({depthWrite:!1,depthTest:!1,uniforms:{base:{value:yn.background}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.9999,1.);}",fragmentShader:`varying vec2 v;uniform vec3 base;
 void main(){
 vec2 a=v-vec2(.51,.56);
 float k=1.1-dot(a,a)*.64+(v.y-.6)*.11;
 float tooth=fract(sin(dot(gl_FragCoord.xy,vec2(31.151,12.1414)))*14465.);
 gl_FragColor=vec4(base*k+vec3(.016,.009,.0)*(tooth-.41),1.);
 #include <colorspace_fragment>
 }`}));Md.frustumCulled=!1;Md.renderOrder=-500;yn.add(Md);var Sd=ct(yn,nu,new ps({transparent:!0,depthWrite:!1,map:gd(256,256,(i,e,t)=>{i.fillStyle="#27494db5",i.filter="blur(9px)",i.fillRect(33,33,190,190)})}),.76,-2.05,-.25,53.9,53.9,1);Sd.rotation.x=-Ne/2;Sd.visible=!1;yn.fog=new pa(16574402,.01);function Fi(i,e=0){let t=$(i*78.233+e*13.761)*43758.5453;return t-Math.floor(t)}var Um={value:9.5};function $h(i,e,t,n,s=!1){let r=Fi(e,t),o=s?5:Math.floor(r*5),a=k(i,e,.06,t,r*6),l=[5279826,3635302,10005833,6914880,8166492,3312496][o],c=[10402117,7512919,15320909,13146441,14851721,7780970][o],h=[1,1.28,.76,1,.95,1][o];a.scale.setScalar(n/5),V(a,12160354,0,.008,0,1.37,.045,1.05,"wood",10);for(let u=0;u<6;u++){let f=k(a,0,0,0,u*2.37);et(f,ze,[0,.39,0],[.61,.025,0],.184,.27,"wood"),ct(f,qi,u%2?c:zt,.57,.13,.19,.4,.06,.16,"canopy").rotation.z=.48}et(a,7361093,[0,0,0],[.16,1.26,.04],o===1?.54:.39,.79,"wood"),et(a,9003846,[.16,1.23,.04],[-.07,s?4.24:3.29,.18],.32,.61,"wood");for(let u=0;u<(s?11:9);u++){let f=k(a,0,0,0,u*2.398),d=Fi(e+u,t+.3);if(s){let g=k(f,0,4.12,.08);g.rotation.z=.12+.44*d-.34*(u%3);for(let y=0;y<4;y++){let S=y*.52;ct(g,qi,y<2?l:c,S+.19,.54*S-.33*S*S,0,.88,.13,.68-y*.087,"canopy").rotation.z=.39-.67*S}continue}let x=1.21*h*(1-u*.063)*(.74+.44*d),_=2.42+u*.183+d*.41+(o===2?.23:0);et(f,de,[.03,1.26+u*.104,0],[x*.54,_-.64,0],.18,.65,"wood"),et(f,ze,[x*.54,_-.64,0],[x,_,0],.13,.46,"wood"),o===1&&u<5&&et(f,ze,[x,_,0],[x*.89,.25+d,0],.043,.4);let m=(1.49-.035*u)*h;ct(f,zn,Vt(l,.76+u*.047),x,_,0,m,m*(o===2?1.23:.75),m,"canopy");for(let g=0;g<4;g++){let y=g*2.4,S=_+m*(.17+.18*$(g*4+u)),M=x+m*.31*He(y),A=m*.32*$(y);ct(f,Yi,Vt(g%4===1?c:l,.86+d*.42),M,S,A,m*.6,m*.38,m*.54,"canopy");for(let E of[1])ct(f,qi,Vt(c,.96+.25*d),M+.15*E,S+m*.16,A,.49,.079,.252,"canopy").rotation.set(.19,y,.27*E)}if(o===0)for(let g of[-1,1])ct(f,Yi,Pe,x+m*.44,_-.18,g*.17,.245,.24,.25)}}function Zv(i){let{o:e,w:t,h:n,n:s,d:r,num:o,id:a,glass:l,plant:c}=i;if(i.k==="deck"||i.k==="site")return;let h=r/2,u=Fi(o),f=[2318430,8141879,3692665,11953468,5993049][Math.floor(u*5)],d=k(e,0,0,h);for(let x of[-1,1]){let _=x*(t/2-.24);if(L(d,f,_,n*.5,.12,.24,n,.21),L(d,X,_-x*.16,n*.5,.14,.075,n,.13),!l&&s>1)for(let m=0;m<s;m++)L(d,tt,_,m*3.23+.78,.195,.35,.23,.24);L(e,c?ge:Vt(f,.82),x*t*.5,.29,0,.164,.55,r)}if(L(e,f,0,.28,-h,t,.42,.18),!l&&!c){let x=u>.5?1:-1;if(L(d,f,0,n-.31,.18,t+.29,.133,.56),!["US","DE","NL","UK","JP","villa"].includes(a)){let _=k(e,x*t*.24,n+.29,-r*.21);if(o%3){for(let m of[-1,1])for(let g of[-1,1])L(_,ze,m*1.45,.8,g*.98,.117,1.6,.12);for(let m=-3;m<=3;m++)L(_,m%2?de:f,m*.5,1.66,0,.27,.125,2.48);for(let m=-1;m<=1;m++)ct(_,zn,zt,m,.41,0,1.25,.89,1.49,"canopy")}else{for(let m=-1;m<=1;m++)L(_,f,m*.94,.44,0,.88,.92,1.42);L(_,X,0,1,0,3.24,.165,1.83).rotation.x=.17}}}else if(l){for(let x=1;x<s;x+=3)L(d,f,0,x*3.23+.13,.35,t+.17,.17,1.05);for(let x of[-1,1])L(e,4285031,x*t*.41,n+.74,0,.7,1.76,r*.91)}else for(let x=-t*.42;x<t*.45;x+=4.7)L(d,f,x,2.34,.16,.26,4.71,.33),L(d,tt,x,.45,.32,.34,.85,.26)}function ou(i,e,t,n,s){let r=k(i,e,t,n);for(let o=0;o<5;o++){let a=k(r);a.rotation.z=o*No/5,ct(a,Yi,s,.055,0,0,.113,.078,.069)}ct(r,Yi,Pe,0,0,.046,.073,.073,.05)}function $v(i){let{trim:e,w:t,d:n,num:s,id:r,title:o,glass:a,plant:l}=i;if(i.k==="deck")return;let c=k(e,0,.07,n/2),h=Fi(s)>.5?1:-1,u=h*Mt(t*.396,3.78);s===16&&(u=-3.86);let f=[2185555,11750716,3692150,14850892][s%4],d=k(c,u,0,.51);if(s%3!==0||s===16){L(d,de,0,.18,0,1.18,.33,.53,"wood");for(let x of[-1,1])L(d,X,0,.19,x*.276,1.23,.08,.054);for(let x=0;x<7;x++){let _=Fi(x,s);ct(d,qi,x%2?zt:jt,(x-3)*.17,.54,.055,.67,.24,.25,"canopy").rotation.z=1.1+x*.19,ou(d,(x-3)*.16,.56+_*.24,.185,x%2?X:rt)}}else for(let x=0;x<(l?3:2);x++){let _=k(d,x*.07,.26+x*.47,0,x*.15);L(_,x%2?Ue:12354905,0,0,0,.79,.46,.67,"wood"),L(_,tt,-.12,0,.34,.09,.47,.025),L(_,wt,.16,.08,.35,.29,.16,.024)}if(o||s%4===0){let x=k(c,-u,2.62,.18,1.571);L(x,ge,-.52,.41,0,1.21,.071,.071);for(let _ of[-1,1])et(x,ze,[-.66+.25*_,.39,0],[-.66+.25*_,.21,0],.03);C(x,f,-.67,-.12,0,.83,.78,.157,.095);for(let _ of[-1,1])V(x,Pe,-.67,.07,_*.11,.19,.081),ee(x,16760136,-.67,-.131,_*.102,.403,.411,.085),ct(x,qi,Jt,-.54,.084,_*.14,.23,.078,.06).rotation.z=.46}if(!a){let x=k(c,t*.42,0,.3);for(let _=0;_<9;_++){let m=_*.313;ct(x,qi,_%3?jt:zt,.115*He(_*3),.26+m,.016,.44,.219,.168,"canopy").rotation.z=.78*$(_*4)}et(x,jt,[0,.04,0],[0,2.85,0],.039)}if(s===16||s===40||r==="bazaar"){let x=k(c,-1.01,1.41,.375);L(x,ze,0,0,0,.52,.69,.11,"wood");for(let _ of[-1,1]){let m=k(x,.063*_,.112*_,.069+_*.004);m.rotation.z=_*.112,L(m,_===1?wt:tt,0,0,0,.32,.39,.016);for(let g=0;g<4;g++)L(m,g?ge:Ye,0,.096-.049*g,.017,.21-g*.021,.015,.01)}}}function Jv(i){let{trim:e,w:t,d:n,num:s,id:r,glass:o,plant:a}=i;if(i.k==="deck"||i.k==="site")return;let l=Fi(s,25)>.5?1:-1,c=k(e,l*t*.24,.085,-n*.5-.075,Ne),h=r1[s%13];if(L(c,h,-1.37,1.48,0,.104,2.96,.135),a||o||s%4===1){L(c,o?ge:de,0,.28,.26,2.19,.54,.61,"wood");for(let u of[-1,1])L(c,o?ie:Ue,u*.49,.39,.58,.88,.22,.046),L(c,X,u*.49,.39,.607,.33,.11,.016);for(let u=0;u<4;u++)ct(c,zn,zt,(u-1.5)*.53,.76,.23,.71,.56+.21*$(u),.62,"canopy")}else if(["villa","UK","US","DE","NL"].includes(r)||s%4===2){for(let u of[-1,1])V(c,de,u*.97,1.39,.18,.087,2.76);for(let u=0;u<5;u++){L(c,Ue,0,.57+u*.46,.15,2,.067,.065);for(let f=0;f<4;f++)ct(c,qi,f%2?jt:zt,.56*f-.85,.57+u*.46+.17*$(f+u),.23,.53,.29,.204,"canopy").rotation.z=He(u+f),(f+u)%3===0&&ou(c,.56*f-.85,.55+u*.46,.32,rt)}}else if(s%4===3){Co(c,0,2.54,.24,2.61);for(let u of[-1,1])et(c,de,[u*1.42,.1,.26],[u*1.42,2.68,.26],.069)}else{C(c,ie,0,1.56,.064,1.59,1.04,.166,.067);for(let u=-1;u<=1;u++){let f=k(c,u*.447,1.55,.157);f.rotation.z=$(u+s)*.12,L(f,u?X:Pe,0,0,0,.377,.654,.041);for(let d=0;d<5;d++)L(f,d?ze:Ye,0,.216-d*.091,.025,.232,d?.022:.061,.013)}}}function Kv(){for(let[i,e]of[[-187,26],[-182,155],[-168,151],[-179,48],[-127,-98],[-186,35]]){let t=k(qe(i,e),i,.088,e,.17);for(let n=0;n<4;n++){for(let s=-2;s<=2;s++)L(t,n%2?Ue:de,s*.254,.146+n*.153,.86,.22,.08,1.35,"wood");for(let s of[-1,1])L(t,ze,0,.071+n*.153,.86+s*.43,1.26,.077,.114)}for(let n of[0,1]){let s=k(t,1.37+n*.54,0,.53-1.24*n);for(let r of[.093,1.13])V(s,Ue,0,r,0,1.22,.13);V(s,ge,0,.61,0,.926,1);for(let r=0;r<9;r++)Yt(s,n?5723474:hn,0,.22+.099*r,0,.46,.047,!0)}Xt(i+1,e,3.93,2.54)}for(let[i,e]of[[-64,-145],[51,-118],[-144,145],[16,57],[6,-60],[115,119]]){let t=k(qe(i,e),i,.079,e,.15);for(let n=0;n<7;n++)for(let s of n===2||n===5?[-.39,.39]:[0]){let r=k(t,s,0,.79*n);for(let o of[-1,1])L(r,X,o*.36,0,0,.047,.014,.76),L(r,X,0,0,o*.36,.76,.014,.042);Yt(r,n%2?ie:rt,0,.012,0,.153,.024,!0)}for(let n of[-1,1])gn(t,n*1.27,0,.3,.85)}for(let[i,e]of[[-60,-149],[17,62],[-29,57],[172,-181],[116,-135],[166,12],[49,115],[-174,-151],[146,-81]]){if(oe(e+82)<5)continue;let t=k(qe(i,e),i,.08,e,.19);for(let n=-1;n<=1;n++){let s=k(t,2.2*n,0,.36*$(n),n*.3);C(s,de,0,.21,0,2.14,.38,1.39,.145,"wood"),L(s,ze,0,.43,0,2.03,.077,1.21);for(let r=-2;r<=2;r++)ct(s,zn,r%2?jt:zt,r*.391,.55,.19,.63,.54,.69,"canopy"),ou(s,r*.37,.82,.34,n?Pe:rt)}$h(t,0,-.21,5.8),Xt(i,e,5.94,1.67)}for(let i=0;i<17;i++){let e=163+1.65*i,t=-184+2.21*$(i*.57);i%4===1?$h(qe(e,t),e,t,5+$(i)):ct(qe(e,t),zn,zt,e,.37,t,2.84,1.34,2.26,"canopy")}}function Vi(i,e,t){return An((i-e)/(t-e),0,1)}function Mn(i,e){let t=Vi(-i,74,93);return 2.28*Vi(-e,72,91)+t*(1.26*Vi(-e,36,44)+3.12*Vi(-e,143,161))+1.78*Vi(e,130,148)+.72*Ot(0,1-oe(i-82)/12)*Vi(e,20,35)*Vi(62-e,0,15)}function jv(i,e){let t=Mt(oe(oe(i)-82),oe(i+10),oe(i-(e===1?42:19)));return Vi(t,7,19)*(2.5+1.9*$(i*.078+e)+.57*$(i*.29))}function Fm(i){return 4.2*Vi(12-oe(i),0,6.5)}function Ho(i,e){return Mn(i,e)+(oe(e-83)<15&&oe(oe(i)-82)<6?.49*He((e-83)*Ne/30):0)}function Fh(i,e){return Ho(i,e)+(p.upper&&oe(e+148)<2.12?Fm(i):0)}function bd(i){i.updateWorldMatrix(!0,!0);for(let e of[...i.children]){if(e.userData.absolute)continue;let{x:t,z:n}=e.position;if(e.userData.street){bd(e);continue}let s=e.getWorldPosition(new bs),r=Mn(s.x,s.z);if(e.isMesh&&e.scale.y<.13&&e.position.y<.3&&(e.scale.x>1||e.scale.z>1)&&e.material.userData.style){let o=e.scale.x,a=e.scale.z,l=e.position.y+e.scale.y/2,c=e.localToWorld(new bs(-.5,0,-.5)),h=e.localToWorld(new bs(.5,0,.5));if(Mt(c.z,h.z)<-34||Ot(c.z,h.z)>129||Ot(c.x,h.x)>69&&Mt(c.x,h.x)<95){let u=function(S,M,A){return[0,...A.map(E=>(E-S)/(M-S)).filter(E=>E>0&&E<1).sort((E,v)=>E-v),1]},f=u(c.x,h.x,[-93,-74,70,82,94,...i.userData.avenue?Array.from({length:96},(S,M)=>M*4-191):[]]),d=u(c.z,h.z,[-161,-143,-91,-72,-44,-36,20,35,47,62,130,148]),x=oe(e.matrixWorld.elements[0])<.01,_=x?d:f,m=x?f:d,g=new xs(1,1,_.length-1,m.length-1).rotateX(-Ne/2),y=g.attributes.position;for(let S=0;S<y.count;S++){y.setXYZ(S,_[S%_.length]-.5,0,m[Math.floor(S/_.length)]-.5);let M=new bs().fromBufferAttribute(y,S).applyMatrix4(e.matrixWorld);if(i.userData.avenue){let A=wd(M.x,i.userData.avenue);y.setZ(S,y.getZ(S)+A/a),M.z+=A}y.setY(S,Mn(M.x,M.z))}g.computeVertexNormals(),e.scale.y=1,e.position.y=l,e.geometry=g;continue}}e.position.y+=r}}function wd(i,e){return(e===140?1.86:1.48)*$(i*.078)*$(i*Ne/82)**2}function Qv(i){for(let[e,t]of[[-62,260],[133,70]])L(i,15191977,0,-.03,e,384,.078,t,"paving");L(i,4233117,0,-.68,83,3900,.58,3900,"water");for(let e of[-1,1])for(let t=-192;t<192;t++){let n=e>0?98:68,s=jv(t+.5,e),r=n-e*s;L(i,12033664,t+.5,-.42,n-e*(s/2-.08),1.04,.87,s+.44,"brick"),s>1.1?(L(i,9547110,t+.5,.034,r+e*s*.5,1.04,.027,s,"grass"),On()<.55&&ct(i,zn,on([zt,jt,11450967]),t,.12,r,1.7,.53+On(),1.38,"canopy"),On()<.38&&ct(i,Yi,13088148,t,-.36,r-e*.75,1.3,.63,1.5)):t%5===0&&V(i,ze,t,.02,n,.32,.88)}}function e3(){let i=k(Bt);for(let e of[-1,1])for(let t of[-1,1]){let n=new xs(334,336,94,88).rotateX(-Ne/2),s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r)+t*167,a=s.getZ(r)+(e>0?266:-100),l=Ot(oe(o)-192,a-168,-192-a),c=.8*$(o*.063+a*.046)+.53*He(a*.147-o*.07)+.29*$(o*.21-a*.13),h=l-30-15*c-14*$(a*.04),u=Mn(o,a)-.19;l<0?u-=.041:u+=Vi(l,1,21)*(2.2+2.5*c+Ot(0,-a-137)*.11+Ot(0,o-195)*.08)-Ot(0,h)*.74,s.setXYZ(r,o,u,a)}n.computeVertexNormals(),ct(i,n,10007914,0,0,0,1,1,1,"grass")}for(let e=0;e<2500;e++){let t=sn(233),n=sn(220)-11,s=Ot(oe(t)-192,n-168,-192-n);if(s<3||s>30||oe(n-83)<21||oe(oe(t)-82)<7||Mt(oe(n),oe(n+82),oe(n-140),oe(n-42))<7)continue;let r=Mn(t,n),o=On()*6;ct(i,zn,on([7379038,9746276,6459753,11912818]),t,r-.8,n,7+o,7+On()*14,6+o,"canopy")}rn(i)}function t3(){let i=k(Bt,0,Mn(0,-148),-148);for(let e of[-1,1]){for(let n=0;n<24;n++){let s=12-(n+.5)*6.5/24,r=(n+1)*.175;L(i,n%3?13677460:tt,s*e,r/2,0,.276,r,3.82,"paving");for(let o of[-1,1])L(i,X,s*e,r+.13,o*1.9,.28,.32,.2)}for(let n of[-1,1]){et(i,ie,[12*e,1,n*1.86],[5.5*e,5.2,n*1.86],.11);for(let s of[6,8,10,11.9])V(i,ie,s*e,Fm(s)+.52,n*1.86,.09,1.09);L(i,Ue,4.89*e,2,n*1.44,.46,4,.53,"wood")}let t=k(i,e*6,0,-3.12);C(t,ie,0,2.72,0,2.34,5.44,2.34,.22);for(let n of[0,4.2])C(t,ie,0,5.75,0,2.34,1,2.34),L(t,mt,0,n+1.04,1.18,1.57,2,.12,"glass"),V(t,X,0,n+1.04,1.26,.055,2);C(t,X,0,6.34,0,2.59,.24,2.6),Xt(6*e,-151.12,2.35,2.32),Cn(4*e,-151,"\u4E58\u5347\u964D\u68AF\u4E0A\u6652\u53F0",()=>Td(!0,e),1.73),Xt(8.8*e,-148,6.45,3.77)}C(i,X,0,4.01,0,11.16,.4,4,.09);for(let e of[-1,1]){for(let t=-5;t<=5;t++)V(i,ie,t,4.7,1.86*e,.089,1);C(i,ie,0,5.19,e*1.86,11,.122,.15);for(let t=-4;t<=4;t+=2)gn(i,t,4.2,1.51*e,1.16)}for(let e of[-3.4,3.4])V(i,de,e,5.73,-1.71,.12,3.2);et(i,ze,[-3.4,7.25,-1.71],[3.4,7.25,-1.71],.04);for(let e=-3;e<=3;e++)L(i,[ie,en,tt,Jt][(e+4)%4],e,6.66,-1.71,.86,1.14,.055,"felt");rn(i),Om=i}var Om;function Td(i,e){Di(),In=!1,p.upper=i,os(e*4,i?-148:-151),we(i?"\u6652\u84DD\u5ECA \xB7 \u6CBF\u4E1C\u897F\u4E24\u7AEF\u4E0B\u9636":"\u56DE\u5230\u677E\u5EAD\u5317\u8857"),xn()}function Bm(i,e,t){return p.inRoom||p.layer||Pt||In?!1:p.upper?oe(e+148)<1.69&&oe(i)<12.6:oe(e+148)<1.6&&oe(i)>11.45&&oe(i)<12.6&&oe(p.x)>=11.45}var Mi=window.atlas,n3=[],Uo=[Bt,...[-5.6,-11.15,-3.6,-4.68].map(i=>k(yn,0,i,0))],ws=[0,-5.6,-11.15,-3.6,-4.68],zm=["\u8DEF\u9762","M1 \xB7 \u6F6E\u95E8\u7AD9\u5385","M1 \xB7 \u7AD9\u53F0","B1 \xB7 \u5355\u8F66\u5E93","\u84C4\u6C34\u5ECA"],Oh=k(yn),mn=!1,Ze=null,ll=-1,Ad,km=0,Gm=0,Ro=new Map,qs=[],Fo=new Map;function qe(i,e){let t=Math.floor(i/32),n=Math.floor(e/32),s=t+","+n;return Ro.has(s)||Ro.set(s,{x:t*32+16,z:n*32+16,p:k(Bt)}),Ro.get(s).p}function rn(i){i.updateWorldMatrix(!0,!0),Dm(i),i.traverse(e=>{e.isMesh&&(e.frustumCulled=!0)})}function i3(i){i.removeFromParent(),i.traverse(e=>{if(e.isMesh){if(e.material.vertexColors)e.geometry.dispose(),e.material.dispose();else if(e.material.map&&e.material!==Rm)e.material.map.dispose(),e.material.dispose();else if(!e.material.userData.style){let t=Zh.indexOf(e.material);t>=0&&Zh.splice(t,1),e.material.dispose()}}})}function s3(i,e){return p.layer?ws[p.layer]:Ho(i,e)}var L=(i,e,t,n,s,r,o,a,l="clay")=>C(i,e,t,n,s,r,o,a,0,l);function Vm(i,e,t,n,s,r,o,a,l="",c=0,h="",u){let f=k(Bt,t,Mn(t,n),n,c),d={id:i,k:e,x:t,z:n,w:s,d:r,n:o,num:a,title:l,rot:c,key:h,paint:u,o:f,h:["mill","shed","hall"].includes(e)?7.3:3.23*o,dx:t+(r/2+1.08)*$(c),dz:n+(r/2+1.08)*He(c)};h&&Fo.set(h,d),qs.push(d),e==="deck"?Xt(t,n,s*.25,r*.8):e!=="site"&&Xt(t,n,oe($(c))>.71?r:s,oe($(c))>.71?s:r),o3(d),c3(d),Zv(d),rn(f)}function Hm(i,e,t,n,s){let r=_n.position,o=r.x-i,a=r.z-e,l=vt||mn||Jn&&r.y>92,c=[],h=(u,f)=>pt(u-i,f-e);for(let u of Ro.values())u.p.visible=l||h(u.x,u.z)<(s||Jn?148:85);for(let u of qs){let f=Ot(oe(u.x-i)-u.w/2,oe(u.z-e)-u.d/2),d=!!l||f<(s||Jn?168:92);if(d&&!s&&!l&&!Jn&&!p.inRoom&&!p.layer&&f<50)for(let _=.035;_<=1;_+=.03){let m=i+_*o-u.x,g=e+_*a-u.z;if(oe(m*He(u.rot)-g*$(u.rot))<u.w/2+.2&&oe(m*$(u.rot)+g*He(u.rot))<u.d/2+.55&&t+n*_<u.o.position.y+u.h+1.9){d=!1;break}}u.k==="site"&&!(p.mask&4)&&(d=!1),d!==u.o.visible&&(u.o.visible=d,f<35&&(oi=!0)),!l&&!p.inRoom&&!p.layer&&f<[14,23,35][p.quality]&&!u.trim&&c.push([f,u]),u.trim&&(u.trim.visible=d&&!l,f>48&&!l&&!p.inRoom&&(i3(u.trim),u.trim=null,Gm++))}if(c.length){let u=c.sort((d,x)=>d[0]-x[0])[0][1],f=Xs;Xs=103+u.num*317,u.trim=k(Bt,u.x,Mn(u.x,u.z),u.z,u.rot),a3(u),h3(u),$v(u),Jv(u),rn(u.trim),u.trim.visible=u.o.visible,km++,Xs=f,oi=!0}}var r3={CN:[X,tt],US:[9682871],JP:[X,11909292,15516566],FR:[16770751],UK:[12543570,14056276,11754051],NL:[12145976,15907948,4947849,12544336,9347975],SG:[10144962,16762498,X],ES:[15901816,tt,15381350],DE:[Ue,16177041,9155990],works:[9547442,13996640],lane:[tt,12830109,14061161,9746611,16764815],mill:[12281936,13336920],court:[14402182,12760480,15309170],commons:[Jt,tt,X],heights:[X,12114131],bazaar:[rt,16761201,10076066,15111264],bank:[9749960,9810622],west:[11913402,13269840],villa:[wt,tt],east:[13022110,15578498],yards:[13399123,9878202],strand:[8894123,15836255,15042153],clinic:[X,Jt]};function om(i,e,t,n,s,r){let o=k(i,e,t,n);o.rotation.x=.24,C(o,X,0,0,0,s,.17,r,.06),L(o,en,0,.102,0,s-.17,.044,r-.17);for(let a=1;a<s;a++)L(o,Jt,a-s/2,.14,0,.035,.02,r-.2);for(let a=1;a<r;a++)L(o,Jt,0,.14,a-r/2,s-.2,.02,.03)}function o3(i){let{id:e,k:t,w:n,d:s,n:r,num:o,h:a,o:l}=i,c=s/2,h=i.c=i.paint??on(r3[e]),u=i.accent=on([ie,bm,Ye,jt,en,de]),f=i.plant=["mill","shed","hall"].includes(t),d=i.glass=["glass","tower","library","office","clinic"].includes(t),x=["mill","UK","NL","west","yards"].includes(e)?"brick":["DE","US","JP"].includes(e)?"wood":"plaster";if(t==="site"){i.empty=k(Bt,i.x,0,i.z);let m=i.empty;for(let g=-2;g<=2;g++)for(let y of[-7,7])L(m,11966581,g*7,2,y,.6,4,.6);L(m,Ue,0,4,0,30,.35,16),L(m,ie,0,1,11,34,2,.2),Qt(m,"\u4E07\u8BED\u8857  /  \u4F4F\u5B85\u66F4\u65B0\u5DE5\u5730",0,1.2,11.2,6,.75);for(let g of[0,2,4,6,8,10,12,14])C(m,Pe,10,g+1,0,1,2.04,1),L(m,ge,10,g,0,1.2,.14,1.2);C(m,Pe,1,16,0,29,.65,1.34),et(m,ge,[-12,16,0],[-12,8,0],.1),rn(m)}Mn(i.x,i.z)&&L(l,10190953,0,-.48,0,n,1.08,s,"brick");let _=t==="deck"?3.12:0;if(C(l,h,0,(a+_)/2,0,n,a-_,s,d?.67:.145,x),_){for(let m=-n/2+.8;m<n/2;m+=4)for(let g of[-1,1])C(l,X,m,1.6,g*(c-.8),.55,3.2,.55,.12);C(l,ie,0,1.6,0,n*.25,3.2,s*.8)}if(C(l,X,0,a,0,n+.59,.36,s+.61,.156),C(l,d?mt:10319451,0,a+.22,0,n+.24,.19,s+.3,.072),f){let m=Math.ceil(n/8),g=n/m;for(let y=0;y<m;y++){let S=(y+.5)*g-n/2;C(l,e==="mill"?hn:mt,S,a+1,0,g+.1,.36,s+.6,.1).rotation.z=.26,L(l,ie,S+g*.46,a+.74,0,.23,1.43,s,"glass");for(let M of[-1,1])L(l,X,S-g/2,a*.5,M*c,.34,a,.39)}for(let y of[-1,1]){let S=k(l,y*n*.28,0,c);L(S,ge,0,2.1,0,4.6,4.2,.24);for(let M=0;M<11;M++)L(S,y>0?ie:de,0,.22+M*.37,.19,4.38,.34,.1);C(S,Ue,0,4.36,.59,5.4,.21,1.8)}}else if(["US","JP","UK","DE","villa"].includes(e)){let m=e==="UK"?1.46:e==="villa"?1.8:2.21;if(Eo(l,0,a+.15,0,n,s,m,h,e==="JP"?ge:e==="UK"?en:e==="villa"?12088153:hn),sm(l,-n*.31,a+m+.37,-c*.59),["DE","US"].includes(e)){let g=k(l,n*.22,a+m*.67+1,0,-Ne/2);om(g,0,0,0,s*.66,n*.37)}e==="US"&&Eo(l,-n*.18,a+.28,c-.83,n*.49,3.14,1.64,h,en)}else if(e==="NL"){Eo(l,0,a,0,n,s,2.97,h,hn);for(let m of[-1,1])for(let g=0;g<4;g++){let y=n*(1-g*.208);L(l,h,0,a+.47+.83*g,m*(c+.47),y,.92,.23,"brick"),C(l,X,0,a+.92+.83*g,m*(c+.47),y+.27,.18,.43)}}else if(e==="FR"){C(l,en,0,a+1.26,0,n,2.45,s,.46),C(l,ge,0,a+2.4,0,n-.69,.25,s-.63);for(let m=-n/2+1.6;m<n/2-1;m+=3.1)C(l,X,m,a+1.17,c,1.49,1.96,.71,.21),L(l,ie,m,a+1.21,c+.36,1.13,1.57,.11,"glass"),C(l,ge,m,a+2.1,c,1.76,.25,1.02);for(let m of[-1,1])sm(l,m*n*.38,a+3,-c*.64)}else if(C(l,d?mt:tt,-n*.21,a+.95,-c*.31,n*.34,1.73,s*.46,.32),d){for(let m of[-1,1])C(l,X,m*n*.447,a*.52,0,n*.064,a*1.04,s+.41,.6);t==="glass"&&V(l,ge,0,a+2.7,0,.46,6,.29)}else o%3===0||t==="coop"?om(l,n*.18,a+1.12,1,n*.43,s*.39):(V(l,mt,n*.3,a+1,0,1.78,1.52),V(l,X,n*.3,a+1.8,0,1.93,.15));for(let m=0;m<4;m++){let g=k(l,0,0,0,m*Ne/2),y=m%2?s:n,S=(m%2?n:s)/2,M=Math.max(2,Math.round(y/(d?3.7:3.04))),A=y/M;for(let E=_?1:0;E<r;E++){let v=f?5.61:E*3.23+1.65;if(d){if(C(g,o%2?5605273:4814976,0,v,S,y-.33,2.6,.18,.08,"glass"),L(g,E%4?X:Ue,0,v-1.4,S,y+.23,.26,.66),!E)for(let T=1;T<M;T++)L(g,X,T*A-y/2,a/2,S+.13,.18,a,.29);continue}if(E&&["SG","lane","east","FR","ES","CN","US"].includes(e)&&L(g,e==="US"?wt:X,0,v-1.38,S,y+.14,.19,.33),!(!m&&!E&&!f&&y<11)){if(!m&&!E&&!f&&y>=11){for(let T of[-1,1])for(let N=4;N<y/2-1;N+=3)L(g,X,N*T,1.52,S,2.36,2.42,.23),L(g,mt,N*T,1.51,S+.16,2.12,2.14,.083,"glass");continue}for(let T=0;T<M;T++){let N=(T+.5)*A-y/2,P=A*(f?.82:e==="FR"?.49:.59),R=e==="FR"?2.21:1.46+.44*Fi(o,m),F=(o*31+T*7+E*19+m*5)%11;if(!f&&F<4){L(g,[tt,10471083,13402469,8886194][F],N,v+.13,S+.22,P*.91,R*.76,.08,"felt");for(let D of[-1,1])L(g,X,N+D*P*.34,v+.13,S+.27,.058,R*.71,.035)}let Z=e==="UK"&&!m?.44:0;if(L(g,X,N,v,S,P+.21,R+.27,.19+Z*2),L(g,on([4285814,6460309,4289668,5801368]),N,v,S+.134+Z,P,R,.105,"glass"),!f&&(!m||m===2)&&F%3!==0&&(L(g,F%2?ze:wt,N,v-R*.5-.098,S+.213+Z,P+.38,.123,.41),F===6||F===4))for(let D of[-1,1])L(g,u,N+D*P*.49,v,S+.22+Z,.17,R,.09);if(L(g,X,N,v,S+.207+Z,.084,R,.08),(T+E+o)%3===0&&!f&&L(g,u,N,v+R*.334,S+Z+.24,P,.35,.09),!m&&!f&&["SG","CN","ES","FR","east","west","lane","bazaar","court","commons","strand","villa"].includes(e)&&(e==="FR"||(T+E+o)%3)){L(g,X,N,v-1.07,S+.39,A-.17,.2,1.14),L(g,u,N,v-.32,S+.89,A-.19,.12,.14);for(let D=-2;D<=2;D++)L(g,u,N+D*A*.21,v-.71,S+.89,.072,.76,.08);(T+E)%3===0&&L(g,on([X,rt,mt,Pe]),N+.19,v-.44,S+1,.84,.87,.1,"felt")}else if(e==="ES")for(let D of[-1,1])L(g,ie,N+D*P*.61,v,S+.13,.34,R,.14,"wood")}}}}if(n<11&&!f&&!_&&!d)for(let m of[-1,1])L(l,ie,m*n*.31,1.5,c,.34*n,1.7,.15,"glass");if(t==="clinic"){let m=k(l,-n*.34,a+.6,c+.49);C(m,ie,0,.28,0,3.31,3.31,.32,.28);for(let g=0;g<2;g++)C(m,X,0,.28,.21,g?.69:2.34,g?2.34:.69,.16,.067)}if(t==="school"){let m=k(l,0,a+.57,c);C(m,Ye,0,0,0,3.72,2.39,.51,.16),V(m,X,0,.26,.36,2.11,.19).rotation.x=Ne/2,et(m,ze,[0,.26,.54],[-.52,.72,.54],.11),et(m,ze,[0,.26,.54],[0,1.02,.54],.084)}if(i.id==="heights"&&o%2===0)for(let m of[-1,1])for(let g=1;g<r;g+=2)C(l,X,m*n*.38,3.23*g,c+.43,4.81,.39,1.5,.18);if(t==="coop"||t==="library")for(let m=0;m<7;m++)ct(l,zn,m%2?zt:jt,n*(m/9-.29),a+.71,-c*.72,2.94,1.39,2.01,"canopy");(i.title||i.key)&&C(l,u,0,2.93,c+.48,Mt(n-.24,7),.24,1.48,.11)}function a3(i){let{id:e,k:t,n,w:s,d:r,title:o,num:a,plant:l,glass:c,accent:h}=i,u=i.trim,f=t==="deck"?r*.4:r/2,d=k(u,0,0,f),x=o&&!["lane","SG","US","JP","villa","north","east","court","commons","west","strand","studio","CN","guest","floral","music"].includes(i.key);if(su(d,0,.12,h,i.key==="lane"?"16":String(a+1)),(o||{JP:"\u3053\u3082\u308C\u3073",US:"Cedar Lane",floral:"12 \u53F7\u82B1\u623F"}[i.key]||i.key)&&Qt(d,(o||{JP:"\u3053\u3082\u308C\u3073",US:"Cedar Lane",floral:"12 \u53F7\u82B1\u623F"}[i.key]||i.key)+"  "+(i.key&&Ft.some(_=>_[1]===i.dx)?"\u25C6":""),0,3.39,.77,Mt(6.7,s-.45),.81,["#2c6659","#894339","#315968","#996431"][a%4]),t!=="deck"){x&&e!=="NL"&&e!=="FR"&&Vo(d,0,2.87,.6,Mt(6.4,s-.59),a%2?Ye:ie),(e==="FR"||e==="NL")&&(C(d,e==="NL"?ie:jt,0,2.73,.67,Mt(s-.28,6.8),.15,1.37,.06).rotation.x=.17,L(d,X,0,2.54,1.32,Mt(s-.28,6.8),.091,.12)),!o&&!x&&!l&&!c&&!i.key&&e!=="US"&&e!=="villa"&&Eo(d,0,2.69,.68,2.09,1,.66,X,h);for(let _ of[-1,1]){if(gn(d,_*1.69,.07,.67,.55+On()*.37),!l&&s>5.1){let m=_*s*.32;if(iu(d,m,1.56,.14,Mt(3.5,s*.33),1.76,h,x?2:3),e==="JP"||e==="DE")for(let g=0;g<6;g++)L(d,de,m-.64+g*.25,1.53,.38,.069,1.91,.09,"wood");if(x){C(d,Ue,m,.49,.51,1.94,.75,.71,.053,"wood");for(let g=-3;g<=3;g++)for(let y=0;y<2;y++)ee(d,on([rt,Ye,Pe,zt,tt]),m+g*.241,.99+y*.141,.72-y*.208,.267,.243,.269)}else(e==="UK"||e==="NL")&&jf(d,m,3.94,.81,1.64)}if(!l&&!c){L(d,X,_*(s*.5-.22),i.h/2,.21,.109,i.h,.137);for(let m=1;m<Mt(4,n);m++)(m+_+a)%2===0?jf(d,_*s*.26,m*3.23+.89,1,1.56):(e==="lane"||e==="CN")&&(C(d,X,_*s*.35,m*3.23+.5,.42,.87,.64,.53,.077),V(d,ge,_*s*.35,m*3.23+.5,.701,.47,.071).rotation.x=Ne/2)}}if(e==="US"||e==="villa"){C(d,Ue,0,.12,1.22,s*.72,.28,2.65,.092,"wood");for(let _ of[-1,1])V(d,X,_*s*.3,1.51,2.2,.21,2.96);C(d,mt,0,2.97,1.22,s*.73,.26,2.75,.11)}}}var Hs=!1;function l3(i,e,t,n){L(i,10978141,0,.67,0,e-.16,.14,2.28,"wood");for(let s of[-1,1]){C(i,X,0,2.73,1.16*s,e-.21,.36,.125),C(i,t,0,1,1.16*s,e,.72,.126),et(i,Ue,[-e*.41,2.61,.53*s],[e*.41,2.61,.53*s],.067);for(let r=-Math.floor(e/2)+1;r<=Math.floor(e/2)-1;r++)if(r&&(L(i,X,r,1.97,1.17*s,.109,1.55,.144),Yt(i,Pe,r,2.43,s*.53,.112,.024),!(oe(r)<2||oe(r)>e/2-.65)&&(C(i,t,r,1.04,s*.84,.95,.26,.6,.086),C(i,3302773,r,1.42,s*1.07,.95,.92,.16,.082),(r+s*3)%3===1||r===-2&&s===1))){let o=Ur(i,(r+11)%10);Ht(o,r,.73,s*.82),o.rotation.y=s>0?Ne:0,o.scale.setScalar(.91),o.act(2,0,.02,"sit")}for(let r of[-1,1])V(i,Pe,r*1.31,1.66,.57*s,.068,1.92);L(i,X,(e/2-.12)*s,1.76,0,.15,2.12,2.31)}L(i,tt,0,2.76,0,e-.18,.12,2.19);for(let s of[-1,1])L(i,wt,0,2.68,.52*s,e*.81,.05,.21)}function c3(i){let{o:e,w:t,d:n,h:s,n:r,id:o,k:a,accent:l,num:c,glass:h,plant:u}=i,f=n/2;if(u){for(let d of[-1,1]){let x=k(e,d*t*.35,0,f+.51);for(let _=0;_<3;_++)L(x,_===1?Pe:ge,0,.3+_*.46,0,.2,.47,.2);L(x,ie,0,3.37,0,3.45,.2,1.51)}for(let d=-t/2+2;d<t/2;d+=5)L(e,8406584,d,s*.46,-f,.36,s,.47)}else if(h)if(o==="bank")for(let d=-t/2+2;d<t/2;d+=4.1)L(e,14007694,d,s*.51,f+.45,.34,s*1.02,.92);else for(let d=3;d<r;d+=4){L(e,X,0,d*3.23,f,t+1,.41,2.9);for(let x=-t/2+1;x<t/2;x+=3.5)ct(e,zn,zt,x,d*3.23+.52,f+.87,3.6,1.28,1.22,"canopy")}else{for(let d of[1,-1]){let x=k(e,0,0,0,d===1?0:Ne),_=t*.5-.32;L(x,6903364,-_,s*.5,f+.19,.146,s,.18),L(x,l,0,s-.22,f+.25,t+.25,.15,.21);for(let m=1;m<r;m++){let g=m*3.23;if((c+m)%3===1&&o!=="FR"){let y=(c%2?1:-1)*t*.22;L(x,l,y,g+2.64,f+.41,2.6,.12,1.02).rotation.x=.16;for(let S=-1;S<=1;S++)L(x,X,y+.63*S,g+2.72,f+.41,.22,.029,1).rotation.x=.16}if(d<0&&(m+c)%2===0&&["west","east","lane","court","strand","CN","commons"].includes(o)){L(x,ze,0,g+2.27,f+.64,4.13,.066,.07);for(let y=-2;y<=2;y++)L(x,[rt,tt,mt,Jt,X][(y+c+2)%5],y*.78,g+1.86,f+.64,.61,.84,.06,"felt");for(let y of[-2,2])L(x,ze,y,g+2.27,f+.32,.05,.07,.68)}}}if(["east","west","SG","lane","commons","court","strand","clinic","bazaar"].includes(o)){let d=k(e,-t*.21,s+1.92,-n*.155);for(let x=0;x<4;x++)L(d,de,0,.11+x*.15,0,t*.33,.075,n*.42,"wood");for(let x=0;x<5;x++)L(d,ie,t*.07*(x-2),.37,n*.211,.067,1,.1);if(c%2){for(let x=0;x<4;x++)L(e,ze,(x%2?1:-1)*t*.32,s+1,(x<2?.25:.41)*n,.11,1.61,.11);L(e,X,0,s+1.8,n*.33,t*.7,.16,n*.24);for(let x=-3;x<=3;x++)ct(e,zn,x%2?jt:zt,x*t*.085,s+.74,.38*n,t*.114,.91,1.31,"canopy")}}}}function vi(i,e,t,n,s,r=0){let o=k(i,e,t,n);L(o,ze,0,.058,0,1,.11,.68);for(let a of[-1,1]){for(let l=0;l<2;l++)L(o,Ue,0,.11+.15*l,a*.325,1,.115,.06,"wood");L(o,de,a*.48,.19,0,.075,.31,.65)}for(let a=-1;a<=1;a++)for(let l=-1;l<=1;l++){let c=.33+On()*.1;r?L(o,on([tt,rt,Jt,mt]),.29*a,c,.19*l,.251,.27+On()*.4,.127,"felt").rotation.z=.12*a:ct(o,Yi,Vt(s,.8+On()*.32),.29*a,c,.19*l,.32,.29,.26)}}function Co(i,e,t,n,s){let r=k(i,e,t,n);et(r,de,[-1.56,0,0],[1.56,0,0],.04);for(let o=0;o<5;o++){let a=(o-2)*.583;L(r,[tt,en,wt,Jt,rt][(o+s)%5],a,-.34,.03,.48,.72,.036,"felt").rotation.z=.036*(o-2);for(let l of[-1,1])L(r,Ue,a+l*.14,-.03,.052,.038,.135,.036)}}function h3(i){let{id:e,num:t,trim:n,w:s,d:r,n:o,h:a,accent:l}=i,c=k(n,0,0,r/2),h=s*.39;if(!i.plant&&!i.glass&&(C(c,t%2?ie:Ye,.98,1.19,.28,.36,.43,.23,.07),L(c,ge,.98,1.28,.41,.27,.04,.034),ee(c,Pe,.31,1,.26,.115),(t%2||e==="lane")&&ri(c,-1,2.05,.42,.23)),e==="lane"){if(t===16){Vo(c,0,2.72,.29,5.68,ie),Co(c,2.35,4.69,1.14,1);for(let u of[-1,1]){let f=u===1;C(c,de,2.76*u,.37,.53,1.26,.71,.67,.051,"wood"),vi(c,2.76*u,.72,.53,rt,f),ri(c,2.61*u,2.13,.7,.47)}for(let u=0;u<4;u++)L(c,[Ye,ie,Pe,Jt][u],-1.3+u*.31,1.64,.34,.23,.33,.03)}else if(t%3){let u=(t%2?1:-1)*h;vi(c,u,.065,.47,on([Pe,rt,zt])),o>1&&Co(c,0,5.18,1.14,t),C(c,X,-u,.61,.53,.83,1.13,.84,.11),V(c,mt,-u,.62,.99,.62,.071).rotation.x=Ne/2,L(c,ie,-u,1.035,.98,.53,.145,.06)}}if(e==="UK"){let u=k(c,1.79,0,2.48);for(let f=-4;f<=4;f++)V(u,ge,f*.247,.48,0,.047,.95);L(u,ge,0,.9,0,2.11,.075,.08);for(let f of[-1,1])C(u,hn,f*1.09,.54,0,.32,1.05,.34,.035,"brick");for(let f=0;f<3;f++)gn(u,(f-1)*.59,.06,-.57,.44+On()*.19,t%2?mt:Ue);C(c,X,0,2.57,.48,2.2,.18,1)}if(e==="NL"){L(n,ze,0,a+1.15,-r/2-.68,.17,.19,1.57),et(n,ze,[0,a+1.16,-r/2-1.33],[0,a+.32,-r/2-1.33],.05),Yt(n,ge,0,a+.26,-r/2-1.33,.14,.034);for(let u of[-1,1])L(c,X,u*s*.4,1.58,.21,.16,3.16,.23)}if(e==="FR"){for(let u=1;u<o;u++){L(c,ge,0,u*3.23+.96,.92,s-.15,.093,.13);for(let f of[-1,1])for(let d=0;d<3;d++){let x=(3+d*1.23)*f;Yt(c,ge,x,u*3.23+.66,.947,.244,.026),L(c,ge,x,u*3.23+.67,.93,.054,.57,.093)}}for(let u=1;u<o;u++)for(let f=-3;f<=3;f++)Yt(c,ge,f*.42,u*3.23+.84,1,.17,.025)}if(i.plant||e==="yards"){for(let u=0;u<5;u++)L(c,Ue,-h,.14+u*.146,.87,2,.09,1.22,"wood"),L(c,de,-h,.21+u*.146,.87,1.53,.07,.98);for(let u of[-1,1])L(c,ge,h+u*.36,2.68,.38,.082,5.36,.12);for(let u=0;u<14;u++)L(c,ie,h,.28+u*.37,.38,.8,.065,.12)}else if(["east","west","court","CN","strand","commons","bazaar"].includes(e)){for(let u=0;u<3;u++)for(let f=0;f<4;f++){let d=h-.54+f*.36;L(c,u%2?ie:X,d,.76+.31*u,.41,.33,.289,.46),L(c,ze,d,.79+.31*u,.65,.18,.036,.035)}o>1&&Co(c,0,4.9,1.12,t)}}function Hi(i,e,t=5,n=!1){$h(qe(i,e),i,e,t,n),Xt(i,e,.36,.36)}function Li(i,e,t,n,s=6){let r=qe(i,e);C(r,11782254,i,.027,e,t,.087,n,.04,"grass");for(let o=0;o<s;o++){let a=i+sn(t*.46),l=e+sn(n*.46);ct(r,zn,on([zt,9614662,7840340]),a,.196,l,1.2,.59,.81,"canopy");for(let c=0;c<3;c++)ee(r,on([X,rt,Pe]),a+sn(.42),.46+sn(.07),l+sn(.22),.18)}}function ed(i,e,t=Ye){let n=qe(i,e);C(n,t,i,1.13,e,1.45,2.2,.68,.13),L(n,X,i,1.59,e+.35,1.23,.96,.1);for(let s=-2;s<=2;s++)for(let r of[0,1])V(n,on([ie,Ye,Pe]),i+s*.221,1.42+r*.38,e+.419,.14,.28);L(n,ge,i,.42,e+.35,1,.33,.07),Xt(i,e,1.45,.71)}function Io(i,e,t,n,s=ie,r=6,o=22){let a=qe(i,e),l=k(a,i,0,e);for(let c of[-1,1])V(l,de,c*1.45,1.39,0,.115,2.67);C(l,Ue,0,.54,0,3,1.04,1,.09,"wood"),Vo(l,0,2.88,-.68,3.56,s),Qt(l,t,0,1,.57,2.29,.53);for(let c=-4;c<=4;c++)for(let h=0;h<3;h++)ee(l,[rt,Pe,zt][(c+6)%3],c*.302,1.24+h*.06,.29-h*.29,.34);Xt(i,e,3,1.08),Cn(i,e+1,t,()=>yl(t,r,o,...n),2.07)}function Bh(i,e){let t=qe(i,e);V(t,Ye,i,.72,e,.61,1.34),ee(t,Ye,i,1.39,e,.7,.35,.7),L(t,X,i,1.17,e+.28,.46,.24,.085),L(t,ge,i,1.17,e+.33,.36,.082,.028),Cn(i,e,"\u5BC4\u660E\u4FE1\u7247",H3,1.79)}function u3(){let i=110;function e(n,s,r,o,a,l,c="",h=0,u="",f="home"){Vm(n,f,s,r,o,a,l,i++,c,h,u)}e("CN",-17.5,-21,18.8,10.8,7,"\u68A7\u6850\u91CC",0,"CN");let t=qe(-18,-9);for(let n of[-26,-10])Li(n,-11,3.5,6),ol(t,n,-11,5.1,1);for(let n of[-20,-15])C(t,hn,n,1.37,-8,1,2.74,1,.11,"brick");C(t,de,-17.5,2.84,-8,7,.28,1.52),Qt(t,"\u68A7\u6850\u91CC  \xB7  \u90BB\u91CC\u98DF\u5802",-17.5,2.72,-7.21,4,.62),ed(-13,-13,Pe),Io(-22.5,-12,"\u5F04\u5802\u65E9\u996D",[["\u8471\u6CB9\u997C",4],["\u6C64\u9762",8]],Ye,5,14),e("US",19,15.3,10.2,10,2,"",-Ne/2,"US"),Li(10.1,16.5,5.4,16,3),Li(26,17,3.6,20),Pm(qe(16,27),9,27,18),t=qe(22,23),C(t,Jt,21,1.58,23.44,6,3.14,5.47),Eo(t,21,3.11,23.44,6,5.6,1.32,Jt,en),Xt(21,23.44,6,5.47);for(let n=0;n<8;n++)L(t,X,17.97,.22+n*.32,23.44,.13,.29,4);yd(t,14,23.3),V(t,ge,9,25*.064,25,.13,3.2),C(t,wt,9,3.07,25,1.5,1,.12),Yt(t,Ye,9,2.71,24.6,.39,.052,!0),Bh(8.1,12.1),Hi(11,10);for(let n=0;n<3;n++)e("JP",-16.5,10.45+n*6.26,5.35,11,n===0?2:3,["\u5C0F\u753A\u4FBF\u5F53","","\u7EB8\u4F1E\u5C4B"][n],Ne/2,n===1?"JP":"");for(let n of[9,24])V(qe(-8,n),ze,-8,3.5,n,.2,7);for(let n of[0,1,2])for(let s=0;s<10;s++){let r=o=>[-8+n*.21,6.42-.61*$(Ne*o/10),9+o*1.5];et(qe(-8,12),ge,r(s),r(s+1),.029)}ed(-9.62,20.5),Cn(-9.62,21.5,"\u81EA\u8CA9\u6A5F",()=>Dd("\u67DA\u5B50",3,0,24)),e("FR",17.7,-15.4,19.6,11.6,5,"Fleurs  \xB7  \u82B1\u820D",0,"blooms"),e("FR",13,-24.35,9.94,6.21,5,"Pain",Ne/2),Qf(qe(22,-7),23,-7.34),ol(qe(10,-7),10,-7.1,4.7);for(let n=0;n<6;n++){let s=-68.5+n*6.28;e("UK",s,-17,6.02,11.6,n===5?3:2,n===0?"The Reed \xB7 \u9EA6\u7A57":"",0,n===0?"pub":""),Li(s-1.93,-9.3,1.96,3.3,2),n%2&&Hi(s-2,-9,3.55)}for(let n=0;n<6;n++)for(let s of[-1,1]){let r=(35+n*6.5)*s;e("NL",r,59.46,5.92,8.6,3+n%3,n===2?"Koffie":"",Ne,n===2?"quay"+s:""),Li(r-1.2,65.7,1.6,1.37,2),n%2&&Hi(r+1,66,3.99)}for(let n of[-55,-22]){e("SG",n,-53,28,12,8,"\u8857\u574A\u5BA2\u5385",0,n===-22?"SG":"floral","deck"),e("SG",n,-68,26,8,6,"",0,"","deck");for(let s of[-11,-6,8])Hi(n+s,-44,5.88,!0)}for(let n=0;n<9;n++)V(qe(-38,-61),wt,-68+7*n,1.4,-61,.24,2.8);C(qe(-38,-61),mt,-40,2.87,-61,58,.3,2.7),Io(-45,-46,"Kopi \xB7 \u98DF\u9601",[["\u5357\u98CE\u5496\u5561",12],["\u6C64\u9762",8]],Ye),e("ES",51,-67,35,9,5,"Patio");for(let n of[-1,1])e("ES",51+n*16.3,-50,22,8,5,"",-n*Ne/2);e("ES",44,-37,9,7.4,5,"Pan y Sal",0,"tapas"),e("ES",58,-37,9,7.4,5,"Flor");for(let n of[-1,1])e("ES",51+n*13.57,-38.5,7.14,6.86,5,"",n*Ne/4);Li(51,-52,16,11,14),Hi(48,-52,6),Hi(55,-55,4),Qf(qe(53,-44),53,-44);for(let n of[-63,-41]){e("DE",n,15,15,11,3,"Sonne",Ne);for(let s=-1;s<=1;s++)Li(n+3*s,28,2.27,6.4,8),L(qe(n,28),de,n+3*s,.21,31.2,2.49,.37,.14);ol(qe(n,22),n,22,4.5,1)}Li(-52,22,5,16),Do(qe(-49,26),-49,26),Cn(-41,31.2,"\u5171\u8015\u56ED \xB7 \u9886\u82B1\u79CD",()=>{vn("\u82B1\u79CD"),we("\u5E26\u56DE\u4E95\u5DF7\u7684\u82B1\u5E8A\u3002")})}var Pi=49,ml=16,Vf=[["caicaibei","\u8E29\u8E29\u80CC","\u5927\u8C61","\u52A8\u7269\u56ED\u897F\u8349\u576A","\u7231\u6247\u5927\u8033\u6735\u3001\u5E2E\u8857\u574A\u8F7B\u8E29\u677E\u80A9\uFF0C\u96E8\u5929\u8EB2\u5728\u6728\u68DA\u4E0B\u7529\u6C34\u73E0\u3002"],["zhupi","\u732A\u76AE","\u5C0F\u732A","\u52A8\u7269\u56ED / \u508D\u665A\u53BB 16 \u53F7","\u548C\u6A58\u732B\u67DA\u76AE\u9F50\u540D\u7684\u81EA\u7531\u5C0F\u732A\uFF0C\u5582\u5B8C\u8C46\u4E73\u9762\u5305\u4F1A\u98A0\u98A0\u5730\u8DDF\u4F60\u6563\u6B65\uFF0C\u96E8\u5929\u9876\u7740\u5C0F\u8377\u53F6\u3002"],["youpi","\u67DA\u76AE","\u6A58\u732B","\u4E95\u5DF7 16 \u53F7\u95E8\u524D","\u6700\u7231\u772F\u773C\u6253\u547C\u565C\uFF0C\u508D\u665A\u5E38\u5E38\u7B49\u732A\u76AE\u8FC7\u6765\u8D34\u8D34\u3002"],["youdun","\u67DA\u58A9\u58A9","\u6C34\u8C5A","\u52A8\u7269\u56ED\u6E29\u6CC9\u6C60","\u5934\u9876\u4E00\u9897\u9C9C\u9EC4\u5C0F\u67DA\u5B50\uFF0C\u4E0D\u7BA1\u6674\u96E8\u90FD\u7A33\u5982\u6CF0\u5C71\u3002"],["taitai","\u82D4\u82D4","\u6885\u82B1\u9E7F","\u52A8\u7269\u56ED\u4E1C\u8349\u5761","\u80CC\u4E0A\u7F00\u7740\u5976\u6CB9\u5C0F\u6591\u70B9\uFF0C\u542C\u89C1\u811A\u6B65\u58F0\u4F1A\u597D\u5947\u6B6A\u5934\u770B\u4F60\u3002"],["ducks","\u8377\u5858\u5C0F\u9E2D","\u6C34\u9E2D","\u52A8\u7269\u56ED\u8377\u82B1\u5858","\u4E00\u9EC4\u4E00\u7EFF\u4E24\u53EA\u5C0F\u9E2D\uFF0C\u603B\u5728\u7761\u83B2\u53F6\u95F4\u6162\u60A0\u60A0\u753B\u5708\u3002"]],mi=null;function f3(i){ai=!0;let e=k(i),t=8296875,n=11124684,s=15251365,r=16774620,o=k(e,0,1.12,0);ee(o,t,0,.08,-.05,1.48,1.32,1.88),ee(o,n,0,-.18,.02,1.16,.88,1.46),C(o,Ye,0,.68,-.04,1.18,.12,1.05,.05,"felt"),C(o,Pe,0,.72,-.04,1.22,.07,.34,.03,"felt"),C(o,ie,0,.71,-.34,1.21,.06,.14,.02,"felt"),C(o,ie,0,.71,.26,1.21,.06,.14,.02,"felt");let a=k(o,.18,.84,-.1);ee(a,Pe,0,.08,0,.22,.19,.27),ee(a,Ye,0,.1,.14,.07,.05,.09);for(let _ of[-1,1])ee(a,ge,_*.06,.12,.09,.03);let l=k(o,0,.36,.92);ee(l,t,0,.06,.04,1.06,.98,.98);for(let _ of[-1,1]){ee(l,ge,_*.29,.15,.44,.085,.1,.06),ee(l,wt,_*.31,.18,.47,.03),ee(l,s,_*.34,.02,.42,.12,.07,.04);let m=k(l,_*.24,-.18,.44);m.rotation.x=.52,m.rotation.z=-_*.18,V(m,r,0,-.14,0,.11,.32,.35)}let c=[-1,1].map(_=>{let m=k(l,_*.46,.08,-.05);return ee(m,t,_*.36,-.02,-.04,.72,.92,.18),ee(m,s,_*.34,-.04,.03,.5,.68,.1),[m,_]}),h=[],u=k(l,0,-.1,.48);for(let _=0;_<4;_++){let m=k(u,0,_?-.24:0,_?.04:0),g=.28-_*.045;ee(m,t,0,-.12,.03,g,.31,g),h.push(m),u=m}let f=k(o,0,.02,-.92);et(f,t,[0,0,0],[0,-.45,-.18],.07),ee(f,ge,0,-.48,-.2,.14,.16,.14);let d=[[-.42,.5,1],[.42,.5,-1],[-.42,-.52,-1],[.42,-.52,1]].map(([_,m,g])=>{let y=k(e,_,.62,m);V(y,t,0,-.26,0,.36,.64,.9);for(let S=-1;S<=1;S++)ee(y,r,S*.09,-.55,.15,.075);return[y,g,m>0]}),x=[];for(let _=0;_<8;_++){let m=ee(e,_%2?10281712:X,0,1.5,1.5,.13);m.visible=!1,x.push(m)}return ai=!1,bi(e,0,0,2.6,3.1,.03),e.happyUntil=0,e.massageUntil=0,e.sprayStart=-99,e.tick=(_,m,g,y,S)=>{let M=_<e.massageUntil,A=_<e.happyUntil||M,E=S&&!A&&!g;o.position.y=E?.84+.025*$(_*1.4):1.12+(M?.07*oe($(_*7)):.025*$(_*2.1)),l.rotation.x=E?.25:A?-.16+.1*$(_*6):.04*$(_*1.6),l.rotation.y=E?0:.18*$(_*.9),a.position.y=.84+(A?.1*oe($(_*8)):.02*$(_*3));for(let[N,P]of c){let R=A?.42*$(_*7.5):E?.04*$(_*1.2):.16*$(_*2.1);N.rotation.y=P*(-.28+R)}for(let N=0;N<h.length;N++){let P=A?-.34-.18*$(_*7+N*.5):y?-.15+.16*$(_*4.5+N*.4):E?.22+.05*$(_*1.4+N):.08+.11*$(_*1.8+N*.6);h[N].rotation.x=P}f.rotation.z=.24*$(_*(A?6:2.5));for(let[N,P,R]of d)if(E)N.rotation.x=R?-.55:.55,N.position.y=.42;else if(M&&R){let F=Ot(0,$(_*7.5+(P>0?0:Ne)));N.rotation.x=-.68*F,N.position.y=.62+.22*F}else g?(N.rotation.x=.34*$(_*4.2+P),N.position.y=.62):(N.rotation.x=0,N.position.y=.62);let v=_-e.sprayStart,T=v>=0&&v<2.2;for(let N=0;N<x.length;N++){let P=x[N];if(!T){P.visible=!1;continue}let R=(v*1.15+N*.12)%1,F=(N-3.5)*.19;P.visible=!0,P.position.set(F*R,1.55+R*.95-R*R*1.15,1.45+R*.95),P.scale.setScalar(.11*Ot(.25,1.1-R*.8))}},e}function d3(i){ai=!0;let e=k(i),t=16102317,n=15238786,s=7753802,r=k(e,0,.34,0);ee(r,t,0,.04,0,.56,.5,.78),Yt(r,ie,0,.06,.28,.23,.055,!1),C(r,ie,0,-.07,.34,.16,.16,.08,.03,"felt");let o=k(r,0,.16,.36);ee(o,t,0,.02,.04,.5,.45,.46),V(o,n,0,-.02,.27,.21,.11,1,"clay",12).rotation.x=Ne/2;for(let h of[-1,1]){ee(o,s,h*.045,-.02,.325,.032,.042,.02),ee(o,ge,h*.13,.09,.23,.042,.05,.03),ee(o,n,h*.17,.01,.21,.065,.04,.02);let u=k(o,h*.16,.22,.02);u.rotation.z=-h*.45,u.rotation.x=.25,C(u,t,0,.06,0,.14,.16,.06,.03)}let a=k(o,0,.25,.02);V(a,6070627,0,.02,0,.44,.04,.75,"canopy",12),et(a,4554059,[0,.02,0],[.05,.12,-.04],.022),a.visible=!1;let l=k(r,0,.08,-.39);Yt(l,n,0,.02,-.04,.075,.026,!1);let c=[[-.16,.2,1],[.16,.2,-1],[-.16,-.2,-1],[.16,-.2,1]].map(([h,u,f])=>{let d=k(e,h,.2,u);return V(d,t,0,-.07,0,.11,.18),V(d,s,0,-.17,0,.1,.06),[d,f]});return ai=!1,bi(e,0,0,.9,1.15,.02),e.happyUntil=0,e.followUntil=0,e.tick=(h,u,f,d)=>{let x=h<e.happyUntil;a.visible=!!f,r.position.y=d?.24+.014*$(h*2):.34+(x?.12*oe($(h*11)):u?.035*oe($(h*12)):.015*$(h*3.2)),o.rotation.x=d?.28:x?-.18+.15*$(h*10):u?.08:.14*$(h*2.2),o.rotation.z=x?.16*$(h*9):.05*$(h*2),l.rotation.z=$(h*(x?15:6))*.55;for(let[_,m]of c)_.rotation.x=d?-.6:u||x?.55*$(h*13+m):0},e}function p3(i){ai=!0;let e=k(i),t=9331783,n=6045484;ee(e,t,0,.25,0,.58,.48,.92);let s=k(e,0,.44,.42);C(s,t,0,0,.08,.34,.32,.48,.12),ee(s,n,0,-.02,.31,.14,.09,.08);for(let o of[-1,1])C(s,ge,o*.16,.06,.09,.02,.03,.11,.01),ee(s,n,o*.14,.18,-.08,.09,.08,.06);let r=k(s,0,.23,.04);return ee(r,Pe,0,.06,0,.19,.17,.19),ee(r,zt,.06,.16,0,.09,.04,.06),ai=!1,e.happyUntil=0,e.tick=o=>{let a=o<e.happyUntil;s.rotation.x=a?-.14+.12*$(o*7):.05*$(o*1.4),r.rotation.y=o*(a?2.5:.4)},e}function m3(i){ai=!0;let e=k(i),t=13208149,n=16773842,s=k(e,0,.8,0);ee(s,t,0,0,0,.48,.46,.96);for(let[l,c]of[[-.14,-.15],[.14,-.08],[-.12,.12],[.15,.16],[0,-.26],[.02,.02]])ee(s,n,l,.21,c,.08,.04,.08);ee(s,n,0,.08,-.49,.13,.14,.12);let r=k(s,0,.22,.38);V(r,t,0,.22,.05,.18,.46);let o=k(r,0,.44,.12);ee(o,t,0,0,.08,.28,.26,.42),ee(o,ge,0,-.02,.29,.06);for(let l of[-1,1]){ee(o,ge,l*.12,.04,.14,.036);let c=k(o,l*.14,.12,-.04);c.rotation.z=-l*.55,ee(c,t,0,.07,0,.09,.18,.06),et(o,ze,[l*.07,.12,-.02],[l*.15,.34,-.06],.028),et(o,ze,[l*.11,.23,-.04],[l*.18,.28,.04],.022)}let a=[[-.15,.3,1],[.15,.3,-1],[-.15,-.3,-1],[.15,-.3,1]].map(([l,c,h])=>{let u=k(e,l,.65,c);return V(u,t,0,-.32,0,.085,.65,.78),[u,h]});return ai=!1,bi(e,0,0,.9,1.3,.02),e.happyUntil=0,e.tick=(l,c)=>{let h=l<e.happyUntil;s.position.y=.8+(h?.12*oe($(l*9)):.02*$(l*2.4)),o.rotation.y=h?.25*$(l*5):.28*$(l*1.1),o.rotation.x=h?-.18:.08*$(l*1.8);for(let[u,f]of a)u.rotation.x=c?.42*$(l*6.5+f):0},e}function am(i,e){ai=!0;let t=k(i);ee(t,e?X:Pe,0,.12,0,.26,.2,.38),ee(t,e?ie:Pe,0,.28,.16,.2,.19,.2),C(t,Ye,0,.26,.28,.11,.05,.13,.02);for(let n of[-1,1])ee(t,ge,n*.075,.31,.22,.026);return ai=!1,t}function fr(i){p.fauna||(p.fauna={});let e=!p.fauna[i];return p.fauna[i]=(p.fauna[i]||0)+1,xn(),e}function sl(i){return mi?i==="caicaibei"?[mi.elephant.position.x,mi.elephant.position.z]:i==="zhupi"?[mi.pig.position.x,mi.pig.position.z]:i==="youpi"?[-147,-19.89]:i==="youdun"?[57.5,13.8]:i==="taitai"?[mi.deer.position.x,mi.deer.position.z]:[62.8,17]:[Pi,ml]}function Or(){let i=p.fauna||{},e=Vf.filter(([n])=>i[n]>0).length,t=Vf.map(([n,s,r,o,a])=>{let l=i[n]||0;return[`${l?"\u2605":"\u2606"} ${s}\uFF08${r}\uFF09\xB7 ${l?"\u4E92\u52A8 "+l+" \u6B21":"\u5C1A\u672A\u7ED3\u8BC6"}`,()=>{let[c,h]=sl(n);Et(`${s} \xB7 ${r}`,`<p><strong>\u5E38\u5728\u4F4D\u7F6E\uFF1A</strong>${o}</p><p>${a}</p><p>${l?`\u5DF2\u7ECF\u4E00\u8D77\u73A9\u8FC7 ${l} \u6B21\u3002`:"\u53BB\u6253\u4E2A\u62DB\u547C\u5C31\u80FD\u70B9\u4EAE\u8FD9\u9875\u624B\u8D26\u3002"}</p>`,[["\u5E26\u8DEF\u53BB\u627E\u5B83",()=>{Kn(),Dr(s,c,h,!0)}],["\u8FD4\u56DE\u751F\u7269\u624B\u8D26",Or]])}]});Et(`\u67DA\u706F\u751F\u7269\u624B\u8D26 \xB7 ${e} / ${Vf.length}`,"\u5728\u52A8\u7269\u53E3\u888B\u516C\u56ED\u548C\u8857\u5DF7\u91CC\u7ED3\u8BC6\u52A8\u7269\u4F19\u4F34\uFF0C\u6295\u5582\u6216\u4E92\u52A8\u5373\u53EF\u70B9\u4EAE\u56FE\u9274\u3002",t)}function g3(){let i=qe(Pi,ml);Li(Pi,ml,36,18.5,0);for(let[h,u]of[[33.5,19.5],[34.2,15.8],[44.2,11.2],[53.6,11.4],[64.5,11.6],[64.6,21.8],[35.5,22.4],[52.6,21.2]])ct(i,zn,on([zt,9614662,7840340]),h,.2,u,1.15,.56,.8,"canopy"),ee(i,on([X,rt,Pe]),h+.16,.45,u+.08,.16),ee(i,on([X,rt,Pe]),h-.18,.44,u-.08,.15);L(i,15259059,Pi,.082,23.6,33,.03,2.6,"paving"),L(i,15259059,Pi,.082,17.5,4.2,.03,13,"paving"),L(i,15259059,42.2,.082,18.2,5.4,.03,3.6,"paving");for(let[h,u,f,d]of[[31.5,25,14.5,0],[52,25,14.5,0],[31.5,7,14.5,0],[52,7,14.5,0],[31.5,25,18,Ne/2],[66.5,25,18,Ne/2]])Pm(i,h,u,f,d);for(let[h,u,f]of[[33.2,8.6,5.4],[64.8,8.6,5.2],[33.2,23.2,4.8],[64.8,23.2,5]])Hi(h,u,f);for(let h of[-1,1])V(i,de,Pi+h*2.5,1.85,24.8,.24,3.7),gn(i,Pi+h*3.4,0,24.6,.56,hn),ri(i,Pi+h*2.1,3.18,24.95,.34);C(i,Ue,Pi,3.62,24.8,5.8,.36,.5,.06,"wood"),Qt(i,"\u67DA\u706F\u52A8\u7269\u56ED \xB7 \u8E29\u8E29\u80CC\u4E0E\u732A\u76AE",Pi,3.62,25.1,4.4,.62,"#245f59","#fff7d9"),Io(43.2,23.1,"\u840C\u5BA0\u96F6\u98DF\u8F66",[["\u80E1\u841D\u535C\u6761",2],["\u751C\u82F9\u679C",3],["\u5C0F\u9C7C\u5E72",2]],Pe,0,24),V(i,de,54.4,.72,23.6,.12,1.44),Qt(i,"\u751F\u7269\u624B\u8D26",54.4,1.24,23.72,1.38,.54,"#8e4d2e","#fff7df"),Cn(54.4,23.8,"\u67E5\u770B\u751F\u7269\u624B\u8D26",Or,2.2);let e=k(i,49,0,9.4);for(let h of[-4.4,0,4.4])for(let u of[-1.2,1.2])V(e,de,h,1.45,u,.15,2.9);C(e,Ue,0,2.96,0,9.8,.24,3.2,.05,"wood"),ri(e,-2.2,2.65,.9,.3),ri(e,2.2,2.65,.9,.3),Do(i,46.8,9.6),Do(i,51.2,9.6),Cn(49,10.6,"\u957F\u5ECA\u6B47\u811A\u770B\u52A8\u7269",()=>{an("sit",5),we("\u5750\u5728\u957F\u5ECA\u4E0B\u770B\u8E29\u8E29\u80CC\u548C\u732A\u76AE\uFF0C\u5FAE\u98CE\u5F88\u8F7B\u3002")},2.1);let t=k(i,35.8,0,12.2);for(let h of[-2.4,2.4])for(let u of[-1.8,1.8])V(t,ze,h,1.7,u,.18,3.4);C(t,Ue,0,3.48,0,5.6,.28,4.3,.06,"wood"),ri(t,0,3.16,1.4,.35),C(i,15255943,42.1,.11,18.2,2.8,.06,1.9,.03,"felt"),C(i,Ye,42.1,.145,18.2,2.4,.025,.25,.01);let n=k(i,47.6,0,13.3);C(n,X,0,.56,0,1.8,1.1,1.5,.06,"wood"),Eo(n,0,1.12,0,2,1.7,.65,X,Ye),C(n,ge,0,.42,.74,.72,.78,.08,.03),Xt(47.6,13.3,1.85,1.55),L(i,15255446,50.6,.086,14.5,2.6,.04,2.1),C(i,12432289,57.5,.18,13.8,4.4,.36,3.5,.14),C(i,6473150,57.5,.26,13.8,3.7,.22,2.8,.06,"water"),Xt(57.5,13.8,4.2,3.3);let s=[0,1,2].map(h=>{let u=ee(Bt,16777215,57.5+(h-1)*.55,.65+h*.2,13.8,1);return u.scale.setScalar(.14),u});C(i,11056270,62.8,.1,17,4.8,.2,4.2,.12),C(i,6009543,62.8,.16,17,4.1,.12,3.5,.05,"water"),Xt(62.8,17,4.5,3.8);for(let[h,u]of[[61.8,16.1],[63.7,17.8],[62.4,18.1]])V(i,5938779,h,.23,u,.56,.03,1,"canopy",10),ee(i,rt,h+.08,.28,u,.16,.12,.16);let r=f3(Bt);Ht(r,38.6,.09,16.8),r.rotation.y=.7;let o=d3(Bt);Ht(o,49.4,.09,17.2);let a=p3(Bt);Ht(a,57.5,.12,13.8),a.rotation.y=-.5;let l=m3(Bt);Ht(l,56.6,.09,20.6);let c=[am(Bt,!1),am(Bt,!0)];Cn(57.5,15.8,"\u6478\u6478\u6C34\u8C5A \xB7 \u67DA\u58A9\u58A9",()=>{a.happyUntil=at+3.2,an("wave",1.8),Bn("card");let h=fr("youdun");we(h?"\u7ED3\u8BC6\u6C34\u8C5A\u300C\u67DA\u58A9\u58A9\u300D\uFF01\u5B83\u5934\u9876\u7684\u67DA\u5B50\u7A33\u7A33\u5F53\u5F53\u3002":"\u67DA\u58A9\u58A9\u772F\u773C\u70B9\u4E86\u70B9\u5934\uFF0C\u5934\u9876\u7684\u67DA\u5B50\u7EB9\u4E1D\u4E0D\u52A8\u3002")},2.4),Cn(62.8,19.2,"\u5582\u8377\u5858\u5C0F\u9E2D",()=>{an("wave",1.8),Bn("bell");let h=fr("ducks");we(h?"\u7ED3\u8BC6\u4E86\u8377\u5858\u5C0F\u9E2D\uFF01\u4E24\u53EA\u9E2D\u5B50\u6B22\u5FEB\u5730\u6E38\u8FC7\u6765\u753B\u4E86\u4E2A\u5708\u3002":"\u560E\u560E\u4E24\u58F0\uFF0C\u5C0F\u9E2D\u5728\u7761\u83B2\u8FB9\u6E85\u8D77\u4E00\u4E32\u6C34\u82B1\u3002")},2.5),mi={elephant:r,pig:o,capy:a,deer:l,ducks:c,steam:s}}function x3(){let i=mi.elephant,t=["\u751C\u82F9\u679C","\u80E1\u841D\u535C\u6761","\u67DA\u5B50","\u8C46\u4E73\u9762\u5305"].filter(n=>(p.item[n]||0)>0)[0];Et("\u5927\u8C61 \xB7 \u8E29\u8E29\u80CC","\u7070\u84DD\u8272\u7684\u5927\u8C61\u8E29\u8E29\u80CC\u6B63\u6162\u60A0\u60A0\u6247\u7740\u8033\u6735\u3002\u65C1\u8FB9\u94FA\u7740\u4E00\u5757\u6696\u6696\u7684\u8349\u7F16\u6309\u6469\u57AB\u3002",[["\u8BF7\u8E29\u8E29\u80CC\u677E\u677E\u80A9\uFF0815 \u5206\u949F\uFF09",()=>{i.massageUntil=at+4.5,i.sprayStart=at,an("sit",3.2),as(.25),Bn("card");let n=fr("caicaibei");p.item.\u8E29\u8E29\u80CC\u7EAA\u5FF5\u7AE0||vn("\u8E29\u8E29\u80CC\u7EAA\u5FF5\u7AE0"),we(n?"\u8E29\u8E29\u80CC\u8F7B\u624B\u8F7B\u811A\u5730\u5E2E\u4F60\u677E\u4E86\u677E\u80A9\uFF0C\u8FD8\u9001\u4E86\u4F60\u4E00\u679A\u300C\u8E29\u8E29\u80CC\u7EAA\u5FF5\u7AE0\u300D\uFF01":"\u8E29\u8E29\u80CC\u8F7B\u624B\u8F7B\u811A\u5730\u5E2E\u4F60\u677E\u4E86\u677E\u80A9\uFF0C\u6D51\u8EAB\u8F7B\u677E\u591A\u4E86\uFF01"),Kn()}],[t?`\u5582\u5B83\u5403 ${t}\uFF08\u4F59 ${p.item[t]}\uFF09`:"\u6478\u6478\u957F\u9F3B\u5B50\uFF08\u53EF\u5148\u5728\u95E8\u53E3\u96F6\u98DF\u8F66\u4E70\u80E1\u841D\u535C\uFF09",()=>{t&&p.item[t]--,i.happyUntil=at+4,i.sprayStart=at,an("wave",2),Bn("bell"),fr("caicaibei"),we(t?`\u8E29\u8E29\u80CC\u5377\u8D77\u957F\u9F3B\u5B50\u63A5\u8FC7${t}\uFF0C\u5F00\u5FC3\u5730\u55B7\u51FA\u4E00\u4E32\u5C0F\u6C34\u82B1\uFF01`:"\u8E29\u8E29\u80CC\u7528\u957F\u9F3B\u5B50\u8F7B\u8F7B\u78B0\u4E86\u78B0\u4F60\u7684\u624B\u5FC3\u3002"),Kn()}],["\u67E5\u770B\u751F\u7269\u624B\u8D26",Or]])}function _3(){let i=mi.pig,t=["\u8C46\u4E73\u9762\u5305","\u751C\u82F9\u679C","\u80E1\u841D\u535C\u6761","\u67DA\u5B50"].filter(s=>(p.item[s]||0)>0)[0],n=p.time>=16.5&&p.time<20.5&&i.position.x<-100;Et("\u5C0F\u732A \xB7 \u732A\u76AE",n?"\u508D\u665A\u732A\u76AE\u53C8\u6E9C\u8FBE\u5230 16 \u53F7\u95E8\u524D\uFF0C\u6B63\u548C\u6A58\u732B\u300C\u67DA\u76AE\u300D\u9762\u5BF9\u9762\u8D34\u8D34\uFF01":"\u7C89\u6251\u6251\u7684\u5C0F\u732A\u732A\u76AE\u7CFB\u7740\u9752\u7EFF\u9886\u5DFE\uFF0C\u6447\u7740\u87BA\u65CB\u5C0F\u5C3E\u5DF4\u4EF0\u5934\u770B\u4F60\u3002",[["\u6478\u6478\u732A\u76AE\u5E76\u558A\u5B83\u4E00\u8D77\u6563\u6B65",()=>{i.happyUntil=at+3.2,i.followUntil=at+45,an("wave",1.8),Bn("cat");let s=fr("zhupi");we(s?"\u7ED3\u8BC6\u81EA\u7531\u5C0F\u732A\u300C\u732A\u76AE\u300D\uFF01\u5B83\u54FC\u5527\u7740\u8DDF\u5728\u4F60\u8EAB\u540E\u6563\u6B65\u4E86\u3002":"\u732A\u76AE\u54FC\u5527\u4E24\u58F0\u539F\u5730\u8F6C\u5708\uFF0C\u98A0\u98A0\u5730\u8DDF\u5728\u4F60\u8EAB\u540E\uFF01"),Kn()}],[t?`\u5582\u5B83\u4E00\u5757 ${t}\uFF08\u4F59 ${p.item[t]}\uFF09`:"\u7ED9\u5B83\u6320\u6320\u5C0F\u809A\u76AE",()=>{t&&p.item[t]--,i.happyUntil=at+4,i.followUntil=at+75,an("wave",2),Bn("card"),fr("zhupi"),we(t?`\u732A\u76AE\u5927\u53E3\u5403\u6389${t}\uFF0C\u5F00\u5FC3\u5F97\u4E00\u8DEF\u5C0F\u8DD1\u8DDF\u7740\u4F60\uFF01`:"\u732A\u76AE\u8212\u670D\u5730\u54FC\u54FC\u4E24\u58F0\uFF0C\u5C0F\u5377\u5C3E\u7529\u6210\u4E86\u98CE\u8F66\u3002"),Kn()}],["\u67E5\u770B\u751F\u7269\u624B\u8D26",Or]])}function y3(){let i=mi.deer;i.happyUntil=at+3.2,an("wave",1.8),Bn("card");let e=fr("taitai");we(e?"\u7ED3\u8BC6\u6885\u82B1\u9E7F\u300C\u82D4\u82D4\u300D\uFF01\u5B83\u597D\u5947\u5730\u51D1\u8FD1\u55C5\u4E86\u55C5\u4F60\u7684\u624B\u3002":"\u82D4\u82D4\u8F7B\u5FEB\u5730\u8DF3\u4E86\u4E00\u6B65\uFF0C\u7728\u7740\u5927\u773C\u775B\u770B\u4F60\u3002")}function v3(){if(!mi||p.inRoom||p.layer||Ze)return[];let i=[],{elephant:e,pig:t,deer:n}=mi;return En(e.position)<3.4&&i.push({x:e.position.x,z:e.position.z,name:"\u8DDF\u5927\u8C61\u8E29\u8E29\u80CC\u73A9",fn:x3}),En(t.position)<2.3&&i.push({x:t.position.x,z:t.position.z,name:"\u6478\u6478\u5C0F\u732A\u732A\u76AE",fn:_3}),En(n.position)<2.4&&i.push({x:n.position.x,z:n.position.z,name:"\u5582\u6885\u82B1\u9E7F\u82D4\u82D4",fn:y3}),i}function bo(i,e,t,n,s){let r=e-i.position.x,o=t-i.position.z,a=pt(r,o);if(a>18)return i.position.x=e,i.position.z=t,!1;if(a<.12)return!1;let l=Mt(a,n*s);i.position.x+=r/a*l,i.position.z+=o/a*l;let h=Rn(r,o)-i.rotation.y;return i.rotation.y+=Rn($(h),He(h))*Mt(1,s*8),!0}function M3(i){if(!mi)return;let e=at,t=p.weather===1,n=p.time>=21||p.time<6,{elephant:s,pig:r,capy:o,deer:a,ducks:l,steam:c}=mi,h=38.4+$(e*.24)*1.9,u=16.8+He(e*.19)*1.4;e<s.massageUntil?(h=39.2,u=18):t?(h=35.8,u=12.6):n&&e>=s.happyUntil&&(h=36.2,u=13);let f=bo(s,h,u,1.35,i);if(e<s.massageUntil){let g=Rn(42.1-s.position.x,18.2-s.position.z);s.rotation.y+=Rn($(g-s.rotation.y),He(g-s.rotation.y))*Mt(1,i*6)}s.tick(e,i,f,t,n);let d=!1,x=!1;if(e<r.followUntil&&!p.inRoom&&!p.layer&&!Ze){let g=p.x-r.position.x,y=p.z-r.position.z,S=pt(g,y);if(S>28)r.followUntil=0;else if(S>1.75)d=bo(r,p.x-g/S*1.4,p.z-y/S*1.4,S>4?3.8:2.35,i);else{let M=Rn(g,y);r.rotation.y+=Rn($(M-r.rotation.y),He(M-r.rotation.y))*Mt(1,i*6)}}else if(p.time>=16.5&&p.time<20.5)d=bo(r,-145.9+$(e*.6)*.35,-19.25+He(e*.5)*.25,1.8,i),d||(r.rotation.y=-1.2);else if(n)d=bo(r,49.4,14.3,1.5,i),x=!d;else{let g=49.4+$(e*.48)*3.1,y=17.6+He(e*.37)*2.2;d=bo(r,g,y,1.6,i)}r.tick(e,d,t,x),o.tick(e);for(let g=0;g<c.length;g++){let y=(e*.42+g*.33)%1;c[g].position.y=.52+y*.85,c[g].scale.setScalar(.12+.09*$(y*Ne))}let m=bo(a,57+$(e*.28)*2.6,20.6+He(e*.22)*1.3,1.15,i);a.tick(e,m);for(let g=0;g<l.length;g++){let y=e*(.45+g*.14)+g*Ne,S=1.25-g*.32,M=.95-g*.2,A=62.8+He(y)*S,E=17+$(y)*M;Ht(l[g],A,.21+.015*$(e*4+g),E),l[g].rotation.y=Rn(-$(y)*S,He(y)*M)}}var Zi=[[-158,30.9,"\u8FC7\u78C5\u53F0","\u4EA4\u73ED\u524D\u8981\u4E00\u8D77\u5FF5\u51FA\u7BB1\u53F7\uFF0C\u96E8\u91CC\u5199\u7684\u7C89\u7B14\u5B57\u53C8\u6DE1\u4E86\u3002","scales",5,12],[-149,-46.7,"\u8865\u4F1E\u53F0","\u82B1\u5E8A\u7684\u6C34\u6F0F\u8FDB\u4E86\u4F1E\u6876\uFF0C\u5148\u628A\u6652\u67B6\u632A\u4E00\u6B65\u5427\u3002","mend",8,18],[-117,-125,"\u6652\u7248\u67B6","\u5E03\u6837\u8981\u80CC\u7740\u98CE\u6652\uFF0C\u8001\u7EC7\u673A\u90A3\u95F4\u5382\u623F\u6B63\u597D\u6321\u98CE\u3002","art",12,19],[-43,-111,"\u653E\u5B66\u89D2","\u7559\u4E0B\u534A\u8FB9\u957F\u51F3\u7ED9\u6765\u63A5\u5B69\u5B50\u7684\u5BB6\u957F\u3002","chalk",15,18],[35,-115,"\u6362\u4E66\u4EAD","\u4E66\u91CC\u5939\u7684\u65E7\u8F66\u7968\uFF0C\u80FD\u6362\u6765\u4E00\u4E2A\u6545\u4E8B\u3002","book",10,19],[138,-128,"\u5348\u95F4\u5531\u7247\u644A","\u4E0B\u697C\u53EA\u591F\u542C\u4E00\u9996\u6B4C\uFF0C\u56DE\u6765\u8FD8\u5F97\u53BB\u5F00\u4F1A\u3002","music",12,14],[133,-41,"\u9999\u6599\u94FA","\u4E0A\u9762\u7684\u623F\u79DF\u53C8\u6DA8\u4E86\uFF0C\u5148\u8DDF\u9694\u58C1\u5408\u79DF\u95E8\u524D\u8FD9\u534A\u5F20\u684C\u5B50\u3002","spice",16,23],[143,36,"\u591C\u73ED\u70ED\u8336","\u95E8\u7981\u8FC7\u4E86\u5341\u70B9\u624D\u653E\u6E05\u6D01\u63A8\u8F66\u8FDB\u6765\u3002","tea",19,24],[-130,109,"\u4FEE\u978B\u51F3","\u7801\u5934\u7684\u4EBA\u628A\u4E24\u53CC\u978B\u4EA4\u66FF\u7A7F\uFF0C\u4E00\u53CC\u603B\u5728\u4FEE\u3002","mend",6,13],[5,108,"\u542C\u96E8\u53F0","\u82B1\u56ED\u5F88\u5B89\u9759\uFF0C\u6765\u8C03\u7434\u7684\u5E08\u5085\u5F97\u5750\u4E24\u8D9F\u8F66\u3002","music",14,18],[127,105,"\u516C\u7528\u667E\u67B6","\u8C01\u90FD\u4E0D\u7528\u591A\u4ED8\u4E00\u4EFD\u70D8\u5E72\u94B1\uFF0C\u96E8\u5929\u5C31\u9EBB\u70E6\u4E9B\u3002","dry",8,16],[-149,147,"\u6652\u7F51\u573A","\u4E00\u6761\u6761\u637B\u7D27\uFF0C\u4E0B\u4E00\u573A\u98CE\u6765\u4E4B\u524D\u5F97\u8865\u5B8C\u3002","nets",6,15],[24,148,"\u6E05\u6668\u83DC\u644A","\u5148\u628A\u5E26\u9732\u6C34\u7684\u83DC\u7559\u7ED9\u65E9\u73ED\u4E0B\u5DE5\u7684\u4EBA\u3002","spice",5,11],[147,148,"\u4E49\u8BCA\u5019\u8BCA\u89D2","\u5750\u4E00\u4F1A\u513F\uFF0C\u53BB\u8BCA\u6240\u524D\u5148\u91CF\u91CF\u8EAB\u9AD8\u3002","chalk",9,16],[-25,-8.8,"\u5F04\u53E3\u62A5\u680F","\u65E9\u996D\u644A\u7684\u84B8\u6C7D\u906E\u4F4F\u4E86\u8F6C\u89D2\u955C\uFF0C\u64E6\u4E00\u64E6\u518D\u9A91\u8F66\u3002","mirror",5,10],[10,18.6,"\u8F66\u5E93\u4EA4\u6362\u65E5","\u628A\u591A\u4F59\u7684\u8349\u76AE\u6362\u6210\u5C0F\u77F3\u5B50\uFF0C\u518D\u628A\u65E7\u70E4\u7089\u7ED9\u90BB\u5C45\u3002","grill",14,19],[-9,14,"\u5DF7\u53E3\u501F\u4F1E","\u56DE\u6536\u7684\u74F6\u5B50\u6D17\u51C0\uFF0C\u96E8\u5929\u62FF\u6765\u63D2\u4E00\u679D\u8584\u8377\u3002","pots",7,12],[14,-6.2,"\u8857\u89D2\u996E\u6C34","\u63A5\u5B69\u5B50\u524D\u5148\u704C\u6EE1\u6C34\u74F6\u3002\u957F\u6905\u4E0B\u7761\u7740\u4E00\u53EA\u732B\u3002","water",15,19],[-53,-7.7,"\u8857\u8FB9\u82B1\u56ED","\u95E8\u53E3\u7684\u4E24\u6237\u4EBA\u5BB6\u8F6E\u6D41\u7ED9\u8FD9\u6392\u82B1\u6D47\u6C34\u3002","garden",9,15],[-30,64.9,"\u7801\u5934\u7EF3\u7ED3","\u5CB8\u5899\u68C0\u4FEE\u6682\u505C\u9760\u8239\uFF0C\u9A91\u8F66\u7684\u4EBA\u6539\u4ECE\u8857\u540E\u7ECF\u8FC7\u3002","nets",7,17],[-34,-49,"\u96E8\u68DA\u68CB\u5C40","\u9635\u96E8\u518D\u5927\uFF0C\u697C\u4E0B\u7684\u68CB\u4E5F\u4E0D\u4F1A\u505C\u3002","chess",13,20],[54,-45,"\u6A59\u6811\u5C0F\u5E7F\u573A","\u4E2D\u5348\u628A\u6905\u5B50\u653E\u56DE\u6811\u5F71\u91CC\uFF0C\u665A\u4E0A\u518D\u6446\u51FA\u6765\u5403\u996D\u3002","orange",17,22],[-56,23,"\u5171\u7528\u5DE5\u5177\u7BB1","\u5B69\u5B50\u628A\u65E7\u96E8\u9774\u5F53\u80B2\u82D7\u676F\uFF0C\u7B49\u660E\u5929\u6765\u8BA4\u9886\u3002","grow",7,12]],Wm=[en,ie,hn,Jt,jt,en,Ye,ie,mt,X,Ue,en,jt,Jt,Ye,ie,mt,jt,hn,en,Pe,rt,zt];function Ed(i){let e=Zi[i];return p.time>=e[5]&&p.time<e[6]}function S3(i){let[e,t,n,s,r,o,a]=Zi[i],l=Ed(i),c=p.visitedStalls[i]===p.day;Et(n,(l?s:"\u6728\u724C\u7FFB\u5230\u4E86\u80CC\u9762\u3002")+"<p>"+o+" \u2013 "+a+" \u65F6\u3000"+(p.rain?"\u96E8\u4E2D\u7684\u8857\u574A":"\u4ECA\u5929\u7684\u8857\u574A")+"</p>",[[l?c?"\u518D\u804A\u51E0\u53E5":"\u4E00\u8D77\u642D\u628A\u624B":"\u5728\u624B\u8D26\u4E0A\u8BB0\u4E0B\u65F6\u95F4",()=>{l&&!c?(p.visitedStalls[i]=p.day,vn("\u8857\u574A\u5370\u8BB0"),an("work",3),as(.25),we("\u7559\u4E0B\u4E00\u4E2A\u8857\u574A\u5370\u8BB0 \xB7 "+s,6)):we(l?s:"\u4E0B\u6B21 "+o+" \u70B9\u8DEF\u8FC7\u8FD9\u91CC\u3002",5)}],...i===2||i===4||i===1?[["\u8857\u574A\u7684\u6765\u4FE1",()=>u1(i===2?1:i===4?0:2)]]:[]])}function b3(i){let[e,t,n,s,r]=Zi[i],o=Wm[i],a=k(qe(e,t),e,.065,t-1.44);Cn(e,t,n,()=>S3(i),1.52),Xt(e,t-1.44,2.31,.85),bi(a,0,0,4.08,2.35,.016);let l=["garden","grow","orange","water","chess","grill"].includes(r);if(L(a,l?13080423:11770243,0,-.013,0,3.84,.042,1.84,"paving"),!l&&!["dry","nets","art","mirror","chalk"].includes(r)){for(let c of[-1,1])V(a,de,c*1.31,1.31,-.24,.088,2.62);Vo(a,0,2.76,-.53,3.14,o),C(a,o,0,.44,0,2.45,.85,.87,.064,"wood"),C(a,X,0,.9,0,2.61,.115,1,.054)}if(r==="art"||r==="dry"||r==="nets"){for(let c of[-1,1])V(a,Ue,c*1.54,1.2,0,.127,2.45);if(r==="nets"){for(let c=-7;c<=7;c++)for(let h of[-1,1])et(a,tt,[c*.17,2.3,0],[c*.17+h*.45,.6,0],.02);et(a,ze,[-1.55,2.31,0],[1.55,2.31,0],.067);for(let c=0;c<4;c++)Yt(a,Ue,.86,.12+c*.09,.34,.4,.054,!0)}else Co(a,0,2.2,0,i);vi(a,-.82,.07,.22,mt,1)}else if(r==="mirror"||r==="chalk"){for(let c of[-1,1])V(a,de,c*1.1,1,0,.096,2);C(a,ze,0,1.44,0,2.51,1.38,.18),L(a,ie,0,1.44,.11,2.39,1.27,.064);for(let c=0;c<6;c++)L(a,[wt,Pe,rt][c%3],c*.35-.86,1.46+sn(.19),.16,.31,.52,.031).rotation.z=sn(.19);r==="mirror"&&(V(a,Ye,.97,1.36,0,.126,2.76),ee(a,mt,.97,2.55,0,.82,.82,.22),Yt(a,Ye,.97,2.55,.09,.41,.056))}else if(r==="garden"||r==="grow"||r==="pots"){for(let c=-2;c<=2;c++)gn(a,.58*c,l?.1:.97,0,.46+On()*.35,c%2?Ue:o);if(r==="grow"){for(let c of[-1,1])et(a,Ue,[c,0,0],[c,2.1,0],.072);for(let c=0;c<4;c++)L(a,de,0,.99+c*.26,0,2.48,.12,.09);for(let c=-2;c<=2;c++)L(a,ie,c*.38,1.42,.11,.067,.94,.08),L(a,X,c*.38,1,.14,.3,.24,.07)}}else if(r==="water"){V(a,jt,0,.72,0,.48,1.44),V(a,ie,0,.78,.39,.59,.35,1.4),V(a,mt,0,.951,.39,.75,.02),et(a,X,[0,1.31,0],[0,1.31,.38],.09);for(let c of[-1,1])gn(a,c*1.33,0,0,.79)}else if(r==="chess"||r==="orange"){if(V(a,de,0,.35,0,.37,.72),L(a,tt,0,.76,0,1.34,.09,1.12),r==="chess")for(let c=0;c<8;c++)for(let h=0;h<8;h++)(c+h)%2&&L(a,ze,c*.13-.45,.81,h*.13-.45,.13,.02,.13),(h===0||h===7)&&V(a,h?Ye:wt,c*.13-.45,.87,h*.13-.45,.09,.12);else{vi(a,0,.83,0,Pe),V(a,de,1.53,1.4,0,.21,2.8),ct(a,zn,jt,1.53,2.93,0,3.25,2.4,3.15,"canopy");for(let c=0;c<17;c++)ee(a,Pe,1.53+1.44*$(c*2.4),2.56+sn(.52),1.44*He(c*2.4),.27)}for(let c of[-1,1])V(a,o,c,.26,0,.64,.52)}else if(r==="grill"){for(let c of[-1,1])et(a,ge,[c*.36,0,0],[0,.95,0],.074);ee(a,Ye,0,.97,0,1.32,.98,1.24),V(a,ge,0,.99,0,1.34,.085),C(a,ze,0,1.47,0,.34,.11,.12);for(let c=0;c<8;c++)ct(a,Yi,12624766,sn(1.74),.05,.62+sn(.21),.47,.23,.38);gn(a,-1.21,0,0,.67)}else if(r==="music"){C(a,de,0,1.21,0,1.14,.46,.73);for(let c of[-1,1])Yt(a,ge,c*.29,1.2,.37,.16,.052);vi(a,-.91,.98,0,o,1)}else if(r==="mend"){Yt(a,ge,-.54,1.39,0,.45,.066);for(let c=0;c<10;c++)et(a,X,[-.54,1.39,0],[-.54+.44*He(c*.65),1.39+.44*$(c*.65),0],.017);vi(a,.65,.97,0,o,1)}else{for(let c of[-1,1])vi(a,c*.61,.98,0,c<0?Pe:Ye,r!=="spice");if(r==="tea")for(let c=-1;c<=1;c++)V(a,X,c*.31,1.49,.18,.2,.32)}}function w3(){Zi.forEach((i,e)=>b3(e));for(let[i,e,t,n,s]of[[-185,-39,-95,-40,2.7],[-181,-120,-106,-120,1.9],[97,-45,179,-40,3.1],[11,-115,72,-112,2.8],[-70,133,71,133,2.1],[97,-132,187,-128,4.7],[-14,-14,-7,-20,1.7],[-72,49,-24,49,1.35],[32,-27,70,-27,1.26],[-70,25,-38,25,1.4]]){let r=Math.ceil(pt(i-t,e-n)/2);for(let o=0;o<r;o++){let a=o/r,l=gi(i,t,a),c=gi(e,n,a)+s*$(a*6.28),h=qe(l,c);if(ct(h,Yi,13021849,l,.03,c,5,.065,3.36,"paving"),o%3===0){for(let u of[-1,1])if(!(o%6===0&&u<0))for(let f=0;f<6;f++)ct(h,Yi,f%2?11056471:zt,l+sn(1.18),.16,c+u*2+sn(.48),.97,.57,.76,"canopy")}}}for(let[i,e,t]of[[-139,-21,4.42],[-163,-21,4.7],[112,-40,13],[155,-39,12]]){let n=qe(i,e);for(let s of[-1,1])V(n,de,i,1.95,e+s*t/2,.094,3.9);for(let s=0;s<10;s++){let r=o=>[i,3.87-.68*$(Ne*o/10),e+t*(o/10-.5)];if(et(n,ge,r(s),r(s+1),.043),s%2){let[o,a,l]=r(s);ee(n,s%3?rt:Pe,o,a-.23,l,.32,.49,.32)}}}for(let i=0;i<17;i++){let e=-10.39+On()*.51,t=8+On()*16;oe(t-16.7)>1.2&&gn(qe(e,t),e,.04,t,.29+On()*.26,i%2?de:mt)}for(let i of[-1,1])for(let e=0;e<5;e++){let t=-64+i*1.33,n=25+e*1.27,s=qe(t,n);L(s,de,t,.255,n,.128,.42,1.3,"wood"),i===1&&L(s,ze,t-1.33,.17,n,2.61,.18,1.21),V(s,Ue,t,.94,n,.065,1.82),et(s,jt,[t,.4,n],[t+.18*i,1.72,n+.09],.04);for(let r=0;r<6;r++){let o=r*.2;ct(s,qi,r%2?zt:jt,t+sn(.16),.56+o,n,.43,.17,.42,"canopy"),ee(s,r%2?Ye:Pe,t+.15,.57+o,n+.14,.162)}}for(let i=0;i<10;i++){let e=-76+i*1.52,t=64.85,n=qe(e,t);i%2===0&&Fr(k(n,e,.09,t,.62)),V(n,ie,e,.64,66.29,.134,1.24),i<9&&et(n,de,[e,1.11,66.29],[e+1.53,1.11,66.29],.13)}for(let i=0;i<28;i++)L(qe(-8,17),ge,-8.56,.071,7+i*.69,.26,.035,.46)}var Xm=[],T3=[],qm=[],Ym=[];function To(i,e,t,n){let s=k(Bt,i,Ho(i,e)+.073,e);n(s),rn(s),Xm.push({x:i,z:e,test:t,o:s})}function Nr(i,e,t,n,s){let r=k(i,e,t,n);L(r,ze,0,.072,0,.86,.14,.57,"wood");for(let o of[-1,1])for(let a of[.12,.26])L(r,Ue,0,a,.28*o,.87,.108,.038,"wood"),L(r,de,.425*o,a,0,.053,.115,.55,"wood");for(let o=0;o<8;o++)if(s===0){let a=k(r,(o-3.5)*.095,.32,0,.06);L(a,[ie,Ye,en,X][o%4],0,0,0,.087,.36+.08*$(o),.34),L(a,tt,0,.085,.176,.057,.038,.01)}else ct(r,Yi,[Pe,12271913,zt][s%3],(o%4-1.5)*.195,.291,.21*(Math.floor(o/4)-.5),.233,.262,.23)}function lm(i,e,t,n,s){let r=k(i,e,t,n);V(r,ge,0,.296,0,.037,.5),V(r,s,0,-.16,0,.412,.492,1,"felt",12);for(let o of[-1,1])V(r,ze,0,-.16+o*.261,0,.32,.069);ri(r,0,-.18,.116,.267),et(r,Pe,[0,-.39,0],[0,-.69,0],.047)}function A3(){let i=Xs;Xs=82123;for(let[t,n]of[[-113,-127.6],[-153,-39.9],[17,105],[110,-37],[141,32],[-39,-141],[67,18],[-124,142]]){let s=qe(t,n);Do(s,t,n),T3.push([t,n]),Cn(t,n+.93,"\u5750\u4E0B\u770B\u8857\u666F",()=>{Vs={x:p.x,z:p.z,outdoor:!0},In=!1,_i=!0,p.x=t-.29,p.z=n+.12,p.facing=0,we("E \u8D77\u8EAB \xB7 Y \u770B\u8857\u574A\u8FD1\u51B5")},1.31),L(s,X,t+.67,.604,n,.51,.027,.36).rotation.y=.16;for(let r=0;r<4;r++)L(s,ge,t+.69,.62,n+.054*r-.096,.34,.01,.015)}To(-111,-129.92,(t,n)=>t>=9&&t<21&&n!==1,t=>{for(let n=-1;n<=1;n++)Nr(t,n,.08,.08,0);Qt(t,"\u4E00\u672C\u6362\u4E00\u672C",0,.74,.06,1.44,.4,"#913d31"),et(t,de,[0,.05,0],[0,.94,0],.07)});for(let t=0;t<4;t++)To(113,-33.8,(n,s)=>s!==1&&n>7&&n<22&&(p.season||0)===t,n=>{let s=[ie,rt,hn,en][t];L(n,Ue,0,.46,0,1.97,.88,.87,"wood");for(let r=-1;r<=1;r++)t===1?gn(n,r*.59,.91,0,.54):t===3?(V(n,X,r*.54,1.03,0,.34,.27),V(n,s,r*.54,1.17,0,.36,.06)):ct(n,zn,t?e1:zt,r*.54,1.08,0,.57,.41,.54);Qt(n,["\u51B0\u897F\u74DC","\u6625\u82D7","\u5357\u74DC","\u70ED\u8C46\u6D46"][t],0,.59,.454,1.27,.455)});for(let[t,n]of[[123,37],[23,37]]){let s=qe(t,n);for(let r of[-1,1])L(s,ge,t+r*1.88,1.38,n-1.21,.112,2.8,.117,"steel");C(s,ie,t,2.86,n-.78,4.45,.23,1.56,.098),L(s,tt,t,2.71,n-.08,4.43,.075,.068),L(s,en,t,1.32,n-1.19,3.79,.11,.1),Qt(s,"B2   \u6CB3\u6E7E\u73AF\u884C",t,2.03,n-1.17,2.33,.55)}let e=k(qe(-15,-151),-15,0,-151);for(let t of[-1,1])L(e,ie,.65*t,3.5,0,.19,7,.3);C(e,X,0,6.64,0,2.12,2.52,.74,.19);for(let t=0;t<12;t++)L(e,hn,.68*$(t*Ne/6),6.6+.68*He(t*Ne/6),.397,.066,.137,.056).rotation.z=-t*Ne/6;et(e,ge,[0,6.6,.42],[-.31,6.93,.42],.089),et(e,ge,[0,6.6,.42],[.54,6.69,.42],.072),V(e,ie,0,8.21,0,3.32,.91,.16,"steel",4).rotation.y=.786;for(let t=-1;t<2;t++)lm(e,t*.47,5.36,.15,t?Ye:Pe);for(let t=102;t<165;t+=9){let n=qe(t,-33);for(let s=0;s<7;s++){et(n,ge,[t+(s-3)*1.15,4.05+(s-3)**2*.058,-32.84],[t+(s-2)*1.15,4.05+(s-2)**2*.058,-32.84],.044);let r=s-3;lm(n,t+r*1.15,3.54+r*r*.058,-32.84,[hn,Pe,ie][s%3])}To(t,-31.93,(s,r)=>s>16&&s<23.5&&r!==1,s=>{for(let r=-1;r<=1;r++)Nr(s,r,.08,0,1+(t+r)%3);for(let r of[-1,1])V(s,ge,r*1.28,1.25,-.27,.071,2.5),ri(s,r*1.28,2.14,-.1,.33);Vo(s,0,2.61,-.42,3.06,t%2?ie:Ye)})}for(let[t,[n,s,,,r,o,a]]of Zi.entries())To(n,s-1.14,(l,c)=>l>=o&&l<a&&c!==1,l=>{let c=k(l,t%2?-1.28:1.28,0,0,.17);[4,1,5,14,18].includes(t)?Nr(c,0,.02,0,0):[3,10,17,20,13,21,8].includes(t)?(V(c,de,0,.34,0,.23,.66),V(c,X,0,.664,0,.77,.085),V(c,ie,0,.812,0,.216,.22,1.12,"glaze"),Yt(c,ie,.12,.81,0,.074,.021)):[12,6,16,22,15].includes(t)?Nr(c,0,0,0,t%3+1):(L(c,Wm[t],0,.26,0,.61,.49,.48),L(c,wt,0,.26,.25,.19,.48,.015))}),To(n,s-1,(l,c)=>c===1||c===2,l=>{let c=t%2?-1.34:1.34;V(l,ze,c,1.04,0,.048,2.08),V(l,t%2?ie:rt,c,2.09,0,1.77,.39,.074,"felt",12)});for(let t=0;t<7;t++){let n=k(Bt),s=[4815472,15839058,9351867,9518634,X][t%5];C(n,s,0,.61,0,3.32,.88,1.62,.32),C(n,ge,-.18,1.14,0,2.27,.88,1.52,.27,"glass"),C(n,s,-.18,1.62,0,2.27,.18,1.52,.078),t%3===0&&(C(n,X,-.65,1.46,0,2.09,1.74,1.67,.15),L(n,ie,-.62,1.25,.84,2.09,.21,.03));for(let r of[-1,1]){L(n,s,.03,1.29,.742*r,.12,.58,.096),C(n,wt,1.62,.76,.48*r,.122,.181,.32,.06),C(n,Ye,-1.62,.76,.48*r,.122,.181,.32,.06);for(let o of[-1,1]){let a=k(n,o*1.12,.36,r*.77);a.rotation.x=1.571,V(a,ge,0,0,0,.668,.23),V(a,X,0,r*.127,0,.369,.052)}}rn(n),bi(n,0,0,4.11,2.33,.052),qm.push(n)}for(let t=0;t<13;t++){let n=k(Bt);for(let s of[-1,1])ct(n,qi,s===1?Pe:X,s*.072,0,0,.189,.084,.156).rotation.z=s*.41;Ym.push(n)}Xs=i}function E3(){let i=p.time,e=p.weather,t=Ze||p;for(let n of Xm)n.o.visible=!p.inRoom&&!p.layer&&pt(n.x-t.x,n.z-t.z)<62&&n.test(i,e);for(let[n,s]of qm.entries()){let r=n%2?1:-1,o=(at*(n===6?4.3:5.3)+n*56)%406-203,a=r*o,l=(n<4?-82:140)+r*2.04+wd(a,n<4?-82:140);s.visible=!p.inRoom&&!p.layer&&(n%3===0||i>6&&i<22)&&pt(a-t.x,l-t.z)<94&&pt(a-p.x,l-p.z)>2.23,s.visible&&(Ht(s,a,Mn(a,l)+.046,l),s.rotation.y=r===1?0:Ne)}for(let[n,s]of Ym.entries()){let[r,o]=Zi[n*7%23],a=at*1.55+n;s.visible=e!==1&&i>6&&i<18&&p.season!==3&&pt(t.x-r,t.z-o)<34,s.visible&&(Ht(s,r+$(a)*2,Mn(r,o)+1.18+.26*$(a*2),o+He(a*.73)),s.rotation.y=a,s.rotation.x=$(a*12))}}var cl=k(Bt),zh=k(Bt),kh=k(Bt);function R3(){let i=k(Bt);Qv(i),e3(),t3();for(let[e,t,n,s]of Mi.roads){let r=n-e,o=t-s,a=pt(r,o),l=k(i,e,0,-t,-Rn(o,r));l.userData.street=!0,r&&(t===82||t===-140)&&(l.userData.avenue=-t);for(let[c,h,u]of[[12.8,.016,14402462],[8.7,.026,16113347],[8.2,.034,9801095]])L(l,u,a/2,h+(r?.003:0),0,a,.015,c,c===8.2?"road":"paving");for(let c=3;c<a;c+=6){let h=e+r*c/a,u=-t+o*c/a;oe(u-83)<16||oe(oe(h)-82)<6&&r||!r&&Mt(oe(u),oe(u+82),oe(u-42),oe(u-140))<6||(t!==0&&L(l,X,c,.048,0,2,.01,.119),l.userData.avenue&&(u+=wd(h,-t)),c%24===3&&Wv(qe(h,u),h+(r?0:5.76),u+(r?5.82:0)))}}for(let e of[-82,82,0])for(let t of[-82,0,42,140])if(!(!e&&t>42))for(let n=-3;n<=3;n++)for(let s of[-1,1])L(i,wt,e+s*6,.055,t+n,2,.012,.49);for(let e of[-82,82])for(let t=0;t<30;t++){let n=.49*$((t+.5)*Ne/30);L(i,10062726,e,n-.064,68.5+t,12,.237,1.01).rotation.x=-.051*He(t*Ne/30);for(let s of[-1,1]){let r=e+s*5.9;L(i,X,r,n+.34,68.5+t,.21,.7,1.01),L(i,ie,r,n+.81,68.5+t,.32,.21,1.06)}}for(let e of[-.71,.71])L(i,ge,0,.061,e,384,.03,.084);for(let e=-190;e<192;e+=20)V(i,ie,e,2.81,-3.19,.142,5.6),L(i,ie,e,5.58,-1.45,.13,.16,3.8);L(i,ze,0,5.53,0,384,.033,.048),bd(i);for(let e=-186;e<190;e+=19)for(let t of[66,100])oe(oe(e)-82)>8&&oe(e)>73&&Hi(e,t,4+On()*3);rn(i)}function C3(){let i={1:"cargo",7:"shop",16:"lane",17:"guest",32:"north",37:"print",43:"court",50:"library",52:"commons",61:"cafe",62:"supper",70:"studio",71:"office",82:"west",88:"villa",89:"music",95:"strand",101:"east",104:"clinic"},e={0:"\u51B7\u94FE\u4ED3",2:"\u7EF4\u4FEE\u5E93",3:"\u6CB3\u8FD0\u8F6C\u4ED3",5:"\u591C\u73ED\u98DF\u5802",6:"\u4E91\u541E\u94FA",9:"\u5C0F\u96EA\u7406\u53D1",11:"\u7CD6\u6C34",13:"\u4FEE\u4F1E",14:"\u65E7\u5F71\u7247",15:"\u5357\u98CE\u5496\u5561",16:"\u67DA\u706F\u91CC 16",17:"27 \u53F7",89:"\u542C\u6F6E\u5385",19:"\u7D20\u9762",21:"\u4FEE\u8F66",22:"\u9488\u7EC7\u4F5C\u574A",23:"\u8C46\u82B1",29:"\u663C\u591C\u6D17\u8863",36:"\u8001\u7EC7\u673A",38:"\u7EC7\u7269\u5C55",39:"\u8D64\u571F\u9676\u574A",40:"\u72EC\u7ACB\u4E66\u5C4B",41:"\u952F\u6728\u95F4",42:"\u6253\u7248",44:"\u793E\u533A\u8D85\u5E02",48:"\u5317\u82D1\u6258\u80B2",49:"\u677E\u5EAD\u5C0F\u5B66",54:"\u4E91\u53F0\u53CC\u5854",55:"\u4E91\u53F0\u4E1C\u5EA7",57:"\u521B\u4E1A\u5DE5\u573A",58:"\u4E91\u4EAB\u9910\u5385",59:"Chai \u8336",60:"\u9999\u6599\u884C",63:"Roti",64:"\u5C0F\u98DF\u5802",65:"\u5357\u6D0B\u767E\u8D27",66:"Re:Use",67:"\u7C73\u7C89",68:"\u4FEE\u8868",69:"Bakery",72:"\u6F6E\u95E8\u5927\u9152\u5E97",73:"\u79D1\u6280\u9986",74:"\u6E2F\u6E7E\u5348\u9910",75:"\u8BBE\u8BA1\u4E8B\u52A1\u6240",77:"\u9020\u8239\u574A",79:"\u4FEE\u7406",81:"\u7535\u673A\u793E",83:"\u5E06\u5E03\u884C",85:"\u78E8\u574A",92:"\u6587\u5177",93:"\u65E9\u9910",94:"\u6742\u5FD7",96:"\u6258\u7BA1",97:"\u6C64\u5C4B",98:"\u836F\u5C40",99:"\u852C\u679C",100:"\u5496\u5561",105:"\u6CB3\u6E7E\u9605\u89C8\u5BA4"};Mi.blocks.forEach(({id:n,k:s,x:r,y:o,w:a,d:l,n:c,a:h},u)=>{[36,39,41,42,57,77,79,83,85,97,99,28,25,33,11].includes(u)&&(h+=(u%2?-1:1)*(u>35?4.3:7.7)),u>=59&&u<66&&(o+=1.46*$(u*1.2)),[21,24,26,30,34,13,10].includes(u)&&(o+=.98);let f=Gh.get(u)?.id||i[u],d=u>=5&&u<=12||u>=59&&u<=65||["clinic","yards","strand"].includes(n)||u===74||u===75;Vm(n,s,r,-o,a,l,s==="site"?6:c,u,Gh.get(u)?.name||e[u]||tl.find(x=>x.id===f)?.name||"",(d?Ne:0)+h*Ne/180,f)});for(let n of qs){if(Gh.has(n.num)||!n.title||n.key&&tl.some(o=>o.id===n.key)||["guest","floral","music"].includes(n.key))continue;let s=/书|影片|阅览|杂志/.test(n.title)?[["\u9ED1\u80F6\u5531\u7247",24],["\u65E7\u753B\u62A5",7]]:/咖啡|Koffie|Kopi/.test(n.title)?[["\u5357\u98CE\u5496\u5561",12]]:/花舍|超市|蔬果|百货/.test(n.title)?[["\u6842\u82B1",5],["\u82B1\u79CD",2],["\u67DA\u5B50",3]]:/食|汤|茶|早餐|面|午餐|Pain|Chai|Pan|Roti|Bakery|麦穗|便当|豆花|米粉/.test(n.title)?[["\u6C64\u9762",8],["\u8C46\u4E73\u9762\u5305",5]]:null,r=Mi.places.find(o=>o.id===n.id);Cn(n.dx,n.dz,n.title,()=>s?yl(n.title,6,22,...s):Et(n.title,r.use+"<p>"+L1[Mi.places.indexOf(r)]+"</p>",[["\u67E5\u770B\u8857\u533A",()=>Go(Mi.places.indexOf(r))]]))}for(let n of[-62.5,-37.5,-12.5,12.5,37.5,62.5]){let s=qe(n,108);Li(n,107,22,10,4),C(s,X,n,.099,106,10.6,.2,5.6,.1),C(s,5618873,n,.198,106,10,.13,5,.05,"water"),Qf(s,n+7.53,107),Hi(n-8,106,5.7),Xt(n,106,10,5);for(let r of[-1,1])Xt(n+r*11,116,1.08,25.9);for(let r of[-1,1])C(s,zt,n+r*11,.63,116,1.1,1.26,26,.36,"grass")}for(let[n,s,r,o]of[[-52,-117,35,8],[-35,-147,27,8],[24,-123,25,20],[134,-185,30,7],[135,-130,13,12],[98,-169,10,32],[111,-45,28,9],[-146,-51,9,14],[-102,37,14,6],[51,-14,37,12],[-45,48,41,6],[111,103,30,6],[-149,103,39,6],[164,102,29,6],[109,64,29,5],[-158,-149,58,7],[17,-53,13,31]]){Li(n,s,r,o,Math.ceil(r*o/12));for(let a=-r/2+2;a<r/2;a+=7)Hi(n+a,s+sn(o*.28),4+On()*3.7);Do(qe(n,s),n,s+o*.5+.18)}for(let n of[32,43,55,69])for(let s of[-20,24])ol(qe(n,s),n,s,4.9,1);for(let n of[98,106,114,123,131,139,148,156,164,174,182]){Io(n,-33,on(["\u665A\u5E02 \xB7 \u67D1\u6A58","Makan","\u8336\u70B9","Mesa","\u9EBA\u5C4B"]),[["\u67DA\u5B50",3],["\u6C64\u9762",8]],on([ie,Ye,Ue]),7,24);let s=qe(n,-33);for(let r=-2;r<=2;r++)ri(s,n+r*1.8,3.66+.11*r*r,-33,.42);et(s,ze,[n-4.5,4.42,-33],[n+4.5,4.42,-33],.055)}for(let n of[40,48,56,64])Io(n,-11,"\u82B1\u5E02",[["\u6842\u82B1",5],["\u82B1\u79CD",2]],jt);for(let n of[-171,-122,-104])yd(qe(n,33),n,33);for(let n of[-180,-168,-147,-135,-114,-101]){let s=qe(n,45);for(let r=0;r<(n%2?2:1);r++){let o=on([Ye,ie,Ue,en]);C(s,o,n,1.37+r*2.63,45,8.81,2.61,3.02);for(let a=-4;a<=4;a+=.48)L(s,Vt(o,.74),n+a,1.37+r*2.63,46.57,.17,2.37,.16)}Xt(n,45,8.8,3)}for(let[n,s]of[[-188,-133],[-151,-105],[-189,157],[-91,157]]){let r=qe(n,s);V(r,hn,n,9,s,3.53,18,.58,"brick");for(let o of[0,1,2])V(r,X,n,17-o*1.1,s,2.38,.41)}for(let n=-187;n<-92;n+=2)L(qe(n,-155),de,n,.076,-155,.41,.086,3);for(let n of[-156,-154])L(qe(-140,n),ge,-140,.137,n,98,.14,.122);for(let n=0;n<5;n++){let s=-177+n*6,r=qe(s,-121);V(r,n%2?ie:hn,s,1,-121,1.3,2,.51),Yt(r,Ue,s,2.6,-121,1.24,.22)}let t=qe(131,23);C(t,mt,131,22,21,18,3.46,5,.55,"glass");for(let n of[20.3,23.7])C(t,X,131,n,21,18,.39,5.51);for(let n of[100,130,162,180])Li(n,36,12,3),Hi(n,36,4.1);for(let n of[13,37,66,-63,-35]){let s=n>0?-113:-111;ed(n,s,mt)}for(let[n,s]of[[23,-125],[-55,-118],[45,15]]){let r=qe(n,s);for(let o of[-1,1])for(let a of[-1,1])et(r,Ye,[n+o*1.8,.06,s+a],[n+o*1.8,3,s],.16);C(r,Pe,n,3,s,4,.2,.2);for(let o of[-1,1]){for(let a of[-1,1])et(r,ze,[n+o+.34*a,3,s],[n+o+.34*a,.67,s],.044);C(r,ie,n+o,.65,s,.91,.12,.51)}}for(let[n,s]of[[-145,-55],[-151,-51],[-163,-22],[-126,-22],[-149,-90],[156,-40],[50,30]])ol(qe(n,s),n,s,4.89);Bh(-141.4,-22.37),Bh(40,-29),Bh(45,146),Io(-146,37,"\u8239\u5DE5\u7076",[["\u8239\u575E\u5957\u9910",13]],Ye),C(cl,de,-139,1.5,-39,5,3,.36),Qt(cl,"\u4F4F\u6237\u901A\u9053 \xB7 \u5F85\u8BAE",-139,2,-38.77,3,.62),C(kh,mt,-139,3,-39,5,.23,4);for(let n of[-1,1])V(kh,de,-139+n*2.32,1.52,-39,.23,3);L(zh,de,-10,-.08,83,4,.29,31,"wood");for(let n of[-1,1]){L(zh,ie,-10+n*1.94,.96,83,.16,.16,30);for(let s=68;s<99;s+=2)V(zh,X,-10+n*1.94,.49,s,.13,.99)}for(let[n,s]of[[-55,71],[-41,72],[61,71],[151,95],[-141,94]]){let r=qe(n,s);ee(r,Ye,n,-.16,s,4.81,1.18,1.87),ee(r,tt,n,.27,s,4.08,.52,1.46),V(r,de,n,1.64,s,.103,3.2),C(r,wt,n+.65,2.5,s,1.25,1.13,.087)}I3(),w3(),A3(),Kv();for(let n of Ro.values())bd(n.p),rn(n.p);cl.position.y=kh.position.y=Mn(-139,-39)}function I3(){for(let[i,e]of Mi.places.entries())for(let[t,n,s,r]of e.box){let o=[11840660,14004117,12557184,13287059,14864038,14076336,14066042,11254962,13348746,10535805,14334615,11906201,14596496,15124122][i]||[13286044,11782009,12627872][i%3],a=qe((t+s)/2,-(n+r)/2);L(a,o,(t+s)/2,.018,-(n+r)/2,s-t-.2,.007,r-n-.2,"paving")}for(let i of qs){let{x:e,z:t,k:n,id:s,w:r,d:o,num:a,dx:l,dz:c,rot:h,h:u}=i;if(n==="site")continue;let f=qe(e,t),d=k(f,e,0,t,h);if(L(d,11440759,0,.024,0,r+.96,.003,o+.95,"paving"),s!=="lane"){if(s==="villa")for(let x of[-1,1]){C(d,X,x*r*.28,3.42,-o/2-.81,r*.43,.22,1.95);for(let _=0;_<=8;_++)L(d,ie,x*r*.28+r*.047*(_-4),3.96,-o/2-1.65,.07,1.08,.07);C(d,ie,x*r*.28,4.53,-o/2-1.65,r*.43,.16,.16)}if(r>13&&s!=="NL")for(let x of[-1,1]){let _=x*r*.36,m=o*.5+1.18;C(d,X,_,.29,m,r*.18,.45,1.07,.12);for(let g=-2;g<=2;g++)ct(d,zn,g%2?zt:jt,_+g*r*.032,.74+sn(.11),m,r*.059,.92,.89,"canopy")}}}for(let[i,e,t]of[[-184,131,10],[91,130,10],[-73,145,15],[-182,-89,9],[94,-89,9],[94,145,10],[88,-4.9,10],[-71,-29,4],[-68,38,5],[8,4.9,6],[-68,-77,5],[98,6,7],[-185,6.1,8]])for(let n=0;n<t;n++){let s=i+9.4*n;oe(oe(s)-82)<5||oe(s)<5||(Hi(s,e,3.72+sn(1)),n%2===1&&Li(s,e,4.35,1.67,4))}for(let[i,e]of[[-101,-119],[-39,-146],[124,-137],[100,-119],[-66,51],[176,35],[-42,102],[92,105],[57,134],[167,131],[-117,132],[60,-26]])yd(qe(i,e),i,e);for(let i of[-65,-20,31,101,145])for(let e of[-79,137]){let t=qe(i,e);for(let n=0;n<3;n++)L(t,X,i+5*n,.054,e,.099,.013,1.9)}for(let i of[102,128,162,-41,-114])for(let e of[-80,138]){let t=k(qe(i,e),i,0,e);C(t,on([Ye,mt,Jt,tt]),0,.61,0,4.24,.88,1.9,.29),C(t,ge,.18,1.17,0,2.65,.86,1.72,.33,"glass"),C(t,wt,.21,1.62,0,2.21,.14,1.67,.068);for(let n of[-1,1])for(let s of[-1,1])ee(t,ge,1.29*n,.46,s*.89,.82,.82,.38),ee(t,tt,1.29*n,.46,s*1.03,.46,.46,.09);Xt(i,e,4.23,1.87)}for(let i of[-187,-176,-159,-142,-116,-94]){let e=qe(i,-42);for(let t of[-38,-42])L(e,X,i,.043,t,3.91,.009,.087)}for(let i of[-173,-107,-134]){let e=qe(i,38);C(e,Pe,i,.67,38,2.4,1.11,1.5,.21);for(let t of[-1,1]){for(let n of[-1,1])ee(e,ge,i+.77*n,.4,38+t*.67,.73,.8,.39);L(e,ge,i+1.26,1.36,38+t*.49,.12,2.66,.14),L(e,ge,i+2,.22,38+t*.49,1.5,.11,.17)}C(e,ie,i-.3,2.54,38,2.18,.13,1.5),Xt(i,38,2.48,1.5)}for(let[i,e]of[[-31,-15],[36,15],[66,54],[165,-43],[174,102],[-161,-85],[-172,130],[-65,-113],[31,-111]]){let t=k(qe(i,e),i,.09,e);Fr(t);let n=Fr(t);Ht(n,1,0,0)}for(let[i,e,t,n]of[[-145,-21,98,2],[-144,-42,96,3],[138,-30,96,3],[141,-37,97,3],[-42,51,60,2],[45,51,60,2],[-142,32,96,4],[51,-29,46,4],[137,130,97,3],[42,1,3,1]]){let s=qe(i,e);L(s,15057815,i,.036,e,t,.009,n,"paving");for(let r=-t/2+2;r<t/2;r+=2)L(s,11901562,i+r,.043,e,.026,.004,n)}for(let[i,e]of[[40,38],[-45,-93],[-66,-156],[138,-114]]){let t=qe(i,e);V(t,X,i,.24,e,5.1,.52),V(t,5743004,i,.52,e,4.67,.15,1,"water"),V(t,X,i,1.21,e,.57,1.52),V(t,tt,i,1.59,e,1.41,.51,1.58),ee(t,ie,i,2.21,e,.67,.85,.67),Xt(i,e,4.11,4.11)}for(let[i,e]of[[-161,-47],[-124,-36],[-108,-59],[-173,-58],[-153,-19.95]]){let t=qe(i,e);for(let n=0;n<3;n++)gn(t,i+n*.58,0,e,.52+n*.16)}for(let i of qs)if(i.id==="lane"||i.id==="east"||i.id==="west"){let e=k(qe(i.x,i.z),i.x,0,i.z,i.rot);for(let t of[-1,1])L(e,de,t*(i.w/2-.21),i.h/2,-i.d/2-.19,.13,i.h,.21);for(let t=1;t<i.n;t+=2){let n=(t%4-1.8)*1.4;C(e,mt,n,t*3.23+.74,-i.d*.5-.42,2.37,.27,.81,.088);for(let s=-2;s<=2;s++)ee(e,zt,n+.42*s,t*3.23+.99,-i.d*.5-.61,.51,.37,.41)}}}function Zm(i,e,t,n){let s=i===3||i===8?10073716:i===2||i===5?12031609:14203539;C(e,de,0,-.42,0,t*2+3.25,.53,n*2+3.25,.22,"wood"),C(e,s,0,-.219,0,t*2+3.21,.21,n*2+3.21,.1,"paving");for(let r of[-1,1]){C(e,X,r*(t+.94),.13,0,.96,.42,2*n+2.22,.17);for(let o=-n;o<=n;o+=.53)ct(e,zn,r===1?jt:zt,r*(t+.94),.49,o,.78,.67,.84,"canopy"),ee(e,i%2?rt:Pe,r*(t+.91),.79,o,.206);gn(e,r*(t-.31),-.08,n+.81,.92)}for(let r=-1;r<=1;r++)L(e,Ue,0,-.069,n+.51+r*.3,1.94,.12,.28,"wood")}var Ni=[],Wo=[];var $m=[[-143,-20.04],[-148,5],[-7,20],[26,30],[46,66],[-54,33],[122,-29],[40,97],[-140,-86],[112,36],[-52,-5]];function Ss(i,e,t,n,s,r=i,o=e){Wo.push({x:i,z:e,i:t,j:n,label:s,X:r,Z:o});let a=k(Uo[t],i,0,e-1.06);C(a,ie,0,1.42,0,2.7,2.84,1.47,.22);for(let l of[-1,1])C(a,Jt,l*.47,1.27,.76,.91,2.31,.18,.076,"glass");Qt(a,s,0,2.68,.89,2.89,.66),rn(a)}function P3(){Ss(26.5,32,0,1,"M1  \u6F6E\u95E8  Quay",26.5,34),Ss(26.5,34,1,0,"\u2191 \u516C\u56ED",26.5,32),Ss(-24,32,0,1,"M1  \u897F\u53E3",-24,34),Ss(-24,34,1,0,"\u2191 \u897F\u53E3",-24,32),Ss(4,42,1,2,"\u2193 M1 \u7AD9\u53F0",4,42),Ss(4,42,2,1,"\u2191 \u7AD9\u5385"),Ss(-51,32,0,3,"B1  \u5355\u8F66\u5E93"),Ss(-51,32,3,0,"\u2191 \u5171\u8015\u56ED"),Ss(44,29,0,4,"\u96E8\u6C34\u89C2\u5BDF\u5ECA"),Ss(44,29,4,0,"\u2191 \u516C\u56ED");for(let[e,t,n,s,r]of[[1,0,42,64,21.4],[2,0,42,64,7.82],[3,-51,26,27,19],[4,44,26,16,12]]){let o=k(Uo[e]);C(o,14992019,t,-.23,n,s,.52,r,.09,"paving");for(let a of[-1,1])L(o,4611431,t+a*s/2,1.29,n,.25,2.56,r);L(o,7511446,t,1.57,n-r/2,s,3.12,.25);for(let a=0;a<s-1;a+=2.05)L(o,X,t-s*.5+a,.039,n,.039,.012,r);for(let a of[-1,1]){L(o,Pe,t,.055,n+a*(r*.5-.57),s,.028,.26);for(let l=t-s/2+2;l<t+s/2;l+=7){if(e===2&&a>0)continue;let c=n+a*(r*.5-2);V(o,ie,l,1.87,c,.42,3.8),V(o,tt,l,3.41,c,1.41,.35),L(o,X,l,3.68,c,6.98,.22,.68),ri(o,l,3.15,c,.51)}}if(e===2){for(let a=-31;a<=31;a++){L(o,a%3?2778724:9750455,a,.69,38.28,.965,1.25,.09);for(let l of[-1,1])L(o,X,a+l*.24,.091,45.28,.25,.036,.107);a%4||L(o,Pe,a,.113,44.99,.67,.035,.049)}for(let a of[-1,1])for(let l=1;l<5;l++){let c=k(o,7*l*a,3.16,41.9);L(c,ge,0,0,0,4.1,.69,.19);for(let h of[-1,1])et(c,ge,[h*1.52,.22,0],[h*1.52,.62,-2],.061);Qt(c,l%2?"\u4E1C\u90CA  \u2192   \u7AD9\u53F0 2":"\u2191 \u51FA\u53E3    \u6F6E\u95E8",0,.02,.12,3.85,.51,"#183c4d")}}if(e===1||e===2){for(let a=-28;a<=28;a+=7){Qt(o,a%2?"\u770B\u4E00\u573A\u5C55  /  \u65E7\u7EBA\u7EC7\u573A":"\u6F6E\u95E8  QUAY    M1  \u203A",a,2.19,n-r*.5+.24,4.89,1,a%2?"#9a4430":"#236977");for(let l=0;l<3;l++)C(o,a%2?Ye:ie,a+l*.82,.53,n-1,.77,.26,.79,.099),C(o,Ue,a+l*.82,.91,n-1.36,.73,.91,.19,.089)}if(e===1){for(let a=-3;a<=3;a++)C(o,mt,a*1.32,1,38,.53,1.4,1.97,.16);for(let a of[-17,-15,15,17])C(o,Ye,a,1.08,35,1.4,2.15,.69,.17),L(o,ge,a,1.47,35.36,.96,.56,.1),Qt(o,"\u7968  TICKETS",a,2.36,35.3,1.68,.48);C(o,de,15,.63,47,7,1.23,1),Vo(o,15,3,46.7,7.2,Ye),Qt(o,"\u5730\u4E0B\u4E66\u644A",15,1.19,47.7,2.7,.65);for(let a=0;a<20;a++)C(o,on([Jt,rt,Pe]),12+a*.31,1.56,47,.26,.64,.38)}}else if(e===3){for(let a=-61;a<-40;a+=3.5){L(o,X,a,.052,22,.14,.01,6);let l=k(o,a+1.68,0,22,Ne/2);C(l,on([en,Pe,Ye,mt]),0,.7,0,4.2,.98,1.87,.41),C(l,mt,-.23,1.29,0,2.69,1.06,1.72,.39,"glass");for(let c of[-1,1])for(let h of[-1,1])ee(l,ge,h*1.25,.42,c*.9,.72,.79,.35)}for(let a=-60;a<-55;a++){let l=Fr(o);Ht(l,a,.08,30)}Qt(o,"B1  /  \u81EA\u884C\u8F66  \xB7  \u5171\u4EAB\u8F66",-52,2.33,16.8,6,.73)}else{C(o,ie,44,.24,24,8.38,.52,6.16),L(o,5615281,44,.51,24,8,.1,5.8,"water");for(let a=0;a<5;a++)et(o,a%2?Ye:ie,[38+a*2,2.9,21],[38+a*2,.31,24],.37);Qt(o,"\u8C03\u84C4\u6C60  8 \xD7 5.8 m",44,2.34,21,5,.94)}rn(o)}let i=k(Uo[2]);L(i,tt,230,-.24,42,51,.55,7.81,"paving"),L(i,Pe,230,.06,45.59,51,.035,.28),L(i,ie,230,1.6,38.42,51,3.21,.33);for(let e=208;e<=252;e+=7)Qt(i,"\u4E1C\u90CA  /  M1  \u2190  \u6F6E\u95E8",e,2.19,38.69,4.82,.87),C(i,Ue,e,.53,39.5,3,.56,.88),ri(i,e,3.15,39,.46);for(let e of[36.52,47.48]){L(i,ge,0,-1.28,e,512,.22,4);for(let t=-248;t<249;t+=1.24)L(i,ze,t,-1.07,e,.27,.21,2.58);for(let t of[-1,1])L(i,mt,0,-.94,e+t*.72,506,.18,.14);for(let t=-252;t<252;t+=4)oe(t)>32&&oe(t-230)>26&&(L(i,ge,t,.39,e-2,4,4,.33),et(i,mt,[t,-1,e-1.75],[t,2.4,e-1.75],.29),t%12===0&&L(i,Pe,t,1.6,e-1.71,2,.24,.2))}rn(i);for(let[e,t]of[en,Ye,ie,Pe].entries()){let n=[-.81,-1.68,-2.41,-3.14][e];et(Oh,t,[-192,n,39+e],[192,n,39+e],.42),et(Oh,t,[37+e,n,-165],[37+e,n,68],.34)}rn(Oh);for(let[e,t]of $m){let n=k(Bt,e,Mn(e,t),t);for(let s=-1;s<2;s++)C(n,ie,s*.75,.38,0,.11,.78,.28);if(e!==-143){let s=Fr(n);Ht(s,0,.09,0)}rn(n)}}function L3(i,e,t){let n=p.layer;return Wo.some(s=>s.i===n&&oe(i-s.x)<1.38+t&&e>s.z-1.78-t&&e<s.z-.29-t)?!1:n===1?oe(i)<31.7-t&&oe(e-42)<10.31-t&&!(oe(i)<4.3&&oe(e-38)<1.1&&oe(i%1.32)<.48)&&!(oe(i-15)<3.68&&oe(e-47)<.73):n===2?(oe(i)<31.7-t||oe(i-230)<25-t)&&oe(e-42)<3.64-t:n===3?oe(i+51)<13-t&&oe(e-26)<9-t&&e>24.6:oe(i-44)<7.51-t&&oe(e-26)<5.75-t&&!(oe(i-44)<4.4&&e<27.28)}function Lh(i,e,t,n,s,r,o){let a=k(Uo[n]),l=i==="M1",c=i==="F1",h=l?13.4:c?6.2:9.3,u=[],f=[];for(let x of l?[-1,0,1]:[0]){let _=k(a,x*13.7,0,0),m=k(_);c&&(ee(m,X,0,.03,0,9,1.23,3.8),C(m,de,0,.49,0,7.4,.32,3.1,.19)),l3(m,h,t,c),C(m,t,0,2.96,0,h+.03,.26,2.54,.16);for(let g of[-1,1]){C(m,ge,g*(h/2-.071),2,0,.2,1.21,2.02,.096,"glass");for(let S of[-1,1])ee(m,Pe,g*h/2,1,S*.82,.19,.28,.28);let y=k(m,0,0,0,g<0?Ne:0);Qt(y,i+"  "+e,0,2.92,1.28,3,.51);for(let S of[-1,1]){let M=k(_,S*.43,0,1.26*g);if(C(M,mt,0,1.56,0,.85,2.21,.14),L(M,ge,0,1.93,g*.081,.73,1.14,.066,"glass"),u.push([M,S]),!c){let A=k(_,S*h*.31,.47,g*1.14);V(A,ge,0,0,0,.94,.29).rotation.x=Ne/2,C(A,tt,0,0,.16*g,.51,.14,.09),f.push(A)}}}rn(m)}let d={root:a,code:i,name:e,layer:n,hours:s,v:r,stops:o,doors:u,wheels:f,index:0,wait:7,x:o[0][0],z:o[0][1],open:!0};Ni.push(d);for(let[x,_,m,g]of o){if(!m||l)continue;let y=k(Uo[n],x,0,g);c&&L(y,Ue,0,-.09,0,6,.31,3.1,"wood");for(let S of[-1,1])V(y,ie,S*2.1,1.54,0,.17,3.1);C(y,t,0,3.18,0,5.2,.29,2.19,.14);for(let S of[0,Ne])Qt(k(y,0,0,0,S),i+"  "+m,0,2.76,.19,3.88,.66);rn(y)}return d}function N3(){Ad=Lh("T1","\u67DA\u706F\u7EBF",ie,0,[5,24],10,[[-148,0,"\u4E95\u5DF7",3.4],[-52,0,"\u8054\u6392",3.4],[19,0,"\u82B1\u5E02",3.4],[123,0,"\u6F6E\u95E8",3.4],[170,0,"\u4E07\u8BED",3.4],[123,0],[19,0],[-52,0]]).root,Lh("B2","\u6E2F\u6E7E",Ye,0,[5,23],8,[[123,40,"\u6F6E\u95E8",37.5],[23,40,"\u516C\u56ED",37.5],[11,42],[23,44,"\u897F\u7801\u5934",46.7],[123,44,"\u5348\u5E02",46.7],[174,44,"\u4E1C\u57E0",46.7],[184,42],[174,40,"\u4E1C\u57E0",37.5]]),Lh("F1","\u767D\u6C99\u6E21",en,0,[6,22],4,[[19,70.1,"\u5317\u7801\u5934",67.4],[42,95.9,"\u5357\u5824",98.5]]),Lh("M1","Quay",13998143,2,[5,24],16,[[0,47.48,"\u6F6E\u95E8",45],[230,47.48,"\u4E1C\u90CA\u6298\u8FD4\u7AD9",45]])}function D3(i){for(let e of Ni){let{root:t,stops:n,index:s}=e,r=n[s],o=n[(s+1)%n.length];if(e.code==="T1"&&s>=5&&(r=n[8-s]),e.open=Ze===e||p.time>=e.hours[0]&&p.time<e.hours[1],t.visible=e.open,!!e.open){if(e.wait=Ot(0,e.wait-i),!e.wait){let a=pt(o[0]-e.x,o[1]-e.z),l=Mt(1,e.v*i/Ot(a,.001));e.x=gi(e.x,o[0],l),e.z=gi(e.z,o[1],l),l===1&&(e.index=(s+1)%n.length,Ze===e&&Jh(e,e.index)[2]&&(we(e.code+" \xB7 "+Jh(e,e.index)[2]+" \u5230\u7AD9",4),wn(660,.22,.071),wn(495,.35,.063,2,"sine",.23)),e.wait=o[2]||e.code==="T1"?6:0);for(let c of e.wheels)c.rotation.z-=i*e.v*2}Ht(t,e.x,e.code==="M1"?-1.21:e.code==="F1"?.05*$(at*2):.045+Mn(e.x,e.z),e.z),e.code==="F1"&&(t.rotation.y=-.839),e.code==="B2"&&!e.wait&&(t.rotation.y=-Rn(o[1]-r[1],o[0]-r[0]));for(let[a,l]of e.doors)a.position.x=gi(a.position.x,l*(e.wait>.48?1.16:.43),Mt(1,i*7))}}ll=Ni[0].wait?Ni[0].index:-1}function Jh(i,e){return i.code==="T1"&&e>=5?i.stops[8-e]:i.stops[e]}function U3(){if(!(p.inRoom||Pt)){for(let i of Ni)if(i.layer===p.layer){let e=Jh(i,i.index),t=i.wait>.42&&e[2];if(Ze===i)return{kind:"vehicle",name:t?"\u5728 "+e[2]+" \u4E0B\u8F66":i.code==="M1"&&oe(i.x)>190?"\u5E02\u754C\u5916 \xB7 \u4E1C\u90CA\u6298\u8FD4\u6BB5":i.code+" "+i.name+" \xB7 \u884C\u9A76\u4E2D",fn:()=>{if(!t)return we("\u8BF7\u7B49\u8F66\u8F86\u505C\u7A33");g1(),os(e[0],e[3]),xn(),Bn("bell")}};if(Ze)continue;for(let n of i.stops)if(n[2]&&pt(p.x-n[0],p.z-n[3])<3){let s=i.open&&t&&e===n;return{kind:"station",name:i.code+" "+n[2]+(s?" \xB7 \u4E0A\u8F66":i.open?" \xB7 \u5019\u8F66":" \xB7 \u505C\u8FD0"),fn:()=>{if(!s)return we(i.name+" \xB7 "+i.hours.join("\u2014")+" \u65F6  /  "+i.stops.filter(r=>r[2]).map(r=>r[2]).join(" \u2192 "));In=!1,Ze=i,Hs=!1,we("\u6309 V \u770B\u8F66\u53A2 \xB7 \u62D6\u52A8\u65CB\u8F6C\u89C6\u7EBF"),Bn("bell"),vn(i.code),Bo={mode:0,yaw:p.yaw,tilt:.51,zoom:10},Di()}}}}for(let i of Wo)if(i.i===p.layer&&pt(i.x-p.x,i.z-p.z)<1.95)return{kind:"lift",name:i.label,fn:()=>{In=!1,Di(),p.layer=i.j,os(i.X,i.Z+.69),pr(),Bn("door"),xn(),we(zm[i.j])}};return p.layer===1&&En({x:15,z:48})<3?{kind:"facility",name:"\u5730\u4E0B\u4E66\u644A",fn:()=>yl("\u5730\u4E0B\u4E66\u644A",6,22,["\u65E7\u753B\u62A5",7])}:null}}var Jm=[];function F3(){for(let i=0;i<7;i++){let e=k(Bt),t=[];ct(e,Yi,wt,0,0,0,.25,.21,.61);for(let n of[-1,1]){let s=k(e);t.push(s),ct(s,qi,X,n*.31,0,0,.79,.09,.33),ct(s,qi,ge,n*.67,0,.04,.32,.068,.26)}Jm.push({p:e,w:t})}for(let i of[-1,1])for(let e=0;e<9;e++){let t=-176+43*e+8*i;if(oe(t-19)<10||oe(t-42)<10||oe(oe(t)-82)<8||oe(t+10)<6)continue;let n=k(Bt,t,.03,83+i*12.8);for(let s of[-1,1])V(n,ze,s*1.84,-.75,0,.26,2.06);for(let s=0;s<13;s++)L(n,de,(s-6)*.326,0,0,.305,.13,1.63,"wood");for(let s=0;s<7;s++)Yt(n,Ue,1.14,.11+s*.049,0,.39,.036,!0);Yt(n,Ye,-1,.49,0,.44,.085),et(n,tt,[-1.84,.28,0],[1.84,.28,0],.047),rn(n)}}function O3(){for(let[i,{p:e,w:t}]of Jm.entries()){let n=at*.18+i*3.15;e.position.set(119*$(n*.32)+i,6+$(n)+i*.47,82+7*He(n*.64)+i*.72),e.rotation.y=1.57+2.93*Vi(-He(n*.32),-.1,.1),t[0].rotation.z=.36*$(n*21),t[1].rotation.z=-t[0].rotation.z}}function Rd(i){return'<svg viewBox="0 0 120 76" aria-hidden="true" class="ink">'+['<path d="M9 69Q66 16 113 18" stroke="#764b37" fill="none" stroke-width="4"/><g fill="#347965"><ellipse cx="76" cy="22" rx="22" ry="8" transform="rotate(17 76 22)"/><ellipse cx="30" cy="34" rx="8" ry="20" transform="rotate(-25 30 34)"/></g><g fill="#ffa823"><circle cx="56" cy="49" r="16"/><circle cx="91" cy="41" r="13"/></g><path d="M47 47l4 -6M83 41l3 -5" stroke="#fff7d2" stroke-width="4"/>','<path d="M10 68h100M69 13L56 6 45 13" fill="none" stroke="#37556b" stroke-width="3"/><rect x="14" y="14" width="92" height="48" rx="12" fill="#277a91"/><path d="M18 37h84" stroke="#f6a12a" stroke-width="5"/><path d="M23 27h76" stroke="#ffecce" stroke-dasharray="11 5" stroke-width="11"/><g fill="#364057"><circle cx="33" cy="62" r="6"/><circle cx="87" cy="62" r="6"/></g><circle cx="65" cy="49" r="6" fill="#f6c143"/>','<circle cx="79" cy="29" r="18" fill="#ef794f"/><path d="M0 54Q53 25 120 53V77H0" fill="#68a6a1"/><path d="M0 58Q60 3 120 56" fill="none" stroke="#8b513d" stroke-width="7"/><path d="M16 64h25M54 55h38M62 68h18" stroke="#ffdda6" stroke-width="3"/>'][i]+"</svg>"}var B3=["\u591C\u73ED\u603B\u6709\u4EBA\u56F0\u5F97\u76F4\u70B9\u5934\uFF0C\u5265\u5F00\u679C\u76AE\u7684\u9999\u5473\u80FD\u8BA9\u5168\u8F66\u4EBA\u9192\u8FC7\u6765\u3002","\u60F3\u627E\u5F20\u65E7\u5E7F\u544A\u8BD5\u7740\u91CD\u5957\u4E00\u5C42\u84DD\u3002","\u5C0F\u670B\u53CB\u8BF4\u6211\u71AC\u7684\u9171\u4E0D\u5982\u5916\u5A46\u9178\u3002\u4ECA\u5929\u518D\u8BD5\u4E00\u6B21\u3002","\u5531\u5934\u4FEE\u597D\u4E86\uFF0C\u60F3\u627E\u70B9\u8001\u58F0\u97F3\u8BD5\u8BD5\u3002","\u660E\u5929\u7ED9\u7B2C\u4E00\u676F\u62FF\u94C1\u6492\u4E00\u70B9\u82B1\u9999\u3002","\u7F8E\u672F\u8BFE\u8981\u62FC\u8D34\u4E00\u6761\u5927\u5BB6\u653E\u5B66\u56DE\u5BB6\u7684\u8DEF\u3002","\u6211\u5728\u627E\u5DE5\u5382\u6539\u9020\u4E4B\u524D\u7684\u8857\u666F\u3002","\u4EA4\u73ED\u7684\u65F6\u5019\u8FD8\u6CA1\u6709\u94FA\u5B50\u5F00\u95E8\u3002","\u63A5\u5355\u592A\u65E9\uFF0C\u9519\u8FC7\u4E86\u65E9\u9910\u3002","\u7ED9\u8001\u4F34\u7559\u4E00\u7F50\u79CB\u5929\u7684\u5473\u9053\u3002"];function z3(){let i=(p.day+1)%3,e=gl[i]+"\u660E\u4FE1\u7247";if(p.time<8||p.time>=20)return we("\u5C55\u5BA4 8 \u81F3 20 \u70B9\u5F00\u95E8");Et("\u65E7\u5382\u5C55\u5BA4 \xB7 \u4ECA\u65E5\u5F81\u5370",Rd(i)+"<b>"+e+"\u3000\xB7\u3000\u7A3F\u916C 16 C</b><p>\u4ECE 16 \u53F7\u5370\u4E00\u5F20\u5E26\u6765\u3002\u6BCF\u5929\u6536\u4E00\u5F20\uFF0C\u7559\u7ED9\u660E\u5929\u901B\u5C55\u7684\u8857\u574A\u3002</p>",[[p.contributed===p.day?"\u4ECA\u65E5\u5DF2\u6536\u5F55":"\u7559\u4E0B\u6211\u7684\u7248\u753B",()=>{if(p.contributed===p.day)return we("\u660E\u5929\u518D\u6765\u770B\u770B");if(!p.item[e])return we("\u9700\u8981\u4E00\u5F20"+e);vn(e,-1),p.contributed=p.day,p.wallet[p.id]+=16,vn("\u5C55\u5BA4\u6536\u5F55"),Bn("card"),we("\u5DF2\u6536\u5165\u8857\u574A\u5C0F\u5C55 \xB7 +16 C")}]])}var Ys=[["\u9752\u5E74 \xB7 \u6162\u70ED","\u5317\u7AD9\u5408\u79DF\u5C4B","\u591C\u666F\u6444\u5F71","\u67DA\u5B50","\u5F3A\u5149","\u5C0F\u6797\u66FF\u6211\u7559\u8FC7\u6700\u65E9\u4E00\u73ED\u8F66\u3002","\u6211\u628A\u5206\u62E3\u6761\u7801\u8D34\u5728\u76F8\u518C\u80CC\u9762\u3002","\u7B2C\u4E00\u5F20\u591C\u666F\u662F\u706F\u6CE1\u574F\u4E86\u90A3\u5929\uFF0C\u6708\u5149\u628A\u5DF7\u5B50\u7167\u5F97\u50CF\u767D\u5929\u3002"],["\u9752\u5E74 \xB7 \u7231\u52A8\u624B","\u67DA\u706F\u91CC 16 \u53F7","\u5957\u8272\u5370\u5237","\u65E7\u753B\u62A5","\u6D6A\u8D39\u7EB8\u5F20","\u548C\u9648\u8DEF\u4EA4\u6362\u65E7\u4E66\u3002","\u7EB8\u8FB9\u4E5F\u591F\u5370\u4E00\u5C0F\u679A\u6708\u4EAE\u3002","\u6211\u7238\u7684\u65E7\u5B57\u6A21\uFF0C\u8FD8\u7559\u5728\u5382\u91CC\u7B2C\u4E8C\u4E2A\u62BD\u5C49\u3002"],["\u58EE\u5E74 \xB7 \u723D\u5FEB","\u5E02\u96C6\u4E1C\u697C","\u505A\u679C\u9171","\u67DA\u5B50","\u98DF\u7269\u6D6A\u8D39","\u5B89\u5B81\u6559\u6211\u5BB6\u5B69\u5B50\u753B\u753B\u3002","\u4F60\u6311\u5927\u7684\uFF0C\u78D5\u4F24\u7684\u5C0F\u679C\u6211\u7559\u7740\u71AC\u9171\u3002","\u644A\u79DF\u6DA8\u4E86\uFF0C\u9694\u58C1\u628A\u534A\u5F20\u684C\u5B50\u501F\u7ED9\u6211\u653E\u9505\u3002"],["\u58EE\u5E74 \xB7 \u514B\u5236","\u767D\u6C99\u5CB8 8 \u53F7","\u542C\u5531\u7247","\u9ED1\u80F6\u5531\u7247","\u55A7\u54D7","\u966A\u97E9\u6885\u5750\u8F66\u53BB\u8FC7\u95E8\u8BCA\u3002","\u8FD9\u91CC\u542C\u5F97\u89C1\u7535\u8F66\u7684\u7B2C\u4E8C\u58F0\u94C3\u3002","\u6709\u4E86\u4E34\u6C34\u7684\u5BA2\u5385\uFF0C\u624D\u53D1\u73B0\u6700\u60F3\u5FF5\u7684\u662F\u5408\u79DF\u65F6\u5927\u5BB6\u6324\u5728\u6C99\u53D1\u4E0A\u542C\u6B4C\u3002"],["\u9752\u5E74 \xB7 \u7EC6\u5FC3","\u5357\u8857\u516C\u5BD3","\u70D8\u7119","\u6842\u82B1","\u7126\u5473","\u8DDF\u9646\u5C9A\u4E00\u8D77\u8BD5\u8FC7\u67DA\u76AE\u7CD6\u3002","\u4ECA\u5929\u7684\u8C46\u5B50\u5E26\u70B9\u674F\u5E72\u5473\u3002","\u7B2C\u4E00\u95F4\u5C0F\u5E97\u53EA\u6709\u4E00\u53F0\u624B\u78E8\u673A\uFF0C\u4F34\u4FA3\u8E29\u7740\u5355\u8F66\u66FF\u6211\u9001\u4E86\u6574\u4E2A\u51AC\u5929\u3002"],["\u58EE\u5E74 \xB7 \u597D\u5947","\u5B66\u6821\u9662\u843D","\u6C34\u5F69","\u65E7\u753B\u62A5","\u50AC\u4FC3","\u9648\u8DEF\u4E3A\u73ED\u91CC\u7559\u7740\u9760\u7A97\u7684\u684C\u5B50\u3002","\u770B\u89C1\u6CA1\uFF1F\u8DEF\u706F\u6295\u4E0B\u7684\u5F71\u5B50\u662F\u7D2B\u7684\u3002","\u642C\u5BB6\u90A3\u5929\uFF0C\u5B69\u5B50\u4EEC\u9001\u4E86\u6211\u4E00\u5F20\u753B\u6EE1\u8FD1\u8DEF\u7684\u5730\u56FE\u3002"],["\u58EE\u5E74 \xB7 \u5BE1\u8A00","\u5171\u5C45\u9662","\u5730\u56FE","\u65E7\u753B\u62A5","\u6298\u4E66\u89D2","\u540C\u97E9\u6885\u4E00\u8D77\u6536\u96C6\u8001\u5730\u540D\u3002","\u8FD9\u9875\u7528\u4E00\u7247\u53F6\u5B50\u5939\u7740\u5C31\u597D\u3002","\u8001\u5382\u7684\u5730\u540D\u5DEE\u70B9\u6D88\u5931\u3002\u6211\u628A\u5B83\u5199\u8FDB\u6BCF\u4E00\u672C\u501F\u9605\u5361\u3002"],["\u4E2D\u5E74 \xB7 \u5229\u843D","\u897F\u5DF7\u5355\u8EAB\u697C","\u7EC7\u8865","\u8C46\u4E73\u9762\u5305","\u79EF\u6C34","\u95FB\u9752\u603B\u5728\u6211\u4EA4\u73ED\u524D\u56DE\u6765\u3002","\u65E9\u73ED\u7684\u4EBA\u90FD\u8BA4\u5F97\u8FD9\u6761\u8DEF\u3002","\u6700\u521D\u63A5\u73ED\u65F6\u6211\u7ED9\u6BCF\u4E00\u628A\u626B\u5E1A\u7CFB\u4E86\u4E0D\u540C\u989C\u8272\u7684\u7EBF\u3002"],["\u9752\u5E74 \xB7 \u70ED\u5FC3","\u4E95\u5DF7 27 \u53F7","\u4FEE\u8F66","\u8C46\u4E73\u9762\u5305","\u7206\u80CE","\u8DDF\u95FB\u9752\u4EA4\u6362\u591C\u5BB5\u3002","\u8F66\u94C3\u54CD\u4E00\u4E0B\u662F\u501F\u8FC7\uFF0C\u4E24\u4E0B\u662F\u65E9\u5B89\u3002","\u623F\u4E1C\u4E0D\u8BA9\u628A\u8F66\u63A8\u4E0A\u697C\uFF0C\u697C\u4E0B\u4FEE\u8F66\u5E08\u5085\u817E\u4E86\u4E2A\u89D2\u843D\u7ED9\u6211\u3002"],["\u9000\u4F11 \xB7 \u5065\u8C08","\u67DA\u706F\u91CC 12 \u53F7","\u517B\u82B1","\u6842\u82B1","\u95F7\u70ED","\u5E38\u548C\u6C99\u66FC\u4EA4\u6362\u8584\u8377\u679D\u3002","\u5148\u5728\u9634\u51C9\u5904\u517B\u4E0A\u4E24\u5929\uFF0C\u518D\u6652\u592A\u9633\u3002","\u90A3\u682A\u8584\u8377\u4ECE\u8001\u5BB6\u4E00\u8DEF\u642D\u706B\u8F66\u8FC7\u6765\uFF0C\u6BD4\u5B59\u5B50\u8FD8\u5927\u4E24\u5C81\u3002"]],gl=["\u67DA\u679D","\u84DD\u7535\u8F66","\u66AE\u8272\u6865"],Xo=Mi.places.map(i=>i.name);function wi(i=p.x,e=p.z){let t=1/0,n=0;return Mi.places.forEach((s,r)=>{for(let[o,a,l,c]of s.box){let h=Ot(o-i,i-l,0)**2+Ot(a+e,-e-c,0)**2;h<t&&(t=h,n=r)}}),n}function k3(){return{day:1,visitedStalls:{},plots4:{},roomId:0,weather:0,mail:[],plots:[0,0,0],watered:0,harvest:0,visits:[],decor:0,curtain:!1,light:!0,volume:[45,18,55],mute:!1,memories:Wn.map(()=>({days:[],sent:[],gifts:[],done:!1,asked:!1,last:"",visits:0})),photos:[]}}var Pn=i=>Wn[i].name;function Et(i,e,t=[]){Zo(i,'<div class="prose">'+e+'</div><div class="tiles">'+t.map(([n],s)=>'<button data-option="'+s+'">'+n+"</button>").join("")+"</div>"),Xn.querySelectorAll("[data-option]").forEach((n,s)=>n.onclick=()=>{Kn(),t[s][1](),xn()}),Xn.scrollTop=0}function G3(){p.day++,p.holdSeason||(p.season=[0,2,3,1][Math.floor((p.day-1)/7)%4]),lM(),mM(),p.mail.forEach(i=>{!i.reply&&i.due<=p.day&&(i.reply=!0,p.memories[i.i].sent.push(i.card),we(Pn(i.i)+" \u56DE\u4FE1\u4E86 \xB7 B \u67E5\u770B",6))}),p.plots=p.plots.map(i=>i>0&&(p.watered||p.weather===1)?Mt(3,i+1):i),p.watered=0,xn()}function as(i){for(p.time+=i;p.time>=24;)p.time-=24,G3()}var Pr=["\u67DA\u5B50","\u65E7\u753B\u62A5","\u67DA\u5B50","\u9ED1\u80F6\u5531\u7247","\u6842\u82B1","\u65E7\u753B\u62A5","\u65E7\u753B\u62A5","\u8C46\u4E73\u9762\u5305","\u8C46\u4E73\u9762\u5305","\u6842\u82B1"];function V3(i){Bn("chat");let e=i.id,t=Ys[e],n=p.memories[e],s=n.days.includes(p.day);i.until=at+6,s||n.days.push(p.day);let r=n.days.length===1&&!n.last?Lm[e][5]:n.done?"\u4E0A\u56DE\u4F60\u634E\u6765\u7684"+Pr[e]+"\uFF0C\u5E2E\u4E86\u6211\u5927\u5FD9\u3002"+t[6]:n.sent.length?"\u4F60\u5BC4\u7684\u300C"+n.sent.at(-1)+"\u300D\u8FD8\u5728\u684C\u4E0A\u3002"+t[7]:n.gifts.length?"\u8FD8\u8BB0\u5F97\u4F60\u9001\u7684"+n.gifts.at(-1)+"\u3002"+t[6]:n.days.length>1?t[7]:p.weather===1?"\u5C4B\u6A90\u4E0B\u8FD8\u6709\u4F4D\u7F6E\u3002"+t[6]:p.time>18?"\u8FD9\u4E48\u665A\u4E86\uFF0C\u6162\u6162\u8D70\u554A\u3002"+t[6]:t[6];n.last&&n.days.length===1&&!n.done&&!n.gifts.length&&s&&n.ties&&(r=t[5]),e===4&&n.visits>=2&&(r="\u8FD8\u662F\u5357\u98CE\u5496\u5561\uFF1F\u6211\u8BB0\u5F97\u4F60\u7684\u676F\u5B50\u3002"+r),n.news&&(r=n.news+"\u3000"+r),n.proposal&&(r=n.proposal+"\u3000"+r),n.last=kd();let o=[["\u804A\u804A\u8FD1\u51B5",()=>{n.ties=!0,Et(Pn(e),"\u300C"+t[5]+"\u300D<br>"+["\u5DF7\u5C3E\u7684\u5899\u62C6\u4E86\uFF0C\u56DE\u5BB6\u8FD1\u4E86\u4E9B\u3002\u53EF\u6E05\u65E9\u7684\u624B\u63A8\u8F66\u58F0\u4E5F\u8FD1\u4E86\u3002","\u5370\u5237\u95F4\u79DF\u7EA6\u8981\u5230\u671F\u4E86\u3002\u6211\u4EEC\u5728\u5546\u91CF\u80FD\u4E0D\u80FD\u51E0\u5BB6\u4E00\u8D77\u7EED\u3002","\u5B69\u5B50\u653E\u5B66\u7684\u65F6\u5019\uFF0C\u6B63\u662F\u644A\u5B50\u4E0A\u6700\u5FD9\u7684\u65F6\u5019\u3002","\u642C\u8FDB\u6CB3\u8FB9\u4EE5\u540E\uFF0C\u8FD8\u662F\u8981\u8D70\u5230\u6865\u5934\u53BB\u5750\u8F66\u3002","\u770B\u89C1\u6CB3\u90A3\u8FB9\u7684\u5C0F\u5C4B\u4E86\u5417\uFF1F\u4ECE\u5BB6\u91CC\u7ED5\u8FC7\u6765\u5F97\u8FC7\u4E24\u6761\u8857\u3002","\u5B66\u6821\u79BB\u5F97\u8FD1\uFF0C\u53BB\u770B\u533B\u751F\u5C31\u8981\u8FC7\u6865\u4E86\u3002","\u9605\u8BFB\u4F1A\u6700\u8FD1\u6539\u5728\u5348\u540E\uFF0C\u9519\u5F00\u4E86\u9662\u91CC\u7EC3\u7434\u7684\u65F6\u95F4\u3002","\u540C\u4E00\u4E2A\u7AD9\u53F0\uFF0C\u6709\u4EBA\u7B49\u8F66\u4E0A\u73ED\uFF0C\u6709\u4EBA\u6536\u5DE5\u56DE\u5BB6\u3002","\u53D6\u5B8C\u8D27\u8FD8\u8981\u9001\u3002\u6700\u6015\u9047\u4E0A\u6CA1\u5199\u95E8\u724C\u7684\u5C0F\u8DEF\u3002","\u8D70\u5230\u95E8\u8BCA\u65F6\u6211\u603B\u6B47\u4E24\u6B21\uFF0C\u5E78\u597D\u6CBF\u6CB3\u7684\u51F3\u5B50\u591A\u3002"][e])}],["\u9001\u4E2A\u5C0F\u793C\u7269",()=>Oo(e)]];n.done||(n.asked?p.item[Pr[e]]?o.push(["\u634E\u6765"+Pr[e],()=>{vn(Pr[e],-1),n.done=!0,p.wallet[p.id]+=18,vn("\u8857\u574A\u5370\u8BB0"),an("wave"),Et("\u4E00\u679A\u624B\u523B\u5370\u8BB0","\u300C\u8C22\u8C22\uFF0C\u8DD1\u817F\u7684 18 C \u6536\u597D\u3002"+t[7]+"\u300D")}]):r+=" \u8FD8\u60F3\u6258\u4F60\u5E26\u4E00\u4EFD"+Pr[e]+"\u3002":o.push(["\u542C\u542C\u6709\u4EC0\u4E48\u80FD\u5E2E\u5FD9\u7684",()=>{n.asked=!0,Et(Pn(e),"\u300C"+B3[e]+"\u8DEF\u4E0A\u8981\u662F\u89C1\u5230"+Pr[e]+"\uFF0C\u80FD\u5E2E\u6211\u5E26\u4E00\u4EFD\u5417\uFF1F\u4E0D\u6025\u3002\u300D<br>\u5DF2\u8BB0\u5728 J \u624B\u8D26\u91CC\u3002")}])),Et(Pn(e)+" \xB7 "+Wn[e].job,"\u300C"+r+"\u300D",o)}function Km(i=p.id){let e=Wn[i],t=e.versions[p.mask],n=Ys[i],s=p.memories[i],r=ls.find(o=>o.id===i).o.position;Et("\u8857\u574A\u624B\u8D26 \xB7 "+e.name,"<b>"+e.job+"\u3000"+n[0]+"</b><br>"+(tl.find(o=>o.id===t.home)?.name||n[1])+" \xB7 "+e.family+" \xB7 "+t.area+" \u33A1 \xB7 \u6708\u79DF "+t.rent+" C<br>\u6B64\u523B \xB7 "+window.journey(i,p.mask,p.time*60).label+" \xB7 "+e.routine+"<br>\u7231\u597D"+n[2]+"\uFF0C\u559C\u6B22"+n[3]+"\uFF0C\u4E0D\u559C\u6B22"+n[4]+"\u3002<br>"+(s.ties?n[5]:"\u804A\u804A\u8FD1\u51B5\uFF0C\u542C\u542C\u8857\u574A\u7684\u6545\u4E8B\u3002")+"<br>"+(i===p.id?"\u4F60\u5728\u8FD9\u91CC":Xo[wi(r.x,r.z)]+" \xB7 "+(s.last?"\u4E0A\u6B21\u76F8\u89C1 "+s.last:"\u8FD8\u6CA1\u6253\u8FC7\u62DB\u547C"))+(s.asked?"<br>"+(s.done?"\u5DF2\u5E2E\u5FD9\u634E\u6765":"\u60F3\u8BF7\u4F60\u5E26\u6765")+" \xB7 "+Pr[i]:"")+(s.gifts.length?"<br>\u6536\u8FC7 "+s.gifts.join("\u3001"):"")+(s.sent.length?"<br>\u5DF2\u56DE\u4FE1 "+s.sent.length+" \u6B21":"")+(s.done||s.sent.length||s.days.length>1?"<p>"+n[7]+"</p>":""),[...Wn.map((o,a)=>[o.name+" \xB7 "+o.job,()=>Km(a)]),["\u968F\u8EAB\u888B\u4E0E\u56DE\u4FE1",()=>Oo()],["\u6807\u8BB0\u5F53\u524D\u4F4D\u7F6E \xB7 "+window.journey(i,p.mask,p.time*60).label,()=>Dr(e.name,r.x,r.z)],...i===p.id?[]:[["\u6362\u6210"+e.name+"\u6F2B\u6E38",()=>Nd(i)]]])}function H3(){let i=gl.filter(e=>p.item[e+"\u660E\u4FE1\u7247"]);Et("\u5DF7\u53E3\u90AE\u7B52",i.length?"\u6311\u4E00\u5F20\u5361\u7247\uFF0C\u518D\u9009\u6536\u4EF6\u4EBA\u3002":"\u53BB 16 \u53F7\u5DE6\u8FB9\u7684\u5370\u5237\u684C\u505A\u4E00\u5F20\u5361\u7247\u3002",i.map(e=>[e,()=>Et("\u5BC4\u51FA\u300C"+e+"\u300D","\u660E\u5929\u65E9\u6668\u6253\u5F00\u968F\u8EAB\u888B\u770B\u56DE\u4FE1\u3002",Wn.flatMap((t,n)=>n===p.id?[]:[[t.name,()=>{vn(e+"\u660E\u4FE1\u7247",-1),p.mail.push({i:n,card:e,due:p.day+1}),an("wave"),we("\u5BC4\u7ED9\u4E86"+t.name+" \xB7 \u660E\u5929\u89C1")}]]))]))}function jm(){Et("\u7A97\u8FB9\u5C0F\u5370\u574A","\u628A\u4ECA\u5929\u5370\u5728\u7EB8\u4E0A\u3002",gl.map((i,e)=>[Rd(e)+i,()=>{Bn("card"),vn(i+"\u660E\u4FE1\u7247"),an("work"),we("\u5370\u597D\u4E86 \xB7 \u5E26\u53BB\u95E8\u4E1C\u8FB9\u7684\u7EA2\u90AE\u7B52")}]))}var Nh=["\u8C46\u4E73\u9762\u5305","\u5357\u98CE\u5496\u5561","\u6842\u82B1","\u67DA\u5B50","\u65E7\u753B\u62A5","\u9ED1\u80F6\u5531\u7247","\u6C64\u9762","\u82B1\u79CD","\u8239\u575E\u5957\u9910","\u8471\u6CB9\u997C","\u624B\u51B2\u5496\u5561","\u9999\u6A59\u996D\u76D2","\u67DA\u5B50\u8336","\u9999\u7682\u888B","\u6728\u68B3","\u7682\u7247","\u4E24\u5CB8\u4E4B\u95F4"];function Oo(i=-1){let e=Nh.filter(t=>p.item[t]).map(t=>[t+" \xD7 "+p.item[t],()=>{i>=0?(vn(t,-1),p.memories[i].gifts.push(t),an("wave"),we(Pn(i)+(Ys[i][3]===t?" \u7B11\u4E86\u8D77\u6765\uFF0C\u6B63\u662F\u6700\u559C\u6B22\u7684"+t:" \u6536\u4E0B\u4E86"+t))):[0,1,3,6,8,9,10,11,12].includes(Nh.indexOf(t))?(vn(t,-1),vn("\u597D\u5473\u9053"),p.hearts[p.id].food=0,an("sip",3),we("\u6162\u6162\u4EAB\u7528\u4E86\u4E00\u4EFD"+t)):t==="\u82B1\u79CD"?we("\u5230\u679C\u56ED\u82B1\u5E8A\u64AD\u79CD"):Nh.indexOf(t)>12?we(t==="\u4E24\u5CB8\u4E4B\u95F4"?"\u56DE\u5BB6\u6309 I \u9605\u8BFB\u3002":"\u53EF\u4EE5\u628A\u5B83\u4F5C\u4E3A\u4E00\u4EF6\u5C0F\u793C\u7269\u3002"):!p.inRoom||p.roomId?we("\u56DE 16 \u53F7\u53EF\u4EE5\u9648\u5217\u8FD9\u4EF6\u7269\u54C1"):(p.decor=Nh.indexOf(t),we("\u6362\u597D\u4E86\u684C\u9762\u9648\u5217"))}]);Et(i<0?"\u968F\u8EAB\u888B \xB7 \u7B2C "+p.day+" \u5929":"\u8D60\u7ED9"+Pn(i),i>=0?"\u9009\u4E00\u4EFD\u793C\u7269\u9001\u51FA\u53BB\u3002":(Object.entries(p.item).filter(([t,n])=>n).map(([t,n])=>t+" \xD7 "+n).join("\u3000")||"\u53E3\u888B\u8F7B\u8F7B\u7684\u3002")+"<p>\u70B9\u5546\u54C1\u4EAB\u7528\uFF0C\u6216\u5728\u81EA\u5DF1\u5BB6\u4E2D\u9648\u5217\u3002\u5DF2\u62CD\u7167 "+p.photos.length+" \u6B21\u3002</p>"+Object.entries(p.plots4).map(([t,n])=>'<p class="stamp">'+lu[t][0]+" \xB7 "+(n.reply||"\u660E\u5929\u518D\u6765\u770B")+"</p>").join("")+"<b>\u90AE\u518C</b>"+p.mail.slice().reverse().map(t=>'<p class="stamp">'+Rd(gl.indexOf(t.card))+t.card+" \xB7 "+Pn(t.i)+"<br>"+(t.reply?["\u7EB8\u4E0A\u7684\u53F6\u5B50\uFF0C\u6211\u62FF\u6765\u505A\u4E86\u4E66\u7B7E\u3002","\u8FD9\u8F86\u5C0F\u8F66\u8BA9\u6211\u60F3\u8D77\u6BCF\u5929\u8D76\u7684\u65E9\u73ED\u3002","\u90A3\u5929\u6865\u4E0A\u7684\u5149\uFF0C\u771F\u7684\u548C\u4F60\u5370\u7684\u4E00\u6837\u3002"][gl.indexOf(t.card)]+Ys[t.i][7]:"\u6295\u9012\u4E2D \xB7 \u7B2C "+t.due+" \u5929\u56DE\u4FE1")+"</p>").join(""),e)}var W3=["\u8FDB\u95E8\u662F\u8BB8\u6E14\u7684\u5957\u8272\u5370\u5237\u684C\u3002\u8FD9\u91CC\u80FD\u7761\u5230\u660E\u5929\uFF0C\u6574\u7406\u6765\u4FE1\uFF0C\u6309 I \u5E03\u7F6E\u623F\u95F4\u3002","\u97E9\u6885\u628A\u82B1\u76C6\u632A\u5230\u7A97\u65C1\uFF0C\u7ED9\u5230\u5BB6\u590D\u8BCA\u7684\u4EBA\u7559\u4E86\u8FC7\u9053\u3002","\u5C0F\u6797\u7684\u4E0A\u94FA\u4E34\u7740\u9001\u8D27\u8DEF\u7EBF\u56FE\uFF0C\u8FDB\u95E8\u8BB0\u5F97\u653E\u8F7B\u811A\u6B65\u3002","\u5468\u5C91\u628A\u4E24\u628A\u6905\u5B50\u671D\u5411\u540C\u4E00\u5F20\u5531\u7247\uFF0C\u7A97\u5916\u5C31\u662F\u6C34\u3002","\u6E05\u65E9\u9001\u6765\u7684\u8C46\u4E73\u9762\u5305\uFF0C\u53E6\u6709\u82B1\u79CD\u3001\u65E7\u753B\u62A5\u3002\u8FD9\u91CC\u4E5F\u6536\u897F\u57E0\u7684\u5305\u88F9\u3002","\u95FB\u9752\u4E0B\u591C\u73ED\u540E\u62C9\u8D77\u5E18\u5B50\uFF0C\u7167\u7247\u53EA\u80FD\u7B49\u508D\u665A\u518D\u6652\u3002","\u9646\u5C9A\u628A\u679C\u9171\u74F6\u548C\u5B69\u5B50\u7684\u753B\u6536\u5728\u540C\u4E00\u5F20\u684C\u4E0A\u3002","\u4F4F\u6237\u7B49\u5230\u66F4\u65B0\u653F\u7B56\u751F\u6548\u624D\u62FF\u5230\u8FD9\u91CC\u7684\u95E8\u5361\u3002","\u79C1\u5BB6\u5EAD\u56ED\u91CC\u7684\u7B2C\u4E8C\u95F4\u8D77\u5C45\u5BA4\uFF0C\u9002\u5408\u542C\u4E00\u6574\u9762\u5531\u7247\u3002","\u7530\u79BE\u628A\u8BD5\u505A\u70D8\u7119\u7528\u7684\u5668\u76BF\u5E26\u56DE\u4E86\u5357\u5CB8\u3002","\u5B89\u5B81\u4E00\u5BB6\u5171\u7528\u996D\u684C\uFF0C\u5403\u5B8C\u996D\u624D\u8F6E\u5230\u5C0F\u753B\u5BB6\u3002","\u9648\u8DEF\u7684\u8BFB\u7269\u6709\u51E0\u672C\u662F\u4ECE\u65E7\u4E66\u5C4B\u6362\u6765\u7684\u3002","\u6C99\u66FC\u7761\u4E0B\u94FA\uFF0C\u79BB\u660E\u65E9\u4EA4\u63A5\u7684\u8D27\u7BB1\u8FD1\u3002","\u96E8\u5929\u7EA6\u5728\u6709\u9876\u7684\u95E8\u5385\u78B0\u5934\uFF0C\u4E0D\u5FC5\u6253\u4F1E\u3002","\u9662\u91CC\u6536\u4EF6\u540E\u53EF\u4EE5\u5728\u95E8\u5385\u7B49\u90BB\u5C45\u4E00\u8D77\u4E0A\u697C\u3002","\u8349\u576A\u540E\u9762\u7684\u95E8\u5ECA\uFF0C\u662F\u5DE5\u5177\u548C\u5BA2\u4EBA\u8FDB\u5C4B\u524D\u7684\u7B2C\u4E00\u7AD9\u3002","\u7384\u5173\u5C0F\uFF0C\u9001\u6765\u7684\u7BB1\u5B50\u8981\u9760\u8FB9\u645E\u3002","\u6A71\u7A97\u91CC\u7684\u9762\u5305\u6309\u7089\u6B21\u8865\u8D27\uFF0C\u6CBF\u8857\u80FD\u671B\u89C1\u8FC7\u8DEF\u7684\u7535\u8F66\u3002","\u644A\u4E3B\u5C06\u5907\u6599\u7559\u5728\u5C4B\u91CC\uFF0C\u5916\u9762\u7684\u706F\u4E32\u5165\u591C\u624D\u597D\u770B\u3002","\u95EE\u8BCA\u53F0\u53EF\u4EE5\u9886\u53D6\u6025\u6551\u7528\u54C1\u3002","\u9986\u5185\u501F\u9605\u300A\u4E24\u5CB8\u4E4B\u95F4\u300B\uFF0C\u8FD8\u53EF\u4EE5\u5728\u5BB6\u8BFB\u3002","\u5148\u9886\u4E00\u4EF6\u5305\u88F9\uFF0C\u518D\u9001\u5230\u65E9\u5B89\u4FBF\u5229\u5E97\u3002","\u5728\u5171\u4EAB\u5DE5\u4F4D\u63A5\u534A\u5C0F\u65F6\u7684\u4E34\u5DE5\uFF0C\u7559\u610F\u65F6\u95F4\u3002","\u65E7\u7EC7\u673A\u65C1\u7684\u5DE5\u4F5C\u5BA4\u5F00\u653E\u5F81\u5370\u548C\u660E\u4FE1\u7247\u5236\u4F5C\u3002","\u65E7\u753B\u62A5\u3001\u9ED1\u80F6\u548C\u7EED\u7EA6\u7684\u6D88\u606F\u90FD\u5728\u67DC\u53F0\uFF0C\u95E8\u524D\u6709\u6362\u4E66\u7BB1\u3002","\u751F\u9C9C\u67B6\u6311\u67DA\u5B50\uFF0C\u65C1\u8FB9\u8FD8\u5907\u6709\u82B1\u79CD\u3002","\u540E\u7A97\u5C31\u662F\u4F4F\u5BB6\uFF0C\u665A\u4E9B\u65F6\u5019\u4F1A\u6536\u8D77\u673A\u5668\u3002","\u82B1\u820D\u7684\u74F6\u82B1\u548C\u79CD\u5B50\u90FD\u80FD\u5E26\u56DE\u5BB6\u3002","\u95E8\u5E18\u540E\u662F\u5355\u4EBA\u4F4D\uFF0C\u8D76\u65F6\u95F4\u5C31\u5E26\u4E00\u5757\u8471\u6CB9\u997C\u3002","\u5C0F\u96EA\u7ED9\u591C\u73ED\u5BA2\u7559\u4E86\u9760\u7A97\u7684\u8F6C\u6905\uFF0C\u6362\u9886\u5DFE\u8981\u4E00\u523B\u949F\u3002","\u96E8\u5929\u628A\u5916\u8863\u9001\u8FDB\u6EDA\u7B52\uFF0C\u7B49\u534A\u5C0F\u65F6\u518D\u53D6\u3002"];function Cd(i,e,t){return i.code+" "+e+(i.code==="B2"&&e==="\u4E1C\u57E0"?t<40?" \xB7 \u5F80\u6F6E\u95E8":" \xB7 \u5F80\u6298\u8FD4\u70B9":"")}function X3(i,e,t){let n=Ft.findIndex(a=>a[0]===i),s=Zi.find(a=>a[2]===i),r=Br[n];if(n>=0)return W3[n]+(r?.open!=null?"\u3000\u8425\u4E1A "+r.open+"\u2013"+r.end+" \u65F6":"");if(s)return s[3]+"\u3000\u5230\u8BBF "+s[5]+"\u2013"+s[6]+" \u65F6";let o=Wn.findIndex((a,l)=>Pn(l)===i);if(o>=0)return Ys[o][1]+" \xB7 "+Ys[o][2]+"\u3002\u6B63\u5728"+p.hearts[o].what+"\uFF0C\u53EA\u6807\u8BB0\u6B64\u523B\u7684\u4F4D\u7F6E\u3002";for(let a of Ni)for(let[l,c]of a.stops.entries())if(c[2]&&i===Cd(a,c[2],c[3])){if(a.code==="T1")return"\u67DA\u706F\u7EBF \xB7 "+c[2]+"\u3002"+(l===0?"\u5411\u4E1C\u53D1\u5F80\u8054\u6392\u3002":l===4?"\u6298\u8FD4\u6F6E\u95E8\u3002":"\u4E1C\u897F\u53CC\u5411\u505C\u9760\uFF0C\u5F80\u4E1C\u662F"+a.stops[l+1][2]+"\uFF0C\u5F80\u897F\u662F"+a.stops[l-1][2]+"\u3002");let h=a.stops.slice(l+1).concat(a.stops.slice(0,l)).find(u=>u[2]);return a.name+" \xB7 "+c[2]+"\uFF0C\u4E0B\u4E00\u7AD9"+h[2]+"\u3002\u5728\u7AD9\u70B9\u6309 E \u5019\u4E58\u3002"}return i.startsWith("M1")?(e<0?"\u897F\u53E3\u901A\u5411\u7AD9\u5385\u897F\u4FA7\u3002":"\u516C\u56ED\u5165\u53E3\u901A\u5411\u7AD9\u5385\u4E1C\u4FA7\u3002")+"\u5230\u7AD9\u5385\u4E2D\u90E8\u518D\u4E0B\u7AD9\u53F0\uFF0C\u4E1C\u90CA\u968F\u8F66\u6298\u8FD4\u3002":{\u6652\u84DD\u5ECA\u897F\u9636:"\u6CBF\u5761\u5411\u4E1C\u4E0A\u5230\u6652\u5E03\u67B6\uFF0C\u53EF\u6B65\u884C\u8FC7\u8857\u3002",\u6652\u84DD\u5ECA\u4E1C\u68AF:"\u4ECE\u5C0F\u5DF7\u8FD9\u4E00\u7AEF\u4E0A\u5ECA\uFF0C\u671D\u897F\u770B\u949F\u3002",\u65E7\u8F68\u9AD8\u53F0:"\u9760\u8FD1\u65E7\u4ED3\u5E93\u7684\u94C1\u8DEF\u9057\u8FF9\uFF0C\u9002\u5408\u4FEF\u77B0\u5382\u533A\u3002",\u4E95\u5DF7\u82B1\u5E8A:"\u4ECE\u5E97\u91CC\u5E26\u79CD\u5B50\u6765\uFF0C\u79CD\u4E0B\u540E\u8BB0\u5F97\u6D47\u6C34\u3002",\u7EA2\u90AE\u7B52:"\u628A\u5370\u597D\u7684\u7247\u5B50\u5BC4\u51FA\uFF0C\u9694\u65E5\u7FFB\u5F00\u968F\u8EAB\u888B\u3002",\u67DA\u5B50\u6811:"\u679D\u5934\u7684\u679C\u5B50\u6BCF\u5929\u53EA\u6458\u4E00\u9897\u3002",\u8857\u8FB9\u82B1\u644A:"\u82B1\u79CD\u5C31\u5728\u8DEF\u65C1\u7684\u5C0F\u644A\u3002",\u591C\u5E02:"\u706F\u4E0B\u8BAE\u4E8B\u7C3F Y \u8BB0\u5F55\u644A\u8D29\u548C\u697C\u4E0A\u5C45\u6C11\u7684\u5546\u91CF\u3002",\u6478\u6478\u67DA\u76AE:"\u5DF7\u53E3\u7684\u732B\u613F\u610F\u8BA9\u719F\u4EBA\u6478\u6478\u5934\u3002",\u5750\u5728\u6811\u4E0B:"\u6811\u836B\u91CC\u6709\u80FD\u6B47\u811A\u770B\u6CB3\u7684\u957F\u6905\u3002","\u897F\u57E0 \xB7 \u8239\u5DE5\u7076":"\u8FC7\u78C5\u540E\u5728\u7076\u8FB9\u542C\u6362\u73ED\u7684\u6D88\u606F\u3002"}[i]||i+"\u5165\u53E3\uFF0C\u6309 E \u524D\u5F80"+(e<0?"\u5730\u4E0B\u5355\u8F66\u5E93\u3002":"\u84C4\u6C34\u5ECA\u3002")}var Qm=[[40,"pages","\u534A\u9875\u65E7\u4E66\u5C4B",9,8,9,21,de,"\u65E7\u753B\u62A5",7,"\u8001\u4E66\u5E97\u8981\u7EED\u79DF\uFF0C\u697C\u4E0A\u4E0D\u65B9\u4FBF\u518D\u5F00\u591C\u8BFB\u3002\u4E66\u9875\u91CC\u7684\u5370\u7AE0\uFF0C\u90FD\u662F\u90BB\u5C45\u523B\u7684\u3002"],[44,"grocer","\u5317\u82D1\u751F\u9C9C\u8D85\u5E02",12,10,6,22,jt,"\u67DA\u5B50",3,"\u665A\u73ED\u6253\u6298\u524D\u5148\u628A\u78B0\u4F24\u7684\u67DA\u5B50\u6311\u51FA\u6765\uFF0C\u7559\u4F5C\u679C\u9171\u3002"],[15,"roast","\u5357\u98CE\u5496\u5561",8,8,7,20,ie,"\u5357\u98CE\u5496\u5561",12,"\u540E\u7A97\u5BF9\u7740\u4E8C\u697C\u7684\u4F4F\u6237\uFF0C\u508D\u665A\u53EA\u7528\u624B\u6447\u78E8\u8C46\u673A\u3002"],[115,"blooms","\u82B1\u820D",9,8,9,18,rt,"\u6842\u82B1",5,"\u9000\u4E0B\u6765\u7684\u73BB\u7483\u7F50\u6D17\u5E72\u51C0\uFF0C\u63D2\u679D\u6BD4\u82B1\u74F6\u7A33\u3002"],[19,"noodle","\u4E24\u5206\u9762\u94FA",8,7.5,5,15,hn,"\u6C64\u9762",8,"\u65E9\u5E02\u6536\u644A\u524D\u591A\u716E\u4E00\u9505\u6C64\uFF0C\u7ED9\u591C\u73ED\u5DE5\u4EBA\u7559\u7740\u3002"]];Qm.push([9,"barber","\u5C0F\u96EA\u7406\u53D1",8,7,8,20,rt,"\u6728\u68B3",4,"\u8F6C\u6905\u4E0B\u9762\u6709\u4E00\u9053\u78E8\u767D\u7684\u5706\uFF0C\u662F\u5C0F\u96EA\u7684\u5E08\u5085\u7559\u4E0B\u7684\u3002"],[29,"wash","\u663C\u591C\u6D17\u8863",8,7,0,24,ie,"\u7682\u7247",2,"\u6700\u540E\u4E00\u9505\u7559\u7ED9\u7801\u5934\u4E0B\u73ED\u7684\u4EBA\uFF0C\u8BA4\u51C6\u84DD\u8272\u7684\u7BEE\u5B50\u3002"]);var Gh=new Map(Qm.map(([i,e,t,n,s,r,o,a,l,c,h])=>[i,{id:e,name:t,w:n,d:s,open:r,end:o,accent:a,goods:l,cost:c,text:h,type:"shop"}])),Id=[];function q3(i,e,t,n,s,r){C(i,s,e,.58,t,n,1.12,.92,.08,"wood"),r(e,t,n,.96),C(i,tt,e,1.16,t,n+.14,.14,1,.055),C(i,ge,e-.53,1.42,t,.69,.44,.26,.084),L(i,Jt,e-.53,1.44,t+.137,.53,.26,.025);for(let o of[-1,1])V(i,X,e+.36+o*.14,1.37,t,.21,.34,.94)}function Hf(i,e,t,n,s){V(i,ze,e,.49,t,.15,.91),V(i,X,e,.94,t,1.16,.095),s(e,t,1.18,1.18);for(let r of[-1,1]){let o=e+r*.96;C(i,n,o,.47,t,.64,.15,.64,.062);for(let a of[-1,1])V(i,de,o,.26,t+.22*a,.09,.47);C(i,n,o+r*.28,.73,t,.11,.67,.64),V(i,n,e+r*.25,1.12,t,.24,.24),s(o,t,.64,.65)}}function Y3(i,e,t,n,s,r){let{id:o,accent:a}=e,l=o==="grocer"?3:o==="pages"?-1.5:0,c=-n+1.96;if(q3(i,l,c,3.32,a,s),Qt(i,e.name,l,.78,c+.5,2.25,.48),o==="barber"||o==="wash"){let h=o==="barber";for(let u of[-1,1]){let f=k(i,u*3.26,.075,.02,-u*Ne/2);for(let d of[-1,1]){let x=d*1.24;if(h){C(f,de,x,1.93,-.44,1.55,1.86,.15,.06,"wood"),C(f,mt,x,1.93,-.32,1.38,1.67,.09,.041,"glass"),L(f,Ue,x,1.08,-.11,1.76,.12,.71);for(let _=0;_<3;_++)V(f,[rt,ie,wt][_],x-.54+_*.26,1.28,.07,.19,.29,.78);V(f,ge,x,.14,1.24,.82,.22),V(f,de,x,.41,1.24,.21,.52),C(f,a,x,.62,1.24,.94,.28,.92,.126,"felt"),C(f,a,x,.99,1.61,.94,.86,.31,.131,"felt");for(let _ of[-1,1])C(f,ze,x+_*.47,.81,1.23,.14,.27,.86,.057);s(u*2.02,d*1.24,1.22,1.1)}else for(let _ of[0,1]){let m=.68+1.34*_;C(f,wt,x,m,0,1.7,1.32,1.11,.114),C(f,ie,x+.4,m+.48,.57,.59,.17,.06),ee(f,ge,x,m-.07,.58,.9,.9,.17,"glass"),Yt(f,mt,x,m-.07,.62,.45,.074);for(let g of[-1,1])ee(f,g>0?rt:en,x+.12*g,m-.2,.669,.38,.24,.06)}s(3.25*u,d*1.24,1.23,1.74)}if(!h){C(f,Ue,0,.57,1.29,2.28,1.08,1.04,.11,"wood"),s(u*1.96,0,1.18,2.34);for(let d=0;d<4;d++)C(f,d%2?Jt:wt,.43,1.19+d*.15,1.32,.92,.15,.76,.07,"felt");vi(f,-.51,1.11,1.31,ie)}}}else if(o==="pages"){Qt(i,"\u7EED\u79DF\u5546\u8BAE\u4E2D",-1.87,1.57,c+.39,1.12,.49),Qt(i,"\u591C\u8BFB\u6539\u671F",-3.42,2.4,-n+.37,1.06,.6);for(let h=0;h<3;h++)r(t-1,-n+.69+h*2.5,!0),id(i,-t+1,-.66+h*1.75,s);vi(i,-2,.15,1,a,1),L(i,12089161,.92,.103,1.6,2.77,.024,2.1,"felt"),C(i,ie,1.82,.53,1.62,1.57,.83,.89,.184),C(i,ie,1.82,1.07,1.24,1.57,.9,.3,.126),s(1.82,1.63,1.6,1.1)}else if(o==="grocer"){for(let h=0;h<4;h++)r(-4.93+1.88*h,-n+.49,!1);for(let h of[-4.55,-2.1,2.07,4.56]){C(i,de,h,.51,1,1.49,.81,4.44,.09);for(let u=0;u<5;u++)vi(i,h,.91,-.61+.81*u,[Ye,Pe,Jt,rt,zt][u]);s(h,1,1.49,4.44)}for(let h of[-4,-2])C(i,mt,h,1.43,-n+1.8,1.81,2.7,.86,.13,"glass"),s(h,-n+1.8,1.81,.86)}else if(o==="blooms"){for(let h of[-1,1])for(let u=0;u<3;u++){let f=h*(t-.97),d=-2.1+1.89*u;V(i,de,f,.39,d,1.5,.69),s(f,d,1.6,1.6);for(let x=0;x<3;x++)gn(i,f+.46*$(x*2.1),.735,d+.46*He(x*2.1),.69,[Ue,ie,rt][x])}for(let h=-2;h<=2;h++)ri(i,h*1.46,2.89,.6,.32);vi(i,-1.85,.08,2.52,zt)}else if(o==="roast"){for(let h of[-1,1])Hf(i,h*2.02,.33,a,s);Hf(i,-1.81,2.65,e1,s);for(let h of[-1,1]){C(i,ze,h*2.86,1,-3.12,1.61,1.83,.91,.13),s(h*2.86,-3.12,1.61,.91);for(let u of[-1,1])V(i,Ue,h*2.86+u*.35,2.26,-3.12,.53,.77,1.15)}Yt(i,X,2.78,2.2,1.12,.71,.045,!0);for(let h of[-1,1])et(i,de,[2.78+h*.69,2.2,1.12],[2.78+h*.69,3.18,1.12],.04)}else{C(i,Ue,-2.19,.92,.29,.68,1.74,4.36,.08,"wood"),s(-2.19,.29,.68,4.36);for(let h=-1;h<=1;h++){let u=.36+1.43*h;V(i,hn,-1.31,.44,u,.61,.81),s(-1.31,u,.59,.59),V(i,wt,-2.19,2,u,.37,.29,1.53),V(i,13859625,-2.19,2.15,u,.49,.02);for(let f of[-1,1])et(i,de,[-2.2,.01+2,u],[-2+.066*f,2.62,u],.031)}Hf(i,1.98,1.86,a,s);for(let h=0;h<4;h++)L(i,h%2?X:a,1.09+h*.54,2.73,-.91,.51,.84,.07,"felt")}return[l,c-.97]}var e1=13333815;function cm(i,e,t,n,s){let r=Ur(i,(t+3)%10),o=Ur(i,(t+1)%10);Ht(r,n,.09,s),Ht(o,n+.74,.09,s+1.96),o.rotation.y=Ne,Id.push({k:t,s:e,host:r,client:o})}function Z3(i,e){let{item:t}=p,n=p.time>=(e.open??0)&&p.time<(e.end??24),s=[];if(n&&["barber","wash"].includes(e.id)){let r=e.id==="wash",o=r?3:8;s.push([(r?"\u6D17\u6652\u5916\u8863 \xB7 \u534A\u5C0F\u65F6":"\u6362\u9886\u5DFE \xB7 \u4E00\u523B\u949F")+" \xB7 "+o+" C",()=>{if(p.wallet[p.id]<o)return we("\u96F6\u94B1\u4E0D\u591F\u4E86\u3002");p.wallet[p.id]-=o,as(r?.5:.25),r?(p.washDay=p.day,p.hearts[p.id].rest=.1,vn("\u9999\u7682\u888B")):p.ribbon=!p.ribbon,we(r?"\u6D17\u597D\u4E86\uFF0C\u8863\u888B\u91CC\u8FD8\u7559\u7740\u4E00\u679A\u9999\u7682\u888B\u3002":"\u4ECA\u5929\u6362\u4E2A\u6837\u5B50\u3002"),Bn("shop")}])}return e.goods&&n&&s.push(["\u8DDF\u5E97\u4E3B\u804A\u804A",()=>{p.memories[(i+3)%10].visits++,an("talk"),we(e.text,7)}],["\u6D4F\u89C8\u5F53\u65E5\u8D27\u67B6",()=>yl(e.name,e.open,e.end,[e.goods,e.cost],...{grocer:[["\u82B1\u79CD",2],["\u8C46\u4E73\u9762\u5305",5]],pages:[["\u9ED1\u80F6\u5531\u7247",24]],blooms:[["\u82B1\u79CD",2]],noodle:[["\u8471\u6CB9\u997C",4]],roast:[["\u8C46\u4E73\u9762\u5305",5]]}[e.id]||[["\u67DA\u5B50",3]])]),["pages","print","shop"].includes(e.id)&&s.push(["\u95EE\u95EE\u8857\u574A\u8FD1\u51B5",()=>u1({pages:0,print:1,shop:2}[e.id])]),["pages","roast","noodle"].includes(e.id)&&s.push(["\u5750\u4E0B\u6765\u6B47\u4E00\u4F1A\u513F",()=>{AM(i)}]),s}function $3(i,e,t,n){let r={north:1,east:1,studio:2,west:1,villa:3,commons:4,court:2,strand:4,SG:4,CN:4,US:3,JP:1}[e];if(!r||au[Ft.findIndex((a,l)=>Br[l]?.id===e)]>=0)return;let o=k(i,t-.19,1.98,-.32,-Ne/2);for(let a=0;a<r;a++){let l=k(o,(a-(r-1)/2)*.71,a%2*.12,0);L(l,de,0,0,0,.66,.83,.09),L(l,tt,0,0,.06,.58,.74,.05),L(l,[ie,en,Ye,zt][a],0,-.11,.097,.48,.39,.018),ee(l,Pe,.1,.16,.103,.18,.18,.023)}r===1&&Co(k(i,-t+.28,0,0,Ne/2),0,2.78,0,2)}var Ft=[["\u8BB8\u6E14 \xB7 16 \u53F7\u5370\u5237\u95F4",1.6,-1,1.9,2.42],["\u97E9\u6885 \xB7 12 \u53F7\u82B1\u623F",11.46,-4,3,3],["\u5C0F\u6797 \xB7 27 \u53F7\u5408\u79DF\u95F4",-33,-1.37,2.22,2.56],["\u5468\u5C91 \xB7 8 \u53F7\u542C\u6F6E\u5385",12,29.4,4.72,3.79]],Si=[],td=[],t1=[],nd=new Ga(16760689,6,7);function J3(){let i=k(Xi);for(let n of Xi.children.slice())n!==i&&i.add(n);Si.push({o:i,blocks:Cm.slice(),walls:_l.slice()});for(let n=1;n<=3;n++){let[s,r,o,a,l]=Ft[n],c=k(Xi),h=k(c),u=[],f=[],d=(_,m,g,y)=>f.push([_-g/2,m-y/2,_+g/2,m+y/2]),x=[0,7970678,4422532,9130310][n];C(h,ze,0,-.105,0,2*a+.4,.22,2*l+.4,.06);for(let _=0;_<18;_++)C(h,Vt(n===3?12749926:Ue,.93+sn(.09)),0,.01,l*((_+.5)/9-1),2*a,.083,l/9-.008,0,"wood");for(let _ of[-1,1])for(let m of[0,1]){let g=k(c,m?_*(a+.08):0,0,m?0:_*(l+.08),m?-_*Ne/2:_===1?Ne:0),y=m?l:a;u.push({o:g,x:m?_:0,z:m?0:_}),C(g,m?X:n===2?11849419:16176800,0,1.65,0,y*2+.29,3.28,.158,.065,"plaster");for(let S of[.16,3.19])C(g,ze,0,S,.1,y*2+.26,.14,.105,.02,"wood");if(!m&&_===1)su(g,0,0,x,["","12","27","8"][n]);else if(!m||_<0){iu(g,0,1.94,.091,y*1.18,1.89,x,2);for(let S of[-1,1])for(let M=0;M<5;M++)C(g,M%2?tt:x,S*(.63*y+M*.091),1.877,.32+M%2*.05,.148,2.29,.08,.04,"felt")}else for(let S of[-1,0,1])C(g,ze,S,2,.14,.86,.96,.1,.05),C(g,wt,S,2,.2,.78,.88,.06),C(g,mt,S,2,.24,.66,.68,.03),ee(g,Pe,S+.09,2.1,.27,.23,.23,.04),ee(g,jt,S,1.81,.27,.67,.27,.048);Yh(g)}C(h,x,0,.064,.226,a*1.07,.036,l*1.181,.07,"felt");for(let _ of[-1,1])for(let m=0;m<3;m++)C(h,tt,0,.09,.226+_*(l*.51-m*.104),a,.016,.043,0);if(n===1){for(let _=0;_<6;_++)gn(h,-2.48+_*.968,.65,-l+.6,.66,[hn,mt,wt][_%3]),C(h,de,-2.48+_*.968,.36,-l+.6,.94,.58,.8,.043,"wood");d(0,-l+.6,5.85,.88);for(let _ of[-1,1])C(h,Ue,_*1.8,.4,.74,1.14,.69,1.46,.1,"wood"),C(h,jt,_*1.8,.778,.74,1.117,.18,1.36,.082,"felt"),C(h,x,_*2.23,1.03,.74,.3,1.06,1.41,.12,"felt"),d(_*1.8,.74,1.23,1.48);V(h,de,0,.37,.39,1.22,.63,1,"wood"),d(0,.39,1.2,1.2);for(let _ of[-.33,0,.33])V(h,wt,_,.8,.39,.21,.214,.95);ee(h,ie,.1,.847,.048,.413,.36,.416),Yt(h,ie,.294,.87,.079,.118,.024)}else if(n===2){for(let m of[0,1]){let g=.56+1.31*m;C(h,ze,-1.51,g,-.68,1.236,.166,2.76,.04,"wood"),C(h,m?mt:hn,-1.51,g+.159,-.46,1.18,.21,2.18,.082,"felt"),C(h,wt,-1.51,g+.187,-1.69,1,.232,.55,.09,"felt");for(let y of[-1,1])C(h,Ue,-1.51+y*.6,1.19,-.68+(m?1:-1)*1.34,.1,2.4,.1,.021)}d(-1.5,-.68,1.34,2.84);let _=Fr(h);Ht(_,1.636,.089,.5),d(1.63,.5,.83,2.11);for(let m=0;m<3;m++)C(h,m===2?Pe:Ue,1.52,m*.47+.307,-1.744,1,.46,.81,.04),C(h,wt,1.52,m*.47+.307,-1.31,.59,.19,.05);d(1.52,-1.74,1.01,.862),Yt(h,ge,0,2.36,-l+.4,.402,.047)}else{for(let _ of[-1,0,1])C(h,12617046,_*1.43,.434,1.49,1.45,.736,1.374,.146,"felt"),C(h,tt,_*1.43,1,2,1.43,1.04,.448,.167,"felt"),C(h,x,_*1.43,.97,1.61,.71,.65,.26,.12,"felt").rotation.z=_*.34;d(0,1.5,4.48,1.51);for(let _ of[-1,1]){C(h,ge,_*2,1,-l+.65,.87,1.9,.84,.062);for(let m of[.65,1.38])V(h,ze,_*2,m,-l+1.083,.56,.09).rotation.x=Ne/2,ee(h,ge,_*2,m,-l+1.15,.33,.33,.077)}C(h,de,0,.546,-l+.684,3.22,1.06,.85,.074,"wood"),d(0,-l+.684,5,.94),V(h,ge,0,1.108,-l+.684,.743,.052),V(h,Pe,0,1.145,-l+.684,.22,.036);for(let _=0;_<17;_++)C(h,on([rt,X,Jt,en]),-1.41+.049*_,1.41,-l+.564,.044,.67,.55,0);for(let _ of[-1,1])gn(h,_*3.56,.09,-2,1.38)}Yh(h),Si.push({o:c,blocks:f,walls:u}),Cn(r,o,"\u62DC\u8BBF "+s,()=>ko(!0,n),2.08)}Xi.add(nd),Ht(nd,0,2.58,-.5);let e=k(i,1.58,1.268,1.482);for(let n of[2,4,5]){let s=k(e);if(td.push([n,s]),n===2)gn(s,0,0,0,.357);else if(n===4)for(let r=0;r<4;r++)C(s,r%2?rt:X,0,r*.049,0,.35,.046,.386);else V(s,ge,0,.045,0,.379,.07),V(s,Ye,0,.086,0,.113,.026)}for(let n=0;n<5;n++){let s=k(i,-1.54+n*.49,1.018,-2.211);C(s,wt,0,0,0,.414,.289,.02),ee(s,[ie,rt,Ue][n%3],0,0,.022,.193,.19,.024),td.push([-n-1,s])}let t=k(Bt,-145,.099+Mn(-145,-50),-50);C(t,de,0,.1,0,3.08,.18,1.16,.061,"wood"),C(t,ze,0,.188,0,2.93,.06,1.042,.025),Xt(-145,-50,3.08,1.16);for(let n of[-1,0,1]){let s=k(t,n,.2,0);t1.push(s);for(let r=0;r<5;r++){let o=sn(.32),a=sn(.31);V(s,zt,o,.27,a,.04,.55);for(let l=0;l<6;l++)ee(s,n===0?rt:Pe,o+.11*He(l*Ne/3),.54+.11*$(l*Ne/3),a,.181,.16,.11);ee(s,wt,o,.54,a+.05,.134)}}Cn(-145,-50,"\u7167\u6599\u82B1\u5E8A",j3,2.11),Cn(-145,-55,"\u6458\u4E00\u679A\u67DA\u5B50",()=>{if(p.harvest===p.day)return we("\u4ECA\u5929\u7559\u4E9B\u7ED9\u522B\u4EBA\u5427");p.harvest=p.day,vn("\u67DA\u5B50"),an("work"),we("\u4E00\u679A\u67DA\u5B50 \xB7 \u53EF\u4EE5\u9001\u7ED9\u9646\u5C9A")},1.37)}function K3(){Si[p.roomId]||rM(p.roomId),Si.forEach((i,e)=>i&&(i.o.visible=e===p.roomId)),_l=Si[p.roomId].walls,p.inRoom&&Po(p.roomId)}function j3(){let i=p.plots.filter(Boolean).length;Et("\u679C\u56ED \xB7 \u82B1\u5E8A",i+" / 3 \u5DF2\u79CD\u4E0B \xB7 "+(p.watered?"\u6D47\u8FC7\u6C34\u4E86":"\u6D47\u6C34\u6216\u4E0B\u96E8\u540E\uFF0C\u9694\u5929\u957F\u9AD8\u3002\u4E24\u665A\u540E\u53EF\u6536\u83B7\u3002"),[["\u79CD\u4E00\u682A",()=>{if(i===3||!p.item.\u82B1\u79CD)return we("\u9700\u8981\u7A7A\u4F4D\u4E0E\u82B1\u79CD \xB7 \u53BB\u4FBF\u5229\u5E97\u770B\u770B");p.plots[p.plots.indexOf(0)]=1,vn("\u82B1\u79CD",-1),an("work")}],["\u6D47\u6C34",()=>{p.watered=1,an("work"),we("\u571F\u58E4\u6E7F\u6DA6\u4E86")}],["\u6458\u6842\u82B1",()=>{let e=p.plots.indexOf(3);if(e<0)return we("\u518D\u7B49\u51E0\u5929");vn("\u6842\u82B1"),p.plots[e]=0,we("\u6536\u83B7\u4E86\u6842\u82B1")}]])}function Q3(){let i=p.roomId;if(!p.inRoom){t1.forEach((e,t)=>{e.visible=!!p.plots[t],e.scale.setScalar(p.plots[t]/3)});return}for(let e of Id)e.k===i&&(e.host.visible=!e.s.goods||p.time>=e.s.open&&p.time<e.s.end,e.client.visible=e.host.visible&&En(e.client.position)>1.05,e.host.act(at,0,.033,$(at)>0?"work":"talk"),e.client.act(at,0,.033,$(at)>0?"talk":"shop"));td.forEach(([e,t])=>t.visible=e<0?p.mail.filter(n=>n.reply).length>=-e:p.decor===e),vd.forEach((e,t)=>{e.scale.x=p.curtain?2.39:1,e.position.x=-.5+(t?1:-1)*(p.curtain?.53:.903)}),nd.intensity=p.light?5:0}function n1(){if(p.roomId>=4)return oM(p.roomId);let i=p.roomId;Et(Ft[i][0],["\u4E24\u53EA\u676F\u5B50\uFF0C\u7559\u7ED9\u4E0D\u540C\u7684\u4E0B\u73ED\u65F6\u95F4\u3002","\u8584\u8377\u679D\u4E0B\u538B\u7740\u590D\u8BCA\u8F66\u7968\uFF0C\u8336\u76CF\u8FD8\u6E29\u7740\u3002","\u4E0A\u94FA\u7684\u591C\u73ED\u8868\u65C1\u8D34\u7740\u4E00\u5F20\u624B\u7ED8\u7684\u9001\u4EF6\u5730\u56FE\u3002","\u9ED1\u80F6\u5531\u7247\u80CC\u540E\u5199\u7740\u7B2C\u4E00\u6B21\u5728\u5408\u79DF\u5C4B\u542C\u6B4C\u7684\u65E5\u671F\u3002"][i],[[p.light?"\u5173\u706F":"\u5F00\u706F",()=>{p.light=!p.light}],...i?[]:[[p.curtain?"\u62C9\u5F00\u7A97\u5E18":"\u5408\u4E0A\u7A97\u5E18",()=>{p.curtain=!p.curtain}],["\u6574\u7406\u9648\u5217",()=>Oo()],["\u6536\u8D77\u9648\u5217",()=>p.decor=0],["\u7761\u5230\u660E\u65E9",i1],["\u6362\u4E00\u4EF6\u5916\u5957",()=>{p.coat=((p.coat||0)+1)%4,Nd(p.id)}]],["\u89C2\u5BDF\u65E7\u7269",()=>Et("\u7269\u4EF6\u80CC\u9762",Ys[[1,9,8,3][i]][7])]])}function i1(){as(31-p.time),oi=!0,we("\u7B2C "+p.day+" \u5929 \xB7 \u65E9\u5B89\uFF01\u6309 B \u67E5\u4FE1")}function yl(i,e,t,...n){if(p.time<e||p.time>=t)return we(i+" \xB7 "+e+" \u81F3 "+t+" \u70B9\u8425\u4E1A");Et(i,e+" \u2014 "+t+" \u65F6\u8425\u4E1A \xB7 \u4F59\u989D "+p.wallet[p.id]+" C",n.map(([s,r])=>[s+" \xB7 "+r+" C",()=>Dd(s,r,e,t)]))}var au=[1,9,8,3,-1,0,2,-1,3,4,5,6,7],Pd=["\u67DA\u6728\u77EE\u51F3","\u6761\u7EB9\u706F\u51E0","\u8584\u8377\u76C6\u67B6","\u4FE1\u7B3A\u5C0F\u67DC"],s1=["\u5957\u8272\u8BD5\u6837","\u590D\u8BCA \xB7 \u5468\u4E09","\u9001\u8D27\u987A\u5E8F","\u6D77\u8FB9\u5F55\u97F3","","\u591C\u73ED\u6697\u623F","\u67DA\u5B50\u9171\u914D\u65B9","\u65B0\u5BB6\u94A5\u5319","\u6F6E\u6C50\u624B\u8BB0","\u7B2C\u4E00\u7089","\u4ECA\u5929\u8F6E\u6211\u6D17\u7897","\u56FE\u4E66\u5F52\u8FD8\u65E5","\u4EA4\u63A5\u672C"],r1=[ie,rt,jt,en,hn,6518931,14652228,Jt,5727833,10708808,14785392,5473666,4284797];function Ld(i){return p.flat5[i]??={wall:0,floor:0,stuff:[null,null,null,null]}}function eM(i,e){let t=[hn,Pe,jt,en][e];for(let n of[-1,1])for(let s of[-1,1])V(i,de,.206*n,.197,.168*s,.072,.39,.87);if(C(i,Ue,0,.394,0,.575,.102,.484,.047,"wood"),!e)C(i,hn,0,.471,0,.557,.086,.451,.04,"felt"),C(i,de,0,.653,-.217,.52,.36,.068,.033,"wood");else if(e===1)V(i,ie,0,.55,0,.23,.22,.59),V(i,de,0,.745,0,.054,.29),V(i,Pe,0,.896,0,.487,.33,.64,"felt"),Yt(i,X,0,.78,0,.215,.023,!0);else if(e===2)gn(i,0,.45,0,.49);else{C(i,t,0,.648,0,.55,.45,.421,.044);for(let n of[-1,1])L(i,wt,0,.65+n*.105,.21,.47,.17,.04),ee(i,de,0,.65+n*.105,.244,.07,.07,.056);L(i,X,.04,.89,.05,.26,.027,.18).rotation.y=.31}}function Po(i){if(au[i]==null||i===4)return;let e=Si[i],t=Ld(i),{o:n,walls:s}=e,[,,,r,o]=Ft[i],a=r1[i];if(!e.props5){e.panel5=[],e.rugs5=[];let l=k(n),c=i===0?.92:Mt(1.4,r*.56);for(let f=-3;f<=3;f++){let d=L(l,f%2?a:X,f*c*.193,.108,o*.41,.18*c,.011,.043);d.rotation.y=f%2?.4:-.4}let h=s.find(f=>f.x===1).o,u=k(h,i<4?-o*.64:0,1.86,.221);C(u,ze,0,0,0,1.04,1.25,.077,.033,"wood"),C(u,Ue,0,0,.046,.96,1.16,.046,.02),Qt(u,s1[i],0,.404,.101,.92,.236);for(let f of[-1,1]){let d=k(u,f*.204,-.08,.104);d.rotation.z=f*(.056+i*.013),L(d,wt,0,0,0,.36,.51,.03),L(d,f===1?a:mt,0,.037,.021,.29,.33,.021),ee(d,Pe,f*.054,.09,.039,.112,.098,.017),ee(d,hn,0,.222,.046,.052,.052,.043)}if(rn(u),i>=5){if(i===5||i===12){let d=k(l,-r+1.72,0,-o+1.56);for(let x=-1;x<=1;x++)L(d,i===5?ie:hn,0,1.12,x*.68,.091,1.76,.674,"felt"),L(d,X,.051,1.84,x*.68,.013,.088,.675);L(d,de,0,2.11,0,.123,.126,2.28),Si[i].blocks.push([-r+1.62,-o+.46,-r+1.83,-o+2.66])}if([6,8,9,10,11].includes(i)){let d=k(l,-r+.75,0,o-.97,-.13);if(i===6||i===9)for(let x=0;x<3;x++)Nr(d,.41,.09+x*.48,-.82,1+x%2);else if(i===10){for(let x of[-1,1])et(d,de,[.42+x*.64,.09,-.94],[.42,2.55,-1.24],.11);C(d,X,.42,1.54,-.97,1.44,1.46,.087);for(let x=-1;x<=1;x++)ee(d,x?jt:rt,.42+x*.37,1.38+.21*x,-.902,.43,.57,.056);ee(d,Pe,.09,1.89,-.894,.259,.259,.061)}else if(i===11){for(let x=0;x<4;x++)C(d,x%2?Ue:ie,.47,.3+.54*x,-.79,1.31,.5,.82,.076);for(let x=0;x<4;x++)L(d,wt,.47,.3+.54*x,-.36,.29,.11,.05)}else V(d,de,.51,.79,-.77,.12,1.51),V(d,X,.51,.157,-.77,.59,.15),V(d,Pe,.51,1.81,-.77,1.01,.73,.42,"felt");Si[i].blocks.push([-r+.6,o-2.39,-r+2.13,o-1.19])}let f=k(l,r-.8,.821,0);if([6,9,12].includes(i))for(let d=-1;d<=1;d++)V(f,[rt,X,ie][d+1],d*.252,.19,0,.224,.38),V(f,Ue,d*.252,.39,0,.24,.068);else if([8,11].includes(i))for(let d=0;d<5;d++)C(f,d%2?X:a,0,.043+d*.086,0,.57,.08,.39,.019).rotation.y=.087*d;else if(i===10)for(let d=-2;d<=2;d++)V(f,[mt,rt,Ue,Pe,ie][d+2],d*.122,.142,0,.085,.285);else C(f,ge,0,.17,0,.57,.35,.22,.049),Yt(f,X,0,.187,.144,.128,.021),V(f,rt,.146,.363,0,.078,.037)}rn(l);for(let f of s){if(f.z===1)continue;let d=f.x?o:r;for(let[x,_]of[a,12744028,5867395,13608537].entries()){let m=k(f.o);L(m,_,0,.59,.106,d*2,.793,.022,"wood"),L(m,de,0,1,.137,d*2,.066,.069,"wood");for(let g=-d+.29;g<d;g+=.55)L(m,_,g,.599,.145,.045,.754,.047);rn(m),e.panel5.push([m,x])}}for(let f of[9459267,13482893,7965824]){let d=k(n);for(let x=0;x<16;x++)L(d,Vt(f,x%2?.97:1),0,.069,((x+.5)/8-1)*o,r*2,.014,o/8-.011,"wood");rn(d),e.rugs5.push(d)}e.props5=Pd.map((f,d)=>{let x=k(n);return eM(x,d),rn(x),x})}for(let[l,c]of e.panel5)l.visible=t.wall===c;e.rugs5.forEach((l,c)=>l.visible=t.floor===c+1),e.props5.forEach((l,c)=>{let h=t.stuff[c];l.visible=!!h,h&&(Ht(l,h.x,.085,h.z),l.rotation.y=h.r*Ne/2)})}function o1(i,e,t,n,s=-1){let r=p.flat5[i];return r?r.stuff.some((o,a)=>a!==s&&o&&oe(e-o.x)<.303+n&&oe(t-o.z)<.303+n)||!!(r.guest&&pt(e-r.guest.x,t-r.guest.z)<n+.26):!1}function a1(i,e){let[,,,t,n]=Ft[i],s=[];for(let r=-Math.floor(n/.4);r<=Math.floor(n/.4);r++)for(let o=-Math.floor(t/.4);o<=Math.floor(t/.4);o++){let a=o*.4,l=r*.4;oe(a)>t-.4||oe(l)>n-.4||oe(a)<.72&&l>n-1.66||pt(p.x-a,p.z-l)<.82||o1(i,a,l,.36,e)||Si[i].blocks.some(([c,h,u,f])=>a>c-.34&&a<u+.34&&l>h-.34&&l<f+.34)||s.push({x:a,z:l,r:0})}return s}function tM(i){let e=p.roomId,t=Ld(e),[,,,n,s]=Ft[e],r=t.stuff[i],o=a1(e,i),a='<svg style="display:block;width:100%;height:38vh" viewBox="'+[-n,-s,n*2,s*2].join(" ")+'"><rect x="'+-n+'" y="'+-s+'" width="'+2*n+'" height="'+2*s+'" fill="#ddbb8d"/>';for(let[l,c,h,u]of Si[e].blocks)a+='<rect fill="#926556" x="'+l+'" y="'+c+'" width="'+(h-l)+'" height="'+(u-c)+'"/>';for(let[l,c]of t.stuff.entries())c&&(a+='<circle cx="'+c.x+'" cy="'+c.z+'" r=".29" fill="'+(i===l?"#b65232":"#446857")+'"/>');a+='<circle cx="'+p.x+'" cy="'+p.z+'" r=".23" fill="#ffe393"/>',o.forEach(({x:l,z:c},h)=>a+='<circle data-spot="'+h+'" style="cursor:pointer" fill="#fffae2" cx="'+l+'" cy="'+c+'" r=".156"/>'),Et(Pd[i],"\u4E0B\u65B9\u662F\u95E8\u3002\u9EC4\u8272\u662F\u4F60\uFF0C\u767D\u70B9\u53EF\u653E\u7F6E\uFF0C\u7EA2\u8272\u4E3A\u5F53\u524D\u7269\u4EF6\u3002"+a+"</svg>",[...r?[["\u65CB\u8F6C 90\xB0",()=>{r.r=(r.r+1)%4,Po(e)}],["\u6536\u8FDB\u67DC\u5B50",()=>{t.stuff[i]=null,Po(e)}]]:[],["\u5176\u4ED6\u7269\u4EF6",l1]]),Xn.querySelectorAll("[data-spot]").forEach(l=>l.onclick=()=>{t.stuff[i]={...o[l.dataset.spot],r:r?.r||0},Po(e),Kn(),xn()})}var pi;function nM(){let i=p.inRoom&&p.flat5[p.roomId]?.guest;if(pi&&(pi.visible=!1),!!i){if(i.day!==p.day||i.until<p.time){delete p.flat5[p.roomId].guest;return}(!pi||pi.person!==i.id)&&(pi?.removeFromParent(),pi=Ur(Xi,i.id),ru(pi),pi.person=i.id),pi.visible=!0,Ht(pi,i.x,.081,i.z),pi.rotation.y=Rn(p.x-i.x,p.z-i.z),pi.act(at,0,.033,"talk")}}function l1(){let i=p.roomId;if(!p.inRoom||au[i]==null||i===4)return we("\u5230\u4F4F\u5B85\u91CC\u518D\u6309 I\u3002");if(!E1())return Et(Ft[i][0],s1[i]+" \xB7 \u62DC\u8BBF\u65F6\u8BF7\u4FDD\u7559\u539F\u6837\u3002");_i&&Ud();let e=Ld(i);Et("\u5B89\u987F\u4E0B\u6765","\u6BCF\u4E00\u4EF6\u90FD\u53EF\u4EE5\u632A\u52A8\u3001\u8F6C\u5411\u6216\u6536\u8D77\u3002\u66F4\u6362\u5899\u88D9\u65F6\u4FDD\u7559\u539F\u6709\u7A97\u6846\u3002",[...Pd.map((t,n)=>[(e.stuff[n]?"\u632A\u52A8 ":"\u6446\u653E ")+t,()=>tM(n)]),["\u66F4\u6362\u5899\u88D9",()=>{e.wall=(e.wall+1)%4,Po(i)}],["\u66F4\u6362\u5730\u677F",()=>{e.floor=(e.floor+1)%4,Po(i)}],["\u716E\u67DA\u5B50\u8336",()=>{if(!p.item.\u67DA\u5B50)return we("\u9700\u8981\u4E00\u9897\u67DA\u5B50\u3002");vn("\u67DA\u5B50",-1),vn("\u67DA\u5B50\u8336"),as(.25),an("sip"),we("\u7559\u4E86\u4E00\u676F\u8336\u3002")}],["\u8BFB\u4E00\u4F1A\u513F",()=>{let t=["\u65E7\u753B\u62A5","\u4E24\u5CB8\u4E4B\u95F4"].find(n=>p.item[n]);if(!t)return we("\u5E26\u4E00\u672C\u9986\u85CF\u6216\u65E7\u753B\u62A5\u56DE\u6765\u5427\u3002");as(.25),an("read",8),we(t+" \xB7 "+Ys[p.id][7],7)}],[e.guest?"\u9001\u5BA2":"\u8BF7\u670B\u53CB\u559D\u8336",()=>{if(e.guest){delete e.guest;return}let t=p.memories.flatMap((n,s)=>s!==p.id&&n.days.length?[[Pn(s),()=>{let r=a1(i,-1).sort((o,a)=>pt(o.x,o.z)-pt(a.x,a.z))[0];if(!r)return we("\u7ED9\u670B\u53CB\u7559\u70B9\u7A7A\u4F4D\u3002");e.guest={...r,id:s,day:p.day,until:p.time+1},n.visits++,we(Pn(s)+" \xB7 "+Ys[s][6],6)}]]:[]);Et("\u6765\u5750\u4E00\u5C0F\u65F6",t.length?"\u670B\u53CB\u6765\u5750\u4E00\u5C0F\u65F6\uFF0C\u6700\u665A\u5230\u5348\u591C\u3002":"\u5148\u51FA\u95E8\u804A\u804A\uFF0C\u8BA4\u8BC6\u4E00\u4F4D\u90BB\u5C45\u3002",t)}]])}function iM(){if(!xn())return;let i=[],e=[];for(let t of[1,2]){let n=hl+"."+t,s,r;try{s=localStorage.getItem(n),s!==null&&(r=Vh(s))}catch{e.push("\u7B2C "+t+" \u69FD\u635F\u574F\u6216\u4E0D\u53EF\u8BFB\uFF0C\u5DF2\u8DF3\u8FC7\u3002")}i.push(["\u53E6\u5B58 "+t+(s!==null?" \xB7 \u8986\u76D6\u65E7\u8BB0\u5F55":""),()=>{function o(){try{let a=localStorage.getItem(hl);Vh(a),localStorage.setItem(n,a),we("\u5DF2\u4FDD\u5B58\u5230 "+t)}catch{we("\u672A\u80FD\u4FDD\u5B58\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u5B58\u50A8\u3002")}}s!==null?Et("\u8986\u76D6\u7B2C "+t+" \u4EFD\u8BB0\u5F55\uFF1F","\u6B64\u64CD\u4F5C\u65E0\u6CD5\u64A4\u9500\u3002",[["\u786E\u8BA4\u8986\u76D6",o]]):o()}]),r&&i.push(["\u8BFB\u53D6 "+t+" \xB7 "+Pn(r.id)+" \u7B2C"+r.day+"\u5929",()=>Et("\u56DE\u5230\u8FD9\u4E00\u5929\uFF1F","\u4F1A\u66FF\u6362\u5F53\u524D\u7684\u81EA\u52A8\u8FDB\u5EA6\u3002",[["\u786E\u8BA4\u56DE\u8BFB",()=>{try{let o=localStorage.getItem(n);if(o!==s)return we("\u5B58\u6863\u5DF2\u53D8\u52A8\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u5B58\u6863\u62BD\u5C49\u3002");localStorage.setItem(hl,JSON.stringify(Vh(o))),y1=!0,location.reload()}catch{we("\u7B2C "+t+" \u69FD\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u5DF2\u4FDD\u7559\u81EA\u52A8\u8FDB\u5EA6\u3002")}}]])])}Et("\u5B58\u6863\u62BD\u5C49","\u6B64\u6D4F\u89C8\u5668\u4E0E\u5730\u5740\u4E0B\u6709\u4E00\u4E2A\u81EA\u52A8\u8FDB\u5EA6\u3001\u4E24\u4EFD\u624B\u52A8\u8BB0\u5F55\u3002"+e.join(" "),i)}var Br=[null,null,null,null];function sM(){for(let[i,e]of["lane","floral","guest","music"].entries()){let t=Fo.get(e);Ft[i][1]=t.dx,Ft[i][2]=t.dz}Xv(),J3(),Si.forEach(({o:i},e)=>{let t=k(i);Zm(e,t,Ft[e][3],Ft[e][4]),rn(t)});for(let i of[...tl.slice(1),...Gh.values()]){let e=Fo.get(i.id),t=Ft.length;Ft.push([i.name,e.dx,e.dz,i.w/2,i.d/2]),Br.push(i),Si.push(null),Cn(e.dx,e.dz,"\u8FDB\u5165 "+i.name,()=>ko(!0,t),2.21)}Cn(-145,-22.26,"\u8D70\u8FDB 16 \u53F7",()=>ko(!0),1.91)}function rM(i){let e=Br[i],[t,,,n,s]=Ft[i],r=k(Xi),o=k(r),a=[],l=[],c=e.accent||[mt,Ye,jt,en,Ue][i%5];function h(d,x,_,m){a.push([d-_/2,x-m/2,d+_/2,x+m/2])}let u=e.type!=="flat"&&e.type!=="salon";C(o,de,0,-.14,0,n*2+.41,.34,s*2+.41,.12);for(let d=0;d<18;d++)L(o,u?tt:e.tatami?13745528:Ue,0,.046,(d+.5)*s/9-s,n*2,.043,s/9-.018,u?"paving":"wood");for(let d=0;d<4;d++){let x=d*Ne/2,_=d%2?n:s,m=d%2?s:n,g=k(r,-$(x)*(_+.09),0,-He(x)*(_+.09),x);l.push({o:g,x:-$(x),z:-He(x)}),C(g,d===0?Vt(c,.96):X,0,1.68,0,2*m+.27,3.38,.187,.078,"plaster");for(let y of[.21,3.22])L(g,de,0,y,.13,m*2,.18,.16,"wood");d===2?su(g,0,.14,c,"\u51FA"):d!==3?iu(g,0,1.97,.22,m*1.19,1.77,c,2):i>12&&Qt(g,e.name,0,2.26,.27,m*1.51,.76),rn(g)}function f(d,x,_){C(o,ze,d,1.21,x,1.71,2.34,.58,.063,"wood"),h(d,x,1.75,.7);for(let m=0;m<4;m++){let g=.29+m*.55;L(o,Ue,d,g,x+.15,1.72,.084,.57,"wood");for(let y=-3;y<=3;y++){let S=on([rt,X,ie,Jt,Pe]);_?L(o,S,d+y*.219,g+.19,x+.23,.184,.3+On()*.16,.36):V(o,S,d+y*.22,g+.23,x+.23,.187,.39,.74)}}}if(i>=24){let[d,x]=Y3(o,e,n,s,h,f);cm(r,e,i,d,x),h(d,x,.55,.51)}else if(u){let d=e.id==="cargo",x=e.goods,_=e.id==="office",m=e.id==="library";C(o,c,0,.62,-1.21,n*1.26,1.13,1.05,.12,"wood"),h(0,-1.21,n*1.28,1.11),C(o,X,0,1.21,-1.21,n*1.31,.13,1.11),Qt(o,e.name,0,.75,-.63,n*1.14,.54);for(let g of[-1,1]){if(d){for(let y=0;y<3;y++)C(o,Ue,g*(n-1),.57+y,0,1.32,.94,1.63),L(o,X,g*(n-1),.57+y,.81,.18,.94,.062);h(g*(n-1),0,1.32,1.63)}else f(g*(n-1.03),-s+.61,m||_||e.id==="print");if(x)for(let y=1;y<=5;y++)ee(o,y%2?Ue:tt,y*g*.31,1.45,-1.13,.34,.31,.48);else _||e.id==="print"?(C(o,ge,g*1.34,1.72,-1.36,1.25,.87,.173),L(o,mt,g*1.34,1.75,-1.27,1.18,.69,.03)):e.id==="clinic"&&(C(o,X,g*2.91,.66,.72,1.11,1.17,2.65,.13),C(o,Jt,g*2.91,1.23,.84,1.11,.16,1.71),h(g*2.91,.72,1.11,2.65))}(m||x)&&(V(o,de,n-1.12,.5,1.34,1.46,.86),h(n-1.12,1.34,1.47,1.47)),cm(r,e,i,0,-2.18),h(0,-2.18,.5,.5)}else{let d=e.double?2.02:1.34,x=-n+d/2+.28,_=-s+1.83;if(e.type==="salon"||e.id==="US")C(o,c,x,.48,_,1.36,.88,2.81,.28,"felt"),C(o,c,x-.51,.94,_,.48,1.02,2.72,.19),h(x,_,1.47,2.81);else{for(let g=0;g<=(e.bunk?1:0);g++){let y=(e.tatami?.18:.43)+g*1.34;C(o,ze,x,y,_,d,.21,2.63,.088,"wood"),C(o,c,x,y+.21,_+.12,d,.29,2.23,.14,"felt"),C(o,wt,x,y+.23,_-.92,d*.83,.22,.59,.11)}if(e.bunk)for(let g of[-1,1])for(let y of[-1,1])V(o,de,x+g*d*.49,1,_+y*1.27,.11,2.1);h(x,_,d,2.66)}n>2.4&&f(n-1.16,-s+.61,e.books||e.id==="court");let m=e.tatami?.34:.74;C(o,de,n-.79,m,.01,1.22,.143,1.84,.086,"wood"),h(n-.79,0,1.22,1.84);for(let g of[-1,1])L(o,de,n-.79,m/2,g*.74,.91,m,.11),V(o,wt,n-.77,m+.21,g*.41,.26,.25);L(o,c,0,.08,s*.42,1.53,.02,1.12,"felt"),e.id==="strand"&&V(o,ie,n-.56,m+.42,0,.42,.72,.79)}gn(o,-n+.55,.09,s-.66,.87),i<24&&dM(o,e,n,s,c,h),$3(o,e.id,n,s),Zm(i,o,n,s),ri(o,0,2.91,-.68,.51),rn(o),Si[i]={o:r,walls:l,blocks:a}}function oM(i){let e=Br[i],t=[];e.goods&&t.push(["\u4E70 "+e.goods+" \xB7 "+e.cost+" C",()=>Dd(e.goods,e.cost,e.open,e.end)]),e.id==="shop"&&(t.push(["\u5E97\u91CC\u7684\u5176\u4ED6\u4E1C\u897F",()=>yl("\u65E9\u5B89\u4FBF\u5229\u5E97",5,23,["\u82B1\u79CD",2],["\u65E7\u753B\u62A5",7])]),p.item.\u5305\u88F9&&t.push(["\u4EA4\u5305\u88F9 +18 C",()=>{p.wallet[p.id]+=18,vn("\u5305\u88F9",-1),we("\u5DF2\u7B7E\u6536 \xB7 18 C")}])),e.action&&t.push([e.action,()=>{if(e.id==="cargo"){p.item.\u5305\u88F9=1;let r=Fo.get("shop");Dr("\u65E9\u5B89\u4FBF\u5229\u5E97",r.dx,r.dz)}e.id==="office"&&(as(.5),p.wallet[p.id]+=14);let s={library:"\u4E24\u5CB8\u4E4B\u95F4",clinic:"\u968F\u8EAB\u6025\u6551\u5305",print:"\u5CB8\u7EBF\u660E\u4FE1\u7247"}[e.id];s&&vn(s),we(s||e.action),an("work")}]),e.id==="print"&&t.push(["\u53C2\u52A0\u5F81\u5370",z3],["\u5370\u660E\u4FE1\u7247",jm]),t.length||t.push(["\u5750\u4E0B\u6765\u6B47\u4E00\u4F1A\u513F",()=>{an("sit",3),as(.25)}]);let n=e.goods&&(p.time<e.open||p.time>=e.end);Et(e.name,(e.goods?(n?"\u5DF2\u6253\u70CA \xB7 ":"\u8425\u4E1A\u4E2D \xB7 ")+e.open+"\u2013"+e.end+" \u65F6<p>":"")+e.text.replace("\u6309 P","\u6309 U"),(n?[]:t).concat(Z3(i,e)))}var Wf="",c1=new fi(320,192),aM=new ps({map:c1.texture});function h1(){if(!p.inRoom){Wf="";return}let i=p.roomId,e=[i,Math.floor(p.time),p.weather].join("/");if(e===Wf)return;Wf=e;let[,t,n,s]=Ft[i],r=qs.find(l=>l.dx===t&&l.dz===n);if(!r)return;let o=_l.find(l=>l.z<-.9).o;if(!o.userData.pane){let l=i===0?1.61:1.16*s-.14;ct(o,nu,aM,i===0?-.499:0,i===0?1.97:1.95,i===0?.367:i<4?.305:.43,l,i===0?1.32:1.68,1);for(let c of[-1,1])L(o,X,(i===0?-.499:0)+l*.25*c,1.95,i===0?.385:i<4?.322:.45,.05,1.48,.04);o.userData.pane=!0}let a=new Yn(67,5/3,.12,106);Ht(a,t,Mn(t,n)+2.1,n),a.lookAt(t+$(r.rot)*6,Mn(t,n)+1.68,n+He(r.rot)*6),Bt.visible=!0,Xi.visible=!1,Hm(t,n,2,0,!0),si.setRenderTarget(c1),si.render(yn,a),si.setRenderTarget(null),Xi.visible=!0,Bt.visible=!1,oi=!0}var lu=[["\u534A\u9875\u706F\u706B",6,"\u9694\u58C1\u8981\u65E9\u7761\uFF0C\u591C\u8BFB\u7684\u4EBA\u5374\u53EA\u6709\u4E0B\u73ED\u540E\u624D\u6709\u7A7A\u3002\u65E7\u4E66\u5C4B\u6700\u540E\u8FD9\u4EFD\u79DF\u7EA6\uFF0C\u600E\u4E48\u7EED\uFF1F",["\u5408\u5F00\u65E9\u8BFB\u684C","\u79FB\u5230\u5DF7\u53E3\u81EA\u53D6"],["\u65E9\u4E0A\u516D\u65F6\u6211\u6765\u5F00\u95E8\u3002\u4E66\u684C\u591A\u4E86\u4E00\u5F20\uFF0C\u591C\u91CC\u5012\u80FD\u65E9\u70B9\u628A\u706F\u5173\u4E86\u3002","\u81EA\u53D6\u7BEE\u9489\u597D\u4E86\u3002\u98CE\u5927\u7684\u591C\u91CC\uFF0C\u9EBB\u70E6\u6700\u540E\u4E00\u4E2A\u8BFB\u8005\u76D6\u597D\u76D6\u5B50\u3002"],"\u6728\u523B\u4E66\u7B7E"],["\u65E7\u8F68\u6700\u540E\u4E00\u73ED",0,"\u5E08\u5085\u7684\u7EC7\u673A\u4E0D\u518D\u63A5\u5355\u4E86\uFF0C\u5F92\u5F1F\u60F3\u628A\u58F0\u97F3\u7559\u4E0B\u6765\u3002\u6709\u4EBA\u8BF4\uFF0C\u8FD8\u4E0D\u5982\u628A\u4F4D\u7F6E\u8BA9\u7ED9\u5B69\u5B50\u3002",["\u4FDD\u7559\u4E00\u67B6\u7EC7\u673A","\u529E\u4E00\u56DE\u5C0F\u753B\u5C55"],["\u5E08\u5085\u628A\u65E7\u98DE\u8F6E\u64E6\u4EAE\u4E86\uFF0C\u661F\u671F\u65E5\u4F1A\u7ED9\u5B69\u5B50\u4EEC\u6F14\u793A\u3002","\u6211\u4EEC\u628A\u7A7A\u753B\u5939\u6302\u4E0A\u4E86\uFF0C\u7B2C\u4E00\u5F20\u662F\u5C0F\u5B69\u753B\u7684\u5317\u5761\u3002"],"\u65E7\u7EB1\u952D"],["\u6A90\u4E0B\u90A3\u6EF4\u96E8",8,"\u8865\u4F1E\u53F0\u7684\u7BF7\u5E03\u6F0F\u4E86\u3002\u4FEE\u597D\u80FD\u7559\u7ED9\u9001\u8D27\u7684\u4EBA\u7B49\u96E8\uFF0C\u4E5F\u53EF\u4EE5\u66FF\u5171\u7528\u82B1\u5E8A\u5B58\u6C34\u3002\u5730\u65B9\u53EA\u591F\u4E00\u79CD\u3002",["\u642D\u4E00\u628A\u516C\u7528\u4F1E","\u63A5\u96E8\u6C34\u7ED9\u82B1\u5E8A"],["\u6211\u56DE\u6765\u518D\u665A\u4E5F\u6709\u4E2A\u5730\u65B9\u5750\u7740\u628A\u978B\u64E6\u5E72\u4E86\u3002","\u63A5\u6C34\u6876\u5DF2\u7ECF\u6EE1\u4E86\u3002\u65E9\u4E0A\u6211\u4F1A\u987A\u624B\u6D47\u82B1\uFF0C\u4E0D\u7528\u7279\u610F\u8D77\u65E9\u5566\u3002"],"\u84DD\u5E03\u5FBD\u7AE0"]];function u1(i){let[e,t,n,s,r,o]=lu[i],a=p.plots4[i];if(!a)return Et(e,Pn(t)+" \xB7 "+n,s.map((l,c)=>[l,()=>{p.plots4[i]={k:c,day:p.day,by:p.id},p.memories[t].proposal=l,we("\u660E\u65E5\u6765\u770B \xB7 "+l)}]));if(!a.reply)return Et(e,"\u5DF2\u7ECF\u7EA6\u597D\u300C"+s[a.k]+"\u300D\u3002\u7B49\u5929\u4EAE\u518D\u6765\u5427\u3002");if(!a.thanks)return Et(e,Pn(t)+" \u7559\u7684\u5B57\u6761 \xB7 "+r[a.k],[["\u628A\u8FD9\u5929\u8BB0\u4E0B\u6765",()=>{vn(o),a.thanks=!0,p.memories[t].visits++,we("\u6536\u5230 "+o)}]]);Et(e,r[a.k]+"<p>\u7B2C "+a.day+" \u5929\uFF0C\u548C"+Pn(a.by)+"\u4E00\u8D77\u51B3\u5B9A\u3002</p>")}function lM(){lu.forEach(([i,e,t,n,s],r)=>{let o=p.plots4[r];o&&o.day<p.day&&!o.reply&&(o.reply=s[o.k],p.memories[e].proposal=o.reply,r===2&&o.k===1&&(p.watered=1))}),p.plots4[2]?.reply&&p.plots4[2].k===1&&(p.watered=1)}var f1=[];function cM(){for(let[i,e]of[40,37,16].entries())for(let t of[0,1]){let n=qs.find(a=>a.num===e),[s,r]=i===2?[-147,-50]:[n.dx+(i===0?4:6),n.dz+.41],o=k(Bt,s,Mn(s,r),r);if(i===0)if(t)vi(o,0,.04,0,ie,1),vi(o,1.16,.04,0,Ye,1);else{C(o,de,0,.76,0,2.16,.17,.96);for(let a of[-1,1])V(o,ze,a*.79,.39,0,.17,.8);vi(o,0,.88,0,X,1)}else if(i===1)if(t)for(let a=-1;a<=1;a++)V(o,ze,a*1.19,.71,0,.14,1.44),L(o,X,a*1.19,1.46,0,1.11,1.27,.1),ee(o,[Pe,ie,rt][a+1],a*1.19,1.46,.084,.83,.83,.08);else{Yt(o,ie,0,1.01,0,.95,.111);for(let a=0;a<8;a++)et(o,de,[0,1,0],[.95*$(a*.79),1+.95*He(a*.79),0],.09);C(o,de,0,.18,0,2.31,.34,.83)}else t?(V(o,en,0,.57,0,.86,1.17),V(o,mt,0,1.17,0,.8,.09,1,"water")):(V(o,de,0,1.23,0,.11,2.54),V(o,Ye,0,2.44,0,3.2,.66,.08,"felt",10));rn(o),o.visible=!1,f1.push({a:o,i,k:t})}}function hM(){for(let{a:i,i:e,k:t}of f1){let n=p.plots4[e];i.visible=!!n?.reply&&n.k===t}}var uM=[[12,-117,-124,"work"],[18,-117,-124,"talk"],[18,134,-40,"shop"],[13,143,35,"idle"],[12,-118,-124,"talk"],[16,-43,-110,"wave"],[10,35,-114,"talk"],[18,133,-40,"talk"],[16,-42,-110,"talk"],[10,36,-114,"idle"]];function fM(i,e){let[t,n,s,r]=uM[i];return e<t||e>t+.62?null:{x:n,y:-s+(p.rain?1.44:0),custom:r}}function dM(i,e,t,n,s,r){let o=k(i,0,0,-n+.54),a=e.id;function l(u,f,d,x){for(let _=0;_<4;_++)C(u,[Jt,X,rt,tt][_],f,d+.034*_,x,.59,.029,.48,.012).rotation.y=_*.083}function c(u,f,d,x){V(u,X,f,d+.13,x,.2,.23),Yt(u,de,f+.108,d+.14,x,.067,.019),V(u,ze,f,d+.249,x,.158,.01)}function h(u,f,d=.51){V(i,de,u,d/2,f,.36,d,.69),V(i,s,u,d,f,.76,.16,1,"felt"),r(u,f,.68,.68)}if(["court","commons","SG","CN","US","villa","studio"].includes(a)){let u=.08,f=-n+1;C(i,Ue,u,.75,f,1.88,.13,.94,.08,"wood");for(let d of[-1,1])L(i,de,u+d*.71,.41,f,.13,.74,.68);if(r(u,f,1.86,.94),h(u-.22,f+.93),a==="SG"||a==="CN")gn(i,u+.47,.84,f,.54),c(i,u-.4,.84,f);else if(a==="US"||a==="villa"){C(i,ge,.16,1.29,f,1.18,.78,.15,.075),L(i,mt,.16,1.29,f+.09,1.05,.62,.035,"glass"),c(i,-.63,.84,f);for(let d=-1;d<2;d++)C(i,[rt,tt,X][d+1],-t+1.08,.99,-n+1.94+d*.71,.76,.21,.59,.098,"felt")}else l(i,u-.29,.84,f),c(i,u+.56,.84,f);for(let d=-1;d<=1;d++)L(i,[X,mt,rt][d+1],t-.79,1.07+.06*d,.04+.28*d,.42,.58,.061)}if(e.bunk){for(let u=0;u<4;u++)L(i,de,-t+1.64,.43+.34*u,-n+2.67,.083,.074,.73);for(let u=0;u<3;u++)C(i,[mt,Ye,X][u],-t+.26,1.57,.64+u*.39,.149,.64,.33,.064,"felt");C(i,Ue,-t+.22,2.17,1,.26,.14,1.33)}if(a==="JP"){for(let u=0;u<4;u++)L(i,15322763,-.86+u*.57,.088,1,.54,.059,2.32,"felt");for(let u of[-1,1])C(i,ie,u*.54,.19,1.51,.76,.16,.61,.075,"felt")}if(a==="strand"&&(h(t-1.97,.24),gn(o,-.13,.079,.28,.83),l(i,t-.75,.85,.64)),["library","shop","supper","cafe"].includes(a)){let u=t-1.12,f=1.34;if(a==="library"){l(i,u,.99,f);for(let d of[-1,1])id(i,-t+.44,d*1.29,r)}else c(i,u,.99,f),ee(i,Ue,u+.34,1.11,f,.33,.22,.28);if(h(u-.91,f+.51),a==="shop"&&id(i,-t+.39,1.32,r),a==="supper")for(let d of[-1,1])V(i,ie,d*1.82,1.57,-1.03,.69,.54,1.12),V(i,de,d*1.82,1.88,-1.03,.82,.11)}if(a==="print"){C(i,de,-t+1.43,.62,1,2,1.08,1.52,.092,"wood"),r(-t+1.43,1,2,1.52);for(let u of[-1,1])V(i,ge,-t+1.43,1.51,1+u*.32,.39,1.74).rotation.z=Ne/2;Yt(i,ie,-t+1.42,1.54,1.89,.67,.075),l(i,-t+1.38,1.21,1.22)}if(a==="clinic")for(let u of[-1,1]){let f=u*3.63;V(i,mt,f,1.14,1.91,.085,2.21),C(i,wt,f,2.14,1.91,.33,.48,.19),L(i,Ye,f,2.12,2.02,.23,.13,.019)}if(a==="office"){for(let u=0;u<3;u++)h(-2+u*2,.18);gn(i,3.62,.08,1.33,1.45)}if(a==="cargo")for(let u=0;u<4;u++)L(i,Pe,-3.54,.089,-1+u*1.14,.15,.016,.76)}function id(i,e,t,n){C(i,ze,e,1.12,t,.71,2.12,1.82,.061,"wood"),n(e,t,.76,1.82);for(let s=0;s<4;s++)for(let r=0;r<6;r++)L(i,[ie,rt,tt,Ye,Jt][(r+s)%5],e+.22,.33+s*.47,t-.69+r*.27,.49,.38,.21)}var vl=[["\u665A\u5E02\u6536\u644A\u4EE5\u540E",125,-31,2,"\u5B69\u5B50\u7A97\u4E0B\u53EA\u5269\u6536\u644A\u58F0\uFF0C\u6C64\u9762\u644A\u5374\u9760\u591C\u73ED\u5BA2\u7EF4\u6301\u751F\u610F\u3002","\u6536\u6389\u4E24\u5F20\u5916\u684C","\u4FDD\u7559\u591C\u5BB5\uFF0C\u6DFB\u9694\u5C4F","\u7559\u4E86\u4E00\u6761\u5B89\u9759\u7684\u56DE\u5BB6\u8DEF\uFF0C\u9646\u5C9A\u5C11\u5356\u4E86\u51E0\u7897\u9762\u3002","\u6DFB\u4E86\u6728\u9694\u5C4F\uFF0C\u591C\u73ED\u4EBA\u8FD8\u6709\u5730\u65B9\u5403\u996D\u3002",-8,6],["\u6CB3\u8FB9\u7684\u94A5\u5319",5,108,3,"\u5824\u5CB8\u4E1A\u4E3B\u5728\u8BA8\u8BBA\u95E8\u524D\u7684\u7A7A\u5730\u3002\u9662\u91CC\u60F3\u6E05\u9759\uFF0C\u6563\u6B65\u7684\u4EBA\u60F3\u770B\u6C34\u3002","\u5171\u7528\u4F11\u61A9\u89D2","\u7559\u4E0B\u79C1\u5BB6\u5EAD\u9662","\u5468\u5C91\u5206\u62C5\u4E86\u9760\u6905\u548C\u517B\u62A4\u8D39\u7528\u3002","\u5EAD\u9662\u591A\u4E86\u4E00\u6392\u76C6\u683D\uFF0C\u5CB8\u8FB9\u4ECD\u6CA1\u6709\u4F11\u606F\u7684\u5730\u65B9\u3002",-16,0],["\u65E7\u5382\u7684\u661F\u671F\u5929",-117,-125,1,"\u7248\u753B\u5E08\u60F3\u5408\u79DF\u4E00\u4E2A\u644A\u4F4D\uFF0C\u5382\u91CC\u6253\u7B97\u6309\u6574\u5929\u6536\u8D39\u3002","\u5408\u6446\u5370\u5237\u684C","\u7ED9\u65E7\u673A\u5668\u8BA9\u8DEF","\u591A\u4E86\u5370\u5237\u684C\uFF0C\u8BB8\u6E14\u6536\u5230\u7B2C\u4E00\u7B14\u644A\u4F4D\u5206\u6210\u3002","\u7559\u51FA\u68C0\u4FEE\u9053\uFF0C\u82B1\u4E86\u70B9\u94B1\u6362\u96F6\u4EF6\u3002",12,-5]];function pM(i){let[e,t,n,s,r,o,a,l,c]=vl[i],h=p.forum[i];Et(e,h?h.settled?(h.choice?c:l)+"\u3000"+Pn(s)+" \u7684\u968F\u8EAB\u94B1\u53D8\u5316 "+h.amount+" C":"\u660E\u65E9\u518D\u6765\uFF0C\u5927\u5BB6\u8FD8\u5728\u5546\u91CF\u3002":r,h?[["\u8BFB\u4E00\u904D\u65E7\u8BAE\u9898",()=>we(r,6)]]:[o,a,"\u7559\u7ED9\u90BB\u5C45\u51B3\u5B9A"].map((u,f)=>[u,()=>{p.forum[i]={choice:f,day:p.day,by:p.id},we("\u7B49\u660E\u5929\u8857\u574A\u56DE\u8BDD\u3002")}]))}function mM(){vl.forEach(([i,e,t,n,s,r,o,a,l,c,h],u)=>{let f=p.forum[u];if(!f&&p.day>=u+3&&(f=p.forum[u]={choice:2,day:p.day-1,by:-1}),!f||f.settled||f.day>=p.day)return;f.choice===2&&(f.delegated=!0,f.choice=+(Fi(n,p.day)>.46));let d=f.choice?h:c;f.amount=Ot(d,-p.wallet[n]),p.wallet[n]+=f.amount,f.settled=p.day,p.memories[n].news=f.choice?l:a})}function gM(){for(let[i,[,e,t]]of vl.entries())for(let n=0;n<2;n++)To(e+2.66,t-1.56,()=>{let s=p.forum[i];return s?.settled&&s.choice===n},s=>{if(i===0&&n)for(let r=-2;r<=2;r++)L(s,r%2?ie:Jt,r*.42,.87,0,.4,1.73,.14,"wood");else if(i===1&&n||i===0&&!n)for(let r=-1;r<=1;r++)gn(s,r,.03,0,.74);else if(i===2&&n)Yt(s,ge,0,.62,0,.56,.12),Nr(s,1,0,0,0);else{L(s,de,0,.46,0,2.31,.19,.67,"wood");for(let r of[-1,1])L(s,ie,r*.81,.2,0,.17,.47,.57);i===2&&Nr(s,0,.56,0,0)}})}var xM=[8,6,5,4,7,2,1,4,0,6],sd=[0,2,6,7,12,3,4,8,1,20];function _M(){let i=p.time,e=p.day*96+Math.floor(i*4),t=p.weather;if(e===p.thoughtAt&&t===p.lastSky)return;p.lastSky=t;let n=e!==p.thoughtAt;p.thoughtAt=e;for(let s=0;s<10;s++){let r=p.hearts[s],o=window.diary.days[s],a=o[0]<o[1]?i*60>=o[0]&&i*60<o[1]:i*60>=o[0]||i*60<o[1];n&&(r.food=Mt(1,r.food+.071),r.company=Mt(1,r.company+.048),r.rest=Mt(1,r.rest+(a?.066:.032)));let l=Fi(s,2),c=p.wallet[s]>12,h=xM[s],u=[["\u5403\u996D",r.food+(c?.08:-.27)],["\u6B47\u811A",r.rest+(t===1?.17:0)],["\u627E"+Pn(h),r.company+l*.15],["\u901B\u8857",.35+Fi(e,s)*.24]];u.sort((d,x)=>x[1]-d[1]);let f=a?"\u5F53\u73ED":i<5.5||i>22.5?"\u7761\u89C9":t===1&&l<.54?"\u907F\u96E8":u[0][0];r.mood=r.rest>.84?"\u56F0\u5026":f==="\u907F\u96E8"?"\u60E6\u8BB0\u5929\u6C14":r.company>.78?"\u60F3\u89C1\u670B\u53CB":"\u81EA\u5728",r.what=f,r.place=sd[s],f.startsWith("\u627E")&&(r.place=sd[h]),n&&(f==="\u5403\u996D"&&(r.food=.08),(f==="\u6B47\u811A"||f==="\u7761\u89C9")&&(r.rest=.11),f.startsWith("\u627E")&&(r.company=.09,r.met=p.day,r.bond++,r.last="\u7B2C"+p.day+"\u5929\u60F3\u53BB\u627E"+Pn(h)),r.recent.push([e,f]),r.recent.length>12&&r.recent.shift())}}function yM(i,e){let t=p.hearts[i];if(!t||["\u5F53\u73ED","\u7761\u89C9"].includes(t.what)||e%1>.34)return;let[n,s]=Zi[t.place];return{x:n+(i%2?.95:-.92),y:-s-(t.what==="\u907F\u96E8"?.24:1.19),custom:t.what==="\u5403\u996D"?"sip":t.what==="\u6B47\u811A"?"read":t.what==="\u901B\u8857"?"shop":"talk"}}function vM(){let[i,e]=p.inRoom?Ft[p.roomId].slice(1):[p.x,p.z],t=[];for(let[s,[r,o,a]]of vl.entries()){let l=pt(o-i,a-e),c=p.forum[s];t.push([r+" \xB7 "+(c?.settled?"\u5DF2\u56DE\u4FE1":c?"\u5546\u8BAE\u4E2D":Math.round(l)+" m"),()=>{c||l<6?pM(s):p.inRoom||p.layer||Ze?we("\u5148\u56DE\u8857\u4E0A\uFF0C\u518D\u8DDF\u8D70\u5230\u73B0\u573A\u3002"):Dr(r,o,a,!0)}])}let n=p.hearts.map((s,r)=>Pn(r)+"\u3000"+s.what+" \xB7 "+s.mood+(p.memories[r].news?"\u3000"+p.memories[r].news:"")).join("<br>");Et("\u706F\u4E0B\u8BAE\u4E8B\u7C3F","\u5230\u73B0\u573A\u516D\u7C73\u5185\u518D\u51B3\u5B9A\u3002\u4E0D\u53C2\u52A0\u7684\u8BAE\u9898\u4ECE\u7B2C\u4E09\u5929\u5F00\u59CB\u9010\u4E2A\u4EA4\u7ED9\u90BB\u5C45\u3002<p>"+n+"</p>",t)}R3();u3();C3();g3();sM();P3();N3();cM();gM();F3();var hl="Cozy.World.5",cu=new Set,dr=dt("stage"),rd=dt("hud"),Xn=dt("paper"),d1=()=>({...k3(),forum:{},flat5:{},hearts:Wn.map((i,e)=>({what:"\u51FA\u95E8",mood:"\u81EA\u5728",place:sd[e],company:Fi(e),food:Fi(9,e),rest:.27,bond:0,recent:[]})),id:1,time:9.35,layer:0,mask:0,seen:[],goal:null,x:-145,z:-20.99,yaw:-.32,tilt:.55,zoom:10,mode:0,camLock:!1,camOutdoor:null,camIndoor:null,miniMap:!matchMedia("(pointer:coarse)").matches&&!navigator.maxTouchPoints,miniZoom:!0,fauna:{},rain:!1,item:{},wallet:Wn.map(i=>i.versions[0].balance),quality:1,eco:!0,bike:null,facing:2.68,inRoom:!1}),p=d1(),In=!1,ul=[],rs=i=>!!i&&typeof i=="object"&&!Array.isArray(i),nl=i=>rs(i)&&Number.isFinite(i.x)&&Number.isFinite(i.z),is=(i,e)=>Number.isInteger(e)&&e>=0&&e<i.length;function od(i,e){return{mode:[0,1,2,3].includes(i?.mode)?i.mode:e.mode,yaw:Number.isFinite(i?.yaw)?i.yaw:e.yaw,tilt:Number.isFinite(i?.tilt)&&i.tilt>=-.82&&i.tilt<=1.28?i.tilt:e.tilt,zoom:Number.isFinite(i?.zoom)&&i.zoom>=7.4&&i.zoom<=23.8?i.zoom:e.zoom}}function Vh(i){let e=JSON.parse(i),t=d1(),n=(r,o)=>Array.isArray(r)&&r.length===Wn.length&&r.every(o);if(!rs(e)||!is(Wn,e.id)||!is(Ft,e.roomId)||!is(ws,e.layer)||typeof e.inRoom!="boolean"||e.inRoom&&e.layer||!Number.isInteger(e.mask)||e.mask<0||e.mask>7||!Number.isSafeInteger(e.day)||e.day<1||!Number.isFinite(e.time)||e.time<0||e.time>=24||!nl(e)||oe(e.x)>=(e.layer===2?257:194)||oe(e.z)>=194||![0,1,2].includes(e.quality)||!n(e.wallet,Number.isFinite)||!n(e.memories,r=>rs(r)&&[r.days,r.sent,r.gifts].every(Array.isArray))||!Array.isArray(e.visits))throw Error("\u65E0\u6548\u7684\u5C45\u6C11\u6216\u573A\u666F\u8BB0\u5F55");let s={...t,...e,...od(e,t)};for(let r of["vehicleCamera","rideYaw","joy","aboard","onboard"])delete s[r];if(![s.item,s.forum,s.plots4,s.flat5,s.visitedStalls].every(rs)||![s.seen,s.mail,s.photos,s.plots,s.volume].every(Array.isArray)||s.volume.length!==3||!s.volume.every(Number.isFinite)||s.plots.length!==3||!s.plots.every(Number.isFinite)||!Object.values(s.item).every(Number.isFinite)||!Object.entries(s.plots4).every(([r,o])=>is(lu,+r)&&rs(o)&&is(Wn,o.by)&&[0,1].includes(o.k))||!Object.entries(s.forum).every(([r,o])=>is(vl,+r)&&rs(o)&&(o.by===-1||is(Wn,o.by))&&[0,1,2].includes(o.choice))||!s.mail.every(r=>rs(r)&&is(Wn,r.i))||!n(s.hearts,r=>rs(r)&&Array.isArray(r.recent)&&is(Zi,r.place)&&[r.food,r.company,r.rest,r.bond].every(Number.isFinite))||!Object.entries(s.flat5).every(([r,o])=>is(Ft,+r)&&rs(o)&&Array.isArray(o.stuff)&&o.stuff.length===4&&o.stuff.every(a=>a===null||nl(a)&&Number.isInteger(a.r))&&(!o.guest||nl(o.guest)&&is(Wn,o.guest.id))))throw Error("\u65E0\u6548\u7684\u751F\u6D3B\u8BB0\u5F55");for(let r of["camLock","miniMap","miniZoom"])typeof s[r]!="boolean"&&(s[r]=t[r]);s.fauna=rs(e.fauna)?Object.fromEntries(Object.entries(e.fauna).filter(([r,o])=>typeof r=="string"&&Number.isSafeInteger(o)&&o>=0)):{};for(let r of["camOutdoor","camIndoor"])s[r]=rs(e[r])?od(e[r],s):null;return Number.isFinite(s.facing)||(s.facing=t.facing),Number.isFinite(s.orbit)||delete s.orbit,nl(s.bike)||(s.bike=null),(!nl(s.goal)||typeof s.goal.name!="string"||/[<>]/.test(s.goal.name))&&(s.goal=null),s}try{let i=localStorage.getItem(hl);i!==null&&(p=Vh(i))}catch{}var cr={x:0,y:0,run:!1,active:!1},MM,SM,Bo=null,Lo=0,Hh=null,Ml=()=>Bo||p;function p1(){!p.camLock&&!Bo&&(p[p.inRoom?"camIndoor":"camOutdoor"]=od(p,p))}function m1(i){let e=i?p.camIndoor:p.camOutdoor;!p.camLock&&e&&Object.assign(p,e),Di()}function Di(){Hh=null,qo()}function bM(){cr.x=cr.y=0,cr.active=cr.run=!1}function qo(){cu.clear(),bM(),MM?.()}function g1(){Ze=Bo=null,Hs=!1,Di()}var xi,Pt=!1,_i=!1,ar=0;var x1="",zo=0,_1=0,at=0,ad=!1,oi=!0,vt=!1,ld=1;var Wh=0,Lr=0,hm=0,Jn=null,cd=0,ls=[],wM={x:-143,z:-20.04},Xf=Fr(Bt),Ws=Nm(Bt),hd=Nm(Bt),y1=!1;function xn(){if(!y1)try{return localStorage.setItem(hl,JSON.stringify({...p,bike:Pt?{x:p.x,z:p.z}:p.bike})),!0}catch{return we("\u65E0\u6CD5\u5199\u5165\u5B58\u6863\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u672C\u5730\u5B58\u50A8\u3002"),!1}}function we(i,e=3.3){dt("toast").textContent=i,dt("toast").hidden=!1,_1=at+e}function an(i,e=1.71){x1=i,zo=at+e}function Nd(i){Di(),xi&&xi.removeFromParent(),p.id=i,xi=Ur(yn,i,!0),xi.traverse(e=>e.castShadow=!1),ru(xi)}function pr(){Uo.forEach((i,e)=>i.visible=!p.inRoom&&(mn||p.layer===e)),Oh.visible=mn,si.clippingPlanes=mn?[new Ei(new bs(0,0,-1),48)]:[],Xi.visible=p.inRoom,K3(),oi=!0}function TM(i,e,t,n,s="idle",r=0){let o=Ur(wm,i);o.rotation.y=n,Ht(o,e,.079,t),o.traverse(l=>l.castShadow=!1),ru(o);let a={id:i,o,x:e,z:t,mode:s,route:r,until:-1};ls.push(a)}for(let i=0;i<10;i++)TM(i,0,0,0);Nd(p.id);pr();function Ui(i,e,t=.277,n=!1){if(!n&&Bm(i,e,t))return!0;if(!n&&p.upper&&oe(p.x)<12)return!1;if(!n&&!p.inRoom&&p.layer)return L3(i,e,t);if(p.inRoom&&!n){if(o1(p.roomId,i,e,t)||oe(i)>Ft[p.roomId][3]-t||oe(e)>Ft[p.roomId][4]-t)return!1}else if(oe(i)>191.8-t||e<-191.8+t||e>167.8-t||e>67.96-t&&e<98.04+t&&oe(oe(i)-82)>5.69-t&&(!(p.mask&2)||oe(i+10)>1.85-t)||!(p.mask&1)&&oe(i+139)<2.5+t&&oe(e+39)<.21+t||oe(i-164)<17+t&&oe(e+58)<11.5+t||Wo.some(s=>!s.i&&oe(i-s.x)<1.4+t&&oe(e-s.z+1)<.69+t))return!1;for(let[s,r,o,a]of p.inRoom&&!n?Si[p.roomId].blocks:xd)if(i>s-t&&i<o+t&&e>r-t&&e<a+t)return!1;return!0}function os(i,e){if(Ui(i,e)){p.x=i,p.z=e;return}for(let t=.21;t<6;t+=.174)for(let n=0;n<No;n+=.33)if(Ui(i+t*He(n),e+t*$(n)))return os(i+t*He(n),e+t*$(n));p.x=0,p.z=0}os(p.x,p.z);var En=(i,e=p)=>pt(i.x-e.x,i.z-e.z);function ko(i,e=0){In=!1,_i=!1,p.upper=!1,zo=0,Bn("door");let t=Ft[i?e:p.roomId];p.roomId=e,i&&!p.visits.includes(e)&&p.visits.push(e),p1(),p.inRoom=i,m1(i),pr(),p.facing=i?Ne:0,os(i?0:t[1],i?t[4]-.69:t[2]),we(i?t[0]+" \xB7 R \u770B\u770B\u5C4B\u91CC":"\u56DE\u5230"+Xo[wi()]),xn()}function vn(i,e=1){p.item[i]=(p.item[i]||0)+e}function Dd(i,e,t,n){if(p.time<t||p.time>=n)return we("\u5E97\u4F11 \xB7 "+t+" \u70B9\u81F3 "+n+" \u70B9\u8425\u4E1A\uFF0C\u6309 T \u8C03\u6574\u65F6\u95F4");if(p.wallet[p.id]<e)return we("\u968F\u8EAB\u7684\u94B1\u4E0D\u591F\u4E86");p.wallet[p.id]-=e,Bn("shop"),vn(i),i==="\u5357\u98CE\u5496\u5561"&&p.memories[4].visits++,an("shop"),we(i+" \xD7 "+p.item[i]+"\u3000\u2212"+e+" C"),xn()}Cn(0,2.21,"\u56DE\u5230\u8857\u4E0A",()=>ko(!1),1.287,!0);Cn(-1.32,-.79,"\u5370\u660E\u4FE1\u7247",jm,1.51,!0);Cn(1.28,-1.15,"\u4F11\u606F",()=>Et("\u4F11\u606F","\u660E\u65E9\u4F1A\u6536\u5230\u6765\u4FE1\u3002",[["\u7761\u5230\u660E\u65E9",i1],["\u5348\u7761\u4E00\u5C0F\u65F6",()=>as(1)]]),1.32,!0);Cn(-147,-19.89,"\u6478\u6478\u67DA\u76AE",()=>{an("wave"),Ws.happy=at+3,vn("\u6478\u732B"),fr("youpi"),Bn("cat"),we("\u67DA\u76AE\u772F\u8D77\u773C\uFF0C\u5495\u565C\u5495\u565C\u3002")});Do(qe(53.8,26.2),53.8,26.2);Cn(53.8,26.2,"\u5750\u5728\u6811\u4E0B",()=>{_i=!0,p.x=53.8,p.z=26.15,p.facing=0,an("sit",1e4)});function v1(){return[...$m.map(([e,t])=>({x:e,z:t})),...p.bike?[p.bike]:[]].sort((e,t)=>En(e)-En(t))[0]}function M1(){return!p.inRoom&&p.layer===0&&!p.upper&&!Ze&&!Pt&&!_i&&En(v1())<2.322}function S1(){if(p.upper)return[{k:"E",name:"\u5347\u964D\u68AF\u4E0B\u8857",fn:()=>Td(!1,Math.sign(p.x)||1)}];if(Pt)return[{k:"F",name:"\u505C\u8F66",fn:um}];if(_i)return[{k:"E",name:"\u8D77\u8EAB",fn:Ud}];if(p.inRoom&&p.roomId)return[{k:"E",name:p.z>Ft[p.roomId][4]-1.32?"\u56DE\u5230\u8857\u4E0A":"\u770B\u770B\u5C4B\u91CC",fn:p.z>Ft[p.roomId][4]-1.32?()=>ko(!1):n1}];let i=U3();if(Ze||p.layer!==0)return i?[{...i,k:"E"}]:[];let e=i||[..._d.filter(n=>(p.mask&4||!n.name.includes("\u66F4\u65B0\u4F4F\u5B85"))&&n.room===p.inRoom&&En(n)<=n.reach),...v3()].sort((n,s)=>En(n)-En(s))[0],t=e?[{...e,k:"E"}]:[];if(!p.inRoom){let n=ls.filter(s=>s.o.visible&&En(s.o.position)<1.86).sort((s,r)=>En(s.o.position)-En(r.o.position))[0];n&&t.push({k:e?"Q":"E",name:"\u8DDF"+Pn(n.id)+"\u6253\u62DB\u547C",fn:()=>V3(n)})}return M1()&&t.push({k:"F",name:"\u9A91\u4E0A\u5355\u8F66",fn:um}),t}var Vs;function AM(i){Vs={x:p.x,z:p.z};let[e,t]={24:[1.82,1.66],26:[-1.06,.33],28:[1.02,1.86]}[i]||[p.x,p.z];_i=!0,p.x=e,p.z=t,p.facing=i===24?0:i===28?Ne/2:-Ne/2,an("sit",1e4),as(.25),we("\u6B47\u4E86\u5341\u4E94\u5206\u949F \xB7 E \u8D77\u8EAB")}function Ud(){_i=!1,zo=0,p.inRoom&&Vs?os(Vs.x,Vs.z):Vs?.outdoor?(os(Vs.x,Vs.z),Vs=null):os(49,26.87)}function um(){if(!Pt){if(!M1())return;let i=v1(),e=!1;for(let t of[.72,.48,.93,1.1,1.29,1.55,.25,0]){let n=i.x,s=i.z-t;if(Ui(n,s,.435)&&En({x:n,z:s})<2.58){p.x=n,p.z=s,e=!0;break}}if(!e)for(let t=0;t<12;t++){let n=t*Ne/6,s=p.x+.57*He(n),r=p.z+.57*$(n);if(Ui(s,r,.44)){p.x=s,p.z=r,e=!0;break}}if(!e)return we("\u9760\u8FD1\u8F66\u9053\u4E00\u4FA7\u518D\u8BD5")}if(In=!1,Pt=!Pt,ar=0,p.bike={x:p.x,z:p.z},Pt&&(Lo=p.yaw),p.facing=Ne+Lo,Di(),Pt)we("W \u52A0\u901F\u3000S \u5239\u8F66\u6216\u5012\u8F66\u3000A / D \u8F6C\u5411\u3000F \u505C\u8F66");else{let i=p.x,e=p.z;for(let t=0;t<10;t++){let n=p.facing+Ne/2+(t%2?-1:1)*Math.floor(t/2)*.72;if(Ui(i+$(n)*.78,e+He(n)*.78)){os(i+$(n)*.78,e+He(n)*.78);break}}}xn()}function EM(i){let e=M=>Number(cu.has(M)),t=e("KeyD")||e("KeyA")||e("KeyW")||e("KeyS"),n=t?e("KeyD")-e("KeyA"):cr.x,s=t?e("KeyW")-e("KeyS"):Pt&&oe(cr.y)<.14?0:cr.y,r=Ml();if(r.yaw+=i*1.76*(e("ArrowLeft")-e("ArrowRight")),r.tilt=An(r.tilt+i*(e("ArrowDown")-e("ArrowUp")),-.82,1.28),Ze)return;let o=t?e("ShiftLeft")||e("ShiftRight"):cr.run,a=i*(o?4.64:2.25)/(t?Ot(pt(n,s),1):1);if(Pt){let M=n*i*(1.74-.082*oe(ar));Lo-=M,p.camLock||(p.yaw-=M),ar=An(ar+i*(4.43*s-(s?0:Math.sign(ar)*Mt(3.41,oe(ar)/i))),-2.4,7.76)}let l=Pt?i*ar:s*a,c=Pt?0:n*a,h=Pt?Lo:p.yaw,u=c*He(h)-l*$(h),f=-c*$(h)-l*He(h);if(_i&&(u=f=0),In)if(n||s||Pt||_i||p.layer||p.inRoom)In=!1;else if(ul.length){let[M,A]=ul[0],E=pt(M-p.x,A-p.z),v=Mt(1,i*4.3/Ot(E,.01));u=(M-p.x)*v,f=(A-p.z)*v,v===1&&ul.shift()}else In=!1;if(!p.inRoom&&!p.layer&&pt(u,f)>.001){let M=(Fh(p.x+u,p.z+f)-Fh(p.x,p.z))/pt(u,f),A=1/(1+Ot(0,M)*(Pt?2.5:1.32));In||(u*=A,f*=A)}let d=Ot(1,Math.ceil(pt(u,f)/.071)),x=p.x,_=p.z,m=Pt?.371:.272;for(let M=0;M<d;M++){let A=p.x+u/d;Ui(A,p.z,m)&&(!p.inRoom&&!p.layer&&!Pt&&!In&&(Bm(A,p.z,m)&&oe(A)<12&&(p.upper=!0),oe(A)>=12&&(p.upper=!1)),p.x=A),Ui(p.x,p.z+f/d,m)&&(p.z+=f/d)}let g=pt(p.x-x,p.z-_);if(In&&g<.001&&pt(u,f)>.01&&(In=!1,we("\u8DEF\u8FB9\u6709\u969C\u788D\uFF0C\u8BD5\u8BD5\u7ED5\u4E00\u6B65\u3002")),Yf+=g,Yf>(Pt?1.1:.82)&&!Lr&&(Yf=0,wn(Pt?82:p.inRoom||p.z>12.8?235:146,Pt?.13:.089,Pt?.09:.172,2,"triangle",0,55)),Pt)p.facing=Lo+Ne,g===0&&(ar*=.65);else if(g>1e-4){let M=Rn(u,f)-p.facing;p.facing+=Rn($(M),He(M))*Mt(1,i*16),zo=0}Lr=Ot(0,Lr+i*Wh),Wh=Lr?Wh-i*12:0;let y=Pt?"bike":_i?"sit":Lr?"jump":at<zo?x1:"idle",S=p.inRoom?.072:(p.layer?ws[p.layer]:Fh(p.x,p.z))+.081+0;if(Ht(xi,p.x,S+Lr,p.z),xi.rotation.y=p.facing,xi.act(at,g,i,y),!p.inRoom){let M=Pt?p:p.bike||wM;Ht(Xf,M.x,Pt?S:.08+s3(M.x,M.z),M.z),Pt&&(Xf.rotation.y=p.facing,Xf.spin(g))}}function RM(i){D3(i),hM(),E3(),O3(),Q3(),nM();let e=at;_M(),IM(i),BM(),LM(),UM(),(!p.item.\u6478\u732B||p.item.\u6478\u732B<2)&&Ht(Ws,-147,.08,-19.89),Ws.tick(e*(Ws.happy>e?3:1)),Ws.rotation.y=2,Ht(hd,40+.8*$(e),.09,103),hd.tick(e),M3(i),cl.visible=!(p.mask&1),kh.visible=!cl.visible,zh.visible=!!(p.mask&2);let t=Fo.get("studio");if(t.empty.visible=!(p.mask&4),!p.inRoom&&!p.layer&&!Ze&&!vt){let n=wi(),s=Mi.places[n];!p.seen.includes(n)&&s.box.some(([r,o,a,l])=>r<=p.x&&a>=p.x&&o<=-p.z&&l>=-p.z)&&(p.seen.push(n),we("\u521D\u8BBF \xB7 "+s.name+"   "+p.seen.length+"/23")),p.goal&&En(p.goal)<2.48&&(we("\u62B5\u8FBE \xB7 "+p.goal.name),p.goal=null,Bn("card"))}for(let[n,s]of vd.entries())s.rotation.x=.074*$(e*1.77+n)}var ud=[];function CM(i){let e=k(wm);V(e,ze,.251,1.376,0,.033,1.33),V(e,[rt,ie,Pe][i%3],0,2.073,0,1.54,.34,.11,"felt",10);for(let t=0;t<10;t++)ee(e,[rt,ie,Pe][i%3],.651*He(t*No/10),1.91,.651*$(t*No/10),.48,.161,.476);return Yh(e),e}for(let i of ls)ud[i.id]=CM(i.id);var Fd=new $n,Gs=new Float32Array(760*6);Fd.setAttribute("position",new Ri(Gs,3));var Kh=new Ma(Fd,new oo({color:14218239,transparent:!0,opacity:.48,depthWrite:!1}));Kh.frustumCulled=!1;Bt.add(Kh);function IM(i){let e=at,t=p.time,n=p.weather===1;if(n&&(p.watered=1),Kh.visible=n&&!vt,Kh.visible){for(let r=0;r<Gs.length;r+=6){let o=Mn(p.x,p.z)+13-(r*3.77+e*12)%13;Gs[r]=Gs[r+3]=(Ze?Ze.x:p.x)+$(r*31.223)*12,Gs[r+1]=o,Gs[r+4]=o+.36,Gs[r+2]=(Ze?Ze.z:p.z)+$(r*8.159)*12+.14*o,Gs[r+5]=Gs[r+2]+.062}Fd.attributes.position.needsUpdate=!0}for(let r of ls){let o=r.id,a=r.o;if(at>(r.refresh||0)&&r.until<at){let u=fM(o,t)||yM(o,t)||window.journey(o,p.mask,t*60);r.refresh=at+(En(a.position)<32?.17:1.2);let f=u.x,d=-u.y;if(!Ui(f,d,.16,!0)){e:for(let x=.4;x<12;x+=.46)for(let _=0;_<No;_+=.57)if(Ui(f+x*He(_),d+x*$(_),.16,!0)){f+=x*He(_),d+=x*$(_);break e}}r.x=f,r.z=d,r.mode=u.custom?u.custom:u.moving?"idle":u.service===0?"work":u.service===2?"shop":"idle"}let l=pt(a.position.x-r.x,a.position.z-r.z),c=Mt(1,l>5?1:i*7);if(l>.04){let u=Rn(r.x-a.position.x,r.z-a.position.z)-a.rotation.y;a.rotation.y+=Rn($(u),He(u))*Mt(1,i*9)}Ht(a,gi(a.position.x,r.x,c),.081+Ho(gi(a.position.x,r.x,c),gi(a.position.z,r.z,c)),gi(a.position.z,r.z,c));let h=En(a.position,Ze||p);h<2.1&&(a.rotation.y=Rn(p.x-a.position.x,p.z-a.position.z)),a.visible=!p.layer&&!p.inRoom&&!vt&&o!==p.id&&h<43,a.visible&&a.act(e,l*c,i,r.until>e?"wave":r.mode),ud[o].visible=n&&a.visible,ud[o].position.copy(a.position)}DM(i);let s=Ws.position;if(Ws.position.y||Ht(Ws,-147,.08,-19.89),!p.inRoom&&p.item.\u6478\u732B>=2&&En(s)<4.6&&!Pt){let r=En(s),o=Rn(p.x-s.x,p.z-s.z),a=s.x+$(o)*i,l=s.z+He(o)*i;r>1&&Ui(a,l,.14)&&(s.x=a,s.z=l),Ws.rotation.y=o;let c=_d.find(h=>h.name==="\u6478\u6478\u67DA\u76AE");c.x=s.x,c.z=s.z}hd.visible=t>6&&t<20&&!n}var dn,jh=[],Xh,qf,fm=0,dm=0,pm=-1,Yf=0,Zf=0;function PM(){if(dn){dn.state==="suspended"&&dn.resume();return}dn=new AudioContext,Xh=dn.createGain(),qf=dn.createAnalyser(),Xh.connect(qf),qf.connect(dn.destination),jh=p.volume.map(()=>{let s=dn.createGain();return s.connect(Xh),s});let i=dn.createBuffer(1,dn.sampleRate*3,dn.sampleRate),e=i.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;let t=dn.createBufferSource(),n=dn.createBiquadFilter();t.buffer=i,t.loop=!0,t.connect(n),n.connect(jh[0]),t.start(),dn.wind=n,Qh()}function Qh(){dn&&(Xh.gain.value=p.mute||document.hidden?0:.45,jh.forEach((i,e)=>i.gain.value=p.volume[e]/100))}function wn(i,e=.17,t=.18,n=2,s="sine",r=0,o=i){if(!dn||p.mute||!p.volume[n])return;let a=dn.createOscillator(),l=dn.createGain(),c=dn.currentTime+r;a.type=s,a.frequency.value=i,a.frequency.exponentialRampToValueAtTime(o,c+e),l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(t,c+.009),l.gain.exponentialRampToValueAtTime(1e-4,c+e),a.connect(l),l.connect(jh[n]),a.start(c),a.stop(c+e+.02)}function Bn(i){if(i==="cat"){wn(650,.33,.21,2,"triangle",0,411);return}let e={door:189,bell:1221,shop:784,chat:447,card:533}[i]||654;wn(e,.192,.26,2,"triangle"),wn(1.5*e,.32,.17,2,"sine",.09)}function LM(){if(!dn)return;let i=dn.currentTime,e=p.inRoom?99:pt(p.x-Ad.position.x,p.z),t=1/(1+e*.086);if(dn.wind.frequency.setTargetAtTime(p.inRoom?79:p.weather===1?2944:p.z>65&&p.z<102?978:Ze?620:260+$(i)*54,i,.25),pm!==ll&&(pm=ll,ll>=0&&e<29&&(wn(885,.512,.52*t,0),wn(660,.73,.4*t,0,"sine",.24))),i>fm){if(fm=i+1.82+Math.random()*2.7,Ze||p.layer||[0,2,11].includes(wi()))wn(Ze?.code==="M1"?49:85,.93,.11,0,"triangle",0,64),wn(132,.15,.07,0,"triangle",.36,82);else if(!p.inRoom&&!Ze)if([1,6,12].includes(wi()))for(let n=0;n<4;n++)wn(206+n*41,.191,.051,0,"triangle",n*.141,166);else for(let n=0;n<3;n++)wn(p.time>19?3370:1750,.12,.052,0,"sine",n*.161,p.time>19?3120:2410)}if(i>dm){let n=[0,7,12,14,16,7,4,2,0,4,11,7,-3,2,4,7],s=n[Zf++%16];dm=i+(Zf%4===0?2.4:.84),wn((p.time>=18?174.61:196)*2**(s/12),1.88,.36,1),Zf%4===1&&wn(98,2.44,.29,1,"triangle")}}for(let i of["pointerdown","keydown"])addEventListener(i,PM,{capture:!0});document.addEventListener("visibilitychange",Qh);function Od(){Zo("\u58F0\u97F3\u4E0E\u8DDD\u79BB",["\u5DF7\u5B50\u91CC\u7684\u98CE\u548C\u96E8","\u97F3\u4E50","\u811A\u6B65\u4E0E\u52A8\u4F5C"].map((i,e)=>"<p>"+i+' <input aria-label="'+i+'" data-v="'+e+'" type="range" value="'+p.volume[e]+'"></p>').join("")+'<button id="mute">'+(p.mute?"\u6062\u590D\u58F0\u97F3":"\u5168\u90E8\u9759\u97F3")+"</button>"),Xn.querySelectorAll("[data-v]").forEach(i=>i.oninput=()=>{p.volume[+i.dataset.v]=+i.value,Qh(),xn()}),dt("mute").onclick=()=>{p.mute=!p.mute,Qh(),Od()}}var NM=[[-149,-21],[-157,-21],[-145,-48],[-142,32],[-162,-92],[-25,-9],[21,-7],[-53,-9],[-21,-44],[48,-45],[-50,25],[42,13],[46,50],[22,63],[-52,52],[42,-91],[61,-115],[-51,-112],[122,-88],[123,-30],[125,-28],[129,-31],[112,-36],[136,-31],[110,34],[120,35],[150,36],[119,47],[131,146],[-140,146],[-130,131],[105,130],[20,102],[21,146],[15,41,1],[9,43,2],[-2,44,2],[-5,36,1],[-9,43,2],[13,16],[-11,18]],Wi=Array.from({length:13},(i,e)=>{let t=Ur(yn,(e*7+1)%10);return ru(t),t});function DM(i){let e=0,t=Ze||p;if(!p.inRoom&&!p.layer&&!vt){for(let[n,[s,r]]of Zi.entries())if(!(!Ed(n)||pt(s-t.x,r-t.z)>25||e>Wi.length-2))for(let o of[-1,1]){let a=Wi[e++],l=s+.83*o,c=r+.49+(p.rain?-.68:.13*$(at));if(!Ui(l,c,.15,!0)){a.visible=!1;continue}a.visible=!0,Ht(a,l,.09+Ho(l,c),c),a.rotation.y=-o*1.57,a.act(at,0,i,o*$(at*1.5)>0?"talk":n%3?"work":"wave")}}e=zM(i,e),e=OM(i,e);for(let[n,s,r=0]of NM){if((p.time<5||p.time>22.6)&&n%4!==0||r!==p.layer||p.inRoom||vt||pt(n-t.x,s-t.z)>30||e>=Wi.length)continue;let o=Wi[e++],a=at*.63+n;Ht(o,n+$(a)*1.6,ws[r]+.09+(r?0:Mn(n+$(a)*1.6,s)),s),o.rotation.y=He(a)>0?1.44:-1.46,o.visible=(r!==0||Ui(o.position.x,s,.18,!0))&&pt(p.x-o.position.x,p.z-s)>.72,o.act(at,oe(He(a))*i,i,e%2?"talk":"idle")}for(;e<Wi.length;e++)Wi[e].visible=!1}var mm=0;function UM(){if(!dn||at<mm)return;mm=at+1.48;let i=Ze||p;if(p.inRoom){[17,18,20,21,22,23].includes(p.roomId)&&wn(360,.16,.05,0,"triangle",.17,210);return}for(let n of Ni)if(n.layer===p.layer&&n.open){let s=pt(i.x-n.x,i.z-n.z);if(s<36){let r={M1:55,B2:77,T1:123,F1:98}[n.code];wn(n.wait?2*r:r,1.42,.11/(1+s*.25),0,"triangle",0,n.wait?r:r*1.2)}}let e=wi(i.x,i.z);if(e>=14&&p.time>6&&p.time<21){let n=[311,392,740,587,220,165,466,523,659][e-14];wn(n,.16,.028,0,e%2?"sine":"triangle",.07,n*.94),Ed(e)&&wn(n*1.5,.24,.026,0,"sine",.31)}let t=[0,2,11].includes(e)?112:[6,12,20,17].includes(e)?298:e===7?523:oe(i.z-83)<30?175:0;if(t&&p.time<22)for(let n=0;n<3;n++)wn(t*(1+.04*n),.21,.039,0,"sine",n*.22,t*.76)}var FM=[[-153,-21,10,0,6,21,"carry"],[-112,-128,8,0,8,21,"read"],[114,-30,12,0,6,23,"sip"],[120,-29,11,0,17,24,"carry"],[131,35,12,0,7,21,"phone"],[-132,-91,12,0,6,20,"carry"],[-10,-144,18,0,6,20,"wave"],[-124,111,6,0,4,24,"sweep"],[19,66,5,0,6,22,"phone"],[23,37,5,0,6,22,"phone"],[1,44,-9,0,5,24,"read",2],[10,44,7,0,6,23,"phone",2],[-144,-38,0,8,6,20,"sweep"],[3,105,8,0,6,22,"sip"],[123,37,6,0,6,23,"phone"],...[[123,36],[23,36],[19,4],[123,4],[-52,4],[3,44,2]].flatMap(([i,e,t])=>[7,17].flatMap(n=>[-1,1].map(s=>[i+1.9*s,e,1.37*s,0,n,n+2.45,s<0?"phone":"read",t]))),...Zi.map(([i,e,t,n,s,r,o],a)=>[i-2,e+.82,4,0,r,o,["shop","wave","read","sweep","sip","phone","carry"][a%7]])],fd=0,gm=0;function OM(i,e){if(fd=0,p.inRoom||vt)return e;let t=Ze||p;for(let[n,[s,r,o,a,l,c,h,u=0]]of FM.entries()){if(u!==p.layer||p.time<l||p.time>=c||pt(t.x-s,t.z-r)>28||e>=Wi.length)continue;let f=(at*(.83+.38*Fi(n))+n*2.86)%28,d=An(f/9,0,1)-An((f-14)/9,0,1),x=f<9||f>14&&f<23,_=s+o*d,m=r+a*d+(p.weather===1&&!u?-.48:0);if(!u&&!Ui(_,m,.23,!0)||pt(p.x-_,p.z-m)<.69)continue;let g=Wi[e++];Ht(g,_,.08+(u?ws[u]:Ho(_,m)),m),g.rotation.y=Rn(o,a)+(f<11.5?0:Ne),g.visible=!0,g.act(at+n,x?i*pt(o,a)/9:0,i,x?"idle":h),fd++}return e}function BM(){if(!dn||at<gm)return;gm=at+4.6+1.76*$(at*.4);let i=(Ze||p).x,e=(Ze||p).z,t=p.time;if(p.inRoom){[17,18,26,28].includes(p.roomId)&&t>6&&t<20&&(wn(1191,.23,.023,0),wn(1685,.16,.012,0,"sine",.13));return}if(!p.layer)for(let[n,s,r,o]of[[125,-31,336,.03],[-130,-88,131,.034],[23,69,190,.022],[-49,24,2210,.015]]){let a=Ot(0,1-pt(i-n,e-s)/34)*o;a&&t>5&&t<22&&(wn(r,.21,a,0,"sine",0,r*1.21),wn(r*1.33,.27,a*.72,0,"triangle",.27,r*.9))}}function zM(i,e){if(p.inRoom||vt||Ze)return e;let t=p.time,n=t>=7&&t<9.5||t>=17&&t<19.5;for(let s of Ni){if(!s.open||s.layer!==p.layer||!s.wait||s.code==="F1"||pt(s.x-p.x,s.z-p.z)>23)continue;let r=Jh(s,s.index);if(r[2])for(let o=0;o<(n?4:2)&&e<Wi.length;o++){let a=o%2,l=(6-s.wait-.66*Math.floor(o/2)-2.21*a)/1.86;if(l<0||l>1)continue;let c=a?1-l:l,h=Math.sign(r[3]-r[1]),u=s.x+(o<2?1:-1)*c*1.53,f=s.z+h*(1.31+c*1.83);if(pt(u-p.x,f-p.z)<.63)continue;let d=Wi[e++];Ht(d,u,ws[s.layer]+(s.layer?.08:Mn(u,f)+.081+.65*(1-c)**5),f),d.rotation.y=Rn(o<2?1.53:-1.53,h*1.83)+Ne*a,d.visible=!0,d.act(at+o,1.28*i,i,"idle")}}return e}var xm=-999,Dh=-1;function Bd(){let i=innerWidth,e=innerHeight;if(i<1||e<1)return;Dh=p.quality,si.setPixelRatio(Mt(devicePixelRatio,[.84,1.05,1.45][Dh],[1024,1480,2112][Dh]/i)),si.setSize(i,e,!1),_n.aspect=i/e,_n.updateProjectionMatrix();let t=[1024,2048,2048][Dh];pn.shadow.mapSize.x!==t&&(pn.shadow.mapSize.set(t,t),pn.shadow.map?.dispose(),pn.shadow.map=null),oi=!0}function b1(){Um.value=p.time;let i=p.time,e=(i-6)*Ne/12,t=An(($(e)+.19)*3.04,0,1),n=An(1-oe($(e))/.569,0,1),s=p.rain,r=p.inRoom;pn.color.set(16772557).lerp(Vt(16750944),n).lerp(Vt(8427489),1-t),Ir.color.set(13295103).lerp(Vt(16768437),n*.46).lerp(Vt(7900371),1-t),Ir.groundColor.set(15314835).lerp(Vt(8937892),1-t),pn.intensity=r?p.curtain?.42:1.25:(s?.81:2.36)*(.4+.6*t),Ir.intensity=r?p.light?1.94:.81:1.53+t*.179,pd.intensity=r?.42:.26+t*.21,Kf.value=1-t+t*n*.52,Em.value=s?1:0,yn.fog.density=mn?.0021:r?.022:vt||Jn?.eye[1]>20?55e-5:Ml().mode===1?.006:.012,Sd.visible=!1;for(let o of n3)o.material.opacity=Kf.value*.86;for(let o of Zh)o.color.set(t<.65?16764251:16772272);if(yn.background.set(r?15980464:s?11783120:12245718).lerp(Vt(16234389),n*.61).lerp(Vt(2835052),1-t),(p.layer||mn)&&(yn.background.set(3492185),Ir.intensity=1.89,pn.intensity=mn?1.72:.91),!r&&!p.layer&&!mn){let o=p.weather===3?.37:p.weather===4?.54:p.weather===1?.24:0;yn.background.lerp(Vt(11648452),o),pn.intensity*=1-o,Ir.intensity*=.97+o*.17,p.weather===4&&(yn.fog.density*=2.3);let a=An(1-oe(i-5.42)/.94,0,1);yn.background.lerp(Vt(7374772),a*.83),Ir.color.lerp(Vt(9019367),a*.64)}if(yn.fog.color.copy(yn.background),!r&&!vt&&pt(pn.target.position.x-(Ze||p).x,pn.target.position.z-(Ze||p).z)>12&&(oi=!0),oi||oe(xm-i)>.1){xm=i,pn.position.set(r?3:-32*He(e),r?7:18+32*Ot($(e),0),r?4:23);let o=r||vt?0:(Ze||p).x,a=r||vt?0:(Ze||p).z;pn.position.x+=o,pn.position.z+=a,pn.target.position.set(o,r?0:p.layer?ws[p.layer]:Mn(o,a),a);let l=r?6.4:36;Object.assign(pn.shadow.camera,{left:-l,right:l,top:l,bottom:-l}),pn.shadow.camera.updateProjectionMatrix(),pn.shadow.normalBias=r?.008:.026,si.shadowMap.needsUpdate=!0,oi=!1}}var lr=new bs,zd=p.yaw;function _m(i,e,t,n){let s=$(t),r=He(t);for(let o of qs){let a=i-o.x,l=e-o.z;if(oe(a)>22+o.w/2||oe(l)>22+o.d/2||a*s+l*r>=0||o.k==="site"&&!(p.mask&4))continue;let c=He(o.rot),h=$(o.rot),u=Ot(oe(a*c-l*h)-o.w/2,oe(a*h+l*c)-o.d/2);if(u>=3.5)continue;let f=Vi(3.5-u,0,3.25);n.distance=Mt(n.distance,12-4*f),n.tilt=Ot(n.tilt,.47+.38*f)}}function w1(i=0){let e=p.inRoom,t=Ml(),n=t.mode,s=n===3&&!vt;xi.visible=!s&&!Ze;let r=t.yaw,o=An(t.tilt,.18,1.25),a=t.zoom,l=34,c=.86;n===1&&(l=13,a*=2.6,o=Ot(.65,o)),n===2&&(a=3.33*t.zoom/10,l=55,o=An(o*.45,.147,.619),c=1.21),e&&!s&&(o=Ot(.496,o),a=n===1?26.9*t.zoom/10:n===2?3.24*t.zoom/10:Ot(6.65,t.zoom*.634),l=n===1?13:44),e||(c+=p.layer?ws[p.layer]:Fh(p.x,p.z)),Pt&&!s&&(a*=1.19);let h=!Jn&&!vt&&!mn&&_n.aspect<1?An((1-_n.aspect)/.54,0,1):0;!s&&!Ze&&(l+=h*(e?[5,3,6][n]:[18,7,10][n]),a*=1+h*(e?.035:[.09,.04,.12][n])),vt&&(a=Ot(646,826/_n.aspect),l=34,r=p.orbit??.21,o=.821,c=1);let u=vt?0:p.x,f=vt?0:p.z;e&&!s&&n!==2&&(a*=Ft[p.roomId][3]**.68/1.9**.68,u*=.18,f*=.132,c=1.11),s&&(c=xi.position.y+(Pt?1.69:1.397),a=.003,o=t.tilt,l=67+h*(e?6:9)),Ze&&!vt&&(u=Ze.x,f=Ze.z,c=ws[p.layer]+1.6+(p.layer?0:Mn(u,f)),a=1.9*t.zoom,o=An(t.tilt,.24,1.19),s=!1,l=44+h*8),Ze&&Hs&&(s=!0,a=.002,o=An(t.tilt-.22,-.45,.54),c=ws[p.layer]+Ze.root.position.y+1.98,r=t.yaw+Ze.root.rotation.y,l=81),mn&&(u=0,f=42,c=-4,r=.14,o=.145,a=106,l=37);let d=!s&&!Ze&&!Jn&&!vt&&!mn,x=i>0&&d&&Hh?.mode===n?Hh:null,_={distance:a,tilt:-1/0},m=d&&!e&&!p.layer&&n===0;if(m&&_m(u,f,r,_),x){let A=1-Math.exp(-i*16);u=gi(x.x,u,A),f=gi(x.z,f,A),c=gi(x.h,c,A);let E=r-x.a;r=x.a+Rn($(E),He(E))*A,o=gi(x.b,o,A),m&&_m(u,f,r,_),a=Mt(_.distance,gi(x.d,_.distance,1-Math.exp(-i*6)))}else a=_.distance;o=Ot(o,_.tilt),Hh=d?{mode:n,x:u,z:f,h:c,a:r,b:o,d:a}:null;let g=a*$(o);Ht(_n,u+$(r)*a*He(o),c+g,f+He(r)*a*He(o)),lr.set(u,c,f),s&&lr.set(u-$(r)*He(o)*4,c-4*$(o),f-He(r)*He(o)*4),Jn&&(_n.position.fromArray(Jn.eye),lr.fromArray(Jn.look),l=Jn.fov,xi.visible=Jn.hero!==!1),_n.fov!==l&&(_n.fov=l,_n.updateProjectionMatrix()),zd=r,_n.lookAt(lr),Jn&&(u=lr.x,f=lr.z,c=lr.y);let y=_n.position.x-u,S=_n.position.z-f;g=_n.position.y-c,Tm.value.set(u,c,f,s||p.inRoom||vt||mn||Jn||Ze||p.layer?0:1),md.value=p.season||0,Hm(u,f,c,g,s);let M=Fo.get("studio");p.mask&4||(M.o.visible=!1,M.trim&&(M.trim.visible=!1)),Om.visible=!0;for(let A of Im){let E=An(((A.x-u)*y+(A.z-f)*S)/(y*y+S*S+.01),.01,1),v=!s&&!e&&!Jn&&!vt&&pt(u+E*y-A.x,f+E*S-A.z)<A.h*.41&&c+g*E>A.a.position.y+A.h*.29&&c+g*E<A.a.position.y+A.h*1.13;pt(A.x-u,A.z-f)>77&&!vt&&!Jn&&(v=!0),A.a.visible===v&&(A.a.visible=!v,oi=!0)}for(let A of _l){let E=s||_n.position.x*A.x+_n.position.z*A.z<1.88;!vt&&!e&&pt(A.x-u,A.z-f)>73&&(E=!1),E!==A.o.visible&&(A.o.visible=E,oi=!0)}}window.addEventListener("resize",Bd);Bd();var $f=0,ym=0,vm=0;function T1(i){if(requestAnimationFrame(T1),Xn.open||document.hidden)return;let e=p.eco?1e3/30:1e3/60;if(i-$f<e-1.8)return;$f=i-An(i-$f-e,-1,e*.66);let t=Mt(.08,Ot(.001,(i-ym)/1e3));ym=i,at+=t,Am.value=at,ad||as(t*ld/60),!vt&&!mn&&EM(t),RM(t),w1(t),$o(),h1(),b1(),Yv(),at-vm>.139&&(vm=at,Yo()),at-hm>12&&(xn(),hm=at),si.render(yn,_n),cd++,dl&&WM(),cd===2&&(dt("splash").hidden=!0)}function kM(){if(p.inRoom||p.layer||p.upper)return;let i=p;try{p={...i,inRoom:!0,roomId:0,x:0,z:1.62,mode:0,tilt:.72},pr(),w1(0),h1(),b1(),si.render(yn,_n)}finally{p=i,Di(),pr(),oi=!0}}var A1=["\u659C\u4FEF\u8DDF\u968F","\u8FDC\u7126\u4FEF\u89C6","\u8FD1\u8EAB\u8DDF\u968F","\u7B2C\u4E00\u4EBA\u79F0"];function kd(){let i=Math.floor(p.time*60);return"\u7B2C"+p.day+"\u5929  "+[Math.floor(i/60),i%60].map(e=>String(e).padStart(2,"0")).join(":")}function E1(){return p.inRoom&&(p.roomId===0||p.roomId!==4&&au[p.roomId]===p.id)}function GM(i,e){let t=String(p.camLock);i.getAttribute("aria-pressed")!==t&&i.setAttribute("aria-pressed",t);let n=p.camLock?"\u5DF2\u9501\u5B9A":"\u9501\u89C6\u89D2";e.textContent!==n&&(e.textContent=n)}var R1=[...dt("dock").querySelectorAll("[data-shortcut]")];function VM(i){for(let e of["keydown","keyup"])window.dispatchEvent(new KeyboardEvent(e,{code:i,bubbles:!0,cancelable:!0}))}for(let i of R1)i.onclick=()=>VM("Key"+i.dataset.shortcut);function HM(){for(let i of R1){let e=i.dataset.shortcut,t=Ze?e==="V"||e==="E":mn?e==="P":e==="I"?E1():e==="R"?p.inRoom:e!=="E";if(i.hidden===t&&(i.hidden=!t),e==="V"){let n=Ze?"\u8F66\u7A97":"\u89C6\u89D2";i.firstElementChild.textContent!==n&&(i.firstElementChild.textContent=n)}e==="K"&&GM(i,i.firstElementChild)}}function Yo(){dt("who").textContent=(p.inRoom?Ft[p.roomId][0]:mn?"\u8054\u5408\u5256\u9762":p.layer?zm[p.layer]:vt?"\u5168\u57CE\u603B\u89C8":Xo[wi()])+" \xB7 "+Wn[p.id].name,dt("clock").textContent=(p.weather===1?"\u2602":p.time<6||p.time>18?"\u263E":"\u2600")+"\u3000"+kd(),dt("purse").innerHTML="<i>C</i> "+p.wallet[p.id],dt("energy").textContent=p.eco?"\u8282\u80FD 30":"\u6D41\u7545 60",HM(),SM?.(),$o(),dt("toast").hidden=at>_1;let i=dt("prompt");if(i.innerHTML=vt?"<kbd>M</kbd>\u56DE\u5230\u8857\u4E0A\u3000\xB7\u3000\u62D6\u52A8\u7ED5\u884C":S1().map(e=>"<kbd>"+e.k+"</kbd>"+e.name).join("\u3000"),mn&&(i.innerHTML="X  \u56DE\u5230\u8857\u9053 \xB7 \u8DEF\u9762 / \u7BA1\u7EBF / \u7AD9\u5385 \u22125.6 m / \u7AD9\u53F0 \u221211.15 m"),!i.innerHTML&&p.layer===1&&(i.innerHTML="M1 \xB7 \u7AD9\u5385\u4E2D\u90E8\u4E0B\u7AD9\u53F0\u3000\u4E24\u7AEF\u5317\u4FA7\u56DE\u5730\u9762"),!i.innerHTML&&p.layer===2&&(i.innerHTML=p.x>190?"\u4E1C\u90CA\u6298\u8FD4\u7AD9 \xB7 \u4E2D\u592E\u9EC4\u7EBF\u5019\u8F66":"\u4E2D\u592E\u9EC4\u7EBF\u4E58\u8F66 \xB7 \u4E1C\u4FA7\u7535\u68AF\u56DE\u7AD9\u5385"),p.layer===0&&!i.innerHTML&&p.goal&&!p.inRoom){let e=p.goal,t=Rn(e.x-p.x,p.z-e.z)+zd;i.innerHTML='<span style="display:inline-block;transform:rotate('+t+'rad)">\u2191</span>\u3000'+e.name+" \xB7 "+Math.round(En(e))+" m"}i.hidden=!i.innerHTML}function Mm(){let i=p.inRoom;i&&p1(),g1(),_i=Pt=!1,zo=0,p.bike=null,p.roomId=0,p.inRoom=!1,i&&m1(!1),p.facing=2.66,mn=vt=In=!1,p.goal=null,p.upper=!1,p.layer=0,os(-145,-20.99),pr(),xn(),we("\u56DE\u5230 16 \u53F7\u95E8\u524D")}function Kn(){Xn.close(),qo(),xn(),Yo()}function Zo(i,e){qo(),xn(),Xn.innerHTML='<button id="done">\u56DE\u53BB\u3000\xD7</button><small>\u4EBA\u95F4\u70DF\u706B\u3000/\u3000YUZU LANE V</small><h2>'+i+"</h2>"+e,Xn.open||Xn.showModal(),dt("done").onclick=Kn}function hr(i,e,t,n=-1){return'<div class="row">'+i.map((s,r)=>'<button class="'+(n===r?"on":"")+'" data-set="'+e+'" data-id="'+r+'">'+s+"</button>").join("")+"</div>"}function ur(i,e){Xn.querySelectorAll('[data-set="'+i+'"]').forEach(t=>t.onclick=()=>e(Number(t.dataset.id)))}function C1(){Zo("\u8FD9\u4E00\u523B\u7684\u5149","<p>\u8857\u4E0A\u7684\u949F\u73B0\u5728\u662F "+kd()+"\u3002\u9009\u53D6\u65F6\u523B\u4F1A\u7559\u5728\u539F\u5730\uFF0C\u5546\u5E97\u8DDF\u968F\u8425\u4E1A\u65F6\u95F4\u3002</p>"+hr(["\u6E05\u6668 06:30","\u4E0A\u5348 09:20","\u65E5\u95F4 14:00","\u9EC4\u660F 17:55","\u84DD\u591C 20:15"],"hr")+"<h3>\u5B63\u8282 \xB7 \u9ED8\u8BA4\u6BCF\u4E03\u5929\u6362\u5B63</h3>"+hr(["\u76DB\u590F","\u6625\u82B1","\u79CB\u8272","\u51AC\u9752","\u968F\u65E5\u5386"],"season",null,p.holdSeason?p.season:4)+"<h3>\u5929\u6C14\u548C\u65F6\u95F4</h3>"+hr(["\u6674\u6717","\u5C0F\u96E8","\u96E8\u540E","\u591A\u4E91","\u8584\u96FE"],"rain",null,p.weather)+"<br>"+hr(["\u6682\u505C\u65F6\u95F4","\u5E38\u901F","\u5341\u500D\u901F","\u516D\u5341\u500D\u901F"],"rate",null,[0,1,10,60].indexOf(ad?0:ld))),ur("hr",i=>{p.time=[6.5,9.3334,14,17.917,20.25][i],oi=!0,Kn()}),ur("season",i=>{p.holdSeason=i!==4,p.season=p.holdSeason?i:[0,2,3,1][Math.floor((p.day-1)/7)%4],oi=!0,Kn()}),ur("rain",i=>{p.weather=i,p.rain=i===1||i===2,Kn()}),ur("rate",i=>{ad=i===0,ld=[1,1,10,60][i],Kn()})}function I1(i){Di(),p.mode=i,p.tilt=[.55,.686,.39,.075][i],vt=!1,we(A1[i]),Kn()}function fl(){Zo("\u6B47\u4E00\u4F1A\u513F","<p>WASD \u8D70\u8DEF\uFF0CShift \u8DD1\uFF0C\u7A7A\u683C\u8DF3\u3002\u62D6\u52A8\u753B\u9762\u6216\u7528\u65B9\u5411\u952E\u8F6C\u52A8\uFF0C\u6EDA\u8F6E\u7F29\u653E\u3002K \u9501\u89C6\u89D2\uFF0CV \u6362\u89C6\u89D2\u3002Y \u706F\u4E0B\u8BAE\u4E8B\uFF0CI \u5C4B\u5185\u5E03\u7F6E\uFF0C\u6309 E \u4E92\u52A8\uFF0CF \u501F\u8FD8\u8F66\uFF0C\u9A91\u8F66\u65F6 W \u52A0\u901F\u3001S \u5239\u8F66\u3001A D \u8F6C\u5411\u3002</p>"+(Ze?"":hr(A1,"view",null,p.mode)+'<div class="row" style="margin-top:8px"><button id="lockCam" class="'+(p.camLock?"on":"")+'">'+(p.camLock?"\u5DF2\u9501\u5B9A\u89C6\u89D2 \xB7 \u70B9\u51FB\u89E3\u9501 (K)":"\u9501\u5B9A\u5F53\u524D\u89C6\u89D2 (K)")+"</button></div>")+"<h3>\u753B\u8D28</h3>"+hr(["\u4F4E","\u4E2D","\u9AD8"],"q",null,p.quality)+"<br>"+hr(["\u8282\u80FD 30 FPS","\u6D41\u7545 60 FPS"],"fps",null,p.eco?0:1)+'<h3>\u4ECE\u54EA\u513F\u5F00\u59CB</h3><p>\u4ECE\u5E8A\u8FB9\u8D70\u5230\u5370\u5237\u684C\uFF0C\u5370\u597D\u5361\u7247\u540E\u6295\u8FDB\u95E8\u4E1C\u7684\u7EA2\u90AE\u7B52\u3002\u53BB\u4E2D\u592E\u52A8\u7269\u56ED\u627E\u5927\u8C61\u8E29\u8E29\u80CC\u548C\u5C0F\u732A\u732A\u76AE\u73A9\uFF01J \u8857\u574A\uFF0CB \u968F\u8EAB\u888B\uFF0CR \u770B\u770B\u5C4B\u91CC\uFF0CT \u5929\u6C14\uFF0CG \u6325\u624B\u6216\u8F66\u94C3\uFF0CH \u51C0\u5C4F\uFF0CP \u4E0B\u8F7D\u7167\u7247\u3002</p><div class="row"><button id="slots5">\u4FDD\u5B58\u4E0E\u56DE\u8BFB</button><button id="nav">N \u6563\u6B65\u5730\u56FE</button><button id="fauna">\u{1F43E} \u751F\u7269\u624B\u8D26</button><button id="audio">L \u58F0\u97F3</button><button id="return">\u56DE\u5BB6</button><button id="again">\u56DE\u5230\u5DF7\u53E3</button><button id="research">U \u57CE\u5E02\u7814\u7A76</button></div><p>\u5728\u7AD9\u724C\u65C1\u6309 E \u4E0A\u4E0B\u8F66\u3002X \u5256\u9762\uFF0CN \u6807\u8BB0\u6CBF\u9014\u76EE\u6807\u3002\u25C6 \u4E3A\u53EF\u8FDB\u5165\u5BA4\u5185\u3002</p>'),dt("slots5").onclick=iM,dt("nav").onclick=tu,dt("fauna").onclick=Or,dt("research").onclick=()=>Go(wi()),dt("audio").onclick=Od,dt("return").onclick=()=>{Kn(),Mm(),ko(!0)},ur("view",I1),dt("lockCam")&&(dt("lockCam").onclick=()=>{p.camLock=!p.camLock,we(p.camLock?"\u5DF2\u9501\u5B9A\u89C6\u89D2 \xB7 \u65B9\u5411\u952E\u5FAE\u8C03":"\u5DF2\u89E3\u9501\u89C6\u89D2"),xn(),Yo(),fl()}),ur("q",i=>{p.quality=i,Bd(),fl()}),ur("fps",i=>{p.eco=!i,fl()}),dt("again").onclick=()=>{vt=!1,Mm(),Kn()}}function P1(){Km()}function dd(){if(mn||p.layer)return we("\u5148\u56DE\u5230\u5730\u9762");if(Ze)return we("\u5148\u4E0B\u8F66\u518D\u770B\u5730\u56FE");if(p.inRoom)return we("\u5148\u8D70\u51FA\u5BA4\u5185\uFF0C\u518D\u770B\u5168\u666F");vt=!vt,Di(),oi=!0,Yo()}dt("menu").onclick=fl;dt("book").onclick=()=>P1();dt("purse").onclick=()=>Oo();dt("clock").onclick=C1;dt("map").onclick=dd;dt("energy").onclick=()=>{p.eco=!p.eco,xn(),Yo()};Xn.addEventListener("cancel",i=>{i.preventDefault(),Kn()});addEventListener("keydown",i=>{if(Xn.open){["KeyY","KeyI","KeyU","KeyJ","KeyT","KeyB","KeyL","KeyN","KeyR"].includes(i.code)&&Kn();return}if(!i.repeat){if(i.code==="KeyI")return l1();if(i.code==="KeyY")return vM();if(i.code==="Escape"){i.preventDefault(),mn?(Di(),mn=!1,pr()):vt?dd():fl();return}if(i.code==="KeyU")return Go(p.inRoom?wi(Ft[p.roomId][1],Ft[p.roomId][2]):wi((Ze||p).x,(Ze||p).z));if(i.code==="KeyX"&&!p.inRoom&&!Ze&&!vt){mn=!mn,Di(),pr();return}if(i.code==="KeyH"){rd.hidden=!rd.hidden,$o();return}if(mn){i.code==="KeyP"&&(dl=!0);return}if(i.code==="KeyK"&&!Ze){p.camLock=!p.camLock,we(p.camLock?"\u5DF2\u9501\u5B9A\u89C6\u89D2 \xB7 \u65B9\u5411\u952E\u5FAE\u8C03":"\u5DF2\u89E3\u9501\u89C6\u89D2"),xn(),Yo();return}i.code==="KeyM"&&dd(),i.code==="KeyT"&&C1(),i.code==="KeyJ"&&P1(),Ze&&i.code==="KeyV"&&(Hs=!Hs,Bo.yaw=Hs?2.03:p.yaw,Bo.tilt=Hs?.28:.51,Di()),!Ze&&i.code==="KeyV"&&I1((p.mode+1)%4),i.code==="KeyP"&&vt&&(dl=!0),vt&&i.code==="KeyN"&&tu(),vt&&i.code==="KeyB"&&Oo(),!(vt||Xn.open)&&(i.code==="KeyR"&&p.inRoom&&(_i&&Ud(),n1()),i.code==="KeyB"&&Oo(),i.code==="KeyG"&&(Pt?Bn("bell"):an("wave",2.35)),i.code==="KeyP"&&(dl=!0),i.code==="KeyN"&&tu(),i.code==="KeyL"&&Od(),!_i&&!Pt&&i.code==="Space"&&!Lr&&(Wh=3.84,i.preventDefault()),["KeyE","KeyF","KeyQ"].includes(i.code)&&S1().find(e=>e.k===i.code.slice(3))?.fn(),/^(Key[WASD]|ShiftLeft|ShiftRight|Arrow(Left|Right|Up|Down))$/.test(i.code)&&cu.add(i.code))}});addEventListener("keyup",i=>cu.delete(i.code));addEventListener("blur",()=>{qo(),xn()});document.addEventListener("visibilitychange",qo);addEventListener("pagehide",()=>{qo(),xn()});dr.onpointerdown=i=>{dr.setPointerCapture(i.pointerId),document.activeElement?.blur()};dr.onpointermove=i=>{if(!dr.hasPointerCapture(i.pointerId)||!i.buttons)return;if(vt){p.orbit=(p.orbit??.434)-i.movementX*.007;return}let e=Ml(),t=e.mode===3||Hs;(!p.camLock||t)&&(e.yaw-=i.movementX*.006),i.movementY&&(e.tilt=An(e.tilt+i.movementY*(t?.004:-.004),t?-.82:.2,1.235))};dr.onwheel=i=>{let e=Ml();e.zoom=An(e.zoom+i.deltaY*.015,7.4,23.8),i.preventDefault()};window.lane={get state(){return{...structuredClone(p),onboard:Hs,altitude:xi.position.y,audio:dn?.state,aboard:Ze?.code||!1,loads:km,dropsLOD:Gm,near:qs.filter(i=>i.trim).length,stops:Ni.map(i=>[i.code,i.index,i.wait,i.x,i.z]),auto:In,halt:ll,trainX:Ad.position.x,people:ls.map(i=>[i.id,i.o.position.x,i.o.position.z,i.mode]),actors5:Number(xi.visible)+(p.inRoom?+!!pi?.visible+Id.filter(i=>i.k===p.roomId).reduce((i,e)=>i+Number(e.host.visible)+Number(e.client.visible),0):Wi.filter(i=>i.visible).length+ls.filter(i=>i.o.visible).length),pass5:fd,tiles5:[...Ro.values()].filter(i=>i.p.visible).length,steps:cd,ride:Pt,rideYaw:Lo,seat:_i,vista:vt,elapsed:at,tri:si.info.render.triangles,calls:si.info.render.calls,geometry:si.info.memory.geometries,textures:si.info.memory.textures,draw:[dr.width,dr.height],eye:_n.position.toArray(),look:lr.toArray(),fov:_n.fov}}};kM();requestAnimationFrame(T1);var dl=!1;function WM(){dl=!1;let i=(p.inRoom?Ft[p.roomId][0]:Xo[wi((Ze||p).x,(Ze||p).z)])+"-"+p.day+"-"+Date.now();dr.toBlob(e=>{if(!e)return we("\u6682\u672A\u80FD\u4FDD\u5B58");let t=document.createElement("a");t.href=URL.createObjectURL(e),t.download="\u67DA\u706F\u91CC-"+i+".png",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3),p.photos.push(i),xn(),we("\u7167\u7247\u5DF2\u4EA4\u7ED9\u6D4F\u89C8\u5668\u4FDD\u5B58")})}var L1=["\u957F\u8DE8\u5E93\u623F\u548C\u77ED\u9A73\u8F66\u5171\u4EAB\u4E00\u5757\u786C\u5730\u3002\u591C\u73ED\u4ECE\u5DF7\u91CC\u8FC7\u6765\uFF0C\u5728\u5206\u62E3\u4ED3\u9886\u4E00\u5355\uFF0C\u9001\u5230\u65E9\u5B89\u4FBF\u5229\u5E97\u3002","\u5DF7\u53E3\u7684\u65E9\u9910\u548C\u591C\u73ED\u5728\u516D\u70B9\u76F8\u9047\u3002\u95E8\u724C\u4E0A\u697C\u662F\u79DF\u5C4B\uFF0C\u80CC\u540E\u7684\u5C0F\u56ED\u7531\u6574\u6761\u8857\u5171\u7528\u3002\u5317\u95E8\u80FD\u4E0D\u80FD\u5E38\u5F00\uFF1F","\u8001\u94C1\u8DEF\u65C1\u4FDD\u7559\u4E86\u7EC7\u673A\u3001\u952F\u6728\u95F4\u548C\u9676\u7A91\u3002\u5E26\u4E00\u5F20\u81EA\u5370\u7684\u660E\u4FE1\u7247\u53BB\u7248\u753B\u5BA4\uFF0C\u770B\u770B\u4ECA\u5929\u5F81\u4EC0\u4E48\u7A3F\u3002","\u677F\u697C\u4E4B\u95F4\u7559\u4E0B\u63A5\u9001\u5B69\u5B50\u7684\u7A7A\u573A\u3002\u4E24\u5C45\u5BA4\u91CC\uFF0C\u5907\u8BFE\u684C\u5230\u4E86\u665A\u996D\u65F6\u95F4\u8FD8\u8981\u817E\u7ED9\u5B69\u5B50\u3002","\u5171\u7528\u5EAD\u9662\u628A\u5C0F\u5B66\u3001\u4F4F\u5B85\u548C\u56FE\u4E66\u9986\u63A5\u5728\u4E00\u8D77\u3002\u8FD1\u5904\u5C31\u6709\u4E66\uFF0C\u590D\u8BCA\u5374\u8981\u8FC7\u6CB3\u3002","\u659C\u6392\u5854\u697C\u628A\u9633\u5149\u8BA9\u7ED9\u4E2D\u592E\u7EFF\u5730\u3002\u5927\u5802\u3001\u5171\u4EAB\u5DE5\u4F4D\u4E0E\u9910\u5385\u5728\u4E0A\u73ED\u65F6\u95F4\u6700\u5FD9\u3002","\u98DF\u7269\u3001\u65E7\u7269\u3001\u4E0D\u540C\u8BED\u8A00\u7684\u62DB\u724C\u5728\u68DA\u4E0B\u76F8\u9047\u3002\u66F4\u65B0\u540E\u9646\u5C9A\u80FD\u4F4F\u56DE\u644A\u4F4D\u65C1\u8FB9\uFF0C\u4EE3\u4EF7\u662F\u66F4\u9AD8\u7684\u623F\u79DF\u3002","\u5929\u6865\u8FDE\u7740\u4E24\u5EA7\u5854\u697C\uFF0C\u5730\u9762\u6709\u9152\u5E97\u548C\u77ED\u73ED\u3002\u6E05\u6668\u5230\u5C97\u7684\u4FDD\u6D01\u73ED\u957F\u8981\u4ECE\u8239\u5DE5\u91CC\u51FA\u53D1\u3002","\u5DE5\u88C5\u6309\u73ED\u6B21\u6536\u597D\uFF0C\u4E24\u5F20\u5E8A\u53EA\u9694\u4E00\u628A\u6905\u5B50\u3002\u6CBF\u5824\u8D70\uFF0C\u9694\u58C1\u662F\u5E26\u6CF3\u6C60\u7684\u72EC\u95E8\u4F4F\u5B85\u3002","\u516D\u4E2A\u6CF3\u6C60\u548C\u4E00\u6392\u72EC\u4EAB\u6C34\u9762\u7684\u5EAD\u9662\u3002\u6253\u5F00\u6B65\u6865\uFF0C\u770B\u770B\u54EA\u4E9B\u4F4F\u6237\u7684\u901A\u52E4\u8FD8\u9700\u8981\u7ED5\u884C\u3002","\u5C42\u5C42\u667E\u6652\u7684\u51FA\u79DF\u623F\u4E0E\u5BF9\u5CB8\u7684\u529E\u516C\u697C\u9694\u6C34\u76F8\u671B\u3002\u4F4F\u5F97\u8FD1\u4E0D\u4EE3\u8868\u8D70\u5F97\u8FD1\u3002","\u4FEE\u7406\u94FA\u548C\u5E06\u5E03\u884C\u63A5\u7740\u7801\u5934\u7684\u8BA2\u5355\u3002\u5357\u5CB8\u4E0D\u662F\u4E00\u6761\u7EAF\u7CB9\u7684\u4F11\u95F2\u5E26\u3002","\u5E97\u94FA\u697C\u4E0A\u8FD8\u6709\u65E9\u73ED\u4EBA\u7684\u5BB6\u3002\u8BD5\u7740\u5728\u5F00\u8239\u4EE5\u524D\u4ECE\u7530\u79BE\u5BB6\u53BB\u5317\u5CB8\u3002","\u516C\u5171\u8BCA\u6240\u4E0E\u9605\u89C8\u5BA4\u76F8\u90BB\uFF0C\u5317\u90E8\u5C45\u6C11\u590D\u8BCA\u65F6\u5374\u9700\u8981\u8DE8\u6CB3\u3002","\u65E9\u996D\u644A\u5728\u95E8\u5C97\u5916\uFF0C\u9001\u9910\u3001\u53D6\u4EF6\u548C\u667E\u6652\u5171\u7528\u540C\u4E00\u7247\u9662\u843D\u3002","\u524D\u5ECA\u3001\u5145\u7535\u8F66\u9053\u4E0E\u8349\u576A\u5360\u636E\u8857\u89D2\uFF0C\u5C4B\u540E\u7684\u5149\u4F0F\u548C\u8F66\u5E93\u670D\u52A1\u540C\u4E00\u6237\u4EBA\u5BB6\u3002","\u76C6\u683D\u3001\u7384\u5173\u4E0E\u552E\u8D27\u673A\u6324\u5728\u7535\u7EBF\u6746\u65C1\u7684\u7A84\u7F1D\u91CC\u3002\u5367\u5BA4\u6CBF\u8FDB\u6DF1\u5C55\u5F00\u3002","\u6298\u9876\u4E0E\u9AD8\u7A97\u4E0B\uFF0C\u82B1\u5E97\u548C\u9732\u53F0\u628A\u5BB6\u95E8\u53E3\u53D8\u6210\u4E86\u8DEF\u4EBA\u7684\u505C\u7559\u5904\u3002","\u70DF\u56F1\u548C\u51F8\u7A97\u7EF4\u6301\u8FDE\u7EED\u7684\u8857\u5899\uFF0C\u524D\u9662\u548C\u4E0D\u540C\u989C\u8272\u7684\u95E8\u628A\u6BCF\u5BB6\u5206\u5F00\u3002","\u7A84\u5C71\u5899\u671D\u5411\u6162\u884C\u9053\uFF0C\u80CC\u9762\u7D27\u9760\u62A4\u5CB8\u3002\u4ECE\u53F0\u9636\u53BB\u770B\u6E21\u8239\u3002","\u697C\u4E0B\u53EF\u7A7F\u884C\u7684\u67F1\u5ECA\u662F\u90BB\u5C45\u7684\u5BA2\u5385\uFF0C\u98DF\u9601\u548C\u82B1\u623F\u4E0D\u6015\u9635\u96E8\u3002","\u5207\u89D2\u8BA9\u51FA\u6B65\u884C\u8F6C\u89D2\uFF0C\u5916\u5708\u7684\u767E\u53F6\u7A97\u548C\u5185\u9662\u7684\u906E\u9634\u6811\u5404\u81EA\u7F13\u548C\u65E5\u6652\u3002","\u6728\u677F\u3001\u5C4B\u9762\u5149\u4F0F\u3001\u5171\u8015\u7566\u548C\u5730\u5E93\u5355\u8F66\u628A\u65E5\u5E38\u51FA\u884C\u4E0E\u79CD\u690D\u653E\u5728\u4E00\u8D77\u3002"],Sm=[["\u4E5D\u79CD\u95E8\u524D",[14,15,16,17,18,19,20,21,22]],["\u79DF\u5C4B\u5230\u91D1\u878D\u6E2F",[10,6,7]],["\u7801\u5934\u4E0E\u5EAD\u9662",[0,8,9,19]],["\u5DE5\u5382\u518D\u751F",[11,0,2]],["\u706F\u706B\u4E0E\u591C\u73ED",[1,6,12]],["\u516C\u5171\u751F\u6D3B",[3,4,13]],["\u9AD8\u5904\u4E0E\u4F4E\u5904",[5,1,8,9]]];function XM(i){let e=385,t=e*361,n=new Int32Array(t).fill(-1),s=new Int32Array(t),r=0,o=1,a=(_,m)=>Math.round(_)+192+e*(Math.round(m)+192),l=_=>_%e-192,c=_=>Math.floor(_/e)-192,h=a(p.x,p.z),u=h,f=1/0;s[0]=h,n[h]=h;let d=qM();for(;r<o;){let _=s[r++],m=l(_),g=c(_),y=pt(i.x-m,i.z-g);if(y<f&&(u=_,f=y,y<.81))break;for(let S of[1,-1,e,-e]){let M=_+S;n[M]===-1&&!d[M]&&(n[M]=_,s[o++]=M)}}let x=[];for(;u!==h;)x.push([l(u),c(u)]),u=n[u];return x.reverse()}var Jf;function qM(){if(Jf?.mask===p.mask)return Jf;let i=new Uint8Array(385*361),e=([t,n,s,r],o=.36)=>{for(let a=Ot(-192,Math.ceil(n-o));a<=Mt(168,r+o);a++)i.fill(1,(a+192)*385+192+Ot(-192,Math.ceil(t-o)),(a+192)*385+193+Mt(192,Math.floor(s+o)))};for(let t of xd)e(t);for(let t of Wo)t.i||e([t.x-1.4,t.z-1.76,t.x+1.4,t.z-.3]);for(let t of[[-192,-192,-192,168],[192,-192,192,168],[-192,-192,192,-192],[-192,168,192,168],[147,-69.5,181,-46.5],[-192,68,-87.6,98],[87.6,68,192,98],[-76.4,68,p.mask&2?-11.8:76.4,98]])e(t);return p.mask&2&&e([-8.2,68,76.4,98]),p.mask&1||e([-141.5,-39.21,-136.5,-38.79]),i.mask=p.mask,Jf=i}function Dr(i,e,t,n=!1){p.upper&&Td(!1,Math.sign(p.x)||1),p.goal={name:i,x:e,z:t},In=n&&!p.layer&&!p.inRoom&&!Pt&&!Ze&&!mn&&!vt,ul=In?XM(p.goal):[],we(In?"\u8DDF\u8D70\u4E2D \xB7 WASD \u53EF\u63A5\u624B":"\u5DF2\u6807\u8BB0 "+i)}var N1=Mi.places.flatMap((i,e)=>i.box.map(([t,n,s,r])=>({place:i,i:e,x:t,z:-r,w:s-t,h:r-n}))),D1='<rect x="-192" y="-192" width="384" height="360" rx="13" fill="#ffebc7"/><path d="M-192 83H192" stroke="#74bbca" stroke-width="30"/>'+Mi.roads.map(([i,e,t,n])=>`<path stroke="#beb6a3" stroke-width="7" d="M${i} ${-e}L${t} ${-n}"/>`).join("");function U1(i){return N1.map(({place:e,i:t,x:n,z:s,w:r,h:o})=>{let a=`<rect x="${n}" y="${s}" width="${r}" height="${o}" rx="3" fill="#${e.color}" opacity="${i&&p.seen.includes(t)?.89:.56}"/>`;return i?`<g data-go="${i(e.name,e.entry[0],-e.entry[1])}">${a}<text x="${n+r/2}" y="${s+o/2+2}">${r<25?e.id:e.name}</text></g>`:a}).join("")}function F1(i,e){return i.stops.filter(([t,,n])=>n&&oe(t)<=192).map(([t,,n,s])=>`<circle ${e?`data-go="${i.layer?e("M1  \u6F6E\u95E8  Quay",26.5,32):e(Cd(i,n,s),t,s)}"`:""} cx="${t}" cy="${s}" r="${e?2.8:5}" fill="white" stroke="#244e48" stroke-width="${e?1:2}"/>`).join("")}function O1(){let i=p.goal;i&&!(p.mask&4)&&Ft.some(([e,t,n],s)=>Br[s]?.policyC&&(i.name===e||i.x===t&&i.z===n))&&(p.goal=null,ul=[],In=!1)}O1();var eu=dt("minimap"),pl=dt("miniOpen"),qh=dt("miniToggle"),rl=dt("miniZoom"),Uh=dt("miniInfo"),YM=Ni.map((i,e)=>`<path fill="none" stroke="${["#228476","#e78443","#436284","#913a66"][e]}" stroke-width="2.6" stroke-opacity=".75" stroke-dasharray="${e===3?"5 3":""}" d="${["M-148 0H170","M174 40H23V44H174","M19 70L42 96","M-32 48H32"][e]}"/>`).join(""),ZM=N1.map(({place:i,x:e,z:t,w:n,h:s})=>{let r=i.name.length>5?i.name.slice(0,4):i.name;return`<text class="mm-zone" x="${(e+n/2).toFixed(1)}" y="${(t+s/2+3).toFixed(1)}">${r}</text>`}).join("")+'<text class="mm-river" x="-118" y="86">\u767D\u6C99\u6CB3</text><text class="mm-river" x="118" y="86">\u767D\u6C99\u6CB3</text>';function wo(i){let e=Ft.find(([t])=>t.includes(i));return e?[e[1],e[2]]:null}var $M=[["\u52A8\u7269\u56ED",Pi,ml,"#3e9b5c"],["16\u53F7",-145,-22,"#d85d3f"],["\u591C\u5E02",...wo("\u4E07\u8BED\u665A\u5E02")||[137,-26],"#df8630"],["\u65E7\u4E66\u5C4B",...wo("\u65E7\u4E66\u5C4B")||[-130,-108],"#8d5837"],["\u56FE\u4E66\u9986",...wo("\u56FE\u4E66\u9986")||[61,-118],"#40718a"],["\u8BCA\u6240",...wo("\u8BCA\u6240")||[119,149],"#c64c5d"],["\u7248\u753B\u5BA4",...wo("\u7248\u753B\u5BA4")||[-139,-94],"#7e5194"],["\u5496\u5561",...wo("\u5357\u98CE\u5496\u5561")||[-130,-25],"#2f7872"],["M1\u5730\u94C1",26.5,32,"#913a66"],["\u767D\u6C99\u6E21",19,70,"#3a6ea5"]],JM=$M.map(([i,e,t,n])=>`<g transform="translate(${e} ${t})"><circle r="4.6" fill="${n}" stroke="#fff" stroke-width="1.6"/><text class="mm-lm" y="-7.5">${i}</text></g>`).join("");pl.innerHTML=`<svg id="miniSvg" viewBox="-196 -196 392 368" aria-hidden="true">
  <g id="miniBase">${D1}${U1()}<rect x="31" y="7" width="36" height="18.5" rx="4" fill="#90c772" stroke="#538d47" stroke-width="1.4"/></g>
  <g id="miniRoutes">${YM}</g>
  <g id="miniPolicy" stroke-linecap="round">
    <path id="miniGate" d="M-146 -39h14" stroke-width="7"/>
    <path id="miniBridge" d="M-10 67v32" stroke="#fff7cd" stroke-width="7"/>
  </g>
  <g id="miniStops">${Ni.map(i=>F1(i)).join("")}</g>
  <g id="miniHomes" fill="#ffca43" stroke="#815120" stroke-width="1.5">
    ${Ft.map(([,i,e],t)=>`<circle data-home="${t}" cx="${i}" cy="${e}" r="3.4"/>`).join("")}
  </g>
  <g id="miniLabels">${ZM}</g>
  <g id="miniLandmarks">${JM}</g>
  <g id="miniPeople" fill="#245e58" stroke="#ffffec" stroke-width="1.6">
    ${ls.map(i=>`<circle r="4.2"><title>${Pn(i.id)}</title></circle>`).join("")}
  </g>
  <g id="miniGoal" fill="#a33566" stroke="white" stroke-width="2.4">
    <circle r="8.5" fill="none" stroke="#a33566" stroke-width="4"/>
    <path d="M0 -11L8.5 7.5L0 4L-8.5 7.5Z"/>
  </g>
  <g id="miniPlayer">
    <path d="M0 0L-21 -32Q0 -44 21 -32Z" fill="#d4432f" fill-opacity=".42" stroke="#fff4dc" stroke-width="1.8"/>
    <circle r="6.8" fill="#d4432f" stroke="#fff" stroke-width="3"/>
  </g>
</svg>`;var KM=dt("miniSvg"),jM=[...dt("miniPeople").children],il=-1;function ss(i,e,t){i.getAttribute(e)!==String(t)&&i.setAttribute(e,t)}function $o(){let i=p.inRoom||!!p.layer||vt||mn||rd.hidden||!!Jn;if(eu.hidden!==i&&(eu.hidden=i),i)return;pl.hidden===p.miniMap&&(pl.hidden=!p.miniMap),rl.hidden===p.miniMap&&(rl.hidden=!p.miniMap),Uh.hidden===p.miniMap&&(Uh.hidden=!p.miniMap),ss(qh,"aria-expanded",p.miniMap);let e=p.miniMap?"\u6536\u8D77":"\u5C0F\u5730\u56FE";qh.textContent!==e&&(qh.textContent=e);let t=p.miniZoom?"\u5168\u57CE":"\u653E\u5927";if(rl.textContent!==t&&(rl.textContent=t),pl.classList.toggle("full",!p.miniZoom),!p.miniMap)return;il!==p.mask&&(il=p.mask,ss(dt("miniGate"),"stroke",il&1?"#268868":"#aa4832"),ss(dt("miniBridge"),"display",il&2?"inline":"none"),ss(dt("miniHomes").children[7],"display",il&4?"inline":"none"));let n=(A,E)=>`translate(${A.toFixed(2)} ${E.toFixed(2)})`;for(let A of ls){let{x:E,z:v}=A.o.position;ss(jM[A.id],"transform",n(E,v))}let{x:s,z:r}=Ze||p,o=-196,a=-196,l=392,c=368;p.miniZoom&&(l=c=152,o=An(s-76,-196,196-l),a=An(r-76,-196,172-c)),ss(KM,"viewBox",`${o.toFixed(1)} ${a.toFixed(1)} ${l} ${c}`),ss(dt("miniPlayer"),"transform",n(s,r)+` rotate(${-zd*180/Ne})`);let h=p.goal,f=(pt(s-Pi,r-ml)<22?"\u67DA\u706F\u52A8\u7269\u56ED":Xo[wi(s,r)])+(h?` \u2192 ${h.name} ${Math.round(pt(h.x-s,h.z-r))}m`:"");Uh.textContent!==f&&(Uh.textContent=f);let d=dt("miniGoal");if(ss(d,"display",h?"inline":"none"),!h)return;let x=p.miniZoom?10:12,_=o+x,m=o+l-x,g=a+x,y=a+c-x,S=h.x<_||h.x>m||h.z<g||h.z>y;ss(d.firstElementChild,"display",S?"none":"inline"),ss(d.lastElementChild,"display",S?"inline":"none");let M=Rn(h.x-s,r-h.z)*180/Ne;ss(d,"transform",S?n(An(h.x,_,m),An(h.z,g,y))+` rotate(${M})`:n(h.x,h.z))}for(let i of["pointerdown","pointerup","click"])eu.addEventListener(i,e=>e.stopPropagation());eu.addEventListener("keydown",i=>{(i.code==="Space"||i.code==="Enter")&&i.stopPropagation()});pl.onclick=tu;qh.onclick=()=>{p.miniMap=!p.miniMap,$o(),xn()};rl.onclick=()=>{p.miniZoom=!p.miniZoom,$o(),xn()};function tu(){let i=Ze?.x??(p.inRoom?Ft[p.roomId][1]:p.x),e=Ze?.z??(p.inRoom?Ft[p.roomId][2]:p.z),t=[],n=p.goal,s=(l,c,h)=>(t.push([l,c,h]),t.length-1),r=(l,c,h)=>'<button data-go="'+s(l,c,h)+'">'+l+"</button>",o='<svg viewBox="-196 -196 392 368" class="atlas">'+D1+U1(s);for(let[l,c]of Ni.entries())o+='<path fill="none" stroke="'+["#228476","#e78443","#436284","#913a66"][l]+'" stroke-width="2.3" d="'+["M-148 0H170","M174 40H23V44H174","M19 70L42 96","M-32 48H32"][l]+'"/>',o+=F1(c,s);let a=Ft.map(([l,c,h],u)=>Br[u]?.policyC&&!(p.mask&4)?"":(o+='<circle data-go="'+s(l,c,h)+'" cx="'+c+'" cy="'+h+'" r="2.3" fill="#ffce53" stroke="#61473c"/>',r(l,c,h))).join("");n&&(o+='<circle cx="'+n.x+'" cy="'+n.z+'" r="6" fill="none" stroke="#af3134" stroke-width="2"/>'),o+='<circle cx="'+i+'" cy="'+e+'" r="4" fill="#e44c37" stroke="white" stroke-width="1.8"/></svg>',Zo("\u4EBA\u95F4\u70DF\u706B\u3000"+p.seen.length+" / 23","<p>"+Xo[wi(i,e)]+"\u3000\xB7\u3000\u7EA2\u70B9\u662F\u4F60\uFF0C\u767D\u70B9\u662F\u8F66\u7AD9\uFF0C\u91D1\u70B9\u53EF\u5165\u5185\u3002\u9009\u5730\u70B9\u540E\u53EF\u8DDF\u8D70\u3002"+(n?"\u76EE\u6807\u3000"+n.name:"")+"</p>"+o+'<h3>\u{1F43E} \u67DA\u706F\u52A8\u7269\u56ED\u4E0E\u840C\u5BA0</h3><div class="tiles">'+r("\u67DA\u706F\u52A8\u7269\u56ED \xB7 \u5357\u95E8",Pi,25.5)+r("\u{1F418} \u5927\u8C61 \xB7 \u8E29\u8E29\u80CC",...sl("caicaibei"))+r("\u{1F437} \u5C0F\u732A \xB7 \u732A\u76AE",...sl("zhupi"))+r("\u{1F9AB} \u6C34\u8C5A \xB7 \u67DA\u58A9\u58A9",...sl("youdun"))+r("\u{1F98C} \u6885\u82B1\u9E7F \xB7 \u82D4\u82D4",...sl("taitai"))+'<button id="openFauna">\u{1F4D6} \u6253\u5F00\u751F\u7269\u624B\u8D26</button></div><details><summary>\u8857\u574A\u5C0F\u4E8B \xB7 '+Object.keys(p.visitedStalls).length+' / 23</summary><div class="tiles">'+Zi.map(([l,c,h])=>r(h,l,c)).join("")+'</div></details><h3>\u9AD8\u4F4E\u8857</h3><div class="tiles">'+r("\u6652\u84DD\u5ECA\u897F\u9636",-13,-148)+r("\u6652\u84DD\u5ECA\u4E1C\u68AF",4,-151)+r("\u65E7\u8F68\u9AD8\u53F0",-160,-155)+'</div><h3>\u7535\u8F66 \xB7 \u5DF4\u58EB \xB7 \u6E21\u8239 \xB7 \u5730\u4E0B</h3><div class="tiles">'+Ni.map(l=>l.layer?"":l.stops.filter(c=>c[2]).map(c=>r(Cd(l,c[2],c[3]),c[0],c[3])).join("")).join("")+Wo.filter(l=>!l.i).map(l=>r(l.label,l.x,l.z)).join("")+'</div><h3>\u95E8\u724C\u548C\u65E5\u5E38</h3><div class="tiles">'+a+r("\u4E95\u5DF7\u82B1\u5E8A",-145,-49)+r("\u7EA2\u90AE\u7B52",-141,-22)+r("\u67DA\u5B50\u6811",-145,-54)+r("\u8857\u8FB9\u82B1\u644A",40,-10)+r("\u591C\u5E02",125,-31)+r("\u6478\u6478\u67DA\u76AE",-147,-20)+r("\u5750\u5728\u6811\u4E0B",53.8,26.2)+r("\u897F\u57E0 \xB7 \u8239\u5DE5\u7076",-146,38)+'</div><h3>\u6563\u6B65\u7B7E</h3><div class="tiles">'+Sm.map(([l],c)=>'<button data-tour="'+c+'">'+l+"</button>").join("")+'</div><h3>\u5341\u6237\u5C45\u6C11 \xB7 \u6B64\u523B</h3><div class="tiles">'+ls.map(l=>r(Pn(l.id),l.o.position.x,l.o.position.z)).join("")+"</div>"),Xn.scrollTop=0,dt("openFauna")&&(dt("openFauna").onclick=Or),Xn.querySelectorAll("[data-tour]").forEach(l=>l.onclick=()=>{let[c,h]=Sm[+l.dataset.tour];Et(c,"\u6309\u987A\u5E8F\u9009\u4E00\u7AD9\uFF0C\u6216\u6311\u559C\u6B22\u7684\u5730\u65B9\u5F00\u59CB\u3002",h.map(u=>{let f=Mi.places[u];return[(p.seen.includes(u)?"\u2713 ":"")+f.name,()=>Dr(f.name,f.entry[0],-f.entry[1],!0)]}))}),Xn.querySelectorAll("[data-go]").forEach(l=>l.onclick=()=>{let c=t[+l.dataset.go];Et(c[0],X3(...c)+"<p>\u76F4\u7EBF "+Math.round(pt(c[1]-i,c[2]-e))+" \u7C73\u3002\u5730\u9762\u6B65\u884C\u53EF\u81EA\u52A8\u8DDF\u8D70\uFF0C\u6309\u65B9\u5411\u952E\u8F6C\u52A8\u955C\u5934\u3002</p>",[["\u6807\u8BB0\u65B9\u5411",()=>Dr(...c)],["\u8DDF\u8D70\u81F3\u9644\u8FD1",()=>Dr(...c,!0)],["\u8857\u533A\u6863\u6848",()=>Go(wi(c[1],c[2]))]])})}function Go(i){let e=Mi.places[i],t=e.routes[p.mask],n=[["A \u4E95\u5DF7\u5F00\u95E8","\u6DF1\u591C\u7A7F\u884C\u7F29\u77ED\u8DEF\u7A0B\uFF0C\u4E5F\u4F1A\u5E26\u6765\u566A\u58F0\u3002"],["B \u767D\u6C99\u6B65\u6865","\u7A7F\u8D8A\u539F\u672C\u79C1\u7528\u7684\u5CB8\u7EBF\uFF0C\u6539\u53D8\u4E24\u5CB8\u53EF\u8FBE\u6027\u3002"],["C \u4E07\u8BED\u66F4\u65B0","\u9646\u5C9A\u642C\u5165\u5E02\u573A\u65C1\uFF0C\u6708\u652F\u51FA\u589E\u52A0 130 C\u3002"]];Zo(e.name+"  /  \u57CE\u5E02\u672D\u8BB0","<p>"+L1[i]+"</p><p>\u865A\u6784\u5B9E\u9A8C \xB7 \u539F\u89C4\u5212\u53F0\u8D26\uFF0C\u5E74\u4EE3 "+e.year+"\u3002\u5730\u5757 "+e.land+" \u33A1\u3000\u697C\u9762 "+e.gfa+" \u33A1\u3000\u8986\u76D6 "+e.bcr+"%\u3000\u5BB9\u79EF\u7387 "+e.far+"\u3000\u4F4F\u5B85 "+e.units+"\u3000\u5C97\u4F4D "+(e.jobs??"\u672A\u8BA1")+"\u3000\u8DDD\u897F\u57E0\u88C5\u5378\u53E3\uFF08\u76F4\u7EBF m\uFF09 "+e.truck+"</p><p>\u7AD9\u53E3 "+t.metro+" m\u3000\u8BCA\u6240 "+t.clinic+" m\u3000\u516C\u56ED "+t.park+" m</p><h3>\u653F\u7B56\u5B9E\u9A8C \xB7 \u53EF\u7EC4\u5408</h3>"+hr(n.map(([s],r)=>(p.mask&1<<r?"\u2713 ":"")+s),"policy")+"<p>"+n.map(([,s])=>s).join(" ")+"</p><h3>\u5341\u6237\u6708\u8D26 \xB7 C</h3><table><tr><th>\u6237</th><th>\u33A1</th><th>\u6536\u5165</th><th>\u79DF\u91D1</th><th>\u7ED3\u4F59</th><th>\u901A\u52E4 min</th></tr>"+Wn.map(s=>{let r=s.versions[p.mask];return"<tr>"+[s.name,r.area,s.wage,r.rent,r.balance,r.minutes].map(o=>"<td>"+o+"</td>").join("")+"</tr>"}).join("")+'</table><p>\u7ED3\u4F59\u6263\u9664\u79DF\u91D1\u3001\u5FC5\u8981\u652F\u51FA\u548C\u4EA4\u901A\u3002\u5B9E\u9A8C\u4F1A\u6309\u5DEE\u989D\u8C03\u6574\u94B1\u5305\uFF0C\u4FDD\u7559\u4E2A\u4EBA\u6D88\u8D39\u3002</p><h3>1935 \u2192 1985 \u2192 2026</h3><p>\u6C34\u8FD0\u548C\u7EBA\u7EC7\u50AC\u751F\u5DE5\u4EBA\u8857\u5DF7\uFF0C\u5317\u4FA7\u677F\u697C\u548C\u5B66\u6821\u968F\u4EBA\u53E3\u589E\u957F\u3002\u6E2F\u53E3\u9010\u6B65\u8F6C\u5411\u5546\u52A1\uFF0C\u4ED3\u5E93\u548C\u4F4E\u79DF\u5DE5\u4F4D\u9762\u4E34\u66F4\u65B0\u3002X \u67E5\u770B\u5730\u4E0A\u5730\u4E0B\u5256\u9762\u3002</p><div class="tiles">'+Mi.places.map((s,r)=>'<button data-place="'+r+'">'+s.name+"</button>").join("")+"</div>"),ur("policy",s=>{if(Ze||p.inRoom||Pt||p.layer||oe(p.z-83)<16||En({x:-139,z:-39})<4)return Et("\u8BF7\u5148\u8D70\u5230\u5730\u9762\u5B89\u5168\u5904","\u8FC7\u6865\u3001\u4E58\u8F66\u3001\u5165\u5BA4\u548C\u95E8\u4E0B\u4E0D\u80FD\u5207\u6362\u3002");let r=p.mask;p.mask^=1<<s,O1(),$o(),Wn.forEach((o,a)=>p.wallet[a]+=o.versions[p.mask].balance-o.versions[r].balance),In=!1,oi=!0,xn(),Go(i)}),Xn.querySelectorAll("[data-place]").forEach(s=>s.onclick=()=>Go(+s.dataset.place)),Xn.scrollTop=0,dt("openFauna")&&(dt("openFauna").onclick=Or)}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
