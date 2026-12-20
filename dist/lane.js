(()=>{var B0=0,Ku=1,z0=2;var Tr=1,k0=2,_o=3,ar=0,xi=1,_s=2,Ar=0,yo=1,ju=2,Qu=3,ef=4,G0=5;var Er=100,V0=101,H0=102,W0=103,X0=104,q0=200,Y0=201,Z0=202,$0=203,tf=204,nf=205,J0=206,K0=207,j0=208,Q0=209,ep=210,tp=211,np=212,ip=213,sp=214,jl=0,Ql=1,ec=2,no=3,tc=4,nc=5,ic=6,sc=7,Oc=0,rp=1,op=2,ys=0,sf=1,rf=2,of=3,af=4,lf=5,cf=6,hf=7;var uf=300,Rr=301,vo=302,Bc=303,zc=304,rc=1e3,hs=1001,oc=1002,$n=1003,ap=1004;var Ha=1005;var pi=1006,kc=1007;var Bs=1008;var Mi=1009,ff=1010,df=1011,Mo=1012,Gc=1013,ts=1014,Gi=1015,ns=1016,Vc=1017,Hc=1018,Cr=1020,pf=35902,mf=35899,gf=1021,xf=1022,is=1023,Ns=1026,zs=1027,Wc=1028,Xc=1029,lr=1030,qc=1031;var Yc=1033,Wa=33776,Xa=33777,qa=33778,Ya=33779,Zc=35840,$c=35841,Jc=35842,Kc=35843,jc=36196,Qc=37492,eh=37496,th=37488,nh=37489,Za=37490,ih=37491,sh=37808,rh=37809,oh=37810,ah=37811,lh=37812,ch=37813,hh=37814,uh=37815,fh=37816,dh=37817,ph=37818,mh=37819,gh=37820,xh=37821,_h=36492,yh=36494,vh=36495,Mh=36283,Sh=36284,$a=36285,bh=36286;var la=2300,ac=2301,Jl=2302,zu=2303,ku=2400,Gu=2401,Vu=2402;var lp=3200;var wh=0,cp=1,ks="",di="srgb",ca="srgb-linear",ha="linear",jt="srgb";var Kl=7680;var hp=519,up=512,fp=513,dp=514,_f=515,pp=516,mp=517,yf=518,vf=519,gp=35044,Mf=35048;var Sf="300 es",zi=2e3,io=2001;function K1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function j1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xp(){let i=ua("canvas");return i.style.display="block",i}var i0={},so=null;function bf(...i){let e="THREE."+i.shift();so?so("log",e,...i):console.log(e,...i)}function _p(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function lt(...i){i=_p(i);let e="THREE."+i.shift();if(so)so("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ft(...i){i=_p(i);let e="THREE."+i.shift();if(so)so("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ra(...i){let e=i.join(" ");e in i0||(i0[e]=!0,lt(...i))}function yp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var vp={[jl]:jl,[ec]:ic,[tc]:tc,[no]:nc,[Ql]:Ql,[ic]:ec,[sc]:sc,[nc]:no},us=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},oi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var du=Math.PI/180,lc=180/Math.PI;function So(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(oi[i&255]+oi[i>>8&255]+oi[i>>16&255]+oi[i>>24&255]+"-"+oi[e&255]+oi[e>>8&255]+"-"+oi[e>>16&15|64]+oi[e>>24&255]+"-"+oi[t&63|128]+oi[t>>8&255]+"-"+oi[t>>16&255]+oi[t>>24&255]+oi[n&255]+oi[n>>8&255]+oi[n>>16&255]+oi[n>>24&255]).toLowerCase()}function Ft(i,e,t){return Math.max(e,Math.min(t,i))}function Q1(i,e){return(i%e+e)%e}function pu(i,e,t){return(1-t)*i+t*e}function Mp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function wf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function eg(i,e){if(e.constructor===Float32Array)return i;let t=wf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function tg(i,e){if(e.constructor===Float32Array)return i;let t=wf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},fs=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(u!==_||c!==f||l!==d||h!==g){let m=c*f+l*d+h*g+u*_;m<0&&(f=-f,d=-d,g=-g,_=-_,m=-m);let x=1-a;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);x=Math.sin(x*y)/S,a=Math.sin(a*y)/S,c=c*x+f*a,l=l*x+d*a,h=h*x+g*a,u=u*x+_*a}else{c=c*x+f*a,l=l*x+d*a,h=h*x+g*a,u=u*x+_*a;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+c*d-l*f,e[t+1]=c*g+h*f+l*u-a*d,e[t+2]=l*g+h*d+a*f-c*u,e[t+3]=h*g-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(s0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(s0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mu.copy(this).projectOnVector(e),this.sub(mu)}reflect(e){return this.sub(mu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mu=new H,s0=new fs,dt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],m=s[3],x=s[6],y=s[1],S=s[4],M=s[7],A=s[2],E=s[5],v=s[8];return r[0]=o*_+a*y+c*A,r[3]=o*m+a*S+c*E,r[6]=o*x+a*M+c*v,r[1]=l*_+h*y+u*A,r[4]=l*m+h*S+u*E,r[7]=l*x+h*M+u*v,r[2]=f*_+d*y+g*A,r[5]=f*m+d*S+g*E,r[8]=f*x+d*M+g*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return ra("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gu.makeScale(e,t)),this}rotate(e){return ra("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gu.makeRotation(-e)),this}translate(e,t){return ra("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gu=new dt,r0=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),o0=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ng(){let i={enabled:!0,workingColorSpace:ca,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===jt&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===jt&&(s.r=to(s.r),s.g=to(s.g),s.b=to(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ks?ha:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ca]:{primaries:e,whitePoint:n,transfer:ha,toXYZ:r0,fromXYZ:o0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:di},outputColorSpaceConfig:{drawingBufferColorSpace:di}},[di]:{primaries:e,whitePoint:n,transfer:jt,toXYZ:r0,fromXYZ:o0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:di}}}),i}var Gt=ng();function Ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function to(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Gr,cc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Gr===void 0&&(Gr=ua("canvas")),Gr.width=e.width,Gr.height=e.height;let s=Gr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Gr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ua("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ls(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ls(t[n]/255)*255):t[n]=Ls(t[n]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ig=0,ro=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=So(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xu(s[o].image)):r.push(xu(s[o]))}else r=xu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function xu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}var sg=0,_u=new H,mi=class i extends us{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hs,s=hs,r=pi,o=Bs,a=is,c=Mi,l=i.DEFAULT_ANISOTROPY,h=ks){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=So(),this.name="",this.source=new ro(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(_u).x}get height(){return this.source.getSize(_u).y}get depth(){return this.source.getSize(_u).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rc:e.x=e.x-Math.floor(e.x);break;case hs:e.x=e.x<0?0:1;break;case oc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rc:e.y=e.y-Math.floor(e.y);break;case hs:e.y=e.y<0?0:1;break;case oc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mi.DEFAULT_IMAGE=null;mi.DEFAULT_MAPPING=uf;mi.DEFAULT_ANISOTROPY=1;var un=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],_=c[2],m=c[6],x=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,M=(d+1)/2,A=(x+1)/2,E=(h+f)/4,v=(u+_)/4,b=(g+m)/4;return S>M&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=v/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=b/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=v/r,s=b/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ft(this.x,e.x,t.x),this.y=Ft(this.y,e.y,t.y),this.z=Ft(this.z,e.z,t.z),this.w=Ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ft(this.x,e,t),this.y=Ft(this.y,e,t),this.z=Ft(this.z,e,t),this.w=Ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hc=class extends us{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new un(0,0,e,t),this.scissorTest=!1,this.viewport=new un(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mi({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:pi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ro(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gi=class extends hc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fa=class extends mi{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var uc=class extends mi{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=hs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Xt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,_,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,g,_,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=g,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Vr.setFromMatrixColumn(e,0).length(),r=1/Vr.setFromMatrixColumn(e,1).length(),o=1/Vr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+g*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=g+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,g=l*h,_=l*u;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,g=l*h,_=l*u;t[0]=f-_*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,_=a*u;t[0]=c*h,t[4]=g*l-d,t[8]=f*l+_,t[1]=c*u,t[5]=_*l+f,t[9]=d*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=_-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+g,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*c,d=o*l,g=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rg,e,og)}lookAt(e,t,n){let s=this.elements;return Ei.subVectors(e,t),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),js.crossVectors(n,Ei),js.lengthSq()===0&&(Math.abs(n.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),js.crossVectors(n,Ei)),js.normalize(),Tl.crossVectors(Ei,js),s[0]=js.x,s[4]=Tl.x,s[8]=Ei.x,s[1]=js.y,s[5]=Tl.y,s[9]=Ei.y,s[2]=js.z,s[6]=Tl.z,s[10]=Ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],x=n[14],y=n[3],S=n[7],M=n[11],A=n[15],E=s[0],v=s[4],b=s[8],U=s[12],N=s[1],C=s[5],I=s[9],B=s[13],L=s[2],X=s[6],j=s[10],$=s[14],ue=s[3],ee=s[7],K=s[11],ie=s[15];return r[0]=o*E+a*N+c*L+l*ue,r[4]=o*v+a*C+c*X+l*ee,r[8]=o*b+a*I+c*j+l*K,r[12]=o*U+a*B+c*$+l*ie,r[1]=h*E+u*N+f*L+d*ue,r[5]=h*v+u*C+f*X+d*ee,r[9]=h*b+u*I+f*j+d*K,r[13]=h*U+u*B+f*$+d*ie,r[2]=g*E+_*N+m*L+x*ue,r[6]=g*v+_*C+m*X+x*ee,r[10]=g*b+_*I+m*j+x*K,r[14]=g*U+_*B+m*$+x*ie,r[3]=y*E+S*N+M*L+A*ue,r[7]=y*v+S*C+M*X+A*ee,r[11]=y*b+S*I+M*j+A*K,r[15]=y*U+S*B+M*$+A*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],_=e[7],m=e[11],x=e[15],y=c*d-l*f,S=a*d-l*u,M=a*f-c*u,A=o*d-l*h,E=o*f-c*h,v=o*u-a*h;return t*(_*y-m*S+x*M)-n*(g*y-m*A+x*E)+s*(g*S-_*A+x*v)-r*(g*M-_*E+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],_=e[13],m=e[14],x=e[15],y=t*a-n*o,S=t*c-s*o,M=t*l-r*o,A=n*c-s*a,E=n*l-r*a,v=s*l-r*c,b=h*_-u*g,U=h*m-f*g,N=h*x-d*g,C=u*m-f*_,I=u*x-d*_,B=f*x-d*m,L=y*B-S*I+M*C+A*N-E*U+v*b;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/L;return e[0]=(a*B-c*I+l*C)*X,e[1]=(s*I-n*B-r*C)*X,e[2]=(_*v-m*E+x*A)*X,e[3]=(f*E-u*v-d*A)*X,e[4]=(c*N-o*B-l*U)*X,e[5]=(t*B-s*N+r*U)*X,e[6]=(m*M-g*v-x*S)*X,e[7]=(h*v-f*M+d*S)*X,e[8]=(o*I-a*N+l*b)*X,e[9]=(n*N-t*I-r*b)*X,e[10]=(g*E-_*M+x*y)*X,e[11]=(u*M-h*E-d*y)*X,e[12]=(a*U-o*C-c*b)*X,e[13]=(t*C-n*U+s*b)*X,e[14]=(_*S-g*A-m*y)*X,e[15]=(h*A-u*S+f*y)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,g=r*u,_=o*h,m=o*u,x=a*u,y=c*l,S=c*h,M=c*u,A=n.x,E=n.y,v=n.z;return s[0]=(1-(_+x))*A,s[1]=(d+M)*A,s[2]=(g-S)*A,s[3]=0,s[4]=(d-M)*E,s[5]=(1-(f+x))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(g+S)*v,s[9]=(m-y)*v,s[10]=(1-(f+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Vr.set(s[0],s[1],s[2]).length(),a=Vr.set(s[4],s[5],s[6]).length(),c=Vr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ki.copy(this);let l=1/o,h=1/a,u=1/c;return Ki.elements[0]*=l,Ki.elements[1]*=l,Ki.elements[2]*=l,Ki.elements[4]*=h,Ki.elements[5]*=h,Ki.elements[6]*=h,Ki.elements[8]*=u,Ki.elements[9]*=u,Ki.elements[10]*=u,t.setFromRotationMatrix(Ki),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=zi,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(a===zi)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===io)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=zi,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(a===zi)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===io)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vr=new H,Ki=new Xt,rg=new H(0,0,0),og=new H(1,1,1),js=new H,Tl=new H,Ei=new H,a0=new Xt,l0=new fs,Ds=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return a0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(a0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return l0.setFromEuler(this),this.setFromQuaternion(l0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ds.DEFAULT_ORDER="XYZ";var da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ag=0,c0=new H,Hr=new fs,As=new Xt,Al=new H,Ko=new H,lg=new H,cg=new fs,h0=new H(1,0,0),u0=new H(0,1,0),f0=new H(0,0,1),d0={type:"added"},hg={type:"removed"},Wr={type:"childadded",child:null},yu={type:"childremoved",child:null},ei=class i extends us{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ag++}),this.uuid=So(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new Ds,n=new fs,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Xt},normalMatrix:{value:new dt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.multiply(Hr),this}rotateOnWorldAxis(e,t){return Hr.setFromAxisAngle(e,t),this.quaternion.premultiply(Hr),this}rotateX(e){return this.rotateOnAxis(h0,e)}rotateY(e){return this.rotateOnAxis(u0,e)}rotateZ(e){return this.rotateOnAxis(f0,e)}translateOnAxis(e,t){return c0.copy(e).applyQuaternion(this.quaternion),this.position.add(c0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(h0,e)}translateY(e){return this.translateOnAxis(u0,e)}translateZ(e){return this.translateOnAxis(f0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(As.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Al.copy(e):Al.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?As.lookAt(Ko,Al,this.up):As.lookAt(Al,Ko,this.up),this.quaternion.setFromRotationMatrix(As),s&&(As.extractRotation(s.matrixWorld),Hr.setFromRotationMatrix(As),this.quaternion.premultiply(Hr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ft("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(d0),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null):ft("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hg),yu.child=e,this.dispatchEvent(yu),yu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),As.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),As.multiply(e.parent.matrixWorld)),e.applyMatrix4(As),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(d0),Wr.child=e,this.dispatchEvent(Wr),Wr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,e,lg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,cg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ei.DEFAULT_UP=new H(0,1,0);ei.DEFAULT_MATRIX_AUTO_UPDATE=!0;ei.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ps=class extends ei{constructor(){super(),this.isGroup=!0,this.type="Group"}},ug={type:"move"},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ps,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ps,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ps,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),x=this._getHandJoint(l,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ug)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ps;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qs={h:0,s:0,l:0},El={h:0,s:0,l:0};function vu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Mt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=di){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Gt.workingColorSpace){if(e=Q1(e,1),t=Ft(t,0,1),n=Ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=vu(o,r,e+1/3),this.g=vu(o,r,e),this.b=vu(o,r,e-1/3)}return Gt.colorSpaceToWorking(this,s),this}setStyle(e,t=di){function n(r){r!==void 0&&parseFloat(r)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=di){let n=Sp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ls(e.r),this.g=Ls(e.g),this.b=Ls(e.b),this}copyLinearToSRGB(e){return this.r=to(e.r),this.g=to(e.g),this.b=to(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=di){return Gt.workingToColorSpace(ai.copy(this),e),Math.round(Ft(ai.r*255,0,255))*65536+Math.round(Ft(ai.g*255,0,255))*256+Math.round(Ft(ai.b*255,0,255))}getHexString(e=di){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Gt.workingColorSpace){Gt.workingToColorSpace(ai.copy(this),t);let n=ai.r,s=ai.g,r=ai.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Gt.workingColorSpace){return Gt.workingToColorSpace(ai.copy(this),t),e.r=ai.r,e.g=ai.g,e.b=ai.b,e}getStyle(e=di){Gt.workingToColorSpace(ai.copy(this),e);let t=ai.r,n=ai.g,s=ai.b;return e!==di?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Qs),this.setHSL(Qs.h+e,Qs.s+t,Qs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Qs),e.getHSL(El);let n=pu(Qs.h,El.h,t),s=pu(Qs.s,El.s,t),r=pu(Qs.l,El.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ai=new Mt;Mt.NAMES=Sp;var pa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Mt(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ma=class extends ei{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ds,this.environmentIntensity=1,this.environmentRotation=new Ds,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ji=new H,Es=new H,Mu=new H,Rs=new H,Xr=new H,qr=new H,p0=new H,Su=new H,bu=new H,wu=new H,Tu=new un,Au=new un,Eu=new un,ir=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ji.subVectors(e,t),s.cross(ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ji.subVectors(s,t),Es.subVectors(n,t),Mu.subVectors(e,t);let o=ji.dot(ji),a=ji.dot(Es),c=ji.dot(Mu),l=Es.dot(Es),h=Es.dot(Mu),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,g=(o*h-a*c)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Rs)===null?!1:Rs.x>=0&&Rs.y>=0&&Rs.x+Rs.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Rs)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Rs.x),c.addScaledVector(o,Rs.y),c.addScaledVector(a,Rs.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Tu.setScalar(0),Au.setScalar(0),Eu.setScalar(0),Tu.fromBufferAttribute(e,t),Au.fromBufferAttribute(e,n),Eu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Tu,r.x),o.addScaledVector(Au,r.y),o.addScaledVector(Eu,r.z),o}static isFrontFacing(e,t,n,s){return ji.subVectors(n,t),Es.subVectors(e,t),ji.cross(Es).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ji.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),ji.cross(Es).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Xr.subVectors(s,n),qr.subVectors(r,n),Su.subVectors(e,n);let c=Xr.dot(Su),l=qr.dot(Su);if(c<=0&&l<=0)return t.copy(n);bu.subVectors(e,s);let h=Xr.dot(bu),u=qr.dot(bu);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(Xr,o);wu.subVectors(e,r);let d=Xr.dot(wu),g=qr.dot(wu);if(g>=0&&d<=g)return t.copy(r);let _=d*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(qr,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return p0.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(p0,a);let x=1/(m+_+f);return o=_*x,a=f*x,t.copy(n).addScaledVector(Xr,o).addScaledVector(qr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ds=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Qi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Qi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Qi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Qi):Qi.fromBufferAttribute(r,o),Qi.applyMatrix4(e.matrixWorld),this.expandByPoint(Qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Rl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rl.copy(n.boundingBox)),Rl.applyMatrix4(e.matrixWorld),this.union(Rl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Qi),Qi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(jo),Cl.subVectors(this.max,jo),Yr.subVectors(e.a,jo),Zr.subVectors(e.b,jo),$r.subVectors(e.c,jo),er.subVectors(Zr,Yr),tr.subVectors($r,Zr),yr.subVectors(Yr,$r);let t=[0,-er.z,er.y,0,-tr.z,tr.y,0,-yr.z,yr.y,er.z,0,-er.x,tr.z,0,-tr.x,yr.z,0,-yr.x,-er.y,er.x,0,-tr.y,tr.x,0,-yr.y,yr.x,0];return!Ru(t,Yr,Zr,$r,Cl)||(t=[1,0,0,0,1,0,0,0,1],!Ru(t,Yr,Zr,$r,Cl))?!1:(Il.crossVectors(er,tr),t=[Il.x,Il.y,Il.z],Ru(t,Yr,Zr,$r,Cl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Cs=[new H,new H,new H,new H,new H,new H,new H,new H],Qi=new H,Rl=new ds,Yr=new H,Zr=new H,$r=new H,er=new H,tr=new H,yr=new H,jo=new H,Cl=new H,Il=new H,vr=new H;function Ru(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){vr.fromArray(i,r);let a=s.x*Math.abs(vr.x)+s.y*Math.abs(vr.y)+s.z*Math.abs(vr.z),c=e.dot(vr),l=t.dot(vr),h=n.dot(vr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Bn=new H,Pl=new Ne,fg=0,Ii=class extends us{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gp,this.updateRanges=[],this.gpuType=Gi,this.version=0,this._normalizationScale=e!==void 0?wf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pl.fromBufferAttribute(this,t),Pl.applyMatrix3(e),this.setXY(t,Pl.x,Pl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix3(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):eg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):tg(e,this.array)}};var ga=class extends Ii{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xa=class extends Ii{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Qt=class extends Ii{constructor(e,t,n){super(new Float32Array(e),t,n)}},dg=new ds,Qo=new H,Cu=new H,es=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):dg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qo.subVectors(e,this.center);let t=Qo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Qo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qo.copy(e.center).add(Cu)),this.expandByPoint(Qo.copy(e.center).sub(Cu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pg=0,Bi=new Xt,Iu=new ei,Jr=new H,Ri=new ds,ea=new ds,Zn=new H,ti=class i extends us{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=So(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(K1(e)?xa:ga)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new dt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bi.makeRotationFromQuaternion(e),this.applyMatrix4(Bi),this}rotateX(e){return Bi.makeRotationX(e),this.applyMatrix4(Bi),this}rotateY(e){return Bi.makeRotationY(e),this.applyMatrix4(Bi),this}rotateZ(e){return Bi.makeRotationZ(e),this.applyMatrix4(Bi),this}translate(e,t,n){return Bi.makeTranslation(e,t,n),this.applyMatrix4(Bi),this}scale(e,t,n){return Bi.makeScale(e,t,n),this.applyMatrix4(Bi),this}lookAt(e){return Iu.lookAt(e),Iu.updateMatrix(),this.applyMatrix4(Iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ri.setFromBufferAttribute(r),this.morphTargetsRelative?(Zn.addVectors(this.boundingBox.min,Ri.min),this.boundingBox.expandByPoint(Zn),Zn.addVectors(this.boundingBox.max,Ri.max),this.boundingBox.expandByPoint(Zn)):(this.boundingBox.expandByPoint(Ri.min),this.boundingBox.expandByPoint(Ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new es);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Ri.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ea.setFromBufferAttribute(a),this.morphTargetsRelative?(Zn.addVectors(Ri.min,ea.min),Ri.expandByPoint(Zn),Zn.addVectors(Ri.max,ea.max),Ri.expandByPoint(Zn)):(Ri.expandByPoint(ea.min),Ri.expandByPoint(ea.max))}Ri.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Zn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Zn.fromBufferAttribute(a,l),c&&(Jr.fromBufferAttribute(e,l),Zn.add(Jr)),s=Math.max(s,n.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ii(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let U=0;U<n.count;U++)a[U]=new H,c[U]=new H;let h=new H,u=new H,f=new H,d=new Ne,g=new Ne,_=new Ne,m=new H,x=new H;function y(U,N,C){l[U]=l[N]=l[C]=1,h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,N),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,U),g.fromBufferAttribute(r,N),_.fromBufferAttribute(r,C),u.sub(h),f.sub(h),g.sub(d),_.sub(d);let I=1/(g.x*_.y-_.x*g.y);isFinite(I)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(I),x.copy(f).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(I),a[U].add(m),a[N].add(m),a[C].add(m),c[U].add(x),c[N].add(x),c[C].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let U=0,N=S.length;U<N;++U){let C=S[U],I=C.start,B=C.count;for(let L=I,X=I+B;L<X;L+=3)y(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let M=new H,A=new H,E=new H,v=new H;function b(U){E.fromBufferAttribute(s,U),v.copy(E);let N=a[U];M.copy(N),M.sub(E.multiplyScalar(E.dot(N))).normalize(),A.crossVectors(v,N);let I=A.dot(c[U])<0?-1:1;o.setXYZW(U,M.x,M.y,M.z,I)}for(let U=0,N=n.count;U<N;++U)l[U]&&b(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ii(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,a=new H,c=new H,l=new H,h=new H,u=new H;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zn.fromBufferAttribute(e,t),Zn.normalize(),e.setXYZ(t,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let x=0;x<h;x++)f[g++]=l[d++]}return new Ii(f,h,u)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Pu=new H,mg=new H,gg=new dt,Ci=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Pu.subVectors(n,t).cross(mg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Pu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gg.getNormalMatrix(e),s=this.coplanarPoint(Pu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},xg=0,Us=class extends us{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=So(),this.name="",this.type="Material",this.blending=yo,this.side=ar,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tf,this.blendDst=nf,this.blendEquation=Er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=no,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kl,this.stencilZFail=Kl,this.stencilZPass=Kl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ci().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Is=new H,Lu=new H,Ll=new H,Nl=new H,_a=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Is)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Is.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Is.copy(this.origin).addScaledVector(this.direction,t),Is.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Lu.copy(e).add(t).multiplyScalar(.5),Ll.copy(t).sub(e).normalize(),Nl.copy(this.origin).sub(Lu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ll),a=Nl.dot(this.direction),c=-Nl.dot(Ll),l=Nl.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*c-a,f=o*a-c,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Lu).addScaledVector(Ll,f),d}intersectSphere(e,t){if(e.radius<0)return null;Is.subVectors(e.center,this.origin);let n=Is.dot(this.direction),s=Is.dot(Is)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Is)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,g=t.x-o.x,_=t.y-o.y,m=t.z-o.z,x=n.x-o.x,y=n.y-o.y,S=n.z-o.z,M=Math.abs(c),A=Math.abs(l),E=Math.abs(h),v,b,U,N,C,I,B,L,X,j,$,ue;if(M>=A&&M>=E?(U=c,I=u,X=g,ue=x,c>=0?(v=l,b=h,N=f,C=d,B=_,L=m,j=y,$=S):(v=h,b=l,N=d,C=f,B=m,L=_,j=S,$=y)):A>=E?(U=l,I=f,X=_,ue=y,l>=0?(v=h,b=c,N=d,C=u,B=m,L=g,j=S,$=x):(v=c,b=h,N=u,C=d,B=g,L=m,j=x,$=S)):(U=h,I=d,X=m,ue=S,h>=0?(v=c,b=l,N=u,C=f,B=g,L=_,j=x,$=y):(v=l,b=c,N=f,C=u,B=_,L=g,j=y,$=x)),U===0)return null;let ee=v/U,K=b/U,ie=1/U,_e=N-ee*I,He=C-K*I,te=B-ee*X,Ee=L-K*X,We=j-ee*ue,it=$-K*ue,Fe=We*Ee-it*te,st=_e*it-He*We,gn=te*He-Ee*_e;if(s){if(Fe<0||st<0||gn<0)return null}else if((Fe<0||st<0||gn<0)&&(Fe>0||st>0||gn>0))return null;let ht=Fe+st+gn;if(ht===0)return null;let Ct=ie*(Fe*I+st*X+gn*ue);return(ht>0?Ct<0:Ct>0)?null:this.at(Ct/ht,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ps=class extends Us{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ds,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},m0=new Xt,Mr=new _a,Dl=new es,g0=new H,Ul=new H,Fl=new H,Ol=new H,Nu=new H,Bl=new H,x0=new H,zl=new H,li=class extends ei{constructor(e=new ti,t=new ps){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Bl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Nu.fromBufferAttribute(u,e),o?Bl.addScaledVector(Nu,h):Bl.addScaledVector(Nu.sub(t),h))}t.add(Bl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Dl.copy(n.boundingSphere),Dl.applyMatrix4(r),Mr.copy(e.ray).recast(e.near),!(Dl.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(Dl,g0)===null||Mr.origin.distanceToSquared(g0)>(e.far-e.near)**2))&&(m0.copy(r).invert(),Mr.copy(e.ray).applyMatrix4(m0),!(n.boundingBox!==null&&Mr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Mr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],x=o[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,A=S;M<A;M+=3){let E=a.getX(M),v=a.getX(M+1),b=a.getX(M+2);s=kl(this,x,e,n,l,h,u,E,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,x=_;m<x;m+=3){let y=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);s=kl(this,o,e,n,l,h,u,y,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],x=o[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,A=S;M<A;M+=3){let E=M,v=M+1,b=M+2;s=kl(this,x,e,n,l,h,u,E,v,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=g,x=_;m<x;m+=3){let y=m,S=m+1,M=m+2;s=kl(this,o,e,n,l,h,u,y,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function _g(i,e,t,n,s,r,o,a){let c;if(e.side===xi?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===ar,a),c===null)return null;zl.copy(a),zl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(zl);return l<t.near||l>t.far?null:{distance:l,point:zl.clone(),object:i}}function kl(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Ul),i.getVertexPosition(c,Fl),i.getVertexPosition(l,Ol);let h=_g(i,e,t,n,Ul,Fl,Ol,x0);if(h){let u=new H;ir.getBarycoord(x0,Ul,Fl,Ol,u),s&&(h.uv=ir.getInterpolatedAttribute(s,a,c,l,u,new Ne)),r&&(h.uv1=ir.getInterpolatedAttribute(r,a,c,l,u,new Ne)),o&&(h.normal=ir.getInterpolatedAttribute(o,a,c,l,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new H,materialIndex:0};ir.getNormal(Ul,Fl,Ol,f.normal),h.face=f,h.barycoord=u}return h}var ya=class extends mi{constructor(e=null,t=1,n=1,s,r,o,a,c,l=$n,h=$n,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var va=class extends Ii{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Kr=new Xt,_0=new Xt,Gl=[],y0=new ds,yg=new Xt,ta=new li,na=new es,ao=class extends li{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new va(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ds),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Kr),y0.copy(e.boundingBox).applyMatrix4(Kr),this.boundingBox.union(y0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new es),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Kr),na.copy(e.boundingSphere).applyMatrix4(Kr),this.boundingSphere.union(na)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ta.geometry=this.geometry,ta.material=this.material,ta.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),na.copy(this.boundingSphere),na.applyMatrix4(n),e.ray.intersectsSphere(na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Kr),_0.multiplyMatrices(n,Kr),ta.matrixWorld=_0,ta.raycast(e,Gl);for(let o=0,a=Gl.length;o<a;o++){let c=Gl[o];c.instanceId=r,c.object=this,t.push(c)}Gl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new va(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ya(new Float32Array(s*this.count),s,this.count,Wc,Gi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Sr=new es,vg=new Ne(.5,.5),Vl=new H,ms=class{constructor(e=new Ci,t=new Ci,n=new Ci,s=new Ci,r=new Ci,o=new Ci){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],x=r[11],y=r[12],S=r[13],M=r[14],A=r[15];if(s[0].setComponents(l-o,d-h,x-g,A-y).normalize(),s[1].setComponents(l+o,d+h,x+g,A+y).normalize(),s[2].setComponents(l+a,d+u,x+_,A+S).normalize(),s[3].setComponents(l-a,d-u,x-_,A-S).normalize(),n)s[4].setComponents(c,f,m,M).normalize(),s[5].setComponents(l-c,d-f,x-m,A-M).normalize();else if(s[4].setComponents(l-c,d-f,x-m,A-M).normalize(),t===zi)s[5].setComponents(l+c,d+f,x+m,A+M).normalize();else if(t===io)s[5].setComponents(c,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Sr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Sr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Sr)}intersectsSprite(e){Sr.center.set(0,0,0);let t=vg.distanceTo(e.center);return Sr.radius=.7071067811865476+t,Sr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Sr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Vl.x=s.normal.x>0?e.max.x:e.min.x,Vl.y=s.normal.y>0?e.max.y:e.min.y,Vl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Vl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},v0=new Xt,fc=class i{constructor(){this.coordinateSystem=zi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];v0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ms),n[s].setFromProjectionMatrix(v0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ms),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var lo=class extends Us{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},dc=new H,pc=new H,M0=new Xt,ia=new _a,Hl=new es,Du=new H,S0=new H,mc=class extends ei{constructor(e=new ti,t=new lo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)dc.fromBufferAttribute(t,s-1),pc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=dc.distanceTo(pc);e.setAttribute("lineDistance",new Qt(n,1))}else lt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hl.copy(n.boundingSphere),Hl.applyMatrix4(s),Hl.radius+=r,e.ray.intersectsSphere(Hl)===!1)return;M0.copy(s).invert(),ia.copy(e.ray).applyMatrix4(M0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=l){let x=h.getX(_),y=h.getX(_+1),S=Wl(this,e,ia,c,x,y,_);S&&t.push(S)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(d),x=Wl(this,e,ia,c,_,m,g-1);x&&t.push(x)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=l){let x=Wl(this,e,ia,c,_,_+1,_);x&&t.push(x)}if(this.isLineLoop){let _=Wl(this,e,ia,c,g-1,d,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(dc.fromBufferAttribute(a,s),pc.fromBufferAttribute(a,r),t.distanceSqToSegment(dc,pc,Du,S0)>n)return;Du.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Du);if(!(l<e.near||l>e.far))return{distance:l,point:S0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var b0=new H,w0=new H,Ma=class extends mc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)b0.fromBufferAttribute(t,s),w0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+b0.distanceTo(w0);e.setAttribute("lineDistance",new Qt(n,1))}else lt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Sa=class extends mi{constructor(e=[],t=Rr,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ba=class extends mi{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fs=class extends mi{constructor(e,t,n=ts,s,r,o,a=$n,c=$n,l,h=Ns,u=1){if(h!==Ns&&h!==zs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ro(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},wa=class extends Fs{constructor(e,t=ts,n=Rr,s,r,o=$n,a=$n,c,l=Ns){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ta=class extends mi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gs=class i extends ti{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function g(_,m,x,y,S,M,A,E,v,b,U){let N=M/v,C=A/b,I=M/2,B=A/2,L=E/2,X=v+1,j=b+1,$=0,ue=0,ee=new H;for(let K=0;K<j;K++){let ie=K*C-B;for(let _e=0;_e<X;_e++){let He=_e*N-I;ee[_]=He*y,ee[m]=ie*S,ee[x]=L,l.push(ee.x,ee.y,ee.z),ee[_]=0,ee[m]=0,ee[x]=E>0?1:-1,h.push(ee.x,ee.y,ee.z),u.push(_e/v),u.push(1-K/b),$+=1}}for(let K=0;K<b;K++)for(let ie=0;ie<v;ie++){let _e=f+ie+X*K,He=f+ie+X*(K+1),te=f+(ie+1)+X*(K+1),Ee=f+(ie+1)+X*K;c.push(_e,He,Ee),c.push(He,te,Ee),ue+=6}a.addGroup(d,ue,U),d+=ue,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var co=class i extends ti{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,_=[],m=n/2,x=0;y(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function y(){let M=new H,A=new H,E=0,v=(t-e)/n;for(let b=0;b<=r;b++){let U=[],N=b/r,C=N*(t-e)+e;for(let I=0;I<=s;I++){let B=I/s,L=B*c+a,X=Math.sin(L),j=Math.cos(L);A.x=C*X,A.y=-N*n+m,A.z=C*j,u.push(A.x,A.y,A.z),M.set(X,v,j).normalize(),f.push(M.x,M.y,M.z),d.push(B,1-N),U.push(g++)}_.push(U)}for(let b=0;b<s;b++)for(let U=0;U<r;U++){let N=_[U][b],C=_[U+1][b],I=_[U+1][b+1],B=_[U][b+1];(e>0||U!==0)&&(h.push(N,C,B),E+=3),(t>0||U!==r-1)&&(h.push(C,I,B),E+=3)}l.addGroup(x,E,0),x+=E}function S(M){let A=g,E=new Ne,v=new H,b=0,U=M===!0?e:t,N=M===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*N,0),f.push(0,N,0),d.push(.5,.5),g++;let C=g;for(let I=0;I<=s;I++){let L=I/s*c+a,X=Math.cos(L),j=Math.sin(L);v.x=U*j,v.y=m*N,v.z=U*X,u.push(v.x,v.y,v.z),f.push(0,N,0),E.x=X*.5+.5,E.y=j*.5*N+.5,d.push(E.x,E.y),g++}for(let I=0;I<s;I++){let B=A+I,L=C+I;M===!0?h.push(L,L+1,B):h.push(L+1,L,B),b+=3}l.addGroup(x,b,M===!0?1:2),x+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var gc=class i extends ti{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new H,M=new H,A=new H;for(let E=0;E<t.length;E+=3)d(t[E+0],S),d(t[E+1],M),d(t[E+2],A),c(S,M,A,y)}function c(y,S,M,A){let E=A+1,v=[];for(let b=0;b<=E;b++){v[b]=[];let U=y.clone().lerp(M,b/E),N=S.clone().lerp(M,b/E),C=E-b;for(let I=0;I<=C;I++)I===0&&b===E?v[b][I]=U:v[b][I]=U.clone().lerp(N,I/C)}for(let b=0;b<E;b++)for(let U=0;U<2*(E-b)-1;U++){let N=Math.floor(U/2);U%2===0?(f(v[b][N+1]),f(v[b+1][N]),f(v[b][N])):(f(v[b][N+1]),f(v[b+1][N+1]),f(v[b+1][N]))}}function l(y){let S=new H;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(y),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let y=new H;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let M=m(y)/2/Math.PI+.5,A=x(y)/Math.PI+.5;o.push(M,1-A)}g(),u()}function u(){for(let y=0;y<o.length;y+=6){let S=o[y+0],M=o[y+2],A=o[y+4],E=Math.max(S,M,A),v=Math.min(S,M,A);E>.9&&v<.1&&(S<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,S){let M=y*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function g(){let y=new H,S=new H,M=new H,A=new H,E=new Ne,v=new Ne,b=new Ne;for(let U=0,N=0;U<r.length;U+=9,N+=6){y.set(r[U+0],r[U+1],r[U+2]),S.set(r[U+3],r[U+4],r[U+5]),M.set(r[U+6],r[U+7],r[U+8]),E.set(o[N+0],o[N+1]),v.set(o[N+2],o[N+3]),b.set(o[N+4],o[N+5]),A.copy(y).add(S).add(M).divideScalar(3);let C=m(A);_(E,N+0,y,C),_(v,N+2,S,C),_(b,N+4,M,C)}}function _(y,S,M,A){A<0&&y.x===1&&(o[S]=y.x-1),M.x===0&&M.z===0&&(o[S]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){lt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ne:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],o=[],a=new H,c=new Xt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ft(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Ft(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ho=class extends Pi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ne){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xc=class extends ho{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Tf(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var T0=new H,A0=new H,Uu=new Tf,Fu=new Tf,Ou=new Tf,_c=class extends Pi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(A0.subVectors(s[0],s[1]).add(s[0]),l=A0);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(T0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=T0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Uu.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,_,m),Fu.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,_,m),Ou.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Uu.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Fu.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ou.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Uu.calc(c),Fu.calc(c),Ou.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function E0(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Mg(i,e){let t=1-i;return t*t*e}function Sg(i,e){return 2*(1-i)*i*e}function bg(i,e){return i*i*e}function oa(i,e,t,n){return Mg(i,e)+Sg(i,t)+bg(i,n)}function wg(i,e){let t=1-i;return t*t*t*e}function Tg(i,e){let t=1-i;return 3*t*t*i*e}function Ag(i,e){return 3*(1-i)*i*i*e}function Eg(i,e){return i*i*i*e}function aa(i,e,t,n,s){return wg(i,e)+Tg(i,t)+Ag(i,n)+Eg(i,s)}var Aa=class extends Pi{constructor(e=new Ne,t=new Ne,n=new Ne,s=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ne){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(aa(e,s.x,r.x,o.x,a.x),aa(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yc=class extends Pi{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(aa(e,s.x,r.x,o.x,a.x),aa(e,s.y,r.y,o.y,a.y),aa(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ea=class extends Pi{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vc=class extends Pi{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends Pi{constructor(e=new Ne,t=new Ne,n=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(oa(e,s.x,r.x,o.x),oa(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mc=class extends Pi{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(oa(e,s.x,r.x,o.x),oa(e,s.y,r.y,o.y),oa(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends Pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(E0(a,c.x,l.x,h.x,u.x),E0(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ne().fromArray(s))}return this}},Hu=Object.freeze({__proto__:null,ArcCurve:xc,CatmullRomCurve3:_c,CubicBezierCurve:Aa,CubicBezierCurve3:yc,EllipseCurve:ho,LineCurve:Ea,LineCurve3:vc,QuadraticBezierCurve:Ra,QuadraticBezierCurve3:Mc,SplineCurve:Ca}),Sc=class extends Pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Hu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ia=class extends Sc{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ea(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ra(this.currentPoint.clone(),new Ne(e,t),new Ne(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Aa(this.currentPoint.clone(),new Ne(e,t),new Ne(n,s),new Ne(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ca(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new ho(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},uo=class extends Ia{constructor(e){super(e),this.uuid=So(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ia().fromJSON(s))}return this}};function Rg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=bp(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Ng(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let h=a,u=c;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Pa(r,o,t,a,c,l,0),o}function bp(i,e,t,n,s){let r;if(s===Wg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=R0(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=R0(o/n|0,i[o],i[o+1],r);return r&&fo(r,r.next)&&(Na(r),r=r.next),r}function wr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(fo(t,t.next)||Cn(t.prev,t,t.next)===0)){if(Na(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Pa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Bg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Ig(i,n,s,r):Cg(i)){e.push(c.i,i.i,l.i),Na(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Pg(wr(i),e),Pa(i,e,t,n,s,r,2)):o===2&&Lg(i,e,t,n,s,r):Pa(wr(i),e,t,n,s,r,1);break}}}function Cg(i){let e=i.prev,t=i,n=i.next;if(Cn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&sa(s,a,r,c,o,l,g.x,g.y)&&Cn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ig(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Cn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),g=Math.min(h,u,f),_=Math.max(a,c,l),m=Math.max(h,u,f),x=Wu(d,g,e,t,n),y=Wu(_,m,e,t,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=x&&M&&M.z<=y;){if(S.x>=d&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&sa(a,h,c,u,l,f,S.x,S.y)&&Cn(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&sa(a,h,c,u,l,f,M.x,M.y)&&Cn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=x;){if(S.x>=d&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&sa(a,h,c,u,l,f,S.x,S.y)&&Cn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&sa(a,h,c,u,l,f,M.x,M.y)&&Cn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Pg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!fo(n,s)&&Tp(n,t,t.next,s)&&La(n,s)&&La(s,n)&&(e.push(n.i,t.i,s.i),Na(t),Na(t.next),t=i=s),t=t.next}while(t!==i);return wr(t)}function Lg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gg(o,a)){let c=Ap(o,a);o=wr(o,o.next),c=wr(c,c.next),Pa(o,e,t,n,s,r,0),Pa(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ng(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=bp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(kg(l))}s.sort(Dg);for(let r=0;r<s.length;r++)t=Ug(s[r],t);return t}function Dg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Ug(i,e){let t=Fg(i,e);if(!t)return e;let n=Ap(t,i);return wr(n,n.next),wr(t,t.next)}function Fg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(fo(i,t))return t;do{if(fo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&wp(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);La(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Og(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Og(i,e){return Cn(i.prev,i,e.prev)<0&&Cn(e.next,i,i.next)<0}function Bg(i,e,t,n){let s=i;do s.z===0&&(s.z=Wu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,zg(s)}function zg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Wu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function kg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function wp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function sa(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&wp(i,e,t,n,s,r,o,a)}function Gg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Vg(i,e)&&(La(i,e)&&La(e,i)&&Hg(i,e)&&(Cn(i.prev,i,e.prev)||Cn(i,e.prev,e))||fo(i,e)&&Cn(i.prev,i,i.next)>0&&Cn(e.prev,e,e.next)>0)}function Cn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function fo(i,e){return i.x===e.x&&i.y===e.y}function Tp(i,e,t,n){let s=ql(Cn(i,e,t)),r=ql(Cn(i,e,n)),o=ql(Cn(t,n,i)),a=ql(Cn(t,n,e));return!!(s!==r&&o!==a||s===0&&Xl(i,t,e)||r===0&&Xl(i,n,e)||o===0&&Xl(t,i,n)||a===0&&Xl(t,e,n))}function Xl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ql(i){return i>0?1:i<0?-1:0}function Vg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Tp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function La(i,e){return Cn(i.prev,i,i.next)<0?Cn(i,e,i.next)>=0&&Cn(i,i.prev,e)>=0:Cn(i,e,i.prev)<0||Cn(i,i.next,e)<0}function Hg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ap(i,e){let t=Xu(i.i,i.x,i.y),n=Xu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function R0(i,e,t,n){let s=Xu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Xu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Wg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var qu=class{static triangulate(e,t,n=2){return Rg(e,t,n)}},br=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];C0(e),I0(n,e);let o=e.length;t.forEach(C0);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,I0(n,t[c]);let a=qu.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function C0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function I0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Da=class i extends ti{constructor(e=new uo([new Ne(.5,.5),new Ne(-.5,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Xg,S,M=!1,A,E,v,b;if(x){S=x.getSpacedPoints(h),M=!0,f=!1;let he=x.isCatmullRomCurve3?x.closed:!1;A=x.computeFrenetFrames(h,he),E=new H,v=new H,b=new H}f||(m=0,d=0,g=0,_=0);let U=a.extractPoints(l),N=U.shape,C=U.holes;if(!br.isClockWise(N)){N=N.reverse();for(let he=0,we=C.length;he<we;he++){let ve=C[he];br.isClockWise(ve)&&(C[he]=ve.reverse())}}function B(he){let ve=10000000000000001e-36,Ge=he[0];for(let Ue=1;Ue<=he.length;Ue++){let vt=Ue%he.length,Qe=he[vt],Ut=Qe.x-Ge.x,Bt=Qe.y-Ge.y,Yt=Ut*Ut+Bt*Bt,V=Math.max(Math.abs(Qe.x),Math.abs(Qe.y),Math.abs(Ge.x),Math.abs(Ge.y)),Fn=ve*V*V;if(Yt<=Fn){he.splice(vt,1),Ue--;continue}Ge=Qe}}B(N),C.forEach(B);let L=C.length,X=N;for(let he=0;he<L;he++){let we=C[he];N=N.concat(we)}function j(he,we,ve){return we||ft("ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(we,ve)}let $=N.length;function ue(he,we,ve){let Ge,Ue,vt,Qe=he.x-we.x,Ut=he.y-we.y,Bt=ve.x-he.x,Yt=ve.y-he.y,V=Qe*Qe+Ut*Ut,Fn=Qe*Yt-Ut*Bt;if(Math.abs(Fn)>Number.EPSILON){let It=Math.sqrt(V),on=Math.sqrt(Bt*Bt+Yt*Yt),Ie=we.x-Ut/It,Ln=we.y+Qe/It,rt=ve.x-Yt/on,pt=ve.y+Bt/on,P=((rt-Ie)*Yt-(pt-Ln)*Bt)/(Qe*Yt-Ut*Bt);Ge=Ie+Qe*P-he.x,Ue=Ln+Ut*P-he.y;let w=Ge*Ge+Ue*Ue;if(w<=2)return new Ne(Ge,Ue);vt=Math.sqrt(w/2)}else{let It=!1;Qe>Number.EPSILON?Bt>Number.EPSILON&&(It=!0):Qe<-Number.EPSILON?Bt<-Number.EPSILON&&(It=!0):Math.sign(Ut)===Math.sign(Yt)&&(It=!0),It?(Ge=-Ut,Ue=Qe,vt=Math.sqrt(V)):(Ge=Qe,Ue=Ut,vt=Math.sqrt(V/2))}return new Ne(Ge/vt,Ue/vt)}let ee=[];for(let he=0,we=X.length,ve=we-1,Ge=he+1;he<we;he++,ve++,Ge++)ve===we&&(ve=0),Ge===we&&(Ge=0),ee[he]=ue(X[he],X[ve],X[Ge]);let K=[],ie,_e=ee.concat();for(let he=0,we=L;he<we;he++){let ve=C[he];ie=[];for(let Ge=0,Ue=ve.length,vt=Ue-1,Qe=Ge+1;Ge<Ue;Ge++,vt++,Qe++)vt===Ue&&(vt=0),Qe===Ue&&(Qe=0),ie[Ge]=ue(ve[Ge],ve[vt],ve[Qe]);K.push(ie),_e=_e.concat(ie)}let He;if(m===0)He=br.triangulateShape(X,C);else{let he=[],we=[];for(let ve=0;ve<m;ve++){let Ge=ve/m,Ue=d*Math.cos(Ge*Math.PI/2),vt=g*Math.sin(Ge*Math.PI/2)+_;for(let Qe=0,Ut=X.length;Qe<Ut;Qe++){let Bt=j(X[Qe],ee[Qe],vt);st(Bt.x,Bt.y,-Ue),Ge===0&&he.push(Bt)}for(let Qe=0,Ut=L;Qe<Ut;Qe++){let Bt=C[Qe];ie=K[Qe];let Yt=[];for(let V=0,Fn=Bt.length;V<Fn;V++){let It=j(Bt[V],ie[V],vt);st(It.x,It.y,-Ue),Ge===0&&Yt.push(It)}Ge===0&&we.push(Yt)}}He=br.triangulateShape(he,we)}let te=He.length,Ee=g+_;for(let he=0;he<$;he++){let we=f?j(N[he],_e[he],Ee):N[he];M?(v.copy(A.normals[0]).multiplyScalar(we.x),E.copy(A.binormals[0]).multiplyScalar(we.y),b.copy(S[0]).add(v).add(E),st(b.x,b.y,b.z)):st(we.x,we.y,0)}for(let he=1;he<=h;he++)for(let we=0;we<$;we++){let ve=f?j(N[we],_e[we],Ee):N[we];M?(v.copy(A.normals[he]).multiplyScalar(ve.x),E.copy(A.binormals[he]).multiplyScalar(ve.y),b.copy(S[he]).add(v).add(E),st(b.x,b.y,b.z)):st(ve.x,ve.y,u/h*he)}for(let he=m-1;he>=0;he--){let we=he/m,ve=d*Math.cos(we*Math.PI/2),Ge=g*Math.sin(we*Math.PI/2)+_;for(let Ue=0,vt=X.length;Ue<vt;Ue++){let Qe=j(X[Ue],ee[Ue],Ge);st(Qe.x,Qe.y,u+ve)}for(let Ue=0,vt=C.length;Ue<vt;Ue++){let Qe=C[Ue];ie=K[Ue];for(let Ut=0,Bt=Qe.length;Ut<Bt;Ut++){let Yt=j(Qe[Ut],ie[Ut],Ge);M?st(Yt.x,Yt.y+S[h-1].y,S[h-1].x+ve):st(Yt.x,Yt.y,u+ve)}}}We(),it();function We(){let he=s.length/3;if(f){let we=0,ve=$*we;for(let Ge=0;Ge<te;Ge++){let Ue=He[Ge];gn(Ue[2]+ve,Ue[1]+ve,Ue[0]+ve)}we=h+m*2,ve=$*we;for(let Ge=0;Ge<te;Ge++){let Ue=He[Ge];gn(Ue[0]+ve,Ue[1]+ve,Ue[2]+ve)}}else{for(let we=0;we<te;we++){let ve=He[we];gn(ve[2],ve[1],ve[0])}for(let we=0;we<te;we++){let ve=He[we];gn(ve[0]+$*h,ve[1]+$*h,ve[2]+$*h)}}n.addGroup(he,s.length/3-he,0)}function it(){let he=s.length/3,we=0;Fe(X,we),we+=X.length;for(let ve=0,Ge=C.length;ve<Ge;ve++){let Ue=C[ve];Fe(Ue,we),we+=Ue.length}n.addGroup(he,s.length/3-he,1)}function Fe(he,we){let ve=he.length;for(;--ve>=0;){let Ge=ve,Ue=ve-1;Ue<0&&(Ue=he.length-1);for(let vt=0,Qe=h+m*2;vt<Qe;vt++){let Ut=$*vt,Bt=$*(vt+1),Yt=we+Ge+Ut,V=we+Ue+Ut,Fn=we+Ue+Bt,It=we+Ge+Bt;ht(Yt,V,Fn,It)}}}function st(he,we,ve){c.push(he),c.push(we),c.push(ve)}function gn(he,we,ve){Ct(he),Ct(we),Ct(ve);let Ge=s.length/3,Ue=y.generateTopUV(n,s,Ge-3,Ge-2,Ge-1);Dt(Ue[0]),Dt(Ue[1]),Dt(Ue[2])}function ht(he,we,ve,Ge){Ct(he),Ct(we),Ct(Ge),Ct(we),Ct(ve),Ct(Ge);let Ue=s.length/3,vt=y.generateSideWallUV(n,s,Ue-6,Ue-3,Ue-2,Ue-1);Dt(vt[0]),Dt(vt[1]),Dt(vt[3]),Dt(vt[1]),Dt(vt[2]),Dt(vt[3])}function Ct(he){s.push(c[he*3+0]),s.push(c[he*3+1]),s.push(c[he*3+2])}function Dt(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return qg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Hu[s.type]().fromJSON(s)),new i(n,e.options)}},Xg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Ne(r,o),new Ne(a,c),new Ne(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Ne(o,1-c),new Ne(l,1-u),new Ne(f,1-g),new Ne(_,1-x)]:[new Ne(a,1-c),new Ne(h,1-u),new Ne(d,1-g),new Ne(m,1-x)]}};function qg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ua=class i extends gc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var xs=class i extends ti{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],g=[],_=[],m=[];for(let x=0;x<h;x++){let y=x*f-o;for(let S=0;S<l;S++){let M=S*u-r;g.push(M,-y,0),_.push(0,0,1),m.push(S/a),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let y=0;y<a;y++){let S=y+l*x,M=y+l*(x+1),A=y+1+l*(x+1),E=y+1+l*x;d.push(S,M,E),d.push(M,A,E)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Os=class i extends ti{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new H,f=new H,d=[],g=[],_=[],m=[];for(let x=0;x<=n;x++){let y=[],S=x/n,M=o+S*a,A=e*Math.cos(M),E=Math.sqrt(e*e-A*A),v=0;x===0&&o===0?v=.5/t:x===n&&c===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let U=b/t,N=s+U*r;u.x=-E*Math.cos(N),u.y=A,u.z=E*Math.sin(N),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(U+v,1-S),y.push(l++)}h.push(y)}for(let x=0;x<n;x++)for(let y=0;y<t;y++){let S=h[x][y+1],M=h[x][y],A=h[x+1][y],E=h[x+1][y+1];(x!==0||o>0)&&d.push(S,M,E),(x!==n-1||c<Math.PI)&&d.push(M,A,E)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var po=class i extends ti{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new H,d=new H,g=new H;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let x=0;x<=s;x++){let y=x/s*r;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),u.push(x/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let x=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,S=(s+1)*(_-1)+m,M=(s+1)*_+m;c.push(x,y,M),c.push(y,S,M)}this.setIndex(c),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ir(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(P0(s))s.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(P0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ci(i){let e={};for(let t=0;t<i.length;t++){let n=Ir(i[t]);for(let s in n)e[s]=n[s]}return e}function P0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Yg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Af(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Gt.workingColorSpace}var Ep={clone:Ir,merge:ci},Zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$g=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ki=class extends Us{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zg,this.fragmentShader=$g,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ir(e.uniforms),this.uniformsGroups=Yg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Mt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new un().fromArray(s.value);break;case"m3":this.uniforms[n].value=new dt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Xt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bc=class extends ki{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Fa=class extends Us{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wh,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ds,this.combine=Oc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},wc=class extends Us{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tc=class extends Us{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function jr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Yl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var sr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ac=class extends sr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ku,endingEnd:ku}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gu:r=e,a=2*t-n;break;case Vu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Gu:o=e,c=2*n-t;break;case Vu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,x=-f*m+2*f*_-f*g,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,S=(-1-d)*m+(1.5+d)*_+.5*g,M=d*m-d*_;for(let A=0;A!==a;++A)r[A]=x*o[h+A]+y*o[l+A]+S*o[c+A]+M*o[u+A];return r}},Ec=class extends sr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},Rc=class extends sr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Cc=class extends sr{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),_=1-g;for(let m=0;m!==a;++m)r[m]=o[l+m]*_+o[c+m]*g;return r}let f=a*2,d=e-1;for(let g=0;g!==a;++g){let _=o[l+g],m=o[c+g],x=d*f+g*2,y=u[x],S=u[x+1],M=e*f+g*2,A=h[M],E=h[M+1],v=Kg(n,t,y,A,s);r[g]=Rp(v,_,S,E,m)}return r}};function Rp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Jg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Kg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Rp(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Jg(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Li=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jr(t,this.TimeBufferType),this.values=jr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:jr(e.times,Array),values:jr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Yl(e.settings)&&(n.settings={inTangents:jr(e.settings.inTangents,Array),outTangents:jr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ac(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case la:t=this.InterpolantFactoryMethodDiscrete;break;case ac:t=this.InterpolantFactoryMethodLinear;break;case Jl:t=this.InterpolantFactoryMethodSmooth;break;case zu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return lt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return la;case this.InterpolantFactoryMethodLinear:return ac;case this.InterpolantFactoryMethodSmooth:return Jl;case this.InterpolantFactoryMethodBezier:return zu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Yl(this.settings)&&(L0(this.settings.inTangents,e),L0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Yl(this.settings)&&(N0(this.settings.inTangents,e),N0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ft("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ft("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){ft("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){ft("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&j1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ft("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Jl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[f+g]||_!==t[d+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Yl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function L0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function N0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=ac;var rr=class extends Li{constructor(e,t,n){super(e,t,n)}};rr.prototype.ValueTypeName="bool";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=la;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}};Ic.prototype.ValueTypeName="color";var Pc=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}};Pc.prototype.ValueTypeName="number";var Lc=class extends sr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)fs.slerpFlat(r,0,o,l-a,o,l,c);return r}},Oa=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}};Oa.prototype.ValueTypeName="quaternion";Oa.prototype.InterpolantFactoryMethodSmooth=void 0;var or=class extends Li{constructor(e,t,n){super(e,t,n)}};or.prototype.ValueTypeName="string";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=la;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends Li{constructor(e,t,n,s){super(e,t,n,s)}};Nc.prototype.ValueTypeName="vector";var Dc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],g=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cp=new Dc,Uc=class{constructor(e){this.manager=e!==void 0?e:Cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Uc.DEFAULT_MATERIAL_NAME="__DEFAULT";var mo=class extends ei{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ba=class extends mo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Bu=new Xt,D0=new H,U0=new H,za=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ms,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new un(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;D0.setFromMatrixPosition(e.matrixWorld),t.position.copy(D0),U0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(U0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Bu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Bu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===io||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Bu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zl=new H,$l=new fs,cs=new H,ka=class extends ei{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zl,$l,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zl,$l,cs.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Zl,$l,cs),cs.x===1&&cs.y===1&&cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zl,$l,cs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},nr=new H,F0=new Ne,O0=new Ne,Qn=class extends ka{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(du*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lc*2*Math.atan(Math.tan(du*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(nr.x,nr.y).multiplyScalar(-e/nr.z),nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(nr.x,nr.y).multiplyScalar(-e/nr.z)}getViewSize(e,t){return this.getViewBounds(e,F0,O0),t.subVectors(O0,F0)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(du*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Yu=class extends za{constructor(){super(new Qn(90,1,.5,500)),this.isPointLightShadow=!0}},Ga=class extends mo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Va=class extends ka{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zu=class extends za{constructor(){super(new Va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},go=class extends mo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ei.DEFAULT_UP),this.updateMatrix(),this.target=new ei,this.shadow=new Zu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Qr=-90,eo=1,xo=class extends ei{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qn(Qr,eo,e,t);s.layers=this.layers,this.add(s);let r=new Qn(Qr,eo,e,t);r.layers=this.layers,this.add(r);let o=new Qn(Qr,eo,e,t);o.layers=this.layers,this.add(o);let a=new Qn(Qr,eo,e,t);a.layers=this.layers,this.add(a);let c=new Qn(Qr,eo,e,t);c.layers=this.layers,this.add(c);let l=new Qn(Qr,eo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===zi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===io)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fc=class extends Qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ef="\\[\\]\\.:\\/",jg=new RegExp("["+Ef+"]","g"),Rf="[^"+Ef+"]",Qg="[^"+Ef.replace("\\.","")+"]",ex=/((?:WC+[\/:])*)/.source.replace("WC",Rf),tx=/(WCOD+)?/.source.replace("WCOD",Qg),nx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rf),ix=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rf),sx=new RegExp("^"+ex+tx+nx+ix+"$"),rx=["material","materials","bones","map"],$u=class{constructor(e,t,n){let s=n||xn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(jg,"")}static parseTrackName(e){let t=sx.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);rx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;ft("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xn.Composite=$u;xn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xn.prototype.GetterByBindingType=[xn.prototype._getValue_direct,xn.prototype._getValue_array,xn.prototype._getValue_arrayElement,xn.prototype._getValue_toArray];xn.prototype.SetterByBindingTypeAndVersioning=[[xn.prototype._setValue_direct,xn.prototype._setValue_direct_setNeedsUpdate,xn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xn.prototype._setValue_array,xn.prototype._setValue_array_setNeedsUpdate,xn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xn.prototype._setValue_arrayElement,xn.prototype._setValue_arrayElement_setNeedsUpdate,xn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xn.prototype._setValue_fromArray,xn.prototype._setValue_fromArray_setNeedsUpdate,xn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gS=new Float32Array(1);var Ju=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Cf(i,e,t,n){let s=ox(n);switch(t){case gf:return i*e;case Wc:return i*e/s.components*s.byteLength;case Xc:return i*e/s.components*s.byteLength;case lr:return i*e*2/s.components*s.byteLength;case qc:return i*e*2/s.components*s.byteLength;case xf:return i*e*3/s.components*s.byteLength;case is:return i*e*4/s.components*s.byteLength;case Yc:return i*e*4/s.components*s.byteLength;case Wa:case Xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $c:case Kc:return Math.max(i,16)*Math.max(e,8)/4;case Zc:case Jc:return Math.max(i,8)*Math.max(e,8)/2;case jc:case Qc:case th:case nh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case eh:case Za:case ih:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case sh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case oh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ah:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case lh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ch:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case hh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case uh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case fh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case dh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ph:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case mh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case xh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case _h:case yh:case vh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Mh:case Sh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $a:case bh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ox(i){switch(i){case Mi:case ff:return{byteLength:1,components:1};case Mo:case df:case ns:return{byteLength:2,components:1};case Vc:case Hc:return{byteLength:2,components:4};case ts:case Gc:case Gi:return{byteLength:4,components:1};case pf:case mf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Kp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function lx(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var cx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hx=`#ifdef USE_ALPHAHASH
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
#endif`,ux=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,px=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mx=`#ifdef USE_AOMAP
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
#endif`,gx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xx=`#ifdef USE_BATCHING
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
#endif`,_x=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sx=`#ifdef USE_IRIDESCENCE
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
#endif`,bx=`#ifdef USE_BUMPMAP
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
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Lx=`#define PI 3.141592653589793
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
} // validated`,Nx=`vec3 transformedNormal = objectNormal;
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
#endif`,Dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ox=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bx="gl_FragColor = linearToOutputTexel( gl_FragColor );",zx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,kx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Hx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$x=`#ifdef USE_GRADIENTMAP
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
}`,Jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,e2=`#ifdef USE_ENVMAP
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
#endif`,t2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r2=`PhysicalMaterial material;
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
#endif`,o2=`uniform sampler2D dfgLUT;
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
}`,a2=`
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
#endif`,l2=`#if defined( RE_IndirectDiffuse )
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
#endif`,c2=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,u2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_2=`#if defined( USE_POINTS_UV )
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
#endif`,y2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,v2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S2=`#if defined( USE_MORPHCOLORS )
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
#endif`,b2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w2=`#ifdef USE_MORPHTARGETS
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
#endif`,T2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,E2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,P2=`#ifdef USE_NORMALMAP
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
#endif`,L2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,O2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,B2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,k2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,H2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Y2=`float getShadowMask() {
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
}`,Z2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$2=`#ifdef USE_SKINNING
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
#endif`,J2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,K2=`#ifdef USE_SKINNING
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
#endif`,j2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,n_=`#ifdef USE_TRANSMISSION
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
#endif`,i_=`#ifdef USE_TRANSMISSION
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,l_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,c_=`uniform sampler2D t2D;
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u_=`uniform float backgroundBlurriness;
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
}`,f_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p_=`#include <common>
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
}`,m_=`#if DEPTH_PACKING == 3200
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
}`,g_=`#define DISTANCE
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
}`,x_=`#define DISTANCE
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
}`,__=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`uniform float scale;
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
}`,M_=`uniform vec3 diffuse;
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
}`,S_=`#include <common>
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
}`,b_=`uniform vec3 diffuse;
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
}`,w_=`#define LAMBERT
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
}`,T_=`#define LAMBERT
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
}`,A_=`#define MATCAP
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
}`,E_=`#define MATCAP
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
}`,R_=`#define NORMAL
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
}`,C_=`#define NORMAL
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
}`,I_=`#define PHONG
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
}`,P_=`#define PHONG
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
}`,L_=`#define STANDARD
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
}`,N_=`#define STANDARD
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
}`,D_=`#define TOON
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
}`,U_=`#define TOON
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
}`,F_=`uniform float size;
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
}`,O_=`uniform vec3 diffuse;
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
}`,B_=`#include <common>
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
}`,z_=`uniform vec3 color;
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
}`,k_=`uniform float rotation;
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
}`,G_=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:cx,alphahash_pars_fragment:hx,alphamap_fragment:ux,alphamap_pars_fragment:fx,alphatest_fragment:dx,alphatest_pars_fragment:px,aomap_fragment:mx,aomap_pars_fragment:gx,batching_pars_vertex:xx,batching_vertex:_x,begin_vertex:yx,beginnormal_vertex:vx,bsdfs:Mx,iridescence_fragment:Sx,bumpmap_pars_fragment:bx,clipping_planes_fragment:wx,clipping_planes_pars_fragment:Tx,clipping_planes_pars_vertex:Ax,clipping_planes_vertex:Ex,color_fragment:Rx,color_pars_fragment:Cx,color_pars_vertex:Ix,color_vertex:Px,common:Lx,defaultnormal_vertex:Nx,displacementmap_pars_vertex:Dx,displacementmap_vertex:Ux,emissivemap_fragment:Fx,emissivemap_pars_fragment:Ox,colorspace_fragment:Bx,colorspace_pars_fragment:zx,envmap_fragment:kx,envmap_common_pars_fragment:Gx,envmap_pars_fragment:Vx,envmap_pars_vertex:Hx,envmap_physical_pars_fragment:e2,envmap_vertex:Wx,fog_vertex:Xx,fog_pars_vertex:qx,fog_fragment:Yx,fog_pars_fragment:Zx,gradientmap_pars_fragment:$x,lightmap_pars_fragment:Jx,lights_lambert_fragment:Kx,lights_lambert_pars_fragment:jx,lights_pars_begin:Qx,lights_toon_fragment:t2,lights_toon_pars_fragment:n2,lights_phong_fragment:i2,lights_phong_pars_fragment:s2,lights_physical_fragment:r2,lights_physical_pars_fragment:o2,lights_fragment_begin:a2,lights_fragment_maps:l2,lights_fragment_end:c2,lightprobes_pars_fragment:h2,logdepthbuf_fragment:u2,logdepthbuf_pars_fragment:f2,logdepthbuf_pars_vertex:d2,logdepthbuf_vertex:p2,map_fragment:m2,map_pars_fragment:g2,map_particle_fragment:x2,map_particle_pars_fragment:_2,metalnessmap_fragment:y2,metalnessmap_pars_fragment:v2,morphinstance_vertex:M2,morphcolor_vertex:S2,morphnormal_vertex:b2,morphtarget_pars_vertex:w2,morphtarget_vertex:T2,normal_fragment_begin:A2,normal_fragment_maps:E2,normal_pars_fragment:R2,normal_pars_vertex:C2,normal_vertex:I2,normalmap_pars_fragment:P2,clearcoat_normal_fragment_begin:L2,clearcoat_normal_fragment_maps:N2,clearcoat_pars_fragment:D2,iridescence_pars_fragment:U2,opaque_fragment:F2,packing:O2,premultiplied_alpha_fragment:B2,project_vertex:z2,dithering_fragment:k2,dithering_pars_fragment:G2,roughnessmap_fragment:V2,roughnessmap_pars_fragment:H2,shadowmap_pars_fragment:W2,shadowmap_pars_vertex:X2,shadowmap_vertex:q2,shadowmask_pars_fragment:Y2,skinbase_vertex:Z2,skinning_pars_vertex:$2,skinning_vertex:J2,skinnormal_vertex:K2,specularmap_fragment:j2,specularmap_pars_fragment:Q2,tonemapping_fragment:e_,tonemapping_pars_fragment:t_,transmission_fragment:n_,transmission_pars_fragment:i_,uv_pars_fragment:s_,uv_pars_vertex:r_,uv_vertex:o_,worldpos_vertex:a_,background_vert:l_,background_frag:c_,backgroundCube_vert:h_,backgroundCube_frag:u_,cube_vert:f_,cube_frag:d_,depth_vert:p_,depth_frag:m_,distance_vert:g_,distance_frag:x_,equirect_vert:__,equirect_frag:y_,linedashed_vert:v_,linedashed_frag:M_,meshbasic_vert:S_,meshbasic_frag:b_,meshlambert_vert:w_,meshlambert_frag:T_,meshmatcap_vert:A_,meshmatcap_frag:E_,meshnormal_vert:R_,meshnormal_frag:C_,meshphong_vert:I_,meshphong_frag:P_,meshphysical_vert:L_,meshphysical_frag:N_,meshtoon_vert:D_,meshtoon_frag:U_,points_vert:F_,points_frag:O_,shadow_vert:B_,shadow_frag:z_,sprite_vert:k_,sprite_frag:G_},Be={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Ms={basic:{uniforms:ci([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:ci([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:ci([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:ci([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:ci([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Mt(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:ci([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:ci([Be.points,Be.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:ci([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:ci([Be.common,Be.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:ci([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:ci([Be.sprite,Be.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distance:{uniforms:ci([Be.common,Be.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distance_vert,fragmentShader:Et.distance_frag},shadow:{uniforms:ci([Be.lights,Be.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Ms.physical={uniforms:ci([Ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};var Th={r:0,b:0,g:0},V_=new Xt,jp=new dt;jp.set(-1,0,0,0,1,0,0,0,1);function H_(i,e,t,n,s,r){let o=new Mt(0),a=s===!0?0:1,c,l,h=null,u=0,f=null;function d(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let M=y.backgroundBlurriness>0;S=e.get(S,M)}return S}function g(y){let S=!1,M=d(y);M===null?m(o,a):M&&M.isColor&&(m(M,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,S){let M=d(S);M&&M.isCubeTexture?(l===void 0&&(l=new li(new gs(1,1,1),new ki({name:"BackgroundCubeMaterial",uniforms:Ir(Ms.backgroundCube.uniforms),vertexShader:Ms.backgroundCube.vertexShader,fragmentShader:Ms.backgroundCube.fragmentShader,side:xi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(V_.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(jp),l.material.toneMapped=Gt.getTransfer(M.colorSpace)!==jt,(h!==M||u!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new li(new xs(2,2),new ki({name:"BackgroundMaterial",uniforms:Ir(Ms.background.uniforms),vertexShader:Ms.background.vertexShader,fragmentShader:Ms.background.fragmentShader,side:ar,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Gt.getTransfer(M.colorSpace)!==jt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,S){y.getRGB(Th,Af(i)),t.buffers.color.setClear(Th.r,Th.g,Th.b,S,r)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:g,addToRenderList:_,dispose:x}}function W_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(C,I,B,L,X){let j=!1,$=u(C,L,B,I);r!==$&&(r=$,l(r.object)),j=d(C,L,B,X),j&&g(C,L,B,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,M(C,I,B,L),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return i.createVertexArray()}function l(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,I,B,L){let X=L.wireframe===!0,j=n[I.id];j===void 0&&(j={},n[I.id]=j);let $=C.isInstancedMesh===!0?C.id:0,ue=j[$];ue===void 0&&(ue={},j[$]=ue);let ee=ue[B.id];ee===void 0&&(ee={},ue[B.id]=ee);let K=ee[X];return K===void 0&&(K=f(c()),ee[X]=K),K}function f(C){let I=[],B=[],L=[];for(let X=0;X<t;X++)I[X]=0,B[X]=0,L[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:B,attributeDivisors:L,object:C,attributes:{},index:null}}function d(C,I,B,L){let X=r.attributes,j=I.attributes,$=0,ue=B.getAttributes();for(let ee in ue)if(ue[ee].location>=0){let ie=X[ee],_e=j[ee];if(_e===void 0&&(ee==="instanceMatrix"&&C.instanceMatrix&&(_e=C.instanceMatrix),ee==="instanceColor"&&C.instanceColor&&(_e=C.instanceColor)),ie===void 0||ie.attribute!==_e||_e&&ie.data!==_e.data)return!0;$++}return r.attributesNum!==$||r.index!==L}function g(C,I,B,L){let X={},j=I.attributes,$=0,ue=B.getAttributes();for(let ee in ue)if(ue[ee].location>=0){let ie=j[ee];ie===void 0&&(ee==="instanceMatrix"&&C.instanceMatrix&&(ie=C.instanceMatrix),ee==="instanceColor"&&C.instanceColor&&(ie=C.instanceColor));let _e={};_e.attribute=ie,ie&&ie.data&&(_e.data=ie.data),X[ee]=_e,$++}r.attributes=X,r.attributesNum=$,r.index=L}function _(){let C=r.newAttributes;for(let I=0,B=C.length;I<B;I++)C[I]=0}function m(C){x(C,0)}function x(C,I){let B=r.newAttributes,L=r.enabledAttributes,X=r.attributeDivisors;B[C]=1,L[C]===0&&(i.enableVertexAttribArray(C),L[C]=1),X[C]!==I&&(i.vertexAttribDivisor(C,I),X[C]=I)}function y(){let C=r.newAttributes,I=r.enabledAttributes;for(let B=0,L=I.length;B<L;B++)I[B]!==C[B]&&(i.disableVertexAttribArray(B),I[B]=0)}function S(C,I,B,L,X,j,$){$===!0?i.vertexAttribIPointer(C,I,B,X,j):i.vertexAttribPointer(C,I,B,L,X,j)}function M(C,I,B,L){_();let X=L.attributes,j=B.getAttributes(),$=I.defaultAttributeValues;for(let ue in j){let ee=j[ue];if(ee.location>=0){let K=X[ue];if(K===void 0&&(ue==="instanceMatrix"&&C.instanceMatrix&&(K=C.instanceMatrix),ue==="instanceColor"&&C.instanceColor&&(K=C.instanceColor)),K!==void 0){let ie=K.normalized,_e=K.itemSize,He=e.get(K);if(He===void 0)continue;let te=He.buffer,Ee=He.type,We=He.bytesPerElement,it=Ee===i.INT||Ee===i.UNSIGNED_INT||K.gpuType===Gc;if(K.isInterleavedBufferAttribute){let Fe=K.data,st=Fe.isInterleavedBuffer===!0?Fe.stride:Fe.itemSize,gn=K.offset;if(Fe.isInstancedInterleavedBuffer||Fe.isInstancedBufferAttribute){for(let ht=0;ht<ee.locationSize;ht++)x(ee.location+ht,Fe.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Fe.meshPerAttribute*Fe.count)}else for(let ht=0;ht<ee.locationSize;ht++)m(ee.location+ht);i.bindBuffer(i.ARRAY_BUFFER,te);for(let ht=0;ht<ee.locationSize;ht++)S(ee.location+ht,_e/ee.locationSize,Ee,ie,st*We,(gn+_e/ee.locationSize*ht)*We,it)}else{if(K.isInstancedBufferAttribute){for(let Fe=0;Fe<ee.locationSize;Fe++)x(ee.location+Fe,K.meshPerAttribute);C.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Fe=0;Fe<ee.locationSize;Fe++)m(ee.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Fe=0;Fe<ee.locationSize;Fe++)S(ee.location+Fe,_e/ee.locationSize,Ee,ie,_e*We,_e/ee.locationSize*Fe*We,it)}}else if($!==void 0){let ie=$[ue];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(ee.location,ie);break;case 3:i.vertexAttrib3fv(ee.location,ie);break;case 4:i.vertexAttrib4fv(ee.location,ie);break;default:i.vertexAttrib1fv(ee.location,ie)}}}}y()}function A(){U();for(let C in n){let I=n[C];for(let B in I){let L=I[B];for(let X in L){let j=L[X];for(let $ in j)h(j[$].object),delete j[$];delete L[X]}}delete n[C]}}function E(C){if(n[C.id]===void 0)return;let I=n[C.id];for(let B in I){let L=I[B];for(let X in L){let j=L[X];for(let $ in j)h(j[$].object),delete j[$];delete L[X]}}delete n[C.id]}function v(C){for(let I in n){let B=n[I];for(let L in B){let X=B[L];if(X[C.id]===void 0)continue;let j=X[C.id];for(let $ in j)h(j[$].object),delete j[$];delete X[C.id]}}}function b(C){for(let I in n){let B=n[I],L=C.isInstancedMesh===!0?C.id:0,X=B[L];if(X!==void 0){for(let j in X){let $=X[j];for(let ue in $)h($[ue].object),delete $[ue];delete X[j]}delete B[L],Object.keys(B).length===0&&delete n[I]}}}function U(){N(),o=!0,r!==s&&(r=s,l(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:N,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function X_(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function q_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==is&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let b=v===ns&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Mi&&v!==Gi&&!b&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(lt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,maxSamples:A,samples:E}}function Y_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ci,a=new dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,x=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,S=y*4,M=x.clippingState||null;c.value=M,M=h(g,f,S,d);for(let A=0;A!==S;++A)M[A]=t[A];x.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let x=d+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let S=0,M=d;S!==_;++S,M+=4)o.copy(u[S]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var ja=class extends gi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Sa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gs(5,5,5),r=new ki({name:"CubemapFromEquirect",uniforms:Ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xi,blending:Ar});r.uniforms.tEquirect.value=t;let o=new li(s,r),a=t.minFilter;return t.minFilter===Bs&&(t.minFilter=pi),new xo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ip=256,Z_=3,$_=20,Qp=256,em=16,J_=3,K_=new H,j_=new Mt,Eh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new xo(1,10,null),this._boxMesh=new li(new gs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=K_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,g=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(j_));let m=new xo(n,s,h);return m.position.copy(a),m.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Np(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ip,Mp(e))}_fromTexture(e,t){e.mapping===Rr||e.mapping===vo?this._setSize(e.image.length===0?Ip:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Pp(e,!1,!1),n=Math.log2(e)-Z_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Rr||e.mapping===vo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Np()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Q_(),this._integrationMaterial=ey());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/em);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-J_)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Qp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ty());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Pp(i,e,t){return new ja(i,{minFilter:Bs,generateMipmaps:e,type:ns,colorSpace:ca,depthBuffer:t})}function Qa(i,e,t){return new ki({name:i,uniforms:e,vertexShader:Et.cube_vert,fragmentShader:t,side:xi,blending:Ar,depthTest:!1,depthWrite:!1})}function Q_(){return Qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qp}u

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
	`)}function ey(){return Qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:em}},`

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
	`)}function ty(){return Qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$_}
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
	`)}function Lp(){return Qa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Np(){return Qa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ny(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Bc||d===zc)if(e.has(f)){let g=e.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let _=new ja(g.height);return _.fromEquirectangularTexture(i,f),e.set(f,_),f.addEventListener("dispose",l),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===Bc||d===zc,_=d===Rr||d===vo;if(g||_){let m=t.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new Eh(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return g&&y&&y.height>0||_&&y&&c(y)?(n===null&&(n=new Eh(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===Bc?f.mapping=Rr:d===zc&&(f.mapping=vo),f}function c(f){let d=0,g=6;for(let _=0;_<g;_++)f[_]!==void 0&&d++;return d===g}function l(f){let d=f.target;d.removeEventListener("dispose",l);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function iy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ra("WebGLRenderer: "+n+" extension not supported."),s}}}function sy(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function u(g){let _=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let y=_!==null?_.array.length:m.array.length/3-1,S=m.count>=65535?xa:ga,M=new S(Math.ceil(y/3)*6,1),A=M.array;if(_!==null){let v=_.array;x=_.version;for(let b=0,U=0;b<y;b+=3){let N=v[b+0],C=v[b+1],I=v[b+2];A[U++]=N,A[U++]=C,A[U++]=C,A[U++]=I,A[U++]=I,A[U++]=N}}else{x=m.version;for(let v=0,b=0;v<y;v+=3){let U=v+0,N=v+1,C=v+2;A[b++]=U,A[b++]=N,A[b++]=N,A[b++]=C,A[b++]=C,A[b++]=U}}M.version=x;let E=r.get(g);E&&e.remove(E),r.set(g,M)}function f(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let _=s[g].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function ry(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function oy(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ft("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ay(i,e,t){let n=new WeakMap,s=new un;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let U=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",U)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let M=a.attributes.position.count*S,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*A*4*u),v=new fa(E,M,A,u);v.type=Gi,v.needsUpdate=!0;let b=S*4;for(let N=0;N<u;N++){let C=m[N],I=x[N],B=y[N],L=M*A*4*N;for(let X=0;X<C.count;X++){let j=X*b;d===!0&&(s.fromBufferAttribute(C,X),E[L+j+0]=s.x,E[L+j+1]=s.y,E[L+j+2]=s.z,E[L+j+3]=0),g===!0&&(s.fromBufferAttribute(I,X),E[L+j+4]=s.x,E[L+j+5]=s.y,E[L+j+6]=s.z,E[L+j+7]=0),_===!0&&(s.fromBufferAttribute(B,X),E[L+j+8]=s.x,E[L+j+9]=s.y,E[L+j+10]=s.z,E[L+j+11]=B.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new Ne(M,A)},n.set(a,f),a.addEventListener("dispose",U)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let g=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ly(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var cy={[sf]:"LINEAR_TONE_MAPPING",[rf]:"REINHARD_TONE_MAPPING",[of]:"CINEON_TONE_MAPPING",[af]:"ACES_FILMIC_TONE_MAPPING",[cf]:"AGX_TONE_MAPPING",[hf]:"NEUTRAL_TONE_MAPPING",[lf]:"CUSTOM_TONE_MAPPING"};function hy(i,e,t,n,s,r){let o=new gi(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new ti;h.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let u=new bc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new li(h,u),d=new Va(-1,1,1,-1,0,1),g=null,_=null,m=!1,x,y=null,S=[],M=!1;this.setSize=function(A,E){o.setSize(A,E),a!==null&&a.setSize(A,E),c!==null&&c.setSize(A,E);for(let v=0;v<S.length;v++){let b=S[v];b.setSize&&b.setSize(A,E)}},this.setEffects=function(A){S=A,M=S.length>0&&S[0].isRenderPass===!0;let E=o.width,v=o.height;S.length>0&&a===null&&(a=new gi(E,v,{type:ns,depthBuffer:!1,stencilBuffer:!1}),c=new gi(E,v,{type:ns,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&S.some(U=>U.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new Fs(E,v),r===!0&&(l.format=zs,l.type=Cr)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let U=0;U<S.length;U++){let N=S[U];N.setSize&&N.setSize(E,v),b&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(l)}},this.begin=function(A,E){if(m||A.toneMapping===ys&&S.length===0)return!1;if(y=E,E!==null){let v=E.width,b=E.height;(o.width!==v||o.height!==b)&&this.setSize(v,b)}return M===!1&&A.setRenderTarget(o),x=A.toneMapping,A.toneMapping=ys,!0},this.hasRenderPass=function(){return M},this.end=function(A,E){A.toneMapping=x,m=!0;let v=o,b=a;for(let U=0;U<S.length;U++){let N=S[U];N.enabled!==!1&&(N.render(A,b,v,E),N.needsSwap!==!1&&(v=b,b=b===a?c:a))}if(g!==A.outputColorSpace||_!==A.toneMapping){g=A.outputColorSpace,_=A.toneMapping,u.defines={},Gt.getTransfer(g)===jt&&(u.defines.SRGB_TRANSFER="");let U=cy[_];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,A.setRenderTarget(y),A.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var tm=new mi,nm=new Fs(1,1),im=new wa(1),sm=new fa,rm=new uc,om=new Sa,Dp=[],Up=[],Fp=new Float32Array(16),Op=new Float32Array(9),Bp=new Float32Array(4);function wo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Dp[s];if(r===void 0&&(r=new Float32Array(s),Dp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Vn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Hn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ch(i,e){let t=Up[e];t===void 0&&(t=new Int32Array(e),Up[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function uy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vn(t,e))return;i.uniform2fv(this.addr,e),Hn(t,e)}}function dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vn(t,e))return;i.uniform3fv(this.addr,e),Hn(t,e)}}function py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vn(t,e))return;i.uniform4fv(this.addr,e),Hn(t,e)}}function my(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Hn(t,e)}else{if(Vn(t,n))return;Bp.set(n),i.uniformMatrix2fv(this.addr,!1,Bp),Hn(t,n)}}function gy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Hn(t,e)}else{if(Vn(t,n))return;Op.set(n),i.uniformMatrix3fv(this.addr,!1,Op),Hn(t,n)}}function xy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Hn(t,e)}else{if(Vn(t,n))return;Fp.set(n),i.uniformMatrix4fv(this.addr,!1,Fp),Hn(t,n)}}function _y(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function yy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vn(t,e))return;i.uniform2iv(this.addr,e),Hn(t,e)}}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vn(t,e))return;i.uniform3iv(this.addr,e),Hn(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vn(t,e))return;i.uniform4iv(this.addr,e),Hn(t,e)}}function Sy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function by(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vn(t,e))return;i.uniform2uiv(this.addr,e),Hn(t,e)}}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vn(t,e))return;i.uniform3uiv(this.addr,e),Hn(t,e)}}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vn(t,e))return;i.uniform4uiv(this.addr,e),Hn(t,e)}}function Ih(i){return i.version===0&&(i.compareFunction=vf,i.needsUpdate=!0),i}function Ay(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ih(nm):r=tm,t.setTexture2D(e||r,s)}function Ey(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||rm,s)}function Ry(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ih(im):r=om,t.setTextureCube(e||r,s)}function Cy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||sm,s)}function Iy(i){switch(i){case 5126:return uy;case 35664:return fy;case 35665:return dy;case 35666:return py;case 35674:return my;case 35675:return gy;case 35676:return xy;case 5124:case 35670:return _y;case 35667:case 35671:return yy;case 35668:case 35672:return vy;case 35669:case 35673:return My;case 5125:return Sy;case 36294:return by;case 36295:return wy;case 36296:return Ty;case 35678:case 36198:case 36298:case 36306:case 35682:return Ay;case 35679:case 36299:case 36307:return Ey;case 35680:case 36300:case 36308:case 36293:return Ry;case 36289:case 36303:case 36311:case 36292:return Cy}}function Py(i,e){i.uniform1fv(this.addr,e)}function Ly(i,e){let t=wo(e,this.size,2);i.uniform2fv(this.addr,t)}function Ny(i,e){let t=wo(e,this.size,3);i.uniform3fv(this.addr,t)}function Dy(i,e){let t=wo(e,this.size,4);i.uniform4fv(this.addr,t)}function Uy(i,e){let t=wo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Fy(i,e){let t=wo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Oy(i,e){let t=wo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function By(i,e){i.uniform1iv(this.addr,e)}function zy(i,e){i.uniform2iv(this.addr,e)}function ky(i,e){i.uniform3iv(this.addr,e)}function Gy(i,e){i.uniform4iv(this.addr,e)}function Vy(i,e){i.uniform1uiv(this.addr,e)}function Hy(i,e){i.uniform2uiv(this.addr,e)}function Wy(i,e){i.uniform3uiv(this.addr,e)}function Xy(i,e){i.uniform4uiv(this.addr,e)}function qy(i,e,t){let n=this.cache,s=e.length,r=Ch(t,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Hn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ih(nm):o=tm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Yy(i,e,t){let n=this.cache,s=e.length,r=Ch(t,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Hn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||rm,r[o])}function Zy(i,e,t){let n=this.cache,s=e.length,r=Ch(t,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Hn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ih(im):o=om;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function $y(i,e,t){let n=this.cache,s=e.length,r=Ch(t,s);Vn(n,r)||(i.uniform1iv(this.addr,r),Hn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||sm,r[o])}function Jy(i){switch(i){case 5126:return Py;case 35664:return Ly;case 35665:return Ny;case 35666:return Dy;case 35674:return Uy;case 35675:return Fy;case 35676:return Oy;case 5124:case 35670:return By;case 35667:case 35671:return zy;case 35668:case 35672:return ky;case 35669:case 35673:return Gy;case 5125:return Vy;case 36294:return Hy;case 36295:return Wy;case 36296:return Xy;case 35678:case 36198:case 36298:case 36306:case 35682:return qy;case 35679:case 36299:case 36307:return Yy;case 35680:case 36300:case 36308:case 36293:return Zy;case 36289:case 36303:case 36311:case 36292:return $y}}var Lf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Iy(t.type)}},Nf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Jy(t.type)}},Df=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},If=/(\w+)(\])?(\[|\.)?/g;function zp(i,e){i.seq.push(e),i.map[e.id]=e}function Ky(i,e,t){let n=i.name,s=n.length;for(If.lastIndex=0;;){let r=If.exec(n),o=If.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){zp(t,l===void 0?new Lf(a,i,e):new Nf(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Df(a),zp(t,u)),t=u}}}var bo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);Ky(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function kp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var jy=37297,Qy=0;function ev(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Gp=new dt;function tv(i){Gt._getMatrix(Gp,Gt.workingColorSpace,i);let e=`mat3( ${Gp.elements.map(t=>t.toFixed(4))} )`;switch(Gt.getTransfer(i)){case ha:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Vp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ev(i.getShaderSource(e),a)}else return r}function nv(i,e){let t=tv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iv={[sf]:"Linear",[rf]:"Reinhard",[of]:"Cineon",[af]:"ACESFilmic",[cf]:"AgX",[hf]:"Neutral",[lf]:"Custom"};function sv(i,e){let t=iv[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ah=new H;function rv(){Gt.getLuminanceCoefficients(Ah);let i=Ah.x.toFixed(4),e=Ah.y.toFixed(4),t=Ah.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ov(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ka).join(`
`)}function av(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ka(i){return i!==""}function Hp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uf(i){return i.replace(cv,hv)}function hv(i,e){let t=Et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Uf(t)}var uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xp(i){return i.replace(uv,fv)}function fv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var dv={[Tr]:"SHADOWMAP_TYPE_PCF",[_o]:"SHADOWMAP_TYPE_VSM"};function pv(i){return dv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mv={[vo]:"ENVMAP_MODE_REFRACTION"};function gv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":mv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xv={[Oc]:"ENVMAP_BLENDING_MULTIPLY",[rp]:"ENVMAP_BLENDING_MIX",[op]:"ENVMAP_BLENDING_ADD"};function _v(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":xv[i.combine]||"ENVMAP_BLENDING_NONE"}function yv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=pv(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gv(t),u=_v(t),f=ov(t),d=av(r),g=s.createProgram(),_,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ka).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ka).join(`
`),m.length>0&&(m+=`
`)):(_=[qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ka).join(`
`),m=[qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ys?"#define TONE_MAPPING":"",t.toneMapping!==ys?Et.tonemapping_pars_fragment:"",t.toneMapping!==ys?sv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,nv("linearToOutputTexel",t.outputColorSpace),rv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ka).join(`
`)),o=Uf(o),o=Hp(o,t),o=Wp(o,t),a=Uf(a),a=Hp(a,t),a=Wp(a,t),o=Xp(o),a=Xp(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Sf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+_+o,S=x+m+a,M=kp(s,s.VERTEX_SHADER,y),A=kp(s,s.FRAGMENT_SHADER,S);s.attachShader(g,M),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(N){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(M)||"",B=s.getShaderInfoLog(A)||"",L=C.trim(),X=I.trim(),j=B.trim(),$=!0,ue=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,A);else{let ee=Vp(s,M,"vertex"),K=Vp(s,A,"fragment");ft("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+L+`
`+ee+`
`+K)}else L!==""?lt("WebGLProgram: Program Info Log:",L):(X===""||j==="")&&(ue=!1);ue&&(N.diagnostics={runnable:$,programLog:L,vertexShader:{log:X,prefix:_},fragmentShader:{log:j,prefix:m}})}s.deleteShader(M),s.deleteShader(A),v=new bo(s,g),b=lv(s,g)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,jy)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qy++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=A,this}var vv=0,Ff=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Of(e),t.set(e,n)),n}},Of=class{constructor(e){this.id=vv++,this.code=e,this.usedTimes=0}};function Mv(i){return i===lr||i===Za||i===$a}function Sv(i,e,t,n,s,r){let o=new da,a=new Ff,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,b,U,N,C,I){let B=N.fog,L=C.geometry,X=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?N.environment:null,j=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,$=e.get(v.envMap||X,j),ue=f[v.type],ee=n.precision;v.precision!==null&&(ee=n.getMaxPrecision(v.precision),ee!==v.precision&&lt("WebGLProgram.getParameters:",v.precision,"not supported, using",ee,"instead."));let K=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,ie=K!==void 0?K.length:0,_e=0;L.morphAttributes.position!==void 0&&(_e=1),L.morphAttributes.normal!==void 0&&(_e=2),L.morphAttributes.color!==void 0&&(_e=3);let He,te,Ee,We;if(ue){let Oe=Ms[ue];He=Oe.vertexShader,te=Oe.fragmentShader}else{He=v.vertexShader,te=v.fragmentShader;let Oe=a.getVertexShaderStage(v),nn=a.getFragmentShaderStage(v);a.update(v,Oe,nn),Ee=Oe.id,We=nn.id}let it=i.getRenderTarget(),Fe=i.state.buffers.depth.getReversed(),st=C.isInstancedMesh===!0,gn=C.isBatchedMesh===!0,ht=!!v.map,Ct=!!v.matcap,Dt=!!$,he=Dt&&$.isPMREMTexture===!0,we=!!v.aoMap,ve=!!v.lightMap,Ge=!!v.bumpMap&&v.wireframe===!1,Ue=!!v.normalMap,vt=!!v.displacementMap,Qe=!!v.emissiveMap,Ut=!!v.metalnessMap,Bt=!!v.roughnessMap,Yt=v.anisotropy>0,V=v.clearcoat>0,Fn=v.diffuseRoughness>0,It=v.dispersion>0,on=v.retroreflectivity>0,Ie=v.iridescence>0,Ln=v.sheen>0,rt=v.transmission>0,pt=Yt&&!!v.anisotropyMap,P=V&&!!v.clearcoatMap,w=V&&!!v.clearcoatNormalMap,Y=V&&!!v.clearcoatRoughnessMap,pe=Fn&&!!v.diffuseRoughnessMap,ce=Ie&&!!v.iridescenceMap,Me=Ie&&!!v.iridescenceThicknessMap,Pe=Ln&&!!v.sheenColorMap,se=Ln&&!!v.sheenRoughnessMap,oe=!!v.specularMap,Te=!!v.specularColorMap,F=!!v.specularIntensityMap,le=rt&&!!v.transmissionMap,ne=rt&&!!v.thicknessMap,Ae=!!v.gradientMap,xe=!!v.alphaMap,Se=v.alphaTest>0,et=!!v.alphaHash,At=!!v.extensions,ge=ys;v.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(ge=i.toneMapping);let nt=he?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,wt={shaderID:ue,shaderType:v.type,shaderName:v.name,vertexShader:He,fragmentShader:te,defines:v.defines,customVertexShaderID:Ee,customFragmentShaderID:We,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:ee,batching:gn,batchingColor:gn&&C._colorsTexture!==null,instancing:st,instancingColor:st&&C.instanceColor!==null,instancingMorph:st&&C.morphTexture!==null,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Gt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:ht,matcap:Ct,envMap:Dt,envMapMode:Dt&&$.mapping,envMapPMREM:he,envMapMaxLod:he?nt.length-1:null,envMapSize:he?nt[0].width:null,aoMap:we,lightMap:ve,bumpMap:Ge,normalMap:Ue,displacementMap:vt,emissiveMap:Qe,normalMapObjectSpace:Ue&&v.normalMapType===cp,normalMapTangentSpace:Ue&&v.normalMapType===wh,packedNormalMap:Ue&&v.normalMapType===wh&&Mv(v.normalMap.format),metalnessMap:Ut,roughnessMap:Bt,anisotropy:Yt,anisotropyMap:pt,clearcoat:V,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:Y,diffuseRoughness:Fn,diffuseRoughnessMap:pe,dispersion:It,retroreflection:on,iridescence:Ie,iridescenceMap:ce,iridescenceThicknessMap:Me,sheen:Ln,sheenColorMap:Pe,sheenRoughnessMap:se,specularMap:oe,specularColorMap:Te,specularIntensityMap:F,transmission:rt,transmissionMap:le,thicknessMap:ne,gradientMap:Ae,opaque:v.transparent===!1&&v.blending===yo&&v.alphaToCoverage===!1,alphaMap:xe,alphaTest:Se,alphaHash:et,combine:v.combine,mapUv:ht&&d(v.map.channel),aoMapUv:we&&d(v.aoMap.channel),lightMapUv:ve&&d(v.lightMap.channel),bumpMapUv:Ge&&d(v.bumpMap.channel),normalMapUv:Ue&&d(v.normalMap.channel),displacementMapUv:vt&&d(v.displacementMap.channel),emissiveMapUv:Qe&&d(v.emissiveMap.channel),metalnessMapUv:Ut&&d(v.metalnessMap.channel),roughnessMapUv:Bt&&d(v.roughnessMap.channel),anisotropyMapUv:pt&&d(v.anisotropyMap.channel),clearcoatMapUv:P&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:Me&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:se&&d(v.sheenRoughnessMap.channel),specularMapUv:oe&&d(v.specularMap.channel),specularColorMapUv:Te&&d(v.specularColorMap.channel),specularIntensityMapUv:F&&d(v.specularIntensityMap.channel),transmissionMapUv:le&&d(v.transmissionMap.channel),thicknessMapUv:ne&&d(v.thicknessMap.channel),alphaMapUv:xe&&d(v.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ue||Yt),vertexNormals:!!L.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(ht||xe),fog:!!B,useFog:v.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||L.attributes.normal===void 0&&Ue===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Fe,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:_e,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:I.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:ht&&v.map.isVideoTexture===!0&&Gt.getTransfer(v.map.colorSpace)===jt,decodeVideoTextureEmissive:Qe&&v.emissiveMap.isVideoTexture===!0&&Gt.getTransfer(v.emissiveMap.colorSpace)===jt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===_s,flipSided:v.side===xi,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:At&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&v.extensions.multiDraw===!0||gn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return wt.vertexUv1s=c.has(1),wt.vertexUv2s=c.has(2),wt.vertexUv3s=c.has(3),c.clear(),wt}function _(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let U in v.defines)b.push(U),b.push(v.defines[U]);return v.isRawShaderMaterial===!1&&(m(b,v),x(b,v),b.push(i.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function m(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function x(v,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let b=f[v.type],U;if(b){let N=Ms[b];U=Ep.clone(N.uniforms)}else U=v.uniforms;return U}function S(v,b){let U=h.get(b);return U!==void 0?++U.usedTimes:(U=new yv(i,b,v,s),l.push(U),h.set(b,U)),U}function M(v){if(--v.usedTimes===0){let b=l.indexOf(v);l[b]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function A(v){a.remove(v)}function E(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:A,programs:l,dispose:E}}function bv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function wv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Yp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,_,m,x){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:x},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=g,y.materialVariant=o(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=m,y.group=x),e++,y}function c(f,d,g,_,m,x,y){y.reversedDepth===!0&&(m=-m);let S=a(f,d,g,_,m,x);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):t.push(S)}function l(f,d,g,_,m,x){let y=a(f,d,g,_,m,x);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||wv),n.length>1&&n.sort(d||Yp),s.length>1&&s.sort(d||Yp)}function u(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function Tv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Zp,i.set(n,[o])):s>=r.length?(o=new Zp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Av(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new Mt};break;case"SpotLight":t={position:new H,direction:new H,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":t={color:new Mt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function Ev(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Rv=0;function Cv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Iv(i){let e=new Av,t=Ev(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);let s=new H,r=new Xt,o=new Xt;function a(l){let h=0,u=0,f=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let d=0,g=0,_=0,m=0,x=0,y=0,S=0,M=0,A=0,E=0,v=0,b=0,U=0,N=0;l.sort(Cv);for(let I=0,B=l.length;I<B;I++){let L=l[I],X=L.color,j=L.intensity,$=L.distance,ue=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===lr?ue=L.shadow.map.texture:ue=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=X.r*j,u+=X.g*j,f+=X.b*j;else if(L.isLightProbe){for(let ee=0;ee<9;ee++)n.probe[ee].addScaledVector(L.sh.coefficients[ee],j);N++}else if(L.isSunLight){let ee=e.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,ie=t.get(L);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[g]=ie,n.sunShadowMap[g]=ue;let _e=K.getViewportCount();for(let He=0;He<_e;He++)n.sunShadowMatrix[_+He]=K.getMatrix(He),n.sunShadowCascade[_+He]=K._cascadeData[He];_+=_e,g++}n.sun[d]=ee,d++}else if(L.isDirectionalLight){let ee=e.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let K=L.shadow,ie=t.get(L);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,n.directionalShadow[m]=ie,n.directionalShadowMap[m]=ue,n.directionalShadowMatrix[m]=L.shadow.matrix,A++}n.directional[m]=ee,m++}else if(L.isSpotLight){let ee=e.get(L);ee.position.setFromMatrixPosition(L.matrixWorld),ee.color.copy(X).multiplyScalar(j),ee.distance=$,ee.coneCos=Math.cos(L.angle),ee.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),ee.decay=L.decay,n.spot[y]=ee;let K=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,K.updateMatrices(L),L.castShadow&&U++),n.spotLightMatrix[y]=K.matrix,L.castShadow){let ie=t.get(L);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,n.spotShadow[y]=ie,n.spotShadowMap[y]=ue,v++}y++}else if(L.isRectAreaLight){let ee=e.get(L);ee.color.copy(X).multiplyScalar(j),ee.halfWidth.set(L.width*.5,0,0),ee.halfHeight.set(0,L.height*.5,0),n.rectArea[S]=ee,S++}else if(L.isPointLight){let ee=e.get(L);if(ee.color.copy(L.color).multiplyScalar(L.intensity),ee.distance=L.distance,ee.decay=L.decay,L.castShadow){let K=L.shadow,ie=t.get(L);ie.shadowIntensity=K.intensity,ie.shadowBias=K.bias,ie.shadowNormalBias=K.normalBias,ie.shadowRadius=K.radius,ie.shadowMapSize=K.mapSize,ie.shadowCameraNear=K.camera.near,ie.shadowCameraFar=K.camera.far,n.pointShadow[x]=ie,n.pointShadowMap[x]=ue,n.pointShadowMatrix[x]=L.shadow.matrix,E++}n.point[x]=ee,x++}else if(L.isHemisphereLight){let ee=e.get(L);ee.skyColor.copy(L.color).multiplyScalar(j),ee.groundColor.copy(L.groundColor).multiplyScalar(j),n.hemi[M]=ee,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==x||C.spotLength!==y||C.rectAreaLength!==S||C.hemiLength!==M||C.numSunShadows!==g||C.numDirectionalShadows!==A||C.numPointShadows!==E||C.numSpotShadows!==v||C.numSpotMaps!==b||C.numLightProbes!==N)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=S,n.point.length=x,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-U,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=N,C.sunLength=d,C.directionalLength=m,C.pointLength=x,C.spotLength=y,C.rectAreaLength=S,C.hemiLength=M,C.numSunShadows=g,C.numDirectionalShadows=A,C.numPointShadows=E,C.numSpotShadows=v,C.numSpotMaps=b,C.numLightProbes=N,n.version=Rv++)}function c(l,h){let u=0,f=0,d=0,g=0,_=0,m=0,x=h.matrixWorldInverse;for(let y=0,S=l.length;y<S;y++){let M=l[y];if(M.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(x),u++}else if(M.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),f++}else if(M.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),g++}else if(M.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(x),o.identity(),r.copy(M.matrixWorld),r.premultiply(x),o.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(x),d++}else if(M.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(x),m++}}}return{setup:a,setupView:c,state:n}}function $p(i){let e=new Iv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function c(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function Pv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new $p(i),e.set(s,[a])):r>=o.length?(a=new $p(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nv=`uniform sampler2D shadow_pass;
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
}`,Dv=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Uv=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Jp=new Xt,Ja=new H,Pf=new H;function Fv(i,e,t){let n=new ms,s=new Ne,r=new Ne,o=new un,a=new wc,c=new Tc,l={},h=t.maxTextureSize,u={[ar]:xi,[xi]:ar,[_s]:_s},f=new ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:Lv,fragmentShader:Nv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ti;g.setAttribute("position",new Ii(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new li(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tr;let x=this.type;this.render=function(E,v,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===k0&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tr);let U=i.getRenderTarget(),N=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(Ar),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let B=x!==this.type;B&&v.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(X=>X.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,X=E.length;L<X;L++){let j=E[L],$=j.shadow;if($===void 0){lt("WebGLShadowMap:",j,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ue=$.getFrameExtents();s.multiply(ue),r.copy($.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ue.x),s.x=r.x*ue.x,$.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ue.y),s.y=r.y*ue.y,$.mapSize.y=r.y));let ee=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=ee,$.map===null||B===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===_o){if(j.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new gi(s.x,s.y,{format:lr,type:ns,minFilter:pi,magFilter:pi,generateMipmaps:!1}),$.map.texture.name=j.name+".shadowMap",$.map.depthTexture=new Fs(s.x,s.y,Gi),$.map.depthTexture.name=j.name+".shadowMapDepth",$.map.depthTexture.format=Ns,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=$n,$.map.depthTexture.magFilter=$n}else j.isPointLight?($.map=new ja(s.x),$.map.depthTexture=new wa(s.x,ts)):($.map=new gi(s.x,s.y),$.map.depthTexture=new Fs(s.x,s.y,ts)),$.map.depthTexture.name=j.name+".shadowMap",$.map.depthTexture.format=Ns,this.type===Tr?($.map.depthTexture.compareFunction=ee?yf:_f,$.map.depthTexture.minFilter=pi,$.map.depthTexture.magFilter=pi):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=$n,$.map.depthTexture.magFilter=$n);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let K=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();j.isPointLight!==!0&&$.updateMatrices(j,b);let ie=($.camera.layers.mask&4294967294)!==0?$.camera.layers:b.layers;for(let _e=0;_e<K;_e++){let He=$.getCamera(_e);if(j.isPointLight){let te=$.camera,Ee=$.matrix,We=j.distance||te.far;We!==te.far&&(te.far=We,te.updateProjectionMatrix()),Ja.setFromMatrixPosition(j.matrixWorld),te.position.copy(Ja),Pf.copy(te.position),Pf.add(Dv[_e]),te.up.copy(Uv[_e]),te.lookAt(Pf),te.updateMatrixWorld(),Ee.makeTranslation(-Ja.x,-Ja.y,-Ja.z),Jp.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Jp,te.coordinateSystem,te.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,_e),i.clear();else{_e===0&&(i.setRenderTarget($.map),i.clear());let te=$.getViewport(_e);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),I.viewport(o)}n=$.getFrustum(_e),M(v,b,He,j,ie,this.type)}$.isPointLightShadow!==!0&&this.type===_o&&y($,b),$.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(U,N,C)};function y(E,v){let b=e.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new gi(s.x,s.y,{format:lr,type:ns}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(v,null,b,f,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(v,null,b,d,_,null)}function S(E,v,b,U){let N=null,C=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)N=C;else if(N=b.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let I=N.uuid,B=v.uuid,L=l[I];L===void 0&&(L={},l[I]=L);let X=L[B];X===void 0&&(X=N.clone(),L[B]=X,v.addEventListener("dispose",A)),N=X}if(N.visible=v.visible,N.wireframe=v.wireframe,U===_o?N.side=v.shadowSide!==null?v.shadowSide:v.side:N.side=v.shadowSide!==null?v.shadowSide:u[v.side],N.alphaMap=v.alphaMap,N.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,N.map=v.map,N.clipShadows=v.clipShadows,N.clippingPlanes=v.clippingPlanes,N.clipIntersection=v.clipIntersection,N.displacementMap=v.displacementMap,N.displacementScale=v.displacementScale,N.displacementBias=v.displacementBias,N.wireframeLinewidth=v.wireframeLinewidth,N.linewidth=v.linewidth,b.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let I=i.properties.get(N);I.light=b}return N}function M(E,v,b,U,N,C){if(E.visible===!1)return;if(E.layers.test(N)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===_o)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let L=e.update(E),X=E.material;if(Array.isArray(X)){let j=L.groups;for(let $=0,ue=j.length;$<ue;$++){let ee=j[$],K=X[ee.materialIndex];if(K&&K.visible){let ie=S(E,K,U,C);E.onBeforeShadow(i,E,v,b,L,ie,ee),i.renderBufferDirect(b,null,L,ie,E,ee),E.onAfterShadow(i,E,v,b,L,ie,ee)}}}else if(X.visible){let j=S(E,X,U,C);E.onBeforeShadow(i,E,v,b,L,j,null),i.renderBufferDirect(b,null,L,j,E,null),E.onAfterShadow(i,E,v,b,L,j,null)}}let B=E.children;for(let L=0,X=B.length;L<X;L++)M(B[L],v,b,U,N,C)}function A(E){E.target.removeEventListener("dispose",A);for(let b in l){let U=l[b],N=E.target.uuid;N in U&&(U[N].dispose(),delete U[N])}}}function Ov(i,e){function t(){let F=!1,le=new un,ne=null,Ae=new un(0,0,0,0);return{setMask:function(xe){ne!==xe&&!F&&(i.colorMask(xe,xe,xe,xe),ne=xe)},setLocked:function(xe){F=xe},setClear:function(xe,Se,et,At,ge){ge===!0&&(xe*=At,Se*=At,et*=At),le.set(xe,Se,et,At),Ae.equals(le)===!1&&(i.clearColor(xe,Se,et,At),Ae.copy(le))},reset:function(){F=!1,ne=null,Ae.set(-1,0,0,0)}}}function n(){let F=!1,le=!1,ne=null,Ae=null,xe=null;return{setReversed:function(Se){if(le!==Se){let et=e.get("EXT_clip_control");Se?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),le=Se;let At=xe;xe=null,this.setClear(At)}},getReversed:function(){return le},setTest:function(Se){Se?Fe(i.DEPTH_TEST):st(i.DEPTH_TEST)},setMask:function(Se){ne!==Se&&!F&&(i.depthMask(Se),ne=Se)},setFunc:function(Se){if(le&&(Se=vp[Se]),Ae!==Se){switch(Se){case jl:i.depthFunc(i.NEVER);break;case Ql:i.depthFunc(i.ALWAYS);break;case ec:i.depthFunc(i.LESS);break;case no:i.depthFunc(i.LEQUAL);break;case tc:i.depthFunc(i.EQUAL);break;case nc:i.depthFunc(i.GEQUAL);break;case ic:i.depthFunc(i.GREATER);break;case sc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=Se}},setLocked:function(Se){F=Se},setClear:function(Se){xe!==Se&&(xe=Se,le&&(Se=1-Se),i.clearDepth(Se))},reset:function(){F=!1,ne=null,Ae=null,xe=null,le=!1}}}function s(){let F=!1,le=null,ne=null,Ae=null,xe=null,Se=null,et=null,At=null,ge=null;return{setTest:function(nt){F||(nt?Fe(i.STENCIL_TEST):st(i.STENCIL_TEST))},setMask:function(nt){le!==nt&&!F&&(i.stencilMask(nt),le=nt)},setFunc:function(nt,wt,Oe){(ne!==nt||Ae!==wt||xe!==Oe)&&(i.stencilFunc(nt,wt,Oe),ne=nt,Ae=wt,xe=Oe)},setOp:function(nt,wt,Oe){(Se!==nt||et!==wt||At!==Oe)&&(i.stencilOp(nt,wt,Oe),Se=nt,et=wt,At=Oe)},setLocked:function(nt){F=nt},setClear:function(nt){ge!==nt&&(i.clearStencil(nt),ge=nt)},reset:function(){F=!1,le=null,ne=null,Ae=null,xe=null,Se=null,et=null,At=null,ge=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],_=null,m=!1,x=null,y=null,S=null,M=null,A=null,E=null,v=null,b=new Mt(0,0,0),U=0,N=!1,C=null,I=null,B=null,L=null,X=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ue=0,ee=i.getParameter(i.VERSION);ee.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(ee)[1]),$=ue>=1):ee.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),$=ue>=2);let K=null,ie={},_e=i.getParameter(i.SCISSOR_BOX),He=i.getParameter(i.VIEWPORT),te=new un().fromArray(_e),Ee=new un().fromArray(He);function We(F,le,ne,Ae){let xe=new Uint8Array(4),Se=i.createTexture();i.bindTexture(F,Se),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let et=0;et<ne;et++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(le+et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return Se}let it={};it[i.TEXTURE_2D]=We(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=We(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=We(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=We(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Fe(i.DEPTH_TEST),o.setFunc(no),Ge(!1),Ue(Ku),Fe(i.CULL_FACE),we(Ar);function Fe(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function st(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function gn(F,le){return f[F]!==le?(i.bindFramebuffer(F,le),f[F]=le,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=le),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=le),!0):!1}function ht(F,le){let ne=g,Ae=!1;if(F){ne=d.get(le),ne===void 0&&(ne=[],d.set(le,ne));let xe=F.textures;if(ne.length!==xe.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,et=xe.length;Se<et;Se++)ne[Se]=i.COLOR_ATTACHMENT0+Se;ne.length=xe.length,Ae=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(ne)}function Ct(F){return _!==F?(i.useProgram(F),_=F,!0):!1}let Dt={[Er]:i.FUNC_ADD,[V0]:i.FUNC_SUBTRACT,[H0]:i.FUNC_REVERSE_SUBTRACT};Dt[W0]=i.MIN,Dt[X0]=i.MAX;let he={[q0]:i.ZERO,[Y0]:i.ONE,[Z0]:i.SRC_COLOR,[tf]:i.SRC_ALPHA,[ep]:i.SRC_ALPHA_SATURATE,[j0]:i.DST_COLOR,[J0]:i.DST_ALPHA,[$0]:i.ONE_MINUS_SRC_COLOR,[nf]:i.ONE_MINUS_SRC_ALPHA,[Q0]:i.ONE_MINUS_DST_COLOR,[K0]:i.ONE_MINUS_DST_ALPHA,[tp]:i.CONSTANT_COLOR,[np]:i.ONE_MINUS_CONSTANT_COLOR,[ip]:i.CONSTANT_ALPHA,[sp]:i.ONE_MINUS_CONSTANT_ALPHA};function we(F,le,ne,Ae,xe,Se,et,At,ge,nt){if(F===Ar){m===!0&&(st(i.BLEND),m=!1);return}if(m===!1&&(Fe(i.BLEND),m=!0),F!==G0){if(F!==x||nt!==N){if((y!==Er||A!==Er)&&(i.blendEquation(i.FUNC_ADD),y=Er,A=Er),nt)switch(F){case yo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ju:i.blendFunc(i.ONE,i.ONE);break;case Qu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ef:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ft("WebGLState: Invalid blending: ",F);break}else switch(F){case yo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ju:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qu:ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ef:ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ft("WebGLState: Invalid blending: ",F);break}S=null,M=null,E=null,v=null,b.set(0,0,0),U=0,x=F,N=nt}return}xe=xe||le,Se=Se||ne,et=et||Ae,(le!==y||xe!==A)&&(i.blendEquationSeparate(Dt[le],Dt[xe]),y=le,A=xe),(ne!==S||Ae!==M||Se!==E||et!==v)&&(i.blendFuncSeparate(he[ne],he[Ae],he[Se],he[et]),S=ne,M=Ae,E=Se,v=et),(At.equals(b)===!1||ge!==U)&&(i.blendColor(At.r,At.g,At.b,ge),b.copy(At),U=ge),x=F,N=!1}function ve(F,le){F.side===_s?st(i.CULL_FACE):Fe(i.CULL_FACE);let ne=F.side===xi;le&&(ne=!ne),Ge(ne),F.blending===yo&&F.transparent===!1?we(Ar):we(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Ae=F.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Qe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Fe(i.SAMPLE_ALPHA_TO_COVERAGE):st(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ge(F){C!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),C=F)}function Ue(F){F!==B0?(Fe(i.CULL_FACE),F!==I&&(F===Ku?i.cullFace(i.BACK):F===z0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):st(i.CULL_FACE),I=F}function vt(F){F!==B&&($&&i.lineWidth(F),B=F)}function Qe(F,le,ne){F?(Fe(i.POLYGON_OFFSET_FILL),(L!==le||X!==ne)&&(L=le,X=ne,o.getReversed()&&(le=-le,ne=-ne),i.polygonOffset(le,ne))):st(i.POLYGON_OFFSET_FILL)}function Ut(F){F?Fe(i.SCISSOR_TEST):st(i.SCISSOR_TEST)}function Bt(F){F===void 0&&(F=i.TEXTURE0+j-1),K!==F&&(i.activeTexture(F),K=F)}function Yt(F,le,ne){ne===void 0&&(K===null?ne=i.TEXTURE0+j-1:ne=K);let Ae=ie[ne];Ae===void 0&&(Ae={type:void 0,texture:void 0},ie[ne]=Ae),(Ae.type!==F||Ae.texture!==le)&&(K!==ne&&(i.activeTexture(ne),K=ne),i.bindTexture(F,le||it[F]),Ae.type=F,Ae.texture=le)}function V(){let F=ie[K];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Fn(){try{i.compressedTexImage2D(...arguments)}catch(F){ft("WebGLState:",F)}}function It(){try{i.compressedTexImage3D(...arguments)}catch(F){ft("WebGLState:",F)}}function on(){try{i.texSubImage2D(...arguments)}catch(F){ft("WebGLState:",F)}}function Ie(){try{i.texSubImage3D(...arguments)}catch(F){ft("WebGLState:",F)}}function Ln(){try{i.compressedTexSubImage2D(...arguments)}catch(F){ft("WebGLState:",F)}}function rt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){ft("WebGLState:",F)}}function pt(){try{i.texStorage2D(...arguments)}catch(F){ft("WebGLState:",F)}}function P(){try{i.texStorage3D(...arguments)}catch(F){ft("WebGLState:",F)}}function w(){try{i.texImage2D(...arguments)}catch(F){ft("WebGLState:",F)}}function Y(){try{i.texImage3D(...arguments)}catch(F){ft("WebGLState:",F)}}function pe(F){return u[F]!==void 0?u[F]:i.getParameter(F)}function ce(F,le){u[F]!==le&&(i.pixelStorei(F,le),u[F]=le)}function Me(F){te.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),te.copy(F))}function Pe(F){Ee.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Ee.copy(F))}function se(F,le){let ne=l.get(le);ne===void 0&&(ne=new WeakMap,l.set(le,ne));let Ae=ne.get(F);Ae===void 0&&(Ae=i.getUniformBlockIndex(le,F.name),i.uniformBlockBinding(le,Ae,Ae),ne.set(F,Ae))}function oe(F,le,ne){let xe=l.get(le).get(F);c[xe]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,ne),c[xe]=ne)}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,ie={},f={},c={},d=new WeakMap,g=[],_=null,m=!1,x=null,y=null,S=null,M=null,A=null,E=null,v=null,b=new Mt(0,0,0),U=0,N=!1,C=null,I=null,B=null,L=null,X=null,te.set(0,0,i.canvas.width,i.canvas.height),Ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Fe,disable:st,bindFramebuffer:gn,drawBuffers:ht,useProgram:Ct,setBlending:we,setMaterial:ve,setFlipSided:Ge,setCullFace:Ue,setLineWidth:vt,setPolygonOffset:Qe,setScissorTest:Ut,activeTexture:Bt,bindTexture:Yt,unbindTexture:V,compressedTexImage2D:Fn,compressedTexImage3D:It,texImage2D:w,texImage3D:Y,pixelStorei:ce,getParameter:pe,updateUBOMapping:se,uniformBlockBinding:oe,texStorage2D:pt,texStorage3D:P,texSubImage2D:on,texSubImage3D:Ie,compressedTexSubImage2D:Ln,compressedTexSubImage3D:rt,scissor:Me,viewport:Pe,reset:Te}}function Bv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,_=new FinalizationRegistry(P=>g.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,w){return m?new OffscreenCanvas(P,w):ua("canvas")}function y(P,w,Y){let pe=1,ce=pt(P);if((ce.width>Y||ce.height>Y)&&(pe=Y/Math.max(ce.width,ce.height)),pe<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Me=Math.floor(pe*ce.width),Pe=Math.floor(pe*ce.height);f===void 0&&(f=x(Me,Pe));let se=w?x(Me,Pe):f;return se.width=Me,se.height=Pe,se.getContext("2d").drawImage(P,0,0,Me,Pe),lt("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+Me+"x"+Pe+")."),se}else return"data"in P&&lt("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),P;return P}function S(P){return P.generateMipmaps}function M(P){i.generateMipmap(P)}function A(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(P,w,Y,pe,ce,Me=!1){if(P!==null){if(i[P]!==void 0)return i[P];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Pe;pe&&(Pe=e.get("EXT_texture_norm16"),Pe||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=w;if(w===i.RED&&(Y===i.FLOAT&&(se=i.R32F),Y===i.HALF_FLOAT&&(se=i.R16F),Y===i.UNSIGNED_BYTE&&(se=i.R8),Y===i.UNSIGNED_SHORT&&Pe&&(se=Pe.R16_EXT),Y===i.SHORT&&Pe&&(se=Pe.R16_SNORM_EXT)),w===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.R8UI),Y===i.UNSIGNED_SHORT&&(se=i.R16UI),Y===i.UNSIGNED_INT&&(se=i.R32UI),Y===i.BYTE&&(se=i.R8I),Y===i.SHORT&&(se=i.R16I),Y===i.INT&&(se=i.R32I)),w===i.RG&&(Y===i.FLOAT&&(se=i.RG32F),Y===i.HALF_FLOAT&&(se=i.RG16F),Y===i.UNSIGNED_BYTE&&(se=i.RG8),Y===i.UNSIGNED_SHORT&&Pe&&(se=Pe.RG16_EXT),Y===i.SHORT&&Pe&&(se=Pe.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.RG8UI),Y===i.UNSIGNED_SHORT&&(se=i.RG16UI),Y===i.UNSIGNED_INT&&(se=i.RG32UI),Y===i.BYTE&&(se=i.RG8I),Y===i.SHORT&&(se=i.RG16I),Y===i.INT&&(se=i.RG32I)),w===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(se=i.RGB16UI),Y===i.UNSIGNED_INT&&(se=i.RGB32UI),Y===i.BYTE&&(se=i.RGB8I),Y===i.SHORT&&(se=i.RGB16I),Y===i.INT&&(se=i.RGB32I)),w===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),Y===i.UNSIGNED_INT&&(se=i.RGBA32UI),Y===i.BYTE&&(se=i.RGBA8I),Y===i.SHORT&&(se=i.RGBA16I),Y===i.INT&&(se=i.RGBA32I)),w===i.RGB&&(Y===i.UNSIGNED_SHORT&&Pe&&(se=Pe.RGB16_EXT),Y===i.SHORT&&Pe&&(se=Pe.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),w===i.RGBA){let oe=Me?ha:Gt.getTransfer(ce);Y===i.FLOAT&&(se=i.RGBA32F),Y===i.HALF_FLOAT&&(se=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(se=oe===jt?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Pe&&(se=Pe.RGBA16_EXT),Y===i.SHORT&&Pe&&(se=Pe.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function v(P,w){let Y;return P?w===null||w===ts||w===Cr?Y=i.DEPTH24_STENCIL8:w===Gi?Y=i.DEPTH32F_STENCIL8:w===Mo&&(Y=i.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ts||w===Cr?Y=i.DEPTH_COMPONENT24:w===Gi?Y=i.DEPTH_COMPONENT32F:w===Mo&&(Y=i.DEPTH_COMPONENT16),Y}function b(P,w){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==$n&&P.minFilter!==pi?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function U(P){let w=new WeakRef(P);n.get(P).__ref=w,g.add(w),_.register(P,w,w)}function N(P){let w=n.get(P).__ref;w!==void 0&&(g.delete(w),_.unregister(w))}function C(P){B(P.target)}function I(P){L(P.target)}function B(P){P.removeEventListener("dispose",C),N(P),j(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function L(P){P.removeEventListener("dispose",I),N(P),ue(P)}function X(){for(let P of g){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?L(w):B(w))}g.clear(),u.clear()}function j(P){let w=n.get(P);if(w.__webglInit===void 0)return;let Y=P.source,pe=d.get(Y);if(pe){let ce=pe[w.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&$(P),Object.keys(pe).length===0&&d.delete(Y)}n.remove(P)}function $(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let Y=P.source,pe=d.get(Y);delete pe[w.__cacheKey],o.memory.textures--}function ue(P){let w=n.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Y=P.depthTexture;if(Y&&Y.renderTarget===P&&B(Y),P.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(w.__webglFramebuffer[ce]))for(let Me=0;Me<w.__webglFramebuffer[ce].length;Me++)i.deleteFramebuffer(w.__webglFramebuffer[ce][Me]);else i.deleteFramebuffer(w.__webglFramebuffer[ce]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ce])}else{if(Array.isArray(w.__webglFramebuffer))for(let ce=0;ce<w.__webglFramebuffer.length;ce++)i.deleteFramebuffer(w.__webglFramebuffer[ce]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ce=0;ce<w.__webglColorRenderbuffer.length;ce++)w.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ce]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let pe=P.textures;for(let ce=0,Me=pe.length;ce<Me;ce++){let Pe=n.get(pe[ce]);Pe.__webglTexture&&(i.deleteTexture(Pe.__webglTexture),o.memory.textures--),n.remove(pe[ce])}n.remove(P)}let ee=0;function K(){ee=0}function ie(){return ee}function _e(P){ee=P}function He(){let P=ee;return P>=s.maxTextures&&lt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),ee+=1,P}function te(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function Ee(P,w){let Y=n.get(P);if(P.isVideoTexture&&Ln(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let pe=P.image;if(pe===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{ve(Y,P,w);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+w)}function We(P,w){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){ve(Y,P,w);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+w)}function it(P,w){let Y=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){ve(Y,P,w);return}t.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+w)}function Fe(P,w){let Y=n.get(P);if(P.version>0&&Y.__version!==P.version){Ge(Y,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+w)}let st={[rc]:i.REPEAT,[hs]:i.CLAMP_TO_EDGE,[oc]:i.MIRRORED_REPEAT},gn={[$n]:i.NEAREST,[ap]:i.NEAREST_MIPMAP_NEAREST,[Ha]:i.NEAREST_MIPMAP_LINEAR,[pi]:i.LINEAR,[kc]:i.LINEAR_MIPMAP_NEAREST,[Bs]:i.LINEAR_MIPMAP_LINEAR},ht={[up]:i.NEVER,[vf]:i.ALWAYS,[fp]:i.LESS,[_f]:i.LEQUAL,[dp]:i.EQUAL,[yf]:i.GEQUAL,[pp]:i.GREATER,[mp]:i.NOTEQUAL};function Ct(P,w){if(w.type===Gi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===pi||w.magFilter===kc||w.magFilter===Ha||w.magFilter===Bs||w.minFilter===pi||w.minFilter===kc||w.minFilter===Ha||w.minFilter===Bs)&&lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,st[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,st[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,st[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,gn[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,gn[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ht[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===$n||w.minFilter!==Ha&&w.minFilter!==Bs||w.type===Gi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Dt(P,w){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",C),U(w));let pe=w.source,ce=d.get(pe);ce===void 0&&(ce={},d.set(pe,ce));let Me=te(w);if(Me!==P.__cacheKey){ce[Me]===void 0&&(ce[Me]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),ce[Me].usedTimes++;let Pe=ce[P.__cacheKey];Pe!==void 0&&(ce[P.__cacheKey].usedTimes--,Pe.usedTimes===0&&$(w)),P.__cacheKey=Me,P.__webglTexture=ce[Me].texture}return Y}function he(P,w,Y){return Math.floor(Math.floor(P/Y)/w)}function we(P,w,Y,pe){let Me=P.updateRanges;if(Me.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Y,pe,w.data);else{Me.sort((F,le)=>F.start-le.start);let Pe=0;for(let F=1;F<Me.length;F++){let le=Me[Pe],ne=Me[F],Ae=le.start+le.count,xe=he(ne.start,w.width,4),Se=he(le.start,w.width,4);ne.start<=Ae+1&&xe===Se&&he(ne.start+ne.count-1,w.width,4)===xe?le.count=Math.max(le.count,ne.start+ne.count-le.start):(++Pe,Me[Pe]=ne)}Me.length=Pe+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),Te=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let F=0,le=Me.length;F<le;F++){let ne=Me[F],Ae=Math.floor(ne.start/4),xe=Math.ceil(ne.count/4),Se=Ae%w.width,et=Math.floor(Ae/w.width),At=xe,ge=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,et),t.texSubImage2D(i.TEXTURE_2D,0,Se,et,At,ge,Y,pe,w.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function ve(P,w,Y){let pe=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(pe=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(pe=i.TEXTURE_3D);let ce=Dt(P,w),Me=w.source;t.bindTexture(pe,P.__webglTexture,i.TEXTURE0+Y);let Pe=n.get(Me);if(Me.version!==Pe.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ge=Gt.getPrimaries(Gt.workingColorSpace),nt=w.colorSpace===ks?null:Gt.getPrimaries(w.colorSpace),wt=w.colorSpace===ks||ge===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let oe=y(w.image,!1,s.maxTextureSize);oe=rt(w,oe);let Te=r.convert(w.format,w.colorSpace),F=r.convert(w.type),le=E(w.internalFormat,Te,F,w.normalized,w.colorSpace,w.isVideoTexture);Ct(pe,w);let ne,Ae=w.mipmaps,xe=w.isVideoTexture!==!0,Se=Pe.__version===void 0||ce===!0,et=Me.dataReady,At=b(w,oe);if(w.isDepthTexture)le=v(w.format===zs,w.type),Se&&(xe?t.texStorage2D(i.TEXTURE_2D,1,le,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,le,oe.width,oe.height,0,Te,F,null));else if(w.isDataTexture)if(Ae.length>0){xe&&Se&&t.texStorage2D(i.TEXTURE_2D,At,le,Ae[0].width,Ae[0].height);for(let ge=0,nt=Ae.length;ge<nt;ge++)ne=Ae[ge],xe?et&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,ne.width,ne.height,Te,F,ne.data):t.texImage2D(i.TEXTURE_2D,ge,le,ne.width,ne.height,0,Te,F,ne.data);w.generateMipmaps=!1}else xe?(Se&&t.texStorage2D(i.TEXTURE_2D,At,le,oe.width,oe.height),et&&we(w,oe,Te,F)):t.texImage2D(i.TEXTURE_2D,0,le,oe.width,oe.height,0,Te,F,oe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){xe&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,At,le,Ae[0].width,Ae[0].height,oe.depth);for(let ge=0,nt=Ae.length;ge<nt;ge++)if(ne=Ae[ge],w.format!==is)if(Te!==null)if(xe){if(et)if(w.layerUpdates.size>0){let wt=Cf(ne.width,ne.height,w.format,w.type);for(let Oe of w.layerUpdates){let nn=ne.data.subarray(Oe*wt/ne.data.BYTES_PER_ELEMENT,(Oe+1)*wt/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,Oe,ne.width,ne.height,1,Te,nn)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,ne.width,ne.height,oe.depth,Te,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,le,ne.width,ne.height,oe.depth,0,ne.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?et&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,ne.width,ne.height,oe.depth,Te,F,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,le,ne.width,ne.height,oe.depth,0,Te,F,ne.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{xe&&Se&&t.texStorage2D(i.TEXTURE_2D,At,le,Ae[0].width,Ae[0].height);for(let ge=0,nt=Ae.length;ge<nt;ge++)ne=Ae[ge],w.format!==is?Te!==null?xe?et&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,ne.width,ne.height,Te,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,le,ne.width,ne.height,0,ne.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?et&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,ne.width,ne.height,Te,F,ne.data):t.texImage2D(i.TEXTURE_2D,ge,le,ne.width,ne.height,0,Te,F,ne.data)}else if(w.isDataArrayTexture)if(xe){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,At,le,oe.width,oe.height,oe.depth),et)if(w.layerUpdates.size>0){let ge=Cf(oe.width,oe.height,w.format,w.type);for(let nt of w.layerUpdates){let wt=oe.data.subarray(nt*ge/oe.data.BYTES_PER_ELEMENT,(nt+1)*ge/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,oe.width,oe.height,1,Te,F,wt)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Te,F,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,le,oe.width,oe.height,oe.depth,0,Te,F,oe.data);else if(w.isData3DTexture)xe?(Se&&t.texStorage3D(i.TEXTURE_3D,At,le,oe.width,oe.height,oe.depth),et&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Te,F,oe.data)):t.texImage3D(i.TEXTURE_3D,0,le,oe.width,oe.height,oe.depth,0,Te,F,oe.data);else if(w.isFramebufferTexture){if(Se)if(xe)t.texStorage2D(i.TEXTURE_2D,At,le,oe.width,oe.height);else{let ge=oe.width,nt=oe.height;for(let wt=0;wt<At;wt++)t.texImage2D(i.TEXTURE_2D,wt,le,ge,nt,0,Te,F,null),ge>>=1,nt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let ge=i.canvas;if(ge.hasAttribute("layoutsubtree")||ge.setAttribute("layoutsubtree","true"),oe.parentNode!==ge){ge.appendChild(oe),u.add(w),ge.onpaint=nt=>{let wt=nt.changedElements;for(let Oe of u)wt.includes(Oe.image)&&(Oe.needsUpdate=!0)},ge.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,oe);else{let wt=i.RGBA,Oe=i.RGBA,nn=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,wt,Oe,nn,oe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ae.length>0){if(xe&&Se){let ge=pt(Ae[0]);t.texStorage2D(i.TEXTURE_2D,At,le,ge.width,ge.height)}for(let ge=0,nt=Ae.length;ge<nt;ge++)ne=Ae[ge],xe?et&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,Te,F,ne):t.texImage2D(i.TEXTURE_2D,ge,le,Te,F,ne);w.generateMipmaps=!1}else if(xe){if(Se){let ge=pt(oe);t.texStorage2D(i.TEXTURE_2D,At,le,ge.width,ge.height)}et&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,F,oe)}else t.texImage2D(i.TEXTURE_2D,0,le,Te,F,oe);S(w)&&w.mipmapsAutoUpdate===!0&&M(pe),Pe.__version=Me.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Ge(P,w,Y){if(w.image.length!==6)return;let pe=Dt(P,w),ce=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Y);let Me=n.get(ce);if(ce.version!==Me.__version||pe===!0){t.activeTexture(i.TEXTURE0+Y);let Pe=Gt.getPrimaries(Gt.workingColorSpace),se=w.colorSpace===ks?null:Gt.getPrimaries(w.colorSpace),oe=w.colorSpace===ks||Pe===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Te=w.isCompressedTexture||w.image[0].isCompressedTexture,F=w.image[0]&&w.image[0].isDataTexture,le=[];for(let Oe=0;Oe<6;Oe++)!Te&&!F?le[Oe]=y(w.image[Oe],!0,s.maxCubemapSize):le[Oe]=F?w.image[Oe].image:w.image[Oe],le[Oe]=rt(w,le[Oe]);let ne=le[0],Ae=r.convert(w.format,w.colorSpace),xe=r.convert(w.type),Se=E(w.internalFormat,Ae,xe,w.normalized,w.colorSpace),et=w.isVideoTexture!==!0,At=Me.__version===void 0||pe===!0,ge=ce.dataReady,nt=b(w,ne);Ct(i.TEXTURE_CUBE_MAP,w);let wt;if(w.isDepthTexture){if(Se=v(w.format===zs,w.type),At)if(et)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,ne.width,ne.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Se,ne.width,ne.height,0,Ae,xe,null)}else if(Te){et&&At&&t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Se,ne.width,ne.height);for(let Oe=0;Oe<6;Oe++){wt=le[Oe].mipmaps;for(let nn=0;nn<wt.length;nn++){let qn=wt[nn];w.format!==is?Ae!==null?et?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,nn,0,0,qn.width,qn.height,Ae,qn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,nn,Se,qn.width,qn.height,0,qn.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):et?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,nn,0,0,qn.width,qn.height,Ae,xe,qn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,nn,Se,qn.width,qn.height,0,Ae,xe,qn.data)}}}else{if(wt=w.mipmaps,et&&At){wt.length>0&&nt++;let Oe=pt(le[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Se,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(F){et?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,le[Oe].width,le[Oe].height,Ae,xe,le[Oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Se,le[Oe].width,le[Oe].height,0,Ae,xe,le[Oe].data);for(let nn=0;nn<wt.length;nn++){let Js=wt[nn].image[Oe].image;et?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,nn+1,0,0,Js.width,Js.height,Ae,xe,Js.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,nn+1,Se,Js.width,Js.height,0,Ae,xe,Js.data)}}else{et?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,Ae,xe,le[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Se,Ae,xe,le[Oe]);for(let nn=0;nn<wt.length;nn++){let qn=wt[nn];et?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,nn+1,0,0,Ae,xe,qn.image[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,nn+1,Se,Ae,xe,qn.image[Oe])}}}S(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Me.__version=ce.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Ue(P,w,Y,pe,ce,Me){let Pe=r.convert(Y.format,Y.colorSpace),se=r.convert(Y.type),oe=E(Y.internalFormat,Pe,se,Y.normalized,Y.colorSpace),Te=n.get(w),F=n.get(Y);if(F.__renderTarget=w,!Te.__hasExternalTextures){let le=Math.max(1,w.width>>Me),ne=Math.max(1,w.height>>Me);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,Me,oe,le,ne,w.depth,0,Pe,se,null):t.texImage2D(ce,Me,oe,le,ne,0,Pe,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Ie(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ce,F.__webglTexture,0,on(w)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,pe,ce,F.__webglTexture,Me),t.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(P,w,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let pe=w.depthTexture,ce=pe&&pe.isDepthTexture?pe.type:null,Me=v(w.stencilBuffer,ce),Pe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ie(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,on(w),Me,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,on(w),Me,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Me,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,P)}else{let pe=w.textures;for(let ce=0;ce<pe.length;ce++){let Me=pe[ce],Pe=r.convert(Me.format,Me.colorSpace),se=r.convert(Me.type),oe=E(Me.internalFormat,Pe,se,Me.normalized,Me.colorSpace);Ie(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,on(w),oe,w.width,w.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,on(w),oe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,oe,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qe(P,w,Y){let pe=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(w.depthTexture);ce.__renderTarget=w;let Me=pe?w.depthTexture.image[0]:w.depthTexture.image;(!ce.__webglTexture||Me.width!==w.width||Me.height!==w.height)&&(Me.width=w.width,Me.height=w.height,w.depthTexture.needsUpdate=!0),pe?Fe(w.depthTexture,0):Ee(w.depthTexture,0);let Pe=ce.__webglTexture,se=on(w),oe=pe?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Te=w.depthTexture.format===zs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Ns)Ie(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,oe,Pe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Te,oe,Pe,0);else if(w.depthTexture.format===zs)Ie(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,oe,Pe,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Te,oe,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ut(P){let w=n.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let pe=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),pe){let ce=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,pe.removeEventListener("dispose",ce)};pe.addEventListener("dispose",ce),w.__depthDisposeCallback=ce}w.__boundDepthTexture=pe}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(Y)for(let pe=0;pe<6;pe++)Qe(w.__webglFramebuffer[pe],P,pe);else P.texture.mipmaps.length>0?Qe(w.__webglFramebuffer[0],P,0):Qe(w.__webglFramebuffer,P,0);else if(Y){w.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[pe]),w.__webglDepthbuffer[pe]===void 0)w.__webglDepthbuffer[pe]=i.createRenderbuffer(),vt(w.__webglDepthbuffer[pe],P,!1);else{let ce=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=w.__webglDepthbuffer[pe];i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Me)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),vt(w.__webglDepthbuffer,P,!1);else{let ce=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Me),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Me)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(P,w,Y){let pe=n.get(P);w!==void 0&&Ue(pe.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Ut(P)}function Yt(P){let w=P.texture,Y=n.get(P),pe=n.get(w);P.addEventListener("dispose",I),U(P);let ce=P.textures,Me=P.isWebGLCubeRenderTarget===!0,Pe=ce.length>1;if(Pe||(pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture()),pe.__version=w.version,o.memory.textures++),Me){Y.__webglFramebuffer=[];for(let se=0;se<6;se++)if(w.mipmaps.length>0){Y.__webglFramebuffer[se]=[];for(let oe=0;oe<w.mipmaps.length;oe++)Y.__webglFramebuffer[se][oe]=i.createFramebuffer()}else Y.__webglFramebuffer[se]=i.createFramebuffer()}else{if(w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let se=0;se<w.mipmaps.length;se++)Y.__webglFramebuffer[se]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let se=0,oe=ce.length;se<oe;se++){let Te=n.get(ce[se]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Ie(P)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let se=0;se<ce.length;se++){let oe=ce[se];Y.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[se]);let Te=r.convert(oe.format,oe.colorSpace),F=r.convert(oe.type),le=E(oe.internalFormat,Te,F,oe.normalized,oe.colorSpace,P.isXRRenderTarget===!0),ne=on(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,le,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,Y.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),vt(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Me){t.bindTexture(i.TEXTURE_CUBE_MAP,pe.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,w);for(let se=0;se<6;se++)if(w.mipmaps.length>0)for(let oe=0;oe<w.mipmaps.length;oe++)Ue(Y.__webglFramebuffer[se][oe],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,oe);else Ue(Y.__webglFramebuffer[se],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);S(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let se=0,oe=ce.length;se<oe;se++){let Te=ce[se],F=n.get(Te),le=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(le=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,F.__webglTexture),Ct(le,Te),Ue(Y.__webglFramebuffer,P,Te,i.COLOR_ATTACHMENT0+se,le,0),S(Te)&&M(le)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(se=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,pe.__webglTexture),Ct(se,w),w.mipmaps.length>0)for(let oe=0;oe<w.mipmaps.length;oe++)Ue(Y.__webglFramebuffer[oe],P,w,i.COLOR_ATTACHMENT0,se,oe);else Ue(Y.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,se,0);S(w)?M(se):w.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Ut(P)}function V(P){let w=P.textures;for(let Y=0,pe=w.length;Y<pe;Y++){let ce=w[Y];if(S(ce)&&ce.mipmapsAutoUpdate===!0){let Me=A(P),Pe=n.get(ce).__webglTexture;t.bindTexture(Me,Pe),M(Me),t.unbindTexture()}}}let Fn=[];function It(P){if(P.samples>0){if(Ie(P)===!1){let w=P.textures,Y=P.width,pe=P.height,ce=i.COLOR_BUFFER_BIT,Me=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(P),se=w.length>1;if(se)for(let Te=0;Te<w.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Te=0;Te<w.length;Te++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Te]);let F=n.get(w[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,Y,pe,0,0,Y,pe,ce,i.NEAREST),c===!0&&(Fn.length=0,Fn.push(i.COLOR_ATTACHMENT0+Te),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Fn.push(Me),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Te=0;Te<w.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Te]);let F=n.get(w[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,F,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function on(P){return Math.min(s.maxSamples,P.samples)}function Ie(P){let w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Ln(P){let w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function rt(P,w){let Y=P.colorSpace,pe=P.format,ce=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==ca&&Y!==ks&&(Gt.getTransfer(Y)===jt?(pe!==is||ce!==Mi)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ft("WebGLTextures: Unsupported texture color space:",Y)),w}function pt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=He,this.resetTextureUnits=K,this.getTextureUnits=ie,this.setTextureUnits=_e,this.setTexture2D=Ee,this.setTexture2DArray=We,this.setTexture3D=it,this.setTextureCube=Fe,this.rebindTextures=Bt,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=It,this.setupDepthRenderbuffer=Ut,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=Ie,this.dispose=X}function zv(i,e){function t(n,s=ks){let r,o=Gt.getTransfer(s);if(n===Mi)return i.UNSIGNED_BYTE;if(n===Vc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ff)return i.BYTE;if(n===df)return i.SHORT;if(n===Mo)return i.UNSIGNED_SHORT;if(n===Gc)return i.INT;if(n===ts)return i.UNSIGNED_INT;if(n===Gi)return i.FLOAT;if(n===ns)return i.HALF_FLOAT;if(n===gf)return i.ALPHA;if(n===xf)return i.RGB;if(n===is)return i.RGBA;if(n===Ns)return i.DEPTH_COMPONENT;if(n===zs)return i.DEPTH_STENCIL;if(n===Wc)return i.RED;if(n===Xc)return i.RED_INTEGER;if(n===lr)return i.RG;if(n===qc)return i.RG_INTEGER;if(n===Yc)return i.RGBA_INTEGER;if(n===Wa||n===Xa||n===qa||n===Ya)if(o===jt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ya)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zc||n===$c||n===Jc||n===Kc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$c)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Jc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===jc||n===Qc||n===eh||n===th||n===nh||n===Za||n===ih)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===jc||n===Qc)return o===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===eh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===th)return r.COMPRESSED_R11_EAC;if(n===nh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Za)return r.COMPRESSED_RG11_EAC;if(n===ih)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===sh||n===rh||n===oh||n===ah||n===lh||n===ch||n===hh||n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===xh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===oh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ah)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ch)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===hh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===uh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===fh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===dh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ph)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_h||n===yh||n===vh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===_h)return o===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===vh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mh||n===Sh||n===$a||n===bh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Mh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Sh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$a)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===bh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var kv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gv=`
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

}`,Bf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ta(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ki({vertexShader:kv,fragmentShader:Gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new li(new xs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zf=class extends us{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new Bf,x={},y=t.getContextAttributes(),S=null,M=null,A=[],E=[],v=new Ne,b=null,U=null,N=new Qn;N.viewport=new un;let C=new Qn;C.viewport=new un;let I=[N,C],B=new Fc,L=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let Ee=A[te];return Ee===void 0&&(Ee=new oo,A[te]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(te){let Ee=A[te];return Ee===void 0&&(Ee=new oo,A[te]=Ee),Ee.getGripSpace()},this.getHand=function(te){let Ee=A[te];return Ee===void 0&&(Ee=new oo,A[te]=Ee),Ee.getHandSpace()};function j(te){let Ee=E.indexOf(te.inputSource);if(Ee===-1)return;let We=A[Ee];We!==void 0&&(We.update(te.inputSource,te.frame,l||o),We.dispatchEvent({type:te.type,data:te.inputSource}))}function $(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ue);for(let te=0;te<A.length;te++){let Ee=E[te];Ee!==null&&(E[te]=null,A[te].disconnect(Ee))}L=null,X=null,m.reset();for(let te in x)delete x[te];if(e.setRenderTarget(S),d=null,f=null,u=null,s=null,M=null,He.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(v.width,v.height,!1),U!==null){let te=U.camera;te.fov=U.fov,te.zoom=U.zoom,te.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(te){l=te},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ue),y.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let We=null,it=null,Fe=null;y.depth&&(Fe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,We=y.stencil?zs:Ns,it=y.stencil?Cr:ts);let st={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(st),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new gi(f.textureWidth,f.textureHeight,{format:is,type:Mi,depthTexture:new Fs(f.textureWidth,f.textureHeight,it,void 0,void 0,void 0,void 0,void 0,void 0,We),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let We={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,We),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new gi(d.framebufferWidth,d.framebufferHeight,{format:is,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),He.setContext(s),He.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ue(te){for(let Ee=0;Ee<te.removed.length;Ee++){let We=te.removed[Ee],it=E.indexOf(We);it>=0&&(E[it]=null,A[it].disconnect(We))}for(let Ee=0;Ee<te.added.length;Ee++){let We=te.added[Ee],it=E.indexOf(We);if(it===-1){for(let st=0;st<A.length;st++)if(st>=E.length){E.push(We),it=st;break}else if(E[st]===null){E[st]=We,it=st;break}if(it===-1)break}let Fe=A[it];Fe&&Fe.connect(We)}}function ee(te,Ee){Ee===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(Ee.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let Ee=te.near,We=te.far;m.texture!==null&&(m.depthNear>0&&(Ee=m.depthNear),m.depthFar>0&&(We=m.depthFar)),B.near=C.near=N.near=Ee,B.far=C.far=N.far=We,(L!==B.near||X!==B.far)&&(s.updateRenderState({depthNear:B.near,depthFar:B.far}),L=B.near,X=B.far),B.layers.mask=te.layers.mask|6,N.layers.mask=B.layers.mask&-5,C.layers.mask=B.layers.mask&-3;let it=te.parent,Fe=B.cameras;ee(B,it);for(let st=0;st<Fe.length;st++)ee(Fe[st],it);B.projectionMatrix.copy(N.projectionMatrix),B.projectionMatrixInverse.copy(N.projectionMatrixInverse),U===null&&te.isPerspectiveCamera&&(U={camera:te,fov:te.fov,zoom:te.zoom}),K(te,B,it)};function K(te,Ee,We){We===null?te.matrix.copy(Ee.matrixWorld):(te.matrix.copy(We.matrixWorld),te.matrix.invert(),te.matrix.multiply(Ee.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(Ee.projectionMatrix),te.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=lc*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(te){c=te,f!==null&&(f.fixedFoveation=te),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=te)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(te){return x[te]};let ie=null;function _e(te,Ee){if(h=Ee.getViewerPose(l||o),g=Ee,h!==null){let We=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let it=!1;We.length!==B.cameras.length&&(B.cameras.length=0,it=!0);for(let ht=0;ht<We.length;ht++){let Ct=We[ht],Dt=null;if(d!==null)Dt=d.getViewport(Ct);else{let we=u.getViewSubImage(f,Ct);Dt=we.viewport,ht===0&&(e.setRenderTargetTextures(M,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(M))}let he=I[ht];he===void 0&&(he=new Qn,he.layers.enable(ht),he.viewport=new un,I[ht]=he),he.matrix.fromArray(Ct.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(Ct.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),ht===0&&(B.matrix.copy(he.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),it===!0&&B.cameras.push(he)}let Fe=s.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let ht=u.getDepthInformation(We[0]);ht&&ht.isValid&&ht.texture&&m.init(ht,s.renderState)}if(Fe&&Fe.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let ht=0;ht<We.length;ht++){let Ct=We[ht].camera;if(Ct){let Dt=x[Ct];Dt||(Dt=new Ta,x[Ct]=Dt);let he=u.getCameraImage(Ct);Dt.sourceTexture=he}}}}for(let We=0;We<A.length;We++){let it=E[We],Fe=A[We];it!==null&&Fe!==void 0&&Fe.update(it,Ee,l||o)}ie&&ie(te,Ee),Ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ee}),g=null}let He=new Kp;He.setAnimationLoop(_e),this.setAnimationLoop=function(te){ie=te},this.dispose=function(){}}},Vv=new Xt,am=new dt;am.set(-1,0,0,0,1,0,0,0,1);function Hv(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Af(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,y,S,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&d(m,x,M)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?c(m,x,y,S):x.isSpriteMaterial?l(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===xi&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===xi&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=e.get(x),S=y.envMap,M=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(am),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function c(m,x,y,S){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=S*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function l(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,y){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===xi&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let y=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wv(i,e,t,n){let s={},r={};function o(y,S){let M=S.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,S){let M=s[y.id];M===void 0&&(g(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",m));let A=S.program;n.updateUBOMapping(y,A);let E=e.render.frame;r[y.id]!==E&&(l(y),r[y.id]=E)}function c(y){let S=i.createBuffer(),M=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(y){let S=s[y.id],M=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,v=M.length;E<v;E++){let b=M[E];if(Array.isArray(b))for(let U=0,N=b.length;U<N;U++)h(b[U],E,U,A);else h(b,E,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,S,M,A){if(f(y,S,M,A)===!0){let E=y.__offset,v=y.value;if(Array.isArray(v)){let b=0;for(let U=0;U<v.length;U++){let N=v[U],C=_(N,!0);u(N,y.__data,b),b+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function u(y,S,M){typeof y=="number"||typeof y=="boolean"?S[M]=y:y.isMatrix3?(S[M]=y.elements[0],S[M+1]=y.elements[1],S[M+2]=y.elements[2],S[M+3]=0,S[M+4]=y.elements[3],S[M+5]=y.elements[4],S[M+6]=y.elements[5],S[M+7]=0,S[M+8]=y.elements[6],S[M+9]=y.elements[7],S[M+10]=y.elements[8],S[M+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-M),M):y.toArray(S,M)}function f(y,S,M,A){let E=y.value,v=S+"_"+M;if(Array.isArray(E)){A[v]===void 0&&(A[v]=[]);let b=A[v],U=!1;for(let N=0;N<E.length;N++)d(E[N],b,N)===!0&&(U=!0);return U}return d(E,A,v)}function d(y,S,M){if(S[M]===void 0)return typeof y=="number"||typeof y=="boolean"?S[M]=y:ArrayBuffer.isView(y)?S[M]=y.slice():S[M]=y.clone(),!0;{let A=S[M];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return S[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function g(y){let S=y.uniforms,M=0,A=16;for(let v=0,b=S.length;v<b;v++){let U=Array.isArray(S[v])?S[v]:[S[v]];for(let N=0,C=U.length;N<C;N++){let I=U[N],B=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(S[v])||Array.isArray(I.value),X=M;for(let $=0,ue=B.length;$<ue;$++){let ee=B[$],K=_(ee,L),ie=M%A,_e=ie%K.boundary,He=ie+_e;M+=_e,He!==0&&A-He<K.storage&&(M+=A-He),$===0&&(X=M),M+=K.storage}let j=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new j((M-X)/Float32Array.BYTES_PER_ELEMENT),I.__offset=X}}let E=M%A;return E>0&&(M+=A-E),y.__size=M,y.__cache={},this}function _(y,S){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let S=y.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:x}}var Xv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),vs=null;function qv(){return vs===null&&(vs=new ya(Xv,16,16,lr,ns),vs.name="DFG_LUT",vs.minFilter=pi,vs.magFilter=pi,vs.wrapS=hs,vs.wrapT=hs,vs.generateMipmaps=!1,vs.needsUpdate=!0),vs}var Rh=class{constructor(e={}){let{canvas:t=xp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Mi}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=d,m=new Set([Yc,qc,Xc]),x=new Set([Mi,ts,Mo,Cr,Vc,Hc]),y=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,E=null,v=[],b=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ys,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,C=!1,I=null,B=null,L=null,X=null;this._outputColorSpace=di;let j=0,$=0,ue=null,ee=-1,K=null,ie=new un,_e=new un,He=null,te=new Mt(0),Ee=0,We=t.width,it=t.height,Fe=1,st=null,gn=null,ht=new un(0,0,We,it),Ct=new un(0,0,We,it),Dt=!1,he=new ms,we=new fc,ve=!1,Ge=!1,Ue=new Xt,vt=new H,Qe=new un,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function Yt(){return ue===null?Fe:1}let V=n;function Fn(T,k){return t.getContext(T,k)}let It,on,Ie,Ln,rt,pt,P,w,Y,pe,ce,Me,Pe,se,oe,Te,F,le,ne,Ae,xe,Se,et;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",wt,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),V===null){let k="webgl2";if(V=Fn(k,T),V===null)throw Fn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}At()}catch(T){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",wt,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),ft("WebGLRenderer: "+T.message),T}function At(){It=new iy(V),It.init(),xe=new zv(V,It),on=new q_(V,It,e,xe),Ie=new Ov(V,It),on.reversedDepthBuffer&&f&&Ie.buffers.depth.setReversed(!0),B=V.createFramebuffer(),L=V.createFramebuffer(),X=V.createFramebuffer(),Ln=new oy(V),rt=new bv,pt=new Bv(V,It,Ie,rt,on,xe,Ln),P=new ny(N),w=new lx(V),Se=new W_(V,w),Y=new sy(V,w,Ln,Se),pe=new ly(V,Y,w,Se,Ln),le=new ay(V,on,pt),oe=new Y_(rt),ce=new Sv(N,P,It,on,Se,oe),Me=new Hv(N,rt),Pe=new Tv,se=new Pv(It),F=new H_(N,P,Ie,pe,g,c),Te=new Fv(N,pe,on),et=new Wv(V,Ln,on,Ie),ne=new X_(V,It,Ln),Ae=new ry(V,It,Ln),Ln.programs=ce.programs,N.capabilities=on,N.extensions=It,N.properties=rt,N.renderLists=Pe,N.shadowMap=Te,N.state=Ie,N.info=Ln}_!==Mi&&(U=new hy(_,t.width,t.height,a,s,r));let ge=new zf(N,V);this.xr=ge,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let T=It.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=It.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Fe},this.setPixelRatio=function(T){T!==void 0&&(Fe=T,this.setSize(We,it,!1))},this.getSize=function(T){return T.set(We,it)},this.setSize=function(T,k,Q=!0){if(ge.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}We=T,it=k,t.width=Math.floor(T*Fe),t.height=Math.floor(k*Fe),Q===!0&&(t.style.width=T+"px",t.style.height=k+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,T,k)},this.getDrawingBufferSize=function(T){return T.set(We*Fe,it*Fe).floor()},this.setDrawingBufferSize=function(T,k,Q){We=T,it=k,Fe=Q,t.width=Math.floor(T*Q),t.height=Math.floor(k*Q),this.setViewport(0,0,T,k)},this.setEffects=function(T){if(_===Mi){ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let k=0;k<T.length;k++)if(T[k].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ie)},this.getViewport=function(T){return T.copy(ht)},this.setViewport=function(T,k,Q,q){T.isVector4?ht.set(T.x,T.y,T.z,T.w):ht.set(T,k,Q,q),Ie.viewport(ie.copy(ht).multiplyScalar(Yt()).round())},this.getScissor=function(T){return T.copy(Ct)},this.setScissor=function(T,k,Q,q){T.isVector4?Ct.set(T.x,T.y,T.z,T.w):Ct.set(T,k,Q,q),Ie.scissor(_e.copy(Ct).multiplyScalar(Yt()).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(T){Ie.setScissorTest(Dt=T)},this.setOpaqueSort=function(T){st=T},this.setTransparentSort=function(T){gn=T},this.getClearColor=function(T){return T.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(T=!0,k=!0,Q=!0){let q=0;if(T){let J=!1;if(ue!==null){let Le=ue.texture.format;J=m.has(Le)}if(J){let Le=ue.texture.type,Xe=x.has(Le),Re=F.getClearColor(),ze=F.getClearAlpha(),Ke=Re.r,_t=Re.g,zt=Re.b;Xe?(y[0]=Ke,y[1]=_t,y[2]=zt,y[3]=ze,V.clearBufferuiv(V.COLOR,0,y)):(S[0]=Ke,S[1]=_t,S[2]=zt,S[3]=ze,V.clearBufferiv(V.COLOR,0,S))}else q|=V.COLOR_BUFFER_BIT}k&&(q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&V.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",wt,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),F.dispose(),Pe.dispose(),se.dispose(),pt.dispose(),rt.dispose(),P.dispose(),pe.dispose(),Y.dispose(),Se.dispose(),et.dispose(),ce.dispose(),ge.dispose(),ge.removeEventListener("sessionstart",Yd),ge.removeEventListener("sessionend",Zd),gr.stop()};function nt(T){T.preventDefault(),bf("WebGLRenderer: Context Lost."),C=!0}function wt(){bf("WebGLRenderer: Context Restored."),C=!1;let T=Ln.autoReset,k=Te.enabled,Q=Te.autoUpdate,q=Te.needsUpdate,J=Te.type;At(),Ln.autoReset=T,Te.enabled=k,Te.autoUpdate=Q,Te.needsUpdate=q,Te.type=J}function Oe(T){ft("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function nn(T){let k=T.target;k.removeEventListener("dispose",nn),qn(k)}function qn(T){Js(T),rt.remove(T)}function Js(T){let k=rt.get(T).programs;k!==void 0&&(k.forEach(function(Q){ce.releaseProgram(Q)}),T.isShaderMaterial&&ce.releaseShaderCache(T))}this.renderBufferDirect=function(T,k,Q,q,J,Le){k===null&&(k=Ut);let Xe=J.isMesh&&J.matrixWorld.determinantAffine()<0,Re=Z1(T,k,Q,q,J);Ie.setMaterial(q,Xe);let ze=Q.index,Ke=1;if(q.wireframe===!0){if(ze=Y.getWireframeAttribute(Q),ze===void 0)return;Ke=2}let _t=Q.drawRange,zt=Q.attributes.position,qe=_t.start*Ke,kt=(_t.start+_t.count)*Ke;Le!==null&&(qe=Math.max(qe,Le.start*Ke),kt=Math.min(kt,(Le.start+Le.count)*Ke)),ze!==null?(qe=Math.max(qe,0),kt=Math.min(kt,ze.count)):zt!=null&&(qe=Math.max(qe,0),kt=Math.min(kt,zt.count));let On=kt-qe;if(On<0||On===1/0)return;Se.setup(J,q,Re,Q,ze);let hn,an=ne;if(ze!==null&&(hn=w.get(ze),an=Ae,an.setIndex(hn)),J.isMesh)q.wireframe===!0?(Ie.setLineWidth(q.wireframeLinewidth*Yt()),an.setMode(V.LINES)):an.setMode(V.TRIANGLES);else if(J.isLine){let si=q.linewidth;si===void 0&&(si=1),Ie.setLineWidth(si*Yt()),J.isLineSegments?an.setMode(V.LINES):J.isLineLoop?an.setMode(V.LINE_LOOP):an.setMode(V.LINE_STRIP)}else J.isPoints?an.setMode(V.POINTS):J.isSprite&&an.setMode(V.TRIANGLES);if(J.isBatchedMesh)if(It.get("WEBGL_multi_draw"))an.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let si=J._multiDrawStarts,Ye=J._multiDrawCounts,fi=J._multiDrawCount,$t=ze?w.get(ze).bytesPerElement:1,xr=rt.get(q).currentProgram.getUniforms();for(let ri=0;ri<fi;ri++)xr.setValue(V,"_gl_DrawID",ri),an.render(si[ri]/$t,Ye[ri])}else if(J.isInstancedMesh)an.renderInstances(qe,On,J.count);else if(Q.isInstancedBufferGeometry){let si=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ye=Math.min(Q.instanceCount,si);an.renderInstances(qe,On,Ye)}else an.render(qe,On)};function qd(T,k,Q,q){I!==null&&T.isNodeMaterial&&I.setObject(q,T),ve===!0&&oe.setState(T,Q,!1),T.transparent===!0&&T.side===_s&&T.forceSinglePass===!1?(T.side=xi,T.needsUpdate=!0,Jo(T,k,q),T.side=ar,T.needsUpdate=!0,Jo(T,k,q),T.side=_s):Jo(T,k,q)}this.compile=function(T,k,Q=null){Q===null&&(Q=T),I!==null&&I.renderStart(T,k,Q),E=se.get(Q),E.init(k),b.push(E),Q.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(E.pushLight(J),J.castShadow&&E.pushShadow(J))}),T!==Q&&T.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(E.pushLight(J),J.castShadow&&E.pushShadow(J))}),E.setupLights(),I!==null&&I.updateLights(E.state.lightsArray),Ge=this.localClippingEnabled,ve=oe.init(this.clippingPlanes,Ge),ve===!0&&oe.setGlobalState(this.clippingPlanes,k),I!==null&&Te.render(E.state.shadowsArray,Q,k);let q=new Set;return T.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Le=J.material;if(Le)if(Array.isArray(Le))for(let Xe=0;Xe<Le.length;Xe++){let Re=Le[Xe];qd(Re,Q,k,J),q.add(Re)}else qd(Le,Q,k,J),q.add(Le)}),E=b.pop(),I!==null&&I.renderEnd(),q},this.compileAsync=function(T,k,Q=null){let q=this.compile(T,k,Q);return new Promise(J=>{function Le(){if(q.forEach(function(Xe){let ze=rt.get(Xe).currentProgram;(ze===void 0||ze.isReady())&&q.delete(Xe)}),q.size===0){J(T);return}setTimeout(Le,10)}It.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let uu=null;function q1(T){uu&&uu(T)}function Yd(){gr.stop()}function Zd(){gr.start()}let gr=new Kp;gr.setAnimationLoop(q1),typeof self<"u"&&gr.setContext(self),this.setAnimationLoop=function(T){uu=T,ge.setAnimationLoop(T),T===null?gr.stop():gr.start()},ge.addEventListener("sessionstart",Yd),ge.addEventListener("sessionend",Zd),this.render=function(T,k){if(k!==void 0&&k.isCamera!==!0){ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;I!==null&&I.renderStart(T,k);let Q=ge.enabled===!0&&ge.isPresenting===!0,q=U!==null&&(ue===null||Q)&&U.begin(N,ue);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ge.enabled===!0&&ge.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ge.cameraAutoUpdate===!0&&ge.updateCamera(k),k=ge.getCamera()),T.isScene===!0&&T.onBeforeRender(N,T,k,ue),E=se.get(T,b.length),E.init(k),E.state.textureUnits=pt.getTextureUnits(),b.push(E),Ue.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?we.setFromArrayCamera(k):he.setFromProjectionMatrix(Ue,zi,k.reversedDepth),Ge=this.localClippingEnabled,ve=oe.init(this.clippingPlanes,Ge),A=Pe.get(T,v.length),A.init(),v.push(A),this.info.render.frame++,ge.enabled===!0&&ge.isPresenting===!0){let Xe=N.xr.getDepthSensingMesh();Xe!==null&&fu(Xe,k,-1/0,N.sortObjects)}fu(T,k,0,N.sortObjects),A.finish(),I!==null&&I.updateLights(E.state.lightsArray),N.sortObjects===!0&&A.sort(st,gn),Bt=ge.enabled===!1||ge.isPresenting===!1||ge.hasDepthSensing()===!1,Bt&&F.addToRenderList(A,T),this.info.autoReset===!0&&this.info.reset(),ve===!0&&oe.beginShadows();let J=E.state.shadowsArray;if(Te.render(J,T,k),ve===!0&&oe.endShadows(),(q&&U.hasRenderPass())===!1){let Xe=A.opaque,Re=A.transmissive;if(E.setupLights(),k.isArrayCamera){let ze=k.cameras;if(Re.length>0)for(let Ke=0,_t=ze.length;Ke<_t;Ke++){let zt=ze[Ke];Jd(Xe,Re,T,zt)}Bt&&F.render(T);for(let Ke=0,_t=ze.length;Ke<_t;Ke++){let zt=ze[Ke];$d(A,T,zt,zt.viewport)}}else Re.length>0&&Jd(Xe,Re,T,k),Bt&&F.render(T),$d(A,T,k)}ue!==null&&$===0&&(pt.updateMultisampleRenderTarget(ue),pt.updateRenderTargetMipmap(ue)),q&&U.end(N),T.isScene===!0&&T.onAfterRender(N,T,k),Se.resetDefaultState(),ee=-1,K=null,b.pop(),b.length>0?(E=b[b.length-1],pt.setTextureUnits(E.state.textureUnits),ve===!0&&oe.setGlobalState(N.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,I!==null&&I.renderEnd()};function fu(T,k,Q,q){if(T.visible===!1)return;if(T.layers.test(k.layers)){if(T.isGroup)Q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(k);else if(T.isLight)E.pushLight(T),T.castShadow&&E.pushShadow(T);else if(T.isSprite){let Xe=k.isArrayCamera?we:he;if(!T.frustumCulled||T.intersectsFrustum(Xe)){q&&Qe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ue);let Re=pe.update(T),ze=T.material;ze.visible&&A.push(T,Re,ze,Q,Qe.z,null,k)}}else if(T.isMesh||T.isLine||T.isPoints){let Xe=k.isArrayCamera?we:he;if(!T.frustumCulled||T.intersectsFrustum(Xe)){let Re=pe.update(T),ze=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Qe.copy(T.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),Qe.copy(Re.boundingSphere.center)),Qe.applyMatrix4(T.matrixWorld).applyMatrix4(Ue)),Array.isArray(ze)){let Ke=Re.groups;for(let _t=0,zt=Ke.length;_t<zt;_t++){let qe=Ke[_t],kt=ze[qe.materialIndex];kt&&kt.visible&&A.push(T,Re,kt,Q,Qe.z,qe,k)}}else ze.visible&&A.push(T,Re,ze,Q,Qe.z,null,k)}}}let Le=T.children;for(let Xe=0,Re=Le.length;Xe<Re;Xe++)fu(Le[Xe],k,Q,q)}function $d(T,k,Q,q){let{opaque:J,transmissive:Le,transparent:Xe}=T;E.setupLightsView(Q),ve===!0&&oe.setGlobalState(N.clippingPlanes,Q),q&&Ie.viewport(ie.copy(q)),J.length>0&&bl(J,k,Q),Le.length>0&&bl(Le,k,Q),Xe.length>0&&bl(Xe,k,Q),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function Jd(T,k,Q,q){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[q.id]===void 0){let qe=It.has("EXT_color_buffer_half_float")||It.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[q.id]=new gi(1,1,{generateMipmaps:!0,type:qe?ns:Mi,minFilter:Bs,samples:Math.max(4,on.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Gt.workingColorSpace})}let Le=E.state.transmissionRenderTarget[q.id],Xe=q.viewport||ie;Le.setSize(Xe.z*N.transmissionResolutionScale,Xe.w*N.transmissionResolutionScale);let Re=N.getRenderTarget(),ze=N.getActiveCubeFace(),Ke=N.getActiveMipmapLevel();N.setRenderTarget(Le),N.getClearColor(te),Ee=N.getClearAlpha(),Ee<1&&N.setClearColor(16777215,.5),N.clear(),Bt&&F.render(Q);let _t=N.toneMapping;N.toneMapping=ys;let zt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),E.setupLightsView(q),ve===!0&&oe.setGlobalState(N.clippingPlanes,q),bl(T,Q,q),pt.updateMultisampleRenderTarget(Le),pt.updateRenderTargetMipmap(Le),It.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let kt=0,On=k.length;kt<On;kt++){let hn=k[kt],{object:an,geometry:si,material:Ye,group:fi}=hn;if(Ye.side===_s&&an.layers.test(q.layers)){let $t=Ye.side;Ye.side=xi,Ye.needsUpdate=!0,Kd(an,Q,q,si,Ye,fi),Ye.side=$t,Ye.needsUpdate=!0,qe=!0}}qe===!0&&(pt.updateMultisampleRenderTarget(Le),pt.updateRenderTargetMipmap(Le))}N.setRenderTarget(Re,ze,Ke),N.setClearColor(te,Ee),zt!==void 0&&(q.viewport=zt),N.toneMapping=_t}function bl(T,k,Q){let q=k.isScene===!0?k.overrideMaterial:null;for(let J=0,Le=T.length;J<Le;J++){let Xe=T[J],{object:Re,geometry:ze,group:Ke}=Xe,_t=Xe.material;_t.allowOverride===!0&&q!==null&&(_t=q),Re.layers.test(Q.layers)&&Kd(Re,k,Q,ze,_t,Ke)}}function Kd(T,k,Q,q,J,Le){I!==null&&J.isNodeMaterial&&I.setObject(T,J),T.onBeforeRender(N,k,Q,q,J,Le),T.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),J.onBeforeRender(N,k,Q,q,T,Le),J.transparent===!0&&J.side===_s&&J.forceSinglePass===!1?(J.side=xi,J.needsUpdate=!0,N.renderBufferDirect(Q,k,q,J,T,Le),J.side=ar,J.needsUpdate=!0,N.renderBufferDirect(Q,k,q,J,T,Le),J.side=_s):N.renderBufferDirect(Q,k,q,J,T,Le),T.onAfterRender(N,k,Q,q,J,Le)}function jd(T){let k=0;for(let Q of T)Q.texture!==null&&k++;return k}function Jo(T,k,Q){k.isScene!==!0&&(k=Ut);let q=rt.get(T),J=E.state.lights,Le=E.state.shadowsArray,Xe=J.state.version,Re=ce.getParameters(T,J.state,Le,k,Q,E.state.lightProbeGridArray),ze=ce.getProgramCacheKey(Re),Ke=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?k.environment:null,q.fog=k.fog;let _t=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=P.get(T.envMap||q.environment,_t),q.envMapRotation=q.environment!==null&&T.envMap===null?k.environmentRotation:T.envMapRotation,Ke===void 0&&(T.addEventListener("dispose",nn),Ke=new Map,q.programs=Ke,q.programVariants=new Map);let zt=Ke.get(ze);if(zt!==void 0){if(q.currentProgram===zt&&q.lightsStateVersion===Xe)return e0(T,Re),zt}else Re.uniforms=ce.getUniforms(T),I!==null&&T.isNodeMaterial&&I.build(T,Q,Re),T.onBeforeCompile(Re,N),zt=ce.acquireProgram(Re,ze),Ke.set(ze,zt),q.uniforms=Re.uniforms;let qe=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(qe.clippingPlanes=oe.uniform),e0(T,Re),q.needsLights=J1(T),q.lightsStateVersion=Xe,q.needsLights&&(qe.ambientLightColor.value=J.state.ambient,qe.lightProbe.value=J.state.probe,qe.sunLights.value=J.state.sun,qe.sunLightShadows.value=J.state.sunShadow,qe.directionalLights.value=J.state.directional,qe.directionalLightShadows.value=J.state.directionalShadow,qe.spotLights.value=J.state.spot,qe.spotLightShadows.value=J.state.spotShadow,qe.rectAreaLights.value=J.state.rectArea,qe.ltc_1.value=J.state.rectAreaLTC1,qe.ltc_2.value=J.state.rectAreaLTC2,qe.pointLights.value=J.state.point,qe.pointLightShadows.value=J.state.pointShadow,qe.hemisphereLights.value=J.state.hemi,qe.sunShadowMatrix.value=J.state.sunShadowMatrix,qe.sunShadowCascade.value=J.state.sunShadowCascade,qe.directionalShadowMatrix.value=J.state.directionalShadowMatrix,qe.spotLightMatrix.value=J.state.spotLightMatrix,qe.spotLightMap.value=J.state.spotLightMap,qe.pointShadowMatrix.value=J.state.pointShadowMatrix),q.numLightProbeGrids=jd(E.state.lightProbeGridArray),q.currentProgram=zt,q.uniformsList=null,zt}function Y1(T,k,Q,q,J){let Le=rt.get(T),Xe=Le.currentProgram.id+","+q+","+J,Re=Le.programVariants.get(Xe);return Re===void 0?(Re=Jo(T,k,Q),Le.programVariants.set(Xe,Re)):(Le.currentProgram=Re,Le.uniformsList=null,Le.outputColorSpace=q,Le.toneMapping=J),Re}function Qd(T){if(T.uniformsList===null){let k=T.currentProgram.getUniforms();T.uniformsList=bo.seqWithValue(k.seq,T.uniforms)}return T.uniformsList}function e0(T,k){let Q=rt.get(T);Q.outputColorSpace=k.outputColorSpace,Q.batching=k.batching,Q.batchingColor=k.batchingColor,Q.instancing=k.instancing,Q.instancingColor=k.instancingColor,Q.instancingMorph=k.instancingMorph,Q.skinning=k.skinning,Q.morphTargets=k.morphTargets,Q.morphNormals=k.morphNormals,Q.morphColors=k.morphColors,Q.morphTargetsCount=k.morphTargetsCount,Q.numClippingPlanes=k.numClippingPlanes,Q.numIntersection=k.numClipIntersection,Q.vertexAlphas=k.vertexAlphas,Q.vertexTangents=k.vertexTangents,Q.toneMapping=k.toneMapping}function Z1(T,k,Q,q,J){k.isScene!==!0&&(k=Ut),pt.resetTextureUnits();let Le=k.fog,Xe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?k.environment:null,Re=ue===null?N.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Gt.workingColorSpace,ze=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ke=P.get(q.envMap||Xe,ze),_t=q.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,zt=!!Q.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),qe=!!Q.morphAttributes.position,kt=!!Q.morphAttributes.normal,On=!!Q.morphAttributes.color,hn=ys;q.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(hn=N.toneMapping);let an=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,si=an!==void 0?an.length:0,Ye=rt.get(q),fi=E.state.lights;if(ve===!0&&(Ge===!0||T!==K)){let Rn=T===K&&q.id===ee;oe.setState(q,T,Rn)}let $t=!1,xr=!1;q.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==fi.state.version||J.isBatchedMesh&&Ye.batching===!1||!J.isBatchedMesh&&Ye.batching===!0||J.isBatchedMesh&&Ye.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ye.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ye.instancing===!1||!J.isInstancedMesh&&Ye.instancing===!0||J.isSkinnedMesh&&Ye.skinning===!1||!J.isSkinnedMesh&&Ye.skinning===!0||J.isInstancedMesh&&Ye.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ye.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ye.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ye.instancingMorph===!1&&J.morphTexture!==null||Ye.envMap!==Ke||q.fog===!0&&Ye.fog!==Le||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==oe.numPlanes||Ye.numIntersection!==oe.numIntersection)||Ye.vertexAlphas!==_t||Ye.vertexTangents!==zt||Ye.morphTargets!==qe||Ye.morphNormals!==kt||Ye.morphColors!==On||Ye.morphTargetsCount!==si||Ye.numLightProbeGrids!==jd(E.state.lightProbeGridArray)?$t=!0:(Ye.outputColorSpace!==Re||Ye.toneMapping!==hn)&&(xr=!0):($t=!0,Ye.__version=q.version);let ri=Ye.currentProgram;($t===!0||xr===!0)&&(ri=xr===!0?Y1(q,k,J,Re,hn):Jo(q,k,J),I&&q.isNodeMaterial&&I.onUpdateProgram(q,ri,Ye));let wl=!1,Ks=!1,_r=!1,Wt=ri.getUniforms(),jn=Ye.uniforms;if(Ie.useProgram(ri.program)&&(wl=!0,Ks=!0,_r=!0),q.id!==ee&&(ee=q.id,Ks=!0),wl||K!==T){Ie.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Wt.setValue(V,"projectionMatrix",T.projectionMatrix),Wt.setValue(V,"viewMatrix",T.matrixWorldInverse);let Yn=Wt.map.cameraPosition;Yn!==void 0&&Yn.setValue(V,vt.setFromMatrixPosition(T.matrixWorld)),on.logarithmicDepthBuffer&&Wt.setValue(V,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Wt.setValue(V,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,Ks=!0,_r=!0)}if(Ye.needsLights&&(fi.state.sunShadowMap.length>0&&Wt.setValue(V,"sunShadowMap",fi.state.sunShadowMap,pt),fi.state.directionalShadowMap.length>0&&Wt.setValue(V,"directionalShadowMap",fi.state.directionalShadowMap,pt),fi.state.spotShadowMap.length>0&&Wt.setValue(V,"spotShadowMap",fi.state.spotShadowMap,pt),fi.state.pointShadowMap.length>0&&Wt.setValue(V,"pointShadowMap",fi.state.pointShadowMap,pt)),J.isSkinnedMesh){Wt.setOptional(V,J,"bindMatrix"),Wt.setOptional(V,J,"bindMatrixInverse");let Rn=J.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Wt.setValue(V,"boneTexture",Rn.boneTexture,pt))}J.isBatchedMesh&&(Wt.setOptional(V,J,"batchingTexture"),Wt.setValue(V,"batchingTexture",J._matricesTexture,pt),Wt.setOptional(V,J,"batchingIdTexture"),Wt.setValue(V,"batchingIdTexture",J._indirectTexture,pt),Wt.setOptional(V,J,"batchingColorTexture"),J._colorsTexture!==null&&Wt.setValue(V,"batchingColorTexture",J._colorsTexture,pt));let Ji=Q.morphAttributes;if((Ji.position!==void 0||Ji.normal!==void 0||Ji.color!==void 0)&&le.update(J,Q,ri),(Ks||Ye.receiveShadow!==J.receiveShadow)&&(Ye.receiveShadow=J.receiveShadow,Wt.setValue(V,"receiveShadow",J.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&k.environment!==null&&(jn.envMapIntensity.value=k.environmentIntensity),jn.dfgLUT!==void 0&&(jn.dfgLUT.value=qv()),Ks){if(Wt.setValue(V,"toneMappingExposure",N.toneMappingExposure),Ye.needsLights&&$1(jn,_r),Le&&q.fog===!0&&Me.refreshFogUniforms(jn,Le),Me.refreshMaterialUniforms(jn,q,Fe,it,E.state.transmissionRenderTarget[T.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Rn=M,Yn=0;for(let Ts of E.state.lightProbeGridArray)Ts.texture!==null&&(Rn.textures[Yn]=Ts.texture,Rn.min[Yn]=Ts.boundingBox.min,Rn.max[Yn]=Ts.boundingBox.max,Rn.resolution[Yn]=Ts.resolution,Yn++);for(let Ts in Rn)Rn[Ts].length=Yn;jn.probesSH.value=Rn.textures,jn.probesMin.value=Rn.min,jn.probesMax.value=Rn.max,jn.probesResolution.value=Rn.resolution}bo.upload(V,Qd(Ye),jn,pt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(bo.upload(V,Qd(Ye),jn,pt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Wt.setValue(V,"center",J.center),Wt.setValue(V,"modelViewMatrix",J.modelViewMatrix),Wt.setValue(V,"normalMatrix",J.normalMatrix),Wt.setValue(V,"modelMatrix",J.matrixWorld),q.uniformsGroups!==void 0){let Rn=q.uniformsGroups;for(let Yn=0,Ts=Rn.length;Yn<Ts;Yn++){let n0=Rn[Yn];et.update(n0,ri),et.bind(n0,ri)}}return ri}function $1(T,k){T.ambientLightColor.needsUpdate=k,T.lightProbe.needsUpdate=k,T.sunLights.needsUpdate=k,T.sunLightShadows.needsUpdate=k,T.directionalLights.needsUpdate=k,T.directionalLightShadows.needsUpdate=k,T.pointLights.needsUpdate=k,T.pointLightShadows.needsUpdate=k,T.spotLights.needsUpdate=k,T.spotLightShadows.needsUpdate=k,T.rectAreaLights.needsUpdate=k,T.hemisphereLights.needsUpdate=k}function J1(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(T,k,Q){let q=rt.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),rt.get(T.texture).__webglTexture=k,rt.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:Q,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,k){let Q=rt.get(T);Q.__webglFramebuffer=k,Q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(T,k=0,Q=0){ue=T,j=k,$=Q;let q=null,J=!1,Le=!1;if(T){let Re=rt.get(T);if(Re.__useDefaultFramebuffer!==void 0){Ie.bindFramebuffer(V.FRAMEBUFFER,Re.__webglFramebuffer),ie.copy(T.viewport),_e.copy(T.scissor),He=T.scissorTest,Ie.viewport(ie),Ie.scissor(_e),Ie.setScissorTest(He),ee=-1;return}else if(Re.__webglFramebuffer===void 0)pt.setupRenderTarget(T);else if(Re.__hasExternalTextures)pt.rebindTextures(T,rt.get(T.texture).__webglTexture,rt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let _t=T.depthTexture;if(Re.__boundDepthTexture!==_t){if(_t!==null&&rt.has(_t)&&(T.width!==_t.image.width||T.height!==_t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pt.setupDepthRenderbuffer(T)}}let ze=T.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Le=!0);let Ke=rt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Ke[k])?q=Ke[k][Q]:q=Ke[k],J=!0):T.samples>0&&pt.useMultisampledRTT(T)===!1?q=rt.get(T).__webglMultisampledFramebuffer:Array.isArray(Ke)?q=Ke[Q]:q=Ke,ie.copy(T.viewport),_e.copy(T.scissor),He=T.scissorTest}else ie.copy(ht).multiplyScalar(Fe).floor(),_e.copy(Ct).multiplyScalar(Fe).floor(),He=Dt;if(Q!==0&&(q=B),Ie.bindFramebuffer(V.FRAMEBUFFER,q)&&Ie.drawBuffers(T,q),Ie.viewport(ie),Ie.scissor(_e),Ie.setScissorTest(He),J){let Re=rt.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+k,Re.__webglTexture,Q)}else if(Le){let Re=k;for(let ze=0;ze<T.textures.length;ze++){let Ke=rt.get(T.textures[ze]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+ze,Ke.__webglTexture,Q,Re)}}else if(T!==null&&Q!==0){let Re=rt.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Re.__webglTexture,Q)}ee=-1};function t0(T){let k=rt.get(T);return(k.__readFormat!==T.format||k.__readType!==T.type)&&(k.__readFormat=T.format,k.__readType=T.type,k.__formatReadable=on.textureFormatReadable(T.format),k.__typeReadable=on.textureTypeReadable(T.type)),k}this.readRenderTargetPixels=function(T,k,Q,q,J,Le,Xe,Re=0){if(!(T&&T.isWebGLRenderTarget)){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Xe!==void 0&&(ze=ze[Xe],Array.isArray(ze)&&(ze=ze[0])),ze){Ie.bindFramebuffer(V.FRAMEBUFFER,ze);try{let Ke=T.textures[Re],_t=Ke.format,zt=Ke.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Re);let qe=t0(Ke);if(qe.__formatReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=T.width-q&&Q>=0&&Q<=T.height-J&&V.readPixels(k,Q,q,J,xe.convert(_t),xe.convert(zt),Le)}finally{let Ke=ue!==null?rt.get(ue).__webglFramebuffer:null;Ie.bindFramebuffer(V.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(T,k,Q,q,J,Le,Xe,Re=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Xe!==void 0&&(ze=ze[Xe],Array.isArray(ze)&&(ze=ze[0])),ze)if(k>=0&&k<=T.width-q&&Q>=0&&Q<=T.height-J){Ie.bindFramebuffer(V.FRAMEBUFFER,ze);let Ke=T.textures[Re],_t=Ke.format,zt=Ke.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Re);let qe=t0(Ke);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let kt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,kt),V.bufferData(V.PIXEL_PACK_BUFFER,Le.byteLength,V.STREAM_READ),V.readPixels(k,Q,q,J,xe.convert(_t),xe.convert(zt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let On=ue!==null?rt.get(ue).__webglFramebuffer:null;Ie.bindFramebuffer(V.FRAMEBUFFER,On);let hn=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await yp(V,hn,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,kt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Le),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(kt),V.deleteSync(hn),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,k=null,Q=0){let q=Math.pow(2,-Q),J=Math.floor(T.image.width*q),Le=Math.floor(T.image.height*q),Xe=k!==null?k.x:0,Re=k!==null?k.y:0;pt.setTexture2D(T,0),V.copyTexSubImage2D(V.TEXTURE_2D,Q,0,0,Xe,Re,J,Le),Ie.unbindTexture()},this.copyTextureToTexture=function(T,k,Q=null,q=null,J=0,Le=0){let Xe,Re,ze,Ke,_t,zt,qe,kt,On,hn=T.isCompressedTexture?T.mipmaps[Le]:T.image;if(Q!==null)Xe=Q.max.x-Q.min.x,Re=Q.max.y-Q.min.y,ze=Q.isBox3?Q.max.z-Q.min.z:1,Ke=Q.min.x,_t=Q.min.y,zt=Q.isBox3?Q.min.z:0;else{let Wt=Math.pow(2,-J);Xe=Math.floor(hn.width*Wt),Re=Math.floor(hn.height*Wt),T.isDataArrayTexture?ze=hn.depth:T.isData3DTexture?ze=Math.floor(hn.depth*Wt):ze=1,Ke=0,_t=0,zt=0}q!==null?(qe=q.x,kt=q.y,On=q.z):(qe=0,kt=0,On=0);let an=xe.convert(k.format),si=xe.convert(k.type),Ye;k.isData3DTexture?(pt.setTexture3D(k,0),Ye=V.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(pt.setTexture2DArray(k,0),Ye=V.TEXTURE_2D_ARRAY):(pt.setTexture2D(k,0),Ye=V.TEXTURE_2D),Ie.activeTexture(V.TEXTURE0),Ie.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,k.flipY),Ie.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Ie.pixelStorei(V.UNPACK_ALIGNMENT,k.unpackAlignment);let fi=Ie.getParameter(V.UNPACK_ROW_LENGTH),$t=Ie.getParameter(V.UNPACK_IMAGE_HEIGHT),xr=Ie.getParameter(V.UNPACK_SKIP_PIXELS),ri=Ie.getParameter(V.UNPACK_SKIP_ROWS),wl=Ie.getParameter(V.UNPACK_SKIP_IMAGES);Ie.pixelStorei(V.UNPACK_ROW_LENGTH,hn.width),Ie.pixelStorei(V.UNPACK_IMAGE_HEIGHT,hn.height),Ie.pixelStorei(V.UNPACK_SKIP_PIXELS,Ke),Ie.pixelStorei(V.UNPACK_SKIP_ROWS,_t),Ie.pixelStorei(V.UNPACK_SKIP_IMAGES,zt);let Ks=T.isDataArrayTexture||T.isData3DTexture,_r=k.isDataArrayTexture||k.isData3DTexture;if(T.isDepthTexture){let Wt=rt.get(T),jn=rt.get(k),Ji=rt.get(Wt.__renderTarget),Rn=rt.get(jn.__renderTarget);Ie.bindFramebuffer(V.READ_FRAMEBUFFER,Ji.__webglFramebuffer),Ie.bindFramebuffer(V.DRAW_FRAMEBUFFER,Rn.__webglFramebuffer);for(let Yn=0;Yn<ze;Yn++)Ks&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,rt.get(T).__webglTexture,J,zt+Yn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,rt.get(k).__webglTexture,Le,On+Yn)),V.blitFramebuffer(Ke,_t,Ke+Xe,_t+Re,qe,kt,qe+Xe,kt+Re,V.DEPTH_BUFFER_BIT,V.NEAREST);Ie.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(J!==0||T.isRenderTargetTexture||rt.has(T)){let Wt=rt.get(T),jn=rt.get(k);Ie.bindFramebuffer(V.READ_FRAMEBUFFER,L),Ie.bindFramebuffer(V.DRAW_FRAMEBUFFER,X);for(let Ji=0;Ji<ze;Ji++)Ks?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Wt.__webglTexture,J,zt+Ji):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Wt.__webglTexture,J),_r?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,jn.__webglTexture,Le,On+Ji):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,jn.__webglTexture,Le),J!==0?V.blitFramebuffer(Ke,_t,Ke+Xe,_t+Re,qe,kt,qe+Xe,kt+Re,V.COLOR_BUFFER_BIT,V.NEAREST):_r?V.copyTexSubImage3D(Ye,Le,qe,kt,On+Ji,Ke,_t,Xe,Re):V.copyTexSubImage2D(Ye,Le,qe,kt,Ke,_t,Xe,Re);Ie.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else _r?T.isDataTexture||T.isData3DTexture?V.texSubImage3D(Ye,Le,qe,kt,On,Xe,Re,ze,an,si,hn.data):k.isCompressedArrayTexture?V.compressedTexSubImage3D(Ye,Le,qe,kt,On,Xe,Re,ze,an,hn.data):V.texSubImage3D(Ye,Le,qe,kt,On,Xe,Re,ze,an,si,hn):T.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Le,qe,kt,Xe,Re,an,si,hn.data):T.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Le,qe,kt,hn.width,hn.height,an,hn.data):V.texSubImage2D(V.TEXTURE_2D,Le,qe,kt,Xe,Re,an,si,hn);Ie.pixelStorei(V.UNPACK_ROW_LENGTH,fi),Ie.pixelStorei(V.UNPACK_IMAGE_HEIGHT,$t),Ie.pixelStorei(V.UNPACK_SKIP_PIXELS,xr),Ie.pixelStorei(V.UNPACK_SKIP_ROWS,ri),Ie.pixelStorei(V.UNPACK_SKIP_IMAGES,wl),Le===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&V.generateMipmap(Ye),Ie.unbindTexture()},this.initRenderTarget=function(T){rt.get(T).__webglFramebuffer===void 0&&pt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?pt.setTextureCube(T,0):T.isData3DTexture?pt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?pt.setTexture2DArray(T,0):pt.setTexture2D(T,0),Ie.unbindTexture()},this.resetState=function(){j=0,$=0,ue=null,Ie.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Gt._getUnpackColorSpace()}};var el=new H;function Vi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;el.copy(e),el[n]=0,el.normalize();let l=.5*o/(o+a),h=1-el.angleTo(i)/c;return Math.sign(el[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Ph=class i extends gs{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new H,l=new H,h=new H(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,_=new H,m=.5/o;for(let x=0,y=0;x<u.length;x+=3,y+=2)switch(c.fromArray(u,x),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[x+0]=h.x*Math.sign(c.x)+l.x*r,u[x+1]=h.y*Math.sign(c.y)+l.y*r,u[x+2]=h.z*Math.sign(c.z)+l.z*r,f[x+0]=l.x,f[x+1]=l.y,f[x+2]=l.z,Math.floor(x/g)){case 0:_.set(1,0,0),d[y+0]=Vi(_,l,"z","y",r,n),d[y+1]=1-Vi(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),d[y+0]=1-Vi(_,l,"z","y",r,n),d[y+1]=1-Vi(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),d[y+0]=1-Vi(_,l,"x","z",r,e),d[y+1]=Vi(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[y+0]=1-Vi(_,l,"x","z",r,e),d[y+1]=1-Vi(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[y+0]=1-Vi(_,l,"x","y",r,e),d[y+1]=1-Vi(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),d[y+0]=Vi(_,l,"x","y",r,e),d[y+1]=1-Vi(_,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var tl=[{id:"lane",name:"\u4E95\u5DF7 \xB7 16 \u53F7\u5355\u95F4",x:-143.4,y:22.7,ny:-1,type:"bed",model:"Bedsit",w:3.78,d:5,text:"18.9 \u33A1 \u6837\u95F4\u3002\u5E8A\u3001\u4E66\u684C\u4E0E\u7089\u53F0\u5171\u7528\u4E00\u6247\u7A97\uFF0C\u6574\u6237\u9762\u79EF\u53E6\u89C1\u751F\u6D3B\u624B\u8D26\u3002"},{id:"shop",name:"\u65E9\u5B89\u4FBF\u5229\u5E97",x:-156.4,y:19.33,ny:1,type:"shop",w:7,d:8,goods:"\u8C46\u4E73\u9762\u5305",cost:5,open:5,end:23,text:"\u65E9\u73ED\u521A\u5230\u7684\u65B0\u9C9C\u9762\u5305\u3002\u4E0A\u591C\u73ED\u7684\u4EBA\uFF0C\u4E5F\u80FD\u8D76\u4E0A\u7B2C\u4E00\u7089\u3002"},{id:"north",name:"\u5317\u5DF7 \xB7 \u591C\u73ED\u5BBF\u820D",x:-132,y:60.34,ny:-1,w:4.1,d:4.65,type:"flat",text:"\u95FB\u9752\u7684\u591C\u73ED\u7ED3\u675F\u540E\u8981\u62C9\u4E0A\u906E\u5149\u5E18\u3002\u4E66\u67B6\u4E0E\u9910\u684C\u90FD\u5728\u5E8A\u8FB9\u3002",bunk:!0},{id:"east",name:"\u4E1C\u5CB8 \xB7 \u51FA\u79DF\u5C4B",x:106,y:-126.64,ny:-1,w:5,d:7,type:"flat",text:"\u9646\u5C9A\u6BCF\u5929\u8FC7\u6CB3\u51FA\u644A\u3002\u6309 P \u8BD5\u8BD5\u5E02\u573A\u8FB9\u7684\u66F4\u65B0\u4F4F\u5B85\u3002",bunk:!0},{id:"studio",name:"\u4E07\u8BED\u8857 \xB7 \u66F4\u65B0\u4F4F\u5B85",x:164,y:45.67,ny:-1,w:6.25,d:8,type:"flat",text:"\u4ECE\u4E1C\u5CB8\u642C\u56DE\u644A\u4F4D\u65C1\uFF0C\u901A\u52E4\u7F29\u77ED\uFF0C\u4F46\u6BCF\u6708\u591A\u652F\u51FA 130 C\u3002",policyC:!0},{id:"villa",name:"\u767D\u6C99\u5CB8 \xB7 \u4E34\u6C34\u4F1A\u5BA2\u5385",x:-12.5,y:-132,ny:-1,w:7,d:6,type:"salon",text:"\u5468\u5C91\u5BB6\u7684\u4F1A\u5BA2\u5385\u3002\u4EC5\u8FD9\u95F4\u8D77\u5C45\u7A7A\u95F4\u5C31\u8D85\u8FC7\u4E95\u5DF7\u4E24\u95F4\u6837\u95F4\u7684\u9762\u79EF\u3002",model:"Salon"},{id:"strand",name:"\u5357\u5CB8 \xB7 \u5496\u5561\u5E08\u4E4B\u5BB6",x:-13,y:-148.75,ny:1,w:6,d:8,type:"flat",text:"\u7530\u79BE\u4E0A\u65E9\u73ED\u3002\u9910\u53F0\u4E0A\u603B\u6709\u4E00\u676F\u8BD5\u51B2\uFF0C\u684C\u8FB9\u8BB0\u7740\u7B2C\u4E00\u73ED\u6E21\u8239\u3002",accent:9979452},{id:"court",name:"\u5317\u82D1 \xB7 \u5BB6\u5EAD\u516C\u5BD3",x:-55,y:93.64,ny:-1,w:8,d:8.5,type:"flat",text:"\u5B89\u5B81\u628A\u9910\u684C\u7559\u4F5C\u5907\u8BFE\u684C\u3002\u5367\u5BA4\u4E0E\u516C\u5171\u8D77\u5C45\u5206\u5F00\uFF0C\u653E\u5B66\u540E\u53EF\u4EE5\u4E00\u8FB9\u505A\u996D\u4E00\u8FB9\u8F85\u5BFC\u529F\u8BFE\u3002",double:!0},{id:"commons",name:"\u677E\u5EAD \xB7 \u5408\u4F5C\u4F4F\u5B85",x:54,y:144.61,ny:-1,w:8,d:8,type:"flat",text:"\u9648\u8DEF\u628A\u9760\u7A97\u4E00\u89D2\u7559\u7ED9\u90BB\u91CC\u6362\u4E66\u3002\u697C\u5916\u7684\u5171\u4EAB\u5EAD\u9662\u5EF6\u7EED\u4E86\u5BA2\u5385\u3002",books:!0},{id:"west",name:"\u8239\u5DE5\u91CC \xB7 \u5408\u79DF\u623F",x:-120,y:-125.5,ny:-1,w:4.5,d:6,type:"flat",text:"\u6C99\u66FC\u628A\u4E0D\u540C\u73ED\u6B21\u7684\u5DE5\u670D\u5206\u5C42\u6536\u597D\u3002\u4E24\u5F20\u5E8A\u5171\u7528\u4E00\u4E2A\u6D17\u624B\u6C60\u3002",bunk:!0,accent:12149822},{id:"SG",name:"\u7EC4\u5C4B \xB7 \u67B6\u7A7A\u5C42\u95E8\u5385",x:-22,y:44.86,ny:-1,w:7.6,d:8,type:"flat",text:"\u97E9\u6885\u7684\u5BA2\u5385\u4E0E\u996D\u684C\u76F8\u8FDE\u3002\u697C\u4E0B\u67B6\u7A7A\u5C42\u7559\u7ED9\u90BB\u5C45\u906E\u9634\u3001\u804A\u5929\u3002",double:!0,accent:3374194},{id:"CN",name:"\u4E0A\u6D77 \xB7 \u5C0F\u533A\u95E8\u5385",x:-17.5,y:7.24,ny:-1,w:8,d:6.8,type:"flat",text:"\u95E8\u7981\u540E\u662F\u4E0A\u697C\u7684\u5165\u53E3\u3002\u9633\u53F0\u8FB9\u7684\u7EFF\u690D\u548C\u667E\u8863\u67B6\u6324\u5728\u4E00\u8D77\u3002",double:!0,accent:8602695},{id:"US",name:"\u5E15\u8428\u8FEA\u7EB3 \xB7 \u95E8\u5ECA",x:7.62,y:-12.62,ny:0,w:9,d:7,type:"flat",text:"\u4ECE\u8349\u576A\u7ECF\u8FC7\u524D\u5ECA\u62B5\u8FBE\u5BA2\u5385\u3002\u82B1\u56ED\u7559\u7ED9\u4E00\u6237\u4EBA\u5BB6\uFF0C\u5BA4\u5185\u53EF\u4EE5\u56F4\u7740\u6C99\u53D1\u8D70\u3002",nx:-1,books:!0,accent:4874621},{id:"JP",name:"\u4E1C\u4EAC \xB7 \u7384\u5173",x:-8.02,y:-16.51,ny:0,w:4,d:7,type:"flat",text:"\u7384\u5173\u5185\u53EA\u6709\u4E00\u6761\u7EB5\u5411\u901A\u9053\u3002\u4F4E\u5E8A\u4E0E\u77EE\u684C\u628A\u6709\u9650\u7684\u7A97\u524D\u7A7A\u95F4\u7559\u51FA\u6765\u3002",nx:1,tatami:!0},{id:"cafe",name:"\u6F6E\u6C50\u9762\u5305\u623F",x:125,y:26.52,ny:1,w:6.4,d:6.6,type:"cafe",text:"\u6BCF\u5929\u65E9\u4E0A\u4E03\u70B9\u5F00\u7089\u3002\u65E7\u6E2F\u6709\u4E86\u5199\u5B57\u697C\uFF0C\u5496\u5561\u7684\u9500\u91CF\u4E5F\u8DDF\u7740\u6DA8\u3002",model:"Bakery",goods:"\u624B\u51B2\u5496\u5561",cost:12,open:7,end:19,exitX:.58,useY:-.2},{id:"supper",name:"\u4E07\u8BED\u665A\u5E02",x:137,y:26.06,ny:1,w:8.3,d:8,type:"shop",text:"\u4ECE\u5357\u5CB8\u8D76\u6765\u7684\u644A\u4E3B\u5E26\u6765\u4E86\u9999\u6599\u548C\u9C9C\u6A59\u3002\u5165\u591C\u540E\u644A\u706F\u4F1A\u4E00\u76F4\u4EAE\u5230\u5341\u4E00\u70B9\u3002",goods:"\u9999\u6A59\u996D\u76D2",cost:9,open:17,end:23,hostAt:[-.89,2.23]},{id:"clinic",name:"\u6CB3\u6E7E\u793E\u533A\u8BCA\u6240",x:119,y:-148.64,ny:1,w:8.4,d:8,type:"service",text:"\u4ECE\u5DE5\u4F5C\u5730\u56DE\u5230\u6CB3\u6E7E\u590D\u8BCA\uFF0C\u8FC7\u6CB3\u7684\u65B9\u5F0F\u4E5F\u51B3\u5B9A\u4E86\u770B\u75C5\u7684\u8017\u65F6\u3002",hostAt:[.24,2.1],action:"\u9886\u53D6\u968F\u8EAB\u6025\u6551\u5305"},{id:"library",name:"\u677E\u5EAD\u56FE\u4E66\u9986",x:61,y:117.74,ny:-1,w:9,d:9,type:"service",text:"\u9760\u7A97\u7684\u5EA7\u4F4D\u5F88\u5B89\u9759\u3002\u4E00\u672C\u300A\u4E24\u5CB8\u4E4B\u95F4\u300B\u8BB0\u5F55\u4E86\u6E21\u53E3\u548C\u7801\u5934\u7684\u8FC7\u53BB\u3002",hostAt:[-.57,2.1],action:"\u501F\u9605\u300A\u4E24\u5CB8\u4E4B\u95F4\u300B"},{id:"cargo",name:"\u897F\u57E0 \xB7 \u5206\u62E3\u4ED3",x:-149.65,y:-31.29,ny:-1,w:11,d:9,type:"service",text:"\u628A\u5305\u88F9\u9001\u5230\u4E95\u5DF7\u4FBF\u5229\u5E97\u3002\u65E9\u73ED\u5F00\u59CB\u524D\uFF0C\u8FD9\u91CC\u6700\u5FD9\u3002",hostAt:[.55,2.12],action:"\u63A5\u5355 \xB7 \u9001\u5F80\u65E9\u5B89\u4FBF\u5229\u5E97"},{id:"office",name:"\u6F6E\u95E8 \xB7 \u8054\u5408\u529E\u516C",x:110,y:-32.42,ny:-1,w:10,d:8,type:"service",text:"\u529E\u516C\u5BA4\u77ED\u73ED\uFF0C\u6BCF\u6B21 30 \u5206\u949F\u3002\u65F6\u95F4\u4F1A\u63A8\u8FDB\uFF0C\u9519\u8FC7\u672B\u73ED\u8F66\u5C31\u53EA\u80FD\u8D70\u8DEF\u56DE\u5BB6\u4E86\u3002",hostAt:[.34,2.18],action:"\u6574\u7406\u8D26\u5355 \xB7 30 \u5206\u949F / 14 C"},{id:"print",name:"\u65E7\u7EBA\u7EC7\u573A \xB7 \u7248\u753B\u5BA4",x:-139,y:93.66,ny:-1,w:8,d:8,type:"service",text:"\u65E7\u8F66\u95F4\u4FDD\u7559\u4E86\u5DE5\u4F5C\u53F0\u3002\u4ECA\u5929\u53EF\u4EE5\u5370\u4E00\u5F20\u63CF\u7ED8\u6EE8\u6C34\u5CB8\u7EBF\u7684\u9650\u91CF\u660E\u4FE1\u7247\u3002",hostAt:[.48,2.13],action:"\u5370\u5236\u660E\u4FE1\u7247"}];var mt=i=>document.getElementById(i),ye=Math.PI,No=2*ye,{cos:ke,sin:G,abs:ae,min:bt,max:Lt,hypot:gt,atan2:Tn}=Math,bs=H,Pn=(i,e,t)=>Lt(e,bt(i,t)),kn=(i,e,t)=>i+(e-i)*t,Ys=516;function Wn(){return Ys=Math.imul(Ys,1664525)+1013904223>>>0,Ys/4294967296}var dn=i=>i[Math.floor(Wn()*i.length)],ln=i=>(Wn()-.5)*i*2,wn=new ma,bn=new Qn(34,1,.06,1600),hi=new Rh({canvas:mt("stage"),antialias:!0,alpha:!1,powerPreference:"low-power",preserveDrawingBuffer:!1});hi.shadowMap.enabled=!0;hi.shadowMap.type=Tr;hi.shadowMap.autoUpdate=!1;wn.background=new Mt(12115674);var Pr=new Ba(16775151,15842477,1.82),yn=new go(16772037,2.1),yd=new go(12839679,.48);yn.castShadow=!0;yn.shadow.mapSize.set(2048,2048);yn.shadow.bias=-28e-5;yn.shadow.normalBias=.025;yn.shadow.radius=3.2;Object.assign(yn.shadow.camera,{left:-27,right:27,top:27,bottom:-27,near:.8,far:115});yd.position.set(-15,8,-20);wn.add(Pr,yn,yn.target,yd);var Z=16772551,St=16775135,tt=16438944,$e=13981501,pn=10765363,Lm=7749435,fe=11889728,Ce=14260309,De=7620402,tn=9486236,re=2324088,de=2637387,xt=5410715,rn=4416132,be=16758058,Ht=6589507,sn=2717528,at=15764604,qt=(i,e=1)=>new Mt(i).multiplyScalar(e);function ut(i,e=0,t=0,n=0){return i.position.set(e,t,n),i}function O(i,e,t,n,s=0){let r=new Ps;return i.add(r),r.rotation.y=s,ut(r,e,t,n)}var ot=O(wn),Xi=O(wn),Nm=O(ot);Xi.visible=!1;var Dm={value:new un},vd={value:0},Um={value:0},Qf={value:0},Fm={value:0},$v=new Os(.5,9,7),Rt=!1,kf=new Map,Gf=new Map;function _l(i,e){return kf.has(i)||kf.set(i,e()),kf.get(i)}function Eo(i="clay"){if(Gf.has(i))return Gf.get(i);let e=new Fa({color:16777215}),t={clay:"diffuseColor.rgb*=.966+.065*n;",glaze:"diffuseColor.rgb*=.89+.14*n;diffuseColor.rgb+=vec3(.16,.13,.11)*smoothstep(.86,.95,sin(q.x*12.+q.z*9.));",steel:"diffuseColor.rgb*=.89+.11*n+.18*sin(q.y*5.);diffuseColor.rgb+=.044;",road:"vec2 patch5=fract(q.xz*vec2(.22,.29));float a5=noise2(q.xz*.6);diffuseColor.rgb*=.68+.067*n+.21*a5+.06*smoothstep(.003,.018,min(patch5.x,patch5.y));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.32,.48,.54),wet*smoothstep(.46,.92,a5)*.51);",wood:"float j=sin((q.y*3.+q.z*.6+q.x*.11+n*.19)*35.);diffuseColor.rgb*=.90+.068*j+.105*n+.11*noise2(vec2(q.x*.84+q.z,q.y*9.));",plaster:"diffuseColor.rgb*=.84+.12*n+.105*noise2(q.xy*2.+q.z)+.022*sin(q.y*32.+n)+.07*smoothstep(0.,2.,q.y);",brick:"vec2 b=q.xy+vec2(q.z,0.);b*=vec2(2.35,4.9);b.x+=.5*mod(floor(b.y),2.);float f=min(fract(b.x)*2.,fract(b.y));diffuseColor.rgb=mix(diffuseColor.rgb*(.92+.18*hash(floor(b))+.05*n),vec3(.88,.65,.46),.29*(1.-smoothstep(.03,.115,f)));",felt:"diffuseColor.rgb*=.92+.078*n+.054*sin((q.x+q.z)*27.+sin(q.y*3.));",grass:"float gf=noise2(q.xz*.82);diffuseColor.rgb=mix(diffuseColor.rgb, vec3(.53,.34,.14),smoothstep(.71,.97,gf)*.73);diffuseColor.rgb*=.69+.36*gf+.16*noise2(q.xz*9.);",paving:"diffuseColor.rgb*=.89+.08*n+.13*noise2(q.xz*1.7);vec2 tile=fract(q.xz*vec2(.88,1.4));diffuseColor.rgb*=.92+.08*smoothstep(.005,.035,min(tile.x,tile.y));float puddle=smoothstep(.48,.8,noise2(q.xz*.91));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.37,.52,.58),(.19+.48*puddle)*wet);diffuseColor.rgb+=wet*puddle*.12*smoothstep(.4,.7,noise2(q.xz*vec2(.4,9.)));",glass:"float l=fract(q.y*.31);float g5=noise2(q.xz*.25+vec2(0.,q.y*.25));diffuseColor.rgb*=.49+.67*l+.38*g5;diffuseColor.rgb+=vec3(.075,.129,.159)*smoothstep(.32,.76,l)*(.6+g5);diffuseColor.rgb+=vec3(.115,.138,.14)*smoothstep(.79,.825,fract((q.x+q.z)*.72+q.y*.42));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.45,.68,.19),light5*.4);",canopy:"diffuseColor.rgb*=.49+.069*clamp(q.y,0.,6.)+.1*n+.29*noise2(q.xz*4.);if(season>0. && !(q.x<0.&&q.x> -76.&&q.z< -32.&&q.z> -76.)){float shift=noise2(q.xz*.21);diffuseColor.rgb=mix(diffuseColor.rgb,season<1.5?vec3(.91,.53,.53):season<2.5?vec3(.82,.27,.045):vec3(.33,.43,.39),smoothstep(.32,.81,shift)*.79);}",water:"vec2 u=q.xz*vec2(1.6,4.2);float a=noise2(u+tm*.62);float s=noise2(u*.84-vec2(.8,1.)*tm*.48);diffuseColor.rgb*=.82+.3*a+.22*s;diffuseColor.rgb+=vec3(.37,.45,.34)*smoothstep(1.48,1.73,a+s);"};return e.customProgramCacheKey=()=>i,e.onBeforeCompile=n=>{Object.assign(n.uniforms,{sight:Dm,season:vd,hours5:Hm,tm:Um,glow:Qf,wet:Fm}),n.vertexShader=`uniform float tm; varying vec3 vp;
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
 if(q.x>92.&&q.x<187.)pool+=.81*max(0.,1.-abs(q.z+33.)*.22);if(q.x< -89.)pool+=.67*max(0.,1.-abs(q.z+21.)*.41);totalEmissiveRadiance+=vec3(.66,.31,.065)*pool*pool*glow;`)),i==="glass"&&(n.fragmentShader=n.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=light5*(.34+.58*key5)*mix(vec3(1.,.37,.057),vec3(.59,.65,.71),step(.77,key5));"))},Gf.set(i,e),e}var Vf=new Map;function ct(i,e,t,n,s,r,o,a,c,l="clay"){let h=t?.isMaterial,u=h?"":l+":"+qt(t).getHexString();if(!h&&!Vf.has(u)){let d=Eo(l).clone();d.customProgramCacheKey=Eo(l).customProgramCacheKey,d.onBeforeCompile=Eo(l).onBeforeCompile,d.color.copy(qt(t)),d.userData.style=l,Vf.set(u,d)}let f=new li(e,h?t:Vf.get(u));return i.add(f),f.scale.set(o,a,c),f.castShadow=!h&&l!=="water",f.receiveShadow=!h,ut(f,n,s,r)}var Jv=new gs,lm=new Os(.5,14,10),Yi=new Os(.5,7,4),Kv=new Ua(.5,0);function R(i,e,t,n,s,r,o,a,c=.05,l="clay"){let h=Jv;if(c>0&&(Rt||c>=.04||l==="felt"||l==="paving")){let u=bt(r,o,a),f=bt(c,u*.49),d=[r,o,a,f].map(g=>g.toFixed(3)).join("/");h=_l(d,()=>new Ph(r,o,a,1,f).scale(1/r,1/o,1/a))}return ct(i,h,e,t,n,s,r,o,a,l)}function z(i,e,t,n,s,r,o=r,a=r,c="clay"){return ct(i,Rt?r>.27?lm:$v:r>.48?lm:r>.21?Yi:Kv,e,t,n,s,r,o,a,c)}function W(i,e,t,n,s,r,o,a=1,c="clay",l=16){let h=_l("cy"+a+"/"+l,()=>new co(.5*a,.5,1,l));return ct(i,h,e,t,n,s,r,o,r,c)}function Kt(i,e,t,n,s,r,o,a=!1){let c=_l("ring"+r+"/"+o,()=>new po(r,o,7,28)),l=ct(i,c,e,t,n,s,1,1,1);return a&&(l.rotation.x=ye/2),l}function je(i,e,t,n,s,r=1,o="clay"){let a=new bs(...t),c=new bs(...n),l=W(i,e,0,0,0,s,a.distanceTo(c),r,o,10);return l.position.lerpVectors(a,c,.5),l.quaternion.setFromUnitVectors(new bs(0,1,0),c.sub(a).normalize()),l}function Md(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new ba(n);return s.colorSpace=di,s.anisotropy=4,s}var Om=new ps({transparent:!0,depthWrite:!1,map:Md(64,64,i=>{let e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#45232b88"),e.addColorStop(.47,"#56294042"),e.addColorStop(1,"#5b372000"),i.fillStyle=e,i.fillRect(0,0,64,64)})}),iu=new xs;function Xn(i,e,t,n,s,r=.052){let o=ct(i,iu,Om,e,r,t,n,s,1);return o.rotation.x=-ye/2,o}function en(i,e,t,n,s,r,o,a="#276665",c="#fff6d4"){R(i,De,t,n,s,r+.1,o+.1,.108,.05,"wood");let l=Md(384,Math.round(384*o/r),(h,u,f)=>{h.fillStyle=a,h.fillRect(0,0,u,f);let d=h.createLinearGradient(0,0,0,f);d.addColorStop(0,"#fff1bc30"),d.addColorStop(1,"#231e251c"),h.fillStyle=d,h.fillRect(0,0,u,f),h.lineWidth=3,h.strokeStyle=c,h.beginPath(),h.roundRect(9,9,u-18,f-18,16),h.stroke(),h.fillStyle=c,h.textAlign="center",h.textBaseline="middle",h.font="800 "+bt(f*.66,326/e.length)+'px "PingFang SC",system-ui',h.fillText(e,u/2,f*.507,303);for(let g of[24,360])h.fillStyle="#ffcb65",h.beginPath(),h.arc(g,f*.51,6,0,No),h.fill()});return ct(i,iu,new ps({map:l}),t,n,s+.06,r,o,1)}function Zh(i){i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),t=new Map;i.traverse(n=>{if(!n.isMesh||!n.material.userData.style||n.isInstancedMesh)return;let s=n.geometry.uuid+n.material.userData.style;t.has(s)||t.set(s,[]),t.get(s).push(n)});for(let n of t.values()){if(n.length<5)continue;let s=n[0],r=new ao(s.geometry,Eo(s.material.userData.style),n.length);r.castShadow=s.castShadow,r.receiveShadow=!0,n.forEach((o,a)=>{r.setMatrixAt(a,new Xt().multiplyMatrices(e,o.matrixWorld)),r.setColorAt(a,o.material.color),o.removeFromParent()}),i.add(r)}Vm(i)}var Sd=[],Bm=[],bd=[],$h=[];function yt(i,e,t,n,s=!1){(s?Bm:Sd).push([i-t/2,e-n/2,i+t/2,e+n/2])}function Zt(i,e,t,n,s=2.05,r=!1){bd.push({x:i,z:e,name:t,fn:n,reach:s,room:r})}function Nn(i,e,t,n,s=.35){let r=new ps({color:16767619});$h.push(r),z(i,r,e,t,n,s,s*1.18,s),W(i,de,e,t+s*.66,n,s*1.38,s*.52,.36)}function Mn(i,e,t,n,s=.53,r=13924172,o=!0){let a=O(i,e,t,n);if(W(a,r,0,s*.37,0,s*.69,s*.74,1.31,"glaze",12),W(a,r,0,s*.71,0,s,.154*s),W(a,De,0,s*.79,0,s*.86,.05*s),s>.38){for(let c=0;c<3;c++)au(a,(c-1)*s*.26,s*(1.32+.14*ke(c*4+e)),s*.22,c%2?Z:at);W(a,Z,0,s*.57,0,s*.867,.034,1,"glaze",10)}for(let c=0;c<7;c++){let l=c*2.4,h=O(a,0,s*.8,0,l);z(h,dn([Ht,sn,8695368]),s*.24,s*.24,0,s*.32,s*.72,s*.25).rotation.z=-.72,c%3===0&&o&&z(h,dn([at,Z,be]),.31*s,s*.59,0,s*.34,s*.34,s*.32)}}function ed(i,e,t,n,s){R(i,fe,e,t,n,s,.28,.4,.045,"wood");for(let r=0;r<s/.25;r++){let o=e-s*.5+.12+r*.24;z(i,dn([Ht,sn]),o,t+.19,n,.41,.29,.4),z(i,dn([Z,at,be]),o,t+.32+ln(.07),n+.09,.16)}}function su(i,e,t,n,s,r,o,a=0){let c=O(i,e,t,n);R(c,De,0,0,0,s+.19,r+.16,.16,.072),R(c,Z,0,0,.046,s+.15,r+.1,.17,.07),R(c,a===2?4288121:7120305,0,0,.137,s-.1,r-.13,.044,.02,"glass");for(let l of[-1,1])if(a===1){R(c,o,l*(s*.65+.15),0,0,s*.27,r,.14,.044,"wood");for(let h=-2;h<3;h++)R(c,qt(o,1.17),l*(s*.65+.15),h*r*.153,.08,s*.21,.062,.062,.02)}else a!==2&&R(c,16762247,l*(s*.43-.05),.04,.166,s*.13,r*.79,.034,.015,"felt");R(c,Z,0,0,.177,.073,r,.06,.02),R(c,Z,0,r*.169,.18,s,.067,.058,.02),R(c,Z,0,-r*.5-.072,.059,s+.34,.125,.37,.035),(a===1||a===3)&&ed(c,0,-r*.5-.045,.32,s*.9)}function ru(i,e,t,n,s){let r=O(i,e,0,t);R(r,Z,0,1.29,0,1.92,2.58,.27,.13),R(r,De,0,1.216,.12,1.63,2.42,.17,.08),R(r,n,0,1.209,.213,1.46,2.285,.12,.052,"wood"),R(r,3694435,0,1.637,.286,1.117,1.024,.056,.027,"glass");for(let o of[-.2,.2])R(r,tt,o,1.64,.324,.048,1.05,.049,.02);R(r,tt,0,1.65,.326,1.12,.05,.034,.015),R(r,qt(n,.77),0,.62,.276,1.07,.68,.09,.043),z(r,be,.53,.98,.38,.18),R(r,13676424,0,.082,.413,2.01,.19,.84,.086,"paving"),Nn(r,-1.17,2.09,.2,.3),s&&en(r,s,1.23,1.77,.108,.61,.45)}function Vo(i,e,t,n,s,r){let o=O(i,e,t,n),a=Math.ceil(s/.437)|1;for(let c=0;c<a;c++){let l=c%2?Z:r,h=s*((c+.5)/a-.5);R(o,l,h,-.196,.626,s/a+.015,.125,1.46,.047,"felt").rotation.x=.316,R(o,l,h,-.49,1.283,s/a+.014,.32,.118,.05,"felt"),ct(o,Gn,l,h,-.623,1.277,s/a,.223,.122,"felt"),D(o,tt,h,-.53,1.347,s/a,.037,.022),D(o,qt(l,.77),h-s/a*.46,-.193,.62,.025,.14,1.42,"felt").rotation.x=.316}for(let c of[-1,1])je(o,fe,[s*.457*c,-.91,0],[s*.457*c,-.44,1.23],.07)}function Ur(i,e,t,n,s,r,o,a,c){let l=O(i,e,t,n),h=new uo;h.moveTo(-s/2,0),h.lineTo(s/2,0),h.lineTo(0,o),h.closePath();let u=new Da(h,{depth:r,bevelThickness:.024,bevelSize:.015,bevelSegments:1});ct(l,u,a,0,0,-r/2,1,1,1,"plaster");let f=gt(o,s/2)+.52;for(let d of[-1,1]){let g=O(l);g.rotation.z=-d*Tn(o,s/2),g.position.y=o,R(g,Z,d*f/2,.048,0,f,.251,r+.74,.084),R(g,qt(c,.78),d*f/2,.195,0,f+.042,.165,r+.84,.058);let _=Math.ceil(f/.55),m=Math.ceil((r+.95)/.63);for(let x=0;x<_;x++){let y=(x+.51)*f/_;R(g,qt(c,1+ln(.062)),d*y,.31,0,f/_+.073,.127,r+.89,.05);for(let S=0;S<m;S++){let M=(S+.5-m/2)*(r+.89)/m;R(g,qt(c,1+ln(.125)),d*y,.365,M,f/_+.025,.089,(r+.89)/m-.018,.038).rotation.z=-d*.06}}for(let x of[-1,1])R(g,qt(c,.84),d*f/2,.241,x*(r/2+.494),f+.13,.23,.143,.065)}R(l,qt(c,.91),0,o+.377,0,.41,.324,r+1.21,.15)}function cm(i,e,t,n){R(i,12019522,e,t,n,.74,1.94,.82,.085,"brick"),R(i,Z,e,t+.78,n,.95,.179,.96,.078),R(i,pn,e,t+.99,n,.85,.253,.87,.076)}var zm=[],Gn=new Os(.5,10,6),qi=new Os(.5,6,4);for(let i of[Gn,qi]){let e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=e.getY(t),r=e.getZ(t);if(i===Gn){let o=1+.084*G(n*17+r*6)*ke(s*8-r*14)+.049*G(r*17+n*6);e.setXYZ(t,n*o*(1-.27*s),s*o,r*o*(1-.27*s))}else e.setXYZ(t,n,s+1.24*n*n-.43*ae(r),r*(1-1.18*n))}i.computeVertexNormals()}function Oh(i,e,t,n,s=0){let r=O(ot,0,En(e,t),0);Jh(r,e,t,n),yt(e,t,.45,.45),Xn(i,e,t,n*.94,n*.77,.082),zm.push({a:r,x:e,z:t,h:n}),cn(r)}function td(i,e,t,n,s=0){let r=O(i,e,0,t,s);for(let o=0;o<n;o+=.475)R(r,Z,o,.478,0,.29,.96,.13,.062,"wood");for(let o of[.31,.71])R(r,tt,n/2-.08,o,-.06,n,.11,.14,.046,"wood");yt(e+ke(s)*n/2,t-G(s)*n/2,ae(ke(s))*n+.14,ae(G(s))*n+.14)}function jv(i,e,t){W(i,de,e,1.29,t,.128,2.58,.8),W(i,re,e,.343,t,.328,.623,.599),Nn(i,e,2.69,t,.448),z(i,be,e,3.125,t,.139),yt(e,t,.24,.24)}function Do(i,e,t){for(let n=-1;n<2;n++)R(i,Ce,e,.516,t+.196*n,2.26,.129,.177,.04,"wood");for(let n=0;n<2;n++)R(i,Ce,e,.79+n*.211,t-.302,2.26,.189,.131,.04,"wood");for(let n of[-1,1])R(i,re,e+n*.849,.304,t,.124,.537,.56,.044),R(i,re,e+n*.849,.69,t-.332,.127,.861,.115,.044);Xn(i,e,t,3,1.48,.096),yt(e,t,2.24,.68)}function nd(i,e,t,n=!0){W(i,De,e,.48,t,.135,.941),W(i,Z,e,.952,t,1.32,.115,1,"wood",28);for(let s of[-1,1]){let r=e+s*1.139;W(i,re,r,.352,t,.412,.57),W(i,Ce,r,.62,t,.682,.118),R(i,re,r+s*.261,.908,t,.14,.662,.58,.066),W(i,St,e+s*.367,1.09,t,.217,.18),W(i,De,e+s*.367,1.186,t,.17,.014)}if(n){W(i,De,e,1.55,t,.077,3.12);for(let s=0;s<12;s++){let r=s*ye/6,o=O(i,e,2.86,t,r);ct(o,_l("wedge",()=>new co(.036,1.596,.64,4,1,!1,-ye/12,ye/6)),s%2?Z:$e,0,0,0,1,1,1,"felt"),z(o,s%2?Z:$e,0,-.31,1.485,.826,.273,.257)}z(i,be,e,3.238,t,.206)}Xn(i,e,t,3.27,2.11,.059),yt(e,t,2.78,1.25)}function wd(i,e,t){let n=O(i,e,0,t);R(n,15112006,0,.777,0,4.08,.931,1.85,.31),R(n,Z,-.34,1.43,0,3.37,1.23,1.89,.36),R(n,re,1.262,1.54,0,.29,.725,1.65,.141,"glass");for(let s of[-1,1]){R(n,re,.746,1.53,.915*s,.911,.681,.12,.057,"glass"),R(n,tn,-.887,1.536,.916*s,1.827,.669,.101,.048);for(let r of[-1,1]){let o=W(n,de,1.262*r,.45,s*.84,.817,.31);o.rotation.x=ye/2,z(n,Z,r*1.262,.452,s*1,.473,.473,.099)}z(n,Z,2,.842,s*.557,.188,.334,.362)}en(n,"\u65E9\u5B89\u914D\u9001",-.842,1.536,1.002,1.411,.487),R(n,De,2.021,.485,0,.189,.17,1.694,.083),Xn(i,e,t,5.9,2.93),yt(e,t,4.17,2)}var Jn=window.atlas.people,km=[[4271664,5076107,3160912,"cap",12153171,"\u5929\u4EAE\u624D\u7761\u3002\u559C\u6B22\u628A\u67DA\u76AE\u667E\u5728\u7A97\u8FB9\uFF0C\u591C\u73ED\u56DE\u6765\u6B63\u597D\u95FB\u5230\u3002"],[5516841,14777154,2709618,"beret",16170376,"\u7231\u7528\u5370\u5237\u8FB9\u89D2\u7EB8\u6298\u5C0F\u8239\u3002\u7A97\u8FB9\u4E24\u53EA\u676F\u5B50\uFF0C\u4E00\u53EA\u7559\u7ED9\u665A\u5F52\u7684\u5BB6\u4EBA\u3002"],[3417651,11551552,4604247,"bun",14980964,"\u5B69\u5B50\u7231\u5403\u644A\u4E0A\u7684\u6700\u540E\u4E00\u4E2A\u6A58\u5B50\u3002\u60F3\u5728\u5E02\u573A\u9644\u8FD1\u627E\u5230\u80FD\u8D1F\u62C5\u7684\u623F\u95F4\u3002"],[3484457,3496048,3422804,"specs",15839104,"\u56DE\u5BB6\u5148\u7ED9\u9633\u53F0\u7684\u9999\u8349\u6D47\u6C34\u3002\u9694\u7740\u6CB3\u80FD\u770B\u89C1\u81EA\u5DF1\u52A0\u73ED\u7684\u529E\u516C\u5BA4\u3002"],[6699301,3838340,7422778,"apron",15113061,"\u7B2C\u4E00\u58F6\u5496\u5561\u603B\u7559\u7ED9\u8D76\u65E9\u73ED\u7684\u4EBA\u3002\u4F34\u4FA3\u5E2E\u5FD9\u7F1D\u4E86\u56F4\u88D9\u4E0A\u7684\u53F6\u5B50\u3002"],[3681323,10310755,3887725,"bob",15974285,"\u6BCF\u5468\u6311\u4E00\u5929\u5E26\u5168\u5BB6\u8D70\u4E00\u6761\u6CA1\u8D70\u8FC7\u7684\u8DEF\uFF0C\u518D\u8BF7\u5B66\u751F\u753B\u4E0B\u5B83\u3002"],[6372406,12030790,4547680,"specs",13732709,"\u559C\u6B22\u6536\u65E7\u5730\u56FE\u3002\u548C\u5BB6\u91CC\u8001\u4EBA\u4E00\u8D77\u8BB0\u4E0B\u642C\u8D70\u7684\u5E97\u94FA\u3002"],[2630709,3902620,3492192,"bun",10968385,"\u7528\u5236\u670D\u5269\u4E0B\u7684\u5E03\u505A\u53D1\u5E26\u3002\u628A\u65E9\u73ED\u65F6\u95F4\u8BB0\u5728\u5408\u79DF\u5C4B\u95E8\u80CC\u540E\u3002"],[4206123,14983463,2378084,"cap",15178343,"\u5934\u76D4\u91CC\u85CF\u4E86\u4E00\u5F20\u624B\u753B\u7684\u8857\u5DF7\u56FE\u3002\u6BCF\u6B21\u9001\u4EF6\u90FD\u4F1A\u770B\u4E00\u773C\u5DF7\u53E3\u7684\u732B\u3002"],[13939873,7833175,6307920,"specs",14985342,"\u66FF\u8001\u4F34\u517B\u4E86\u4E00\u76C6\u8584\u8377\uFF0C\u53BB\u6CB3\u6E7E\u590D\u8BCA\u524D\u4F1A\u5148\u5230\u957F\u6905\u4E0A\u6B47\u4F1A\u513F\u3002"]];function Or(i,e,t=!1){Rt=!0;let n=O(i),s=O(n),r=O(s,0,.818,0),o=[],a=[],c=[],[l,h,u,f,d]=km[e],g=16773841;t&&p.coat&&(h=[h,re,at,rn][p.coat]);let _=(C,I,B,L,X,j,$,ue)=>R(C,I,B,L,X,j,$,ue,bt(j,$,ue)*.36,"felt");z(r,d,0,0,0,.652,.622,.606),z(r,l,0,.082,-.086,.711,.637,.618),z(r,l,0,.205,.038,.696,.362,.617);for(let C=-2;C<=2;C++){let I=C/2;z(r,l,.133*C,.221-.068*I*I,.231-.1*I*I,.197,.154+.044*G(C*4+e),.164).rotation.z=I*.6+.29}if((f==="bob"||f==="apron")&&z(r,l,0,-.058,-.139,.73,.61,.521),(f==="bun"||f==="apron")&&(z(r,h,.1,.327,-.18,.29,.207,.229),z(r,l,.106,.399,-.211,.308,.29,.31)),["cap","beret"].includes(f)){let C=O(r,0,.292,-.035);C.rotation.z=f==="cap"?0:-.112;let I=f==="cap"?h:2715502;z(C,I,0,0,0,.779,.31,.724,"felt"),z(C,qt(I,.79),0,-.055,.02,.76,.141,.733,"felt"),f==="cap"&&z(C,I,0,-.06,.302,.616,.078,.42),z(C,Ce,0,.171,0,.087,.071,.085),z(C,be,.158,.035,.314,.121,.115,.06),z(C,8961637,.191,.094,.294,.097,.048,.055).rotation.z=.45}for(let C of[-1,1]){z(r,d,.308*C,-.026,-.008,.104,.153,.1),z(r,l,.304*C,.078,.068,.082,.218,.142);let I=O(r,.116*C,-.019,.282);I.rotation.y=C*.297,z(I,3677988,0,0,0,.064,.093,.043),z(I,16774605,.009,.021,.019,.019),c.push(I),z(r,15040099,C*.179,-.081,.238,.103,.052,.026).rotation.y=C*.54,z(r,l,C*.123,.072,.274,.084,.022,.022).rotation.z=C*.124,f==="specs"&&Kt(r,De,C*.121,-.019,.303,.091,.0115)}f==="specs"&&R(r,De,0,-.009,.31,.062,.018,.016,0),z(r,15832680,0,-.069,.303,.043,.038,.039);let m=ct(r,_l("smile",()=>new po(.046,.008,5,12,ye*.74)),8599857,0,-.097,.291,1,.77,1);m.rotation.z=ye*1.13,z(s,h,0,.247,0,.518,.54,.374,"felt"),W(s,h,0,.188,0,.5,.292,.94,"felt").scale.z=.361,z(s,qt(h,.87),0,.055,0,.505,.115,.37,"felt");for(let C of[-1,1])z(s,g,C*.071,.442,.109,.175,.084,.149,"felt").rotation.z=.42*C,z(r,l,.251*C,.155,.163,.148,.264,.16).rotation.z=C*.39,e%3===0&&z(r,l,.281*C,.005,-.107,.189,.34,.237);if(z(s,g,0,.463,.019,.355,.099,.331),W(s,d,0,.521,.013,.174,.152),_(s,u,0,.019,0,.408,.161,.306),["apron","bun"].includes(f)){_(s,tt,0,.205,.171,.331,.419,.053),_(s,fe,0,.128,.205,.226,.138,.044);for(let C of[-1,1])_(s,Z,C*.151,.391,.136,.049,.205,.068)}else{for(let C=0;C<3;C++)z(s,Z,0,.341-C*.11,.173,.034);e===3&&_(s,pn,0,.31,.191,.053,.253,.03)}if(t||e===8){let C=e===8?rn:11228206;_(s,C,0,.255,-.206,.413,.432,.241),_(s,Ce,0,.164,-.339,.346,.182,.097),_(s,16503428,0,.355,-.326,.354,.09,.057);for(let I of[-1,1])_(s,C,I*.18,.322,.149,.056,.297,.075),_(s,tt,I*.18,.261,.189,.058,.078,.034);z(s,be,0,.164,-.394,.074)}for(let C of[-1,1]){let I=O(s,C*.265,.371,0),B=O(I,0,-.218,0);z(I,h,0,-.073,0,.217,.345,.229,"felt"),z(I,h,0,-.184,0,.185,.184,.21,"felt"),z(B,d,-C*.057,-.135,.074,.078,.099,.092),W(B,tt,0,-.097,0,.178,.044,1,"felt"),_(B,qt(h,.82),0,-.041,0,.16,.149,.18),z(B,d,0,-.149,.018,.164,.18,.167),o.push([I,B,C]);let L=O(s,C*.116,0,0),X=O(L,0,-.219,0);_(L,u,0,-.083,0,.202,.299,.246),_(X,u,0,-.078,0,.179,.231,.192),_(X,Z,0,-.168,0,.176,.079,.198),_(X,t?Lm:De,0,-.212,.057,.209,.143,.336),_(X,tt,0,-.266,.058,.222,.054,.337),z(X,Z,0,-.168,.134,.13,.027,.074),a.push([L,X,C])}for(let C of[-1,1])_(s,g,C*.084,.45,.166,.15,.094,.074).rotation.z=-C*.5,_(s,Ce,C*.092,.156,.182,.076,.047,.046);let x=O(s,0,.473,.02);z(x,e%2?pn:be,0,0,0,.555,.138,.467,"felt"),_(x,$e,.123,-.114,.195,.133,.28,.067);let y=O(s,0,.27,.39),S=O(y),M=O(y),A=O(y),E=O(y),v=O(y);for(let C of[-1,1])_(S,re,.14*C,0,0,.285,.353,.061).rotation.y=C*-.21,_(S,Z,.14*C,.012,-.039,.249,.33,.04).rotation.y=C*-.21;_(A,de,.135,.04,0,.177,.274,.068),_(M,Ce,0,-.086,.021,.651,.37,.389),_(M,St,0,-.086,.216,.086,.37,.019),W(E,Z,.13,.1,0,.17,.215,1.08),W(E,De,.13,.205,0,.15,.025),je(v,De,[.19,.25,0],[.42,-.63,.31],.044),_(v,be,.42,-.69,.31,.345,.208,.17);let b=e*11,U=0,N=Xn(n,0,0,1.16,.832,.023);return n.act=(C,I,B,L="idle")=>{let X=L==="bike",j=L==="sit",$=L==="wave",ue=L==="talk",ee=L==="work",K=L==="shop";U=kn(U,Pn(I/Lt(.001,B)*.8,0,1),bt(B*13,1)),b+=I*(X?2.59:5.74),s.position.y=X?.938:j?.589:.514+.051*U*ae(G(b))+.008*G(C*3+e),s.rotation.x=X?.254:ee?.16+.084*G(C*4):U*.088,s.rotation.z=.045*ke(b)*U,s.position.x=.022*U*G(b),r.rotation.z=$?.115:ue?.089*G(C*3):.036*G(C*1.1+e),m.scale.y=$?1.12:ue?.72+.3*G(C*16):.72,r.rotation.y=.226*G(C*1.37+e)*(1-U),r.rotation.x=X?-.37:ue?.119*G(C*7):ee?.166:-.074+.045*G(C*2.1+e);for(let _e of c)_e.scale.y=(C+e*.744)%4.04<.092?.088:$?.55:ue?1.14:1;for(let[_e,He,te]of a){let Ee=ke(b)*te;_e.rotation.x=j?-1.54:X?-1.2+.562*Ee:-.649*U*Ee,He.rotation.x=j?1.55:X?1.12+G(b)*te*.588:.85*U*Lt(0,-te*G(b))}for(let[_e,He,te]of o)_e.rotation.z=te*($&&te===-1?2.16+.249*G(C*9):.114),_e.rotation.x=X?-1.16:j?-.47:ee?-.83+.24*te*G(C*4):K?-1.07:ue?-.41+.28*G(C*5+te):.61*U*te*ke(b),He.rotation.x=X?-.189:ee?-.79:-.093-U*.36;let ie={read:S,carry:M,sweep:v,phone:A,sip:E}[L];for(let _e of[S,M,v,A,E])_e.scale.setScalar(_e===ie?1:0);if(x.scale.setScalar(vd.value===3||t&&p.ribbon?1:0),ie){for(let[_e,He,te]of o)_e.rotation.x=L==="sweep"?-.79+G(C*4)*.27:-1.28,He.rotation.x=-.39;r.rotation.x=.28+.057*G(C*3),y.position.y=.285+(L==="sip"?.13+.09*G(C*3):.018*G(C*3)),y.rotation.z=L==="sweep"?.42*G(C*4):0}N.visible=L!=="jump"},Rt=!1,n.act(e,0,.016),n}function Br(i){let e=O(i),t=[];for(let n of[-1,1]){let s=O(e,0,.343,n*.557);s.rotation.y=ye/2,Kt(s,de,0,0,0,.307,.043),Kt(s,Z,0,0,0,.273,.011);for(let r=0;r<6;r++){let o=ye*r/6;je(s,13876626,[.27*ke(o),.27*G(o),0],[-.27*ke(o),-.27*G(o),0],.013)}t.push(s)}for(let[n,s]of[[[0,.343,-.557],[0,.871,-.143]],[[0,.343,-.557],[0,.331,0]],[[0,.331,0],[0,.871,-.143]],[[0,.331,0],[0,.746,.394]],[[0,.343,.557],[0,1.111,.373]],[[0,.687,-.108],[0,.751,.411]]])je(e,$e,n,s,.067);z(e,De,0,.872,-.091,.297,.139,.33),je(e,De,[-.34,1.116,.361],[.34,1.116,.361],.064),R(e,Ce,0,.948,.642,.483,.289,.339,.06,"wood");for(let n=0;n<3;n++)R(e,tt,0,.882+n*.088,.642,.495,.035,.36,.016);return Xn(e,0,0,.798,1.94,.02),e.spin=n=>t.forEach(s=>s.rotateZ(-n/.35)),e}function Gm(i){Rt=!0;let e=O(i);z(e,Ce,0,.275,0,.441,.409,.759),z(e,Z,0,.356,.201,.36,.367,.427),z(e,Ce,0,.539,.295,.529,.44,.411);for(let n of[-1,1]){W(e,Ce,n*.169,.759,.285,.183,.198,.05,"clay",5),z(e,de,n*.104,.564,.48,.039,.056,.032),z(e,Z,n*.08,.496,.476,.159,.116,.074);for(let s of[-1,1])z(e,St,n*.146,.136,s*.227,.145,.207,.181)}z(e,at,0,.52,.529,.044);let t=O(e,0,.31,-.299);for(let n=0;n<7;n++)z(t,n<5?Ce:Z,.071*G(n*.71),.072*n,-n*.047,.147);return e.tick=n=>t.rotation.z=G(n*3)*.61,Rt=!1,Xn(e,0,0,.976,1.51,.02),e}var yl=[],Td=[];function Qv(){let i=O(Xi);R(i,fe,0,-.183,0,4.24,.39,5.43,.118,"wood");for(let t=0;t<16;t++)R(i,qt(Ce,.94+ln(.131)),0,.009,-2.388+t*.319,3.962,.073,.311,.026,"wood");for(let t of[-1,1])for(let n of[0,1]){let s=O(Xi,n?1.99*t:0,0,n?0:2.575*t,n?-t*ye/2:t===1?ye:0),r=n?5.3:4.14;yl.push({o:s,x:n?t:0,z:n?0:t}),R(s,t===-1&&!n?10602669:16769714,0,1.54,0,r,3.16,.174,.067,"plaster");for(let o of[.19,2.993])R(s,fe,0,o,.096,r,.181,.148,.042,"wood");if(!n&&t===-1){su(s,-.499,1.974,.158,1.786,1.49,re,2),R(s,fe,-.5,2.789,.302,2.43,.071,.07,.032);for(let o of[-1,1]){let a=O(s,-.5+o*.903,2.754,.348);for(let c=0;c<5;c++)R(a,c%2?Z:tt,c*.096-.186,-.779,c%2*.061,.136,1.529,.074,.032,"felt");Td.push(a)}Mn(s,-.814,1.15,.504,.318)}else if(!n)ru(s,0,.148,re,"16");else for(let o of[-1,0,1])R(s,fe,o*.847,2.041,.128,.694,.791,.113),R(s,Z,o*.847,2.041,.197,.61,.713,.042,.02),z(s,[re,$e,be][o+1],o*.847,2.079,.233,.339,.329,.035),z(s,Ht,o*.847+.111,2.254,.241,.189,.093,.032).rotation.z=.774}R(i,re,-.106,.063,.659,1.664,.037,1.998,.018,"felt");for(let t of[-1,1])for(let n=0;n<3;n++)R(i,tt,-.106,.086,.659+t*(.84-n*.065),1.65,.011,.027,0);R(i,fe,1.171,.256,-1.149,1.301,.43,2.341,.107,"wood"),R(i,Ce,1.171,.673,-2.286,1.382,.94,.11,.049),R(i,Z,1.171,.576,-1.149,1.305,.308,2.262,.149,"felt"),R(i,St,1.171,.801,-1.927,1.04,.21,.594,.101,"felt"),R(i,14907218,1.171,.712,-.777,1.347,.294,1.568,.141,"felt");for(let t=0;t<5;t++)R(i,t%2?at:tt,1.171,.846,-1.34+.251*t,1.214,.039,.095,.017,"felt");yt(1.171,-1.149,1.37,2.433,!0),R(i,Ce,-1.376,.811,-.783,.896,.108,1.831,.05,"wood");for(let t of[-1,1])R(i,fe,-1.376,.431,-.783+t*.783,.859,.747,.128,.05);yt(-1.376,-.783,.932,1.821,!0);for(let t=0;t<6;t++)R(i,t%2?St:tt,-1.358,.872+.019*t,-.594,.54,.021,.541,.01).rotation.y=ln(.126);z(i,$e,-1.358,.992,-.594,.266,.012,.28),W(i,re,-1.462,.986,-.136,.18,.232),Kt(i,re,-1.352,.99,-.136,.06,.021);for(let t=0;t<8;t++)R(i,[re,$e,tt,tn][t%4],-1.622,1.061,-1.472+.065*t,.28,.368+ln(.141),.057,.019);let e=O(i,-.772,0,-.421);W(e,re,0,.29,0,.181,.531),W(e,fe,0,.552,0,.557,.113),yt(-.767,-.427,.539,.526,!0),R(i,Ce,1.564,.646,1.424,.583,1.152,1.689,.081,"wood"),yt(1.56,1.42,.633,1.688,!0);for(let t=0;t<4;t++)R(i,fe,1.27,.307+t*.239,1.424,.048,.206,1.544,.02),z(i,be,1.228,.307+t*.239,1.424,.079);Mn(i,1.533,1.234,1.908,.507);for(let t=0;t<4;t++)R(i,[re,$e,tn,Z][t],1.585,1.248+t*.094,1.036,.421,.093,.528,.025);Mn(i,-1.51,.056,1.941,.718),yt(-1.51,1.941,.58,.58,!0),W(i,De,-.088,2.733,-1.342,.042,.624),W(i,re,-.088,2.372,-1.342,.669,.338,.382),Nn(i,-.088,2.167,-1.342,.239),Xn(i,1.075,-1.183,2.049,3.228,.053),Xn(i,-1.285,-.833,1.812,2.762,.052),Zh(i)}var rl=new Map,hm=new ms,Lh=new es,e3=new Xt;function ou(i){i.userData.pieces=[],i.traverse(e=>{if(!e.isMesh||!e.material.userData.style)return;let t=e.material.userData.style,n=e.geometry.uuid+t;if(!rl.has(n)){let s=new ao(e.geometry,Eo(t),t==="felt"?150:512);s.instanceMatrix.setUsage(Mf),s.frustumCulled=!1,s.receiveShadow=!0,wn.add(s),rl.set(n,s)}i.userData.pieces.push([e,rl.get(n)]),e.visible=!1})}function t3(){bn.updateMatrixWorld(),hm.setFromProjectionMatrix(e3.multiplyMatrices(bn.projectionMatrix,bn.matrixWorldInverse));for(let i of rl.values())i.count=0;for(let i of[yi,_i,...Wi,...ls.map(e=>e.o)])if(!(!i?.visible||p.inRoom&&i!==yi&&i!==_i)&&(Lh.center.copy(i.position),Lh.center.y+=.92,Lh.radius=1.21,!!hm.intersectsSphere(Lh))){i.updateWorldMatrix(!0,!0);for(let[e,t]of i.userData.pieces){if(t.count>=t.instanceMatrix.count)continue;let n=e,s=!1;for(;n&&n!==i;){if(!n.scale.x){s=!0;break}n=n.parent}if(s)continue;let r=t.count++;t.setMatrixAt(r,e.matrixWorld),t.setColorAt(r,e.material.color)}}for(let i of rl.values())(i.visible=i.count>0)&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}function Vm(i){let e=i.matrixWorld.clone().invert(),t=new Map;i.traverse(n=>{if(!n.isMesh||n.isInstancedMesh||!n.material.userData.style)return;let s=n.material.userData.style;t.has(s)||t.set(s,[]),t.get(s).push(n)});for(let[n,s]of t){if(s.length<3)continue;let r=[],o=[],a=[],c=[];for(let d of s){let g=d.geometry,_=new Xt().multiplyMatrices(e,d.matrixWorld);if(_.determinant()===0){d.removeFromParent();continue}let m=new dt().getNormalMatrix(_),x=new bs,y=r.length/3;for(let S=0;S<g.attributes.position.count;S++){x.fromBufferAttribute(g.attributes.position,S).applyMatrix4(_),r.push(x.x,x.y,x.z),x.fromBufferAttribute(g.attributes.normal,S).applyNormalMatrix(m),o.push(x.x,x.y,x.z);let M=d.material.color;a.push(M.r,M.g,M.b)}if(g.index)for(let S of g.index.array)c.push(y+S);else for(let S=0;S<g.attributes.position.count;S++)c.push(y+S);d.removeFromParent()}let l=new ti;for(let[d,g]of Object.entries({position:r,normal:o,color:a}))l.setAttribute(d,new Qt(g,3));l.setIndex(c);let h=Eo(n),u=h.clone();u.onBeforeCompile=h.onBeforeCompile,u.customProgramCacheKey=h.customProgramCacheKey,u.vertexColors=!0;let f=new li(l,u);f.castShadow=!0,f.receiveShadow=!0,i.add(f)}}var Ad=new li(new xs(2,2),new ki({depthWrite:!1,depthTest:!1,uniforms:{base:{value:wn.background}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.9999,1.);}",fragmentShader:`varying vec2 v;uniform vec3 base;
 void main(){
 vec2 a=v-vec2(.51,.56);
 float k=1.1-dot(a,a)*.64+(v.y-.6)*.11;
 float tooth=fract(sin(dot(gl_FragCoord.xy,vec2(31.151,12.1414)))*14465.);
 gl_FragColor=vec4(base*k+vec3(.016,.009,.0)*(tooth-.41),1.);
 #include <colorspace_fragment>
 }`}));Ad.frustumCulled=!1;Ad.renderOrder=-500;wn.add(Ad);var Ed=ct(wn,iu,new ps({transparent:!0,depthWrite:!1,map:Md(256,256,(i,e,t)=>{i.fillStyle="#27494db5",i.filter="blur(9px)",i.fillRect(33,33,190,190)})}),.76,-2.05,-.25,53.9,53.9,1);Ed.rotation.x=-ye/2;Ed.visible=!1;wn.fog=new pa(16574402,.01);function Oi(i,e=0){let t=G(i*78.233+e*13.761)*43758.5453;return t-Math.floor(t)}var Hm={value:9.5};function Jh(i,e,t,n,s=!1){let r=Oi(e,t),o=s?5:Math.floor(r*5),a=O(i,e,.06,t,r*6),c=[5279826,3635302,10005833,6914880,8166492,3312496][o],l=[10402117,7512919,15320909,13146441,14851721,7780970][o],h=[1,1.28,.76,1,.95,1][o];a.scale.setScalar(n/5),W(a,12160354,0,.008,0,1.37,.045,1.05,"wood",10);for(let u=0;u<6;u++){let f=O(a,0,0,0,u*2.37);je(f,De,[0,.39,0],[.61,.025,0],.184,.27,"wood"),ct(f,qi,u%2?l:Ht,.57,.13,.19,.4,.06,.16,"canopy").rotation.z=.48}je(a,7361093,[0,0,0],[.16,1.26,.04],o===1?.54:.39,.79,"wood"),je(a,9003846,[.16,1.23,.04],[-.07,s?4.24:3.29,.18],.32,.61,"wood");for(let u=0;u<(s?11:9);u++){let f=O(a,0,0,0,u*2.398),d=Oi(e+u,t+.3);if(s){let x=O(f,0,4.12,.08);x.rotation.z=.12+.44*d-.34*(u%3);for(let y=0;y<4;y++){let S=y*.52;ct(x,qi,y<2?c:l,S+.19,.54*S-.33*S*S,0,.88,.13,.68-y*.087,"canopy").rotation.z=.39-.67*S}continue}let g=1.21*h*(1-u*.063)*(.74+.44*d),_=2.42+u*.183+d*.41+(o===2?.23:0);je(f,fe,[.03,1.26+u*.104,0],[g*.54,_-.64,0],.18,.65,"wood"),je(f,De,[g*.54,_-.64,0],[g,_,0],.13,.46,"wood"),o===1&&u<5&&je(f,De,[g,_,0],[g*.89,.25+d,0],.043,.4);let m=(1.49-.035*u)*h;ct(f,Gn,qt(c,.76+u*.047),g,_,0,m,m*(o===2?1.23:.75),m,"canopy");for(let x=0;x<4;x++){let y=x*2.4,S=_+m*(.17+.18*G(x*4+u)),M=g+m*.31*ke(y),A=m*.32*G(y);ct(f,Yi,qt(x%4===1?l:c,.86+d*.42),M,S,A,m*.6,m*.38,m*.54,"canopy");for(let E of[1])ct(f,qi,qt(l,.96+.25*d),M+.15*E,S+m*.16,A,.49,.079,.252,"canopy").rotation.set(.19,y,.27*E)}if(o===0)for(let x of[-1,1])ct(f,Yi,be,g+m*.44,_-.18,x*.17,.245,.24,.25)}}function n3(i){let{o:e,w:t,h:n,n:s,d:r,num:o,id:a,glass:c,plant:l}=i;if(i.k==="deck"||i.k==="site")return;let h=r/2,u=Oi(o),f=[2318430,8141879,3692665,11953468,5993049][Math.floor(u*5)],d=O(e,0,0,h);for(let g of[-1,1]){let _=g*(t/2-.24);if(D(d,f,_,n*.5,.12,.24,n,.21),D(d,Z,_-g*.16,n*.5,.14,.075,n,.13),!c&&s>1)for(let m=0;m<s;m++)D(d,tt,_,m*3.23+.78,.195,.35,.23,.24);D(e,l?de:qt(f,.82),g*t*.5,.29,0,.164,.55,r)}if(D(e,f,0,.28,-h,t,.42,.18),!c&&!l){let g=u>.5?1:-1;if(D(d,f,0,n-.31,.18,t+.29,.133,.56),!["US","DE","NL","UK","JP","villa"].includes(a)){let _=O(e,g*t*.24,n+.29,-r*.21);if(o%3){for(let m of[-1,1])for(let x of[-1,1])D(_,De,m*1.45,.8,x*.98,.117,1.6,.12);for(let m=-3;m<=3;m++)D(_,m%2?fe:f,m*.5,1.66,0,.27,.125,2.48);for(let m=-1;m<=1;m++)ct(_,Gn,Ht,m,.41,0,1.25,.89,1.49,"canopy")}else{for(let m=-1;m<=1;m++)D(_,f,m*.94,.44,0,.88,.92,1.42);D(_,Z,0,1,0,3.24,.165,1.83).rotation.x=.17}}}else if(c){for(let g=1;g<s;g+=3)D(d,f,0,g*3.23+.13,.35,t+.17,.17,1.05);for(let g of[-1,1])D(e,4285031,g*t*.41,n+.74,0,.7,1.76,r*.91)}else for(let g=-t*.42;g<t*.45;g+=4.7)D(d,f,g,2.34,.16,.26,4.71,.33),D(d,tt,g,.45,.32,.34,.85,.26)}function au(i,e,t,n,s){let r=O(i,e,t,n);for(let o=0;o<5;o++){let a=O(r);a.rotation.z=o*No/5,ct(a,Yi,s,.055,0,0,.113,.078,.069)}ct(r,Yi,be,0,0,.046,.073,.073,.05)}function i3(i){let{trim:e,w:t,d:n,num:s,id:r,title:o,glass:a,plant:c}=i;if(i.k==="deck")return;let l=O(e,0,.07,n/2),h=Oi(s)>.5?1:-1,u=h*bt(t*.396,3.78);s===16&&(u=-3.86);let f=[2185555,11750716,3692150,14850892][s%4],d=O(l,u,0,.51);if(s%3!==0||s===16){D(d,fe,0,.18,0,1.18,.33,.53,"wood");for(let g of[-1,1])D(d,Z,0,.19,g*.276,1.23,.08,.054);for(let g=0;g<7;g++){let _=Oi(g,s);ct(d,qi,g%2?Ht:sn,(g-3)*.17,.54,.055,.67,.24,.25,"canopy").rotation.z=1.1+g*.19,au(d,(g-3)*.16,.56+_*.24,.185,g%2?Z:at)}}else for(let g=0;g<(c?3:2);g++){let _=O(d,g*.07,.26+g*.47,0,g*.15);D(_,g%2?Ce:12354905,0,0,0,.79,.46,.67,"wood"),D(_,tt,-.12,0,.34,.09,.47,.025),D(_,St,.16,.08,.35,.29,.16,.024)}if(o||s%4===0){let g=O(l,-u,2.62,.18,1.571);D(g,de,-.52,.41,0,1.21,.071,.071);for(let _ of[-1,1])je(g,De,[-.66+.25*_,.39,0],[-.66+.25*_,.21,0],.03);R(g,f,-.67,-.12,0,.83,.78,.157,.095);for(let _ of[-1,1])W(g,be,-.67,.07,_*.11,.19,.081),z(g,16760136,-.67,-.131,_*.102,.403,.411,.085),ct(g,qi,tn,-.54,.084,_*.14,.23,.078,.06).rotation.z=.46}if(!a){let g=O(l,t*.42,0,.3);for(let _=0;_<9;_++){let m=_*.313;ct(g,qi,_%3?sn:Ht,.115*ke(_*3),.26+m,.016,.44,.219,.168,"canopy").rotation.z=.78*G(_*4)}je(g,sn,[0,.04,0],[0,2.85,0],.039)}if(s===16||s===40||r==="bazaar"){let g=O(l,-1.01,1.41,.375);D(g,De,0,0,0,.52,.69,.11,"wood");for(let _ of[-1,1]){let m=O(g,.063*_,.112*_,.069+_*.004);m.rotation.z=_*.112,D(m,_===1?St:tt,0,0,0,.32,.39,.016);for(let x=0;x<4;x++)D(m,x?de:$e,0,.096-.049*x,.017,.21-x*.021,.015,.01)}}}function s3(i){let{trim:e,w:t,d:n,num:s,id:r,glass:o,plant:a}=i;if(i.k==="deck"||i.k==="site")return;let c=Oi(s,25)>.5?1:-1,l=O(e,c*t*.24,.085,-n*.5-.075,ye),h=d1[s%13];if(D(l,h,-1.37,1.48,0,.104,2.96,.135),a||o||s%4===1){D(l,o?de:fe,0,.28,.26,2.19,.54,.61,"wood");for(let u of[-1,1])D(l,o?re:Ce,u*.49,.39,.58,.88,.22,.046),D(l,Z,u*.49,.39,.607,.33,.11,.016);for(let u=0;u<4;u++)ct(l,Gn,Ht,(u-1.5)*.53,.76,.23,.71,.56+.21*G(u),.62,"canopy")}else if(["villa","UK","US","DE","NL"].includes(r)||s%4===2){for(let u of[-1,1])W(l,fe,u*.97,1.39,.18,.087,2.76);for(let u=0;u<5;u++){D(l,Ce,0,.57+u*.46,.15,2,.067,.065);for(let f=0;f<4;f++)ct(l,qi,f%2?sn:Ht,.56*f-.85,.57+u*.46+.17*G(f+u),.23,.53,.29,.204,"canopy").rotation.z=ke(u+f),(f+u)%3===0&&au(l,.56*f-.85,.55+u*.46,.32,at)}}else if(s%4===3){Co(l,0,2.54,.24,2.61);for(let u of[-1,1])je(l,fe,[u*1.42,.1,.26],[u*1.42,2.68,.26],.069)}else{R(l,re,0,1.56,.064,1.59,1.04,.166,.067);for(let u=-1;u<=1;u++){let f=O(l,u*.447,1.55,.157);f.rotation.z=G(u+s)*.12,D(f,u?Z:be,0,0,0,.377,.654,.041);for(let d=0;d<5;d++)D(f,d?De:$e,0,.216-d*.091,.025,.232,d?.022:.061,.013)}}}function r3(){for(let[i,e]of[[-187,26],[-182,155],[-168,151],[-179,48],[-127,-98],[-186,35]]){let t=O(Ze(i,e),i,.088,e,.17);for(let n=0;n<4;n++){for(let s=-2;s<=2;s++)D(t,n%2?Ce:fe,s*.254,.146+n*.153,.86,.22,.08,1.35,"wood");for(let s of[-1,1])D(t,De,0,.071+n*.153,.86+s*.43,1.26,.077,.114)}for(let n of[0,1]){let s=O(t,1.37+n*.54,0,.53-1.24*n);for(let r of[.093,1.13])W(s,Ce,0,r,0,1.22,.13);W(s,de,0,.61,0,.926,1);for(let r=0;r<9;r++)Kt(s,n?5723474:pn,0,.22+.099*r,0,.46,.047,!0)}yt(i+1,e,3.93,2.54)}for(let[i,e]of[[-64,-145],[51,-118],[-144,145],[16,57],[6,-60],[115,119]]){let t=O(Ze(i,e),i,.079,e,.15);for(let n=0;n<7;n++)for(let s of n===2||n===5?[-.39,.39]:[0]){let r=O(t,s,0,.79*n);for(let o of[-1,1])D(r,Z,o*.36,0,0,.047,.014,.76),D(r,Z,0,0,o*.36,.76,.014,.042);Kt(r,n%2?re:at,0,.012,0,.153,.024,!0)}for(let n of[-1,1])Mn(t,n*1.27,0,.3,.85)}for(let[i,e]of[[-60,-149],[17,62],[-29,57],[172,-181],[116,-135],[166,12],[49,115],[-174,-151],[146,-81]]){if(ae(e+82)<5)continue;let t=O(Ze(i,e),i,.08,e,.19);for(let n=-1;n<=1;n++){let s=O(t,2.2*n,0,.36*G(n),n*.3);R(s,fe,0,.21,0,2.14,.38,1.39,.145,"wood"),D(s,De,0,.43,0,2.03,.077,1.21);for(let r=-2;r<=2;r++)ct(s,Gn,r%2?sn:Ht,r*.391,.55,.19,.63,.54,.69,"canopy"),au(s,r*.37,.82,.34,n?be:at)}Jh(t,0,-.21,5.8),yt(i,e,5.94,1.67)}for(let i=0;i<17;i++){let e=163+1.65*i,t=-184+2.21*G(i*.57);i%4===1?Jh(Ze(e,t),e,t,5+G(i)):ct(Ze(e,t),Gn,Ht,e,.37,t,2.84,1.34,2.26,"canopy")}}function Hi(i,e,t){return Pn((i-e)/(t-e),0,1)}function En(i,e){let t=Hi(-i,74,93);return 2.28*Hi(-e,72,91)+t*(1.26*Hi(-e,36,44)+3.12*Hi(-e,143,161))+1.78*Hi(e,130,148)+.72*Lt(0,1-ae(i-82)/12)*Hi(e,20,35)*Hi(62-e,0,15)}function o3(i,e){let t=bt(ae(ae(i)-82),ae(i+10),ae(i-(e===1?42:19)));return Hi(t,7,19)*(2.5+1.9*G(i*.078+e)+.57*G(i*.29))}function Wm(i){return 4.2*Hi(12-ae(i),0,6.5)}function Ho(i,e){return En(i,e)+(ae(e-83)<15&&ae(ae(i)-82)<6?.49*ke((e-83)*ye/30):0)}function ol(i,e){return Ho(i,e)+(p.upper&&ae(e+148)<2.12?Wm(i):0)+(typeof fm=="function"?fm(i,e):0)}function Rd(i){i.updateWorldMatrix(!0,!0);for(let e of[...i.children]){if(e.userData.absolute)continue;let{x:t,z:n}=e.position;if(e.userData.street){Rd(e);continue}let s=e.getWorldPosition(new bs),r=En(s.x,s.z);if(e.isMesh&&e.scale.y<.13&&e.position.y<.3&&(e.scale.x>1||e.scale.z>1)&&e.material.userData.style){let o=e.scale.x,a=e.scale.z,c=e.position.y+e.scale.y/2,l=e.localToWorld(new bs(-.5,0,-.5)),h=e.localToWorld(new bs(.5,0,.5));if(bt(l.z,h.z)<-34||Lt(l.z,h.z)>129||Lt(l.x,h.x)>69&&bt(l.x,h.x)<95){let u=function(S,M,A){return[0,...A.map(E=>(E-S)/(M-S)).filter(E=>E>0&&E<1).sort((E,v)=>E-v),1]},f=u(l.x,h.x,[-93,-74,70,82,94,...i.userData.avenue?Array.from({length:96},(S,M)=>M*4-191):[]]),d=u(l.z,h.z,[-161,-143,-91,-72,-44,-36,20,35,47,62,130,148]),g=ae(e.matrixWorld.elements[0])<.01,_=g?d:f,m=g?f:d,x=new xs(1,1,_.length-1,m.length-1).rotateX(-ye/2),y=x.attributes.position;for(let S=0;S<y.count;S++){y.setXYZ(S,_[S%_.length]-.5,0,m[Math.floor(S/_.length)]-.5);let M=new bs().fromBufferAttribute(y,S).applyMatrix4(e.matrixWorld);if(i.userData.avenue){let A=Cd(M.x,i.userData.avenue);y.setZ(S,y.getZ(S)+A/a),M.z+=A}y.setY(S,En(M.x,M.z))}x.computeVertexNormals(),e.scale.y=1,e.position.y=c,e.geometry=x;continue}}e.position.y+=r}}function Cd(i,e){return(e===140?1.86:1.48)*G(i*.078)*G(i*ye/82)**2}function a3(i){for(let[e,t]of[[-62,260],[133,70]])D(i,15191977,0,-.03,e,384,.078,t,"paving");D(i,4233117,0,-.68,83,3900,.58,3900,"water");for(let e of[-1,1])for(let t=-192;t<192;t++){let n=e>0?98:68,s=o3(t+.5,e),r=n-e*s;D(i,12033664,t+.5,-.42,n-e*(s/2-.08),1.04,.87,s+.44,"brick"),s>1.1?(D(i,9547110,t+.5,.034,r+e*s*.5,1.04,.027,s,"grass"),Wn()<.55&&ct(i,Gn,dn([Ht,sn,11450967]),t,.12,r,1.7,.53+Wn(),1.38,"canopy"),Wn()<.38&&ct(i,Yi,13088148,t,-.36,r-e*.75,1.3,.63,1.5)):t%5===0&&W(i,De,t,.02,n,.32,.88)}}function l3(){let i=O(ot);for(let e of[-1,1])for(let t of[-1,1]){let n=new xs(334,336,94,88).rotateX(-ye/2),s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r)+t*167,a=s.getZ(r)+(e>0?266:-100),c=Lt(ae(o)-192,a-168,-192-a),l=.8*G(o*.063+a*.046)+.53*ke(a*.147-o*.07)+.29*G(o*.21-a*.13),h=c-30-15*l-14*G(a*.04),u=En(o,a)-.19;c<0?u-=.041:u+=Hi(c,1,21)*(2.2+2.5*l+Lt(0,-a-137)*.11+Lt(0,o-195)*.08)-Lt(0,h)*.74,s.setXYZ(r,o,u,a)}n.computeVertexNormals(),ct(i,n,10007914,0,0,0,1,1,1,"grass")}for(let e=0;e<2500;e++){let t=ln(233),n=ln(220)-11,s=Lt(ae(t)-192,n-168,-192-n);if(s<3||s>30||ae(n-83)<21||ae(ae(t)-82)<7||bt(ae(n),ae(n+82),ae(n-140),ae(n-42))<7)continue;let r=En(t,n),o=Wn()*6;ct(i,Gn,dn([7379038,9746276,6459753,11912818]),t,r-.8,n,7+o,7+Wn()*14,6+o,"canopy")}cn(i)}function c3(){let i=O(ot,0,En(0,-148),-148);for(let e of[-1,1]){for(let n=0;n<24;n++){let s=12-(n+.5)*6.5/24,r=(n+1)*.175;D(i,n%3?13677460:tt,s*e,r/2,0,.276,r,3.82,"paving");for(let o of[-1,1])D(i,Z,s*e,r+.13,o*1.9,.28,.32,.2)}for(let n of[-1,1]){je(i,re,[12*e,1,n*1.86],[5.5*e,5.2,n*1.86],.11);for(let s of[6,8,10,11.9])W(i,re,s*e,Wm(s)+.52,n*1.86,.09,1.09);D(i,Ce,4.89*e,2,n*1.44,.46,4,.53,"wood")}let t=O(i,e*6,0,-3.12);R(t,re,0,2.72,0,2.34,5.44,2.34,.22);for(let n of[0,4.2])R(t,re,0,5.75,0,2.34,1,2.34),D(t,xt,0,n+1.04,1.18,1.57,2,.12,"glass"),W(t,Z,0,n+1.04,1.26,.055,2);R(t,Z,0,6.34,0,2.59,.24,2.6),yt(6*e,-151.12,2.35,2.32),Zt(4*e,-151,"\u4E58\u5347\u964D\u68AF\u4E0A\u6652\u53F0",()=>Id(!0,e),1.73),yt(8.8*e,-148,6.45,3.77)}R(i,Z,0,4.01,0,11.16,.4,4,.09);for(let e of[-1,1]){for(let t=-5;t<=5;t++)W(i,re,t,4.7,1.86*e,.089,1);R(i,re,0,5.19,e*1.86,11,.122,.15);for(let t=-4;t<=4;t+=2)Mn(i,t,4.2,1.51*e,1.16)}for(let e of[-3.4,3.4])W(i,fe,e,5.73,-1.71,.12,3.2);je(i,De,[-3.4,7.25,-1.71],[3.4,7.25,-1.71],.04);for(let e=-3;e<=3;e++)D(i,[re,rn,tt,tn][(e+4)%4],e,6.66,-1.71,.86,1.14,.055,"felt");cn(i),Xm=i}var Xm;function Id(i,e){Ui(),Dn=!1,p.upper=i,as(e*4,i?-148:-151),me(i?"\u6652\u84DD\u5ECA \xB7 \u6CBF\u4E1C\u897F\u4E24\u7AEF\u4E0B\u9636":"\u56DE\u5230\u677E\u5EAD\u5317\u8857"),Sn()}function qm(i,e,t){return p.inRoom||p.layer||Ot||Dn?!1:p.upper?ae(e+148)<1.69&&ae(i)<12.6:ae(e+148)<1.6&&ae(i)>11.45&&ae(i)<12.6&&ae(p.x)>=11.45}var wi=window.atlas,h3=[],Uo=[ot,...[-5.6,-11.15,-3.6,-4.68].map(i=>O(wn,0,i,0))],ws=[0,-5.6,-11.15,-3.6,-4.68],Ym=["\u8DEF\u9762","M1 \xB7 \u6F6E\u95E8\u7AD9\u5385","M1 \xB7 \u7AD9\u53F0","B1 \xB7 \u5355\u8F66\u5E93","\u84C4\u6C34\u5ECA"],Bh=O(wn),vn=!1,Je=null,al=-1,Pd,Zm=0,$m=0,Ro=new Map,Zs=[],Fo=new Map;function Ze(i,e){let t=Math.floor(i/32),n=Math.floor(e/32),s=t+","+n;return Ro.has(s)||Ro.set(s,{x:t*32+16,z:n*32+16,p:O(ot)}),Ro.get(s).p}function cn(i){i.updateWorldMatrix(!0,!0),Vm(i),i.traverse(e=>{e.isMesh&&(e.frustumCulled=!0)})}function u3(i){i.removeFromParent(),i.traverse(e=>{if(e.isMesh){if(e.material.vertexColors)e.geometry.dispose(),e.material.dispose();else if(e.material.map&&e.material!==Om)e.material.map.dispose(),e.material.dispose();else if(!e.material.userData.style){let t=$h.indexOf(e.material);t>=0&&$h.splice(t,1),e.material.dispose()}}})}function f3(i,e){return p.layer?ws[p.layer]:Ho(i,e)}var D=(i,e,t,n,s,r,o,a,c="clay")=>R(i,e,t,n,s,r,o,a,0,c);function Jm(i,e,t,n,s,r,o,a,c="",l=0,h="",u){let f=O(ot,t,En(t,n),n,l),d={id:i,k:e,x:t,z:n,w:s,d:r,n:o,num:a,title:c,rot:l,key:h,paint:u,o:f,h:["mill","shed","hall"].includes(e)?7.3:3.23*o,dx:t+(r/2+1.08)*G(l),dz:n+(r/2+1.08)*ke(l)};h&&Fo.set(h,d),Zs.push(d),e==="deck"?yt(t,n,s*.25,r*.8):e!=="site"&&yt(t,n,ae(G(l))>.71?r:s,ae(G(l))>.71?s:r),p3(d),x3(d),n3(d),cn(f)}function Km(i,e,t,n,s){let r=bn.position,o=r.x-i,a=r.z-e,c=Tt||vn||ni&&r.y>92,l=[],h=(u,f)=>gt(u-i,f-e);for(let u of Ro.values())u.p.visible=c||h(u.x,u.z)<(s||ni?148:85);for(let u of Zs){let f=Lt(ae(u.x-i)-u.w/2,ae(u.z-e)-u.d/2),d=!!c||f<(s||ni?168:92);if(d&&!s&&!c&&!ni&&!p.inRoom&&!p.layer&&f<50)for(let _=.035;_<=1;_+=.03){let m=i+_*o-u.x,x=e+_*a-u.z;if(ae(m*ke(u.rot)-x*G(u.rot))<u.w/2+.2&&ae(m*G(u.rot)+x*ke(u.rot))<u.d/2+.55&&t+n*_<u.o.position.y+u.h+1.9){d=!1;break}}u.k==="site"&&!(p.mask&4)&&(d=!1),d!==u.o.visible&&(u.o.visible=d,f<35&&(ui=!0)),!c&&!p.inRoom&&!p.layer&&f<[14,23,35][p.quality]&&!u.trim&&l.push([f,u]),u.trim&&(u.trim.visible=d&&!c,f>48&&!c&&!p.inRoom&&(u3(u.trim),u.trim=null,$m++))}if(l.length){let u=l.sort((d,g)=>d[0]-g[0])[0][1],f=Ys;Ys=103+u.num*317,u.trim=O(ot,u.x,En(u.x,u.z),u.z,u.rot),m3(u),_3(u),i3(u),s3(u),cn(u.trim),u.trim.visible=u.o.visible,Zm++,Ys=f,ui=!0}}var d3={CN:[Z,tt],US:[9682871],JP:[Z,11909292,15516566],FR:[16770751],UK:[12543570,14056276,11754051],NL:[12145976,15907948,4947849,12544336,9347975],SG:[10144962,16762498,Z],ES:[15901816,tt,15381350],DE:[Ce,16177041,9155990],works:[9547442,13996640],lane:[tt,12830109,14061161,9746611,16764815],mill:[12281936,13336920],court:[14402182,12760480,15309170],commons:[tn,tt,Z],heights:[Z,12114131],bazaar:[at,16761201,10076066,15111264],bank:[9749960,9810622],west:[11913402,13269840],villa:[St,tt],east:[13022110,15578498],yards:[13399123,9878202],strand:[8894123,15836255,15042153],clinic:[Z,tn]};function um(i,e,t,n,s,r){let o=O(i,e,t,n);o.rotation.x=.24,R(o,Z,0,0,0,s,.17,r,.06),D(o,rn,0,.102,0,s-.17,.044,r-.17);for(let a=1;a<s;a++)D(o,tn,a-s/2,.14,0,.035,.02,r-.2);for(let a=1;a<r;a++)D(o,tn,0,.14,a-r/2,s-.2,.02,.03)}function p3(i){let{id:e,k:t,w:n,d:s,n:r,num:o,h:a,o:c}=i,l=s/2,h=i.c=i.paint??dn(d3[e]),u=i.accent=dn([re,Lm,$e,sn,rn,fe]),f=i.plant=["mill","shed","hall"].includes(t),d=i.glass=["glass","tower","library","office","clinic"].includes(t),g=["mill","UK","NL","west","yards"].includes(e)?"brick":["DE","US","JP"].includes(e)?"wood":"plaster";if(t==="site"){i.empty=O(ot,i.x,0,i.z);let m=i.empty;for(let x=-2;x<=2;x++)for(let y of[-7,7])D(m,11966581,x*7,2,y,.6,4,.6);D(m,Ce,0,4,0,30,.35,16),D(m,re,0,1,11,34,2,.2),en(m,"\u4E07\u8BED\u8857  /  \u4F4F\u5B85\u66F4\u65B0\u5DE5\u5730",0,1.2,11.2,6,.75);for(let x of[0,2,4,6,8,10,12,14])R(m,be,10,x+1,0,1,2.04,1),D(m,de,10,x,0,1.2,.14,1.2);R(m,be,1,16,0,29,.65,1.34),je(m,de,[-12,16,0],[-12,8,0],.1),cn(m)}En(i.x,i.z)&&D(c,10190953,0,-.48,0,n,1.08,s,"brick");let _=t==="deck"?3.12:0;if(R(c,h,0,(a+_)/2,0,n,a-_,s,d?.67:.145,g),_){for(let m=-n/2+.8;m<n/2;m+=4)for(let x of[-1,1])R(c,Z,m,1.6,x*(l-.8),.55,3.2,.55,.12);R(c,re,0,1.6,0,n*.25,3.2,s*.8)}if(R(c,Z,0,a,0,n+.59,.36,s+.61,.156),R(c,d?xt:10319451,0,a+.22,0,n+.24,.19,s+.3,.072),f){let m=Math.ceil(n/8),x=n/m;for(let y=0;y<m;y++){let S=(y+.5)*x-n/2;R(c,e==="mill"?pn:xt,S,a+1,0,x+.1,.36,s+.6,.1).rotation.z=.26,D(c,re,S+x*.46,a+.74,0,.23,1.43,s,"glass");for(let M of[-1,1])D(c,Z,S-x/2,a*.5,M*l,.34,a,.39)}for(let y of[-1,1]){let S=O(c,y*n*.28,0,l);D(S,de,0,2.1,0,4.6,4.2,.24);for(let M=0;M<11;M++)D(S,y>0?re:fe,0,.22+M*.37,.19,4.38,.34,.1);R(S,Ce,0,4.36,.59,5.4,.21,1.8)}}else if(["US","JP","UK","DE","villa"].includes(e)){let m=e==="UK"?1.46:e==="villa"?1.8:2.21;if(Ur(c,0,a+.15,0,n,s,m,h,e==="JP"?de:e==="UK"?rn:e==="villa"?12088153:pn),cm(c,-n*.31,a+m+.37,-l*.59),["DE","US"].includes(e)){let x=O(c,n*.22,a+m*.67+1,0,-ye/2);um(x,0,0,0,s*.66,n*.37)}e==="US"&&Ur(c,-n*.18,a+.28,l-.83,n*.49,3.14,1.64,h,rn)}else if(e==="NL"){Ur(c,0,a,0,n,s,2.97,h,pn);for(let m of[-1,1])for(let x=0;x<4;x++){let y=n*(1-x*.208);D(c,h,0,a+.47+.83*x,m*(l+.47),y,.92,.23,"brick"),R(c,Z,0,a+.92+.83*x,m*(l+.47),y+.27,.18,.43)}}else if(e==="FR"){R(c,rn,0,a+1.26,0,n,2.45,s,.46),R(c,de,0,a+2.4,0,n-.69,.25,s-.63);for(let m=-n/2+1.6;m<n/2-1;m+=3.1)R(c,Z,m,a+1.17,l,1.49,1.96,.71,.21),D(c,re,m,a+1.21,l+.36,1.13,1.57,.11,"glass"),R(c,de,m,a+2.1,l,1.76,.25,1.02);for(let m of[-1,1])cm(c,m*n*.38,a+3,-l*.64)}else if(R(c,d?xt:tt,-n*.21,a+.95,-l*.31,n*.34,1.73,s*.46,.32),d){for(let m of[-1,1])R(c,Z,m*n*.447,a*.52,0,n*.064,a*1.04,s+.41,.6);t==="glass"&&W(c,de,0,a+2.7,0,.46,6,.29)}else o%3===0||t==="coop"?um(c,n*.18,a+1.12,1,n*.43,s*.39):(W(c,xt,n*.3,a+1,0,1.78,1.52),W(c,Z,n*.3,a+1.8,0,1.93,.15));for(let m=0;m<4;m++){let x=O(c,0,0,0,m*ye/2),y=m%2?s:n,S=(m%2?n:s)/2,M=Math.max(2,Math.round(y/(d?3.7:3.04))),A=y/M;for(let E=_?1:0;E<r;E++){let v=f?5.61:E*3.23+1.65;if(d){if(R(x,o%2?5605273:4814976,0,v,S,y-.33,2.6,.18,.08,"glass"),D(x,E%4?Z:Ce,0,v-1.4,S,y+.23,.26,.66),!E)for(let b=1;b<M;b++)D(x,Z,b*A-y/2,a/2,S+.13,.18,a,.29);continue}if(E&&["SG","lane","east","FR","ES","CN","US"].includes(e)&&D(x,e==="US"?St:Z,0,v-1.38,S,y+.14,.19,.33),!(!m&&!E&&!f&&y<11)){if(!m&&!E&&!f&&y>=11){for(let b of[-1,1])for(let U=4;U<y/2-1;U+=3)D(x,Z,U*b,1.52,S,2.36,2.42,.23),D(x,xt,U*b,1.51,S+.16,2.12,2.14,.083,"glass");continue}for(let b=0;b<M;b++){let U=(b+.5)*A-y/2,N=A*(f?.82:e==="FR"?.49:.59),C=e==="FR"?2.21:1.46+.44*Oi(o,m),I=(o*31+b*7+E*19+m*5)%11;if(!f&&I<4){D(x,[tt,10471083,13402469,8886194][I],U,v+.13,S+.22,N*.91,C*.76,.08,"felt");for(let L of[-1,1])D(x,Z,U+L*N*.34,v+.13,S+.27,.058,C*.71,.035)}let B=e==="UK"&&!m?.44:0;if(D(x,Z,U,v,S,N+.21,C+.27,.19+B*2),D(x,dn([4285814,6460309,4289668,5801368]),U,v,S+.134+B,N,C,.105,"glass"),!f&&(!m||m===2)&&I%3!==0&&(D(x,I%2?De:St,U,v-C*.5-.098,S+.213+B,N+.38,.123,.41),I===6||I===4))for(let L of[-1,1])D(x,u,U+L*N*.49,v,S+.22+B,.17,C,.09);if(D(x,Z,U,v,S+.207+B,.084,C,.08),(b+E+o)%3===0&&!f&&D(x,u,U,v+C*.334,S+B+.24,N,.35,.09),!m&&!f&&["SG","CN","ES","FR","east","west","lane","bazaar","court","commons","strand","villa"].includes(e)&&(e==="FR"||(b+E+o)%3)){D(x,Z,U,v-1.07,S+.39,A-.17,.2,1.14),D(x,u,U,v-.32,S+.89,A-.19,.12,.14);for(let L=-2;L<=2;L++)D(x,u,U+L*A*.21,v-.71,S+.89,.072,.76,.08);(b+E)%3===0&&D(x,dn([Z,at,xt,be]),U+.19,v-.44,S+1,.84,.87,.1,"felt")}else if(e==="ES")for(let L of[-1,1])D(x,re,U+L*N*.61,v,S+.13,.34,C,.14,"wood")}}}}if(n<11&&!f&&!_&&!d)for(let m of[-1,1])D(c,re,m*n*.31,1.5,l,.34*n,1.7,.15,"glass");if(t==="clinic"){let m=O(c,-n*.34,a+.6,l+.49);R(m,re,0,.28,0,3.31,3.31,.32,.28);for(let x=0;x<2;x++)R(m,Z,0,.28,.21,x?.69:2.34,x?2.34:.69,.16,.067)}if(t==="school"){let m=O(c,0,a+.57,l);R(m,$e,0,0,0,3.72,2.39,.51,.16),W(m,Z,0,.26,.36,2.11,.19).rotation.x=ye/2,je(m,De,[0,.26,.54],[-.52,.72,.54],.11),je(m,De,[0,.26,.54],[0,1.02,.54],.084)}if(i.id==="heights"&&o%2===0)for(let m of[-1,1])for(let x=1;x<r;x+=2)R(c,Z,m*n*.38,3.23*x,l+.43,4.81,.39,1.5,.18);if(t==="coop"||t==="library")for(let m=0;m<7;m++)ct(c,Gn,m%2?Ht:sn,n*(m/9-.29),a+.71,-l*.72,2.94,1.39,2.01,"canopy");(i.title||i.key)&&R(c,u,0,2.93,l+.48,bt(n-.24,7),.24,1.48,.11)}function m3(i){let{id:e,k:t,n,w:s,d:r,title:o,num:a,plant:c,glass:l,accent:h}=i,u=i.trim,f=t==="deck"?r*.4:r/2,d=O(u,0,0,f),g=o&&!["lane","SG","US","JP","villa","north","east","court","commons","west","strand","studio","CN","guest","floral","music"].includes(i.key);if(ru(d,0,.12,h,i.key==="lane"?"16":String(a+1)),(o||{JP:"\u3053\u3082\u308C\u3073",US:"Cedar Lane",floral:"12 \u53F7\u82B1\u623F"}[i.key]||i.key)&&en(d,(o||{JP:"\u3053\u3082\u308C\u3073",US:"Cedar Lane",floral:"12 \u53F7\u82B1\u623F"}[i.key]||i.key)+"  "+(i.key&&Vt.some(_=>_[1]===i.dx)?"\u25C6":""),0,3.39,.77,bt(6.7,s-.45),.81,["#2c6659","#894339","#315968","#996431"][a%4]),t!=="deck"){g&&e!=="NL"&&e!=="FR"&&Vo(d,0,2.87,.6,bt(6.4,s-.59),a%2?$e:re),(e==="FR"||e==="NL")&&(R(d,e==="NL"?re:sn,0,2.73,.67,bt(s-.28,6.8),.15,1.37,.06).rotation.x=.17,D(d,Z,0,2.54,1.32,bt(s-.28,6.8),.091,.12)),!o&&!g&&!c&&!l&&!i.key&&e!=="US"&&e!=="villa"&&Ur(d,0,2.69,.68,2.09,1,.66,Z,h);for(let _ of[-1,1]){if(Mn(d,_*1.69,.07,.67,.55+Wn()*.37),!c&&s>5.1){let m=_*s*.32;if(su(d,m,1.56,.14,bt(3.5,s*.33),1.76,h,g?2:3),e==="JP"||e==="DE")for(let x=0;x<6;x++)D(d,fe,m-.64+x*.25,1.53,.38,.069,1.91,.09,"wood");if(g){R(d,Ce,m,.49,.51,1.94,.75,.71,.053,"wood");for(let x=-3;x<=3;x++)for(let y=0;y<2;y++)z(d,dn([at,$e,be,Ht,tt]),m+x*.241,.99+y*.141,.72-y*.208,.267,.243,.269)}else(e==="UK"||e==="NL")&&ed(d,m,3.94,.81,1.64)}if(!c&&!l){D(d,Z,_*(s*.5-.22),i.h/2,.21,.109,i.h,.137);for(let m=1;m<bt(4,n);m++)(m+_+a)%2===0?ed(d,_*s*.26,m*3.23+.89,1,1.56):(e==="lane"||e==="CN")&&(R(d,Z,_*s*.35,m*3.23+.5,.42,.87,.64,.53,.077),W(d,de,_*s*.35,m*3.23+.5,.701,.47,.071).rotation.x=ye/2)}}if(e==="US"||e==="villa"){R(d,Ce,0,.12,1.22,s*.72,.28,2.65,.092,"wood");for(let _ of[-1,1])W(d,Z,_*s*.3,1.51,2.2,.21,2.96);R(d,xt,0,2.97,1.22,s*.73,.26,2.75,.11)}}}var Xs=!1;function g3(i,e,t,n){D(i,10978141,0,.67,0,e-.16,.14,2.28,"wood");for(let s of[-1,1]){R(i,Z,0,2.73,1.16*s,e-.21,.36,.125),R(i,t,0,1,1.16*s,e,.72,.126),je(i,Ce,[-e*.41,2.61,.53*s],[e*.41,2.61,.53*s],.067);for(let r=-Math.floor(e/2)+1;r<=Math.floor(e/2)-1;r++)if(r&&(D(i,Z,r,1.97,1.17*s,.109,1.55,.144),Kt(i,be,r,2.43,s*.53,.112,.024),!(ae(r)<2||ae(r)>e/2-.65)&&(R(i,t,r,1.04,s*.84,.95,.26,.6,.086),R(i,3302773,r,1.42,s*1.07,.95,.92,.16,.082),(r+s*3)%3===1||r===-2&&s===1))){let o=Or(i,(r+11)%10);ut(o,r,.73,s*.82),o.rotation.y=s>0?ye:0,o.scale.setScalar(.91),o.act(2,0,.02,"sit")}for(let r of[-1,1])W(i,be,r*1.31,1.66,.57*s,.068,1.92);D(i,Z,(e/2-.12)*s,1.76,0,.15,2.12,2.31)}D(i,tt,0,2.76,0,e-.18,.12,2.19);for(let s of[-1,1])D(i,St,0,2.68,.52*s,e*.81,.05,.21)}function x3(i){let{o:e,w:t,d:n,h:s,n:r,id:o,k:a,accent:c,num:l,glass:h,plant:u}=i,f=n/2;if(u){for(let d of[-1,1]){let g=O(e,d*t*.35,0,f+.51);for(let _=0;_<3;_++)D(g,_===1?be:de,0,.3+_*.46,0,.2,.47,.2);D(g,re,0,3.37,0,3.45,.2,1.51)}for(let d=-t/2+2;d<t/2;d+=5)D(e,8406584,d,s*.46,-f,.36,s,.47)}else if(h)if(o==="bank")for(let d=-t/2+2;d<t/2;d+=4.1)D(e,14007694,d,s*.51,f+.45,.34,s*1.02,.92);else for(let d=3;d<r;d+=4){D(e,Z,0,d*3.23,f,t+1,.41,2.9);for(let g=-t/2+1;g<t/2;g+=3.5)ct(e,Gn,Ht,g,d*3.23+.52,f+.87,3.6,1.28,1.22,"canopy")}else{for(let d of[1,-1]){let g=O(e,0,0,0,d===1?0:ye),_=t*.5-.32;D(g,6903364,-_,s*.5,f+.19,.146,s,.18),D(g,c,0,s-.22,f+.25,t+.25,.15,.21);for(let m=1;m<r;m++){let x=m*3.23;if((l+m)%3===1&&o!=="FR"){let y=(l%2?1:-1)*t*.22;D(g,c,y,x+2.64,f+.41,2.6,.12,1.02).rotation.x=.16;for(let S=-1;S<=1;S++)D(g,Z,y+.63*S,x+2.72,f+.41,.22,.029,1).rotation.x=.16}if(d<0&&(m+l)%2===0&&["west","east","lane","court","strand","CN","commons"].includes(o)){D(g,De,0,x+2.27,f+.64,4.13,.066,.07);for(let y=-2;y<=2;y++)D(g,[at,tt,xt,tn,Z][(y+l+2)%5],y*.78,x+1.86,f+.64,.61,.84,.06,"felt");for(let y of[-2,2])D(g,De,y,x+2.27,f+.32,.05,.07,.68)}}}if(["east","west","SG","lane","commons","court","strand","clinic","bazaar"].includes(o)){let d=O(e,-t*.21,s+1.92,-n*.155);for(let g=0;g<4;g++)D(d,fe,0,.11+g*.15,0,t*.33,.075,n*.42,"wood");for(let g=0;g<5;g++)D(d,re,t*.07*(g-2),.37,n*.211,.067,1,.1);if(l%2){for(let g=0;g<4;g++)D(e,De,(g%2?1:-1)*t*.32,s+1,(g<2?.25:.41)*n,.11,1.61,.11);D(e,Z,0,s+1.8,n*.33,t*.7,.16,n*.24);for(let g=-3;g<=3;g++)ct(e,Gn,g%2?sn:Ht,g*t*.085,s+.74,.38*n,t*.114,.91,1.31,"canopy")}}}}function bi(i,e,t,n,s,r=0){let o=O(i,e,t,n);D(o,De,0,.058,0,1,.11,.68);for(let a of[-1,1]){for(let c=0;c<2;c++)D(o,Ce,0,.11+.15*c,a*.325,1,.115,.06,"wood");D(o,fe,a*.48,.19,0,.075,.31,.65)}for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){let l=.33+Wn()*.1;r?D(o,dn([tt,at,tn,xt]),.29*a,l,.19*c,.251,.27+Wn()*.4,.127,"felt").rotation.z=.12*a:ct(o,Yi,qt(s,.8+Wn()*.32),.29*a,l,.19*c,.32,.29,.26)}}function Co(i,e,t,n,s){let r=O(i,e,t,n);je(r,fe,[-1.56,0,0],[1.56,0,0],.04);for(let o=0;o<5;o++){let a=(o-2)*.583;D(r,[tt,rn,St,tn,at][(o+s)%5],a,-.34,.03,.48,.72,.036,"felt").rotation.z=.036*(o-2);for(let c of[-1,1])D(r,Ce,a+c*.14,-.03,.052,.038,.135,.036)}}function _3(i){let{id:e,num:t,trim:n,w:s,d:r,n:o,h:a,accent:c}=i,l=O(n,0,0,r/2),h=s*.39;if(!i.plant&&!i.glass&&(R(l,t%2?re:$e,.98,1.19,.28,.36,.43,.23,.07),D(l,de,.98,1.28,.41,.27,.04,.034),z(l,be,.31,1,.26,.115),(t%2||e==="lane")&&Nn(l,-1,2.05,.42,.23)),e==="lane"){if(t===16){Vo(l,0,2.72,.29,5.68,re),Co(l,2.35,4.69,1.14,1);for(let u of[-1,1]){let f=u===1;R(l,fe,2.76*u,.37,.53,1.26,.71,.67,.051,"wood"),bi(l,2.76*u,.72,.53,at,f),Nn(l,2.61*u,2.13,.7,.47)}for(let u=0;u<4;u++)D(l,[$e,re,be,tn][u],-1.3+u*.31,1.64,.34,.23,.33,.03)}else if(t%3){let u=(t%2?1:-1)*h;bi(l,u,.065,.47,dn([be,at,Ht])),o>1&&Co(l,0,5.18,1.14,t),R(l,Z,-u,.61,.53,.83,1.13,.84,.11),W(l,xt,-u,.62,.99,.62,.071).rotation.x=ye/2,D(l,re,-u,1.035,.98,.53,.145,.06)}}if(e==="UK"){let u=O(l,1.79,0,2.48);for(let f=-4;f<=4;f++)W(u,de,f*.247,.48,0,.047,.95);D(u,de,0,.9,0,2.11,.075,.08);for(let f of[-1,1])R(u,pn,f*1.09,.54,0,.32,1.05,.34,.035,"brick");for(let f=0;f<3;f++)Mn(u,(f-1)*.59,.06,-.57,.44+Wn()*.19,t%2?xt:Ce);R(l,Z,0,2.57,.48,2.2,.18,1)}if(e==="NL"){D(n,De,0,a+1.15,-r/2-.68,.17,.19,1.57),je(n,De,[0,a+1.16,-r/2-1.33],[0,a+.32,-r/2-1.33],.05),Kt(n,de,0,a+.26,-r/2-1.33,.14,.034);for(let u of[-1,1])D(l,Z,u*s*.4,1.58,.21,.16,3.16,.23)}if(e==="FR"){for(let u=1;u<o;u++){D(l,de,0,u*3.23+.96,.92,s-.15,.093,.13);for(let f of[-1,1])for(let d=0;d<3;d++){let g=(3+d*1.23)*f;Kt(l,de,g,u*3.23+.66,.947,.244,.026),D(l,de,g,u*3.23+.67,.93,.054,.57,.093)}}for(let u=1;u<o;u++)for(let f=-3;f<=3;f++)Kt(l,de,f*.42,u*3.23+.84,1,.17,.025)}if(i.plant||e==="yards"){for(let u=0;u<5;u++)D(l,Ce,-h,.14+u*.146,.87,2,.09,1.22,"wood"),D(l,fe,-h,.21+u*.146,.87,1.53,.07,.98);for(let u of[-1,1])D(l,de,h+u*.36,2.68,.38,.082,5.36,.12);for(let u=0;u<14;u++)D(l,re,h,.28+u*.37,.38,.8,.065,.12)}else if(["east","west","court","CN","strand","commons","bazaar"].includes(e)){for(let u=0;u<3;u++)for(let f=0;f<4;f++){let d=h-.54+f*.36;D(l,u%2?re:Z,d,.76+.31*u,.41,.33,.289,.46),D(l,De,d,.79+.31*u,.65,.18,.036,.035)}o>1&&Co(l,0,4.9,1.12,t)}}function Ni(i,e,t=5,n=!1){Jh(Ze(i,e),i,e,t,n),yt(i,e,.36,.36)}function Si(i,e,t,n,s=6){let r=Ze(i,e);R(r,11782254,i,.027,e,t,.087,n,.04,"grass");for(let o=0;o<s;o++){let a=i+ln(t*.46),c=e+ln(n*.46);ct(r,Gn,dn([Ht,9614662,7840340]),a,.196,c,1.2,.59,.81,"canopy");for(let l=0;l<3;l++)z(r,dn([Z,at,be]),a+ln(.42),.46+ln(.07),c+ln(.22),.18)}}function id(i,e,t=$e){let n=Ze(i,e);R(n,t,i,1.13,e,1.45,2.2,.68,.13),D(n,Z,i,1.59,e+.35,1.23,.96,.1);for(let s=-2;s<=2;s++)for(let r of[0,1])W(n,dn([re,$e,be]),i+s*.221,1.42+r*.38,e+.419,.14,.28);D(n,de,i,.42,e+.35,1,.33,.07),yt(i,e,1.45,.71)}function Io(i,e,t,n,s=re,r=6,o=22){let a=Ze(i,e),c=O(a,i,0,e);for(let l of[-1,1])W(c,fe,l*1.45,1.39,0,.115,2.67);R(c,Ce,0,.54,0,3,1.04,1,.09,"wood"),Vo(c,0,2.88,-.68,3.56,s),en(c,t,0,1,.57,2.29,.53);for(let l=-4;l<=4;l++)for(let h=0;h<3;h++)z(c,[at,be,Ht][(l+6)%3],l*.302,1.24+h*.06,.29-h*.29,.34);yt(i,e,3,1.08),Zt(i,e+1,t,()=>vl(t,r,o,...n),2.07)}function zh(i,e){let t=Ze(i,e);W(t,$e,i,.72,e,.61,1.34),z(t,$e,i,1.39,e,.7,.35,.7),D(t,Z,i,1.17,e+.28,.46,.24,.085),D(t,de,i,1.17,e+.33,.36,.082,.028),Zt(i,e,"\u5BC4\u660E\u4FE1\u7247",oM,1.79)}function y3(){let i=110;function e(n,s,r,o,a,c,l="",h=0,u="",f="home"){Jm(n,f,s,r,o,a,c,i++,l,h,u)}e("CN",-17.5,-21,18.8,10.8,7,"\u68A7\u6850\u91CC",0,"CN");let t=Ze(-18,-9);for(let n of[-26,-10])Si(n,-11,3.5,6),Oh(t,n,-11,5.1,1);for(let n of[-20,-15])R(t,pn,n,1.37,-8,1,2.74,1,.11,"brick");R(t,fe,-17.5,2.84,-8,7,.28,1.52),en(t,"\u68A7\u6850\u91CC  \xB7  \u90BB\u91CC\u98DF\u5802",-17.5,2.72,-7.21,4,.62),id(-13,-13,be),Io(-22.5,-12,"\u5F04\u5802\u65E9\u996D",[["\u8471\u6CB9\u997C",4],["\u6C64\u9762",8]],$e,5,14),e("US",19,15.3,10.2,10,2,"",-ye/2,"US"),Si(10.1,16.5,5.4,16,3),Si(26,17,3.6,20),td(Ze(16,27),9,27,18),t=Ze(22,23),R(t,tn,21,1.58,23.44,6,3.14,5.47),Ur(t,21,3.11,23.44,6,5.6,1.32,tn,rn),yt(21,23.44,6,5.47);for(let n=0;n<8;n++)D(t,Z,17.97,.22+n*.32,23.44,.13,.29,4);wd(t,14,23.3),W(t,de,9,25*.064,25,.13,3.2),R(t,St,9,3.07,25,1.5,1,.12),Kt(t,$e,9,2.71,24.6,.39,.052,!0),zh(8.1,12.1),Ni(11,10);for(let n=0;n<3;n++)e("JP",-16.5,10.45+n*6.26,5.35,11,n===0?2:3,["\u5C0F\u753A\u4FBF\u5F53","","\u7EB8\u4F1E\u5C4B"][n],ye/2,n===1?"JP":"");for(let n of[9,24])W(Ze(-8,n),De,-8,3.5,n,.2,7);for(let n of[0,1,2])for(let s=0;s<10;s++){let r=o=>[-8+n*.21,6.42-.61*G(ye*o/10),9+o*1.5];je(Ze(-8,12),de,r(s),r(s+1),.029)}id(-9.62,20.5),Zt(-9.62,21.5,"\u81EA\u8CA9\u6A5F",()=>zd("\u67DA\u5B50",3,0,24)),e("FR",17.7,-15.4,19.6,11.6,5,"Fleurs  \xB7  \u82B1\u820D",0,"blooms"),e("FR",13,-24.35,9.94,6.21,5,"Pain",ye/2),nd(Ze(22,-7),23,-7.34),Oh(Ze(10,-7),10,-7.1,4.7);for(let n=0;n<6;n++){let s=-68.5+n*6.28;e("UK",s,-17,6.02,11.6,n===5?3:2,n===0?"The Reed \xB7 \u9EA6\u7A57":"",0,n===0?"pub":""),Si(s-1.93,-9.3,1.96,3.3,2),n%2&&Ni(s-2,-9,3.55)}for(let n=0;n<6;n++)for(let s of[-1,1]){let r=(35+n*6.5)*s;e("NL",r,59.46,5.92,8.6,3+n%3,n===2?"Koffie":"",ye,n===2?"quay"+s:""),Si(r-1.2,65.7,1.6,1.37,2),n%2&&Ni(r+1,66,3.99)}for(let n of[-55,-22]){e("SG",n,-53,28,12,8,"\u8857\u574A\u5BA2\u5385",0,n===-22?"SG":"floral","deck"),e("SG",n,-68,26,8,6,"",0,"","deck");for(let s of[-11,-6,8])Ni(n+s,-44,5.88,!0)}for(let n=0;n<9;n++)W(Ze(-38,-61),St,-68+7*n,1.4,-61,.24,2.8);R(Ze(-38,-61),xt,-40,2.87,-61,58,.3,2.7),Io(-45,-46,"Kopi \xB7 \u98DF\u9601",[["\u5357\u98CE\u5496\u5561",12],["\u6C64\u9762",8]],$e),e("ES",51,-67,35,9,5,"Patio");for(let n of[-1,1])e("ES",51+n*16.3,-50,22,8,5,"",-n*ye/2);e("ES",44,-37,9,7.4,5,"Pan y Sal",0,"tapas"),e("ES",58,-37,9,7.4,5,"Flor");for(let n of[-1,1])e("ES",51+n*13.57,-38.5,7.14,6.86,5,"",n*ye/4);Si(51,-52,16,11,14),Ni(48,-52,6),Ni(55,-55,4),nd(Ze(53,-44),53,-44);for(let n of[-63,-41]){e("DE",n,15,15,11,3,"Sonne",ye);for(let s=-1;s<=1;s++)Si(n+3*s,28,2.27,6.4,8),D(Ze(n,28),fe,n+3*s,.21,31.2,2.49,.37,.14);Oh(Ze(n,22),n,22,4.5,1)}Si(-52,22,5,16),Do(Ze(-49,26),-49,26),Zt(-41,31.2,"\u5171\u8015\u56ED \xB7 \u9886\u82B1\u79CD",()=>{mn("\u82B1\u79CD"),me("\u5E26\u56DE\u4E95\u5DF7\u7684\u82B1\u5E8A\u3002")})}var ml=52,gl=20.5,sd=52,rd=-20;function fm(i,e){return i>=32.5&&i<=38.7&&e>=23.9&&e<=29.7?2.2:i>38.6&&i<=45.3&&e>=25.3&&e<=28.7?2.2*Pn((45.2-i)/(45.2-38.6),0,1):0}var ll=[["caicaibei","\u8E29\u8E29\u80CC","\u4E9A\u6D32\u8C61","\u5357\u56ED\u897F\u8349\u539F","\u7231\u6247\u5927\u8033\u6735\u3001\u5E2E\u8857\u574A\u8F7B\u8E29\u677E\u80A9\uFF0C\u96E8\u5929\u8EB2\u5728\u6728\u68DA\u4E0B\u7529\u6C34\u73E0\u3002"],["gaogao","\u9AD8\u9AD8","\u957F\u9888\u9E7F","\u5357\u56ED\u9AD8\u67B6\u89C2\u666F\u53F0","\u8D70\u4E0A 2.2 \u7C73\u6728\u6808\u53F0\u6B63\u597D\u4E0E\u5B83\u5E73\u89C6\uFF0C\u4F4E\u5934\u5403\u5AE9\u53F6\u65F6\u4F1A\u8F7B\u8E6D\u624B\u5FC3\u3002"],["zhupi","\u732A\u76AE","\u5C0F\u732A","\u5357\u56ED\u4E2D\u592E / \u508D\u665A\u53BB 16 \u53F7","\u548C\u6A58\u732B\u67DA\u76AE\u9F50\u540D\u7684\u81EA\u7531\u5C0F\u732A\uFF0C\u5582\u5B8C\u96F6\u98DF\u4F1A\u98A0\u98A0\u5730\u8DDF\u4F60\u6563\u6B65\uFF0C\u96E8\u5929\u6234\u5C0F\u8377\u53F6\u5E3D\u3002"],["maoqiu","\u6BDB\u7403","\u5B89\u7B2C\u65AF\u7F8A\u9A7C","\u5357\u56ED\u9633\u5149\u8349\u576A","\u5706\u6EDA\u6EDA\u5976\u6CB9\u5377\u6BDB\uFF0C\u68B3\u6BDB\u5F00\u5FC3\u65F6\u4F1A\u8FDE\u8E66\u4E09\u4E0B\u3001\u8C03\u76AE\u5410\u51FA\u4E00\u4E32\u4EAE\u6676\u6676\u6CE1\u6CE1\u3002"],["rabbits","\u4E09\u53EA\u5782\u8033\u5154","\u5782\u8033\u5154","\u5357\u56ED\u5154\u5154\u8349\u4E18","\u4F4F\u5728\u5C0F\u6728\u6D1E\u8349\u4E18\u8FB9\uFF0C\u542C\u89C1\u80E1\u841D\u535C\u8106\u54CD\u4F1A\u4E09\u53EA\u4E00\u8D77\u8E66\u8DF3\u56F4\u62E2\u8FC7\u6765\u3002"],["youdun","\u67DA\u58A9\u58A9\u4E0E\u5C0F\u6A58","\u5357\u7F8E\u6C34\u8C5A\u4E00\u5BB6","\u5357\u56ED\u6E29\u6CC9\u77F3\u6C60","\u5927\u6C34\u8C5A\u9876\u5927\u67DA\u5B50\u3001\u5C0F\u6C34\u8C5A\u9876\u5C0F\u6A58\u5B50\uFF0C\u6CE1\u5728\u5192\u70ED\u6C14\u7684\u77F3\u6C60\u91CC\u7A33\u5982\u6CF0\u5C71\u3002"],["qiaoqiao","\u6572\u6572","\u6D77\u736D","\u5357\u56ED\u8377\u5858\u6808\u6865","\u6700\u7231\u5728\u6728\u6869\u65C1\u4EF0\u6CF3\u62CD\u809A\u76AE\uFF0C\u9012\u7ED9\u5B83\u4E00\u679A\u8D1D\u58F3\u5C31\u4F1A\u53EE\u53EE\u5F53\u5F53\u6572\u8D77\u6765\u3002"],["ducks","\u8377\u5858\u5C0F\u9E2D","\u6C34\u9E2D","\u5357\u56ED\u8377\u82B1\u5858","\u4E00\u9EC4\u4E00\u7EFF\u4E24\u53EA\u5706\u6EDA\u6EDA\u5C0F\u9E2D\uFF0C\u987A\u7740\u6808\u6865\u5728\u7761\u83B2\u95F4\u6162\u60A0\u60A0\u753B\u5708\u3002"],["flamingos","\u7C89\u7EA2\u706B\u70C8\u9E1F","\u70ED\u5E26\u706B\u70C8\u9E1F","\u5357\u56ED\u4E1C\u6D45\u6EE9","\u4E09\u53EA\u4F18\u96C5\u5355\u811A\u7AD9\u7ACB\u7684\u7C89\u7EA2\u706B\u70C8\u9E1F\uFF0C\u6295\u5582\u5C0F\u867E\u540E\u4F1A\u540C\u6B65\u5C55\u7FC5\u8F7B\u821E\u3002"],["pingping","\u5E73\u5E73","\u6FB3\u6D32\u9E2D\u5634\u517D","\u5357\u56ED\u9E45\u5375\u77F3\u6EAA\u6E7E","\u6765\u81EA\u5357\u534A\u7403\u7684\u73CD\u7A00\u840C\u5BA0\uFF0C\u5BBD\u6241\u9E2D\u5634\u52A0\u6241\u5C3E\u5DF4\uFF0C\u8F7B\u70B9\u6C34\u9762\u5C31\u7FFB\u8EAB\u4EF0\u6CF3\u3002"],["penguins","\u6447\u6447\u4E0E\u6643\u6643","\u51B0\u5CA9\u4F01\u9E45","\u5357\u56ED\u4E1C\u5357\u51B0\u5CA9\u6C60","\u91D1\u7709\u8DF3\u5CA9\u4F01\u9E45\u4E0E\u6BDB\u7ED2\u5E7C\u5D3D\uFF0C\u629B\u4E00\u6761\u5C0F\u94F6\u9C7C\u5C31\u4F1A\u62CD\u7FC5\u51B2\u8FC7\u6765\u5E76\u6ED1\u4E0B\u51B0\u5CA9\u3002"],["tuantuan","\u56E2\u56E2","\u4E2D\u56FD\u5927\u718A\u732B","\u5317\u56ED\u9752\u7AF9\u6797","\u56DB\u5DDD\u7AF9\u6797\u91CC\u7684\u9ED1\u767D\u6EDA\u6EDA\uFF0C\u9012\u4E00\u6839\u9C9C\u7AF9\u7B0B\u5C31\u4F1A\u62B1\u5728\u6000\u91CC\u5E78\u798F\u6253\u6EDA\u3002"],["hongdou","\u7EA2\u8C46","\u5C0F\u718A\u732B","\u5317\u56ED\u9AD8\u6728\u6816\u67B6","\u84EC\u677E\u6761\u7EB9\u5927\u5C3E\u5DF4\uFF0C\u4E3E\u8D77\u751C\u82F9\u679C\u5C31\u4F1A\u6CBF\u7740\u659C\u6728\u6865\u6E9C\u4E0B\u6765\u53CC\u722A\u7AD9\u7ACB\u8BA8\u98DF\u3002"],["tiaotiao","\u6761\u6761","\u9A6C\u8FBE\u52A0\u65AF\u52A0\u73AF\u5C3E\u72D0\u7334","\u5317\u56ED\u7334\u9762\u5305\u6811\u77F3\u53F0","\u9AD8\u7FD8\u9ED1\u767D\u73AF\u7EB9\u957F\u5C3E\uFF0C\u6700\u7ECF\u5178\u7684\u540D\u573A\u9762\u662F\u5F20\u5F00\u53CC\u81C2\u76D8\u817F\u9762\u671D\u592A\u9633\u6253\u5750\uFF01"],["taitai","\u82D4\u82D4\u4E0E\u5C0F\u9E7F","\u4E1C\u4E9A\u6885\u82B1\u9E7F","\u5317\u56ED\u79CB\u67AB\u5761","\u4E00\u5927\u4E00\u5C0F\u4E24\u53EA\u80CC\u5E26\u5976\u6CB9\u6591\u70B9\u7684\u6885\u82B1\u9E7F\uFF0C\u5582\u98DF\u540E\u4F1A\u50CF\u5948\u826F\u9E7F\u4E00\u6837\u97A0\u8EAC\u70B9\u5934\u3002"],["kiwi","\u6BDB\u7315\u7334","\u65B0\u897F\u5170\u5947\u5F02\u9E1F","\u5317\u56ED\u8568\u7C7B\u82D4\u85D3\u6797","\u7F55\u89C1\u5706\u7ED2\u6BDB\u65E0\u7FC5\u957F\u5634\u840C\u9E1F\uFF0C\u6492\u4E00\u5C0F\u64AE\u82D4\u85D3\u866B\u5E72\u5C31\u4F1A\u55D2\u55D2\u5544\u98DF\u5439\u8D77\u6E05\u8106\u54E8\u97F3\u3002"],["gugu","\u5495\u5495","\u6811\u5C4B\u732B\u5934\u9E70","\u5317\u56ED\u6811\u6D1E\u706F\u5854","\u767D\u5929\u772F\u773C\u6253\u76F9\uFF0C\u5929\u9ED1\u6811\u5C4B\u4EAE\u706F\u540E\u7741\u5927\u91D1\u9EC4\u5706\u773C\uFF0C\u7231\u5206\u4EAB\u57CE\u91CC\u4ECA\u665A\u7684\u5C0F\u9053\u6D88\u606F\u3002"],["youpi","\u67DA\u76AE","\u6A58\u732B","\u4E95\u5DF7 16 \u53F7\u95E8\u524D","\u6700\u7231\u772F\u773C\u6253\u547C\u565C\uFF0C\u508D\u665A\u5E38\u5E38\u7B49\u732A\u76AE\u8FC7\u6765\u9762\u5BF9\u9762\u8D34\u8D34\u3002"]],fn=null;function v3(i){Rt=!0;let e=O(i),t=8296875,n=11124684,s=15251365,r=16774620,o=O(e,0,1.12,0);z(o,t,0,.08,-.05,1.48,1.32,1.88),z(o,n,0,-.18,.02,1.16,.88,1.46),R(o,$e,0,.68,-.04,1.18,.12,1.05,.05,"felt"),R(o,be,0,.72,-.04,1.22,.07,.34,.03,"felt"),R(o,re,0,.71,-.34,1.21,.06,.14,.02,"felt"),R(o,re,0,.71,.26,1.21,.06,.14,.02,"felt");let a=O(o,.18,.84,-.1);z(a,be,0,.08,0,.22,.19,.27),z(a,$e,0,.1,.14,.07,.05,.09);for(let _ of[-1,1])z(a,de,_*.06,.12,.09,.03);let c=O(o,0,.36,.92);z(c,t,0,.06,.04,1.06,.98,.98);for(let _ of[-1,1]){z(c,de,_*.29,.15,.44,.085,.1,.06),z(c,St,_*.31,.18,.47,.03),z(c,s,_*.34,.02,.42,.12,.07,.04);let m=O(c,_*.24,-.18,.44);m.rotation.x=.52,m.rotation.z=-_*.18,W(m,r,0,-.14,0,.11,.32,.35)}let l=[-1,1].map(_=>{let m=O(c,_*.46,.08,-.05);return z(m,t,_*.36,-.02,-.04,.72,.92,.18),z(m,s,_*.34,-.04,.03,.5,.68,.1),[m,_]}),h=[],u=O(c,0,-.1,.48);for(let _=0;_<4;_++){let m=O(u,0,_?-.24:0,_?.04:0),x=.28-_*.045;z(m,t,0,-.12,.03,x,.31,x),h.push(m),u=m}let f=O(o,0,.02,-.92);je(f,t,[0,0,0],[0,-.45,-.18],.07),z(f,de,0,-.48,-.2,.14,.16,.14);let d=[[-.42,.5,1],[.42,.5,-1],[-.42,-.52,-1],[.42,-.52,1]].map(([_,m,x])=>{let y=O(e,_,.62,m);W(y,t,0,-.26,0,.36,.64,.9);for(let S=-1;S<=1;S++)z(y,r,S*.09,-.55,.15,.075);return[y,x,m>0]}),g=[];for(let _=0;_<8;_++){let m=z(e,_%2?10281712:Z,0,1.5,1.5,1);m.visible=!1,g.push(m)}return Rt=!1,Xn(e,0,0,2.6,3.1,.03),e.happyUntil=0,e.massageUntil=0,e.sprayStart=-99,e.tick=(_,m,x,y)=>{let S=_<e.massageUntil,M=_<e.happyUntil||S,A=y&&!M&&!m;o.position.y=A?.84+.025*G(_*1.4):1.12+(S?.07*ae(G(_*7)):.025*G(_*2.1)),c.rotation.x=A?.25:M?-.16+.1*G(_*6):.04*G(_*1.6),c.rotation.y=A?0:.18*G(_*.9),a.position.y=.84+(M?.1*ae(G(_*8)):.02*G(_*3));for(let[b,U]of l){let N=M?.42*G(_*7.5):A?.04*G(_*1.2):.16*G(_*2.1);b.rotation.y=U*(-.28+N)}for(let b=0;b<h.length;b++)h[b].rotation.x=M?-.34-.18*G(_*7+b*.5):x?-.15+.16*G(_*4.5+b*.4):A?.22+.05*G(_*1.4+b):.08+.11*G(_*1.8+b*.6);f.rotation.z=.24*G(_*(M?6:2.5));for(let[b,U,N]of d)if(A)b.rotation.x=N?-.55:.55,b.position.y=.42;else if(S&&N){let C=Lt(0,G(_*7.5+(U>0?0:ye)));b.rotation.x=-.68*C,b.position.y=.62+.22*C}else b.rotation.x=m?.34*G(_*4.2+U):0,b.position.y=.62;let E=_-e.sprayStart,v=E>=0&&E<2.2;for(let b=0;b<g.length;b++){let U=g[b];if(!v){U.visible=!1;continue}let N=(E*1.15+b*.12)%1;U.visible=!0,U.position.set((b-3.5)*.18*N,1.55+N*.95-N*N*1.15,1.45+N*.95),U.scale.setScalar(.11*Lt(.25,1.1-N*.8))}},e}function M3(i){Rt=!0;let e=O(i),t=15910509,n=10377260,s=O(e,0,1.75,0);z(s,t,0,0,0,.82,.72,1.38);for(let[a,c,l]of[[-.36,.12,-.25],[.36,.08,.15],[-.34,-.05,.3],[.32,.18,-.35],[0,.34,.1]])z(s,n,a,c,l,.18,.14,.22);let r=O(s,0,.25,.56);W(r,t,0,.96,.18,.27,1.98,.78);for(let a=0;a<4;a++)z(r,n,(a%2?1:-1)*.12,.35+a*.42,.2+a*.02,.12,.14,.12);let o=O(r,0,1.96,.28);z(o,t,0,.04,.16,.38,.34,.62),z(o,n,0,.02,.46,.16,.13,.12);for(let a of[-1,1])z(o,de,a*.17,.11,.24,.055),je(o,n,[a*.09,.18,.02],[a*.11,.42,0],.036),z(o,n,a*.11,.44,0,.08),z(o,t,a*.24,.12,-.04,.18,.09,.09);for(let[a,c]of[[-.25,.45],[.25,.45],[-.25,-.45],[.25,-.45]])W(e,t,a,.88,c,.14,1.76,.85),W(e,n,a,.08,c,.15,.16);return Rt=!1,Xn(e,0,0,1.4,2,.02),e.happyUntil=0,e.tick=a=>{let c=a<e.happyUntil;r.rotation.x=c?.42+.08*G(a*5):.06+.07*G(a*1.1),o.rotation.y=c?.22*G(a*4):.28*G(a*.7),o.rotation.x=c?-.25:.06*G(a*1.5)},e}function S3(i){Rt=!0;let e=O(i),t=16102317,n=15238786,s=7753802,r=O(e,0,.34,0);z(r,t,0,.04,0,.56,.5,.78),Kt(r,re,0,.06,.28,.23,.055,!1),R(r,re,0,-.07,.34,.16,.16,.08,.03,"felt");let o=O(r,0,.16,.36);z(o,t,0,.02,.04,.5,.45,.46),W(o,n,0,-.02,.27,.21,.11,1,"clay",12).rotation.x=ye/2;for(let h of[-1,1]){z(o,s,h*.045,-.02,.325,.032,.042,.02),z(o,de,h*.13,.09,.23,.042,.05,.03),z(o,n,h*.17,.01,.21,.065,.04,.02);let u=O(o,h*.16,.22,.02);u.rotation.z=-h*.45,u.rotation.x=.25,R(u,t,0,.06,0,.14,.16,.06,.03)}let a=O(o,0,.25,.02);W(a,6070627,0,.02,0,.44,.04,.75,"canopy",12),je(a,4554059,[0,.02,0],[.05,.12,-.04],.022),a.visible=!1;let c=O(r,0,.08,-.39);Kt(c,n,0,.02,-.04,.075,.026,!1);let l=[[-.16,.2,1],[.16,.2,-1],[-.16,-.2,-1],[.16,-.2,1]].map(([h,u,f])=>{let d=O(e,h,.2,u);return W(d,t,0,-.07,0,.11,.18),W(d,s,0,-.17,0,.1,.06),[d,f]});return Rt=!1,Xn(e,0,0,.9,1.15,.02),e.happyUntil=0,e.followUntil=0,e.tick=(h,u,f,d)=>{let g=h<e.happyUntil;a.visible=!!f,r.position.y=d?.24+.014*G(h*2):.34+(g?.12*ae(G(h*11)):u?.035*ae(G(h*12)):.015*G(h*3.2)),o.rotation.x=d?.28:g?-.18+.15*G(h*10):u?.08:.14*G(h*2.2),o.rotation.z=g?.16*G(h*9):.05*G(h*2),c.rotation.z=G(h*(g?15:6))*.55;for(let[_,m]of l)_.rotation.x=d?-.6:u||g?.55*G(h*13+m):0},e}function b3(i){Rt=!0;let e=O(i),t=16774626,n=15915458,s=O(e,0,.78,0);z(s,t,0,.02,0,.66,.58,.96),z(s,t,0,.22,-.2,.52,.35,.65);let r=O(s,0,.24,.36);W(r,t,0,.32,0,.26,.68);let o=O(r,0,.64,.06);z(o,t,0,.08,-.02,.36,.34,.36),z(o,n,0,-.02,.16,.22,.2,.24);for(let c of[-1,1])z(o,de,c*.11,.04,.22,.038),z(o,t,c*.11,.25,-.02,.08,.2,.08);let a=[0,1,2,3].map(()=>{let c=z(e,12119799,0,1.3,.6,1);return c.visible=!1,c});for(let[c,l]of[[-.18,.28],[.18,.28],[-.18,-.28],[.18,-.28]])W(e,t,c,.38,l,.13,.76);return Rt=!1,Xn(e,0,0,1,1.3,.02),e.happyUntil=0,e.bubbleStart=-99,e.tick=c=>{let l=c<e.happyUntil;e.position.y=.09+(l?.22*ae(G(c*9)):0),r.rotation.z=l?.12*G(c*7):.04*G(c*1.7),o.rotation.y=.24*G(c*1.1);let h=c-e.bubbleStart;for(let u=0;u<a.length;u++){let f=a[u];if(h<0||h>2){f.visible=!1;continue}let d=(h*1.1+u*.18)%1;f.visible=!0,f.position.set((u-1.5)*.12*d,1.45+d*.5,.65+d*.85),f.scale.setScalar(.08+.05*G(d*ye))}},e}function Hf(i,e=16775407){Rt=!0;let t=O(i);z(t,e,0,.18,0,.28,.26,.36),z(t,e,0,.32,.16,.24,.23,.24),z(t,St,0,.18,-.2,.11),z(t,at,0,.31,.28,.04);for(let n of[-1,1]){z(t,de,n*.08,.35,.24,.028);let s=O(t,n*.09,.42,.12);s.rotation.z=n*.45,z(s,e,0,-.06,0,.07,.22,.06)}return Rt=!1,t}function dm(i,e=1,t=be){Rt=!0;let n=O(i),s=9331783,r=6045484;z(n,s,0,.25,0,.58,.48,.92);let o=O(n,0,.44,.42);R(o,s,0,0,.08,.34,.32,.48,.12),z(o,r,0,-.02,.31,.14,.09,.08);for(let c of[-1,1])R(o,de,c*.16,.06,.09,.02,.03,.11,.01),z(o,r,c*.14,.18,-.08,.09,.08,.06);let a=O(o,0,.23,.04);return z(a,t,0,.06,0,.19,.17,.19),z(a,Ht,.06,.16,0,.09,.04,.06),n.scale.setScalar(e),Rt=!1,n.happyUntil=0,n.tick=c=>{let l=c<n.happyUntil;o.rotation.x=l?-.14+.12*G(c*7):.05*G(c*1.4),a.rotation.y=c*(l?2.5:.4)},n}function w3(i){Rt=!0;let e=O(i),t=8148796,n=15257520,s=O(e,0,.18,0);z(s,t,0,0,0,.32,.24,.72),z(s,n,0,-.04,.12,.24,.16,.4),z(s,t,0,.06,.36,.28,.24,.26),z(s,n,0,.02,.46,.16,.12,.1),z(s,de,0,.06,.51,.05);for(let a of[-1,1])z(s,de,a*.09,.11,.46,.028);let r=[-1,1].map(a=>z(s,t,a*.14,.04,.22,.08,.07,.12)),o=z(s,16770244,0,.14,.2,.12,.06,.11);return je(s,t,[0,0,-.34],[0,-.02,-.68],.09),Rt=!1,e.happyUntil=0,e.tick=a=>{let c=a<e.happyUntil;s.rotation.z=c?ye:.06*G(a*2.4),s.position.y=c?.24+.03*G(a*7):.18+.02*G(a*2),o.visible=c;for(let l=0;l<2;l++)r[l].position.y=c?.14+.04*ae(G(a*14+l*ye)):-.04},e}function Wf(i){Rt=!0;let e=O(i),t=16022422,n=2764344,s=O(e,0,.85,0);z(s,t,0,0,0,.32,.28,.48);let r=[-1,1].map(o=>{let a=O(s,o*.15,.04,-.02);return z(a,16226734,o*.04,0,0,.07,.22,.42),[a,o]});return je(s,t,[0,.08,.2],[0,.56,.28],.075),z(s,t,0,.62,.32,.17,.16,.2),R(s,n,0,.57,.44,.06,.12,.12,.02),W(e,15232130,0,.42,0,.04,.84),Rt=!1,e.happyUntil=0,e.tick=(o,a)=>{let c=o<e.happyUntil;s.rotation.y=c?.3*G(o*5+a):.15*G(o*.9+a);for(let[l,h]of r)l.rotation.z=h*(c?.95+.35*G(o*10+a):.06)},e}function T3(i){Rt=!0;let e=O(i),t=5915447,n=4147026,s=O(e,0,.14,0);z(s,t,0,0,0,.38,.22,.68),R(s,n,0,-.02,.44,.24,.07,.28,.03),R(s,t,0,-.02,-.5,.26,.06,.36,.03);for(let r of[-1,1])z(s,de,r*.11,.08,.26,.03),R(s,n,r*.22,-.06,.12,.14,.03,.16,.01);return Rt=!1,e.happyUntil=0,e.tick=r=>{let o=r<e.happyUntil;s.rotation.z=o?ye*.95:.05*G(r*3),s.position.y=.15+(o?.05*G(r*9):.018*G(r*2.5))},e}function pm(i,e=!1){Rt=!0;let t=O(i),n=e?7044234:2437693,s=16775920,r=O(t,0,.36,0);z(r,n,0,0,0,.36,.56,.34),z(r,s,0,-.02,.09,.27,.44,.22),z(r,n,0,.34,.02,.28,.26,.27),R(r,be,0,.32,.19,.09,.06,.14,.02);for(let o of[-1,1]){z(r,de,o*.09,.37,.13,.03),e||R(r,be,o*.11,.43,.1,.1,.03,.04,.01);let a=O(r,o*.2,.06,0);a.rotation.z=o*.25,R(a,n,0,-.1,0,.06,.28,.12,.02)}for(let o of[-1,1])R(t,be,o*.09,.04,.06,.11,.04,.16,.01);return e&&t.scale.setScalar(.76),Rt=!1,t.happyUntil=0,t.tick=(o,a)=>{let c=o<t.happyUntil;r.rotation.z=G(o*(c?11:3.2)+a)*(c?.24:.1),r.position.y=.36+(c?.12*ae(G(o*9+a)):0)},t}function A3(i){Rt=!0;let e=O(i),t=16775922,n=2369838,s=O(e,0,.56,0);z(s,t,0,0,0,.86,.88,.82),R(s,n,0,.24,0,.9,.22,.78,.09);let r=O(s,0,.58,.14);z(r,t,0,0,0,.66,.6,.6);for(let a of[-1,1])z(r,n,a*.26,.28,-.02,.2,.2,.14),z(r,n,a*.16,.04,.26,.16,.13,.08),z(r,St,a*.16,.06,.3,.036),z(s,n,a*.36,-.34,.28,.26,.22,.34),z(s,n,a*.38,.12,.26,.22,.24,.34);z(r,n,0,-.06,.32,.09,.06,.06);let o=W(s,6793301,.12,.05,.44,.075,.75);return o.rotation.z=.35,Rt=!1,Xn(e,0,0,1.35,1.35,.02),e.happyUntil=0,e.tick=a=>{let c=a<e.happyUntil;s.rotation.z=c?G(a*7)*.42:G(a*1.4)*.06,r.rotation.x=c?-.1+.12*G(a*9):.06*G(a*2.5),o.rotation.z=.35+.12*G(a*(c?10:3))},e}function E3(i){Rt=!0;let e=O(i),t=12999219,n=3876381,s=16774110,r=O(e,0,.28,0);z(r,t,0,0,0,.34,.3,.56),z(r,t,0,.14,.3,.32,.28,.3),z(r,s,0,.09,.42,.18,.13,.12),z(r,n,0,.11,.48,.05);for(let a of[-1,1])z(r,de,a*.09,.18,.42,.032),z(r,s,a*.13,.28,.26,.11,.12,.06),W(r,n,a*.11,-.18,.16,.08,.2),W(r,n,a*.11,-.18,-.16,.08,.2);let o=O(r,0,.02,-.28);for(let a=0;a<6;a++)z(o,a%2?t:s,0,.02*a,-.09*a,.16-a*.01);return Rt=!1,e.happyUntil=0,e.tick=a=>{let c=a<e.happyUntil;r.rotation.x=c?-.68:.04*G(a*2.2),r.position.y=c?.44+.05*G(a*10):.28,o.rotation.y=G(a*(c?9:3))*.35},e}function R3(i){Rt=!0;let e=O(i),t=10133670,n=16775922,s=2435374,r=O(e,0,.34,0);z(r,t,0,.04,0,.3,.42,.28),z(r,n,0,.02,.08,.22,.32,.18);let o=O(r,0,.32,.04);z(o,n,0,0,0,.24,.22,.26),z(o,s,0,-.02,.14,.08,.06,.09);for(let l of[-1,1])z(o,s,l*.08,.04,.1,.08,.07,.04),z(o,be,l*.08,.04,.125,.036),z(o,n,l*.11,.11,-.02,.09,.09,.05);let a=[-1,1].map(l=>{let h=O(r,l*.16,.14,.04);return W(h,t,l*.06,-.1,0,.06,.24),[h,l]}),c=O(r,0,-.08,-.14);for(let l=0;l<9;l++){let h=l/8;z(c,l%2?s:n,0,h*.72,-.18*G(h*ye*.85)-h*.1,.085)}return Rt=!1,Xn(e,0,0,.65,.65,.02),e.sunUntil=0,e.tick=l=>{let h=l<e.sunUntil;for(let[u,f]of a)u.rotation.z=f*(h?1.25:.22+.08*G(l*2));r.position.y=h?.28:.34+.02*G(l*2.5),c.rotation.z=G(l*(h?2:4))*.22,o.rotation.x=h?-.25:.05*G(l*1.6)},e}function mm(i,e=1){Rt=!0;let t=O(i),n=13208149,s=16773842,r=O(t,0,.8,0);z(r,n,0,0,0,.48,.46,.96);for(let[l,h]of[[-.14,-.15],[.14,-.08],[-.12,.12],[.15,.16],[0,-.26],[.02,.02]])z(r,s,l,.21,h,.08,.04,.08);z(r,s,0,.08,-.49,.13,.14,.12);let o=O(r,0,.22,.38);W(o,n,0,.22,.05,.18,.46);let a=O(o,0,.44,.12);z(a,n,0,0,.08,.28,.26,.42),z(a,de,0,-.02,.29,.06);for(let l of[-1,1]){z(a,de,l*.12,.04,.14,.036);let h=O(a,l*.14,.12,-.04);h.rotation.z=-l*.55,z(h,n,0,.07,0,.09,.18,.06),e>.85&&(je(a,De,[l*.07,.12,-.02],[l*.15,.34,-.06],.028),je(a,De,[l*.11,.23,-.04],[l*.18,.28,.04],.022))}let c=[[-.15,.3,1],[.15,.3,-1],[-.15,-.3,-1],[.15,-.3,1]].map(([l,h,u])=>{let f=O(t,l,.65,h);return W(f,n,0,-.32,0,.085,.65,.78),[f,u]});return t.scale.setScalar(e),Rt=!1,Xn(t,0,0,.9,1.3,.02),t.happyUntil=0,t.tick=(l,h)=>{let u=l<t.happyUntil;o.rotation.x=u?.55+.18*G(l*7):0,r.position.y=.8+(u?.04*ae(G(l*7)):.02*G(l*2.4)),a.rotation.y=u?0:.28*G(l*1.1);for(let[f,d]of c)f.rotation.x=h?.42*G(l*6.5+d):0},t}function C3(i){Rt=!0;let e=O(i),t=8872776,n=15255446,s=O(e,0,.24,0);z(s,t,0,.04,-.04,.36,.34,.44),z(s,t,0,.15,.18,.22,.21,.22),je(s,n,[0,.13,.27],[0,.02,.56],.028);for(let r of[-1,1])z(s,de,r*.08,.19,.25,.028),W(e,n,r*.08,.1,0,.04,.18);return Rt=!1,Xn(e,0,0,.52,.62,.02),e.happyUntil=0,e.tick=(r,o)=>{let a=r<e.happyUntil;s.rotation.x=a?.38*ae(G(r*14)):o?.1*G(r*8):.05*G(r*2),s.position.y=.24+(a?.06*ae(G(r*10)):0)},e}function I3(i){Rt=!0;let e=O(i),t=8019788,n=15917508;z(e,t,0,.28,0,.34,.44,.32),z(e,n,0,.24,.1,.24,.3,.16);let s=O(e,0,.52,.02);z(s,t,0,0,0,.32,.28,.28),R(s,be,0,-.04,.16,.06,.08,.08,.01);let r=[-1,1].map(o=>{z(s,be,o*.09,.03,.13,.09,.09,.04);let a=z(s,de,o*.09,.03,.15,.045,.045,.03);return R(s,t,o*.13,.14,0,.07,.11,.05,.02),a});return Rt=!1,e.happyUntil=0,e.tick=(o,a)=>{let c=a||o<e.happyUntil;s.rotation.y=c?.55*G(o*1.4):.05*G(o*.8);for(let l of r)l.scale.y=c?1:.18},e}function gm(i,e){Rt=!0;let t=O(i);z(t,e?Z:be,0,.12,0,.26,.2,.38),z(t,e?re:be,0,.28,.16,.2,.19,.2),R(t,$e,0,.26,.28,.11,.05,.13,.02);for(let n of[-1,1])z(t,de,n*.075,.31,.22,.026);return Rt=!1,t}function zn(i){p.fauna||(p.fauna={});let e=!p.fauna[i];p.fauna[i]=(p.fauna[i]||0)+1;let t=ll.filter(([n])=>p.fauna[n]>0).length;return t>=8&&!p.item.\u840C\u5BA0\u77E5\u97F3\u5FBD\u7AE0&&mn("\u840C\u5BA0\u77E5\u97F3\u5FBD\u7AE0"),t>=ll.length&&!p.item.\u5168\u751F\u6001\u63A2\u9669\u5BB6&&mn("\u5168\u751F\u6001\u63A2\u9669\u5BB6"),Sn(),e}function Vs(i){return fn?{caicaibei:[fn.elephant.position.x,fn.elephant.position.z],gaogao:[39.5,27],zhupi:[fn.pig.position.x,fn.pig.position.z],maoqiu:[fn.alpaca.position.x,fn.alpaca.position.z],rabbits:[54.6,27.8],youdun:[61.5,15.2],qiaoqiao:[62.5,22],ducks:[66,22.2],flamingos:[68.8,16.2],pingping:[61,28.4],penguins:[67.8,32.4],tuantuan:[37.5,-16.5],hongdou:[44.2,-21.2],tiaotiao:[52.5,-19.2],taitai:[fn.deer.position.x,fn.deer.position.z],kiwi:[fn.kiwi.position.x,fn.kiwi.position.z],gugu:[65.2,-24.2],youpi:[-147,-19.89]}[i]||[ml,gl]:[ml,gl]}function zr(){let i=p.fauna||{},e=ll.filter(([n])=>i[n]>0).length,t=ll.map(([n,s,r,o,a])=>{let c=i[n]||0;return[`${c?"\u2605":"\u2606"} ${s}\uFF08${r}\uFF09\xB7 ${o}`,()=>{let[l,h]=Vs(n);Nt(`${s} \xB7 ${r}`,`<p><strong>\u751F\u6001\u533A\u57DF\uFF1A</strong>${o}</p><p>${a}</p><p>${c?`\u5DF2\u7ECF\u4E00\u8D77\u4E92\u52A8\u8FC7 ${c} \u6B21\u3002`:"\u9760\u8FD1\u6253\u4E2A\u62DB\u547C\u5C31\u80FD\u70B9\u4EAE\u8FD9\u4E00\u9875\u624B\u8D26\uFF01"}</p>`,[["\u5E26\u8DEF\u53BB\u627E\u5B83",()=>{ii(),Fr(s,l,h,!0)}],["\u8FD4\u56DE\u751F\u7269\u624B\u8D26",zr]])}]});Nt(`\u67DA\u706F\u751F\u7269\u624B\u8D26 \xB7 ${e} / ${ll.length}`,"\u6DB5\u76D6\u5357\u5317\u53CC\u56ED 6 \u5927\u5730\u57DF\u5FAE\u751F\u6001\u4E0E\u4E95\u5DF7\u840C\u5BA0\u3002\u96C6\u9F50 8 \u79CD\u83B7\u300C\u840C\u5BA0\u77E5\u97F3\u5FBD\u7AE0\u300D\uFF0C\u96C6\u9F50\u5168\u90E8\u83B7\u300C\u5168\u751F\u6001\u63A2\u9669\u5BB6\u300D\uFF01",t)}function P3(){let i=Ze(ml,gl);Si(ml,gl,42,27.6,0),D(i,15259059,52,.082,20.6,4.4,.03,27.2,"paving"),D(i,15259059,52,.082,31.8,38,.03,3,"paving"),D(i,15259059,41.8,.082,16.6,5.4,.03,3.8,"paving");for(let[I,B,L,X]of[[31,34.4,18,0],[55,34.4,18,0],[31,6.8,18,0],[55,6.8,18,0],[31,34.4,27.6,ye/2],[73,34.4,27.6,ye/2]])td(i,I,B,L,X);for(let[I,B,L]of[[32.6,8.4,5.6],[71.4,8.4,5.4],[32.6,32.8,5.1],[71.4,32.8,4.8],[45.8,8.2,4.7],[58.2,8.2,4.9]])Ni(I,B,L);for(let[I,B]of[[47.8,31.4],[56.2,31.4],[47.8,19],[56.2,19],[47.8,10.2],[56.2,10.2]])W(i,De,I,.6,B,.11,1.2),Nn(i,I,1.28,B,.24);for(let[I,B]of[[33.4,18.8],[45.6,12.2],[57.2,17.5],[70.8,11.4],[46.5,29.8],[58,24.4]])ct(i,Gn,dn([Ht,9614662,7840340]),I,.2,B,1.1,.54,.78,"canopy"),z(i,dn([Z,at,be]),I+.14,.44,B+.06,.15);for(let I of[-1,1])W(i,fe,52+I*2.8,1.95,34.4,.25,3.9),Mn(i,52+I*3.8,0,34.2,.56,pn),Nn(i,52+I*2.3,3.32,34.6,.35);R(i,Ce,52,3.82,34.4,6.4,.38,.52,.06,"wood"),en(i,"\u67DA\u706F\u7ACB\u4F53\u52A8\u7269\u56ED \xB7 \u8E29\u8E29\u80CC\u4E0E\u732A\u76AE",52,3.82,34.72,5.1,.64,"#245f59","#fff7d9"),Io(45.2,31.6,"\u840C\u5BA0\u96F6\u98DF\u8F66",[["\u80E1\u841D\u535C\u6761",2],["\u751C\u82F9\u679C",3],["\u9C9C\u7AF9\u7B0B",3],["\u5C0F\u94F6\u9C7C",3],["\u82D4\u85D3\u866B\u5E72",2]],be,0,24),W(i,fe,57.6,.72,32.5,.12,1.44),en(i,"\u751F\u7269\u624B\u8D26 18",57.6,1.24,32.62,1.62,.54,"#8e4d2e","#fff7df"),Zt(57.6,32.8,"\u67E5\u770B\u67DA\u706F\u751F\u7269\u624B\u8D26",zr,2.3);let e=O(i,52,0,9.2);for(let I of[-4.2,0,4.2])for(let B of[-1.2,1.2])W(e,fe,I,1.45,B,.15,2.9);R(e,Ce,0,2.96,0,9.4,.24,3.2,.05,"wood"),Nn(e,-2.1,2.65,.9,.3),Nn(e,2.1,2.65,.9,.3),Do(i,49.8,9.4),Do(i,54.2,9.4),Zt(52,10.6,"\u957F\u5ECA\u6B47\u811A\u770B\u52A8\u7269",()=>{Pt("sit",5),me("\u5750\u5728\u957F\u5ECA\u4E0B\u770B\u5927\u8C61\u8E29\u8E29\u80CC\u548C\u5C0F\u732A\u732A\u76AE\uFF0C\u5FAE\u98CE\u5F88\u8F7B\u3002")},2.1);let t=O(i,35.2,0,10.6);for(let I of[-2.4,2.4])for(let B of[-1.8,1.8])W(t,De,I,1.75,B,.18,3.5);R(t,Ce,0,3.54,0,5.6,.28,4.2,.06,"wood"),Nn(t,0,3.22,1.4,.35),R(i,15255943,41.8,.11,16.6,2.8,.06,1.9,.03,"felt"),R(i,$e,41.8,.145,16.6,2.4,.025,.25,.01),Ni(33.2,20.4,6.2);for(let I of[33.2,38.2])for(let B of[24.6,29.2])W(i,De,I,1.1,B,.24,2.2);R(i,Ce,35.7,2.12,26.9,6,.18,5.6,.05,"wood");for(let I of[24.15,29.65]){R(i,fe,35.7,3.06,I,6,.1,.12,.02,"wood"),R(i,tt,35.7,2.62,I,6,.07,.08,.02,"wood");for(let B=32.8;B<=38.65;B+=.96)W(i,fe,B,2.64,I,.08,.88)}R(i,fe,32.75,3.06,26.9,.12,.1,5.6,.02,"wood"),R(i,tt,32.75,2.62,26.9,.08,.07,5.6,.02,"wood");for(let I=24.4;I<=29.5;I+=.95)W(i,fe,32.75,2.64,I,.08,.88);yt(35.7,24,6,.25),yt(35.7,29.8,6,.25),yt(32.6,26.9,.25,5.6),en(i,"\u957F\u9888\u9E7F\u9AD8\u53F0",35.7,2.95,24.02,1.85,.44,"#9c5626","#fff8dc"),Nn(i,33.4,3.05,24.4,.26),Nn(i,38,3.05,24.4,.26);for(let I=0;I<14;I++){let B=I/13,L=kn(45.1,38.7,B),X=kn(.08,2.12,B);R(i,I%2?Ce:tt,L,X,27,.56,.14,2.8,.03,"wood"),I%3===0&&(W(i,De,L,X/2,25.65,.12,Lt(.2,X)),W(i,De,L,X/2,28.35,.12,Lt(.2,X)))}je(i,fe,[45.2,.85,25.55],[38.6,3,25.55],.07),je(i,fe,[45.2,.85,28.45],[38.6,3,28.45],.07),yt(41.9,25.35,6.6,.25),yt(41.9,28.65,6.6,.25);let n=O(i,48.2,0,13.5);R(n,Z,0,.56,0,1.8,1.1,1.5,.06,"wood"),Ur(n,0,1.12,0,2,1.7,.65,Z,$e),R(n,de,0,.42,.74,.72,.78,.08,.03),yt(48.2,13.5,1.85,1.55),D(i,14267266,51,.086,14.5,2.7,.04,2.1),z(i,9026145,55.6,.08,27.6,3.2,1.1,2.6,"grass"),W(i,De,54.4,.35,28.3,.48,.52),yt(55.6,27.6,2.2,1.8),R(i,12432289,61.5,.18,12.6,5.2,.36,3.8,.14),R(i,6473150,61.5,.26,12.6,4.5,.22,3.1,.06,"water"),yt(61.5,12.6,5,3.6);let s=[0,1,2].map(I=>{let B=z(ot,16777215,61.5+(I-1)*.75,.65+I*.2,12.6,1);return B.scale.setScalar(.13),B});R(i,11056270,65.8,.1,19.2,8.6,.2,5.2,.12),R(i,6009543,65.8,.16,19.2,7.8,.12,4.4,.05,"water"),yt(65.8,18.6,7.8,3.2);for(let[I,B]of[[63.8,18.1],[66.6,19.8],[67.8,18.4],[64.9,20.1]])W(i,5938779,I,.23,B,.56,.03,1,"canopy",10),z(i,at,I+.08,.28,B,.15,.11,.15);R(i,Ce,65.8,.24,21.3,8.2,.08,1.35,.03,"wood"),W(i,De,62.5,.22,19.6,.68,.34),R(i,12088916,61,.12,26.2,4.6,.24,3.2,.14),R(i,5022904,61,.18,26.2,3.9,.14,2.5,.05,"water"),yt(61,26.2,4.2,2.8);for(let[I,B]of[[59.2,25.1],[62.8,27.2],[60,27.4]])z(i,10195077,I,.26,B,.42,.24,.36);R(i,13363442,68.2,.14,29,6.6,.28,5.4,.15),R(i,6471641,68.2,.22,29,5.8,.16,4.6,.05,"water"),R(i,15267836,69.8,.72,27.6,2.4,1.15,2,.18);let r=R(i,14217722,68.1,.62,28,1.8,.18,.9,.05);r.rotation.z=.42,yt(68.2,29,6.2,5);let o=Ze(sd,rd);Si(sd,rd,42,19,0),D(o,14865594,52,.082,-19.8,4,.03,18.2,"paving"),D(o,14865594,52,.082,-13.6,36,.03,2.8,"paving");for(let[I,B,L,X]of[[31,-10.6,18,0],[55,-10.6,18,0],[31,-29.4,42,0],[31,-10.6,18.8,ye/2],[73,-10.6,18.8,ye/2]])td(o,I,B,L,X);for(let I of[-1,1])W(o,fe,52+I*2.8,1.85,-10.6,.24,3.7),Nn(o,52+I*2.2,3.18,-10.4,.32);R(o,Ce,52,3.65,-10.6,6.2,.34,.48,.06,"wood"),en(o,"\u67DA\u706F\u52A8\u7269\u56ED \xB7 \u5317\u56ED\u7AF9\u6797\u4E0E\u5947\u73CD",52,3.65,-10.32,4.8,.6,"#2c5f4e","#fff7d9");for(let[I,B,L]of[[32.6,-27.5,5.2],[34.2,-28,4.8],[36,-27.2,5.5],[38.8,-27.8,5],[41.2,-27.5,4.6],[32.8,-24,4.9],[33,-20.5,5.3],[32.8,-16.8,4.7],[40.6,-24.2,4.4],[46.5,-27.4,5.1],[35.5,-24.8,4.5],[38.2,-25,5.2]])W(o,6069324,I,L/2,B,.14,L),z(o,7123031,I,L-.3,B,1.15,.72,1.15,"canopy");R(o,13222578,37.5,.14,-19.2,3.4,.26,2.8,.12);for(let I of[-1.2,1.2])W(o,De,44.2+I,.72,-23.4,.16,1.44);R(o,Ce,44.2,1.46,-23.4,3,.16,1.4,.04,"wood");let a=R(o,Ce,46.2,.74,-22.2,2.4,.12,.7,.03,"wood");a.rotation.z=-.52,yt(44.2,-23.4,2.8,1.4),R(o,15254664,52.5,.08,-21.8,5.6,.16,4.4,.08),R(o,14201207,52.5,.24,-22.2,2.6,.18,2,.07),W(o,9399123,52.5,1.75,-25.2,1.25,3.5,.62),z(o,7579221,52.5,3.7,-25.2,4.6,1.25,3.8,"canopy"),yt(52.5,-25.2,1.4,1.4);for(let[I,B]of[[59.2,-25.5],[63.5,-20.8]])W(o,De,I,1.9,B,.26,3.8),z(o,14247491,I,4.1,B,3.2,2.2,3,"canopy"),yt(I,B,.4,.4);let c=W(o,7164219,68.4,.28,-21.2,.56,3.4);c.rotation.z=ye/2;for(let[I,B]of[[66.4,-22.4],[69.6,-22.2],[70.4,-19.2],[66.6,-18.2]])ct(o,Gn,4556109,I,.26,B,1.35,.72,1.05,"canopy");W(o,De,65.2,1.2,-26.4,.32,2.4),R(o,fe,65.2,2.45,-26.4,1.65,.2,1.55,.04,"wood"),Ur(o,65.2,3.28,-26.4,1.9,1.8,.65,Z,re),Nn(o,65.2,2.95,-25.55,.28),yt(65.2,-26.4,1.4,1.4);let l=v3(ot);ut(l,38.2,.09,14.8),l.rotation.y=.7;let h=M3(ot);ut(h,35.6,.09,21.8),h.rotation.y=.05;let u=S3(ot);ut(u,51.2,.09,18.5);let f=b3(ot);ut(f,50.2,.09,23.8);let d=[[Hf(ot,16775407),54.4,26.8,0],[Hf(ot,15255456),56.5,26.6,2.1],[Hf(ot,13617086),55.6,29.2,4.2]];d.forEach(([I,B,L])=>ut(I,B,.09,L));let g=dm(ot,1,be);ut(g,60.8,.14,12.6),g.rotation.y=-.35;let _=dm(ot,.62,15895861);ut(_,62.3,.18,12.8),_.rotation.y=-.65;let m=w3(ot);ut(m,62.5,.34,19.6),m.rotation.y=.25;let x=[gm(ot,!1),gm(ot,!0)],y=[[Wf(ot),68.6,15.2,0],[Wf(ot),69.8,16,1.7],[Wf(ot),68.9,16.9,3.4]];y.forEach(([I,B,L])=>ut(I,B,.14,L));let S=T3(ot);ut(S,61,.2,26.2);let M=[[pm(ot,!1),69.5,1.32,27.6,0],[pm(ot,!0),66.8,.22,29.5,1.6]];M.forEach(([I,B,L,X])=>ut(I,B,L,X));let A=A3(ot);ut(A,37.5,.26,-19.2),A.rotation.y=.25;let E=E3(ot);ut(E,44.2,1.54,-23.4),E.rotation.y=.1;let v=R3(ot);ut(v,52.5,.34,-22.2),v.rotation.y=0;let b=mm(ot,1);ut(b,61.2,.09,-16.8);let U=mm(ot,.66);ut(U,62.4,.09,-17.6);let N=C3(ot);ut(N,68,.09,-19.2);let C=I3(ot);ut(C,65.2,2.55,-26.4),Zt(35.6,24.4,"\u5582\u957F\u9888\u9E7F \xB7 \u9AD8\u9AD8",()=>{h.happyUntil=Ve+4;let I=ol(p.x,p.z)>1.5;Pt("wave",2),Jt("card");let B=zn("gaogao");me(I?B?"\u7AD9\u5728\u89C2\u666F\u9AD8\u53F0\u4E0E\u957F\u9888\u9E7F\u300C\u9AD8\u9AD8\u300D\u5E73\u89C6\uFF01\u5B83\u4F4E\u5934\u8F7B\u8E6D\u4E86\u4F60\u7684\u624B\u5FC3\u3002":"\u9AD8\u9AD8\u4ECE\u9AD8\u53F0\u8FB9\u4F38\u8FC7\u957F\u8116\u5B50\uFF0C\u6E29\u67D4\u5730\u5403\u6389\u4E86\u5AE9\u6811\u53F6\uFF01":"\u9AD8\u9AD8\u4FEF\u4E0B\u957F\u8116\u5B50\u55C5\u4E86\u55C5\u4F60\u2014\u2014\u8D70\u4E0A\u65C1\u8FB9 2.2 \u7C73\u6728\u6808\u53F0\u80FD\u548C\u5B83\u9762\u5BF9\u9762\u5E73\u89C6\u54E6\uFF01")},4.4),Zt(55.4,28,"\u5582\u4E09\u53EA\u5782\u8033\u5154",()=>{fn.rabbitHappy=Ve+3.6,Pt("wave",1.8),Jt("bell");let I=zn("rabbits");me(I?"\u7ED3\u8BC6\u4E86\u8349\u4E18\u4E0A\u7684\u4E09\u53EA\u5782\u8033\u5154\uFF01\u5B83\u4EEC\u9F50\u5237\u5237\u7AD6\u8D77\u8033\u6735\u8E66\u8FC7\u6765\u3002":"\u4E09\u53EA\u5C0F\u5154\u5B50\u5543\u7740\u80E1\u841D\u535C\uFF0C\u5C0F\u5C3E\u5DF4\u4E00\u6296\u4E00\u6296\u7684\u3002")},3),Zt(61.5,15.2,"\u6478\u6478\u6C34\u8C5A\u4E00\u5BB6",()=>{g.happyUntil=_.happyUntil=Ve+3.4,Pt("wave",1.8),Jt("card");let I=zn("youdun");me(I?"\u7ED3\u8BC6\u6C34\u8C5A\u4E00\u5BB6\u300C\u67DA\u58A9\u58A9\u4E0E\u5C0F\u6A58\u300D\uFF01\u5927\u9876\u67DA\u5B50\u3001\u5C0F\u9876\u6A58\u5B50\u7A33\u5982\u6CF0\u5C71\u3002":"\u4E00\u5927\u4E00\u5C0F\u4E24\u53EA\u6C34\u8C5A\u772F\u773C\u70B9\u5934\uFF0C\u5934\u9876\u7684\u67DA\u5B50\u548C\u6A58\u5B50\u7EB9\u4E1D\u4E0D\u52A8\u3002")},2.6),Zt(62.5,21.8,"\u9012\u8D1D\u58F3\u7ED9\u6C34\u736D\u6572\u6572",()=>{m.happyUntil=Ve+4.2,Pt("wave",1.8),Jt("bell");let I=zn("qiaoqiao");me(I?"\u7ED3\u8BC6\u6D77\u736D\u300C\u6572\u6572\u300D\uFF01\u5B83\u7FFB\u8EAB\u4EF0\u8EBA\uFF0C\u628A\u8D1D\u58F3\u653E\u5728\u809A\u76AE\u4E0A\u53EE\u5F53\u6572\u54CD\uFF01":"\u6572\u6572\u4EF0\u6CF3\u62CD\u7740\u809A\u76AE\uFF0C\u6572\u51FA\u4E00\u4E32\u6E05\u8106\u7684\u5C0F\u8282\u62CD\u3002")},2.7),Zt(66.2,21.8,"\u5582\u8377\u5858\u5C0F\u9E2D",()=>{Pt("wave",1.8),Jt("bell");let I=zn("ducks");me(I?"\u7ED3\u8BC6\u4E86\u8377\u5858\u5C0F\u9E2D\uFF01\u4E24\u53EA\u9E2D\u5B50\u6E38\u5230\u6728\u6808\u6865\u4E0B\u753B\u4E86\u4E2A\u5708\u3002":"\u560E\u560E\u4E24\u58F0\uFF0C\u5C0F\u9E2D\u5728\u7761\u83B2\u8FB9\u6E85\u8D77\u4E00\u4E32\u6C34\u82B1\u3002")},2.6),Zt(68.8,16.2,"\u5582\u706B\u70C8\u9E1F\u770B\u8D77\u821E",()=>{y.forEach(([B])=>B.happyUntil=Ve+4),Pt("wave",2),Jt("card");let I=zn("flamingos");me(I?"\u7ED3\u8BC6\u7C89\u7EA2\u706B\u70C8\u9E1F\uFF01\u4E09\u53EA\u706B\u70C8\u9E1F\u540C\u6B65\u5C55\u5F00\u7C89\u8272\u53CC\u7FFC\u7FE9\u7FE9\u8D77\u821E\u3002":"\u4E09\u53EA\u706B\u70C8\u9E1F\u9F50\u5237\u5237\u6296\u5F00\u7C89\u8272\u7FBD\u6BDB\uFF0C\u50CF\u4E00\u6735\u76DB\u5F00\u7684\u4E91\u3002")},3.1),Zt(61,28.4,"\u8F7B\u70B9\u6C34\u9762\u627E\u9E2D\u5634\u517D\u5E73\u5E73",()=>{S.happyUntil=Ve+4,Pt("wave",1.8),Jt("bell");let I=zn("pingping");me(I?"\u7ED3\u8BC6\u6FB3\u6D32\u73CD\u7A00\u52A8\u7269\u9E2D\u5634\u517D\u300C\u5E73\u5E73\u300D\uFF01\u5B83\u7FFB\u8EAB\u4EF0\u6CF3\u62CD\u6241\u5C3E\u5DF4\u6E85\u8D77\u6C34\u82B1\u3002":"\u5E73\u5E73\u6643\u7740\u5BBD\u6241\u7684\u9E2D\u5634\uFF0C\u5728\u6C34\u9762\u60A0\u95F2\u5730\u8F6C\u4E86\u4E2A\u5708\u3002")},2.6),Zt(67.8,32.4,"\u629B\u5C0F\u94F6\u9C7C\u7ED9\u51B0\u5CA9\u4F01\u9E45",()=>{M.forEach(([B])=>B.happyUntil=Ve+4.2),fn.penguinSlide=Ve,Pt("wave",2),Jt("card");let I=zn("penguins");me(I?"\u7ED3\u8BC6\u4F01\u9E45\u300C\u6447\u6447\u4E0E\u6643\u6643\u300D\uFF01\u6447\u6447\u62CD\u7740\u7FC5\u8180\u4ECE\u51B0\u5CA9\u6ED1\u68AF\u54E7\u6E9C\u6ED1\u8FDB\u4E86\u6C34\u91CC\uFF01":"\u4E24\u53EA\u4F01\u9E45\u6447\u6447\u6446\u6446\u63A5\u4F4F\u5C0F\u94F6\u9C7C\uFF0C\u5F00\u5FC3\u5F97\u8FDE\u62CD\u5C0F\u7FC5\u8180\u3002")},3),Zt(37.5,-16.8,"\u9012\u9C9C\u7AF9\u7B0B\u7ED9\u5927\u718A\u732B\u56E2\u56E2",()=>{A.happyUntil=Ve+4.2,Pt("wave",2),Jt("card");let I=zn("tuantuan");me(I?"\u7ED3\u8BC6\u4E2D\u56FD\u5927\u718A\u732B\u300C\u56E2\u56E2\u300D\uFF01\u5B83\u62B1\u7740\u9C9C\u7AF9\u7B0B\u5DE6\u53F3\u6447\u6643\u5E78\u798F\u6253\u6EDA\uFF01":"\u56E2\u56E2\u5494\u5693\u5494\u5693\u5543\u7740\u7AF9\u7B0B\uFF0C\u5706\u8033\u6735\u8DDF\u7740\u4E00\u6296\u4E00\u6296\u3002")},3.2),Zt(44.2,-21.2,"\u4E3E\u82F9\u679C\u5438\u5F15\u5C0F\u718A\u732B\u7EA2\u8C46",()=>{E.happyUntil=Ve+4,Pt("wave",2),Jt("bell");let I=zn("hongdou");me(I?"\u7ED3\u8BC6\u5C0F\u718A\u732B\u300C\u7EA2\u8C46\u300D\uFF01\u5B83\u5728\u6816\u67B6\u4E0A\u76F4\u7ACB\u8D77\u8EAB\uFF0C\u4E3E\u8D77\u53CC\u722A\u5356\u840C\u8BA8\u82F9\u679C\uFF01":"\u7EA2\u8C46\u7529\u7740\u84EC\u677E\u7684\u6761\u7EB9\u5927\u5C3E\u5DF4\uFF0C\u597D\u5947\u5730\u51D1\u8FD1\u95FB\u4E86\u95FB\u82F9\u679C\u9999\u3002")},3.2),Zt(52.5,-19.2,"\u966A\u73AF\u5C3E\u72D0\u7334\u6761\u6761\u6652\u592A\u9633",()=>{v.sunUntil=Ve+5.5,Pt("sit",3.5),Zi(.25),Jt("card");let I=zn("tiaotiao");me(I?"\u7ED3\u8BC6\u9A6C\u8FBE\u52A0\u65AF\u52A0\u73AF\u5C3E\u72D0\u7334\u300C\u6761\u6761\u300D\uFF01\u5B83\u7ACB\u523B\u76D8\u817F\u5F20\u5F00\u53CC\u81C2\u9762\u671D\u592A\u9633\u6253\u5750\u6652\u809A\u76AE\uFF01":"\u6761\u6761\u5F20\u5F00\u53CC\u81C2\u6652\u7740\u592A\u9633\uFF0C\u9ED1\u767D\u73AF\u7EB9\u957F\u5C3E\u5DF4\u60A0\u54C9\u5730\u6447\u6765\u6447\u53BB\u3002")},3),Zt(65.2,-24.2,"\u542C\u6811\u5C4B\u732B\u5934\u9E70\u5495\u5495\u8BB2\u8DA3\u4E8B",()=>{C.happyUntil=Ve+4.5,Jt("bell");let I=zn("gugu"),L=p.time>=16.5&&p.time<20.5?"\u5495\u5495\u6084\u6084\u8BF4\uFF1A\u508D\u665A\u5C0F\u732A\u300C\u732A\u76AE\u300D\u6B63\u6E9C\u8FBE\u5728 16 \u53F7\u95E8\u524D\u966A\u6A58\u732B\u67DA\u76AE\u8D34\u8D34\u5462\uFF01":p.weather===1?"\u5495\u5495\u7728\u7728\u773C\uFF1A\u4E0B\u96E8\u5929\u5927\u8C61\u300C\u8E29\u8E29\u80CC\u300D\u4F1A\u56DE\u6728\u68DA\u7529\u6C34\u73E0\uFF0C\u732A\u76AE\u8FD8\u4F1A\u6234\u4E0A\u5C0F\u8377\u53F6\u5E3D\uFF01":"\u5495\u5495\u538B\u4F4E\u58F0\u97F3\uFF1A\u8D70\u4E0A\u5357\u56ED 2.2 \u7C73\u6728\u6808\u53F0\uFF0C\u5C31\u80FD\u548C\u957F\u9888\u9E7F\u300C\u9AD8\u9AD8\u300D\u9762\u5BF9\u9762\u5E73\u89C6\uFF01";me((I?"\u7ED3\u8BC6\u732B\u5934\u9E70\u300C\u5495\u5495\u300D\uFF01":"")+L)},3),fn={elephant:l,giraffe:h,pig:u,alpaca:f,rabbits:d,capy:g,capyBaby:_,otter:m,ducks:x,flamingos:y,platypus:S,penguins:M,panda:A,redPanda:E,lemur:v,deer:b,fawn:U,kiwi:N,owl:C,steam:s,rabbitHappy:0,penguinSlide:-99}}function L3(){let i=fn.elephant,t=["\u751C\u82F9\u679C","\u80E1\u841D\u535C\u6761","\u67DA\u5B50","\u8C46\u4E73\u9762\u5305"].filter(n=>(p.item[n]||0)>0)[0];Nt("\u4E9A\u6D32\u8C61 \xB7 \u8E29\u8E29\u80CC","\u7070\u84DD\u8272\u7684\u5927\u8C61\u8E29\u8E29\u80CC\u6B63\u6162\u60A0\u60A0\u6247\u7740\u8033\u6735\u3002\u65C1\u8FB9\u94FA\u7740\u4E00\u5757\u6696\u6696\u7684\u8349\u7F16\u6309\u6469\u57AB\u3002",[["\u8BF7\u8E29\u8E29\u80CC\u677E\u677E\u80A9\uFF0815 \u5206\u949F\uFF09",()=>{i.massageUntil=Ve+4.5,i.sprayStart=Ve,Pt("sit",3.2),Zi(.25),Jt("card");let n=zn("caicaibei");p.item.\u8E29\u8E29\u80CC\u7EAA\u5FF5\u7AE0||mn("\u8E29\u8E29\u80CC\u7EAA\u5FF5\u7AE0"),me(n?"\u8E29\u8E29\u80CC\u8F7B\u624B\u8F7B\u811A\u5730\u5E2E\u4F60\u677E\u4E86\u677E\u80A9\uFF0C\u8FD8\u9001\u4E86\u4F60\u4E00\u679A\u300C\u8E29\u8E29\u80CC\u7EAA\u5FF5\u7AE0\u300D\uFF01":"\u8E29\u8E29\u80CC\u8F7B\u624B\u8F7B\u811A\u5730\u5E2E\u4F60\u677E\u4E86\u677E\u80A9\uFF0C\u6D51\u8EAB\u8F7B\u677E\u591A\u4E86\uFF01"),ii()}],[t?`\u5582\u5B83\u5403 ${t}\uFF08\u4F59 ${p.item[t]}\uFF09`:"\u6478\u6478\u957F\u9F3B\u5B50\uFF08\u95E8\u53E3\u96F6\u98DF\u8F66\u53EF\u4E70\u82F9\u679C/\u80E1\u841D\u535C\uFF09",()=>{t&&p.item[t]--,i.happyUntil=Ve+4,i.sprayStart=Ve,Pt("wave",2),Jt("bell"),zn("caicaibei"),me(t?`\u8E29\u8E29\u80CC\u5377\u8D77\u957F\u9F3B\u5B50\u63A5\u8FC7${t}\uFF0C\u5F00\u5FC3\u5730\u55B7\u51FA\u4E00\u4E32\u6676\u83B9\u5C0F\u6C34\u82B1\uFF01`:"\u8E29\u8E29\u80CC\u7528\u957F\u9F3B\u5B50\u8F7B\u8F7B\u78B0\u4E86\u78B0\u4F60\u7684\u624B\u5FC3\u3002"),ii()}],["\u67E5\u770B\u751F\u7269\u624B\u8D26",zr]])}function N3(){let i=fn.pig,t=["\u8C46\u4E73\u9762\u5305","\u751C\u82F9\u679C","\u80E1\u841D\u535C\u6761","\u67DA\u5B50"].filter(s=>(p.item[s]||0)>0)[0],n=p.time>=16.5&&p.time<20.5&&i.position.x<-100;Nt("\u81EA\u7531\u5C0F\u732A \xB7 \u732A\u76AE",n?"\u508D\u665A\u732A\u76AE\u53C8\u6E9C\u8FBE\u5230 16 \u53F7\u95E8\u524D\uFF0C\u6B63\u548C\u6A58\u732B\u300C\u67DA\u76AE\u300D\u9762\u5BF9\u9762\u8D34\u8D34\uFF01":"\u7C89\u6251\u6251\u7684\u5C0F\u732A\u732A\u76AE\u7CFB\u7740\u9752\u7EFF\u9886\u5DFE\uFF0C\u6447\u7740\u87BA\u65CB\u5C0F\u5C3E\u5DF4\u4EF0\u5934\u770B\u4F60\u3002",[["\u6478\u6478\u732A\u76AE\u5E76\u558A\u5B83\u4E00\u8D77\u6563\u6B65",()=>{i.happyUntil=Ve+3.2,i.followUntil=Ve+45,Pt("wave",1.8),Jt("cat");let s=zn("zhupi");me(s?"\u7ED3\u8BC6\u81EA\u7531\u5C0F\u732A\u300C\u732A\u76AE\u300D\uFF01\u5B83\u54FC\u5527\u7740\u8DDF\u5728\u4F60\u8EAB\u540E\u6563\u6B65\u4E86\u3002":"\u732A\u76AE\u54FC\u5527\u4E24\u58F0\u539F\u5730\u8F6C\u5708\uFF0C\u98A0\u98A0\u5730\u8DDF\u5728\u4F60\u8EAB\u540E\uFF01"),ii()}],[t?`\u5582\u5B83\u4E00\u5757 ${t}\uFF08\u4F59 ${p.item[t]}\uFF09`:"\u7ED9\u5B83\u6320\u6320\u5C0F\u809A\u76AE",()=>{t&&p.item[t]--,i.happyUntil=Ve+4,i.followUntil=Ve+75,Pt("wave",2),Jt("card"),zn("zhupi"),me(t?`\u732A\u76AE\u5927\u53E3\u5403\u6389${t}\uFF0C\u5F00\u5FC3\u5F97\u4E00\u8DEF\u5C0F\u8DD1\u8DDF\u7740\u4F60\uFF01`:"\u732A\u76AE\u8212\u670D\u5730\u54FC\u54FC\u4E24\u58F0\uFF0C\u5C0F\u5377\u5C3E\u7529\u6210\u4E86\u98CE\u8F66\u3002"),ii()}],["\u67E5\u770B\u751F\u7269\u624B\u8D26",zr]])}function D3(){let i=fn.alpaca;i.happyUntil=Ve+3.5,i.bubbleStart=Ve,Pt("wave",1.8),Jt("bell");let e=zn("maoqiu");me(e?"\u7ED3\u8BC6\u5B89\u7B2C\u65AF\u7F8A\u9A7C\u300C\u6BDB\u7403\u300D\uFF01\u5B83\u5F00\u5FC3\u8FDE\u8E66\uFF0C\u8FD8\u8C03\u76AE\u5410\u51FA\u4E00\u4E32\u4EAE\u6676\u6676\u5C0F\u6CE1\u6CE1\uFF01":"\u6BDB\u7403\u84EC\u677E\u7684\u5377\u6BDB\u8F6F\u4E4E\u4E4E\u7684\uFF0C\u51B2\u4F60\u5410\u51FA\u51E0\u4E2A\u5F69\u8679\u5C0F\u6CE1\u6CE1\u3002")}function U3(){fn.deer.happyUntil=fn.fawn.happyUntil=Ve+3.5,Pt("wave",1.8),Jt("card");let i=zn("taitai");me(i?"\u7ED3\u8BC6\u6885\u82B1\u9E7F\u5BB6\u65CF\u300C\u82D4\u82D4\u4E0E\u5C0F\u9E7F\u300D\uFF01\u5B83\u4EEC\u671D\u4F60\u793C\u8C8C\u5730\u97A0\u8EAC\u70B9\u5934\u3002":"\u5927\u9E7F\u548C\u5C0F\u9E7F\u4E00\u8D77\u70B9\u4E86\u70B9\u5934\uFF0C\u9001\u6765\u4E00\u7247\u79CB\u67AB\u7684\u6E05\u9999\u3002")}function F3(){fn.kiwi.happyUntil=Ve+3.6,Pt("wave",1.8),Jt("bell");let i=zn("kiwi");me(i?"\u7ED3\u8BC6\u65B0\u897F\u5170\u5947\u5F02\u9E1F\u300C\u6BDB\u7315\u7334\u300D\uFF01\u5706\u6EDA\u6EDA\u7684\u5B83\u6643\u7740\u957F\u5634\u55D2\u55D2\u5544\u98DF\u8FD8\u5439\u4E86\u58F0\u53E3\u54E8\uFF01":"\u6BDB\u7315\u7334\u6447\u7740\u7315\u7334\u6843\u4F3C\u7684\u5706\u8EAB\u5B50\uFF0C\u7528\u957F\u5634\u6B22\u5FEB\u5730\u5544\u7740\u82D4\u85D3\u866B\u5E72\u3002")}function O3(){if(!fn||p.inRoom||p.layer||Je)return[];let i=[],{elephant:e,pig:t,alpaca:n,deer:s,kiwi:r}=fn;return An(e.position)<4.8&&i.push({x:e.position.x,z:e.position.z,name:"\u8DDF\u5927\u8C61\u8E29\u8E29\u80CC\u73A9",fn:L3}),An(t.position)<2.3&&i.push({x:t.position.x,z:t.position.z,name:"\u6478\u6478\u5C0F\u732A\u732A\u76AE",fn:N3}),An(n.position)<2.5&&i.push({x:n.position.x,z:n.position.z,name:"\u7ED9\u7F8A\u9A7C\u6BDB\u7403\u68B3\u6BDB",fn:D3}),An(s.position)<2.6&&i.push({x:s.position.x,z:s.position.z,name:"\u5582\u6885\u82B1\u9E7F\u4E00\u5BB6",fn:U3}),An(r.position)<2.4&&i.push({x:r.position.x,z:r.position.z,name:"\u5582\u5947\u5F02\u9E1F\u6BDB\u7315\u7334",fn:F3}),i}function Gs(i,e,t,n,s){let r=e-i.position.x,o=t-i.position.z,a=gt(r,o);if(a>18)return i.position.x=e,i.position.z=t,!1;if(a<.12)return!1;let c=bt(a,n*s);i.position.x+=r/a*c,i.position.z+=o/a*c;let l=Tn(r,o),h=l-i.rotation.y;return i.rotation.y+=Tn(G(h),ke(h))*bt(1,s*8),!0}function B3(i){if(!fn)return;let e=Ve,t=p.weather===1,n=p.time>=21||p.time<6,{elephant:s,giraffe:r,pig:o,alpaca:a,rabbits:c,capy:l,capyBaby:h,otter:u,ducks:f,flamingos:d,platypus:g,penguins:_,panda:m,redPanda:x,lemur:y,deer:S,fawn:M,kiwi:A,owl:E,steam:v}=fn,b=38.2+G(e*.24)*1.9,U=14.8+ke(e*.19)*1.5;e<s.massageUntil?(b=39,U=16.4):t?(b=35.2,U=11):n&&e>=s.happyUntil&&(b=35.6,U=11.4);let N=Gs(s,b,U,1.35,i);if(e<s.massageUntil){let K=Tn(41.8-s.position.x,16.6-s.position.z);s.rotation.y+=Tn(G(K-s.rotation.y),ke(K-s.rotation.y))*bt(1,i*6)}s.tick(e,N,t,n),r.tick(e);let C=!1,I=!1;if(e<o.followUntil&&!p.inRoom&&!p.layer&&!Je){let K=p.x-o.position.x,ie=p.z-o.position.z,_e=gt(K,ie);if(_e>28)o.followUntil=0;else if(_e>1.75)C=Gs(o,p.x-K/_e*1.4,p.z-ie/_e*1.4,_e>4?3.8:2.35,i);else{let He=Tn(K,ie);o.rotation.y+=Tn(G(He-o.rotation.y),ke(He-o.rotation.y))*bt(1,i*6)}}else p.time>=16.5&&p.time<20.5?(C=Gs(o,-145.9+G(e*.6)*.35,-19.25+ke(e*.5)*.25,1.8,i),C||(o.rotation.y=-1.2)):n?(C=Gs(o,49.8,14.6,1.5,i),I=!C):C=Gs(o,51.2+G(e*.45)*2.8,18.6+ke(e*.36)*2.2,1.6,i);o.tick(e,C,t,I),Gs(a,50.2+G(e*.22)*1.8,23.8+ke(e*.18)*1.5,.9,i),a.tick(e);let L=e<fn.rabbitHappy;for(let K=0;K<c.length;K++){let[ie,_e,He,te]=c[K],Ee=ae(G(e*(L?9:3.2)+te));ut(ie,_e+G(e*.5+te)*.45,.09+Ee*(L?.28:.08),He+ke(e*.45+te)*.4),ie.rotation.y=Tn(ke(e*.5+te),-G(e*.45+te))}l.tick(e),h.tick(e+.7);for(let K=0;K<v.length;K++){let ie=(e*.42+K*.33)%1;v[K].position.y=.52+ie*.85,v[K].scale.setScalar(.11+.08*G(ie*ye))}u.tick(e);for(let K=0;K<f.length;K++){let ie=e*(.45+K*.14)+K*ye,_e=66.2+ke(ie)*(2.2-K*.65),He=19+G(ie)*(1.2-K*.25);ut(f[K],_e,.21+.015*G(e*4+K),He),f[K].rotation.y=Tn(-G(ie)*2.2,ke(ie)*1.2)}d.forEach(([K,,,ie])=>K.tick(e,ie));let X=e*.55;ut(g,61+ke(X)*1.05,.2,26.2+G(X)*.65),g.rotation.y=Tn(-G(X)*1.05,ke(X)*.65);let j=e-fn.penguinSlide;if(j>=0&&j<2.2){let K=bt(1,j/1.1);ut(_[0][0],kn(69.4,67.2,K),kn(1.32,.26,K),kn(27.6,28.4,K)),_[0][0].rotation.y=-1.3}else ut(_[0][0],69.5,1.32,27.6),_[0][0].rotation.y=-.8;_.forEach(([K,,,,ie])=>K.tick(e,ie)),m.tick(e),x.tick(e),y.tick(e);let $=Gs(S,61.2+G(e*.26)*2.4,-16.8+ke(e*.2)*1.8,1.1,i);S.tick(e,$);let ue=Gs(M,S.position.x+1.2,S.position.z-.8,1.05,i);M.tick(e,ue);let ee=Gs(A,68+G(e*.42)*1.8,-19.2+ke(e*.35)*1.3,1.2,i);A.tick(e,ee),E.tick(e,n)}var $i=[[-158,30.9,"\u8FC7\u78C5\u53F0","\u4EA4\u73ED\u524D\u8981\u4E00\u8D77\u5FF5\u51FA\u7BB1\u53F7\uFF0C\u96E8\u91CC\u5199\u7684\u7C89\u7B14\u5B57\u53C8\u6DE1\u4E86\u3002","scales",5,12],[-149,-46.7,"\u8865\u4F1E\u53F0","\u82B1\u5E8A\u7684\u6C34\u6F0F\u8FDB\u4E86\u4F1E\u6876\uFF0C\u5148\u628A\u6652\u67B6\u632A\u4E00\u6B65\u5427\u3002","mend",8,18],[-117,-125,"\u6652\u7248\u67B6","\u5E03\u6837\u8981\u80CC\u7740\u98CE\u6652\uFF0C\u8001\u7EC7\u673A\u90A3\u95F4\u5382\u623F\u6B63\u597D\u6321\u98CE\u3002","art",12,19],[-43,-111,"\u653E\u5B66\u89D2","\u7559\u4E0B\u534A\u8FB9\u957F\u51F3\u7ED9\u6765\u63A5\u5B69\u5B50\u7684\u5BB6\u957F\u3002","chalk",15,18],[35,-115,"\u6362\u4E66\u4EAD","\u4E66\u91CC\u5939\u7684\u65E7\u8F66\u7968\uFF0C\u80FD\u6362\u6765\u4E00\u4E2A\u6545\u4E8B\u3002","book",10,19],[138,-128,"\u5348\u95F4\u5531\u7247\u644A","\u4E0B\u697C\u53EA\u591F\u542C\u4E00\u9996\u6B4C\uFF0C\u56DE\u6765\u8FD8\u5F97\u53BB\u5F00\u4F1A\u3002","music",12,14],[133,-41,"\u9999\u6599\u94FA","\u4E0A\u9762\u7684\u623F\u79DF\u53C8\u6DA8\u4E86\uFF0C\u5148\u8DDF\u9694\u58C1\u5408\u79DF\u95E8\u524D\u8FD9\u534A\u5F20\u684C\u5B50\u3002","spice",16,23],[143,36,"\u591C\u73ED\u70ED\u8336","\u95E8\u7981\u8FC7\u4E86\u5341\u70B9\u624D\u653E\u6E05\u6D01\u63A8\u8F66\u8FDB\u6765\u3002","tea",19,24],[-130,109,"\u4FEE\u978B\u51F3","\u7801\u5934\u7684\u4EBA\u628A\u4E24\u53CC\u978B\u4EA4\u66FF\u7A7F\uFF0C\u4E00\u53CC\u603B\u5728\u4FEE\u3002","mend",6,13],[5,108,"\u542C\u96E8\u53F0","\u82B1\u56ED\u5F88\u5B89\u9759\uFF0C\u6765\u8C03\u7434\u7684\u5E08\u5085\u5F97\u5750\u4E24\u8D9F\u8F66\u3002","music",14,18],[127,105,"\u516C\u7528\u667E\u67B6","\u8C01\u90FD\u4E0D\u7528\u591A\u4ED8\u4E00\u4EFD\u70D8\u5E72\u94B1\uFF0C\u96E8\u5929\u5C31\u9EBB\u70E6\u4E9B\u3002","dry",8,16],[-149,147,"\u6652\u7F51\u573A","\u4E00\u6761\u6761\u637B\u7D27\uFF0C\u4E0B\u4E00\u573A\u98CE\u6765\u4E4B\u524D\u5F97\u8865\u5B8C\u3002","nets",6,15],[24,148,"\u6E05\u6668\u83DC\u644A","\u5148\u628A\u5E26\u9732\u6C34\u7684\u83DC\u7559\u7ED9\u65E9\u73ED\u4E0B\u5DE5\u7684\u4EBA\u3002","spice",5,11],[147,148,"\u4E49\u8BCA\u5019\u8BCA\u89D2","\u5750\u4E00\u4F1A\u513F\uFF0C\u53BB\u8BCA\u6240\u524D\u5148\u91CF\u91CF\u8EAB\u9AD8\u3002","chalk",9,16],[-25,-8.8,"\u5F04\u53E3\u62A5\u680F","\u65E9\u996D\u644A\u7684\u84B8\u6C7D\u906E\u4F4F\u4E86\u8F6C\u89D2\u955C\uFF0C\u64E6\u4E00\u64E6\u518D\u9A91\u8F66\u3002","mirror",5,10],[10,18.6,"\u8F66\u5E93\u4EA4\u6362\u65E5","\u628A\u591A\u4F59\u7684\u8349\u76AE\u6362\u6210\u5C0F\u77F3\u5B50\uFF0C\u518D\u628A\u65E7\u70E4\u7089\u7ED9\u90BB\u5C45\u3002","grill",14,19],[-9,14,"\u5DF7\u53E3\u501F\u4F1E","\u56DE\u6536\u7684\u74F6\u5B50\u6D17\u51C0\uFF0C\u96E8\u5929\u62FF\u6765\u63D2\u4E00\u679D\u8584\u8377\u3002","pots",7,12],[14,-6.2,"\u8857\u89D2\u996E\u6C34","\u63A5\u5B69\u5B50\u524D\u5148\u704C\u6EE1\u6C34\u74F6\u3002\u957F\u6905\u4E0B\u7761\u7740\u4E00\u53EA\u732B\u3002","water",15,19],[-53,-7.7,"\u8857\u8FB9\u82B1\u56ED","\u95E8\u53E3\u7684\u4E24\u6237\u4EBA\u5BB6\u8F6E\u6D41\u7ED9\u8FD9\u6392\u82B1\u6D47\u6C34\u3002","garden",9,15],[-30,64.9,"\u7801\u5934\u7EF3\u7ED3","\u5CB8\u5899\u68C0\u4FEE\u6682\u505C\u9760\u8239\uFF0C\u9A91\u8F66\u7684\u4EBA\u6539\u4ECE\u8857\u540E\u7ECF\u8FC7\u3002","nets",7,17],[-34,-49,"\u96E8\u68DA\u68CB\u5C40","\u9635\u96E8\u518D\u5927\uFF0C\u697C\u4E0B\u7684\u68CB\u4E5F\u4E0D\u4F1A\u505C\u3002","chess",13,20],[54,-45,"\u6A59\u6811\u5C0F\u5E7F\u573A","\u4E2D\u5348\u628A\u6905\u5B50\u653E\u56DE\u6811\u5F71\u91CC\uFF0C\u665A\u4E0A\u518D\u6446\u51FA\u6765\u5403\u996D\u3002","orange",17,22],[-56,23,"\u5171\u7528\u5DE5\u5177\u7BB1","\u5B69\u5B50\u628A\u65E7\u96E8\u9774\u5F53\u80B2\u82D7\u676F\uFF0C\u7B49\u660E\u5929\u6765\u8BA4\u9886\u3002","grow",7,12]],jm=[rn,re,pn,tn,sn,rn,$e,re,xt,Z,Ce,rn,sn,tn,$e,re,xt,sn,pn,rn,be,at,Ht];function Ld(i){let e=$i[i];return p.time>=e[5]&&p.time<e[6]}function z3(i){let[e,t,n,s,r,o,a]=$i[i],c=Ld(i),l=p.visitedStalls[i]===p.day;Nt(n,(c?s:"\u6728\u724C\u7FFB\u5230\u4E86\u80CC\u9762\u3002")+"<p>"+o+" \u2013 "+a+" \u65F6\u3000"+(p.rain?"\u96E8\u4E2D\u7684\u8857\u574A":"\u4ECA\u5929\u7684\u8857\u574A")+"</p>",[[c?l?"\u518D\u804A\u51E0\u53E5":"\u4E00\u8D77\u642D\u628A\u624B":"\u5728\u624B\u8D26\u4E0A\u8BB0\u4E0B\u65F6\u95F4",()=>{c&&!l?(p.visitedStalls[i]=p.day,mn("\u8857\u574A\u5370\u8BB0"),Pt("work",3),Zi(.25),me("\u7559\u4E0B\u4E00\u4E2A\u8857\u574A\u5370\u8BB0 \xB7 "+s,6)):me(c?s:"\u4E0B\u6B21 "+o+" \u70B9\u8DEF\u8FC7\u8FD9\u91CC\u3002",5)}],...i===2||i===4||i===1?[["\u8857\u574A\u7684\u6765\u4FE1",()=>y1(i===2?1:i===4?0:2)]]:[]])}function k3(i){let[e,t,n,s,r]=$i[i],o=jm[i],a=O(Ze(e,t),e,.065,t-1.44);Zt(e,t,n,()=>z3(i),1.52),yt(e,t-1.44,2.31,.85),Xn(a,0,0,4.08,2.35,.016);let c=["garden","grow","orange","water","chess","grill"].includes(r);if(D(a,c?13080423:11770243,0,-.013,0,3.84,.042,1.84,"paving"),!c&&!["dry","nets","art","mirror","chalk"].includes(r)){for(let l of[-1,1])W(a,fe,l*1.31,1.31,-.24,.088,2.62);Vo(a,0,2.76,-.53,3.14,o),R(a,o,0,.44,0,2.45,.85,.87,.064,"wood"),R(a,Z,0,.9,0,2.61,.115,1,.054)}if(r==="art"||r==="dry"||r==="nets"){for(let l of[-1,1])W(a,Ce,l*1.54,1.2,0,.127,2.45);if(r==="nets"){for(let l=-7;l<=7;l++)for(let h of[-1,1])je(a,tt,[l*.17,2.3,0],[l*.17+h*.45,.6,0],.02);je(a,De,[-1.55,2.31,0],[1.55,2.31,0],.067);for(let l=0;l<4;l++)Kt(a,Ce,.86,.12+l*.09,.34,.4,.054,!0)}else Co(a,0,2.2,0,i);bi(a,-.82,.07,.22,xt,1)}else if(r==="mirror"||r==="chalk"){for(let l of[-1,1])W(a,fe,l*1.1,1,0,.096,2);R(a,De,0,1.44,0,2.51,1.38,.18),D(a,re,0,1.44,.11,2.39,1.27,.064);for(let l=0;l<6;l++)D(a,[St,be,at][l%3],l*.35-.86,1.46+ln(.19),.16,.31,.52,.031).rotation.z=ln(.19);r==="mirror"&&(W(a,$e,.97,1.36,0,.126,2.76),z(a,xt,.97,2.55,0,.82,.82,.22),Kt(a,$e,.97,2.55,.09,.41,.056))}else if(r==="garden"||r==="grow"||r==="pots"){for(let l=-2;l<=2;l++)Mn(a,.58*l,c?.1:.97,0,.46+Wn()*.35,l%2?Ce:o);if(r==="grow"){for(let l of[-1,1])je(a,Ce,[l,0,0],[l,2.1,0],.072);for(let l=0;l<4;l++)D(a,fe,0,.99+l*.26,0,2.48,.12,.09);for(let l=-2;l<=2;l++)D(a,re,l*.38,1.42,.11,.067,.94,.08),D(a,Z,l*.38,1,.14,.3,.24,.07)}}else if(r==="water"){W(a,sn,0,.72,0,.48,1.44),W(a,re,0,.78,.39,.59,.35,1.4),W(a,xt,0,.951,.39,.75,.02),je(a,Z,[0,1.31,0],[0,1.31,.38],.09);for(let l of[-1,1])Mn(a,l*1.33,0,0,.79)}else if(r==="chess"||r==="orange"){if(W(a,fe,0,.35,0,.37,.72),D(a,tt,0,.76,0,1.34,.09,1.12),r==="chess")for(let l=0;l<8;l++)for(let h=0;h<8;h++)(l+h)%2&&D(a,De,l*.13-.45,.81,h*.13-.45,.13,.02,.13),(h===0||h===7)&&W(a,h?$e:St,l*.13-.45,.87,h*.13-.45,.09,.12);else{bi(a,0,.83,0,be),W(a,fe,1.53,1.4,0,.21,2.8),ct(a,Gn,sn,1.53,2.93,0,3.25,2.4,3.15,"canopy");for(let l=0;l<17;l++)z(a,be,1.53+1.44*G(l*2.4),2.56+ln(.52),1.44*ke(l*2.4),.27)}for(let l of[-1,1])W(a,o,l,.26,0,.64,.52)}else if(r==="grill"){for(let l of[-1,1])je(a,de,[l*.36,0,0],[0,.95,0],.074);z(a,$e,0,.97,0,1.32,.98,1.24),W(a,de,0,.99,0,1.34,.085),R(a,De,0,1.47,0,.34,.11,.12);for(let l=0;l<8;l++)ct(a,Yi,12624766,ln(1.74),.05,.62+ln(.21),.47,.23,.38);Mn(a,-1.21,0,0,.67)}else if(r==="music"){R(a,fe,0,1.21,0,1.14,.46,.73);for(let l of[-1,1])Kt(a,de,l*.29,1.2,.37,.16,.052);bi(a,-.91,.98,0,o,1)}else if(r==="mend"){Kt(a,de,-.54,1.39,0,.45,.066);for(let l=0;l<10;l++)je(a,Z,[-.54,1.39,0],[-.54+.44*ke(l*.65),1.39+.44*G(l*.65),0],.017);bi(a,.65,.97,0,o,1)}else{for(let l of[-1,1])bi(a,l*.61,.98,0,l<0?be:$e,r!=="spice");if(r==="tea")for(let l=-1;l<=1;l++)W(a,Z,l*.31,1.49,.18,.2,.32)}}function G3(){$i.forEach((i,e)=>k3(e));for(let[i,e,t,n,s]of[[-185,-39,-95,-40,2.7],[-181,-120,-106,-120,1.9],[97,-45,179,-40,3.1],[11,-115,72,-112,2.8],[-70,133,71,133,2.1],[97,-132,187,-128,4.7],[-14,-14,-7,-20,1.7],[-72,49,-24,49,1.35],[32,-27,70,-27,1.26],[-70,25,-38,25,1.4]]){let r=Math.ceil(gt(i-t,e-n)/2);for(let o=0;o<r;o++){let a=o/r,c=kn(i,t,a),l=kn(e,n,a)+s*G(a*6.28),h=Ze(c,l);if(ct(h,Yi,13021849,c,.03,l,5,.065,3.36,"paving"),o%3===0){for(let u of[-1,1])if(!(o%6===0&&u<0))for(let f=0;f<6;f++)ct(h,Yi,f%2?11056471:Ht,c+ln(1.18),.16,l+u*2+ln(.48),.97,.57,.76,"canopy")}}}for(let[i,e,t]of[[-139,-21,4.42],[-163,-21,4.7],[112,-40,13],[155,-39,12]]){let n=Ze(i,e);for(let s of[-1,1])W(n,fe,i,1.95,e+s*t/2,.094,3.9);for(let s=0;s<10;s++){let r=o=>[i,3.87-.68*G(ye*o/10),e+t*(o/10-.5)];if(je(n,de,r(s),r(s+1),.043),s%2){let[o,a,c]=r(s);z(n,s%3?at:be,o,a-.23,c,.32,.49,.32)}}}for(let i=0;i<17;i++){let e=-10.39+Wn()*.51,t=8+Wn()*16;ae(t-16.7)>1.2&&Mn(Ze(e,t),e,.04,t,.29+Wn()*.26,i%2?fe:xt)}for(let i of[-1,1])for(let e=0;e<5;e++){let t=-64+i*1.33,n=25+e*1.27,s=Ze(t,n);D(s,fe,t,.255,n,.128,.42,1.3,"wood"),i===1&&D(s,De,t-1.33,.17,n,2.61,.18,1.21),W(s,Ce,t,.94,n,.065,1.82),je(s,sn,[t,.4,n],[t+.18*i,1.72,n+.09],.04);for(let r=0;r<6;r++){let o=r*.2;ct(s,qi,r%2?Ht:sn,t+ln(.16),.56+o,n,.43,.17,.42,"canopy"),z(s,r%2?$e:be,t+.15,.57+o,n+.14,.162)}}for(let i=0;i<10;i++){let e=-76+i*1.52,t=64.85,n=Ze(e,t);i%2===0&&Br(O(n,e,.09,t,.62)),W(n,re,e,.64,66.29,.134,1.24),i<9&&je(n,fe,[e,1.11,66.29],[e+1.53,1.11,66.29],.13)}for(let i=0;i<28;i++)D(Ze(-8,17),de,-8.56,.071,7+i*.69,.26,.035,.46)}var Qm=[],V3=[],e1=[],t1=[];function Ao(i,e,t,n){let s=O(ot,i,Ho(i,e)+.073,e);n(s),cn(s),Qm.push({x:i,z:e,test:t,o:s})}function Dr(i,e,t,n,s){let r=O(i,e,t,n);D(r,De,0,.072,0,.86,.14,.57,"wood");for(let o of[-1,1])for(let a of[.12,.26])D(r,Ce,0,a,.28*o,.87,.108,.038,"wood"),D(r,fe,.425*o,a,0,.053,.115,.55,"wood");for(let o=0;o<8;o++)if(s===0){let a=O(r,(o-3.5)*.095,.32,0,.06);D(a,[re,$e,rn,Z][o%4],0,0,0,.087,.36+.08*G(o),.34),D(a,tt,0,.085,.176,.057,.038,.01)}else ct(r,Yi,[be,12271913,Ht][s%3],(o%4-1.5)*.195,.291,.21*(Math.floor(o/4)-.5),.233,.262,.23)}function xm(i,e,t,n,s){let r=O(i,e,t,n);W(r,de,0,.296,0,.037,.5),W(r,s,0,-.16,0,.412,.492,1,"felt",12);for(let o of[-1,1])W(r,De,0,-.16+o*.261,0,.32,.069);Nn(r,0,-.18,.116,.267),je(r,be,[0,-.39,0],[0,-.69,0],.047)}function H3(){let i=Ys;Ys=82123;for(let[t,n]of[[-113,-127.6],[-153,-39.9],[17,105],[110,-37],[141,32],[-39,-141],[67,18],[-124,142]]){let s=Ze(t,n);Do(s,t,n),V3.push([t,n]),Zt(t,n+.93,"\u5750\u4E0B\u770B\u8857\u666F",()=>{Ws={x:p.x,z:p.z,outdoor:!0},Dn=!1,vi=!0,p.x=t-.29,p.z=n+.12,p.facing=0,me("E \u8D77\u8EAB \xB7 Y \u770B\u8857\u574A\u8FD1\u51B5")},1.31),D(s,Z,t+.67,.604,n,.51,.027,.36).rotation.y=.16;for(let r=0;r<4;r++)D(s,de,t+.69,.62,n+.054*r-.096,.34,.01,.015)}Ao(-111,-129.92,(t,n)=>t>=9&&t<21&&n!==1,t=>{for(let n=-1;n<=1;n++)Dr(t,n,.08,.08,0);en(t,"\u4E00\u672C\u6362\u4E00\u672C",0,.74,.06,1.44,.4,"#913d31"),je(t,fe,[0,.05,0],[0,.94,0],.07)});for(let t=0;t<4;t++)Ao(113,-33.8,(n,s)=>s!==1&&n>7&&n<22&&(p.season||0)===t,n=>{let s=[re,at,pn,rn][t];D(n,Ce,0,.46,0,1.97,.88,.87,"wood");for(let r=-1;r<=1;r++)t===1?Mn(n,r*.59,.91,0,.54):t===3?(W(n,Z,r*.54,1.03,0,.34,.27),W(n,s,r*.54,1.17,0,.36,.06)):ct(n,Gn,t?l1:Ht,r*.54,1.08,0,.57,.41,.54);en(n,["\u51B0\u897F\u74DC","\u6625\u82D7","\u5357\u74DC","\u70ED\u8C46\u6D46"][t],0,.59,.454,1.27,.455)});for(let[t,n]of[[123,37],[23,37]]){let s=Ze(t,n);for(let r of[-1,1])D(s,de,t+r*1.88,1.38,n-1.21,.112,2.8,.117,"steel");R(s,re,t,2.86,n-.78,4.45,.23,1.56,.098),D(s,tt,t,2.71,n-.08,4.43,.075,.068),D(s,rn,t,1.32,n-1.19,3.79,.11,.1),en(s,"B2   \u6CB3\u6E7E\u73AF\u884C",t,2.03,n-1.17,2.33,.55)}let e=O(Ze(-15,-151),-15,0,-151);for(let t of[-1,1])D(e,re,.65*t,3.5,0,.19,7,.3);R(e,Z,0,6.64,0,2.12,2.52,.74,.19);for(let t=0;t<12;t++)D(e,pn,.68*G(t*ye/6),6.6+.68*ke(t*ye/6),.397,.066,.137,.056).rotation.z=-t*ye/6;je(e,de,[0,6.6,.42],[-.31,6.93,.42],.089),je(e,de,[0,6.6,.42],[.54,6.69,.42],.072),W(e,re,0,8.21,0,3.32,.91,.16,"steel",4).rotation.y=.786;for(let t=-1;t<2;t++)xm(e,t*.47,5.36,.15,t?$e:be);for(let t=102;t<165;t+=9){let n=Ze(t,-33);for(let s=0;s<7;s++){je(n,de,[t+(s-3)*1.15,4.05+(s-3)**2*.058,-32.84],[t+(s-2)*1.15,4.05+(s-2)**2*.058,-32.84],.044);let r=s-3;xm(n,t+r*1.15,3.54+r*r*.058,-32.84,[pn,be,re][s%3])}Ao(t,-31.93,(s,r)=>s>16&&s<23.5&&r!==1,s=>{for(let r=-1;r<=1;r++)Dr(s,r,.08,0,1+(t+r)%3);for(let r of[-1,1])W(s,de,r*1.28,1.25,-.27,.071,2.5),Nn(s,r*1.28,2.14,-.1,.33);Vo(s,0,2.61,-.42,3.06,t%2?re:$e)})}for(let[t,[n,s,,,r,o,a]]of $i.entries())Ao(n,s-1.14,(c,l)=>c>=o&&c<a&&l!==1,c=>{let l=O(c,t%2?-1.28:1.28,0,0,.17);[4,1,5,14,18].includes(t)?Dr(l,0,.02,0,0):[3,10,17,20,13,21,8].includes(t)?(W(l,fe,0,.34,0,.23,.66),W(l,Z,0,.664,0,.77,.085),W(l,re,0,.812,0,.216,.22,1.12,"glaze"),Kt(l,re,.12,.81,0,.074,.021)):[12,6,16,22,15].includes(t)?Dr(l,0,0,0,t%3+1):(D(l,jm[t],0,.26,0,.61,.49,.48),D(l,St,0,.26,.25,.19,.48,.015))}),Ao(n,s-1,(c,l)=>l===1||l===2,c=>{let l=t%2?-1.34:1.34;W(c,De,l,1.04,0,.048,2.08),W(c,t%2?re:at,l,2.09,0,1.77,.39,.074,"felt",12)});for(let t=0;t<7;t++){let n=O(ot),s=[4815472,15839058,9351867,9518634,Z][t%5];R(n,s,0,.61,0,3.32,.88,1.62,.32),R(n,de,-.18,1.14,0,2.27,.88,1.52,.27,"glass"),R(n,s,-.18,1.62,0,2.27,.18,1.52,.078),t%3===0&&(R(n,Z,-.65,1.46,0,2.09,1.74,1.67,.15),D(n,re,-.62,1.25,.84,2.09,.21,.03));for(let r of[-1,1]){D(n,s,.03,1.29,.742*r,.12,.58,.096),R(n,St,1.62,.76,.48*r,.122,.181,.32,.06),R(n,$e,-1.62,.76,.48*r,.122,.181,.32,.06);for(let o of[-1,1]){let a=O(n,o*1.12,.36,r*.77);a.rotation.x=1.571,W(a,de,0,0,0,.668,.23),W(a,Z,0,r*.127,0,.369,.052)}}cn(n),Xn(n,0,0,4.11,2.33,.052),e1.push(n)}for(let t=0;t<13;t++){let n=O(ot);for(let s of[-1,1])ct(n,qi,s===1?be:Z,s*.072,0,0,.189,.084,.156).rotation.z=s*.41;t1.push(n)}Ys=i}function W3(){let i=p.time,e=p.weather,t=Je||p;for(let n of Qm)n.o.visible=!p.inRoom&&!p.layer&&gt(n.x-t.x,n.z-t.z)<62&&n.test(i,e);for(let[n,s]of e1.entries()){let r=n%2?1:-1,o=(Ve*(n===6?4.3:5.3)+n*56)%406-203,a=r*o,c=(n<4?-82:140)+r*2.04+Cd(a,n<4?-82:140);s.visible=!p.inRoom&&!p.layer&&(n%3===0||i>6&&i<22)&&gt(a-t.x,c-t.z)<94&&gt(a-p.x,c-p.z)>2.23,s.visible&&(ut(s,a,En(a,c)+.046,c),s.rotation.y=r===1?0:ye)}for(let[n,s]of t1.entries()){let[r,o]=$i[n*7%23],a=Ve*1.55+n;s.visible=e!==1&&i>6&&i<18&&p.season!==3&&gt(t.x-r,t.z-o)<34,s.visible&&(ut(s,r+G(a)*2,En(r,o)+1.18+.26*G(a*2),o+ke(a*.73)),s.rotation.y=a,s.rotation.x=G(a*12))}}var cl=O(ot),kh=O(ot),Gh=O(ot);function X3(){let i=O(ot);a3(i),l3(),c3();for(let[e,t,n,s]of wi.roads){let r=n-e,o=t-s,a=gt(r,o),c=O(i,e,0,-t,-Tn(o,r));c.userData.street=!0,r&&(t===82||t===-140)&&(c.userData.avenue=-t);for(let[l,h,u]of[[12.8,.016,14402462],[8.7,.026,16113347],[8.2,.034,9801095]])D(c,u,a/2,h+(r?.003:0),0,a,.015,l,l===8.2?"road":"paving");for(let l=3;l<a;l+=6){let h=e+r*l/a,u=-t+o*l/a;ae(u-83)<16||ae(ae(h)-82)<6&&r||!r&&bt(ae(u),ae(u+82),ae(u-42),ae(u-140))<6||(t!==0&&D(c,Z,l,.048,0,2,.01,.119),c.userData.avenue&&(u+=Cd(h,-t)),l%24===3&&jv(Ze(h,u),h+(r?0:5.76),u+(r?5.82:0)))}}for(let e of[-82,82,0])for(let t of[-82,0,42,140])if(!(!e&&t>42))for(let n=-3;n<=3;n++)for(let s of[-1,1])D(i,St,e+s*6,.055,t+n,2,.012,.49);for(let e of[-82,82])for(let t=0;t<30;t++){let n=.49*G((t+.5)*ye/30);D(i,10062726,e,n-.064,68.5+t,12,.237,1.01).rotation.x=-.051*ke(t*ye/30);for(let s of[-1,1]){let r=e+s*5.9;D(i,Z,r,n+.34,68.5+t,.21,.7,1.01),D(i,re,r,n+.81,68.5+t,.32,.21,1.06)}}for(let e of[-.71,.71])D(i,de,0,.061,e,384,.03,.084);for(let e=-190;e<192;e+=20)W(i,re,e,2.81,-3.19,.142,5.6),D(i,re,e,5.58,-1.45,.13,.16,3.8);D(i,De,0,5.53,0,384,.033,.048),Rd(i);for(let e=-186;e<190;e+=19)for(let t of[66,100])ae(ae(e)-82)>8&&ae(e)>73&&Ni(e,t,4+Wn()*3);cn(i)}function q3(){let i={1:"cargo",7:"shop",16:"lane",17:"guest",32:"north",37:"print",43:"court",50:"library",52:"commons",61:"cafe",62:"supper",70:"studio",71:"office",82:"west",88:"villa",89:"music",95:"strand",101:"east",104:"clinic"},e={0:"\u51B7\u94FE\u4ED3",2:"\u7EF4\u4FEE\u5E93",3:"\u6CB3\u8FD0\u8F6C\u4ED3",5:"\u591C\u73ED\u98DF\u5802",6:"\u4E91\u541E\u94FA",9:"\u5C0F\u96EA\u7406\u53D1",11:"\u7CD6\u6C34",13:"\u4FEE\u4F1E",14:"\u65E7\u5F71\u7247",15:"\u5357\u98CE\u5496\u5561",16:"\u67DA\u706F\u91CC 16",17:"27 \u53F7",89:"\u542C\u6F6E\u5385",19:"\u7D20\u9762",21:"\u4FEE\u8F66",22:"\u9488\u7EC7\u4F5C\u574A",23:"\u8C46\u82B1",29:"\u663C\u591C\u6D17\u8863",36:"\u8001\u7EC7\u673A",38:"\u7EC7\u7269\u5C55",39:"\u8D64\u571F\u9676\u574A",40:"\u72EC\u7ACB\u4E66\u5C4B",41:"\u952F\u6728\u95F4",42:"\u6253\u7248",44:"\u793E\u533A\u8D85\u5E02",48:"\u5317\u82D1\u6258\u80B2",49:"\u677E\u5EAD\u5C0F\u5B66",54:"\u4E91\u53F0\u53CC\u5854",55:"\u4E91\u53F0\u4E1C\u5EA7",57:"\u521B\u4E1A\u5DE5\u573A",58:"\u4E91\u4EAB\u9910\u5385",59:"Chai \u8336",60:"\u9999\u6599\u884C",63:"Roti",64:"\u5C0F\u98DF\u5802",65:"\u5357\u6D0B\u767E\u8D27",66:"Re:Use",67:"\u7C73\u7C89",68:"\u4FEE\u8868",69:"Bakery",72:"\u6F6E\u95E8\u5927\u9152\u5E97",73:"\u79D1\u6280\u9986",74:"\u6E2F\u6E7E\u5348\u9910",75:"\u8BBE\u8BA1\u4E8B\u52A1\u6240",77:"\u9020\u8239\u574A",79:"\u4FEE\u7406",81:"\u7535\u673A\u793E",83:"\u5E06\u5E03\u884C",85:"\u78E8\u574A",92:"\u6587\u5177",93:"\u65E9\u9910",94:"\u6742\u5FD7",96:"\u6258\u7BA1",97:"\u6C64\u5C4B",98:"\u836F\u5C40",99:"\u852C\u679C",100:"\u5496\u5561",105:"\u6CB3\u6E7E\u9605\u89C8\u5BA4"};wi.blocks.forEach(({id:n,k:s,x:r,y:o,w:a,d:c,n:l,a:h},u)=>{[36,39,41,42,57,77,79,83,85,97,99,28,25,33,11].includes(u)&&(h+=(u%2?-1:1)*(u>35?4.3:7.7)),u>=59&&u<66&&(o+=1.46*G(u*1.2)),[21,24,26,30,34,13,10].includes(u)&&(o+=.98);let f=Vh.get(u)?.id||i[u],d=u>=5&&u<=12||u>=59&&u<=65||["clinic","yards","strand"].includes(n)||u===74||u===75;Jm(n,s,r,-o,a,c,s==="site"?6:l,u,Vh.get(u)?.name||e[u]||tl.find(g=>g.id===f)?.name||"",(d?ye:0)+h*ye/180,f)});for(let n of Zs){if(Vh.has(n.num)||!n.title||n.key&&tl.some(o=>o.id===n.key)||["guest","floral","music"].includes(n.key))continue;let s=/书|影片|阅览|杂志/.test(n.title)?[["\u9ED1\u80F6\u5531\u7247",24],["\u65E7\u753B\u62A5",7]]:/咖啡|Koffie|Kopi/.test(n.title)?[["\u5357\u98CE\u5496\u5561",12]]:/花舍|超市|蔬果|百货/.test(n.title)?[["\u6842\u82B1",5],["\u82B1\u79CD",2],["\u67DA\u5B50",3]]:/食|汤|茶|早餐|面|午餐|Pain|Chai|Pan|Roti|Bakery|麦穗|便当|豆花|米粉/.test(n.title)?[["\u6C64\u9762",8],["\u8C46\u4E73\u9762\u5305",5]]:null,r=wi.places.find(o=>o.id===n.id);Zt(n.dx,n.dz,n.title,()=>s?vl(n.title,6,22,...s):Nt(n.title,r.use+"<p>"+k1[wi.places.indexOf(r)]+"</p>",[["\u67E5\u770B\u8857\u533A",()=>Go(wi.places.indexOf(r))]]))}for(let n of[-62.5,-37.5,-12.5,12.5,37.5,62.5]){let s=Ze(n,108);Si(n,107,22,10,4),R(s,Z,n,.099,106,10.6,.2,5.6,.1),R(s,5618873,n,.198,106,10,.13,5,.05,"water"),nd(s,n+7.53,107),Ni(n-8,106,5.7),yt(n,106,10,5);for(let r of[-1,1])yt(n+r*11,116,1.08,25.9);for(let r of[-1,1])R(s,Ht,n+r*11,.63,116,1.1,1.26,26,.36,"grass")}for(let[n,s,r,o]of[[-52,-117,35,8],[-35,-147,27,8],[24,-123,25,20],[134,-185,30,7],[135,-130,13,12],[98,-169,10,32],[111,-45,28,9],[-146,-51,9,14],[-102,37,14,6],[-45,48,41,6],[111,103,30,6],[-149,103,39,6],[164,102,29,6],[109,64,29,5],[-158,-149,58,7],[17,-53,13,31]]){Si(n,s,r,o,Math.ceil(r*o/12));for(let a=-r/2+2;a<r/2;a+=7)Ni(n+a,s+ln(o*.28),4+Wn()*3.7);Do(Ze(n,s),n,s+o*.5+.18)}for(let n of[98,106,114,123,131,139,148,156,164,174,182]){Io(n,-33,dn(["\u665A\u5E02 \xB7 \u67D1\u6A58","Makan","\u8336\u70B9","Mesa","\u9EBA\u5C4B"]),[["\u67DA\u5B50",3],["\u6C64\u9762",8]],dn([re,$e,Ce]),7,24);let s=Ze(n,-33);for(let r=-2;r<=2;r++)Nn(s,n+r*1.8,3.66+.11*r*r,-33,.42);je(s,De,[n-4.5,4.42,-33],[n+4.5,4.42,-33],.055)}for(let n of[40,48,56,64])Io(n,-7.4,"\u82B1\u5E02",[["\u6842\u82B1",5],["\u82B1\u79CD",2]],sn);for(let n of[-171,-122,-104])wd(Ze(n,33),n,33);for(let n of[-180,-168,-147,-135,-114,-101]){let s=Ze(n,45);for(let r=0;r<(n%2?2:1);r++){let o=dn([$e,re,Ce,rn]);R(s,o,n,1.37+r*2.63,45,8.81,2.61,3.02);for(let a=-4;a<=4;a+=.48)D(s,qt(o,.74),n+a,1.37+r*2.63,46.57,.17,2.37,.16)}yt(n,45,8.8,3)}for(let[n,s]of[[-188,-133],[-151,-105],[-189,157],[-91,157]]){let r=Ze(n,s);W(r,pn,n,9,s,3.53,18,.58,"brick");for(let o of[0,1,2])W(r,Z,n,17-o*1.1,s,2.38,.41)}for(let n=-187;n<-92;n+=2)D(Ze(n,-155),fe,n,.076,-155,.41,.086,3);for(let n of[-156,-154])D(Ze(-140,n),de,-140,.137,n,98,.14,.122);for(let n=0;n<5;n++){let s=-177+n*6,r=Ze(s,-121);W(r,n%2?re:pn,s,1,-121,1.3,2,.51),Kt(r,Ce,s,2.6,-121,1.24,.22)}let t=Ze(131,23);R(t,xt,131,22,21,18,3.46,5,.55,"glass");for(let n of[20.3,23.7])R(t,Z,131,n,21,18,.39,5.51);for(let n of[100,130,162,180])Si(n,36,12,3),Ni(n,36,4.1);for(let n of[13,37,66,-63,-35]){let s=n>0?-113:-111;id(n,s,xt)}for(let[n,s]of[[23,-125],[-55,-118],[45,15]]){let r=Ze(n,s);for(let o of[-1,1])for(let a of[-1,1])je(r,$e,[n+o*1.8,.06,s+a],[n+o*1.8,3,s],.16);R(r,be,n,3,s,4,.2,.2);for(let o of[-1,1]){for(let a of[-1,1])je(r,De,[n+o+.34*a,3,s],[n+o+.34*a,.67,s],.044);R(r,re,n+o,.65,s,.91,.12,.51)}}for(let[n,s]of[[-145,-55],[-151,-51],[-163,-22],[-126,-22],[-149,-90],[156,-40],[50,30]])Oh(Ze(n,s),n,s,4.89);zh(-141.4,-22.37),zh(40,-29),zh(45,146),Io(-146,37,"\u8239\u5DE5\u7076",[["\u8239\u575E\u5957\u9910",13]],$e),R(cl,fe,-139,1.5,-39,5,3,.36),en(cl,"\u4F4F\u6237\u901A\u9053 \xB7 \u5F85\u8BAE",-139,2,-38.77,3,.62),R(Gh,xt,-139,3,-39,5,.23,4);for(let n of[-1,1])W(Gh,fe,-139+n*2.32,1.52,-39,.23,3);D(kh,fe,-10,-.08,83,4,.29,31,"wood");for(let n of[-1,1]){D(kh,re,-10+n*1.94,.96,83,.16,.16,30);for(let s=68;s<99;s+=2)W(kh,Z,-10+n*1.94,.49,s,.13,.99)}for(let[n,s]of[[-55,71],[-41,72],[61,71],[151,95],[-141,94]]){let r=Ze(n,s);z(r,$e,n,-.16,s,4.81,1.18,1.87),z(r,tt,n,.27,s,4.08,.52,1.46),W(r,fe,n,1.64,s,.103,3.2),R(r,St,n+.65,2.5,s,1.25,1.13,.087)}Y3(),G3(),H3(),r3();for(let n of Ro.values())Rd(n.p),cn(n.p);cl.position.y=Gh.position.y=En(-139,-39)}function Y3(){for(let[i,e]of wi.places.entries())for(let[t,n,s,r]of e.box){let o=[11840660,14004117,12557184,13287059,14864038,14076336,14066042,11254962,13348746,10535805,14334615,11906201,14596496,15124122][i]||[13286044,11782009,12627872][i%3],a=Ze((t+s)/2,-(n+r)/2);D(a,o,(t+s)/2,.018,-(n+r)/2,s-t-.2,.007,r-n-.2,"paving")}for(let i of Zs){let{x:e,z:t,k:n,id:s,w:r,d:o,num:a,dx:c,dz:l,rot:h,h:u}=i;if(n==="site")continue;let f=Ze(e,t),d=O(f,e,0,t,h);if(D(d,11440759,0,.024,0,r+.96,.003,o+.95,"paving"),s!=="lane"){if(s==="villa")for(let g of[-1,1]){R(d,Z,g*r*.28,3.42,-o/2-.81,r*.43,.22,1.95);for(let _=0;_<=8;_++)D(d,re,g*r*.28+r*.047*(_-4),3.96,-o/2-1.65,.07,1.08,.07);R(d,re,g*r*.28,4.53,-o/2-1.65,r*.43,.16,.16)}if(r>13&&s!=="NL")for(let g of[-1,1]){let _=g*r*.36,m=o*.5+1.18;R(d,Z,_,.29,m,r*.18,.45,1.07,.12);for(let x=-2;x<=2;x++)ct(d,Gn,x%2?Ht:sn,_+x*r*.032,.74+ln(.11),m,r*.059,.92,.89,"canopy")}}}for(let[i,e,t]of[[-184,131,10],[91,130,10],[-73,145,15],[-182,-89,9],[94,-89,9],[94,145,10],[88,-4.9,10],[-71,-29,4],[-68,38,5],[8,4.9,6],[-68,-77,5],[98,6,7],[-185,6.1,8]])for(let n=0;n<t;n++){let s=i+9.4*n;ae(ae(s)-82)<5||ae(s)<5||(Ni(s,e,3.72+ln(1)),n%2===1&&Si(s,e,4.35,1.67,4))}for(let[i,e]of[[-101,-119],[-39,-146],[124,-137],[100,-119],[-66,51],[176,35],[-42,102],[92,105],[57,134],[167,131],[-117,132],[60,-26]])wd(Ze(i,e),i,e);for(let i of[-65,-20,31,101,145])for(let e of[-79,137]){let t=Ze(i,e);for(let n=0;n<3;n++)D(t,Z,i+5*n,.054,e,.099,.013,1.9)}for(let i of[102,128,162,-41,-114])for(let e of[-80,138]){let t=O(Ze(i,e),i,0,e);R(t,dn([$e,xt,tn,tt]),0,.61,0,4.24,.88,1.9,.29),R(t,de,.18,1.17,0,2.65,.86,1.72,.33,"glass"),R(t,St,.21,1.62,0,2.21,.14,1.67,.068);for(let n of[-1,1])for(let s of[-1,1])z(t,de,1.29*n,.46,s*.89,.82,.82,.38),z(t,tt,1.29*n,.46,s*1.03,.46,.46,.09);yt(i,e,4.23,1.87)}for(let i of[-187,-176,-159,-142,-116,-94]){let e=Ze(i,-42);for(let t of[-38,-42])D(e,Z,i,.043,t,3.91,.009,.087)}for(let i of[-173,-107,-134]){let e=Ze(i,38);R(e,be,i,.67,38,2.4,1.11,1.5,.21);for(let t of[-1,1]){for(let n of[-1,1])z(e,de,i+.77*n,.4,38+t*.67,.73,.8,.39);D(e,de,i+1.26,1.36,38+t*.49,.12,2.66,.14),D(e,de,i+2,.22,38+t*.49,1.5,.11,.17)}R(e,re,i-.3,2.54,38,2.18,.13,1.5),yt(i,38,2.48,1.5)}for(let[i,e]of[[-31,-15],[36,15],[66,54],[165,-43],[174,102],[-161,-85],[-172,130],[-65,-113],[31,-111]]){let t=O(Ze(i,e),i,.09,e);Br(t);let n=Br(t);ut(n,1,0,0)}for(let[i,e,t,n]of[[-145,-21,98,2],[-144,-42,96,3],[138,-30,96,3],[141,-37,97,3],[-42,51,60,2],[45,51,60,2],[-142,32,96,4],[51,-29,46,4],[137,130,97,3],[42,1,3,1]]){let s=Ze(i,e);D(s,15057815,i,.036,e,t,.009,n,"paving");for(let r=-t/2+2;r<t/2;r+=2)D(s,11901562,i+r,.043,e,.026,.004,n)}for(let[i,e]of[[40,38],[-45,-93],[-66,-156],[138,-114]]){let t=Ze(i,e);W(t,Z,i,.24,e,5.1,.52),W(t,5743004,i,.52,e,4.67,.15,1,"water"),W(t,Z,i,1.21,e,.57,1.52),W(t,tt,i,1.59,e,1.41,.51,1.58),z(t,re,i,2.21,e,.67,.85,.67),yt(i,e,4.11,4.11)}for(let[i,e]of[[-161,-47],[-124,-36],[-108,-59],[-173,-58],[-153,-19.95]]){let t=Ze(i,e);for(let n=0;n<3;n++)Mn(t,i+n*.58,0,e,.52+n*.16)}for(let i of Zs)if(i.id==="lane"||i.id==="east"||i.id==="west"){let e=O(Ze(i.x,i.z),i.x,0,i.z,i.rot);for(let t of[-1,1])D(e,fe,t*(i.w/2-.21),i.h/2,-i.d/2-.19,.13,i.h,.21);for(let t=1;t<i.n;t+=2){let n=(t%4-1.8)*1.4;R(e,xt,n,t*3.23+.74,-i.d*.5-.42,2.37,.27,.81,.088);for(let s=-2;s<=2;s++)z(e,Ht,n+.42*s,t*3.23+.99,-i.d*.5-.61,.51,.37,.41)}}}function n1(i,e,t,n){let s=i===3||i===8?10073716:i===2||i===5?12031609:14203539;R(e,fe,0,-.42,0,t*2+3.25,.53,n*2+3.25,.22,"wood"),R(e,s,0,-.219,0,t*2+3.21,.21,n*2+3.21,.1,"paving");for(let r of[-1,1]){R(e,Z,r*(t+.94),.13,0,.96,.42,2*n+2.22,.17);for(let o=-n;o<=n;o+=.53)ct(e,Gn,r===1?sn:Ht,r*(t+.94),.49,o,.78,.67,.84,"canopy"),z(e,i%2?at:be,r*(t+.91),.79,o,.206);Mn(e,r*(t-.31),-.08,n+.81,.92)}for(let r=-1;r<=1;r++)D(e,Ce,0,-.069,n+.51+r*.3,1.94,.12,.28,"wood")}var Di=[],Wo=[];var i1=[[-143,-20.04],[-148,5],[-7,20],[26,30],[46,66],[-54,33],[122,-29],[40,97],[-140,-86],[112,36],[-52,-5]];function Ss(i,e,t,n,s,r=i,o=e){Wo.push({x:i,z:e,i:t,j:n,label:s,X:r,Z:o});let a=O(Uo[t],i,0,e-1.06);R(a,re,0,1.42,0,2.7,2.84,1.47,.22);for(let c of[-1,1])R(a,tn,c*.47,1.27,.76,.91,2.31,.18,.076,"glass");en(a,s,0,2.68,.89,2.89,.66),cn(a)}function Z3(){Ss(26.5,32,0,1,"M1  \u6F6E\u95E8  Quay",26.5,34),Ss(26.5,34,1,0,"\u2191 \u516C\u56ED",26.5,32),Ss(-24,32,0,1,"M1  \u897F\u53E3",-24,34),Ss(-24,34,1,0,"\u2191 \u897F\u53E3",-24,32),Ss(4,42,1,2,"\u2193 M1 \u7AD9\u53F0",4,42),Ss(4,42,2,1,"\u2191 \u7AD9\u5385"),Ss(-51,32,0,3,"B1  \u5355\u8F66\u5E93"),Ss(-51,32,3,0,"\u2191 \u5171\u8015\u56ED"),Ss(44,29,0,4,"\u96E8\u6C34\u89C2\u5BDF\u5ECA"),Ss(44,29,4,0,"\u2191 \u516C\u56ED");for(let[e,t,n,s,r]of[[1,0,42,64,21.4],[2,0,42,64,7.82],[3,-51,26,27,19],[4,44,26,16,12]]){let o=O(Uo[e]);R(o,14992019,t,-.23,n,s,.52,r,.09,"paving");for(let a of[-1,1])D(o,4611431,t+a*s/2,1.29,n,.25,2.56,r);D(o,7511446,t,1.57,n-r/2,s,3.12,.25);for(let a=0;a<s-1;a+=2.05)D(o,Z,t-s*.5+a,.039,n,.039,.012,r);for(let a of[-1,1]){D(o,be,t,.055,n+a*(r*.5-.57),s,.028,.26);for(let c=t-s/2+2;c<t+s/2;c+=7){if(e===2&&a>0)continue;let l=n+a*(r*.5-2);W(o,re,c,1.87,l,.42,3.8),W(o,tt,c,3.41,l,1.41,.35),D(o,Z,c,3.68,l,6.98,.22,.68),Nn(o,c,3.15,l,.51)}}if(e===2){for(let a=-31;a<=31;a++){D(o,a%3?2778724:9750455,a,.69,38.28,.965,1.25,.09);for(let c of[-1,1])D(o,Z,a+c*.24,.091,45.28,.25,.036,.107);a%4||D(o,be,a,.113,44.99,.67,.035,.049)}for(let a of[-1,1])for(let c=1;c<5;c++){let l=O(o,7*c*a,3.16,41.9);D(l,de,0,0,0,4.1,.69,.19);for(let h of[-1,1])je(l,de,[h*1.52,.22,0],[h*1.52,.62,-2],.061);en(l,c%2?"\u4E1C\u90CA  \u2192   \u7AD9\u53F0 2":"\u2191 \u51FA\u53E3    \u6F6E\u95E8",0,.02,.12,3.85,.51,"#183c4d")}}if(e===1||e===2){for(let a=-28;a<=28;a+=7){en(o,a%2?"\u770B\u4E00\u573A\u5C55  /  \u65E7\u7EBA\u7EC7\u573A":"\u6F6E\u95E8  QUAY    M1  \u203A",a,2.19,n-r*.5+.24,4.89,1,a%2?"#9a4430":"#236977");for(let c=0;c<3;c++)R(o,a%2?$e:re,a+c*.82,.53,n-1,.77,.26,.79,.099),R(o,Ce,a+c*.82,.91,n-1.36,.73,.91,.19,.089)}if(e===1){for(let a=-3;a<=3;a++)R(o,xt,a*1.32,1,38,.53,1.4,1.97,.16);for(let a of[-17,-15,15,17])R(o,$e,a,1.08,35,1.4,2.15,.69,.17),D(o,de,a,1.47,35.36,.96,.56,.1),en(o,"\u7968  TICKETS",a,2.36,35.3,1.68,.48);R(o,fe,15,.63,47,7,1.23,1),Vo(o,15,3,46.7,7.2,$e),en(o,"\u5730\u4E0B\u4E66\u644A",15,1.19,47.7,2.7,.65);for(let a=0;a<20;a++)R(o,dn([tn,at,be]),12+a*.31,1.56,47,.26,.64,.38)}}else if(e===3){for(let a=-61;a<-40;a+=3.5){D(o,Z,a,.052,22,.14,.01,6);let c=O(o,a+1.68,0,22,ye/2);R(c,dn([rn,be,$e,xt]),0,.7,0,4.2,.98,1.87,.41),R(c,xt,-.23,1.29,0,2.69,1.06,1.72,.39,"glass");for(let l of[-1,1])for(let h of[-1,1])z(c,de,h*1.25,.42,l*.9,.72,.79,.35)}for(let a=-60;a<-55;a++){let c=Br(o);ut(c,a,.08,30)}en(o,"B1  /  \u81EA\u884C\u8F66  \xB7  \u5171\u4EAB\u8F66",-52,2.33,16.8,6,.73)}else{R(o,re,44,.24,24,8.38,.52,6.16),D(o,5615281,44,.51,24,8,.1,5.8,"water");for(let a=0;a<5;a++)je(o,a%2?$e:re,[38+a*2,2.9,21],[38+a*2,.31,24],.37);en(o,"\u8C03\u84C4\u6C60  8 \xD7 5.8 m",44,2.34,21,5,.94)}cn(o)}let i=O(Uo[2]);D(i,tt,230,-.24,42,51,.55,7.81,"paving"),D(i,be,230,.06,45.59,51,.035,.28),D(i,re,230,1.6,38.42,51,3.21,.33);for(let e=208;e<=252;e+=7)en(i,"\u4E1C\u90CA  /  M1  \u2190  \u6F6E\u95E8",e,2.19,38.69,4.82,.87),R(i,Ce,e,.53,39.5,3,.56,.88),Nn(i,e,3.15,39,.46);for(let e of[36.52,47.48]){D(i,de,0,-1.28,e,512,.22,4);for(let t=-248;t<249;t+=1.24)D(i,De,t,-1.07,e,.27,.21,2.58);for(let t of[-1,1])D(i,xt,0,-.94,e+t*.72,506,.18,.14);for(let t=-252;t<252;t+=4)ae(t)>32&&ae(t-230)>26&&(D(i,de,t,.39,e-2,4,4,.33),je(i,xt,[t,-1,e-1.75],[t,2.4,e-1.75],.29),t%12===0&&D(i,be,t,1.6,e-1.71,2,.24,.2))}cn(i);for(let[e,t]of[rn,$e,re,be].entries()){let n=[-.81,-1.68,-2.41,-3.14][e];je(Bh,t,[-192,n,39+e],[192,n,39+e],.42),je(Bh,t,[37+e,n,-165],[37+e,n,68],.34)}cn(Bh);for(let[e,t]of i1){let n=O(ot,e,En(e,t),t);for(let s=-1;s<2;s++)R(n,re,s*.75,.38,0,.11,.78,.28);if(e!==-143){let s=Br(n);ut(s,0,.09,0)}cn(n)}}function $3(i,e,t){let n=p.layer;return Wo.some(s=>s.i===n&&ae(i-s.x)<1.38+t&&e>s.z-1.78-t&&e<s.z-.29-t)?!1:n===1?ae(i)<31.7-t&&ae(e-42)<10.31-t&&!(ae(i)<4.3&&ae(e-38)<1.1&&ae(i%1.32)<.48)&&!(ae(i-15)<3.68&&ae(e-47)<.73):n===2?(ae(i)<31.7-t||ae(i-230)<25-t)&&ae(e-42)<3.64-t:n===3?ae(i+51)<13-t&&ae(e-26)<9-t&&e>24.6:ae(i-44)<7.51-t&&ae(e-26)<5.75-t&&!(ae(i-44)<4.4&&e<27.28)}function Nh(i,e,t,n,s,r,o){let a=O(Uo[n]),c=i==="M1",l=i==="F1",h=c?13.4:l?6.2:9.3,u=[],f=[];for(let g of c?[-1,0,1]:[0]){let _=O(a,g*13.7,0,0),m=O(_);l&&(z(m,Z,0,.03,0,9,1.23,3.8),R(m,fe,0,.49,0,7.4,.32,3.1,.19)),g3(m,h,t,l),R(m,t,0,2.96,0,h+.03,.26,2.54,.16);for(let x of[-1,1]){R(m,de,x*(h/2-.071),2,0,.2,1.21,2.02,.096,"glass");for(let S of[-1,1])z(m,be,x*h/2,1,S*.82,.19,.28,.28);let y=O(m,0,0,0,x<0?ye:0);en(y,i+"  "+e,0,2.92,1.28,3,.51);for(let S of[-1,1]){let M=O(_,S*.43,0,1.26*x);if(R(M,xt,0,1.56,0,.85,2.21,.14),D(M,de,0,1.93,x*.081,.73,1.14,.066,"glass"),u.push([M,S]),!l){let A=O(_,S*h*.31,.47,x*1.14);W(A,de,0,0,0,.94,.29).rotation.x=ye/2,R(A,tt,0,0,.16*x,.51,.14,.09),f.push(A)}}}cn(m)}let d={root:a,code:i,name:e,layer:n,hours:s,v:r,stops:o,doors:u,wheels:f,index:0,wait:7,x:o[0][0],z:o[0][1],open:!0};Di.push(d);for(let[g,_,m,x]of o){if(!m||c)continue;let y=O(Uo[n],g,0,x);l&&D(y,Ce,0,-.09,0,6,.31,3.1,"wood");for(let S of[-1,1])W(y,re,S*2.1,1.54,0,.17,3.1);R(y,t,0,3.18,0,5.2,.29,2.19,.14);for(let S of[0,ye])en(O(y,0,0,0,S),i+"  "+m,0,2.76,.19,3.88,.66);cn(y)}return d}function J3(){Pd=Nh("T1","\u67DA\u706F\u7EBF",re,0,[5,24],10,[[-148,0,"\u4E95\u5DF7",3.4],[-52,0,"\u8054\u6392",3.4],[19,0,"\u82B1\u5E02",3.4],[123,0,"\u6F6E\u95E8",3.4],[170,0,"\u4E07\u8BED",3.4],[123,0],[19,0],[-52,0]]).root,Nh("B2","\u6E2F\u6E7E",$e,0,[5,23],8,[[123,40,"\u6F6E\u95E8",37.5],[23,40,"\u516C\u56ED",37.5],[11,42],[23,44,"\u897F\u7801\u5934",46.7],[123,44,"\u5348\u5E02",46.7],[174,44,"\u4E1C\u57E0",46.7],[184,42],[174,40,"\u4E1C\u57E0",37.5]]),Nh("F1","\u767D\u6C99\u6E21",rn,0,[6,22],4,[[19,70.1,"\u5317\u7801\u5934",67.4],[42,95.9,"\u5357\u5824",98.5]]),Nh("M1","Quay",13998143,2,[5,24],16,[[0,47.48,"\u6F6E\u95E8",45],[230,47.48,"\u4E1C\u90CA\u6298\u8FD4\u7AD9",45]])}function K3(i){for(let e of Di){let{root:t,stops:n,index:s}=e,r=n[s],o=n[(s+1)%n.length];if(e.code==="T1"&&s>=5&&(r=n[8-s]),e.open=Je===e||p.time>=e.hours[0]&&p.time<e.hours[1],t.visible=e.open,!!e.open){if(e.wait=Lt(0,e.wait-i),!e.wait){let a=gt(o[0]-e.x,o[1]-e.z),c=bt(1,e.v*i/Lt(a,.001));e.x=kn(e.x,o[0],c),e.z=kn(e.z,o[1],c),c===1&&(e.index=(s+1)%n.length,Je===e&&Kh(e,e.index)[2]&&(me(e.code+" \xB7 "+Kh(e,e.index)[2]+" \u5230\u7AD9",4),In(660,.22,.071),In(495,.35,.063,2,"sine",.23)),e.wait=o[2]||e.code==="T1"?6:0);for(let l of e.wheels)l.rotation.z-=i*e.v*2}ut(t,e.x,e.code==="M1"?-1.21:e.code==="F1"?.05*G(Ve*2):.045+En(e.x,e.z),e.z),e.code==="F1"&&(t.rotation.y=-.839),e.code==="B2"&&!e.wait&&(t.rotation.y=-Tn(o[1]-r[1],o[0]-r[0]));for(let[a,c]of e.doors)a.position.x=kn(a.position.x,c*(e.wait>.48?1.16:.43),bt(1,i*7))}}al=Di[0].wait?Di[0].index:-1}function Kh(i,e){return i.code==="T1"&&e>=5?i.stops[8-e]:i.stops[e]}function j3(){if(!(p.inRoom||Ot)){for(let i of Di)if(i.layer===p.layer){let e=Kh(i,i.index),t=i.wait>.42&&e[2];if(Je===i)return{kind:"vehicle",name:t?"\u5728 "+e[2]+" \u4E0B\u8F66":i.code==="M1"&&ae(i.x)>190?"\u5E02\u754C\u5916 \xB7 \u4E1C\u90CA\u6298\u8FD4\u6BB5":i.code+" "+i.name+" \xB7 \u884C\u9A76\u4E2D",fn:()=>{if(!t)return me("\u8BF7\u7B49\u8F66\u8F86\u505C\u7A33");w1(),as(e[0],e[3]),Sn(),Jt("bell")}};if(Je)continue;for(let n of i.stops)if(n[2]&&gt(p.x-n[0],p.z-n[3])<3){let s=i.open&&t&&e===n;return{kind:"station",name:i.code+" "+n[2]+(s?" \xB7 \u4E0A\u8F66":i.open?" \xB7 \u5019\u8F66":" \xB7 \u505C\u8FD0"),fn:()=>{if(!s)return me(i.name+" \xB7 "+i.hours.join("\u2014")+" \u65F6  /  "+i.stops.filter(r=>r[2]).map(r=>r[2]).join(" \u2192 "));Dn=!1,Je=i,Xs=!1,me("\u6309 V \u770B\u8F66\u53A2 \xB7 \u62D6\u52A8\u65CB\u8F6C\u89C6\u7EBF"),Jt("bell"),mn(i.code),Bo={mode:0,yaw:p.yaw,tilt:.51,zoom:10},Ui()}}}}for(let i of Wo)if(i.i===p.layer&&gt(i.x-p.x,i.z-p.z)<1.95)return{kind:"lift",name:i.label,fn:()=>{Dn=!1,Ui(),p.layer=i.j,as(i.X,i.Z+.69),mr(),Jt("door"),Sn(),me(Ym[i.j])}};return p.layer===1&&An({x:15,z:48})<3?{kind:"facility",name:"\u5730\u4E0B\u4E66\u644A",fn:()=>vl("\u5730\u4E0B\u4E66\u644A",6,22,["\u65E7\u753B\u62A5",7])}:null}}var s1=[];function Q3(){for(let i=0;i<7;i++){let e=O(ot),t=[];ct(e,Yi,St,0,0,0,.25,.21,.61);for(let n of[-1,1]){let s=O(e);t.push(s),ct(s,qi,Z,n*.31,0,0,.79,.09,.33),ct(s,qi,de,n*.67,0,.04,.32,.068,.26)}s1.push({p:e,w:t})}for(let i of[-1,1])for(let e=0;e<9;e++){let t=-176+43*e+8*i;if(ae(t-19)<10||ae(t-42)<10||ae(ae(t)-82)<8||ae(t+10)<6)continue;let n=O(ot,t,.03,83+i*12.8);for(let s of[-1,1])W(n,De,s*1.84,-.75,0,.26,2.06);for(let s=0;s<13;s++)D(n,fe,(s-6)*.326,0,0,.305,.13,1.63,"wood");for(let s=0;s<7;s++)Kt(n,Ce,1.14,.11+s*.049,0,.39,.036,!0);Kt(n,$e,-1,.49,0,.44,.085),je(n,tt,[-1.84,.28,0],[1.84,.28,0],.047),cn(n)}}function eM(){for(let[i,{p:e,w:t}]of s1.entries()){let n=Ve*.18+i*3.15;e.position.set(119*G(n*.32)+i,6+G(n)+i*.47,82+7*ke(n*.64)+i*.72),e.rotation.y=1.57+2.93*Hi(-ke(n*.32),-.1,.1),t[0].rotation.z=.36*G(n*21),t[1].rotation.z=-t[0].rotation.z}}function Nd(i){return'<svg viewBox="0 0 120 76" aria-hidden="true" class="ink">'+['<path d="M9 69Q66 16 113 18" stroke="#764b37" fill="none" stroke-width="4"/><g fill="#347965"><ellipse cx="76" cy="22" rx="22" ry="8" transform="rotate(17 76 22)"/><ellipse cx="30" cy="34" rx="8" ry="20" transform="rotate(-25 30 34)"/></g><g fill="#ffa823"><circle cx="56" cy="49" r="16"/><circle cx="91" cy="41" r="13"/></g><path d="M47 47l4 -6M83 41l3 -5" stroke="#fff7d2" stroke-width="4"/>','<path d="M10 68h100M69 13L56 6 45 13" fill="none" stroke="#37556b" stroke-width="3"/><rect x="14" y="14" width="92" height="48" rx="12" fill="#277a91"/><path d="M18 37h84" stroke="#f6a12a" stroke-width="5"/><path d="M23 27h76" stroke="#ffecce" stroke-dasharray="11 5" stroke-width="11"/><g fill="#364057"><circle cx="33" cy="62" r="6"/><circle cx="87" cy="62" r="6"/></g><circle cx="65" cy="49" r="6" fill="#f6c143"/>','<circle cx="79" cy="29" r="18" fill="#ef794f"/><path d="M0 54Q53 25 120 53V77H0" fill="#68a6a1"/><path d="M0 58Q60 3 120 56" fill="none" stroke="#8b513d" stroke-width="7"/><path d="M16 64h25M54 55h38M62 68h18" stroke="#ffdda6" stroke-width="3"/>'][i]+"</svg>"}var tM=["\u591C\u73ED\u603B\u6709\u4EBA\u56F0\u5F97\u76F4\u70B9\u5934\uFF0C\u5265\u5F00\u679C\u76AE\u7684\u9999\u5473\u80FD\u8BA9\u5168\u8F66\u4EBA\u9192\u8FC7\u6765\u3002","\u60F3\u627E\u5F20\u65E7\u5E7F\u544A\u8BD5\u7740\u91CD\u5957\u4E00\u5C42\u84DD\u3002","\u5C0F\u670B\u53CB\u8BF4\u6211\u71AC\u7684\u9171\u4E0D\u5982\u5916\u5A46\u9178\u3002\u4ECA\u5929\u518D\u8BD5\u4E00\u6B21\u3002","\u5531\u5934\u4FEE\u597D\u4E86\uFF0C\u60F3\u627E\u70B9\u8001\u58F0\u97F3\u8BD5\u8BD5\u3002","\u660E\u5929\u7ED9\u7B2C\u4E00\u676F\u62FF\u94C1\u6492\u4E00\u70B9\u82B1\u9999\u3002","\u7F8E\u672F\u8BFE\u8981\u62FC\u8D34\u4E00\u6761\u5927\u5BB6\u653E\u5B66\u56DE\u5BB6\u7684\u8DEF\u3002","\u6211\u5728\u627E\u5DE5\u5382\u6539\u9020\u4E4B\u524D\u7684\u8857\u666F\u3002","\u4EA4\u73ED\u7684\u65F6\u5019\u8FD8\u6CA1\u6709\u94FA\u5B50\u5F00\u95E8\u3002","\u63A5\u5355\u592A\u65E9\uFF0C\u9519\u8FC7\u4E86\u65E9\u9910\u3002","\u7ED9\u8001\u4F34\u7559\u4E00\u7F50\u79CB\u5929\u7684\u5473\u9053\u3002"];function nM(){let i=(p.day+1)%3,e=xl[i]+"\u660E\u4FE1\u7247";if(p.time<8||p.time>=20)return me("\u5C55\u5BA4 8 \u81F3 20 \u70B9\u5F00\u95E8");Nt("\u65E7\u5382\u5C55\u5BA4 \xB7 \u4ECA\u65E5\u5F81\u5370",Nd(i)+"<b>"+e+"\u3000\xB7\u3000\u7A3F\u916C 16 C</b><p>\u4ECE 16 \u53F7\u5370\u4E00\u5F20\u5E26\u6765\u3002\u6BCF\u5929\u6536\u4E00\u5F20\uFF0C\u7559\u7ED9\u660E\u5929\u901B\u5C55\u7684\u8857\u574A\u3002</p>",[[p.contributed===p.day?"\u4ECA\u65E5\u5DF2\u6536\u5F55":"\u7559\u4E0B\u6211\u7684\u7248\u753B",()=>{if(p.contributed===p.day)return me("\u660E\u5929\u518D\u6765\u770B\u770B");if(!p.item[e])return me("\u9700\u8981\u4E00\u5F20"+e);mn(e,-1),p.contributed=p.day,p.wallet[p.id]+=16,mn("\u5C55\u5BA4\u6536\u5F55"),Jt("card"),me("\u5DF2\u6536\u5165\u8857\u574A\u5C0F\u5C55 \xB7 +16 C")}]])}var $s=[["\u9752\u5E74 \xB7 \u6162\u70ED","\u5317\u7AD9\u5408\u79DF\u5C4B","\u591C\u666F\u6444\u5F71","\u67DA\u5B50","\u5F3A\u5149","\u5C0F\u6797\u66FF\u6211\u7559\u8FC7\u6700\u65E9\u4E00\u73ED\u8F66\u3002","\u6211\u628A\u5206\u62E3\u6761\u7801\u8D34\u5728\u76F8\u518C\u80CC\u9762\u3002","\u7B2C\u4E00\u5F20\u591C\u666F\u662F\u706F\u6CE1\u574F\u4E86\u90A3\u5929\uFF0C\u6708\u5149\u628A\u5DF7\u5B50\u7167\u5F97\u50CF\u767D\u5929\u3002"],["\u9752\u5E74 \xB7 \u7231\u52A8\u624B","\u67DA\u706F\u91CC 16 \u53F7","\u5957\u8272\u5370\u5237","\u65E7\u753B\u62A5","\u6D6A\u8D39\u7EB8\u5F20","\u548C\u9648\u8DEF\u4EA4\u6362\u65E7\u4E66\u3002","\u7EB8\u8FB9\u4E5F\u591F\u5370\u4E00\u5C0F\u679A\u6708\u4EAE\u3002","\u6211\u7238\u7684\u65E7\u5B57\u6A21\uFF0C\u8FD8\u7559\u5728\u5382\u91CC\u7B2C\u4E8C\u4E2A\u62BD\u5C49\u3002"],["\u58EE\u5E74 \xB7 \u723D\u5FEB","\u5E02\u96C6\u4E1C\u697C","\u505A\u679C\u9171","\u67DA\u5B50","\u98DF\u7269\u6D6A\u8D39","\u5B89\u5B81\u6559\u6211\u5BB6\u5B69\u5B50\u753B\u753B\u3002","\u4F60\u6311\u5927\u7684\uFF0C\u78D5\u4F24\u7684\u5C0F\u679C\u6211\u7559\u7740\u71AC\u9171\u3002","\u644A\u79DF\u6DA8\u4E86\uFF0C\u9694\u58C1\u628A\u534A\u5F20\u684C\u5B50\u501F\u7ED9\u6211\u653E\u9505\u3002"],["\u58EE\u5E74 \xB7 \u514B\u5236","\u767D\u6C99\u5CB8 8 \u53F7","\u542C\u5531\u7247","\u9ED1\u80F6\u5531\u7247","\u55A7\u54D7","\u966A\u97E9\u6885\u5750\u8F66\u53BB\u8FC7\u95E8\u8BCA\u3002","\u8FD9\u91CC\u542C\u5F97\u89C1\u7535\u8F66\u7684\u7B2C\u4E8C\u58F0\u94C3\u3002","\u6709\u4E86\u4E34\u6C34\u7684\u5BA2\u5385\uFF0C\u624D\u53D1\u73B0\u6700\u60F3\u5FF5\u7684\u662F\u5408\u79DF\u65F6\u5927\u5BB6\u6324\u5728\u6C99\u53D1\u4E0A\u542C\u6B4C\u3002"],["\u9752\u5E74 \xB7 \u7EC6\u5FC3","\u5357\u8857\u516C\u5BD3","\u70D8\u7119","\u6842\u82B1","\u7126\u5473","\u8DDF\u9646\u5C9A\u4E00\u8D77\u8BD5\u8FC7\u67DA\u76AE\u7CD6\u3002","\u4ECA\u5929\u7684\u8C46\u5B50\u5E26\u70B9\u674F\u5E72\u5473\u3002","\u7B2C\u4E00\u95F4\u5C0F\u5E97\u53EA\u6709\u4E00\u53F0\u624B\u78E8\u673A\uFF0C\u4F34\u4FA3\u8E29\u7740\u5355\u8F66\u66FF\u6211\u9001\u4E86\u6574\u4E2A\u51AC\u5929\u3002"],["\u58EE\u5E74 \xB7 \u597D\u5947","\u5B66\u6821\u9662\u843D","\u6C34\u5F69","\u65E7\u753B\u62A5","\u50AC\u4FC3","\u9648\u8DEF\u4E3A\u73ED\u91CC\u7559\u7740\u9760\u7A97\u7684\u684C\u5B50\u3002","\u770B\u89C1\u6CA1\uFF1F\u8DEF\u706F\u6295\u4E0B\u7684\u5F71\u5B50\u662F\u7D2B\u7684\u3002","\u642C\u5BB6\u90A3\u5929\uFF0C\u5B69\u5B50\u4EEC\u9001\u4E86\u6211\u4E00\u5F20\u753B\u6EE1\u8FD1\u8DEF\u7684\u5730\u56FE\u3002"],["\u58EE\u5E74 \xB7 \u5BE1\u8A00","\u5171\u5C45\u9662","\u5730\u56FE","\u65E7\u753B\u62A5","\u6298\u4E66\u89D2","\u540C\u97E9\u6885\u4E00\u8D77\u6536\u96C6\u8001\u5730\u540D\u3002","\u8FD9\u9875\u7528\u4E00\u7247\u53F6\u5B50\u5939\u7740\u5C31\u597D\u3002","\u8001\u5382\u7684\u5730\u540D\u5DEE\u70B9\u6D88\u5931\u3002\u6211\u628A\u5B83\u5199\u8FDB\u6BCF\u4E00\u672C\u501F\u9605\u5361\u3002"],["\u4E2D\u5E74 \xB7 \u5229\u843D","\u897F\u5DF7\u5355\u8EAB\u697C","\u7EC7\u8865","\u8C46\u4E73\u9762\u5305","\u79EF\u6C34","\u95FB\u9752\u603B\u5728\u6211\u4EA4\u73ED\u524D\u56DE\u6765\u3002","\u65E9\u73ED\u7684\u4EBA\u90FD\u8BA4\u5F97\u8FD9\u6761\u8DEF\u3002","\u6700\u521D\u63A5\u73ED\u65F6\u6211\u7ED9\u6BCF\u4E00\u628A\u626B\u5E1A\u7CFB\u4E86\u4E0D\u540C\u989C\u8272\u7684\u7EBF\u3002"],["\u9752\u5E74 \xB7 \u70ED\u5FC3","\u4E95\u5DF7 27 \u53F7","\u4FEE\u8F66","\u8C46\u4E73\u9762\u5305","\u7206\u80CE","\u8DDF\u95FB\u9752\u4EA4\u6362\u591C\u5BB5\u3002","\u8F66\u94C3\u54CD\u4E00\u4E0B\u662F\u501F\u8FC7\uFF0C\u4E24\u4E0B\u662F\u65E9\u5B89\u3002","\u623F\u4E1C\u4E0D\u8BA9\u628A\u8F66\u63A8\u4E0A\u697C\uFF0C\u697C\u4E0B\u4FEE\u8F66\u5E08\u5085\u817E\u4E86\u4E2A\u89D2\u843D\u7ED9\u6211\u3002"],["\u9000\u4F11 \xB7 \u5065\u8C08","\u67DA\u706F\u91CC 12 \u53F7","\u517B\u82B1","\u6842\u82B1","\u95F7\u70ED","\u5E38\u548C\u6C99\u66FC\u4EA4\u6362\u8584\u8377\u679D\u3002","\u5148\u5728\u9634\u51C9\u5904\u517B\u4E0A\u4E24\u5929\uFF0C\u518D\u6652\u592A\u9633\u3002","\u90A3\u682A\u8584\u8377\u4ECE\u8001\u5BB6\u4E00\u8DEF\u642D\u706B\u8F66\u8FC7\u6765\uFF0C\u6BD4\u5B59\u5B50\u8FD8\u5927\u4E24\u5C81\u3002"]],xl=["\u67DA\u679D","\u84DD\u7535\u8F66","\u66AE\u8272\u6865"],Xo=wi.places.map(i=>i.name);function Ai(i=p.x,e=p.z){let t=1/0,n=0;return wi.places.forEach((s,r)=>{for(let[o,a,c,l]of s.box){let h=Lt(o-i,i-c,0)**2+Lt(a+e,-e-l,0)**2;h<t&&(t=h,n=r)}}),n}function iM(){return{day:1,visitedStalls:{},plots4:{},roomId:0,weather:0,mail:[],plots:[0,0,0],watered:0,harvest:0,visits:[],decor:0,curtain:!1,light:!0,volume:[45,18,55],mute:!1,memories:Jn.map(()=>({days:[],sent:[],gifts:[],done:!1,asked:!1,last:"",visits:0})),photos:[]}}var Un=i=>Jn[i].name;function Nt(i,e,t=[]){Zo(i,'<div class="prose">'+e+'</div><div class="tiles">'+t.map(([n],s)=>'<button data-option="'+s+'">'+n+"</button>").join("")+"</div>"),Kn.querySelectorAll("[data-option]").forEach((n,s)=>n.onclick=()=>{ii(),t[s][1](),Sn()}),Kn.scrollTop=0}function sM(){p.day++,p.holdSeason||(p.season=[0,2,3,1][Math.floor((p.day-1)/7)%4]),TM(),LM(),p.mail.forEach(i=>{!i.reply&&i.due<=p.day&&(i.reply=!0,p.memories[i.i].sent.push(i.card),me(Un(i.i)+" \u56DE\u4FE1\u4E86 \xB7 B \u67E5\u770B",6))}),p.plots=p.plots.map(i=>i>0&&(p.watered||p.weather===1)?bt(3,i+1):i),p.watered=0,Sn()}function Zi(i){for(p.time+=i;p.time>=24;)p.time-=24,sM()}var Lr=["\u67DA\u5B50","\u65E7\u753B\u62A5","\u67DA\u5B50","\u9ED1\u80F6\u5531\u7247","\u6842\u82B1","\u65E7\u753B\u62A5","\u65E7\u753B\u62A5","\u8C46\u4E73\u9762\u5305","\u8C46\u4E73\u9762\u5305","\u6842\u82B1"];function rM(i){Jt("chat");let e=i.id,t=$s[e],n=p.memories[e],s=n.days.includes(p.day);i.until=Ve+6,s||n.days.push(p.day);let r=n.days.length===1&&!n.last?km[e][5]:n.done?"\u4E0A\u56DE\u4F60\u634E\u6765\u7684"+Lr[e]+"\uFF0C\u5E2E\u4E86\u6211\u5927\u5FD9\u3002"+t[6]:n.sent.length?"\u4F60\u5BC4\u7684\u300C"+n.sent.at(-1)+"\u300D\u8FD8\u5728\u684C\u4E0A\u3002"+t[7]:n.gifts.length?"\u8FD8\u8BB0\u5F97\u4F60\u9001\u7684"+n.gifts.at(-1)+"\u3002"+t[6]:n.days.length>1?t[7]:p.weather===1?"\u5C4B\u6A90\u4E0B\u8FD8\u6709\u4F4D\u7F6E\u3002"+t[6]:p.time>18?"\u8FD9\u4E48\u665A\u4E86\uFF0C\u6162\u6162\u8D70\u554A\u3002"+t[6]:t[6];n.last&&n.days.length===1&&!n.done&&!n.gifts.length&&s&&n.ties&&(r=t[5]),e===4&&n.visits>=2&&(r="\u8FD8\u662F\u5357\u98CE\u5496\u5561\uFF1F\u6211\u8BB0\u5F97\u4F60\u7684\u676F\u5B50\u3002"+r),n.news&&(r=n.news+"\u3000"+r),n.proposal&&(r=n.proposal+"\u3000"+r),n.last=Xd();let o=[["\u804A\u804A\u8FD1\u51B5",()=>{n.ties=!0,Nt(Un(e),"\u300C"+t[5]+"\u300D<br>"+["\u5DF7\u5C3E\u7684\u5899\u62C6\u4E86\uFF0C\u56DE\u5BB6\u8FD1\u4E86\u4E9B\u3002\u53EF\u6E05\u65E9\u7684\u624B\u63A8\u8F66\u58F0\u4E5F\u8FD1\u4E86\u3002","\u5370\u5237\u95F4\u79DF\u7EA6\u8981\u5230\u671F\u4E86\u3002\u6211\u4EEC\u5728\u5546\u91CF\u80FD\u4E0D\u80FD\u51E0\u5BB6\u4E00\u8D77\u7EED\u3002","\u5B69\u5B50\u653E\u5B66\u7684\u65F6\u5019\uFF0C\u6B63\u662F\u644A\u5B50\u4E0A\u6700\u5FD9\u7684\u65F6\u5019\u3002","\u642C\u8FDB\u6CB3\u8FB9\u4EE5\u540E\uFF0C\u8FD8\u662F\u8981\u8D70\u5230\u6865\u5934\u53BB\u5750\u8F66\u3002","\u770B\u89C1\u6CB3\u90A3\u8FB9\u7684\u5C0F\u5C4B\u4E86\u5417\uFF1F\u4ECE\u5BB6\u91CC\u7ED5\u8FC7\u6765\u5F97\u8FC7\u4E24\u6761\u8857\u3002","\u5B66\u6821\u79BB\u5F97\u8FD1\uFF0C\u53BB\u770B\u533B\u751F\u5C31\u8981\u8FC7\u6865\u4E86\u3002","\u9605\u8BFB\u4F1A\u6700\u8FD1\u6539\u5728\u5348\u540E\uFF0C\u9519\u5F00\u4E86\u9662\u91CC\u7EC3\u7434\u7684\u65F6\u95F4\u3002","\u540C\u4E00\u4E2A\u7AD9\u53F0\uFF0C\u6709\u4EBA\u7B49\u8F66\u4E0A\u73ED\uFF0C\u6709\u4EBA\u6536\u5DE5\u56DE\u5BB6\u3002","\u53D6\u5B8C\u8D27\u8FD8\u8981\u9001\u3002\u6700\u6015\u9047\u4E0A\u6CA1\u5199\u95E8\u724C\u7684\u5C0F\u8DEF\u3002","\u8D70\u5230\u95E8\u8BCA\u65F6\u6211\u603B\u6B47\u4E24\u6B21\uFF0C\u5E78\u597D\u6CBF\u6CB3\u7684\u51F3\u5B50\u591A\u3002"][e])}],["\u9001\u4E2A\u5C0F\u793C\u7269",()=>Oo(e)]];n.done||(n.asked?p.item[Lr[e]]?o.push(["\u634E\u6765"+Lr[e],()=>{mn(Lr[e],-1),n.done=!0,p.wallet[p.id]+=18,mn("\u8857\u574A\u5370\u8BB0"),Pt("wave"),Nt("\u4E00\u679A\u624B\u523B\u5370\u8BB0","\u300C\u8C22\u8C22\uFF0C\u8DD1\u817F\u7684 18 C \u6536\u597D\u3002"+t[7]+"\u300D")}]):r+=" \u8FD8\u60F3\u6258\u4F60\u5E26\u4E00\u4EFD"+Lr[e]+"\u3002":o.push(["\u542C\u542C\u6709\u4EC0\u4E48\u80FD\u5E2E\u5FD9\u7684",()=>{n.asked=!0,Nt(Un(e),"\u300C"+tM[e]+"\u8DEF\u4E0A\u8981\u662F\u89C1\u5230"+Lr[e]+"\uFF0C\u80FD\u5E2E\u6211\u5E26\u4E00\u4EFD\u5417\uFF1F\u4E0D\u6025\u3002\u300D<br>\u5DF2\u8BB0\u5728 J \u624B\u8D26\u91CC\u3002")}])),Nt(Un(e)+" \xB7 "+Jn[e].job,"\u300C"+r+"\u300D",o)}function r1(i=p.id){let e=Jn[i],t=e.versions[p.mask],n=$s[i],s=p.memories[i],r=ls.find(o=>o.id===i).o.position;Nt("\u8857\u574A\u624B\u8D26 \xB7 "+e.name,"<b>"+e.job+"\u3000"+n[0]+"</b><br>"+(tl.find(o=>o.id===t.home)?.name||n[1])+" \xB7 "+e.family+" \xB7 "+t.area+" \u33A1 \xB7 \u6708\u79DF "+t.rent+" C<br>\u6B64\u523B \xB7 "+window.journey(i,p.mask,p.time*60).label+" \xB7 "+e.routine+"<br>\u7231\u597D"+n[2]+"\uFF0C\u559C\u6B22"+n[3]+"\uFF0C\u4E0D\u559C\u6B22"+n[4]+"\u3002<br>"+(s.ties?n[5]:"\u804A\u804A\u8FD1\u51B5\uFF0C\u542C\u542C\u8857\u574A\u7684\u6545\u4E8B\u3002")+"<br>"+(i===p.id?"\u4F60\u5728\u8FD9\u91CC":Xo[Ai(r.x,r.z)]+" \xB7 "+(s.last?"\u4E0A\u6B21\u76F8\u89C1 "+s.last:"\u8FD8\u6CA1\u6253\u8FC7\u62DB\u547C"))+(s.asked?"<br>"+(s.done?"\u5DF2\u5E2E\u5FD9\u634E\u6765":"\u60F3\u8BF7\u4F60\u5E26\u6765")+" \xB7 "+Lr[i]:"")+(s.gifts.length?"<br>\u6536\u8FC7 "+s.gifts.join("\u3001"):"")+(s.sent.length?"<br>\u5DF2\u56DE\u4FE1 "+s.sent.length+" \u6B21":"")+(s.done||s.sent.length||s.days.length>1?"<p>"+n[7]+"</p>":""),[...Jn.map((o,a)=>[o.name+" \xB7 "+o.job,()=>r1(a)]),["\u968F\u8EAB\u888B\u4E0E\u56DE\u4FE1",()=>Oo()],["\u6807\u8BB0\u5F53\u524D\u4F4D\u7F6E \xB7 "+window.journey(i,p.mask,p.time*60).label,()=>Fr(e.name,r.x,r.z)],...i===p.id?[]:[["\u6362\u6210"+e.name+"\u6F2B\u6E38",()=>Bd(i)]]])}function oM(){let i=xl.filter(e=>p.item[e+"\u660E\u4FE1\u7247"]);Nt("\u5DF7\u53E3\u90AE\u7B52",i.length?"\u6311\u4E00\u5F20\u5361\u7247\uFF0C\u518D\u9009\u6536\u4EF6\u4EBA\u3002":"\u53BB 16 \u53F7\u5DE6\u8FB9\u7684\u5370\u5237\u684C\u505A\u4E00\u5F20\u5361\u7247\u3002",i.map(e=>[e,()=>Nt("\u5BC4\u51FA\u300C"+e+"\u300D","\u660E\u5929\u65E9\u6668\u6253\u5F00\u968F\u8EAB\u888B\u770B\u56DE\u4FE1\u3002",Jn.flatMap((t,n)=>n===p.id?[]:[[t.name,()=>{mn(e+"\u660E\u4FE1\u7247",-1),p.mail.push({i:n,card:e,due:p.day+1}),Pt("wave"),me("\u5BC4\u7ED9\u4E86"+t.name+" \xB7 \u660E\u5929\u89C1")}]]))]))}function o1(){Nt("\u7A97\u8FB9\u5C0F\u5370\u574A","\u628A\u4ECA\u5929\u5370\u5728\u7EB8\u4E0A\u3002",xl.map((i,e)=>[Nd(e)+i,()=>{Jt("card"),mn(i+"\u660E\u4FE1\u7247"),Pt("work"),me("\u5370\u597D\u4E86 \xB7 \u5E26\u53BB\u95E8\u4E1C\u8FB9\u7684\u7EA2\u90AE\u7B52")}]))}var Dh=["\u8C46\u4E73\u9762\u5305","\u5357\u98CE\u5496\u5561","\u6842\u82B1","\u67DA\u5B50","\u65E7\u753B\u62A5","\u9ED1\u80F6\u5531\u7247","\u6C64\u9762","\u82B1\u79CD","\u8239\u575E\u5957\u9910","\u8471\u6CB9\u997C","\u624B\u51B2\u5496\u5561","\u9999\u6A59\u996D\u76D2","\u67DA\u5B50\u8336","\u9999\u7682\u888B","\u6728\u68B3","\u7682\u7247","\u4E24\u5CB8\u4E4B\u95F4"];function Oo(i=-1){let e=Dh.filter(t=>p.item[t]).map(t=>[t+" \xD7 "+p.item[t],()=>{i>=0?(mn(t,-1),p.memories[i].gifts.push(t),Pt("wave"),me(Un(i)+($s[i][3]===t?" \u7B11\u4E86\u8D77\u6765\uFF0C\u6B63\u662F\u6700\u559C\u6B22\u7684"+t:" \u6536\u4E0B\u4E86"+t))):[0,1,3,6,8,9,10,11,12].includes(Dh.indexOf(t))?(mn(t,-1),mn("\u597D\u5473\u9053"),p.hearts[p.id].food=0,Pt("sip",3),me("\u6162\u6162\u4EAB\u7528\u4E86\u4E00\u4EFD"+t)):t==="\u82B1\u79CD"?me("\u5230\u679C\u56ED\u82B1\u5E8A\u64AD\u79CD"):Dh.indexOf(t)>12?me(t==="\u4E24\u5CB8\u4E4B\u95F4"?"\u56DE\u5BB6\u6309 I \u9605\u8BFB\u3002":"\u53EF\u4EE5\u628A\u5B83\u4F5C\u4E3A\u4E00\u4EF6\u5C0F\u793C\u7269\u3002"):!p.inRoom||p.roomId?me("\u56DE 16 \u53F7\u53EF\u4EE5\u9648\u5217\u8FD9\u4EF6\u7269\u54C1"):(p.decor=Dh.indexOf(t),me("\u6362\u597D\u4E86\u684C\u9762\u9648\u5217"))}]);Nt(i<0?"\u968F\u8EAB\u888B \xB7 \u7B2C "+p.day+" \u5929":"\u8D60\u7ED9"+Un(i),i>=0?"\u9009\u4E00\u4EFD\u793C\u7269\u9001\u51FA\u53BB\u3002":(Object.entries(p.item).filter(([t,n])=>n).map(([t,n])=>t+" \xD7 "+n).join("\u3000")||"\u53E3\u888B\u8F7B\u8F7B\u7684\u3002")+"<p>\u70B9\u5546\u54C1\u4EAB\u7528\uFF0C\u6216\u5728\u81EA\u5DF1\u5BB6\u4E2D\u9648\u5217\u3002\u5DF2\u62CD\u7167 "+p.photos.length+" \u6B21\u3002</p>"+Object.entries(p.plots4).map(([t,n])=>'<p class="stamp">'+cu[t][0]+" \xB7 "+(n.reply||"\u660E\u5929\u518D\u6765\u770B")+"</p>").join("")+"<b>\u90AE\u518C</b>"+p.mail.slice().reverse().map(t=>'<p class="stamp">'+Nd(xl.indexOf(t.card))+t.card+" \xB7 "+Un(t.i)+"<br>"+(t.reply?["\u7EB8\u4E0A\u7684\u53F6\u5B50\uFF0C\u6211\u62FF\u6765\u505A\u4E86\u4E66\u7B7E\u3002","\u8FD9\u8F86\u5C0F\u8F66\u8BA9\u6211\u60F3\u8D77\u6BCF\u5929\u8D76\u7684\u65E9\u73ED\u3002","\u90A3\u5929\u6865\u4E0A\u7684\u5149\uFF0C\u771F\u7684\u548C\u4F60\u5370\u7684\u4E00\u6837\u3002"][xl.indexOf(t.card)]+$s[t.i][7]:"\u6295\u9012\u4E2D \xB7 \u7B2C "+t.due+" \u5929\u56DE\u4FE1")+"</p>").join(""),e)}var aM=["\u8FDB\u95E8\u662F\u8BB8\u6E14\u7684\u5957\u8272\u5370\u5237\u684C\u3002\u8FD9\u91CC\u80FD\u7761\u5230\u660E\u5929\uFF0C\u6574\u7406\u6765\u4FE1\uFF0C\u6309 I \u5E03\u7F6E\u623F\u95F4\u3002","\u97E9\u6885\u628A\u82B1\u76C6\u632A\u5230\u7A97\u65C1\uFF0C\u7ED9\u5230\u5BB6\u590D\u8BCA\u7684\u4EBA\u7559\u4E86\u8FC7\u9053\u3002","\u5C0F\u6797\u7684\u4E0A\u94FA\u4E34\u7740\u9001\u8D27\u8DEF\u7EBF\u56FE\uFF0C\u8FDB\u95E8\u8BB0\u5F97\u653E\u8F7B\u811A\u6B65\u3002","\u5468\u5C91\u628A\u4E24\u628A\u6905\u5B50\u671D\u5411\u540C\u4E00\u5F20\u5531\u7247\uFF0C\u7A97\u5916\u5C31\u662F\u6C34\u3002","\u6E05\u65E9\u9001\u6765\u7684\u8C46\u4E73\u9762\u5305\uFF0C\u53E6\u6709\u82B1\u79CD\u3001\u65E7\u753B\u62A5\u3002\u8FD9\u91CC\u4E5F\u6536\u897F\u57E0\u7684\u5305\u88F9\u3002","\u95FB\u9752\u4E0B\u591C\u73ED\u540E\u62C9\u8D77\u5E18\u5B50\uFF0C\u7167\u7247\u53EA\u80FD\u7B49\u508D\u665A\u518D\u6652\u3002","\u9646\u5C9A\u628A\u679C\u9171\u74F6\u548C\u5B69\u5B50\u7684\u753B\u6536\u5728\u540C\u4E00\u5F20\u684C\u4E0A\u3002","\u4F4F\u6237\u7B49\u5230\u66F4\u65B0\u653F\u7B56\u751F\u6548\u624D\u62FF\u5230\u8FD9\u91CC\u7684\u95E8\u5361\u3002","\u79C1\u5BB6\u5EAD\u56ED\u91CC\u7684\u7B2C\u4E8C\u95F4\u8D77\u5C45\u5BA4\uFF0C\u9002\u5408\u542C\u4E00\u6574\u9762\u5531\u7247\u3002","\u7530\u79BE\u628A\u8BD5\u505A\u70D8\u7119\u7528\u7684\u5668\u76BF\u5E26\u56DE\u4E86\u5357\u5CB8\u3002","\u5B89\u5B81\u4E00\u5BB6\u5171\u7528\u996D\u684C\uFF0C\u5403\u5B8C\u996D\u624D\u8F6E\u5230\u5C0F\u753B\u5BB6\u3002","\u9648\u8DEF\u7684\u8BFB\u7269\u6709\u51E0\u672C\u662F\u4ECE\u65E7\u4E66\u5C4B\u6362\u6765\u7684\u3002","\u6C99\u66FC\u7761\u4E0B\u94FA\uFF0C\u79BB\u660E\u65E9\u4EA4\u63A5\u7684\u8D27\u7BB1\u8FD1\u3002","\u96E8\u5929\u7EA6\u5728\u6709\u9876\u7684\u95E8\u5385\u78B0\u5934\uFF0C\u4E0D\u5FC5\u6253\u4F1E\u3002","\u9662\u91CC\u6536\u4EF6\u540E\u53EF\u4EE5\u5728\u95E8\u5385\u7B49\u90BB\u5C45\u4E00\u8D77\u4E0A\u697C\u3002","\u8349\u576A\u540E\u9762\u7684\u95E8\u5ECA\uFF0C\u662F\u5DE5\u5177\u548C\u5BA2\u4EBA\u8FDB\u5C4B\u524D\u7684\u7B2C\u4E00\u7AD9\u3002","\u7384\u5173\u5C0F\uFF0C\u9001\u6765\u7684\u7BB1\u5B50\u8981\u9760\u8FB9\u645E\u3002","\u6A71\u7A97\u91CC\u7684\u9762\u5305\u6309\u7089\u6B21\u8865\u8D27\uFF0C\u6CBF\u8857\u80FD\u671B\u89C1\u8FC7\u8DEF\u7684\u7535\u8F66\u3002","\u644A\u4E3B\u5C06\u5907\u6599\u7559\u5728\u5C4B\u91CC\uFF0C\u5916\u9762\u7684\u706F\u4E32\u5165\u591C\u624D\u597D\u770B\u3002","\u95EE\u8BCA\u53F0\u53EF\u4EE5\u9886\u53D6\u6025\u6551\u7528\u54C1\u3002","\u9986\u5185\u501F\u9605\u300A\u4E24\u5CB8\u4E4B\u95F4\u300B\uFF0C\u8FD8\u53EF\u4EE5\u5728\u5BB6\u8BFB\u3002","\u5148\u9886\u4E00\u4EF6\u5305\u88F9\uFF0C\u518D\u9001\u5230\u65E9\u5B89\u4FBF\u5229\u5E97\u3002","\u5728\u5171\u4EAB\u5DE5\u4F4D\u63A5\u534A\u5C0F\u65F6\u7684\u4E34\u5DE5\uFF0C\u7559\u610F\u65F6\u95F4\u3002","\u65E7\u7EC7\u673A\u65C1\u7684\u5DE5\u4F5C\u5BA4\u5F00\u653E\u5F81\u5370\u548C\u660E\u4FE1\u7247\u5236\u4F5C\u3002","\u65E7\u753B\u62A5\u3001\u9ED1\u80F6\u548C\u7EED\u7EA6\u7684\u6D88\u606F\u90FD\u5728\u67DC\u53F0\uFF0C\u95E8\u524D\u6709\u6362\u4E66\u7BB1\u3002","\u751F\u9C9C\u67B6\u6311\u67DA\u5B50\uFF0C\u65C1\u8FB9\u8FD8\u5907\u6709\u82B1\u79CD\u3002","\u540E\u7A97\u5C31\u662F\u4F4F\u5BB6\uFF0C\u665A\u4E9B\u65F6\u5019\u4F1A\u6536\u8D77\u673A\u5668\u3002","\u82B1\u820D\u7684\u74F6\u82B1\u548C\u79CD\u5B50\u90FD\u80FD\u5E26\u56DE\u5BB6\u3002","\u95E8\u5E18\u540E\u662F\u5355\u4EBA\u4F4D\uFF0C\u8D76\u65F6\u95F4\u5C31\u5E26\u4E00\u5757\u8471\u6CB9\u997C\u3002","\u5C0F\u96EA\u7ED9\u591C\u73ED\u5BA2\u7559\u4E86\u9760\u7A97\u7684\u8F6C\u6905\uFF0C\u6362\u9886\u5DFE\u8981\u4E00\u523B\u949F\u3002","\u96E8\u5929\u628A\u5916\u8863\u9001\u8FDB\u6EDA\u7B52\uFF0C\u7B49\u534A\u5C0F\u65F6\u518D\u53D6\u3002"];function Dd(i,e,t){return i.code+" "+e+(i.code==="B2"&&e==="\u4E1C\u57E0"?t<40?" \xB7 \u5F80\u6F6E\u95E8":" \xB7 \u5F80\u6298\u8FD4\u70B9":"")}function lM(i,e,t){let n=Vt.findIndex(a=>a[0]===i),s=$i.find(a=>a[2]===i),r=kr[n];if(n>=0)return aM[n]+(r?.open!=null?"\u3000\u8425\u4E1A "+r.open+"\u2013"+r.end+" \u65F6":"");if(s)return s[3]+"\u3000\u5230\u8BBF "+s[5]+"\u2013"+s[6]+" \u65F6";let o=Jn.findIndex((a,c)=>Un(c)===i);if(o>=0)return $s[o][1]+" \xB7 "+$s[o][2]+"\u3002\u6B63\u5728"+p.hearts[o].what+"\uFF0C\u53EA\u6807\u8BB0\u6B64\u523B\u7684\u4F4D\u7F6E\u3002";for(let a of Di)for(let[c,l]of a.stops.entries())if(l[2]&&i===Dd(a,l[2],l[3])){if(a.code==="T1")return"\u67DA\u706F\u7EBF \xB7 "+l[2]+"\u3002"+(c===0?"\u5411\u4E1C\u53D1\u5F80\u8054\u6392\u3002":c===4?"\u6298\u8FD4\u6F6E\u95E8\u3002":"\u4E1C\u897F\u53CC\u5411\u505C\u9760\uFF0C\u5F80\u4E1C\u662F"+a.stops[c+1][2]+"\uFF0C\u5F80\u897F\u662F"+a.stops[c-1][2]+"\u3002");let h=a.stops.slice(c+1).concat(a.stops.slice(0,c)).find(u=>u[2]);return a.name+" \xB7 "+l[2]+"\uFF0C\u4E0B\u4E00\u7AD9"+h[2]+"\u3002\u5728\u7AD9\u70B9\u6309 E \u5019\u4E58\u3002"}return i.startsWith("M1")?(e<0?"\u897F\u53E3\u901A\u5411\u7AD9\u5385\u897F\u4FA7\u3002":"\u516C\u56ED\u5165\u53E3\u901A\u5411\u7AD9\u5385\u4E1C\u4FA7\u3002")+"\u5230\u7AD9\u5385\u4E2D\u90E8\u518D\u4E0B\u7AD9\u53F0\uFF0C\u4E1C\u90CA\u968F\u8F66\u6298\u8FD4\u3002":{\u6652\u84DD\u5ECA\u897F\u9636:"\u6CBF\u5761\u5411\u4E1C\u4E0A\u5230\u6652\u5E03\u67B6\uFF0C\u53EF\u6B65\u884C\u8FC7\u8857\u3002",\u6652\u84DD\u5ECA\u4E1C\u68AF:"\u4ECE\u5C0F\u5DF7\u8FD9\u4E00\u7AEF\u4E0A\u5ECA\uFF0C\u671D\u897F\u770B\u949F\u3002",\u65E7\u8F68\u9AD8\u53F0:"\u9760\u8FD1\u65E7\u4ED3\u5E93\u7684\u94C1\u8DEF\u9057\u8FF9\uFF0C\u9002\u5408\u4FEF\u77B0\u5382\u533A\u3002",\u4E95\u5DF7\u82B1\u5E8A:"\u4ECE\u5E97\u91CC\u5E26\u79CD\u5B50\u6765\uFF0C\u79CD\u4E0B\u540E\u8BB0\u5F97\u6D47\u6C34\u3002",\u7EA2\u90AE\u7B52:"\u628A\u5370\u597D\u7684\u7247\u5B50\u5BC4\u51FA\uFF0C\u9694\u65E5\u7FFB\u5F00\u968F\u8EAB\u888B\u3002",\u67DA\u5B50\u6811:"\u679D\u5934\u7684\u679C\u5B50\u6BCF\u5929\u53EA\u6458\u4E00\u9897\u3002",\u8857\u8FB9\u82B1\u644A:"\u82B1\u79CD\u5C31\u5728\u8DEF\u65C1\u7684\u5C0F\u644A\u3002",\u591C\u5E02:"\u706F\u4E0B\u8BAE\u4E8B\u7C3F Y \u8BB0\u5F55\u644A\u8D29\u548C\u697C\u4E0A\u5C45\u6C11\u7684\u5546\u91CF\u3002",\u6478\u6478\u67DA\u76AE:"\u5DF7\u53E3\u7684\u732B\u613F\u610F\u8BA9\u719F\u4EBA\u6478\u6478\u5934\u3002",\u5750\u5728\u6811\u4E0B:"\u6811\u836B\u91CC\u6709\u80FD\u6B47\u811A\u770B\u6CB3\u7684\u957F\u6905\u3002","\u897F\u57E0 \xB7 \u8239\u5DE5\u7076":"\u8FC7\u78C5\u540E\u5728\u7076\u8FB9\u542C\u6362\u73ED\u7684\u6D88\u606F\u3002"}[i]||i+"\u5165\u53E3\uFF0C\u6309 E \u524D\u5F80"+(e<0?"\u5730\u4E0B\u5355\u8F66\u5E93\u3002":"\u84C4\u6C34\u5ECA\u3002")}var a1=[[40,"pages","\u534A\u9875\u65E7\u4E66\u5C4B",9,8,9,21,fe,"\u65E7\u753B\u62A5",7,"\u8001\u4E66\u5E97\u8981\u7EED\u79DF\uFF0C\u697C\u4E0A\u4E0D\u65B9\u4FBF\u518D\u5F00\u591C\u8BFB\u3002\u4E66\u9875\u91CC\u7684\u5370\u7AE0\uFF0C\u90FD\u662F\u90BB\u5C45\u523B\u7684\u3002"],[44,"grocer","\u5317\u82D1\u751F\u9C9C\u8D85\u5E02",12,10,6,22,sn,"\u67DA\u5B50",3,"\u665A\u73ED\u6253\u6298\u524D\u5148\u628A\u78B0\u4F24\u7684\u67DA\u5B50\u6311\u51FA\u6765\uFF0C\u7559\u4F5C\u679C\u9171\u3002"],[15,"roast","\u5357\u98CE\u5496\u5561",8,8,7,20,re,"\u5357\u98CE\u5496\u5561",12,"\u540E\u7A97\u5BF9\u7740\u4E8C\u697C\u7684\u4F4F\u6237\uFF0C\u508D\u665A\u53EA\u7528\u624B\u6447\u78E8\u8C46\u673A\u3002"],[115,"blooms","\u82B1\u820D",9,8,9,18,at,"\u6842\u82B1",5,"\u9000\u4E0B\u6765\u7684\u73BB\u7483\u7F50\u6D17\u5E72\u51C0\uFF0C\u63D2\u679D\u6BD4\u82B1\u74F6\u7A33\u3002"],[19,"noodle","\u4E24\u5206\u9762\u94FA",8,7.5,5,15,pn,"\u6C64\u9762",8,"\u65E9\u5E02\u6536\u644A\u524D\u591A\u716E\u4E00\u9505\u6C64\uFF0C\u7ED9\u591C\u73ED\u5DE5\u4EBA\u7559\u7740\u3002"]];a1.push([9,"barber","\u5C0F\u96EA\u7406\u53D1",8,7,8,20,at,"\u6728\u68B3",4,"\u8F6C\u6905\u4E0B\u9762\u6709\u4E00\u9053\u78E8\u767D\u7684\u5706\uFF0C\u662F\u5C0F\u96EA\u7684\u5E08\u5085\u7559\u4E0B\u7684\u3002"],[29,"wash","\u663C\u591C\u6D17\u8863",8,7,0,24,re,"\u7682\u7247",2,"\u6700\u540E\u4E00\u9505\u7559\u7ED9\u7801\u5934\u4E0B\u73ED\u7684\u4EBA\uFF0C\u8BA4\u51C6\u84DD\u8272\u7684\u7BEE\u5B50\u3002"]);var Vh=new Map(a1.map(([i,e,t,n,s,r,o,a,c,l,h])=>[i,{id:e,name:t,w:n,d:s,open:r,end:o,accent:a,goods:c,cost:l,text:h,type:"shop"}])),Ud=[];function cM(i,e,t,n,s,r){R(i,s,e,.58,t,n,1.12,.92,.08,"wood"),r(e,t,n,.96),R(i,tt,e,1.16,t,n+.14,.14,1,.055),R(i,de,e-.53,1.42,t,.69,.44,.26,.084),D(i,tn,e-.53,1.44,t+.137,.53,.26,.025);for(let o of[-1,1])W(i,Z,e+.36+o*.14,1.37,t,.21,.34,.94)}function Xf(i,e,t,n,s){W(i,De,e,.49,t,.15,.91),W(i,Z,e,.94,t,1.16,.095),s(e,t,1.18,1.18);for(let r of[-1,1]){let o=e+r*.96;R(i,n,o,.47,t,.64,.15,.64,.062);for(let a of[-1,1])W(i,fe,o,.26,t+.22*a,.09,.47);R(i,n,o+r*.28,.73,t,.11,.67,.64),W(i,n,e+r*.25,1.12,t,.24,.24),s(o,t,.64,.65)}}function hM(i,e,t,n,s,r){let{id:o,accent:a}=e,c=o==="grocer"?3:o==="pages"?-1.5:0,l=-n+1.96;if(cM(i,c,l,3.32,a,s),en(i,e.name,c,.78,l+.5,2.25,.48),o==="barber"||o==="wash"){let h=o==="barber";for(let u of[-1,1]){let f=O(i,u*3.26,.075,.02,-u*ye/2);for(let d of[-1,1]){let g=d*1.24;if(h){R(f,fe,g,1.93,-.44,1.55,1.86,.15,.06,"wood"),R(f,xt,g,1.93,-.32,1.38,1.67,.09,.041,"glass"),D(f,Ce,g,1.08,-.11,1.76,.12,.71);for(let _=0;_<3;_++)W(f,[at,re,St][_],g-.54+_*.26,1.28,.07,.19,.29,.78);W(f,de,g,.14,1.24,.82,.22),W(f,fe,g,.41,1.24,.21,.52),R(f,a,g,.62,1.24,.94,.28,.92,.126,"felt"),R(f,a,g,.99,1.61,.94,.86,.31,.131,"felt");for(let _ of[-1,1])R(f,De,g+_*.47,.81,1.23,.14,.27,.86,.057);s(u*2.02,d*1.24,1.22,1.1)}else for(let _ of[0,1]){let m=.68+1.34*_;R(f,St,g,m,0,1.7,1.32,1.11,.114),R(f,re,g+.4,m+.48,.57,.59,.17,.06),z(f,de,g,m-.07,.58,.9,.9,.17,"glass"),Kt(f,xt,g,m-.07,.62,.45,.074);for(let x of[-1,1])z(f,x>0?at:rn,g+.12*x,m-.2,.669,.38,.24,.06)}s(3.25*u,d*1.24,1.23,1.74)}if(!h){R(f,Ce,0,.57,1.29,2.28,1.08,1.04,.11,"wood"),s(u*1.96,0,1.18,2.34);for(let d=0;d<4;d++)R(f,d%2?tn:St,.43,1.19+d*.15,1.32,.92,.15,.76,.07,"felt");bi(f,-.51,1.11,1.31,re)}}}else if(o==="pages"){en(i,"\u7EED\u79DF\u5546\u8BAE\u4E2D",-1.87,1.57,l+.39,1.12,.49),en(i,"\u591C\u8BFB\u6539\u671F",-3.42,2.4,-n+.37,1.06,.6);for(let h=0;h<3;h++)r(t-1,-n+.69+h*2.5,!0),ld(i,-t+1,-.66+h*1.75,s);bi(i,-2,.15,1,a,1),D(i,12089161,.92,.103,1.6,2.77,.024,2.1,"felt"),R(i,re,1.82,.53,1.62,1.57,.83,.89,.184),R(i,re,1.82,1.07,1.24,1.57,.9,.3,.126),s(1.82,1.63,1.6,1.1)}else if(o==="grocer"){for(let h=0;h<4;h++)r(-4.93+1.88*h,-n+.49,!1);for(let h of[-4.55,-2.1,2.07,4.56]){R(i,fe,h,.51,1,1.49,.81,4.44,.09);for(let u=0;u<5;u++)bi(i,h,.91,-.61+.81*u,[$e,be,tn,at,Ht][u]);s(h,1,1.49,4.44)}for(let h of[-4,-2])R(i,xt,h,1.43,-n+1.8,1.81,2.7,.86,.13,"glass"),s(h,-n+1.8,1.81,.86)}else if(o==="blooms"){for(let h of[-1,1])for(let u=0;u<3;u++){let f=h*(t-.97),d=-2.1+1.89*u;W(i,fe,f,.39,d,1.5,.69),s(f,d,1.6,1.6);for(let g=0;g<3;g++)Mn(i,f+.46*G(g*2.1),.735,d+.46*ke(g*2.1),.69,[Ce,re,at][g])}for(let h=-2;h<=2;h++)Nn(i,h*1.46,2.89,.6,.32);bi(i,-1.85,.08,2.52,Ht)}else if(o==="roast"){for(let h of[-1,1])Xf(i,h*2.02,.33,a,s);Xf(i,-1.81,2.65,l1,s);for(let h of[-1,1]){R(i,De,h*2.86,1,-3.12,1.61,1.83,.91,.13),s(h*2.86,-3.12,1.61,.91);for(let u of[-1,1])W(i,Ce,h*2.86+u*.35,2.26,-3.12,.53,.77,1.15)}Kt(i,Z,2.78,2.2,1.12,.71,.045,!0);for(let h of[-1,1])je(i,fe,[2.78+h*.69,2.2,1.12],[2.78+h*.69,3.18,1.12],.04)}else{R(i,Ce,-2.19,.92,.29,.68,1.74,4.36,.08,"wood"),s(-2.19,.29,.68,4.36);for(let h=-1;h<=1;h++){let u=.36+1.43*h;W(i,pn,-1.31,.44,u,.61,.81),s(-1.31,u,.59,.59),W(i,St,-2.19,2,u,.37,.29,1.53),W(i,13859625,-2.19,2.15,u,.49,.02);for(let f of[-1,1])je(i,fe,[-2.2,.01+2,u],[-2+.066*f,2.62,u],.031)}Xf(i,1.98,1.86,a,s);for(let h=0;h<4;h++)D(i,h%2?Z:a,1.09+h*.54,2.73,-.91,.51,.84,.07,"felt")}return[c,l-.97]}var l1=13333815;function _m(i,e,t,n,s){let r=Or(i,(t+3)%10),o=Or(i,(t+1)%10);ut(r,n,.09,s),ut(o,n+.74,.09,s+1.96),o.rotation.y=ye,Ud.push({k:t,s:e,host:r,client:o})}function uM(i,e){let{item:t}=p,n=p.time>=(e.open??0)&&p.time<(e.end??24),s=[];if(n&&["barber","wash"].includes(e.id)){let r=e.id==="wash",o=r?3:8;s.push([(r?"\u6D17\u6652\u5916\u8863 \xB7 \u534A\u5C0F\u65F6":"\u6362\u9886\u5DFE \xB7 \u4E00\u523B\u949F")+" \xB7 "+o+" C",()=>{if(p.wallet[p.id]<o)return me("\u96F6\u94B1\u4E0D\u591F\u4E86\u3002");p.wallet[p.id]-=o,Zi(r?.5:.25),r?(p.washDay=p.day,p.hearts[p.id].rest=.1,mn("\u9999\u7682\u888B")):p.ribbon=!p.ribbon,me(r?"\u6D17\u597D\u4E86\uFF0C\u8863\u888B\u91CC\u8FD8\u7559\u7740\u4E00\u679A\u9999\u7682\u888B\u3002":"\u4ECA\u5929\u6362\u4E2A\u6837\u5B50\u3002"),Jt("shop")}])}return e.goods&&n&&s.push(["\u8DDF\u5E97\u4E3B\u804A\u804A",()=>{p.memories[(i+3)%10].visits++,Pt("talk"),me(e.text,7)}],["\u6D4F\u89C8\u5F53\u65E5\u8D27\u67B6",()=>vl(e.name,e.open,e.end,[e.goods,e.cost],...{grocer:[["\u82B1\u79CD",2],["\u8C46\u4E73\u9762\u5305",5]],pages:[["\u9ED1\u80F6\u5531\u7247",24]],blooms:[["\u82B1\u79CD",2]],noodle:[["\u8471\u6CB9\u997C",4]],roast:[["\u8C46\u4E73\u9762\u5305",5]]}[e.id]||[["\u67DA\u5B50",3]])]),["pages","print","shop"].includes(e.id)&&s.push(["\u95EE\u95EE\u8857\u574A\u8FD1\u51B5",()=>y1({pages:0,print:1,shop:2}[e.id])]),["pages","roast","noodle"].includes(e.id)&&s.push(["\u5750\u4E0B\u6765\u6B47\u4E00\u4F1A\u513F",()=>{HM(i)}]),s}function fM(i,e,t,n){let r={north:1,east:1,studio:2,west:1,villa:3,commons:4,court:2,strand:4,SG:4,CN:4,US:3,JP:1}[e];if(!r||lu[Vt.findIndex((a,c)=>kr[c]?.id===e)]>=0)return;let o=O(i,t-.19,1.98,-.32,-ye/2);for(let a=0;a<r;a++){let c=O(o,(a-(r-1)/2)*.71,a%2*.12,0);D(c,fe,0,0,0,.66,.83,.09),D(c,tt,0,0,.06,.58,.74,.05),D(c,[re,rn,$e,Ht][a],0,-.11,.097,.48,.39,.018),z(c,be,.1,.16,.103,.18,.18,.023)}r===1&&Co(O(i,-t+.28,0,0,ye/2),0,2.78,0,2)}var Vt=[["\u8BB8\u6E14 \xB7 16 \u53F7\u5370\u5237\u95F4",1.6,-1,1.9,2.42],["\u97E9\u6885 \xB7 12 \u53F7\u82B1\u623F",11.46,-4,3,3],["\u5C0F\u6797 \xB7 27 \u53F7\u5408\u79DF\u95F4",-33,-1.37,2.22,2.56],["\u5468\u5C91 \xB7 8 \u53F7\u542C\u6F6E\u5385",12,29.4,4.72,3.79]],Ti=[],od=[],c1=[],ad=new Ga(16760689,6,7);function dM(){let i=O(Xi);for(let n of Xi.children.slice())n!==i&&i.add(n);Ti.push({o:i,blocks:Bm.slice(),walls:yl.slice()});for(let n=1;n<=3;n++){let[s,r,o,a,c]=Vt[n],l=O(Xi),h=O(l),u=[],f=[],d=(_,m,x,y)=>f.push([_-x/2,m-y/2,_+x/2,m+y/2]),g=[0,7970678,4422532,9130310][n];R(h,De,0,-.105,0,2*a+.4,.22,2*c+.4,.06);for(let _=0;_<18;_++)R(h,qt(n===3?12749926:Ce,.93+ln(.09)),0,.01,c*((_+.5)/9-1),2*a,.083,c/9-.008,0,"wood");for(let _ of[-1,1])for(let m of[0,1]){let x=O(l,m?_*(a+.08):0,0,m?0:_*(c+.08),m?-_*ye/2:_===1?ye:0),y=m?c:a;u.push({o:x,x:m?_:0,z:m?0:_}),R(x,m?Z:n===2?11849419:16176800,0,1.65,0,y*2+.29,3.28,.158,.065,"plaster");for(let S of[.16,3.19])R(x,De,0,S,.1,y*2+.26,.14,.105,.02,"wood");if(!m&&_===1)ru(x,0,0,g,["","12","27","8"][n]);else if(!m||_<0){su(x,0,1.94,.091,y*1.18,1.89,g,2);for(let S of[-1,1])for(let M=0;M<5;M++)R(x,M%2?tt:g,S*(.63*y+M*.091),1.877,.32+M%2*.05,.148,2.29,.08,.04,"felt")}else for(let S of[-1,0,1])R(x,De,S,2,.14,.86,.96,.1,.05),R(x,St,S,2,.2,.78,.88,.06),R(x,xt,S,2,.24,.66,.68,.03),z(x,be,S+.09,2.1,.27,.23,.23,.04),z(x,sn,S,1.81,.27,.67,.27,.048);Zh(x)}R(h,g,0,.064,.226,a*1.07,.036,c*1.181,.07,"felt");for(let _ of[-1,1])for(let m=0;m<3;m++)R(h,tt,0,.09,.226+_*(c*.51-m*.104),a,.016,.043,0);if(n===1){for(let _=0;_<6;_++)Mn(h,-2.48+_*.968,.65,-c+.6,.66,[pn,xt,St][_%3]),R(h,fe,-2.48+_*.968,.36,-c+.6,.94,.58,.8,.043,"wood");d(0,-c+.6,5.85,.88);for(let _ of[-1,1])R(h,Ce,_*1.8,.4,.74,1.14,.69,1.46,.1,"wood"),R(h,sn,_*1.8,.778,.74,1.117,.18,1.36,.082,"felt"),R(h,g,_*2.23,1.03,.74,.3,1.06,1.41,.12,"felt"),d(_*1.8,.74,1.23,1.48);W(h,fe,0,.37,.39,1.22,.63,1,"wood"),d(0,.39,1.2,1.2);for(let _ of[-.33,0,.33])W(h,St,_,.8,.39,.21,.214,.95);z(h,re,.1,.847,.048,.413,.36,.416),Kt(h,re,.294,.87,.079,.118,.024)}else if(n===2){for(let m of[0,1]){let x=.56+1.31*m;R(h,De,-1.51,x,-.68,1.236,.166,2.76,.04,"wood"),R(h,m?xt:pn,-1.51,x+.159,-.46,1.18,.21,2.18,.082,"felt"),R(h,St,-1.51,x+.187,-1.69,1,.232,.55,.09,"felt");for(let y of[-1,1])R(h,Ce,-1.51+y*.6,1.19,-.68+(m?1:-1)*1.34,.1,2.4,.1,.021)}d(-1.5,-.68,1.34,2.84);let _=Br(h);ut(_,1.636,.089,.5),d(1.63,.5,.83,2.11);for(let m=0;m<3;m++)R(h,m===2?be:Ce,1.52,m*.47+.307,-1.744,1,.46,.81,.04),R(h,St,1.52,m*.47+.307,-1.31,.59,.19,.05);d(1.52,-1.74,1.01,.862),Kt(h,de,0,2.36,-c+.4,.402,.047)}else{for(let _ of[-1,0,1])R(h,12617046,_*1.43,.434,1.49,1.45,.736,1.374,.146,"felt"),R(h,tt,_*1.43,1,2,1.43,1.04,.448,.167,"felt"),R(h,g,_*1.43,.97,1.61,.71,.65,.26,.12,"felt").rotation.z=_*.34;d(0,1.5,4.48,1.51);for(let _ of[-1,1]){R(h,de,_*2,1,-c+.65,.87,1.9,.84,.062);for(let m of[.65,1.38])W(h,De,_*2,m,-c+1.083,.56,.09).rotation.x=ye/2,z(h,de,_*2,m,-c+1.15,.33,.33,.077)}R(h,fe,0,.546,-c+.684,3.22,1.06,.85,.074,"wood"),d(0,-c+.684,5,.94),W(h,de,0,1.108,-c+.684,.743,.052),W(h,be,0,1.145,-c+.684,.22,.036);for(let _=0;_<17;_++)R(h,dn([at,Z,tn,rn]),-1.41+.049*_,1.41,-c+.564,.044,.67,.55,0);for(let _ of[-1,1])Mn(h,_*3.56,.09,-2,1.38)}Zh(h),Ti.push({o:l,blocks:f,walls:u}),Zt(r,o,"\u62DC\u8BBF "+s,()=>ko(!0,n),2.08)}Xi.add(ad),ut(ad,0,2.58,-.5);let e=O(i,1.58,1.268,1.482);for(let n of[2,4,5]){let s=O(e);if(od.push([n,s]),n===2)Mn(s,0,0,0,.357);else if(n===4)for(let r=0;r<4;r++)R(s,r%2?at:Z,0,r*.049,0,.35,.046,.386);else W(s,de,0,.045,0,.379,.07),W(s,$e,0,.086,0,.113,.026)}for(let n=0;n<5;n++){let s=O(i,-1.54+n*.49,1.018,-2.211);R(s,St,0,0,0,.414,.289,.02),z(s,[re,at,Ce][n%3],0,0,.022,.193,.19,.024),od.push([-n-1,s])}let t=O(ot,-145,.099+En(-145,-50),-50);R(t,fe,0,.1,0,3.08,.18,1.16,.061,"wood"),R(t,De,0,.188,0,2.93,.06,1.042,.025),yt(-145,-50,3.08,1.16);for(let n of[-1,0,1]){let s=O(t,n,.2,0);c1.push(s);for(let r=0;r<5;r++){let o=ln(.32),a=ln(.31);W(s,Ht,o,.27,a,.04,.55);for(let c=0;c<6;c++)z(s,n===0?at:be,o+.11*ke(c*ye/3),.54+.11*G(c*ye/3),a,.181,.16,.11);z(s,St,o,.54,a+.05,.134)}}Zt(-145,-50,"\u7167\u6599\u82B1\u5E8A",mM,2.11),Zt(-145,-55,"\u6458\u4E00\u679A\u67DA\u5B50",()=>{if(p.harvest===p.day)return me("\u4ECA\u5929\u7559\u4E9B\u7ED9\u522B\u4EBA\u5427");p.harvest=p.day,mn("\u67DA\u5B50"),Pt("work"),me("\u4E00\u679A\u67DA\u5B50 \xB7 \u53EF\u4EE5\u9001\u7ED9\u9646\u5C9A")},1.37)}function pM(){Ti[p.roomId]||SM(p.roomId),Ti.forEach((i,e)=>i&&(i.o.visible=e===p.roomId)),yl=Ti[p.roomId].walls,p.inRoom&&Po(p.roomId)}function mM(){let i=p.plots.filter(Boolean).length;Nt("\u679C\u56ED \xB7 \u82B1\u5E8A",i+" / 3 \u5DF2\u79CD\u4E0B \xB7 "+(p.watered?"\u6D47\u8FC7\u6C34\u4E86":"\u6D47\u6C34\u6216\u4E0B\u96E8\u540E\uFF0C\u9694\u5929\u957F\u9AD8\u3002\u4E24\u665A\u540E\u53EF\u6536\u83B7\u3002"),[["\u79CD\u4E00\u682A",()=>{if(i===3||!p.item.\u82B1\u79CD)return me("\u9700\u8981\u7A7A\u4F4D\u4E0E\u82B1\u79CD \xB7 \u53BB\u4FBF\u5229\u5E97\u770B\u770B");p.plots[p.plots.indexOf(0)]=1,mn("\u82B1\u79CD",-1),Pt("work")}],["\u6D47\u6C34",()=>{p.watered=1,Pt("work"),me("\u571F\u58E4\u6E7F\u6DA6\u4E86")}],["\u6458\u6842\u82B1",()=>{let e=p.plots.indexOf(3);if(e<0)return me("\u518D\u7B49\u51E0\u5929");mn("\u6842\u82B1"),p.plots[e]=0,me("\u6536\u83B7\u4E86\u6842\u82B1")}]])}function gM(){let i=p.roomId;if(!p.inRoom){c1.forEach((e,t)=>{e.visible=!!p.plots[t],e.scale.setScalar(p.plots[t]/3)});return}for(let e of Ud)e.k===i&&(e.host.visible=!e.s.goods||p.time>=e.s.open&&p.time<e.s.end,e.client.visible=e.host.visible&&An(e.client.position)>1.05,e.host.act(Ve,0,.033,G(Ve)>0?"work":"talk"),e.client.act(Ve,0,.033,G(Ve)>0?"talk":"shop"));od.forEach(([e,t])=>t.visible=e<0?p.mail.filter(n=>n.reply).length>=-e:p.decor===e),Td.forEach((e,t)=>{e.scale.x=p.curtain?2.39:1,e.position.x=-.5+(t?1:-1)*(p.curtain?.53:.903)}),ad.intensity=p.light?5:0}function h1(){if(p.roomId>=4)return bM(p.roomId);let i=p.roomId;Nt(Vt[i][0],["\u4E24\u53EA\u676F\u5B50\uFF0C\u7559\u7ED9\u4E0D\u540C\u7684\u4E0B\u73ED\u65F6\u95F4\u3002","\u8584\u8377\u679D\u4E0B\u538B\u7740\u590D\u8BCA\u8F66\u7968\uFF0C\u8336\u76CF\u8FD8\u6E29\u7740\u3002","\u4E0A\u94FA\u7684\u591C\u73ED\u8868\u65C1\u8D34\u7740\u4E00\u5F20\u624B\u7ED8\u7684\u9001\u4EF6\u5730\u56FE\u3002","\u9ED1\u80F6\u5531\u7247\u80CC\u540E\u5199\u7740\u7B2C\u4E00\u6B21\u5728\u5408\u79DF\u5C4B\u542C\u6B4C\u7684\u65E5\u671F\u3002"][i],[[p.light?"\u5173\u706F":"\u5F00\u706F",()=>{p.light=!p.light}],...i?[]:[[p.curtain?"\u62C9\u5F00\u7A97\u5E18":"\u5408\u4E0A\u7A97\u5E18",()=>{p.curtain=!p.curtain}],["\u6574\u7406\u9648\u5217",()=>Oo()],["\u6536\u8D77\u9648\u5217",()=>p.decor=0],["\u7761\u5230\u660E\u65E9",u1],["\u6362\u4E00\u4EF6\u5916\u5957",()=>{p.coat=((p.coat||0)+1)%4,Bd(p.id)}]],["\u89C2\u5BDF\u65E7\u7269",()=>Nt("\u7269\u4EF6\u80CC\u9762",$s[[1,9,8,3][i]][7])]])}function u1(){Zi(31-p.time),ui=!0,me("\u7B2C "+p.day+" \u5929 \xB7 \u65E9\u5B89\uFF01\u6309 B \u67E5\u4FE1")}function vl(i,e,t,...n){if(p.time<e||p.time>=t)return me(i+" \xB7 "+e+" \u81F3 "+t+" \u70B9\u8425\u4E1A");Nt(i,e+" \u2014 "+t+" \u65F6\u8425\u4E1A \xB7 \u4F59\u989D "+p.wallet[p.id]+" C",n.map(([s,r])=>[s+" \xB7 "+r+" C",()=>zd(s,r,e,t)]))}var lu=[1,9,8,3,-1,0,2,-1,3,4,5,6,7],Fd=["\u67DA\u6728\u77EE\u51F3","\u6761\u7EB9\u706F\u51E0","\u8584\u8377\u76C6\u67B6","\u4FE1\u7B3A\u5C0F\u67DC"],f1=["\u5957\u8272\u8BD5\u6837","\u590D\u8BCA \xB7 \u5468\u4E09","\u9001\u8D27\u987A\u5E8F","\u6D77\u8FB9\u5F55\u97F3","","\u591C\u73ED\u6697\u623F","\u67DA\u5B50\u9171\u914D\u65B9","\u65B0\u5BB6\u94A5\u5319","\u6F6E\u6C50\u624B\u8BB0","\u7B2C\u4E00\u7089","\u4ECA\u5929\u8F6E\u6211\u6D17\u7897","\u56FE\u4E66\u5F52\u8FD8\u65E5","\u4EA4\u63A5\u672C"],d1=[re,at,sn,rn,pn,6518931,14652228,tn,5727833,10708808,14785392,5473666,4284797];function Od(i){return p.flat5[i]??={wall:0,floor:0,stuff:[null,null,null,null]}}function xM(i,e){let t=[pn,be,sn,rn][e];for(let n of[-1,1])for(let s of[-1,1])W(i,fe,.206*n,.197,.168*s,.072,.39,.87);if(R(i,Ce,0,.394,0,.575,.102,.484,.047,"wood"),!e)R(i,pn,0,.471,0,.557,.086,.451,.04,"felt"),R(i,fe,0,.653,-.217,.52,.36,.068,.033,"wood");else if(e===1)W(i,re,0,.55,0,.23,.22,.59),W(i,fe,0,.745,0,.054,.29),W(i,be,0,.896,0,.487,.33,.64,"felt"),Kt(i,Z,0,.78,0,.215,.023,!0);else if(e===2)Mn(i,0,.45,0,.49);else{R(i,t,0,.648,0,.55,.45,.421,.044);for(let n of[-1,1])D(i,St,0,.65+n*.105,.21,.47,.17,.04),z(i,fe,0,.65+n*.105,.244,.07,.07,.056);D(i,Z,.04,.89,.05,.26,.027,.18).rotation.y=.31}}function Po(i){if(lu[i]==null||i===4)return;let e=Ti[i],t=Od(i),{o:n,walls:s}=e,[,,,r,o]=Vt[i],a=d1[i];if(!e.props5){e.panel5=[],e.rugs5=[];let c=O(n),l=i===0?.92:bt(1.4,r*.56);for(let f=-3;f<=3;f++){let d=D(c,f%2?a:Z,f*l*.193,.108,o*.41,.18*l,.011,.043);d.rotation.y=f%2?.4:-.4}let h=s.find(f=>f.x===1).o,u=O(h,i<4?-o*.64:0,1.86,.221);R(u,De,0,0,0,1.04,1.25,.077,.033,"wood"),R(u,Ce,0,0,.046,.96,1.16,.046,.02),en(u,f1[i],0,.404,.101,.92,.236);for(let f of[-1,1]){let d=O(u,f*.204,-.08,.104);d.rotation.z=f*(.056+i*.013),D(d,St,0,0,0,.36,.51,.03),D(d,f===1?a:xt,0,.037,.021,.29,.33,.021),z(d,be,f*.054,.09,.039,.112,.098,.017),z(d,pn,0,.222,.046,.052,.052,.043)}if(cn(u),i>=5){if(i===5||i===12){let d=O(c,-r+1.72,0,-o+1.56);for(let g=-1;g<=1;g++)D(d,i===5?re:pn,0,1.12,g*.68,.091,1.76,.674,"felt"),D(d,Z,.051,1.84,g*.68,.013,.088,.675);D(d,fe,0,2.11,0,.123,.126,2.28),Ti[i].blocks.push([-r+1.62,-o+.46,-r+1.83,-o+2.66])}if([6,8,9,10,11].includes(i)){let d=O(c,-r+.75,0,o-.97,-.13);if(i===6||i===9)for(let g=0;g<3;g++)Dr(d,.41,.09+g*.48,-.82,1+g%2);else if(i===10){for(let g of[-1,1])je(d,fe,[.42+g*.64,.09,-.94],[.42,2.55,-1.24],.11);R(d,Z,.42,1.54,-.97,1.44,1.46,.087);for(let g=-1;g<=1;g++)z(d,g?sn:at,.42+g*.37,1.38+.21*g,-.902,.43,.57,.056);z(d,be,.09,1.89,-.894,.259,.259,.061)}else if(i===11){for(let g=0;g<4;g++)R(d,g%2?Ce:re,.47,.3+.54*g,-.79,1.31,.5,.82,.076);for(let g=0;g<4;g++)D(d,St,.47,.3+.54*g,-.36,.29,.11,.05)}else W(d,fe,.51,.79,-.77,.12,1.51),W(d,Z,.51,.157,-.77,.59,.15),W(d,be,.51,1.81,-.77,1.01,.73,.42,"felt");Ti[i].blocks.push([-r+.6,o-2.39,-r+2.13,o-1.19])}let f=O(c,r-.8,.821,0);if([6,9,12].includes(i))for(let d=-1;d<=1;d++)W(f,[at,Z,re][d+1],d*.252,.19,0,.224,.38),W(f,Ce,d*.252,.39,0,.24,.068);else if([8,11].includes(i))for(let d=0;d<5;d++)R(f,d%2?Z:a,0,.043+d*.086,0,.57,.08,.39,.019).rotation.y=.087*d;else if(i===10)for(let d=-2;d<=2;d++)W(f,[xt,at,Ce,be,re][d+2],d*.122,.142,0,.085,.285);else R(f,de,0,.17,0,.57,.35,.22,.049),Kt(f,Z,0,.187,.144,.128,.021),W(f,at,.146,.363,0,.078,.037)}cn(c);for(let f of s){if(f.z===1)continue;let d=f.x?o:r;for(let[g,_]of[a,12744028,5867395,13608537].entries()){let m=O(f.o);D(m,_,0,.59,.106,d*2,.793,.022,"wood"),D(m,fe,0,1,.137,d*2,.066,.069,"wood");for(let x=-d+.29;x<d;x+=.55)D(m,_,x,.599,.145,.045,.754,.047);cn(m),e.panel5.push([m,g])}}for(let f of[9459267,13482893,7965824]){let d=O(n);for(let g=0;g<16;g++)D(d,qt(f,g%2?.97:1),0,.069,((g+.5)/8-1)*o,r*2,.014,o/8-.011,"wood");cn(d),e.rugs5.push(d)}e.props5=Fd.map((f,d)=>{let g=O(n);return xM(g,d),cn(g),g})}for(let[c,l]of e.panel5)c.visible=t.wall===l;e.rugs5.forEach((c,l)=>c.visible=t.floor===l+1),e.props5.forEach((c,l)=>{let h=t.stuff[l];c.visible=!!h,h&&(ut(c,h.x,.085,h.z),c.rotation.y=h.r*ye/2)})}function p1(i,e,t,n,s=-1){let r=p.flat5[i];return r?r.stuff.some((o,a)=>a!==s&&o&&ae(e-o.x)<.303+n&&ae(t-o.z)<.303+n)||!!(r.guest&&gt(e-r.guest.x,t-r.guest.z)<n+.26):!1}function m1(i,e){let[,,,t,n]=Vt[i],s=[];for(let r=-Math.floor(n/.4);r<=Math.floor(n/.4);r++)for(let o=-Math.floor(t/.4);o<=Math.floor(t/.4);o++){let a=o*.4,c=r*.4;ae(a)>t-.4||ae(c)>n-.4||ae(a)<.72&&c>n-1.66||gt(p.x-a,p.z-c)<.82||p1(i,a,c,.36,e)||Ti[i].blocks.some(([l,h,u,f])=>a>l-.34&&a<u+.34&&c>h-.34&&c<f+.34)||s.push({x:a,z:c,r:0})}return s}function _M(i){let e=p.roomId,t=Od(e),[,,,n,s]=Vt[e],r=t.stuff[i],o=m1(e,i),a='<svg style="display:block;width:100%;height:38vh" viewBox="'+[-n,-s,n*2,s*2].join(" ")+'"><rect x="'+-n+'" y="'+-s+'" width="'+2*n+'" height="'+2*s+'" fill="#ddbb8d"/>';for(let[c,l,h,u]of Ti[e].blocks)a+='<rect fill="#926556" x="'+c+'" y="'+l+'" width="'+(h-c)+'" height="'+(u-l)+'"/>';for(let[c,l]of t.stuff.entries())l&&(a+='<circle cx="'+l.x+'" cy="'+l.z+'" r=".29" fill="'+(i===c?"#b65232":"#446857")+'"/>');a+='<circle cx="'+p.x+'" cy="'+p.z+'" r=".23" fill="#ffe393"/>',o.forEach(({x:c,z:l},h)=>a+='<circle data-spot="'+h+'" style="cursor:pointer" fill="#fffae2" cx="'+c+'" cy="'+l+'" r=".156"/>'),Nt(Fd[i],"\u4E0B\u65B9\u662F\u95E8\u3002\u9EC4\u8272\u662F\u4F60\uFF0C\u767D\u70B9\u53EF\u653E\u7F6E\uFF0C\u7EA2\u8272\u4E3A\u5F53\u524D\u7269\u4EF6\u3002"+a+"</svg>",[...r?[["\u65CB\u8F6C 90\xB0",()=>{r.r=(r.r+1)%4,Po(e)}],["\u6536\u8FDB\u67DC\u5B50",()=>{t.stuff[i]=null,Po(e)}]]:[],["\u5176\u4ED6\u7269\u4EF6",g1]]),Kn.querySelectorAll("[data-spot]").forEach(c=>c.onclick=()=>{t.stuff[i]={...o[c.dataset.spot],r:r?.r||0},Po(e),ii(),Sn()})}var _i;function yM(){let i=p.inRoom&&p.flat5[p.roomId]?.guest;if(_i&&(_i.visible=!1),!!i){if(i.day!==p.day||i.until<p.time){delete p.flat5[p.roomId].guest;return}(!_i||_i.person!==i.id)&&(_i?.removeFromParent(),_i=Or(Xi,i.id),ou(_i),_i.person=i.id),_i.visible=!0,ut(_i,i.x,.081,i.z),_i.rotation.y=Tn(p.x-i.x,p.z-i.z),_i.act(Ve,0,.033,"talk")}}function g1(){let i=p.roomId;if(!p.inRoom||lu[i]==null||i===4)return me("\u5230\u4F4F\u5B85\u91CC\u518D\u6309 I\u3002");if(!U1())return Nt(Vt[i][0],f1[i]+" \xB7 \u62DC\u8BBF\u65F6\u8BF7\u4FDD\u7559\u539F\u6837\u3002");vi&&kd();let e=Od(i);Nt("\u5B89\u987F\u4E0B\u6765","\u6BCF\u4E00\u4EF6\u90FD\u53EF\u4EE5\u632A\u52A8\u3001\u8F6C\u5411\u6216\u6536\u8D77\u3002\u66F4\u6362\u5899\u88D9\u65F6\u4FDD\u7559\u539F\u6709\u7A97\u6846\u3002",[...Fd.map((t,n)=>[(e.stuff[n]?"\u632A\u52A8 ":"\u6446\u653E ")+t,()=>_M(n)]),["\u66F4\u6362\u5899\u88D9",()=>{e.wall=(e.wall+1)%4,Po(i)}],["\u66F4\u6362\u5730\u677F",()=>{e.floor=(e.floor+1)%4,Po(i)}],["\u716E\u67DA\u5B50\u8336",()=>{if(!p.item.\u67DA\u5B50)return me("\u9700\u8981\u4E00\u9897\u67DA\u5B50\u3002");mn("\u67DA\u5B50",-1),mn("\u67DA\u5B50\u8336"),Zi(.25),Pt("sip"),me("\u7559\u4E86\u4E00\u676F\u8336\u3002")}],["\u8BFB\u4E00\u4F1A\u513F",()=>{let t=["\u65E7\u753B\u62A5","\u4E24\u5CB8\u4E4B\u95F4"].find(n=>p.item[n]);if(!t)return me("\u5E26\u4E00\u672C\u9986\u85CF\u6216\u65E7\u753B\u62A5\u56DE\u6765\u5427\u3002");Zi(.25),Pt("read",8),me(t+" \xB7 "+$s[p.id][7],7)}],[e.guest?"\u9001\u5BA2":"\u8BF7\u670B\u53CB\u559D\u8336",()=>{if(e.guest){delete e.guest;return}let t=p.memories.flatMap((n,s)=>s!==p.id&&n.days.length?[[Un(s),()=>{let r=m1(i,-1).sort((o,a)=>gt(o.x,o.z)-gt(a.x,a.z))[0];if(!r)return me("\u7ED9\u670B\u53CB\u7559\u70B9\u7A7A\u4F4D\u3002");e.guest={...r,id:s,day:p.day,until:p.time+1},n.visits++,me(Un(s)+" \xB7 "+$s[s][6],6)}]]:[]);Nt("\u6765\u5750\u4E00\u5C0F\u65F6",t.length?"\u670B\u53CB\u6765\u5750\u4E00\u5C0F\u65F6\uFF0C\u6700\u665A\u5230\u5348\u591C\u3002":"\u5148\u51FA\u95E8\u804A\u804A\uFF0C\u8BA4\u8BC6\u4E00\u4F4D\u90BB\u5C45\u3002",t)}]])}function vM(){if(!Sn())return;let i=[],e=[];for(let t of[1,2]){let n=hl+"."+t,s,r;try{s=localStorage.getItem(n),s!==null&&(r=Hh(s))}catch{e.push("\u7B2C "+t+" \u69FD\u635F\u574F\u6216\u4E0D\u53EF\u8BFB\uFF0C\u5DF2\u8DF3\u8FC7\u3002")}i.push(["\u53E6\u5B58 "+t+(s!==null?" \xB7 \u8986\u76D6\u65E7\u8BB0\u5F55":""),()=>{function o(){try{let a=localStorage.getItem(hl);Hh(a),localStorage.setItem(n,a),me("\u5DF2\u4FDD\u5B58\u5230 "+t)}catch{me("\u672A\u80FD\u4FDD\u5B58\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u5B58\u50A8\u3002")}}s!==null?Nt("\u8986\u76D6\u7B2C "+t+" \u4EFD\u8BB0\u5F55\uFF1F","\u6B64\u64CD\u4F5C\u65E0\u6CD5\u64A4\u9500\u3002",[["\u786E\u8BA4\u8986\u76D6",o]]):o()}]),r&&i.push(["\u8BFB\u53D6 "+t+" \xB7 "+Un(r.id)+" \u7B2C"+r.day+"\u5929",()=>Nt("\u56DE\u5230\u8FD9\u4E00\u5929\uFF1F","\u4F1A\u66FF\u6362\u5F53\u524D\u7684\u81EA\u52A8\u8FDB\u5EA6\u3002",[["\u786E\u8BA4\u56DE\u8BFB",()=>{try{let o=localStorage.getItem(n);if(o!==s)return me("\u5B58\u6863\u5DF2\u53D8\u52A8\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u5B58\u6863\u62BD\u5C49\u3002");localStorage.setItem(hl,JSON.stringify(Hh(o))),E1=!0,location.reload()}catch{me("\u7B2C "+t+" \u69FD\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u5DF2\u4FDD\u7559\u81EA\u52A8\u8FDB\u5EA6\u3002")}}]])])}Nt("\u5B58\u6863\u62BD\u5C49","\u6B64\u6D4F\u89C8\u5668\u4E0E\u5730\u5740\u4E0B\u6709\u4E00\u4E2A\u81EA\u52A8\u8FDB\u5EA6\u3001\u4E24\u4EFD\u624B\u52A8\u8BB0\u5F55\u3002"+e.join(" "),i)}var kr=[null,null,null,null];function MM(){for(let[i,e]of["lane","floral","guest","music"].entries()){let t=Fo.get(e);Vt[i][1]=t.dx,Vt[i][2]=t.dz}Qv(),dM(),Ti.forEach(({o:i},e)=>{let t=O(i);n1(e,t,Vt[e][3],Vt[e][4]),cn(t)});for(let i of[...tl.slice(1),...Vh.values()]){let e=Fo.get(i.id),t=Vt.length;Vt.push([i.name,e.dx,e.dz,i.w/2,i.d/2]),kr.push(i),Ti.push(null),Zt(e.dx,e.dz,"\u8FDB\u5165 "+i.name,()=>ko(!0,t),2.21)}Zt(-145,-22.26,"\u8D70\u8FDB 16 \u53F7",()=>ko(!0),1.91)}function SM(i){let e=kr[i],[t,,,n,s]=Vt[i],r=O(Xi),o=O(r),a=[],c=[],l=e.accent||[xt,$e,sn,rn,Ce][i%5];function h(d,g,_,m){a.push([d-_/2,g-m/2,d+_/2,g+m/2])}let u=e.type!=="flat"&&e.type!=="salon";R(o,fe,0,-.14,0,n*2+.41,.34,s*2+.41,.12);for(let d=0;d<18;d++)D(o,u?tt:e.tatami?13745528:Ce,0,.046,(d+.5)*s/9-s,n*2,.043,s/9-.018,u?"paving":"wood");for(let d=0;d<4;d++){let g=d*ye/2,_=d%2?n:s,m=d%2?s:n,x=O(r,-G(g)*(_+.09),0,-ke(g)*(_+.09),g);c.push({o:x,x:-G(g),z:-ke(g)}),R(x,d===0?qt(l,.96):Z,0,1.68,0,2*m+.27,3.38,.187,.078,"plaster");for(let y of[.21,3.22])D(x,fe,0,y,.13,m*2,.18,.16,"wood");d===2?ru(x,0,.14,l,"\u51FA"):d!==3?su(x,0,1.97,.22,m*1.19,1.77,l,2):i>12&&en(x,e.name,0,2.26,.27,m*1.51,.76),cn(x)}function f(d,g,_){R(o,De,d,1.21,g,1.71,2.34,.58,.063,"wood"),h(d,g,1.75,.7);for(let m=0;m<4;m++){let x=.29+m*.55;D(o,Ce,d,x,g+.15,1.72,.084,.57,"wood");for(let y=-3;y<=3;y++){let S=dn([at,Z,re,tn,be]);_?D(o,S,d+y*.219,x+.19,g+.23,.184,.3+Wn()*.16,.36):W(o,S,d+y*.22,x+.23,g+.23,.187,.39,.74)}}}if(i>=24){let[d,g]=hM(o,e,n,s,h,f);_m(r,e,i,d,g),h(d,g,.55,.51)}else if(u){let d=e.id==="cargo",g=e.goods,_=e.id==="office",m=e.id==="library";R(o,l,0,.62,-1.21,n*1.26,1.13,1.05,.12,"wood"),h(0,-1.21,n*1.28,1.11),R(o,Z,0,1.21,-1.21,n*1.31,.13,1.11),en(o,e.name,0,.75,-.63,n*1.14,.54);for(let x of[-1,1]){if(d){for(let y=0;y<3;y++)R(o,Ce,x*(n-1),.57+y,0,1.32,.94,1.63),D(o,Z,x*(n-1),.57+y,.81,.18,.94,.062);h(x*(n-1),0,1.32,1.63)}else f(x*(n-1.03),-s+.61,m||_||e.id==="print");if(g)for(let y=1;y<=5;y++)z(o,y%2?Ce:tt,y*x*.31,1.45,-1.13,.34,.31,.48);else _||e.id==="print"?(R(o,de,x*1.34,1.72,-1.36,1.25,.87,.173),D(o,xt,x*1.34,1.75,-1.27,1.18,.69,.03)):e.id==="clinic"&&(R(o,Z,x*2.91,.66,.72,1.11,1.17,2.65,.13),R(o,tn,x*2.91,1.23,.84,1.11,.16,1.71),h(x*2.91,.72,1.11,2.65))}(m||g)&&(W(o,fe,n-1.12,.5,1.34,1.46,.86),h(n-1.12,1.34,1.47,1.47)),_m(r,e,i,0,-2.18),h(0,-2.18,.5,.5)}else{let d=e.double?2.02:1.34,g=-n+d/2+.28,_=-s+1.83;if(e.type==="salon"||e.id==="US")R(o,l,g,.48,_,1.36,.88,2.81,.28,"felt"),R(o,l,g-.51,.94,_,.48,1.02,2.72,.19),h(g,_,1.47,2.81);else{for(let x=0;x<=(e.bunk?1:0);x++){let y=(e.tatami?.18:.43)+x*1.34;R(o,De,g,y,_,d,.21,2.63,.088,"wood"),R(o,l,g,y+.21,_+.12,d,.29,2.23,.14,"felt"),R(o,St,g,y+.23,_-.92,d*.83,.22,.59,.11)}if(e.bunk)for(let x of[-1,1])for(let y of[-1,1])W(o,fe,g+x*d*.49,1,_+y*1.27,.11,2.1);h(g,_,d,2.66)}n>2.4&&f(n-1.16,-s+.61,e.books||e.id==="court");let m=e.tatami?.34:.74;R(o,fe,n-.79,m,.01,1.22,.143,1.84,.086,"wood"),h(n-.79,0,1.22,1.84);for(let x of[-1,1])D(o,fe,n-.79,m/2,x*.74,.91,m,.11),W(o,St,n-.77,m+.21,x*.41,.26,.25);D(o,l,0,.08,s*.42,1.53,.02,1.12,"felt"),e.id==="strand"&&W(o,re,n-.56,m+.42,0,.42,.72,.79)}Mn(o,-n+.55,.09,s-.66,.87),i<24&&IM(o,e,n,s,l,h),fM(o,e.id,n,s),n1(i,o,n,s),Nn(o,0,2.91,-.68,.51),cn(o),Ti[i]={o:r,walls:c,blocks:a}}function bM(i){let e=kr[i],t=[];e.goods&&t.push(["\u4E70 "+e.goods+" \xB7 "+e.cost+" C",()=>zd(e.goods,e.cost,e.open,e.end)]),e.id==="shop"&&(t.push(["\u5E97\u91CC\u7684\u5176\u4ED6\u4E1C\u897F",()=>vl("\u65E9\u5B89\u4FBF\u5229\u5E97",5,23,["\u82B1\u79CD",2],["\u65E7\u753B\u62A5",7])]),p.item.\u5305\u88F9&&t.push(["\u4EA4\u5305\u88F9 +18 C",()=>{p.wallet[p.id]+=18,mn("\u5305\u88F9",-1),me("\u5DF2\u7B7E\u6536 \xB7 18 C")}])),e.action&&t.push([e.action,()=>{if(e.id==="cargo"){p.item.\u5305\u88F9=1;let r=Fo.get("shop");Fr("\u65E9\u5B89\u4FBF\u5229\u5E97",r.dx,r.dz)}e.id==="office"&&(Zi(.5),p.wallet[p.id]+=14);let s={library:"\u4E24\u5CB8\u4E4B\u95F4",clinic:"\u968F\u8EAB\u6025\u6551\u5305",print:"\u5CB8\u7EBF\u660E\u4FE1\u7247"}[e.id];s&&mn(s),me(s||e.action),Pt("work")}]),e.id==="print"&&t.push(["\u53C2\u52A0\u5F81\u5370",nM],["\u5370\u660E\u4FE1\u7247",o1]),t.length||t.push(["\u5750\u4E0B\u6765\u6B47\u4E00\u4F1A\u513F",()=>{Pt("sit",3),Zi(.25)}]);let n=e.goods&&(p.time<e.open||p.time>=e.end);Nt(e.name,(e.goods?(n?"\u5DF2\u6253\u70CA \xB7 ":"\u8425\u4E1A\u4E2D \xB7 ")+e.open+"\u2013"+e.end+" \u65F6<p>":"")+e.text.replace("\u6309 P","\u6309 U"),(n?[]:t).concat(uM(i,e)))}var qf="",x1=new gi(320,192),wM=new ps({map:x1.texture});function _1(){if(!p.inRoom){qf="";return}let i=p.roomId,e=[i,Math.floor(p.time),p.weather].join("/");if(e===qf)return;qf=e;let[,t,n,s]=Vt[i],r=Zs.find(c=>c.dx===t&&c.dz===n);if(!r)return;let o=yl.find(c=>c.z<-.9).o;if(!o.userData.pane){let c=i===0?1.61:1.16*s-.14;ct(o,iu,wM,i===0?-.499:0,i===0?1.97:1.95,i===0?.367:i<4?.305:.43,c,i===0?1.32:1.68,1);for(let l of[-1,1])D(o,Z,(i===0?-.499:0)+c*.25*l,1.95,i===0?.385:i<4?.322:.45,.05,1.48,.04);o.userData.pane=!0}let a=new Qn(67,5/3,.12,106);ut(a,t,En(t,n)+2.1,n),a.lookAt(t+G(r.rot)*6,En(t,n)+1.68,n+ke(r.rot)*6),ot.visible=!0,Xi.visible=!1,Km(t,n,2,0,!0),hi.setRenderTarget(x1),hi.render(wn,a),hi.setRenderTarget(null),Xi.visible=!0,ot.visible=!1,ui=!0}var cu=[["\u534A\u9875\u706F\u706B",6,"\u9694\u58C1\u8981\u65E9\u7761\uFF0C\u591C\u8BFB\u7684\u4EBA\u5374\u53EA\u6709\u4E0B\u73ED\u540E\u624D\u6709\u7A7A\u3002\u65E7\u4E66\u5C4B\u6700\u540E\u8FD9\u4EFD\u79DF\u7EA6\uFF0C\u600E\u4E48\u7EED\uFF1F",["\u5408\u5F00\u65E9\u8BFB\u684C","\u79FB\u5230\u5DF7\u53E3\u81EA\u53D6"],["\u65E9\u4E0A\u516D\u65F6\u6211\u6765\u5F00\u95E8\u3002\u4E66\u684C\u591A\u4E86\u4E00\u5F20\uFF0C\u591C\u91CC\u5012\u80FD\u65E9\u70B9\u628A\u706F\u5173\u4E86\u3002","\u81EA\u53D6\u7BEE\u9489\u597D\u4E86\u3002\u98CE\u5927\u7684\u591C\u91CC\uFF0C\u9EBB\u70E6\u6700\u540E\u4E00\u4E2A\u8BFB\u8005\u76D6\u597D\u76D6\u5B50\u3002"],"\u6728\u523B\u4E66\u7B7E"],["\u65E7\u8F68\u6700\u540E\u4E00\u73ED",0,"\u5E08\u5085\u7684\u7EC7\u673A\u4E0D\u518D\u63A5\u5355\u4E86\uFF0C\u5F92\u5F1F\u60F3\u628A\u58F0\u97F3\u7559\u4E0B\u6765\u3002\u6709\u4EBA\u8BF4\uFF0C\u8FD8\u4E0D\u5982\u628A\u4F4D\u7F6E\u8BA9\u7ED9\u5B69\u5B50\u3002",["\u4FDD\u7559\u4E00\u67B6\u7EC7\u673A","\u529E\u4E00\u56DE\u5C0F\u753B\u5C55"],["\u5E08\u5085\u628A\u65E7\u98DE\u8F6E\u64E6\u4EAE\u4E86\uFF0C\u661F\u671F\u65E5\u4F1A\u7ED9\u5B69\u5B50\u4EEC\u6F14\u793A\u3002","\u6211\u4EEC\u628A\u7A7A\u753B\u5939\u6302\u4E0A\u4E86\uFF0C\u7B2C\u4E00\u5F20\u662F\u5C0F\u5B69\u753B\u7684\u5317\u5761\u3002"],"\u65E7\u7EB1\u952D"],["\u6A90\u4E0B\u90A3\u6EF4\u96E8",8,"\u8865\u4F1E\u53F0\u7684\u7BF7\u5E03\u6F0F\u4E86\u3002\u4FEE\u597D\u80FD\u7559\u7ED9\u9001\u8D27\u7684\u4EBA\u7B49\u96E8\uFF0C\u4E5F\u53EF\u4EE5\u66FF\u5171\u7528\u82B1\u5E8A\u5B58\u6C34\u3002\u5730\u65B9\u53EA\u591F\u4E00\u79CD\u3002",["\u642D\u4E00\u628A\u516C\u7528\u4F1E","\u63A5\u96E8\u6C34\u7ED9\u82B1\u5E8A"],["\u6211\u56DE\u6765\u518D\u665A\u4E5F\u6709\u4E2A\u5730\u65B9\u5750\u7740\u628A\u978B\u64E6\u5E72\u4E86\u3002","\u63A5\u6C34\u6876\u5DF2\u7ECF\u6EE1\u4E86\u3002\u65E9\u4E0A\u6211\u4F1A\u987A\u624B\u6D47\u82B1\uFF0C\u4E0D\u7528\u7279\u610F\u8D77\u65E9\u5566\u3002"],"\u84DD\u5E03\u5FBD\u7AE0"]];function y1(i){let[e,t,n,s,r,o]=cu[i],a=p.plots4[i];if(!a)return Nt(e,Un(t)+" \xB7 "+n,s.map((c,l)=>[c,()=>{p.plots4[i]={k:l,day:p.day,by:p.id},p.memories[t].proposal=c,me("\u660E\u65E5\u6765\u770B \xB7 "+c)}]));if(!a.reply)return Nt(e,"\u5DF2\u7ECF\u7EA6\u597D\u300C"+s[a.k]+"\u300D\u3002\u7B49\u5929\u4EAE\u518D\u6765\u5427\u3002");if(!a.thanks)return Nt(e,Un(t)+" \u7559\u7684\u5B57\u6761 \xB7 "+r[a.k],[["\u628A\u8FD9\u5929\u8BB0\u4E0B\u6765",()=>{mn(o),a.thanks=!0,p.memories[t].visits++,me("\u6536\u5230 "+o)}]]);Nt(e,r[a.k]+"<p>\u7B2C "+a.day+" \u5929\uFF0C\u548C"+Un(a.by)+"\u4E00\u8D77\u51B3\u5B9A\u3002</p>")}function TM(){cu.forEach(([i,e,t,n,s],r)=>{let o=p.plots4[r];o&&o.day<p.day&&!o.reply&&(o.reply=s[o.k],p.memories[e].proposal=o.reply,r===2&&o.k===1&&(p.watered=1))}),p.plots4[2]?.reply&&p.plots4[2].k===1&&(p.watered=1)}var v1=[];function AM(){for(let[i,e]of[40,37,16].entries())for(let t of[0,1]){let n=Zs.find(a=>a.num===e),[s,r]=i===2?[-147,-50]:[n.dx+(i===0?4:6),n.dz+.41],o=O(ot,s,En(s,r),r);if(i===0)if(t)bi(o,0,.04,0,re,1),bi(o,1.16,.04,0,$e,1);else{R(o,fe,0,.76,0,2.16,.17,.96);for(let a of[-1,1])W(o,De,a*.79,.39,0,.17,.8);bi(o,0,.88,0,Z,1)}else if(i===1)if(t)for(let a=-1;a<=1;a++)W(o,De,a*1.19,.71,0,.14,1.44),D(o,Z,a*1.19,1.46,0,1.11,1.27,.1),z(o,[be,re,at][a+1],a*1.19,1.46,.084,.83,.83,.08);else{Kt(o,re,0,1.01,0,.95,.111);for(let a=0;a<8;a++)je(o,fe,[0,1,0],[.95*G(a*.79),1+.95*ke(a*.79),0],.09);R(o,fe,0,.18,0,2.31,.34,.83)}else t?(W(o,rn,0,.57,0,.86,1.17),W(o,xt,0,1.17,0,.8,.09,1,"water")):(W(o,fe,0,1.23,0,.11,2.54),W(o,$e,0,2.44,0,3.2,.66,.08,"felt",10));cn(o),o.visible=!1,v1.push({a:o,i,k:t})}}function EM(){for(let{a:i,i:e,k:t}of v1){let n=p.plots4[e];i.visible=!!n?.reply&&n.k===t}}var RM=[[12,-117,-124,"work"],[18,-117,-124,"talk"],[18,134,-40,"shop"],[13,143,35,"idle"],[12,-118,-124,"talk"],[16,-43,-110,"wave"],[10,35,-114,"talk"],[18,133,-40,"talk"],[16,-42,-110,"talk"],[10,36,-114,"idle"]];function CM(i,e){let[t,n,s,r]=RM[i];return e<t||e>t+.62?null:{x:n,y:-s+(p.rain?1.44:0),custom:r}}function IM(i,e,t,n,s,r){let o=O(i,0,0,-n+.54),a=e.id;function c(u,f,d,g){for(let _=0;_<4;_++)R(u,[tn,Z,at,tt][_],f,d+.034*_,g,.59,.029,.48,.012).rotation.y=_*.083}function l(u,f,d,g){W(u,Z,f,d+.13,g,.2,.23),Kt(u,fe,f+.108,d+.14,g,.067,.019),W(u,De,f,d+.249,g,.158,.01)}function h(u,f,d=.51){W(i,fe,u,d/2,f,.36,d,.69),W(i,s,u,d,f,.76,.16,1,"felt"),r(u,f,.68,.68)}if(["court","commons","SG","CN","US","villa","studio"].includes(a)){let u=.08,f=-n+1;R(i,Ce,u,.75,f,1.88,.13,.94,.08,"wood");for(let d of[-1,1])D(i,fe,u+d*.71,.41,f,.13,.74,.68);if(r(u,f,1.86,.94),h(u-.22,f+.93),a==="SG"||a==="CN")Mn(i,u+.47,.84,f,.54),l(i,u-.4,.84,f);else if(a==="US"||a==="villa"){R(i,de,.16,1.29,f,1.18,.78,.15,.075),D(i,xt,.16,1.29,f+.09,1.05,.62,.035,"glass"),l(i,-.63,.84,f);for(let d=-1;d<2;d++)R(i,[at,tt,Z][d+1],-t+1.08,.99,-n+1.94+d*.71,.76,.21,.59,.098,"felt")}else c(i,u-.29,.84,f),l(i,u+.56,.84,f);for(let d=-1;d<=1;d++)D(i,[Z,xt,at][d+1],t-.79,1.07+.06*d,.04+.28*d,.42,.58,.061)}if(e.bunk){for(let u=0;u<4;u++)D(i,fe,-t+1.64,.43+.34*u,-n+2.67,.083,.074,.73);for(let u=0;u<3;u++)R(i,[xt,$e,Z][u],-t+.26,1.57,.64+u*.39,.149,.64,.33,.064,"felt");R(i,Ce,-t+.22,2.17,1,.26,.14,1.33)}if(a==="JP"){for(let u=0;u<4;u++)D(i,15322763,-.86+u*.57,.088,1,.54,.059,2.32,"felt");for(let u of[-1,1])R(i,re,u*.54,.19,1.51,.76,.16,.61,.075,"felt")}if(a==="strand"&&(h(t-1.97,.24),Mn(o,-.13,.079,.28,.83),c(i,t-.75,.85,.64)),["library","shop","supper","cafe"].includes(a)){let u=t-1.12,f=1.34;if(a==="library"){c(i,u,.99,f);for(let d of[-1,1])ld(i,-t+.44,d*1.29,r)}else l(i,u,.99,f),z(i,Ce,u+.34,1.11,f,.33,.22,.28);if(h(u-.91,f+.51),a==="shop"&&ld(i,-t+.39,1.32,r),a==="supper")for(let d of[-1,1])W(i,re,d*1.82,1.57,-1.03,.69,.54,1.12),W(i,fe,d*1.82,1.88,-1.03,.82,.11)}if(a==="print"){R(i,fe,-t+1.43,.62,1,2,1.08,1.52,.092,"wood"),r(-t+1.43,1,2,1.52);for(let u of[-1,1])W(i,de,-t+1.43,1.51,1+u*.32,.39,1.74).rotation.z=ye/2;Kt(i,re,-t+1.42,1.54,1.89,.67,.075),c(i,-t+1.38,1.21,1.22)}if(a==="clinic")for(let u of[-1,1]){let f=u*3.63;W(i,xt,f,1.14,1.91,.085,2.21),R(i,St,f,2.14,1.91,.33,.48,.19),D(i,$e,f,2.12,2.02,.23,.13,.019)}if(a==="office"){for(let u=0;u<3;u++)h(-2+u*2,.18);Mn(i,3.62,.08,1.33,1.45)}if(a==="cargo")for(let u=0;u<4;u++)D(i,be,-3.54,.089,-1+u*1.14,.15,.016,.76)}function ld(i,e,t,n){R(i,De,e,1.12,t,.71,2.12,1.82,.061,"wood"),n(e,t,.76,1.82);for(let s=0;s<4;s++)for(let r=0;r<6;r++)D(i,[re,at,tt,$e,tn][(r+s)%5],e+.22,.33+s*.47,t-.69+r*.27,.49,.38,.21)}var Ml=[["\u665A\u5E02\u6536\u644A\u4EE5\u540E",125,-31,2,"\u5B69\u5B50\u7A97\u4E0B\u53EA\u5269\u6536\u644A\u58F0\uFF0C\u6C64\u9762\u644A\u5374\u9760\u591C\u73ED\u5BA2\u7EF4\u6301\u751F\u610F\u3002","\u6536\u6389\u4E24\u5F20\u5916\u684C","\u4FDD\u7559\u591C\u5BB5\uFF0C\u6DFB\u9694\u5C4F","\u7559\u4E86\u4E00\u6761\u5B89\u9759\u7684\u56DE\u5BB6\u8DEF\uFF0C\u9646\u5C9A\u5C11\u5356\u4E86\u51E0\u7897\u9762\u3002","\u6DFB\u4E86\u6728\u9694\u5C4F\uFF0C\u591C\u73ED\u4EBA\u8FD8\u6709\u5730\u65B9\u5403\u996D\u3002",-8,6],["\u6CB3\u8FB9\u7684\u94A5\u5319",5,108,3,"\u5824\u5CB8\u4E1A\u4E3B\u5728\u8BA8\u8BBA\u95E8\u524D\u7684\u7A7A\u5730\u3002\u9662\u91CC\u60F3\u6E05\u9759\uFF0C\u6563\u6B65\u7684\u4EBA\u60F3\u770B\u6C34\u3002","\u5171\u7528\u4F11\u61A9\u89D2","\u7559\u4E0B\u79C1\u5BB6\u5EAD\u9662","\u5468\u5C91\u5206\u62C5\u4E86\u9760\u6905\u548C\u517B\u62A4\u8D39\u7528\u3002","\u5EAD\u9662\u591A\u4E86\u4E00\u6392\u76C6\u683D\uFF0C\u5CB8\u8FB9\u4ECD\u6CA1\u6709\u4F11\u606F\u7684\u5730\u65B9\u3002",-16,0],["\u65E7\u5382\u7684\u661F\u671F\u5929",-117,-125,1,"\u7248\u753B\u5E08\u60F3\u5408\u79DF\u4E00\u4E2A\u644A\u4F4D\uFF0C\u5382\u91CC\u6253\u7B97\u6309\u6574\u5929\u6536\u8D39\u3002","\u5408\u6446\u5370\u5237\u684C","\u7ED9\u65E7\u673A\u5668\u8BA9\u8DEF","\u591A\u4E86\u5370\u5237\u684C\uFF0C\u8BB8\u6E14\u6536\u5230\u7B2C\u4E00\u7B14\u644A\u4F4D\u5206\u6210\u3002","\u7559\u51FA\u68C0\u4FEE\u9053\uFF0C\u82B1\u4E86\u70B9\u94B1\u6362\u96F6\u4EF6\u3002",12,-5]];function PM(i){let[e,t,n,s,r,o,a,c,l]=Ml[i],h=p.forum[i];Nt(e,h?h.settled?(h.choice?l:c)+"\u3000"+Un(s)+" \u7684\u968F\u8EAB\u94B1\u53D8\u5316 "+h.amount+" C":"\u660E\u65E9\u518D\u6765\uFF0C\u5927\u5BB6\u8FD8\u5728\u5546\u91CF\u3002":r,h?[["\u8BFB\u4E00\u904D\u65E7\u8BAE\u9898",()=>me(r,6)]]:[o,a,"\u7559\u7ED9\u90BB\u5C45\u51B3\u5B9A"].map((u,f)=>[u,()=>{p.forum[i]={choice:f,day:p.day,by:p.id},me("\u7B49\u660E\u5929\u8857\u574A\u56DE\u8BDD\u3002")}]))}function LM(){Ml.forEach(([i,e,t,n,s,r,o,a,c,l,h],u)=>{let f=p.forum[u];if(!f&&p.day>=u+3&&(f=p.forum[u]={choice:2,day:p.day-1,by:-1}),!f||f.settled||f.day>=p.day)return;f.choice===2&&(f.delegated=!0,f.choice=+(Oi(n,p.day)>.46));let d=f.choice?h:l;f.amount=Lt(d,-p.wallet[n]),p.wallet[n]+=f.amount,f.settled=p.day,p.memories[n].news=f.choice?c:a})}function NM(){for(let[i,[,e,t]]of Ml.entries())for(let n=0;n<2;n++)Ao(e+2.66,t-1.56,()=>{let s=p.forum[i];return s?.settled&&s.choice===n},s=>{if(i===0&&n)for(let r=-2;r<=2;r++)D(s,r%2?re:tn,r*.42,.87,0,.4,1.73,.14,"wood");else if(i===1&&n||i===0&&!n)for(let r=-1;r<=1;r++)Mn(s,r,.03,0,.74);else if(i===2&&n)Kt(s,de,0,.62,0,.56,.12),Dr(s,1,0,0,0);else{D(s,fe,0,.46,0,2.31,.19,.67,"wood");for(let r of[-1,1])D(s,re,r*.81,.2,0,.17,.47,.57);i===2&&Dr(s,0,.56,0,0)}})}var DM=[8,6,5,4,7,2,1,4,0,6],cd=[0,2,6,7,12,3,4,8,1,20];function UM(){let i=p.time,e=p.day*96+Math.floor(i*4),t=p.weather;if(e===p.thoughtAt&&t===p.lastSky)return;p.lastSky=t;let n=e!==p.thoughtAt;p.thoughtAt=e;for(let s=0;s<10;s++){let r=p.hearts[s],o=window.diary.days[s],a=o[0]<o[1]?i*60>=o[0]&&i*60<o[1]:i*60>=o[0]||i*60<o[1];n&&(r.food=bt(1,r.food+.071),r.company=bt(1,r.company+.048),r.rest=bt(1,r.rest+(a?.066:.032)));let c=Oi(s,2),l=p.wallet[s]>12,h=DM[s],u=[["\u5403\u996D",r.food+(l?.08:-.27)],["\u6B47\u811A",r.rest+(t===1?.17:0)],["\u627E"+Un(h),r.company+c*.15],["\u901B\u8857",.35+Oi(e,s)*.24]];u.sort((d,g)=>g[1]-d[1]);let f=a?"\u5F53\u73ED":i<5.5||i>22.5?"\u7761\u89C9":t===1&&c<.54?"\u907F\u96E8":u[0][0];r.mood=r.rest>.84?"\u56F0\u5026":f==="\u907F\u96E8"?"\u60E6\u8BB0\u5929\u6C14":r.company>.78?"\u60F3\u89C1\u670B\u53CB":"\u81EA\u5728",r.what=f,r.place=cd[s],f.startsWith("\u627E")&&(r.place=cd[h]),n&&(f==="\u5403\u996D"&&(r.food=.08),(f==="\u6B47\u811A"||f==="\u7761\u89C9")&&(r.rest=.11),f.startsWith("\u627E")&&(r.company=.09,r.met=p.day,r.bond++,r.last="\u7B2C"+p.day+"\u5929\u60F3\u53BB\u627E"+Un(h)),r.recent.push([e,f]),r.recent.length>12&&r.recent.shift())}}function FM(i,e){let t=p.hearts[i];if(!t||["\u5F53\u73ED","\u7761\u89C9"].includes(t.what)||e%1>.34)return;let[n,s]=$i[t.place];return{x:n+(i%2?.95:-.92),y:-s-(t.what==="\u907F\u96E8"?.24:1.19),custom:t.what==="\u5403\u996D"?"sip":t.what==="\u6B47\u811A"?"read":t.what==="\u901B\u8857"?"shop":"talk"}}function OM(){let[i,e]=p.inRoom?Vt[p.roomId].slice(1):[p.x,p.z],t=[];for(let[s,[r,o,a]]of Ml.entries()){let c=gt(o-i,a-e),l=p.forum[s];t.push([r+" \xB7 "+(l?.settled?"\u5DF2\u56DE\u4FE1":l?"\u5546\u8BAE\u4E2D":Math.round(c)+" m"),()=>{l||c<6?PM(s):p.inRoom||p.layer||Je?me("\u5148\u56DE\u8857\u4E0A\uFF0C\u518D\u8DDF\u8D70\u5230\u73B0\u573A\u3002"):Fr(r,o,a,!0)}])}let n=p.hearts.map((s,r)=>Un(r)+"\u3000"+s.what+" \xB7 "+s.mood+(p.memories[r].news?"\u3000"+p.memories[r].news:"")).join("<br>");Nt("\u706F\u4E0B\u8BAE\u4E8B\u7C3F","\u5230\u73B0\u573A\u516D\u7C73\u5185\u518D\u51B3\u5B9A\u3002\u4E0D\u53C2\u52A0\u7684\u8BAE\u9898\u4ECE\u7B2C\u4E09\u5929\u5F00\u59CB\u9010\u4E2A\u4EA4\u7ED9\u90BB\u5C45\u3002<p>"+n+"</p>",t)}X3();y3();q3();P3();MM();Z3();J3();AM();NM();Q3();var hl="Cozy.World.5",hu=new Set,pr=mt("stage"),hd=mt("hud"),Kn=mt("paper"),M1=()=>({...iM(),forum:{},flat5:{},hearts:Jn.map((i,e)=>({what:"\u51FA\u95E8",mood:"\u81EA\u5728",place:cd[e],company:Oi(e),food:Oi(9,e),rest:.27,bond:0,recent:[]})),id:1,time:9.35,layer:0,mask:0,seen:[],goal:null,x:-145,z:-20.99,yaw:-.32,tilt:.55,zoom:10,mode:0,camLock:!1,camOutdoor:null,camIndoor:null,miniMap:!matchMedia("(pointer:coarse)").matches&&!navigator.maxTouchPoints,miniZoom:!0,fauna:{},rain:!1,item:{},wallet:Jn.map(i=>i.versions[0].balance),quality:1,eco:!0,bike:null,facing:2.68,inRoom:!1}),p=M1(),Dn=!1,ul=[],os=i=>!!i&&typeof i=="object"&&!Array.isArray(i),nl=i=>os(i)&&Number.isFinite(i.x)&&Number.isFinite(i.z),ss=(i,e)=>Number.isInteger(e)&&e>=0&&e<i.length;function ud(i,e){return{mode:[0,1,2,3].includes(i?.mode)?i.mode:e.mode,yaw:Number.isFinite(i?.yaw)?i.yaw:e.yaw,tilt:Number.isFinite(i?.tilt)&&i.tilt>=-.82&&i.tilt<=1.28?i.tilt:e.tilt,zoom:Number.isFinite(i?.zoom)&&i.zoom>=7.4&&i.zoom<=23.8?i.zoom:e.zoom}}function Hh(i){let e=JSON.parse(i),t=M1(),n=(r,o)=>Array.isArray(r)&&r.length===Jn.length&&r.every(o);if(!os(e)||!ss(Jn,e.id)||!ss(Vt,e.roomId)||!ss(ws,e.layer)||typeof e.inRoom!="boolean"||e.inRoom&&e.layer||!Number.isInteger(e.mask)||e.mask<0||e.mask>7||!Number.isSafeInteger(e.day)||e.day<1||!Number.isFinite(e.time)||e.time<0||e.time>=24||!nl(e)||ae(e.x)>=(e.layer===2?257:194)||ae(e.z)>=194||![0,1,2].includes(e.quality)||!n(e.wallet,Number.isFinite)||!n(e.memories,r=>os(r)&&[r.days,r.sent,r.gifts].every(Array.isArray))||!Array.isArray(e.visits))throw Error("\u65E0\u6548\u7684\u5C45\u6C11\u6216\u573A\u666F\u8BB0\u5F55");let s={...t,...e,...ud(e,t)};for(let r of["vehicleCamera","rideYaw","joy","aboard","onboard"])delete s[r];if(![s.item,s.forum,s.plots4,s.flat5,s.visitedStalls].every(os)||![s.seen,s.mail,s.photos,s.plots,s.volume].every(Array.isArray)||s.volume.length!==3||!s.volume.every(Number.isFinite)||s.plots.length!==3||!s.plots.every(Number.isFinite)||!Object.values(s.item).every(Number.isFinite)||!Object.entries(s.plots4).every(([r,o])=>ss(cu,+r)&&os(o)&&ss(Jn,o.by)&&[0,1].includes(o.k))||!Object.entries(s.forum).every(([r,o])=>ss(Ml,+r)&&os(o)&&(o.by===-1||ss(Jn,o.by))&&[0,1,2].includes(o.choice))||!s.mail.every(r=>os(r)&&ss(Jn,r.i))||!n(s.hearts,r=>os(r)&&Array.isArray(r.recent)&&ss($i,r.place)&&[r.food,r.company,r.rest,r.bond].every(Number.isFinite))||!Object.entries(s.flat5).every(([r,o])=>ss(Vt,+r)&&os(o)&&Array.isArray(o.stuff)&&o.stuff.length===4&&o.stuff.every(a=>a===null||nl(a)&&Number.isInteger(a.r))&&(!o.guest||nl(o.guest)&&ss(Jn,o.guest.id))))throw Error("\u65E0\u6548\u7684\u751F\u6D3B\u8BB0\u5F55");for(let r of["camLock","miniMap","miniZoom"])typeof s[r]!="boolean"&&(s[r]=t[r]);s.fauna=os(e.fauna)?Object.fromEntries(Object.entries(e.fauna).filter(([r,o])=>typeof r=="string"&&Number.isSafeInteger(o)&&o>=0)):{};for(let r of["camOutdoor","camIndoor"])s[r]=os(e[r])?ud(e[r],s):null;return Number.isFinite(s.facing)||(s.facing=t.facing),Number.isFinite(s.orbit)||delete s.orbit,nl(s.bike)||(s.bike=null),(!nl(s.goal)||typeof s.goal.name!="string"||/[<>]/.test(s.goal.name))&&(s.goal=null),s}try{let i=localStorage.getItem(hl);i!==null&&(p=Hh(i))}catch{}var ur={x:0,y:0,run:!1,active:!1},BM,zM,Bo=null,Lo=0,Wh=null,Sl=()=>Bo||p;function S1(){!p.camLock&&!Bo&&(p[p.inRoom?"camIndoor":"camOutdoor"]=ud(p,p))}function b1(i){let e=i?p.camIndoor:p.camOutdoor;!p.camLock&&e&&Object.assign(p,e),Ui()}function Ui(){Wh=null,qo()}function kM(){ur.x=ur.y=0,ur.active=ur.run=!1}function qo(){hu.clear(),kM(),BM?.()}function w1(){Je=Bo=null,Xs=!1,Ui()}var yi,Ot=!1,vi=!1,cr=0;var T1="",zo=0,A1=0,Ve=0,fd=!1,ui=!0,Tt=!1,dd=1;var Xh=0,Nr=0,ym=0,ni=null,pd=0,ls=[],GM={x:-143,z:-20.04},Yf=Br(ot),qs=Gm(ot),md=Gm(ot),E1=!1;function Sn(){if(!E1)try{return localStorage.setItem(hl,JSON.stringify({...p,bike:Ot?{x:p.x,z:p.z}:p.bike})),!0}catch{return me("\u65E0\u6CD5\u5199\u5165\u5B58\u6863\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u672C\u5730\u5B58\u50A8\u3002"),!1}}function me(i,e=3.3){mt("toast").textContent=i,mt("toast").hidden=!1,A1=Ve+e}function Pt(i,e=1.71){T1=i,zo=Ve+e}function Bd(i){Ui(),yi&&yi.removeFromParent(),p.id=i,yi=Or(wn,i,!0),yi.traverse(e=>e.castShadow=!1),ou(yi)}function mr(){Uo.forEach((i,e)=>i.visible=!p.inRoom&&(vn||p.layer===e)),Bh.visible=vn,hi.clippingPlanes=vn?[new Ci(new bs(0,0,-1),48)]:[],Xi.visible=p.inRoom,pM(),ui=!0}function VM(i,e,t,n,s="idle",r=0){let o=Or(Nm,i);o.rotation.y=n,ut(o,e,.079,t),o.traverse(c=>c.castShadow=!1),ou(o);let a={id:i,o,x:e,z:t,mode:s,route:r,until:-1};ls.push(a)}for(let i=0;i<10;i++)VM(i,0,0,0);Bd(p.id);mr();function Fi(i,e,t=.277,n=!1){if(!n&&qm(i,e,t))return!0;if(!n&&p.upper&&ae(p.x)<12)return!1;if(!n&&!p.inRoom&&p.layer)return $3(i,e,t);if(p.inRoom&&!n){if(p1(p.roomId,i,e,t)||ae(i)>Vt[p.roomId][3]-t||ae(e)>Vt[p.roomId][4]-t)return!1}else if(ae(i)>191.8-t||e<-191.8+t||e>167.8-t||e>67.96-t&&e<98.04+t&&ae(ae(i)-82)>5.69-t&&(!(p.mask&2)||ae(i+10)>1.85-t)||!(p.mask&1)&&ae(i+139)<2.5+t&&ae(e+39)<.21+t||ae(i-164)<17+t&&ae(e+58)<11.5+t||Wo.some(s=>!s.i&&ae(i-s.x)<1.4+t&&ae(e-s.z+1)<.69+t))return!1;for(let[s,r,o,a]of p.inRoom&&!n?Ti[p.roomId].blocks:Sd)if(i>s-t&&i<o+t&&e>r-t&&e<a+t)return!1;return!0}function as(i,e){if(Fi(i,e)){p.x=i,p.z=e;return}for(let t=.21;t<6;t+=.174)for(let n=0;n<No;n+=.33)if(Fi(i+t*ke(n),e+t*G(n)))return as(i+t*ke(n),e+t*G(n));p.x=0,p.z=0}as(p.x,p.z);var An=(i,e=p)=>gt(i.x-e.x,i.z-e.z);function ko(i,e=0){Dn=!1,vi=!1,p.upper=!1,zo=0,Jt("door");let t=Vt[i?e:p.roomId];p.roomId=e,i&&!p.visits.includes(e)&&p.visits.push(e),S1(),p.inRoom=i,b1(i),mr(),p.facing=i?ye:0,as(i?0:t[1],i?t[4]-.69:t[2]),me(i?t[0]+" \xB7 R \u770B\u770B\u5C4B\u91CC":"\u56DE\u5230"+Xo[Ai()]),Sn()}function mn(i,e=1){p.item[i]=(p.item[i]||0)+e}function zd(i,e,t,n){if(p.time<t||p.time>=n)return me("\u5E97\u4F11 \xB7 "+t+" \u70B9\u81F3 "+n+" \u70B9\u8425\u4E1A\uFF0C\u6309 T \u8C03\u6574\u65F6\u95F4");if(p.wallet[p.id]<e)return me("\u968F\u8EAB\u7684\u94B1\u4E0D\u591F\u4E86");p.wallet[p.id]-=e,Jt("shop"),mn(i),i==="\u5357\u98CE\u5496\u5561"&&p.memories[4].visits++,Pt("shop"),me(i+" \xD7 "+p.item[i]+"\u3000\u2212"+e+" C"),Sn()}Zt(0,2.21,"\u56DE\u5230\u8857\u4E0A",()=>ko(!1),1.287,!0);Zt(-1.32,-.79,"\u5370\u660E\u4FE1\u7247",o1,1.51,!0);Zt(1.28,-1.15,"\u4F11\u606F",()=>Nt("\u4F11\u606F","\u660E\u65E9\u4F1A\u6536\u5230\u6765\u4FE1\u3002",[["\u7761\u5230\u660E\u65E9",u1],["\u5348\u7761\u4E00\u5C0F\u65F6",()=>Zi(1)]]),1.32,!0);Zt(-147,-19.89,"\u6478\u6478\u67DA\u76AE",()=>{Pt("wave"),qs.happy=Ve+3,mn("\u6478\u732B"),zn("youpi"),Jt("cat"),me("\u67DA\u76AE\u772F\u8D77\u773C\uFF0C\u5495\u565C\u5495\u565C\u3002")});Do(Ze(58.5,35.8),58.5,35.8);Zt(58.5,35.8,"\u5750\u5728\u6811\u4E0B",()=>{vi=!0,p.x=58.5,p.z=35.75,p.facing=0,Pt("sit",1e4)});function R1(){return[...i1.map(([e,t])=>({x:e,z:t})),...p.bike?[p.bike]:[]].sort((e,t)=>An(e)-An(t))[0]}function C1(){return!p.inRoom&&p.layer===0&&!p.upper&&!Je&&!Ot&&!vi&&An(R1())<2.322}function I1(){if(p.upper)return[{k:"E",name:"\u5347\u964D\u68AF\u4E0B\u8857",fn:()=>Id(!1,Math.sign(p.x)||1)}];if(Ot)return[{k:"F",name:"\u505C\u8F66",fn:vm}];if(vi)return[{k:"E",name:"\u8D77\u8EAB",fn:kd}];if(p.inRoom&&p.roomId)return[{k:"E",name:p.z>Vt[p.roomId][4]-1.32?"\u56DE\u5230\u8857\u4E0A":"\u770B\u770B\u5C4B\u91CC",fn:p.z>Vt[p.roomId][4]-1.32?()=>ko(!1):h1}];let i=j3();if(Je||p.layer!==0)return i?[{...i,k:"E"}]:[];let e=i||[...bd.filter(n=>(p.mask&4||!n.name.includes("\u66F4\u65B0\u4F4F\u5B85"))&&n.room===p.inRoom&&An(n)<=n.reach),...O3()].sort((n,s)=>An(n)-An(s))[0],t=e?[{...e,k:"E"}]:[];if(!p.inRoom){let n=ls.filter(s=>s.o.visible&&An(s.o.position)<1.86).sort((s,r)=>An(s.o.position)-An(r.o.position))[0];n&&t.push({k:e?"Q":"E",name:"\u8DDF"+Un(n.id)+"\u6253\u62DB\u547C",fn:()=>rM(n)})}return C1()&&t.push({k:"F",name:"\u9A91\u4E0A\u5355\u8F66",fn:vm}),t}var Ws;function HM(i){Ws={x:p.x,z:p.z};let[e,t]={24:[1.82,1.66],26:[-1.06,.33],28:[1.02,1.86]}[i]||[p.x,p.z];vi=!0,p.x=e,p.z=t,p.facing=i===24?0:i===28?ye/2:-ye/2,Pt("sit",1e4),Zi(.25),me("\u6B47\u4E86\u5341\u4E94\u5206\u949F \xB7 E \u8D77\u8EAB")}function kd(){vi=!1,zo=0,p.inRoom&&Ws?as(Ws.x,Ws.z):Ws?.outdoor?(as(Ws.x,Ws.z),Ws=null):as(49,26.87)}function vm(){if(!Ot){if(!C1())return;let i=R1(),e=!1;for(let t of[.72,.48,.93,1.1,1.29,1.55,.25,0]){let n=i.x,s=i.z-t;if(Fi(n,s,.435)&&An({x:n,z:s})<2.58){p.x=n,p.z=s,e=!0;break}}if(!e)for(let t=0;t<12;t++){let n=t*ye/6,s=p.x+.57*ke(n),r=p.z+.57*G(n);if(Fi(s,r,.44)){p.x=s,p.z=r,e=!0;break}}if(!e)return me("\u9760\u8FD1\u8F66\u9053\u4E00\u4FA7\u518D\u8BD5")}if(Dn=!1,Ot=!Ot,cr=0,p.bike={x:p.x,z:p.z},Ot&&(Lo=p.yaw),p.facing=ye+Lo,Ui(),Ot)me("W \u52A0\u901F\u3000S \u5239\u8F66\u6216\u5012\u8F66\u3000A / D \u8F6C\u5411\u3000F \u505C\u8F66");else{let i=p.x,e=p.z;for(let t=0;t<10;t++){let n=p.facing+ye/2+(t%2?-1:1)*Math.floor(t/2)*.72;if(Fi(i+G(n)*.78,e+ke(n)*.78)){as(i+G(n)*.78,e+ke(n)*.78);break}}}Sn()}function WM(i){let e=M=>Number(hu.has(M)),t=e("KeyD")||e("KeyA")||e("KeyW")||e("KeyS"),n=t?e("KeyD")-e("KeyA"):ur.x,s=t?e("KeyW")-e("KeyS"):Ot&&ae(ur.y)<.14?0:ur.y,r=Sl();if(r.yaw+=i*1.76*(e("ArrowLeft")-e("ArrowRight")),r.tilt=Pn(r.tilt+i*(e("ArrowDown")-e("ArrowUp")),-.82,1.28),Je)return;let o=t?e("ShiftLeft")||e("ShiftRight"):ur.run,a=i*(o?4.64:2.25)/(t?Lt(gt(n,s),1):1);if(Ot){let M=n*i*(1.74-.082*ae(cr));Lo-=M,p.camLock||(p.yaw-=M),cr=Pn(cr+i*(4.43*s-(s?0:Math.sign(cr)*bt(3.41,ae(cr)/i))),-2.4,7.76)}let c=Ot?i*cr:s*a,l=Ot?0:n*a,h=Ot?Lo:p.yaw,u=l*ke(h)-c*G(h),f=-l*G(h)-c*ke(h);if(vi&&(u=f=0),Dn)if(n||s||Ot||vi||p.layer||p.inRoom)Dn=!1;else if(ul.length){let[M,A]=ul[0],E=gt(M-p.x,A-p.z),v=bt(1,i*4.3/Lt(E,.01));u=(M-p.x)*v,f=(A-p.z)*v,v===1&&ul.shift()}else Dn=!1;if(!p.inRoom&&!p.layer&&gt(u,f)>.001){let M=(ol(p.x+u,p.z+f)-ol(p.x,p.z))/gt(u,f),A=1/(1+Lt(0,M)*(Ot?2.5:1.32));Dn||(u*=A,f*=A)}let d=Lt(1,Math.ceil(gt(u,f)/.071)),g=p.x,_=p.z,m=Ot?.371:.272;for(let M=0;M<d;M++){let A=p.x+u/d;Fi(A,p.z,m)&&(!p.inRoom&&!p.layer&&!Ot&&!Dn&&(qm(A,p.z,m)&&ae(A)<12&&(p.upper=!0),ae(A)>=12&&(p.upper=!1)),p.x=A),Fi(p.x,p.z+f/d,m)&&(p.z+=f/d)}let x=gt(p.x-g,p.z-_);if(Dn&&x<.001&&gt(u,f)>.01&&(Dn=!1,me("\u8DEF\u8FB9\u6709\u969C\u788D\uFF0C\u8BD5\u8BD5\u7ED5\u4E00\u6B65\u3002")),$f+=x,$f>(Ot?1.1:.82)&&!Nr&&($f=0,In(Ot?82:p.inRoom||p.z>12.8?235:146,Ot?.13:.089,Ot?.09:.172,2,"triangle",0,55)),Ot)p.facing=Lo+ye,x===0&&(cr*=.65);else if(x>1e-4){let M=Tn(u,f)-p.facing;p.facing+=Tn(G(M),ke(M))*bt(1,i*16),zo=0}Nr=Lt(0,Nr+i*Xh),Xh=Nr?Xh-i*12:0;let y=Ot?"bike":vi?"sit":Nr?"jump":Ve<zo?T1:"idle",S=p.inRoom?.072:(p.layer?ws[p.layer]:ol(p.x,p.z))+.081+0;if(ut(yi,p.x,S+Nr,p.z),yi.rotation.y=p.facing,yi.act(Ve,x,i,y),!p.inRoom){let M=Ot?p:p.bike||GM;ut(Yf,M.x,Ot?S:.08+f3(M.x,M.z),M.z),Ot&&(Yf.rotation.y=p.facing,Yf.spin(x))}}function XM(i){K3(i),EM(),W3(),eM(),gM(),yM();let e=Ve;UM(),YM(i),tS(),$M(),jM(),(!p.item.\u6478\u732B||p.item.\u6478\u732B<2)&&ut(qs,-147,.08,-19.89),qs.tick(e*(qs.happy>e?3:1)),qs.rotation.y=2,ut(md,40+.8*G(e),.09,103),md.tick(e),B3(i),cl.visible=!(p.mask&1),Gh.visible=!cl.visible,kh.visible=!!(p.mask&2);let t=Fo.get("studio");if(t.empty.visible=!(p.mask&4),!p.inRoom&&!p.layer&&!Je&&!Tt){let n=Ai(),s=wi.places[n];!p.seen.includes(n)&&s.box.some(([r,o,a,c])=>r<=p.x&&a>=p.x&&o<=-p.z&&c>=-p.z)&&(p.seen.push(n),me("\u521D\u8BBF \xB7 "+s.name+"   "+p.seen.length+"/23")),p.goal&&An(p.goal)<2.48&&(me("\u62B5\u8FBE \xB7 "+p.goal.name),p.goal=null,Jt("card"))}for(let[n,s]of Td.entries())s.rotation.x=.074*G(e*1.77+n)}var gd=[];function qM(i){let e=O(Nm);W(e,De,.251,1.376,0,.033,1.33),W(e,[at,re,be][i%3],0,2.073,0,1.54,.34,.11,"felt",10);for(let t=0;t<10;t++)z(e,[at,re,be][i%3],.651*ke(t*No/10),1.91,.651*G(t*No/10),.48,.161,.476);return Zh(e),e}for(let i of ls)gd[i.id]=qM(i.id);var Gd=new ti,Hs=new Float32Array(760*6);Gd.setAttribute("position",new Ii(Hs,3));var jh=new Ma(Gd,new lo({color:14218239,transparent:!0,opacity:.48,depthWrite:!1}));jh.frustumCulled=!1;ot.add(jh);function YM(i){let e=Ve,t=p.time,n=p.weather===1;if(n&&(p.watered=1),jh.visible=n&&!Tt,jh.visible){for(let r=0;r<Hs.length;r+=6){let o=En(p.x,p.z)+13-(r*3.77+e*12)%13;Hs[r]=Hs[r+3]=(Je?Je.x:p.x)+G(r*31.223)*12,Hs[r+1]=o,Hs[r+4]=o+.36,Hs[r+2]=(Je?Je.z:p.z)+G(r*8.159)*12+.14*o,Hs[r+5]=Hs[r+2]+.062}Gd.attributes.position.needsUpdate=!0}for(let r of ls){let o=r.id,a=r.o;if(Ve>(r.refresh||0)&&r.until<Ve){let u=CM(o,t)||FM(o,t)||window.journey(o,p.mask,t*60);r.refresh=Ve+(An(a.position)<32?.17:1.2);let f=u.x,d=-u.y;if(!Fi(f,d,.16,!0)){e:for(let g=.4;g<12;g+=.46)for(let _=0;_<No;_+=.57)if(Fi(f+g*ke(_),d+g*G(_),.16,!0)){f+=g*ke(_),d+=g*G(_);break e}}r.x=f,r.z=d,r.mode=u.custom?u.custom:u.moving?"idle":u.service===0?"work":u.service===2?"shop":"idle"}let c=gt(a.position.x-r.x,a.position.z-r.z),l=bt(1,c>5?1:i*7);if(c>.04){let u=Tn(r.x-a.position.x,r.z-a.position.z)-a.rotation.y;a.rotation.y+=Tn(G(u),ke(u))*bt(1,i*9)}ut(a,kn(a.position.x,r.x,l),.081+Ho(kn(a.position.x,r.x,l),kn(a.position.z,r.z,l)),kn(a.position.z,r.z,l));let h=An(a.position,Je||p);h<2.1&&(a.rotation.y=Tn(p.x-a.position.x,p.z-a.position.z)),a.visible=!p.layer&&!p.inRoom&&!Tt&&o!==p.id&&h<43,a.visible&&a.act(e,c*l,i,r.until>e?"wave":r.mode),gd[o].visible=n&&a.visible,gd[o].position.copy(a.position)}KM(i);let s=qs.position;if(qs.position.y||ut(qs,-147,.08,-19.89),!p.inRoom&&p.item.\u6478\u732B>=2&&An(s)<4.6&&!Ot){let r=An(s),o=Tn(p.x-s.x,p.z-s.z),a=s.x+G(o)*i,c=s.z+ke(o)*i;r>1&&Fi(a,c,.14)&&(s.x=a,s.z=c),qs.rotation.y=o;let l=bd.find(h=>h.name==="\u6478\u6478\u67DA\u76AE");l.x=s.x,l.z=s.z}md.visible=t>6&&t<20&&!n}var _n,Qh=[],qh,Zf,Mm=0,Sm=0,bm=-1,$f=0,Jf=0;function ZM(){if(_n){_n.state==="suspended"&&_n.resume();return}_n=new AudioContext,qh=_n.createGain(),Zf=_n.createAnalyser(),qh.connect(Zf),Zf.connect(_n.destination),Qh=p.volume.map(()=>{let s=_n.createGain();return s.connect(qh),s});let i=_n.createBuffer(1,_n.sampleRate*3,_n.sampleRate),e=i.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;let t=_n.createBufferSource(),n=_n.createBiquadFilter();t.buffer=i,t.loop=!0,t.connect(n),n.connect(Qh[0]),t.start(),_n.wind=n,eu()}function eu(){_n&&(qh.gain.value=p.mute||document.hidden?0:.45,Qh.forEach((i,e)=>i.gain.value=p.volume[e]/100))}function In(i,e=.17,t=.18,n=2,s="sine",r=0,o=i){if(!_n||p.mute||!p.volume[n])return;let a=_n.createOscillator(),c=_n.createGain(),l=_n.currentTime+r;a.type=s,a.frequency.value=i,a.frequency.exponentialRampToValueAtTime(o,l+e),c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(t,l+.009),c.gain.exponentialRampToValueAtTime(1e-4,l+e),a.connect(c),c.connect(Qh[n]),a.start(l),a.stop(l+e+.02)}function Jt(i){if(i==="cat"){In(650,.33,.21,2,"triangle",0,411);return}let e={door:189,bell:1221,shop:784,chat:447,card:533}[i]||654;In(e,.192,.26,2,"triangle"),In(1.5*e,.32,.17,2,"sine",.09)}function $M(){if(!_n)return;let i=_n.currentTime,e=p.inRoom?99:gt(p.x-Pd.position.x,p.z),t=1/(1+e*.086);if(_n.wind.frequency.setTargetAtTime(p.inRoom?79:p.weather===1?2944:p.z>65&&p.z<102?978:Je?620:260+G(i)*54,i,.25),bm!==al&&(bm=al,al>=0&&e<29&&(In(885,.512,.52*t,0),In(660,.73,.4*t,0,"sine",.24))),i>Mm){if(Mm=i+1.82+Math.random()*2.7,Je||p.layer||[0,2,11].includes(Ai()))In(Je?.code==="M1"?49:85,.93,.11,0,"triangle",0,64),In(132,.15,.07,0,"triangle",.36,82);else if(!p.inRoom&&!Je)if([1,6,12].includes(Ai()))for(let n=0;n<4;n++)In(206+n*41,.191,.051,0,"triangle",n*.141,166);else for(let n=0;n<3;n++)In(p.time>19?3370:1750,.12,.052,0,"sine",n*.161,p.time>19?3120:2410)}if(i>Sm){let n=[0,7,12,14,16,7,4,2,0,4,11,7,-3,2,4,7],s=n[Jf++%16];Sm=i+(Jf%4===0?2.4:.84),In((p.time>=18?174.61:196)*2**(s/12),1.88,.36,1),Jf%4===1&&In(98,2.44,.29,1,"triangle")}}for(let i of["pointerdown","keydown"])addEventListener(i,ZM,{capture:!0});document.addEventListener("visibilitychange",eu);function Vd(){Zo("\u58F0\u97F3\u4E0E\u8DDD\u79BB",["\u5DF7\u5B50\u91CC\u7684\u98CE\u548C\u96E8","\u97F3\u4E50","\u811A\u6B65\u4E0E\u52A8\u4F5C"].map((i,e)=>"<p>"+i+' <input aria-label="'+i+'" data-v="'+e+'" type="range" value="'+p.volume[e]+'"></p>').join("")+'<button id="mute">'+(p.mute?"\u6062\u590D\u58F0\u97F3":"\u5168\u90E8\u9759\u97F3")+"</button>"),Kn.querySelectorAll("[data-v]").forEach(i=>i.oninput=()=>{p.volume[+i.dataset.v]=+i.value,eu(),Sn()}),mt("mute").onclick=()=>{p.mute=!p.mute,eu(),Vd()}}var JM=[[-149,-21],[-157,-21],[-145,-48],[-142,32],[-162,-92],[-25,-9],[21,-7],[-53,-9],[-21,-44],[48,-45],[-50,25],[42,13],[46,50],[22,63],[-52,52],[42,-91],[61,-115],[-51,-112],[122,-88],[123,-30],[125,-28],[129,-31],[112,-36],[136,-31],[110,34],[120,35],[150,36],[119,47],[131,146],[-140,146],[-130,131],[105,130],[20,102],[21,146],[15,41,1],[9,43,2],[-2,44,2],[-5,36,1],[-9,43,2],[13,16],[-11,18]],Wi=Array.from({length:13},(i,e)=>{let t=Or(wn,(e*7+1)%10);return ou(t),t});function KM(i){let e=0,t=Je||p;if(!p.inRoom&&!p.layer&&!Tt){for(let[n,[s,r]]of $i.entries())if(!(!Ld(n)||gt(s-t.x,r-t.z)>25||e>Wi.length-2))for(let o of[-1,1]){let a=Wi[e++],c=s+.83*o,l=r+.49+(p.rain?-.68:.13*G(Ve));if(!Fi(c,l,.15,!0)){a.visible=!1;continue}a.visible=!0,ut(a,c,.09+Ho(c,l),l),a.rotation.y=-o*1.57,a.act(Ve,0,i,o*G(Ve*1.5)>0?"talk":n%3?"work":"wave")}}e=nS(i,e),e=eS(i,e);for(let[n,s,r=0]of JM){if((p.time<5||p.time>22.6)&&n%4!==0||r!==p.layer||p.inRoom||Tt||gt(n-t.x,s-t.z)>30||e>=Wi.length)continue;let o=Wi[e++],a=Ve*.63+n;ut(o,n+G(a)*1.6,ws[r]+.09+(r?0:En(n+G(a)*1.6,s)),s),o.rotation.y=ke(a)>0?1.44:-1.46,o.visible=(r!==0||Fi(o.position.x,s,.18,!0))&&gt(p.x-o.position.x,p.z-s)>.72,o.act(Ve,ae(ke(a))*i,i,e%2?"talk":"idle")}for(;e<Wi.length;e++)Wi[e].visible=!1}var wm=0;function jM(){if(!_n||Ve<wm)return;wm=Ve+1.48;let i=Je||p;if(p.inRoom){[17,18,20,21,22,23].includes(p.roomId)&&In(360,.16,.05,0,"triangle",.17,210);return}for(let n of Di)if(n.layer===p.layer&&n.open){let s=gt(i.x-n.x,i.z-n.z);if(s<36){let r={M1:55,B2:77,T1:123,F1:98}[n.code];In(n.wait?2*r:r,1.42,.11/(1+s*.25),0,"triangle",0,n.wait?r:r*1.2)}}let e=Ai(i.x,i.z);if(e>=14&&p.time>6&&p.time<21){let n=[311,392,740,587,220,165,466,523,659][e-14];In(n,.16,.028,0,e%2?"sine":"triangle",.07,n*.94),Ld(e)&&In(n*1.5,.24,.026,0,"sine",.31)}let t=[0,2,11].includes(e)?112:[6,12,20,17].includes(e)?298:e===7?523:ae(i.z-83)<30?175:0;if(t&&p.time<22)for(let n=0;n<3;n++)In(t*(1+.04*n),.21,.039,0,"sine",n*.22,t*.76)}var QM=[[-153,-21,10,0,6,21,"carry"],[-112,-128,8,0,8,21,"read"],[114,-30,12,0,6,23,"sip"],[120,-29,11,0,17,24,"carry"],[131,35,12,0,7,21,"phone"],[-132,-91,12,0,6,20,"carry"],[-10,-144,18,0,6,20,"wave"],[-124,111,6,0,4,24,"sweep"],[19,66,5,0,6,22,"phone"],[23,37,5,0,6,22,"phone"],[1,44,-9,0,5,24,"read",2],[10,44,7,0,6,23,"phone",2],[-144,-38,0,8,6,20,"sweep"],[3,105,8,0,6,22,"sip"],[123,37,6,0,6,23,"phone"],...[[123,36],[23,36],[19,4],[123,4],[-52,4],[3,44,2]].flatMap(([i,e,t])=>[7,17].flatMap(n=>[-1,1].map(s=>[i+1.9*s,e,1.37*s,0,n,n+2.45,s<0?"phone":"read",t]))),...$i.map(([i,e,t,n,s,r,o],a)=>[i-2,e+.82,4,0,r,o,["shop","wave","read","sweep","sip","phone","carry"][a%7]])],xd=0,Tm=0;function eS(i,e){if(xd=0,p.inRoom||Tt)return e;let t=Je||p;for(let[n,[s,r,o,a,c,l,h,u=0]]of QM.entries()){if(u!==p.layer||p.time<c||p.time>=l||gt(t.x-s,t.z-r)>28||e>=Wi.length)continue;let f=(Ve*(.83+.38*Oi(n))+n*2.86)%28,d=Pn(f/9,0,1)-Pn((f-14)/9,0,1),g=f<9||f>14&&f<23,_=s+o*d,m=r+a*d+(p.weather===1&&!u?-.48:0);if(!u&&!Fi(_,m,.23,!0)||gt(p.x-_,p.z-m)<.69)continue;let x=Wi[e++];ut(x,_,.08+(u?ws[u]:Ho(_,m)),m),x.rotation.y=Tn(o,a)+(f<11.5?0:ye),x.visible=!0,x.act(Ve+n,g?i*gt(o,a)/9:0,i,g?"idle":h),xd++}return e}function tS(){if(!_n||Ve<Tm)return;Tm=Ve+4.6+1.76*G(Ve*.4);let i=(Je||p).x,e=(Je||p).z,t=p.time;if(p.inRoom){[17,18,26,28].includes(p.roomId)&&t>6&&t<20&&(In(1191,.23,.023,0),In(1685,.16,.012,0,"sine",.13));return}if(!p.layer)for(let[n,s,r,o]of[[125,-31,336,.03],[-130,-88,131,.034],[23,69,190,.022],[-49,24,2210,.015]]){let a=Lt(0,1-gt(i-n,e-s)/34)*o;a&&t>5&&t<22&&(In(r,.21,a,0,"sine",0,r*1.21),In(r*1.33,.27,a*.72,0,"triangle",.27,r*.9))}}function nS(i,e){if(p.inRoom||Tt||Je)return e;let t=p.time,n=t>=7&&t<9.5||t>=17&&t<19.5;for(let s of Di){if(!s.open||s.layer!==p.layer||!s.wait||s.code==="F1"||gt(s.x-p.x,s.z-p.z)>23)continue;let r=Kh(s,s.index);if(r[2])for(let o=0;o<(n?4:2)&&e<Wi.length;o++){let a=o%2,c=(6-s.wait-.66*Math.floor(o/2)-2.21*a)/1.86;if(c<0||c>1)continue;let l=a?1-c:c,h=Math.sign(r[3]-r[1]),u=s.x+(o<2?1:-1)*l*1.53,f=s.z+h*(1.31+l*1.83);if(gt(u-p.x,f-p.z)<.63)continue;let d=Wi[e++];ut(d,u,ws[s.layer]+(s.layer?.08:En(u,f)+.081+.65*(1-l)**5),f),d.rotation.y=Tn(o<2?1.53:-1.53,h*1.83)+ye*a,d.visible=!0,d.act(Ve+o,1.28*i,i,"idle")}}return e}var Am=-999,Uh=-1;function Hd(){let i=innerWidth,e=innerHeight;if(i<1||e<1)return;Uh=p.quality,hi.setPixelRatio(bt(devicePixelRatio,[.84,1.05,1.45][Uh],[1024,1480,2112][Uh]/i)),hi.setSize(i,e,!1),bn.aspect=i/e,bn.updateProjectionMatrix();let t=[1024,2048,2048][Uh];yn.shadow.mapSize.x!==t&&(yn.shadow.mapSize.set(t,t),yn.shadow.map?.dispose(),yn.shadow.map=null),ui=!0}function P1(){Hm.value=p.time;let i=p.time,e=(i-6)*ye/12,t=Pn((G(e)+.19)*3.04,0,1),n=Pn(1-ae(G(e))/.569,0,1),s=p.rain,r=p.inRoom;yn.color.set(16772557).lerp(qt(16750944),n).lerp(qt(8427489),1-t),Pr.color.set(13295103).lerp(qt(16768437),n*.46).lerp(qt(7900371),1-t),Pr.groundColor.set(15314835).lerp(qt(8937892),1-t),yn.intensity=r?p.curtain?.42:1.25:(s?.81:2.36)*(.4+.6*t),Pr.intensity=r?p.light?1.94:.81:1.53+t*.179,yd.intensity=r?.42:.26+t*.21,Qf.value=1-t+t*n*.52,Fm.value=s?1:0,wn.fog.density=vn?.0021:r?.022:Tt||ni?.eye[1]>20?55e-5:Sl().mode===1?.006:.012,Ed.visible=!1;for(let o of h3)o.material.opacity=Qf.value*.86;for(let o of $h)o.color.set(t<.65?16764251:16772272);if(wn.background.set(r?15980464:s?11783120:12245718).lerp(qt(16234389),n*.61).lerp(qt(2835052),1-t),(p.layer||vn)&&(wn.background.set(3492185),Pr.intensity=1.89,yn.intensity=vn?1.72:.91),!r&&!p.layer&&!vn){let o=p.weather===3?.37:p.weather===4?.54:p.weather===1?.24:0;wn.background.lerp(qt(11648452),o),yn.intensity*=1-o,Pr.intensity*=.97+o*.17,p.weather===4&&(wn.fog.density*=2.3);let a=Pn(1-ae(i-5.42)/.94,0,1);wn.background.lerp(qt(7374772),a*.83),Pr.color.lerp(qt(9019367),a*.64)}if(wn.fog.color.copy(wn.background),!r&&!Tt&&gt(yn.target.position.x-(Je||p).x,yn.target.position.z-(Je||p).z)>12&&(ui=!0),ui||ae(Am-i)>.1){Am=i,yn.position.set(r?3:-32*ke(e),r?7:18+32*Lt(G(e),0),r?4:23);let o=r||Tt?0:(Je||p).x,a=r||Tt?0:(Je||p).z;yn.position.x+=o,yn.position.z+=a,yn.target.position.set(o,r?0:p.layer?ws[p.layer]:En(o,a),a);let c=r?6.4:36;Object.assign(yn.shadow.camera,{left:-c,right:c,top:c,bottom:-c}),yn.shadow.camera.updateProjectionMatrix(),yn.shadow.normalBias=r?.008:.026,hi.shadowMap.needsUpdate=!0,ui=!1}}var hr=new bs,Wd=p.yaw;function Em(i,e,t,n){let s=G(t),r=ke(t);for(let o of Zs){let a=i-o.x,c=e-o.z;if(ae(a)>22+o.w/2||ae(c)>22+o.d/2||a*s+c*r>=0||o.k==="site"&&!(p.mask&4))continue;let l=ke(o.rot),h=G(o.rot),u=Lt(ae(a*l-c*h)-o.w/2,ae(a*h+c*l)-o.d/2);if(u>=3.5)continue;let f=Hi(3.5-u,0,3.25);n.distance=bt(n.distance,12-4*f),n.tilt=Lt(n.tilt,.47+.38*f)}}function L1(i=0){let e=p.inRoom,t=Sl(),n=t.mode,s=n===3&&!Tt;yi.visible=!s&&!Je;let r=t.yaw,o=Pn(t.tilt,.18,1.25),a=t.zoom,c=34,l=.86;n===1&&(c=13,a*=2.6,o=Lt(.65,o)),n===2&&(a=3.33*t.zoom/10,c=55,o=Pn(o*.45,.147,.619),l=1.21),e&&!s&&(o=Lt(.496,o),a=n===1?26.9*t.zoom/10:n===2?3.24*t.zoom/10:Lt(6.65,t.zoom*.634),c=n===1?13:44),e||(l+=p.layer?ws[p.layer]:ol(p.x,p.z)),Ot&&!s&&(a*=1.19);let h=!ni&&!Tt&&!vn&&bn.aspect<1?Pn((1-bn.aspect)/.54,0,1):0;!s&&!Je&&(c+=h*(e?[5,3,6][n]:[18,7,10][n]),a*=1+h*(e?.035:[.09,.04,.12][n])),Tt&&(a=Lt(646,826/bn.aspect),c=34,r=p.orbit??.21,o=.821,l=1);let u=Tt?0:p.x,f=Tt?0:p.z;e&&!s&&n!==2&&(a*=Vt[p.roomId][3]**.68/1.9**.68,u*=.18,f*=.132,l=1.11),s&&(l=yi.position.y+(Ot?1.69:1.397),a=.003,o=t.tilt,c=67+h*(e?6:9)),Je&&!Tt&&(u=Je.x,f=Je.z,l=ws[p.layer]+1.6+(p.layer?0:En(u,f)),a=1.9*t.zoom,o=Pn(t.tilt,.24,1.19),s=!1,c=44+h*8),Je&&Xs&&(s=!0,a=.002,o=Pn(t.tilt-.22,-.45,.54),l=ws[p.layer]+Je.root.position.y+1.98,r=t.yaw+Je.root.rotation.y,c=81),vn&&(u=0,f=42,l=-4,r=.14,o=.145,a=106,c=37);let d=!s&&!Je&&!ni&&!Tt&&!vn,g=i>0&&d&&Wh?.mode===n?Wh:null,_={distance:a,tilt:-1/0},m=d&&!e&&!p.layer&&n===0;if(m&&Em(u,f,r,_),g){let A=1-Math.exp(-i*16);u=kn(g.x,u,A),f=kn(g.z,f,A),l=kn(g.h,l,A);let E=r-g.a;r=g.a+Tn(G(E),ke(E))*A,o=kn(g.b,o,A),m&&Em(u,f,r,_),a=bt(_.distance,kn(g.d,_.distance,1-Math.exp(-i*6)))}else a=_.distance;o=Lt(o,_.tilt),Wh=d?{mode:n,x:u,z:f,h:l,a:r,b:o,d:a}:null;let x=a*G(o);ut(bn,u+G(r)*a*ke(o),l+x,f+ke(r)*a*ke(o)),hr.set(u,l,f),s&&hr.set(u-G(r)*ke(o)*4,l-4*G(o),f-ke(r)*ke(o)*4),ni&&(bn.position.fromArray(ni.eye),hr.fromArray(ni.look),c=ni.fov,yi.visible=ni.hero!==!1),bn.fov!==c&&(bn.fov=c,bn.updateProjectionMatrix()),Wd=r,bn.lookAt(hr),ni&&(u=hr.x,f=hr.z,l=hr.y);let y=bn.position.x-u,S=bn.position.z-f;x=bn.position.y-l,Dm.value.set(u,l,f,s||p.inRoom||Tt||vn||ni||Je||p.layer?0:1),vd.value=p.season||0,Km(u,f,l,x,s);let M=Fo.get("studio");p.mask&4||(M.o.visible=!1,M.trim&&(M.trim.visible=!1)),Xm.visible=!0;for(let A of zm){let E=Pn(((A.x-u)*y+(A.z-f)*S)/(y*y+S*S+.01),.01,1),v=!s&&!e&&!ni&&!Tt&&gt(u+E*y-A.x,f+E*S-A.z)<A.h*.41&&l+x*E>A.a.position.y+A.h*.29&&l+x*E<A.a.position.y+A.h*1.13;gt(A.x-u,A.z-f)>77&&!Tt&&!ni&&(v=!0),A.a.visible===v&&(A.a.visible=!v,ui=!0)}for(let A of yl){let E=s||bn.position.x*A.x+bn.position.z*A.z<1.88;!Tt&&!e&&gt(A.x-u,A.z-f)>73&&(E=!1),E!==A.o.visible&&(A.o.visible=E,ui=!0)}}window.addEventListener("resize",Hd);Hd();var Kf=0,Rm=0,Cm=0;function N1(i){if(requestAnimationFrame(N1),Kn.open||document.hidden)return;let e=p.eco?1e3/30:1e3/60;if(i-Kf<e-1.8)return;Kf=i-Pn(i-Kf-e,-1,e*.66);let t=bt(.08,Lt(.001,(i-Rm)/1e3));Rm=i,Ve+=t,Um.value=Ve,fd||Zi(t*dd/60),!Tt&&!vn&&WM(t),XM(t),L1(t),$o(),_1(),P1(),t3(),Ve-Cm>.139&&(Cm=Ve,Yo()),Ve-ym>12&&(Sn(),ym=Ve),hi.render(wn,bn),pd++,dl&&aS(),pd===2&&(mt("splash").hidden=!0)}function iS(){if(p.inRoom||p.layer||p.upper)return;let i=p;try{p={...i,inRoom:!0,roomId:0,x:0,z:1.62,mode:0,tilt:.72},mr(),L1(0),_1(),P1(),hi.render(wn,bn)}finally{p=i,Ui(),mr(),ui=!0}}var D1=["\u659C\u4FEF\u8DDF\u968F","\u8FDC\u7126\u4FEF\u89C6","\u8FD1\u8EAB\u8DDF\u968F","\u7B2C\u4E00\u4EBA\u79F0"];function Xd(){let i=Math.floor(p.time*60);return"\u7B2C"+p.day+"\u5929  "+[Math.floor(i/60),i%60].map(e=>String(e).padStart(2,"0")).join(":")}function U1(){return p.inRoom&&(p.roomId===0||p.roomId!==4&&lu[p.roomId]===p.id)}function sS(i,e){let t=String(p.camLock);i.getAttribute("aria-pressed")!==t&&i.setAttribute("aria-pressed",t);let n=p.camLock?"\u5DF2\u9501\u5B9A":"\u9501\u89C6\u89D2";e.textContent!==n&&(e.textContent=n)}var F1=[...mt("dock").querySelectorAll("[data-shortcut]")];function rS(i){for(let e of["keydown","keyup"])window.dispatchEvent(new KeyboardEvent(e,{code:i,bubbles:!0,cancelable:!0}))}for(let i of F1)i.onclick=()=>rS("Key"+i.dataset.shortcut);function oS(){for(let i of F1){let e=i.dataset.shortcut,t=Je?e==="V"||e==="E":vn?e==="P":e==="I"?U1():e==="R"?p.inRoom:e!=="E";if(i.hidden===t&&(i.hidden=!t),e==="V"){let n=Je?"\u8F66\u7A97":"\u89C6\u89D2";i.firstElementChild.textContent!==n&&(i.firstElementChild.textContent=n)}e==="K"&&sS(i,i.firstElementChild)}}function Yo(){mt("who").textContent=(p.inRoom?Vt[p.roomId][0]:vn?"\u8054\u5408\u5256\u9762":p.layer?Ym[p.layer]:Tt?"\u5168\u57CE\u603B\u89C8":Xo[Ai()])+" \xB7 "+Jn[p.id].name,mt("clock").textContent=(p.weather===1?"\u2602":p.time<6||p.time>18?"\u263E":"\u2600")+"\u3000"+Xd(),mt("purse").innerHTML="<i>C</i> "+p.wallet[p.id],mt("energy").textContent=p.eco?"\u8282\u80FD 30":"\u6D41\u7545 60",oS(),zM?.(),$o(),mt("toast").hidden=Ve>A1;let i=mt("prompt");if(i.innerHTML=Tt?"<kbd>M</kbd>\u56DE\u5230\u8857\u4E0A\u3000\xB7\u3000\u62D6\u52A8\u7ED5\u884C":I1().map(e=>"<kbd>"+e.k+"</kbd>"+e.name).join("\u3000"),vn&&(i.innerHTML="X  \u56DE\u5230\u8857\u9053 \xB7 \u8DEF\u9762 / \u7BA1\u7EBF / \u7AD9\u5385 \u22125.6 m / \u7AD9\u53F0 \u221211.15 m"),!i.innerHTML&&p.layer===1&&(i.innerHTML="M1 \xB7 \u7AD9\u5385\u4E2D\u90E8\u4E0B\u7AD9\u53F0\u3000\u4E24\u7AEF\u5317\u4FA7\u56DE\u5730\u9762"),!i.innerHTML&&p.layer===2&&(i.innerHTML=p.x>190?"\u4E1C\u90CA\u6298\u8FD4\u7AD9 \xB7 \u4E2D\u592E\u9EC4\u7EBF\u5019\u8F66":"\u4E2D\u592E\u9EC4\u7EBF\u4E58\u8F66 \xB7 \u4E1C\u4FA7\u7535\u68AF\u56DE\u7AD9\u5385"),p.layer===0&&!i.innerHTML&&p.goal&&!p.inRoom){let e=p.goal,t=Tn(e.x-p.x,p.z-e.z)+Wd;i.innerHTML='<span style="display:inline-block;transform:rotate('+t+'rad)">\u2191</span>\u3000'+e.name+" \xB7 "+Math.round(An(e))+" m"}i.hidden=!i.innerHTML}function Im(){let i=p.inRoom;i&&S1(),w1(),vi=Ot=!1,zo=0,p.bike=null,p.roomId=0,p.inRoom=!1,i&&b1(!1),p.facing=2.66,vn=Tt=Dn=!1,p.goal=null,p.upper=!1,p.layer=0,as(-145,-20.99),mr(),Sn(),me("\u56DE\u5230 16 \u53F7\u95E8\u524D")}function ii(){Kn.close(),qo(),Sn(),Yo()}function Zo(i,e){qo(),Sn(),Kn.innerHTML='<button id="done">\u56DE\u53BB\u3000\xD7</button><small>\u4EBA\u95F4\u70DF\u706B\u3000/\u3000YUZU LANE V</small><h2>'+i+"</h2>"+e,Kn.open||Kn.showModal(),mt("done").onclick=ii}function fr(i,e,t,n=-1){return'<div class="row">'+i.map((s,r)=>'<button class="'+(n===r?"on":"")+'" data-set="'+e+'" data-id="'+r+'">'+s+"</button>").join("")+"</div>"}function dr(i,e){Kn.querySelectorAll('[data-set="'+i+'"]').forEach(t=>t.onclick=()=>e(Number(t.dataset.id)))}function O1(){Zo("\u8FD9\u4E00\u523B\u7684\u5149","<p>\u8857\u4E0A\u7684\u949F\u73B0\u5728\u662F "+Xd()+"\u3002\u9009\u53D6\u65F6\u523B\u4F1A\u7559\u5728\u539F\u5730\uFF0C\u5546\u5E97\u8DDF\u968F\u8425\u4E1A\u65F6\u95F4\u3002</p>"+fr(["\u6E05\u6668 06:30","\u4E0A\u5348 09:20","\u65E5\u95F4 14:00","\u9EC4\u660F 17:55","\u84DD\u591C 20:15"],"hr")+"<h3>\u5B63\u8282 \xB7 \u9ED8\u8BA4\u6BCF\u4E03\u5929\u6362\u5B63</h3>"+fr(["\u76DB\u590F","\u6625\u82B1","\u79CB\u8272","\u51AC\u9752","\u968F\u65E5\u5386"],"season",null,p.holdSeason?p.season:4)+"<h3>\u5929\u6C14\u548C\u65F6\u95F4</h3>"+fr(["\u6674\u6717","\u5C0F\u96E8","\u96E8\u540E","\u591A\u4E91","\u8584\u96FE"],"rain",null,p.weather)+"<br>"+fr(["\u6682\u505C\u65F6\u95F4","\u5E38\u901F","\u5341\u500D\u901F","\u516D\u5341\u500D\u901F"],"rate",null,[0,1,10,60].indexOf(fd?0:dd))),dr("hr",i=>{p.time=[6.5,9.3334,14,17.917,20.25][i],ui=!0,ii()}),dr("season",i=>{p.holdSeason=i!==4,p.season=p.holdSeason?i:[0,2,3,1][Math.floor((p.day-1)/7)%4],ui=!0,ii()}),dr("rain",i=>{p.weather=i,p.rain=i===1||i===2,ii()}),dr("rate",i=>{fd=i===0,dd=[1,1,10,60][i],ii()})}function B1(i){Ui(),p.mode=i,p.tilt=[.55,.686,.39,.075][i],Tt=!1,me(D1[i]),ii()}function fl(){Zo("\u6B47\u4E00\u4F1A\u513F","<p>WASD \u8D70\u8DEF\uFF0CShift \u8DD1\uFF0C\u7A7A\u683C\u8DF3\u3002\u62D6\u52A8\u753B\u9762\u6216\u7528\u65B9\u5411\u952E\u8F6C\u52A8\uFF0C\u6EDA\u8F6E\u7F29\u653E\u3002K \u9501\u89C6\u89D2\uFF0CV \u6362\u89C6\u89D2\u3002Y \u706F\u4E0B\u8BAE\u4E8B\uFF0CI \u5C4B\u5185\u5E03\u7F6E\uFF0C\u6309 E \u4E92\u52A8\uFF0CF \u501F\u8FD8\u8F66\uFF0C\u9A91\u8F66\u65F6 W \u52A0\u901F\u3001S \u5239\u8F66\u3001A D \u8F6C\u5411\u3002</p>"+(Je?"":fr(D1,"view",null,p.mode)+'<div class="row" style="margin-top:8px"><button id="lockCam" class="'+(p.camLock?"on":"")+'">'+(p.camLock?"\u5DF2\u9501\u5B9A\u89C6\u89D2 \xB7 \u70B9\u51FB\u89E3\u9501 (K)":"\u9501\u5B9A\u5F53\u524D\u89C6\u89D2 (K)")+"</button></div>")+"<h3>\u753B\u8D28</h3>"+fr(["\u4F4E","\u4E2D","\u9AD8"],"q",null,p.quality)+"<br>"+fr(["\u8282\u80FD 30 FPS","\u6D41\u7545 60 FPS"],"fps",null,p.eco?0:1)+'<h3>\u4ECE\u54EA\u513F\u5F00\u59CB</h3><p>\u4ECE\u5E8A\u8FB9\u8D70\u5230\u5370\u5237\u684C\uFF0C\u5370\u597D\u5361\u7247\u540E\u6295\u8FDB\u95E8\u4E1C\u7684\u7EA2\u90AE\u7B52\u3002\u53BB\u4E2D\u592E\u52A8\u7269\u56ED\u627E\u5927\u8C61\u8E29\u8E29\u80CC\u548C\u5C0F\u732A\u732A\u76AE\u73A9\uFF01J \u8857\u574A\uFF0CB \u968F\u8EAB\u888B\uFF0CR \u770B\u770B\u5C4B\u91CC\uFF0CT \u5929\u6C14\uFF0CG \u6325\u624B\u6216\u8F66\u94C3\uFF0CH \u51C0\u5C4F\uFF0CP \u4E0B\u8F7D\u7167\u7247\u3002</p><div class="row"><button id="slots5">\u4FDD\u5B58\u4E0E\u56DE\u8BFB</button><button id="nav">N \u6563\u6B65\u5730\u56FE</button><button id="fauna">\u{1F43E} \u751F\u7269\u624B\u8D26</button><button id="audio">L \u58F0\u97F3</button><button id="return">\u56DE\u5BB6</button><button id="again">\u56DE\u5230\u5DF7\u53E3</button><button id="research">U \u57CE\u5E02\u7814\u7A76</button></div><p>\u5728\u7AD9\u724C\u65C1\u6309 E \u4E0A\u4E0B\u8F66\u3002X \u5256\u9762\uFF0CN \u6807\u8BB0\u6CBF\u9014\u76EE\u6807\u3002\u25C6 \u4E3A\u53EF\u8FDB\u5165\u5BA4\u5185\u3002</p>'),mt("slots5").onclick=vM,mt("nav").onclick=nu,mt("fauna").onclick=zr,mt("research").onclick=()=>Go(Ai()),mt("audio").onclick=Vd,mt("return").onclick=()=>{ii(),Im(),ko(!0)},dr("view",B1),mt("lockCam")&&(mt("lockCam").onclick=()=>{p.camLock=!p.camLock,me(p.camLock?"\u5DF2\u9501\u5B9A\u89C6\u89D2 \xB7 \u65B9\u5411\u952E\u5FAE\u8C03":"\u5DF2\u89E3\u9501\u89C6\u89D2"),Sn(),Yo(),fl()}),dr("q",i=>{p.quality=i,Hd(),fl()}),dr("fps",i=>{p.eco=!i,fl()}),mt("again").onclick=()=>{Tt=!1,Im(),ii()}}function z1(){r1()}function _d(){if(vn||p.layer)return me("\u5148\u56DE\u5230\u5730\u9762");if(Je)return me("\u5148\u4E0B\u8F66\u518D\u770B\u5730\u56FE");if(p.inRoom)return me("\u5148\u8D70\u51FA\u5BA4\u5185\uFF0C\u518D\u770B\u5168\u666F");Tt=!Tt,Ui(),ui=!0,Yo()}mt("menu").onclick=fl;mt("book").onclick=()=>z1();mt("purse").onclick=()=>Oo();mt("clock").onclick=O1;mt("map").onclick=_d;mt("energy").onclick=()=>{p.eco=!p.eco,Sn(),Yo()};Kn.addEventListener("cancel",i=>{i.preventDefault(),ii()});addEventListener("keydown",i=>{if(Kn.open){["KeyY","KeyI","KeyU","KeyJ","KeyT","KeyB","KeyL","KeyN","KeyR"].includes(i.code)&&ii();return}if(!i.repeat){if(i.code==="KeyI")return g1();if(i.code==="KeyY")return OM();if(i.code==="Escape"){i.preventDefault(),vn?(Ui(),vn=!1,mr()):Tt?_d():fl();return}if(i.code==="KeyU")return Go(p.inRoom?Ai(Vt[p.roomId][1],Vt[p.roomId][2]):Ai((Je||p).x,(Je||p).z));if(i.code==="KeyX"&&!p.inRoom&&!Je&&!Tt){vn=!vn,Ui(),mr();return}if(i.code==="KeyH"){hd.hidden=!hd.hidden,$o();return}if(vn){i.code==="KeyP"&&(dl=!0);return}if(i.code==="KeyK"&&!Je){p.camLock=!p.camLock,me(p.camLock?"\u5DF2\u9501\u5B9A\u89C6\u89D2 \xB7 \u65B9\u5411\u952E\u5FAE\u8C03":"\u5DF2\u89E3\u9501\u89C6\u89D2"),Sn(),Yo();return}i.code==="KeyM"&&_d(),i.code==="KeyT"&&O1(),i.code==="KeyJ"&&z1(),Je&&i.code==="KeyV"&&(Xs=!Xs,Bo.yaw=Xs?2.03:p.yaw,Bo.tilt=Xs?.28:.51,Ui()),!Je&&i.code==="KeyV"&&B1((p.mode+1)%4),i.code==="KeyP"&&Tt&&(dl=!0),Tt&&i.code==="KeyN"&&nu(),Tt&&i.code==="KeyB"&&Oo(),!(Tt||Kn.open)&&(i.code==="KeyR"&&p.inRoom&&(vi&&kd(),h1()),i.code==="KeyB"&&Oo(),i.code==="KeyG"&&(Ot?Jt("bell"):Pt("wave",2.35)),i.code==="KeyP"&&(dl=!0),i.code==="KeyN"&&nu(),i.code==="KeyL"&&Vd(),!vi&&!Ot&&i.code==="Space"&&!Nr&&(Xh=3.84,i.preventDefault()),["KeyE","KeyF","KeyQ"].includes(i.code)&&I1().find(e=>e.k===i.code.slice(3))?.fn(),/^(Key[WASD]|ShiftLeft|ShiftRight|Arrow(Left|Right|Up|Down))$/.test(i.code)&&hu.add(i.code))}});addEventListener("keyup",i=>hu.delete(i.code));addEventListener("blur",()=>{qo(),Sn()});document.addEventListener("visibilitychange",qo);addEventListener("pagehide",()=>{qo(),Sn()});pr.onpointerdown=i=>{pr.setPointerCapture(i.pointerId),document.activeElement?.blur()};pr.onpointermove=i=>{if(!pr.hasPointerCapture(i.pointerId)||!i.buttons)return;if(Tt){p.orbit=(p.orbit??.434)-i.movementX*.007;return}let e=Sl(),t=e.mode===3||Xs;(!p.camLock||t)&&(e.yaw-=i.movementX*.006),i.movementY&&(e.tilt=Pn(e.tilt+i.movementY*(t?.004:-.004),t?-.82:.2,1.235))};pr.onwheel=i=>{let e=Sl();e.zoom=Pn(e.zoom+i.deltaY*.015,7.4,23.8),i.preventDefault()};window.lane={get state(){return{...structuredClone(p),onboard:Xs,altitude:yi.position.y,audio:_n?.state,aboard:Je?.code||!1,loads:Zm,dropsLOD:$m,near:Zs.filter(i=>i.trim).length,stops:Di.map(i=>[i.code,i.index,i.wait,i.x,i.z]),auto:Dn,halt:al,trainX:Pd.position.x,people:ls.map(i=>[i.id,i.o.position.x,i.o.position.z,i.mode]),actors5:Number(yi.visible)+(p.inRoom?+!!_i?.visible+Ud.filter(i=>i.k===p.roomId).reduce((i,e)=>i+Number(e.host.visible)+Number(e.client.visible),0):Wi.filter(i=>i.visible).length+ls.filter(i=>i.o.visible).length),pass5:xd,tiles5:[...Ro.values()].filter(i=>i.p.visible).length,steps:pd,ride:Ot,rideYaw:Lo,seat:vi,vista:Tt,elapsed:Ve,tri:hi.info.render.triangles,calls:hi.info.render.calls,geometry:hi.info.memory.geometries,textures:hi.info.memory.textures,draw:[pr.width,pr.height],eye:bn.position.toArray(),look:hr.toArray(),fov:bn.fov}}};iS();requestAnimationFrame(N1);var dl=!1;function aS(){dl=!1;let i=(p.inRoom?Vt[p.roomId][0]:Xo[Ai((Je||p).x,(Je||p).z)])+"-"+p.day+"-"+Date.now();pr.toBlob(e=>{if(!e)return me("\u6682\u672A\u80FD\u4FDD\u5B58");let t=document.createElement("a");t.href=URL.createObjectURL(e),t.download="\u67DA\u706F\u91CC-"+i+".png",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3),p.photos.push(i),Sn(),me("\u7167\u7247\u5DF2\u4EA4\u7ED9\u6D4F\u89C8\u5668\u4FDD\u5B58")})}var k1=["\u957F\u8DE8\u5E93\u623F\u548C\u77ED\u9A73\u8F66\u5171\u4EAB\u4E00\u5757\u786C\u5730\u3002\u591C\u73ED\u4ECE\u5DF7\u91CC\u8FC7\u6765\uFF0C\u5728\u5206\u62E3\u4ED3\u9886\u4E00\u5355\uFF0C\u9001\u5230\u65E9\u5B89\u4FBF\u5229\u5E97\u3002","\u5DF7\u53E3\u7684\u65E9\u9910\u548C\u591C\u73ED\u5728\u516D\u70B9\u76F8\u9047\u3002\u95E8\u724C\u4E0A\u697C\u662F\u79DF\u5C4B\uFF0C\u80CC\u540E\u7684\u5C0F\u56ED\u7531\u6574\u6761\u8857\u5171\u7528\u3002\u5317\u95E8\u80FD\u4E0D\u80FD\u5E38\u5F00\uFF1F","\u8001\u94C1\u8DEF\u65C1\u4FDD\u7559\u4E86\u7EC7\u673A\u3001\u952F\u6728\u95F4\u548C\u9676\u7A91\u3002\u5E26\u4E00\u5F20\u81EA\u5370\u7684\u660E\u4FE1\u7247\u53BB\u7248\u753B\u5BA4\uFF0C\u770B\u770B\u4ECA\u5929\u5F81\u4EC0\u4E48\u7A3F\u3002","\u677F\u697C\u4E4B\u95F4\u7559\u4E0B\u63A5\u9001\u5B69\u5B50\u7684\u7A7A\u573A\u3002\u4E24\u5C45\u5BA4\u91CC\uFF0C\u5907\u8BFE\u684C\u5230\u4E86\u665A\u996D\u65F6\u95F4\u8FD8\u8981\u817E\u7ED9\u5B69\u5B50\u3002","\u5171\u7528\u5EAD\u9662\u628A\u5C0F\u5B66\u3001\u4F4F\u5B85\u548C\u56FE\u4E66\u9986\u63A5\u5728\u4E00\u8D77\u3002\u8FD1\u5904\u5C31\u6709\u4E66\uFF0C\u590D\u8BCA\u5374\u8981\u8FC7\u6CB3\u3002","\u659C\u6392\u5854\u697C\u628A\u9633\u5149\u8BA9\u7ED9\u4E2D\u592E\u7EFF\u5730\u3002\u5927\u5802\u3001\u5171\u4EAB\u5DE5\u4F4D\u4E0E\u9910\u5385\u5728\u4E0A\u73ED\u65F6\u95F4\u6700\u5FD9\u3002","\u98DF\u7269\u3001\u65E7\u7269\u3001\u4E0D\u540C\u8BED\u8A00\u7684\u62DB\u724C\u5728\u68DA\u4E0B\u76F8\u9047\u3002\u66F4\u65B0\u540E\u9646\u5C9A\u80FD\u4F4F\u56DE\u644A\u4F4D\u65C1\u8FB9\uFF0C\u4EE3\u4EF7\u662F\u66F4\u9AD8\u7684\u623F\u79DF\u3002","\u5929\u6865\u8FDE\u7740\u4E24\u5EA7\u5854\u697C\uFF0C\u5730\u9762\u6709\u9152\u5E97\u548C\u77ED\u73ED\u3002\u6E05\u6668\u5230\u5C97\u7684\u4FDD\u6D01\u73ED\u957F\u8981\u4ECE\u8239\u5DE5\u91CC\u51FA\u53D1\u3002","\u5DE5\u88C5\u6309\u73ED\u6B21\u6536\u597D\uFF0C\u4E24\u5F20\u5E8A\u53EA\u9694\u4E00\u628A\u6905\u5B50\u3002\u6CBF\u5824\u8D70\uFF0C\u9694\u58C1\u662F\u5E26\u6CF3\u6C60\u7684\u72EC\u95E8\u4F4F\u5B85\u3002","\u516D\u4E2A\u6CF3\u6C60\u548C\u4E00\u6392\u72EC\u4EAB\u6C34\u9762\u7684\u5EAD\u9662\u3002\u6253\u5F00\u6B65\u6865\uFF0C\u770B\u770B\u54EA\u4E9B\u4F4F\u6237\u7684\u901A\u52E4\u8FD8\u9700\u8981\u7ED5\u884C\u3002","\u5C42\u5C42\u667E\u6652\u7684\u51FA\u79DF\u623F\u4E0E\u5BF9\u5CB8\u7684\u529E\u516C\u697C\u9694\u6C34\u76F8\u671B\u3002\u4F4F\u5F97\u8FD1\u4E0D\u4EE3\u8868\u8D70\u5F97\u8FD1\u3002","\u4FEE\u7406\u94FA\u548C\u5E06\u5E03\u884C\u63A5\u7740\u7801\u5934\u7684\u8BA2\u5355\u3002\u5357\u5CB8\u4E0D\u662F\u4E00\u6761\u7EAF\u7CB9\u7684\u4F11\u95F2\u5E26\u3002","\u5E97\u94FA\u697C\u4E0A\u8FD8\u6709\u65E9\u73ED\u4EBA\u7684\u5BB6\u3002\u8BD5\u7740\u5728\u5F00\u8239\u4EE5\u524D\u4ECE\u7530\u79BE\u5BB6\u53BB\u5317\u5CB8\u3002","\u516C\u5171\u8BCA\u6240\u4E0E\u9605\u89C8\u5BA4\u76F8\u90BB\uFF0C\u5317\u90E8\u5C45\u6C11\u590D\u8BCA\u65F6\u5374\u9700\u8981\u8DE8\u6CB3\u3002","\u65E9\u996D\u644A\u5728\u95E8\u5C97\u5916\uFF0C\u9001\u9910\u3001\u53D6\u4EF6\u548C\u667E\u6652\u5171\u7528\u540C\u4E00\u7247\u9662\u843D\u3002","\u524D\u5ECA\u3001\u5145\u7535\u8F66\u9053\u4E0E\u8349\u576A\u5360\u636E\u8857\u89D2\uFF0C\u5C4B\u540E\u7684\u5149\u4F0F\u548C\u8F66\u5E93\u670D\u52A1\u540C\u4E00\u6237\u4EBA\u5BB6\u3002","\u76C6\u683D\u3001\u7384\u5173\u4E0E\u552E\u8D27\u673A\u6324\u5728\u7535\u7EBF\u6746\u65C1\u7684\u7A84\u7F1D\u91CC\u3002\u5367\u5BA4\u6CBF\u8FDB\u6DF1\u5C55\u5F00\u3002","\u6298\u9876\u4E0E\u9AD8\u7A97\u4E0B\uFF0C\u82B1\u5E97\u548C\u9732\u53F0\u628A\u5BB6\u95E8\u53E3\u53D8\u6210\u4E86\u8DEF\u4EBA\u7684\u505C\u7559\u5904\u3002","\u70DF\u56F1\u548C\u51F8\u7A97\u7EF4\u6301\u8FDE\u7EED\u7684\u8857\u5899\uFF0C\u524D\u9662\u548C\u4E0D\u540C\u989C\u8272\u7684\u95E8\u628A\u6BCF\u5BB6\u5206\u5F00\u3002","\u7A84\u5C71\u5899\u671D\u5411\u6162\u884C\u9053\uFF0C\u80CC\u9762\u7D27\u9760\u62A4\u5CB8\u3002\u4ECE\u53F0\u9636\u53BB\u770B\u6E21\u8239\u3002","\u697C\u4E0B\u53EF\u7A7F\u884C\u7684\u67F1\u5ECA\u662F\u90BB\u5C45\u7684\u5BA2\u5385\uFF0C\u98DF\u9601\u548C\u82B1\u623F\u4E0D\u6015\u9635\u96E8\u3002","\u5207\u89D2\u8BA9\u51FA\u6B65\u884C\u8F6C\u89D2\uFF0C\u5916\u5708\u7684\u767E\u53F6\u7A97\u548C\u5185\u9662\u7684\u906E\u9634\u6811\u5404\u81EA\u7F13\u548C\u65E5\u6652\u3002","\u6728\u677F\u3001\u5C4B\u9762\u5149\u4F0F\u3001\u5171\u8015\u7566\u548C\u5730\u5E93\u5355\u8F66\u628A\u65E5\u5E38\u51FA\u884C\u4E0E\u79CD\u690D\u653E\u5728\u4E00\u8D77\u3002"],Pm=[["\u4E5D\u79CD\u95E8\u524D",[14,15,16,17,18,19,20,21,22]],["\u79DF\u5C4B\u5230\u91D1\u878D\u6E2F",[10,6,7]],["\u7801\u5934\u4E0E\u5EAD\u9662",[0,8,9,19]],["\u5DE5\u5382\u518D\u751F",[11,0,2]],["\u706F\u706B\u4E0E\u591C\u73ED",[1,6,12]],["\u516C\u5171\u751F\u6D3B",[3,4,13]],["\u9AD8\u5904\u4E0E\u4F4E\u5904",[5,1,8,9]]];function lS(i){let e=385,t=e*361,n=new Int32Array(t).fill(-1),s=new Int32Array(t),r=0,o=1,a=(_,m)=>Math.round(_)+192+e*(Math.round(m)+192),c=_=>_%e-192,l=_=>Math.floor(_/e)-192,h=a(p.x,p.z),u=h,f=1/0;s[0]=h,n[h]=h;let d=cS();for(;r<o;){let _=s[r++],m=c(_),x=l(_),y=gt(i.x-m,i.z-x);if(y<f&&(u=_,f=y,y<.81))break;for(let S of[1,-1,e,-e]){let M=_+S;n[M]===-1&&!d[M]&&(n[M]=_,s[o++]=M)}}let g=[];for(;u!==h;)g.push([c(u),l(u)]),u=n[u];return g.reverse()}var jf;function cS(){if(jf?.mask===p.mask)return jf;let i=new Uint8Array(385*361),e=([t,n,s,r],o=.36)=>{for(let a=Lt(-192,Math.ceil(n-o));a<=bt(168,r+o);a++)i.fill(1,(a+192)*385+192+Lt(-192,Math.ceil(t-o)),(a+192)*385+193+bt(192,Math.floor(s+o)))};for(let t of Sd)e(t);for(let t of Wo)t.i||e([t.x-1.4,t.z-1.76,t.x+1.4,t.z-.3]);for(let t of[[-192,-192,-192,168],[192,-192,192,168],[-192,-192,192,-192],[-192,168,192,168],[147,-69.5,181,-46.5],[-192,68,-87.6,98],[87.6,68,192,98],[-76.4,68,p.mask&2?-11.8:76.4,98]])e(t);return p.mask&2&&e([-8.2,68,76.4,98]),p.mask&1||e([-141.5,-39.21,-136.5,-38.79]),i.mask=p.mask,jf=i}function Fr(i,e,t,n=!1){p.upper&&Id(!1,Math.sign(p.x)||1),p.goal={name:i,x:e,z:t},Dn=n&&!p.layer&&!p.inRoom&&!Ot&&!Je&&!vn&&!Tt,ul=Dn?lS(p.goal):[],me(Dn?"\u8DDF\u8D70\u4E2D \xB7 WASD \u53EF\u63A5\u624B":"\u5DF2\u6807\u8BB0 "+i)}var G1=wi.places.flatMap((i,e)=>i.box.map(([t,n,s,r])=>({place:i,i:e,x:t,z:-r,w:s-t,h:r-n}))),V1='<rect x="-192" y="-192" width="384" height="360" rx="13" fill="#ffebc7"/><path d="M-192 83H192" stroke="#74bbca" stroke-width="30"/>'+wi.roads.map(([i,e,t,n])=>`<path stroke="#beb6a3" stroke-width="7" d="M${i} ${-e}L${t} ${-n}"/>`).join("");function H1(i){return G1.map(({place:e,i:t,x:n,z:s,w:r,h:o})=>{let a=`<rect x="${n}" y="${s}" width="${r}" height="${o}" rx="3" fill="#${e.color}" opacity="${i&&p.seen.includes(t)?.89:.56}"/>`;return i?`<g data-go="${i(e.name,e.entry[0],-e.entry[1])}">${a}<text x="${n+r/2}" y="${s+o/2+2}">${r<25?e.id:e.name}</text></g>`:a}).join("")}function W1(i,e){return i.stops.filter(([t,,n])=>n&&ae(t)<=192).map(([t,,n,s])=>`<circle ${e?`data-go="${i.layer?e("M1  \u6F6E\u95E8  Quay",26.5,32):e(Dd(i,n,s),t,s)}"`:""} cx="${t}" cy="${s}" r="${e?2.8:5}" fill="white" stroke="#244e48" stroke-width="${e?1:2}"/>`).join("")}function X1(){let i=p.goal;i&&!(p.mask&4)&&Vt.some(([e,t,n],s)=>kr[s]?.policyC&&(i.name===e||i.x===t&&i.z===n))&&(p.goal=null,ul=[],Dn=!1)}X1();var tu=mt("minimap"),pl=mt("miniOpen"),Yh=mt("miniToggle"),sl=mt("miniZoom"),Fh=mt("miniInfo"),hS=Di.map((i,e)=>`<path fill="none" stroke="${["#228476","#e78443","#436284","#913a66"][e]}" stroke-width="2.6" stroke-opacity=".75" stroke-dasharray="${e===3?"5 3":""}" d="${["M-148 0H170","M174 40H23V44H174","M19 70L42 96","M-32 48H32"][e]}"/>`).join(""),uS=G1.map(({place:i,x:e,z:t,w:n,h:s})=>{let r=i.name.length>5?i.name.slice(0,4):i.name;return`<text class="mm-zone" x="${(e+n/2).toFixed(1)}" y="${(t+s/2+3).toFixed(1)}">${r}</text>`}).join("")+'<text class="mm-river" x="-118" y="86">\u767D\u6C99\u6CB3</text><text class="mm-river" x="118" y="86">\u767D\u6C99\u6CB3</text>';function To(i){let e=Vt.find(([t])=>t.includes(i));return e?[e[1],e[2]]:null}var fS=[["\u52A8\u7269\u56ED\xB7\u5357",ml,gl,"#3e9b5c"],["\u52A8\u7269\u56ED\xB7\u5317",sd,rd,"#2f8254"],["16\u53F7",-145,-22,"#d85d3f"],["\u591C\u5E02",...To("\u4E07\u8BED\u665A\u5E02")||[137,-26],"#df8630"],["\u65E7\u4E66\u5C4B",...To("\u65E7\u4E66\u5C4B")||[-130,-108],"#8d5837"],["\u56FE\u4E66\u9986",...To("\u56FE\u4E66\u9986")||[61,-118],"#40718a"],["\u8BCA\u6240",...To("\u8BCA\u6240")||[119,149],"#c64c5d"],["\u7248\u753B\u5BA4",...To("\u7248\u753B\u5BA4")||[-139,-94],"#7e5194"],["\u5496\u5561",...To("\u5357\u98CE\u5496\u5561")||[-130,-25],"#2f7872"],["M1\u5730\u94C1",26.5,32,"#913a66"],["\u767D\u6C99\u6E21",19,70,"#3a6ea5"]],dS=fS.map(([i,e,t,n])=>`<g transform="translate(${e} ${t})"><circle r="4.6" fill="${n}" stroke="#fff" stroke-width="1.6"/><text class="mm-lm" y="-7.5">${i}</text></g>`).join("");pl.innerHTML=`<svg id="miniSvg" viewBox="-196 -196 392 368" aria-hidden="true">
  <g id="miniBase">${V1}${H1()}<rect x="31" y="6.8" width="42" height="27.6" rx="4" fill="#90c772" stroke="#538d47" stroke-width="1.4"/><rect x="31" y="-29.5" width="42" height="19" rx="4" fill="#82bd6a" stroke="#457d42" stroke-width="1.4"/></g>
  <g id="miniRoutes">${hS}</g>
  <g id="miniPolicy" stroke-linecap="round">
    <path id="miniGate" d="M-146 -39h14" stroke-width="7"/>
    <path id="miniBridge" d="M-10 67v32" stroke="#fff7cd" stroke-width="7"/>
  </g>
  <g id="miniStops">${Di.map(i=>W1(i)).join("")}</g>
  <g id="miniHomes" fill="#ffca43" stroke="#815120" stroke-width="1.5">
    ${Vt.map(([,i,e],t)=>`<circle data-home="${t}" cx="${i}" cy="${e}" r="3.4"/>`).join("")}
  </g>
  <g id="miniLabels">${uS}</g>
  <g id="miniLandmarks">${dS}</g>
  <g id="miniPeople" fill="#245e58" stroke="#ffffec" stroke-width="1.6">
    ${ls.map(i=>`<circle r="4.2"><title>${Un(i.id)}</title></circle>`).join("")}
  </g>
  <g id="miniGoal" fill="#a33566" stroke="white" stroke-width="2.4">
    <circle r="8.5" fill="none" stroke="#a33566" stroke-width="4"/>
    <path d="M0 -11L8.5 7.5L0 4L-8.5 7.5Z"/>
  </g>
  <g id="miniPlayer">
    <path d="M0 0L-21 -32Q0 -44 21 -32Z" fill="#d4432f" fill-opacity=".42" stroke="#fff4dc" stroke-width="1.8"/>
    <circle r="6.8" fill="#d4432f" stroke="#fff" stroke-width="3"/>
  </g>
</svg>`;var pS=mt("miniSvg"),mS=[...mt("miniPeople").children],il=-1;function rs(i,e,t){i.getAttribute(e)!==String(t)&&i.setAttribute(e,t)}function $o(){let i=p.inRoom||!!p.layer||Tt||vn||hd.hidden||!!ni;if(tu.hidden!==i&&(tu.hidden=i),i)return;pl.hidden===p.miniMap&&(pl.hidden=!p.miniMap),sl.hidden===p.miniMap&&(sl.hidden=!p.miniMap),Fh.hidden===p.miniMap&&(Fh.hidden=!p.miniMap),rs(Yh,"aria-expanded",p.miniMap);let e=p.miniMap?"\u6536\u8D77":"\u5C0F\u5730\u56FE";Yh.textContent!==e&&(Yh.textContent=e);let t=p.miniZoom?"\u5168\u57CE":"\u653E\u5927";if(sl.textContent!==t&&(sl.textContent=t),pl.classList.toggle("full",!p.miniZoom),!p.miniMap)return;il!==p.mask&&(il=p.mask,rs(mt("miniGate"),"stroke",il&1?"#268868":"#aa4832"),rs(mt("miniBridge"),"display",il&2?"inline":"none"),rs(mt("miniHomes").children[7],"display",il&4?"inline":"none"));let n=(E,v)=>`translate(${E.toFixed(2)} ${v.toFixed(2)})`;for(let E of ls){let{x:v,z:b}=E.o.position;rs(mS[E.id],"transform",n(v,b))}let{x:s,z:r}=Je||p,o=-196,a=-196,c=392,l=368;p.miniZoom&&(c=l=152,o=Pn(s-76,-196,196-c),a=Pn(r-76,-196,172-l)),rs(pS,"viewBox",`${o.toFixed(1)} ${a.toFixed(1)} ${c} ${l}`),rs(mt("miniPlayer"),"transform",n(s,r)+` rotate(${-Wd*180/ye})`);let h=p.goal,u=s>=29&&s<=75&&r>=5&&r<=37,f=s>=29&&s<=75&&r>=-31&&r<=-9,d=(u?"\u67DA\u706F\u52A8\u7269\u56ED \xB7 \u5357\u56ED":f?"\u67DA\u706F\u52A8\u7269\u56ED \xB7 \u5317\u56ED":Xo[Ai(s,r)])+(h?` \u2192 ${h.name} ${Math.round(gt(h.x-s,h.z-r))}m`:"");Fh.textContent!==d&&(Fh.textContent=d);let g=mt("miniGoal");if(rs(g,"display",h?"inline":"none"),!h)return;let _=p.miniZoom?10:12,m=o+_,x=o+c-_,y=a+_,S=a+l-_,M=h.x<m||h.x>x||h.z<y||h.z>S;rs(g.firstElementChild,"display",M?"none":"inline"),rs(g.lastElementChild,"display",M?"inline":"none");let A=Tn(h.x-s,r-h.z)*180/ye;rs(g,"transform",M?n(Pn(h.x,m,x),Pn(h.z,y,S))+` rotate(${A})`:n(h.x,h.z))}for(let i of["pointerdown","pointerup","click"])tu.addEventListener(i,e=>e.stopPropagation());tu.addEventListener("keydown",i=>{(i.code==="Space"||i.code==="Enter")&&i.stopPropagation()});pl.onclick=nu;Yh.onclick=()=>{p.miniMap=!p.miniMap,$o(),Sn()};sl.onclick=()=>{p.miniZoom=!p.miniZoom,$o(),Sn()};function nu(){let i=Je?.x??(p.inRoom?Vt[p.roomId][1]:p.x),e=Je?.z??(p.inRoom?Vt[p.roomId][2]:p.z),t=[],n=p.goal,s=(c,l,h)=>(t.push([c,l,h]),t.length-1),r=(c,l,h)=>'<button data-go="'+s(c,l,h)+'">'+c+"</button>",o='<svg viewBox="-196 -196 392 368" class="atlas">'+V1+H1(s);for(let[c,l]of Di.entries())o+='<path fill="none" stroke="'+["#228476","#e78443","#436284","#913a66"][c]+'" stroke-width="2.3" d="'+["M-148 0H170","M174 40H23V44H174","M19 70L42 96","M-32 48H32"][c]+'"/>',o+=W1(l,s);let a=Vt.map(([c,l,h],u)=>kr[u]?.policyC&&!(p.mask&4)?"":(o+='<circle data-go="'+s(c,l,h)+'" cx="'+l+'" cy="'+h+'" r="2.3" fill="#ffce53" stroke="#61473c"/>',r(c,l,h))).join("");n&&(o+='<circle cx="'+n.x+'" cy="'+n.z+'" r="6" fill="none" stroke="#af3134" stroke-width="2"/>'),o+='<circle cx="'+i+'" cy="'+e+'" r="4" fill="#e44c37" stroke="white" stroke-width="1.8"/></svg>',Zo("\u4EBA\u95F4\u70DF\u706B\u3000"+p.seen.length+" / 23","<p>"+Xo[Ai(i,e)]+"\u3000\xB7\u3000\u7EA2\u70B9\u662F\u4F60\uFF0C\u767D\u70B9\u662F\u8F66\u7AD9\uFF0C\u91D1\u70B9\u53EF\u5165\u5185\u3002\u9009\u5730\u70B9\u540E\u53EF\u8DDF\u8D70\u3002"+(n?"\u76EE\u6807\u3000"+n.name:"")+"</p>"+o+'<h3>\u{1F43E} \u67DA\u706F\u7ACB\u4F53\u52A8\u7269\u56ED\uFF08\u5357\u5317\u53CC\u56ED \xB7 18 \u4F19\u4F34\uFF09</h3><div class="tiles">'+r("\u{1F333} \u5357\u56ED\u4E3B\u95E8 \xB7 \u8349\u539F\u4E0E\u6C34\u6CFD",52,35.4)+r("\u{1F38B} \u5317\u56ED\u4E3B\u95E8 \xB7 \u7AF9\u6797\u4E0E\u5947\u73CD",52,-9.8)+r("\u{1F418} \u8E29\u8E29\u80CC\uFF08\u4E9A\u6D32\u8C61\uFF09",...Vs("caicaibei"))+r("\u{1F992} \u9AD8\u9AD8\uFF08\u957F\u9888\u9E7F\u9AD8\u53F0\uFF09",...Vs("gaogao"))+r("\u{1F437} \u732A\u76AE\uFF08\u81EA\u7531\u5C0F\u732A\uFF09",...Vs("zhupi"))+r("\u{1F43C} \u56E2\u56E2\uFF08\u4E2D\u56FD\u5927\u718A\u732B\uFF09",...Vs("tuantuan"))+r("\u{1F1F2}\u{1F1EC} \u6761\u6761\uFF08\u73AF\u5C3E\u72D0\u7334\uFF09",...Vs("tiaotiao"))+r("\u{1F1F3}\u{1F1FF} \u6BDB\u7315\u7334\uFF08\u5947\u5F02\u9E1F\uFF09",...Vs("kiwi"))+r("\u{1F1E6}\u{1F1FA} \u5E73\u5E73\uFF08\u9E2D\u5634\u517D\uFF09",...Vs("pingping"))+r("\u{1F1E6}\u{1F1F6} \u6447\u6447\u6643\u6643\uFF08\u51B0\u5CA9\u4F01\u9E45\uFF09",...Vs("penguins"))+'<button id="openFauna">\u{1F4D6} \u6253\u5F00\u5168\u90E8 18 \u79CD\u751F\u7269\u624B\u8D26</button></div><details><summary>\u8857\u574A\u5C0F\u4E8B \xB7 '+Object.keys(p.visitedStalls).length+' / 23</summary><div class="tiles">'+$i.map(([c,l,h])=>r(h,c,l)).join("")+'</div></details><h3>\u9AD8\u4F4E\u8857</h3><div class="tiles">'+r("\u6652\u84DD\u5ECA\u897F\u9636",-13,-148)+r("\u6652\u84DD\u5ECA\u4E1C\u68AF",4,-151)+r("\u65E7\u8F68\u9AD8\u53F0",-160,-155)+'</div><h3>\u7535\u8F66 \xB7 \u5DF4\u58EB \xB7 \u6E21\u8239 \xB7 \u5730\u4E0B</h3><div class="tiles">'+Di.map(c=>c.layer?"":c.stops.filter(l=>l[2]).map(l=>r(Dd(c,l[2],l[3]),l[0],l[3])).join("")).join("")+Wo.filter(c=>!c.i).map(c=>r(c.label,c.x,c.z)).join("")+'</div><h3>\u95E8\u724C\u548C\u65E5\u5E38</h3><div class="tiles">'+a+r("\u4E95\u5DF7\u82B1\u5E8A",-145,-49)+r("\u7EA2\u90AE\u7B52",-141,-22)+r("\u67DA\u5B50\u6811",-145,-54)+r("\u8857\u8FB9\u82B1\u644A",40,-10)+r("\u591C\u5E02",125,-31)+r("\u6478\u6478\u67DA\u76AE",-147,-20)+r("\u5750\u5728\u6811\u4E0B",58.5,35.8)+r("\u897F\u57E0 \xB7 \u8239\u5DE5\u7076",-146,38)+'</div><h3>\u6563\u6B65\u7B7E</h3><div class="tiles">'+Pm.map(([c],l)=>'<button data-tour="'+l+'">'+c+"</button>").join("")+'</div><h3>\u5341\u6237\u5C45\u6C11 \xB7 \u6B64\u523B</h3><div class="tiles">'+ls.map(c=>r(Un(c.id),c.o.position.x,c.o.position.z)).join("")+"</div>"),Kn.scrollTop=0,mt("openFauna")&&(mt("openFauna").onclick=zr),Kn.querySelectorAll("[data-tour]").forEach(c=>c.onclick=()=>{let[l,h]=Pm[+c.dataset.tour];Nt(l,"\u6309\u987A\u5E8F\u9009\u4E00\u7AD9\uFF0C\u6216\u6311\u559C\u6B22\u7684\u5730\u65B9\u5F00\u59CB\u3002",h.map(u=>{let f=wi.places[u];return[(p.seen.includes(u)?"\u2713 ":"")+f.name,()=>Fr(f.name,f.entry[0],-f.entry[1],!0)]}))}),Kn.querySelectorAll("[data-go]").forEach(c=>c.onclick=()=>{let l=t[+c.dataset.go];Nt(l[0],lM(...l)+"<p>\u76F4\u7EBF "+Math.round(gt(l[1]-i,l[2]-e))+" \u7C73\u3002\u5730\u9762\u6B65\u884C\u53EF\u81EA\u52A8\u8DDF\u8D70\uFF0C\u6309\u65B9\u5411\u952E\u8F6C\u52A8\u955C\u5934\u3002</p>",[["\u6807\u8BB0\u65B9\u5411",()=>Fr(...l)],["\u8DDF\u8D70\u81F3\u9644\u8FD1",()=>Fr(...l,!0)],["\u8857\u533A\u6863\u6848",()=>Go(Ai(l[1],l[2]))]])})}function Go(i){let e=wi.places[i],t=e.routes[p.mask],n=[["A \u4E95\u5DF7\u5F00\u95E8","\u6DF1\u591C\u7A7F\u884C\u7F29\u77ED\u8DEF\u7A0B\uFF0C\u4E5F\u4F1A\u5E26\u6765\u566A\u58F0\u3002"],["B \u767D\u6C99\u6B65\u6865","\u7A7F\u8D8A\u539F\u672C\u79C1\u7528\u7684\u5CB8\u7EBF\uFF0C\u6539\u53D8\u4E24\u5CB8\u53EF\u8FBE\u6027\u3002"],["C \u4E07\u8BED\u66F4\u65B0","\u9646\u5C9A\u642C\u5165\u5E02\u573A\u65C1\uFF0C\u6708\u652F\u51FA\u589E\u52A0 130 C\u3002"]];Zo(e.name+"  /  \u57CE\u5E02\u672D\u8BB0","<p>"+k1[i]+"</p><p>\u865A\u6784\u5B9E\u9A8C \xB7 \u539F\u89C4\u5212\u53F0\u8D26\uFF0C\u5E74\u4EE3 "+e.year+"\u3002\u5730\u5757 "+e.land+" \u33A1\u3000\u697C\u9762 "+e.gfa+" \u33A1\u3000\u8986\u76D6 "+e.bcr+"%\u3000\u5BB9\u79EF\u7387 "+e.far+"\u3000\u4F4F\u5B85 "+e.units+"\u3000\u5C97\u4F4D "+(e.jobs??"\u672A\u8BA1")+"\u3000\u8DDD\u897F\u57E0\u88C5\u5378\u53E3\uFF08\u76F4\u7EBF m\uFF09 "+e.truck+"</p><p>\u7AD9\u53E3 "+t.metro+" m\u3000\u8BCA\u6240 "+t.clinic+" m\u3000\u516C\u56ED "+t.park+" m</p><h3>\u653F\u7B56\u5B9E\u9A8C \xB7 \u53EF\u7EC4\u5408</h3>"+fr(n.map(([s],r)=>(p.mask&1<<r?"\u2713 ":"")+s),"policy")+"<p>"+n.map(([,s])=>s).join(" ")+"</p><h3>\u5341\u6237\u6708\u8D26 \xB7 C</h3><table><tr><th>\u6237</th><th>\u33A1</th><th>\u6536\u5165</th><th>\u79DF\u91D1</th><th>\u7ED3\u4F59</th><th>\u901A\u52E4 min</th></tr>"+Jn.map(s=>{let r=s.versions[p.mask];return"<tr>"+[s.name,r.area,s.wage,r.rent,r.balance,r.minutes].map(o=>"<td>"+o+"</td>").join("")+"</tr>"}).join("")+'</table><p>\u7ED3\u4F59\u6263\u9664\u79DF\u91D1\u3001\u5FC5\u8981\u652F\u51FA\u548C\u4EA4\u901A\u3002\u5B9E\u9A8C\u4F1A\u6309\u5DEE\u989D\u8C03\u6574\u94B1\u5305\uFF0C\u4FDD\u7559\u4E2A\u4EBA\u6D88\u8D39\u3002</p><h3>1935 \u2192 1985 \u2192 2026</h3><p>\u6C34\u8FD0\u548C\u7EBA\u7EC7\u50AC\u751F\u5DE5\u4EBA\u8857\u5DF7\uFF0C\u5317\u4FA7\u677F\u697C\u548C\u5B66\u6821\u968F\u4EBA\u53E3\u589E\u957F\u3002\u6E2F\u53E3\u9010\u6B65\u8F6C\u5411\u5546\u52A1\uFF0C\u4ED3\u5E93\u548C\u4F4E\u79DF\u5DE5\u4F4D\u9762\u4E34\u66F4\u65B0\u3002X \u67E5\u770B\u5730\u4E0A\u5730\u4E0B\u5256\u9762\u3002</p><div class="tiles">'+wi.places.map((s,r)=>'<button data-place="'+r+'">'+s.name+"</button>").join("")+"</div>"),dr("policy",s=>{if(Je||p.inRoom||Ot||p.layer||ae(p.z-83)<16||An({x:-139,z:-39})<4)return Nt("\u8BF7\u5148\u8D70\u5230\u5730\u9762\u5B89\u5168\u5904","\u8FC7\u6865\u3001\u4E58\u8F66\u3001\u5165\u5BA4\u548C\u95E8\u4E0B\u4E0D\u80FD\u5207\u6362\u3002");let r=p.mask;p.mask^=1<<s,X1(),$o(),Jn.forEach((o,a)=>p.wallet[a]+=o.versions[p.mask].balance-o.versions[r].balance),Dn=!1,ui=!0,Sn(),Go(i)}),Kn.querySelectorAll("[data-place]").forEach(s=>s.onclick=()=>Go(+s.dataset.place)),Kn.scrollTop=0,mt("openFauna")&&(mt("openFauna").onclick=zr)}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
