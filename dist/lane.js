(()=>{var S0=0,zu=1,b0=2;var vr=1,w0=2,co=3,nr=0,li=1,fs=2,Mr=0,ho=1,ku=2,Gu=3,Vu=4,T0=5;var Sr=100,A0=101,E0=102,R0=103,C0=104,I0=200,P0=201,L0=202,N0=203,Hu=204,Wu=205,D0=206,U0=207,F0=208,O0=209,B0=210,z0=211,k0=212,G0=213,V0=214,kl=0,Gl=1,Vl=2,Zr=3,Hl=4,Wl=5,Xl=6,ql=7,Tc=0,H0=1,W0=2,ds=0,Xu=1,qu=2,Yu=3,Zu=4,Ju=5,Ku=6,ju=7;var $u=300,br=301,uo=302,Ac=303,Ec=304,Yl=1e3,ss=1001,Zl=1002,zn=1003,X0=1004;var La=1005;var ri=1006,Rc=1007;var Us=1008;var pi=1009,Qu=1010,ef=1011,fo=1012,Cc=1013,Ji=1014,Pi=1015,Ki=1016,Ic=1017,Pc=1018,wr=1020,tf=35902,nf=35899,sf=1021,rf=1022,ji=1023,Is=1026,Fs=1027,Lc=1028,Nc=1029,ir=1030,Dc=1031;var Uc=1033,Na=33776,Da=33777,Ua=33778,Fa=33779,Fc=35840,Oc=35841,Bc=35842,zc=35843,kc=36196,Gc=37492,Vc=37496,Hc=37488,Wc=37489,Oa=37490,Xc=37491,qc=37808,Yc=37809,Zc=37810,Jc=37811,Kc=37812,jc=37813,$c=37814,Qc=37815,eh=37816,th=37817,nh=37818,ih=37819,sh=37820,rh=37821,oh=36492,ah=36494,lh=36495,ch=36283,hh=36284,Ba=36285,uh=36286;var jo=2300,Jl=2301,Bl=2302,Eu=2303,Ru=2400,Cu=2401,Iu=2402;var q0=3200;var fh=0,Y0=1,Os="",si="srgb",$o="srgb-linear",Qo="linear",Wt="srgb";var zl=7680;var Z0=519,J0=512,K0=513,j0=514,of=515,$0=516,Q0=517,af=518,lf=519,ep=35044,cf=35048;var hf="300 es",Ci=2e3,Jr=2001;function C1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function I1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tp(){let i=ea("canvas");return i.style.display="block",i}var Gd={},Kr=null;function uf(...i){let e="THREE."+i.shift();Kr?Kr("log",e,...i):console.log(e,...i)}function np(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function st(...i){i=np(i);let e="THREE."+i.shift();if(Kr)Kr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ct(...i){i=np(i);let e="THREE."+i.shift();if(Kr)Kr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Zo(...i){let e=i.join(" ");e in Gd||(Gd[e]=!0,st(...i))}function ip(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var sp={[kl]:kl,[Vl]:Xl,[Hl]:Hl,[Zr]:Wl,[Gl]:Gl,[Xl]:Vl,[ql]:ql,[Wl]:Zr},rs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tu=Math.PI/180,Kl=180/Math.PI;function po(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jn[i&255]+jn[i>>8&255]+jn[i>>16&255]+jn[i>>24&255]+"-"+jn[e&255]+jn[e>>8&255]+"-"+jn[e>>16&15|64]+jn[e>>24&255]+"-"+jn[t&63|128]+jn[t>>8&255]+"-"+jn[t>>16&255]+jn[t>>24&255]+jn[n&255]+jn[n>>8&255]+jn[n>>16&255]+jn[n>>24&255]).toLowerCase()}function Rt(i,e,t){return Math.max(e,Math.min(t,i))}function P1(i,e){return(i%e+e)%e}function nu(i,e,t){return(1-t)*i+t*e}function rp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ff(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function L1(i,e){if(e.constructor===Float32Array)return i;let t=ff(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function N1(i,e){if(e.constructor===Float32Array)return i;let t=ff(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ee=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},os=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(h!==_||c!==f||l!==d||u!==p){let m=c*f+l*d+u*p+h*_;m<0&&(f=-f,d=-d,p=-p,_=-_,m=-m);let x=1-a;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);x=Math.sin(x*y)/S,a=Math.sin(a*y)/S,c=c*x+f*a,l=l*x+d*a,u=u*x+p*a,h=h*x+_*a}else{c=c*x+f*a,l=l*x+d*a,u=u*x+p*a,h=h*x+_*a;let y=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=y,l*=y,u*=y,h*=y}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+u*h+c*d-l*f,e[t+1]=c*p+u*f+l*h-a*d,e[t+2]=l*p+u*d+a*f-c*h,e[t+3]=u*p-a*h-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h+f*d*p;break;case"YZX":this._x=f*u*h+l*d*p,this._y=l*d*h+f*u*p,this._z=l*u*p-f*d*h,this._w=l*u*h-f*d*p;break;case"XZY":this._x=f*u*h-l*d*p,this._y=l*d*h-f*u*p,this._z=l*u*p+f*d*h,this._w=l*u*h+f*d*p;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>h){let d=2*Math.sqrt(1+n-a-h);this._w=(u-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>h){let d=2*Math.sqrt(1+a-n-h);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+u)/d}else{let d=2*Math.sqrt(1+h-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return iu.copy(this).projectOnVector(e),this.sub(iu)}reflect(e){return this.sub(iu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},iu=new z,Vd=new os,ht=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],p=n[8],_=s[0],m=s[3],x=s[6],y=s[1],S=s[4],M=s[7],A=s[2],E=s[5],v=s[8];return r[0]=o*_+a*y+c*A,r[3]=o*m+a*S+c*E,r[6]=o*x+a*M+c*v,r[1]=l*_+u*y+h*A,r[4]=l*m+u*S+h*E,r[7]=l*x+u*M+h*v,r[2]=f*_+d*y+p*A,r[5]=f*m+d*S+p*E,r[8]=f*x+d*M+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,d=l*r-o*c,p=t*h+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=h*_,e[1]=(s*l-u*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(u*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return Zo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(su.makeScale(e,t)),this}rotate(e){return Zo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(su.makeRotation(-e)),this}translate(e,t){return Zo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(su.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},su=new ht,Hd=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wd=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function D1(){let i={enabled:!0,workingColorSpace:$o,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Wt&&(s.r=Cs(s.r),s.g=Cs(s.g),s.b=Cs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Wt&&(s.r=Yr(s.r),s.g=Yr(s.g),s.b=Yr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Os?Qo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[$o]:{primaries:e,whitePoint:n,transfer:Qo,toXYZ:Hd,fromXYZ:Wd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:e,whitePoint:n,transfer:Wt,toXYZ:Hd,fromXYZ:Wd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),i}var Dt=D1();function Cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Yr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nr,jl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Nr===void 0&&(Nr=ea("canvas")),Nr.width=e.width,Nr.height=e.height;let s=Nr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ea("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Cs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Cs(t[n]/255)*255):t[n]=Cs(t[n]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},U1=0,jr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=po(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ru(s[o].image)):r.push(ru(s[o]))}else r=ru(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ru(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?jl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}var F1=0,ou=new z,oi=class i extends rs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ss,s=ss,r=ri,o=Us,a=ji,c=pi,l=i.DEFAULT_ANISOTROPY,u=Os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:F1++}),this.uuid=po(),this.name="",this.source=new jr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ou).x}get height(){return this.source.getSize(ou).y}get depth(){return this.source.getSize(ou).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$u)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yl:e.x=e.x-Math.floor(e.x);break;case ss:e.x=e.x<0?0:1;break;case Zl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yl:e.y=e.y-Math.floor(e.y);break;case ss:e.y=e.y<0?0:1;break;case Zl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};oi.DEFAULT_IMAGE=null;oi.DEFAULT_MAPPING=$u;oi.DEFAULT_ANISOTROPY=1;var on=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],p=c[9],_=c[2],m=c[6],x=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,M=(d+1)/2,A=(x+1)/2,E=(u+f)/4,v=(h+_)/4,T=(p+m)/4;return S>M&&S>A?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=v/n):M>A?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=E/s,r=T/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=v/r,s=T/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(h-_)/y,this.z=(f-u)/y,this.w=Math.acos((l+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this.w=Rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this.w=Rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$l=class extends rs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new on(0,0,e,t),this.scissorTest=!1,this.viewport=new on(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new oi({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new jr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends $l{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ta=class extends oi{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ql=class extends oi{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=zn,this.minFilter=zn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var zt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,u,h,f,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,d,p,_,m)}set(e,t,n,s,r,o,a,c,l,u,h,f,d,p,_,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=c,x[2]=l,x[6]=u,x[10]=h,x[14]=f,x[3]=d,x[7]=p,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Dr.setFromMatrixColumn(e,0).length(),r=1/Dr.setFromMatrixColumn(e,1).length(),o=1/Dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,_=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=d+p*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,d=c*h,p=l*u,_=l*h;t[0]=f+_*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,d=c*h,p=l*u,_=l*h;t[0]=f-_*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,_=a*h;t[0]=c*u,t[4]=p*l-d,t[8]=f*l+_,t[1]=c*h,t[5]=_*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*u,t[4]=_-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=d*h+p,t[10]=f-_*h}else if(e.order==="XZY"){let f=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+_,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(O1,e,B1)}lookAt(e,t,n){let s=this.elements;return _i.subVectors(e,t),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),Ys.crossVectors(n,_i),Ys.lengthSq()===0&&(Math.abs(n.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),Ys.crossVectors(n,_i)),Ys.normalize(),dl.crossVectors(_i,Ys),s[0]=Ys.x,s[4]=dl.x,s[8]=_i.x,s[1]=Ys.y,s[5]=dl.y,s[9]=_i.y,s[2]=Ys.z,s[6]=dl.z,s[10]=_i.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],p=n[2],_=n[6],m=n[10],x=n[14],y=n[3],S=n[7],M=n[11],A=n[15],E=s[0],v=s[4],T=s[8],U=s[12],P=s[1],R=s[5],O=s[9],X=s[13],N=s[2],k=s[6],K=s[10],W=s[14],he=s[3],j=s[7],re=s[11],le=s[15];return r[0]=o*E+a*P+c*N+l*he,r[4]=o*v+a*R+c*k+l*j,r[8]=o*T+a*O+c*K+l*re,r[12]=o*U+a*X+c*W+l*le,r[1]=u*E+h*P+f*N+d*he,r[5]=u*v+h*R+f*k+d*j,r[9]=u*T+h*O+f*K+d*re,r[13]=u*U+h*X+f*W+d*le,r[2]=p*E+_*P+m*N+x*he,r[6]=p*v+_*R+m*k+x*j,r[10]=p*T+_*O+m*K+x*re,r[14]=p*U+_*X+m*W+x*le,r[3]=y*E+S*P+M*N+A*he,r[7]=y*v+S*R+M*k+A*j,r[11]=y*T+S*O+M*K+A*re,r[15]=y*U+S*X+M*W+A*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],_=e[7],m=e[11],x=e[15],y=c*d-l*f,S=a*d-l*h,M=a*f-c*h,A=o*d-l*u,E=o*f-c*u,v=o*h-a*u;return t*(_*y-m*S+x*M)-n*(p*y-m*A+x*E)+s*(p*S-_*A+x*v)-r*(p*M-_*E+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],u=e[10];return t*(o*u-a*l)-n*(r*u-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],_=e[13],m=e[14],x=e[15],y=t*a-n*o,S=t*c-s*o,M=t*l-r*o,A=n*c-s*a,E=n*l-r*a,v=s*l-r*c,T=u*_-h*p,U=u*m-f*p,P=u*x-d*p,R=h*m-f*_,O=h*x-d*_,X=f*x-d*m,N=y*X-S*O+M*R+A*P-E*U+v*T;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/N;return e[0]=(a*X-c*O+l*R)*k,e[1]=(s*O-n*X-r*R)*k,e[2]=(_*v-m*E+x*A)*k,e[3]=(f*E-h*v-d*A)*k,e[4]=(c*P-o*X-l*U)*k,e[5]=(t*X-s*P+r*U)*k,e[6]=(m*M-p*v-x*S)*k,e[7]=(u*v-f*M+d*S)*k,e[8]=(o*O-a*P+l*T)*k,e[9]=(n*P-t*O-r*T)*k,e[10]=(p*E-_*M+x*y)*k,e[11]=(h*M-u*E-d*y)*k,e[12]=(a*U-o*R-c*T)*k,e[13]=(t*R-n*U+s*T)*k,e[14]=(_*S-p*A-m*y)*k,e[15]=(u*A-h*S+f*y)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,d=r*u,p=r*h,_=o*u,m=o*h,x=a*h,y=c*l,S=c*u,M=c*h,A=n.x,E=n.y,v=n.z;return s[0]=(1-(_+x))*A,s[1]=(d+M)*A,s[2]=(p-S)*A,s[3]=0,s[4]=(d-M)*E,s[5]=(1-(f+x))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(p+S)*v,s[9]=(m-y)*v,s[10]=(1-(f+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Dr.set(s[0],s[1],s[2]).length(),a=Dr.set(s[4],s[5],s[6]).length(),c=Dr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Xi.copy(this);let l=1/o,u=1/a,h=1/c;return Xi.elements[0]*=l,Xi.elements[1]*=l,Xi.elements[2]*=l,Xi.elements[4]*=u,Xi.elements[5]*=u,Xi.elements[6]*=u,Xi.elements[8]*=h,Xi.elements[9]*=h,Xi.elements[10]*=h,t.setFromRotationMatrix(Xi),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Ci,c=!1){let l=this.elements,u=2*r/(t-e),h=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===Ci)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Jr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ci,c=!1){let l=this.elements,u=2/(t-e),h=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===Ci)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Jr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=h,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Dr=new z,Xi=new zt,O1=new z(0,0,0),B1=new z(1,1,1),Ys=new z,dl=new z,_i=new z,Xd=new zt,qd=new os,Ps=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Rt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Rt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Xd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return qd.setFromEuler(this),this.setFromQuaternion(qd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ps.DEFAULT_ORDER="XYZ";var na=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},z1=0,Yd=new z,Ur=new os,bs=new zt,pl=new z,ko=new z,k1=new z,G1=new os,Zd=new z(1,0,0),Jd=new z(0,1,0),Kd=new z(0,0,1),jd={type:"added"},V1={type:"removed"},Fr={type:"childadded",child:null},au={type:"childremoved",child:null},qn=class i extends rs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:z1++}),this.uuid=po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Ps,n=new os,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new zt},normalMatrix:{value:new ht}}),this.matrix=new zt,this.matrixWorld=new zt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.multiply(Ur),this}rotateOnWorldAxis(e,t){return Ur.setFromAxisAngle(e,t),this.quaternion.premultiply(Ur),this}rotateX(e){return this.rotateOnAxis(Zd,e)}rotateY(e){return this.rotateOnAxis(Jd,e)}rotateZ(e){return this.rotateOnAxis(Kd,e)}translateOnAxis(e,t){return Yd.copy(e).applyQuaternion(this.quaternion),this.position.add(Yd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zd,e)}translateY(e){return this.translateOnAxis(Jd,e)}translateZ(e){return this.translateOnAxis(Kd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pl.copy(e):pl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bs.lookAt(ko,pl,this.up):bs.lookAt(pl,ko,this.up),this.quaternion.setFromRotationMatrix(bs),s&&(bs.extractRotation(s.matrixWorld),Ur.setFromRotationMatrix(bs),this.quaternion.premultiply(Ur.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jd),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(V1),au.child=e,this.dispatchEvent(au),au.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bs.multiply(e.parent.matrixWorld)),e.applyMatrix4(bs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jd),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,e,k1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ko,G1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};qn.DEFAULT_UP=new z(0,1,0);qn.DEFAULT_MATRIX_AUTO_UPDATE=!0;qn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rs=class extends qn{constructor(){super(),this.isGroup=!0,this.type="Group"}},H1={type:"move"},$r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rs,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rs,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rs,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),x=this._getHandJoint(l,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(H1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rs;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},op={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zs={h:0,s:0,l:0},ml={h:0,s:0,l:0};function lu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var mt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=si){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Dt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Dt.workingColorSpace){if(e=P1(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=lu(o,r,e+1/3),this.g=lu(o,r,e),this.b=lu(o,r,e-1/3)}return Dt.colorSpaceToWorking(this,s),this}setStyle(e,t=si){function n(r){r!==void 0&&parseFloat(r)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=si){let n=op[e.toLowerCase()];return n!==void 0?this.setHex(n,t):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cs(e.r),this.g=Cs(e.g),this.b=Cs(e.b),this}copyLinearToSRGB(e){return this.r=Yr(e.r),this.g=Yr(e.g),this.b=Yr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=si){return Dt.workingToColorSpace($n.copy(this),e),Math.round(Rt($n.r*255,0,255))*65536+Math.round(Rt($n.g*255,0,255))*256+Math.round(Rt($n.b*255,0,255))}getHexString(e=si){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace($n.copy(this),t);let n=$n.r,s=$n.g,r=$n.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace($n.copy(this),t),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e=si){Dt.workingToColorSpace($n.copy(this),e);let t=$n.r,n=$n.g,s=$n.b;return e!==si?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zs),this.setHSL(Zs.h+e,Zs.s+t,Zs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zs),e.getHSL(ml);let n=nu(Zs.h,ml.h,t),s=nu(Zs.s,ml.s,t),r=nu(Zs.l,ml.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new mt;mt.NAMES=op;var ia=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new mt(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var sa=class extends qn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ps,this.environmentIntensity=1,this.environmentRotation=new Ps,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qi=new z,ws=new z,cu=new z,Ts=new z,Or=new z,Br=new z,$d=new z,hu=new z,uu=new z,fu=new z,du=new on,pu=new on,mu=new on,$s=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),qi.subVectors(e,t),s.cross(qi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){qi.subVectors(s,t),ws.subVectors(n,t),cu.subVectors(e,t);let o=qi.dot(qi),a=qi.dot(ws),c=qi.dot(cu),l=ws.dot(ws),u=ws.dot(cu),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,d=(l*c-a*u)*f,p=(o*u-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,Ts)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ts.x),c.addScaledVector(o,Ts.y),c.addScaledVector(a,Ts.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return du.setScalar(0),pu.setScalar(0),mu.setScalar(0),du.fromBufferAttribute(e,t),pu.fromBufferAttribute(e,n),mu.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(du,r.x),o.addScaledVector(pu,r.y),o.addScaledVector(mu,r.z),o}static isFrontFacing(e,t,n,s){return qi.subVectors(n,t),ws.subVectors(e,t),qi.cross(ws).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qi.subVectors(this.c,this.b),ws.subVectors(this.a,this.b),qi.cross(ws).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Or.subVectors(s,n),Br.subVectors(r,n),hu.subVectors(e,n);let c=Or.dot(hu),l=Br.dot(hu);if(c<=0&&l<=0)return t.copy(n);uu.subVectors(e,s);let u=Or.dot(uu),h=Br.dot(uu);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0&&c-u>0)return o=c/(c-u),t.copy(n).addScaledVector(Or,o);fu.subVectors(e,r);let d=Or.dot(fu),p=Br.dot(fu);if(p>=0&&d<=p)return t.copy(r);let _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Br,a);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return $d.subVectors(r,s),a=(h-u)/(h-u+(d-p)),t.copy(s).addScaledVector($d,a);let x=1/(m+_+f);return o=_*x,a=f*x,t.copy(n).addScaledVector(Or,o).addScaledVector(Br,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},as=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Yi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Yi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Yi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Yi):Yi.fromBufferAttribute(r,o),Yi.applyMatrix4(e.matrixWorld),this.expandByPoint(Yi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gl.copy(n.boundingBox)),gl.applyMatrix4(e.matrixWorld),this.union(gl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Yi),Yi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Go),xl.subVectors(this.max,Go),zr.subVectors(e.a,Go),kr.subVectors(e.b,Go),Gr.subVectors(e.c,Go),Js.subVectors(kr,zr),Ks.subVectors(Gr,kr),pr.subVectors(zr,Gr);let t=[0,-Js.z,Js.y,0,-Ks.z,Ks.y,0,-pr.z,pr.y,Js.z,0,-Js.x,Ks.z,0,-Ks.x,pr.z,0,-pr.x,-Js.y,Js.x,0,-Ks.y,Ks.x,0,-pr.y,pr.x,0];return!gu(t,zr,kr,Gr,xl)||(t=[1,0,0,0,1,0,0,0,1],!gu(t,zr,kr,Gr,xl))?!1:(_l.crossVectors(Js,Ks),t=[_l.x,_l.y,_l.z],gu(t,zr,kr,Gr,xl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Yi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(As[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),As[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),As[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),As[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),As[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),As[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),As[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),As[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(As),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},As=[new z,new z,new z,new z,new z,new z,new z,new z],Yi=new z,gl=new as,zr=new z,kr=new z,Gr=new z,Js=new z,Ks=new z,pr=new z,Go=new z,xl=new z,_l=new z,mr=new z;function gu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){mr.fromArray(i,r);let a=s.x*Math.abs(mr.x)+s.y*Math.abs(mr.y)+s.z*Math.abs(mr.z),c=e.dot(mr),l=t.dot(mr),u=n.dot(mr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Cn=new z,yl=new Ee,W1=0,Mi=class extends rs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:W1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ep,this.updateRanges=[],this.gpuType=Pi,this.version=0,this._normalizationScale=e!==void 0?ff(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)yl.fromBufferAttribute(this,t),yl.applyMatrix3(e),this.setXY(t,yl.x,yl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix3(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyMatrix4(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.applyNormalMatrix(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cn.fromBufferAttribute(this,t),Cn.transformDirection(e),this.setXYZ(t,Cn.x,Cn.y,Cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):L1(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):N1(e,this.array)}};var ra=class extends Mi{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var oa=class extends Mi{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Xt=class extends Mi{constructor(e,t,n){super(new Float32Array(e),t,n)}},X1=new as,Vo=new z,xu=new z,Zi=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):X1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vo.subVectors(e,this.center);let t=Vo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Vo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vo.copy(e.center).add(xu)),this.expandByPoint(Vo.copy(e.center).sub(xu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},q1=0,Ri=new zt,_u=new qn,Vr=new z,yi=new as,Ho=new as,Bn=new z,Yn=class i extends rs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(C1(e)?oa:ra)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ri.makeRotationFromQuaternion(e),this.applyMatrix4(Ri),this}rotateX(e){return Ri.makeRotationX(e),this.applyMatrix4(Ri),this}rotateY(e){return Ri.makeRotationY(e),this.applyMatrix4(Ri),this}rotateZ(e){return Ri.makeRotationZ(e),this.applyMatrix4(Ri),this}translate(e,t,n){return Ri.makeTranslation(e,t,n),this.applyMatrix4(Ri),this}scale(e,t,n){return Ri.makeScale(e,t,n),this.applyMatrix4(Ri),this}lookAt(e){return _u.lookAt(e),_u.updateMatrix(),this.applyMatrix4(_u.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];yi.setFromBufferAttribute(r),this.morphTargetsRelative?(Bn.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint(Bn),Bn.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(Bn)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(yi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Ho.setFromBufferAttribute(a),this.morphTargetsRelative?(Bn.addVectors(yi.min,Ho.min),yi.expandByPoint(Bn),Bn.addVectors(yi.max,Ho.max),yi.expandByPoint(Bn)):(yi.expandByPoint(Ho.min),yi.expandByPoint(Ho.max))}yi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Bn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)Bn.fromBufferAttribute(a,l),c&&(Vr.fromBufferAttribute(e,l),Bn.add(Vr)),s=Math.max(s,n.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Mi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let U=0;U<n.count;U++)a[U]=new z,c[U]=new z;let u=new z,h=new z,f=new z,d=new Ee,p=new Ee,_=new Ee,m=new z,x=new z;function y(U,P,R){l[U]=l[P]=l[R]=1,u.fromBufferAttribute(n,U),h.fromBufferAttribute(n,P),f.fromBufferAttribute(n,R),d.fromBufferAttribute(r,U),p.fromBufferAttribute(r,P),_.fromBufferAttribute(r,R),h.sub(u),f.sub(u),p.sub(d),_.sub(d);let O=1/(p.x*_.y-_.x*p.y);isFinite(O)&&(m.copy(h).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(O),x.copy(f).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(O),a[U].add(m),a[P].add(m),a[R].add(m),c[U].add(x),c[P].add(x),c[R].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let U=0,P=S.length;U<P;++U){let R=S[U],O=R.start,X=R.count;for(let N=O,k=O+X;N<k;N+=3)y(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new z,A=new z,E=new z,v=new z;function T(U){E.fromBufferAttribute(s,U),v.copy(E);let P=a[U];M.copy(P),M.sub(E.multiplyScalar(E.dot(P))).normalize(),A.crossVectors(v,P);let O=A.dot(c[U])<0?-1:1;o.setXYZW(U,M.x,M.y,M.z,O)}for(let U=0,P=n.count;U<P;++U)l[U]&&T(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Mi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,u=new z,h=new z;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bn.fromBufferAttribute(e,t),Bn.normalize(),e.setXYZ(t,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),d=0,p=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*u;for(let x=0;x<u;x++)f[p++]=l[d++]}return new Mi(f,u,h)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let d=l[h];u.push(d.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yu=new z,Y1=new z,Z1=new ht,vi=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=yu.subVectors(n,t).cross(Y1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(yu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Z1.getNormalMatrix(e),s=this.coplanarPoint(yu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},J1=0,Ls=class extends rs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:J1++}),this.uuid=po(),this.name="",this.type="Material",this.blending=ho,this.side=nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hu,this.blendDst=Wu,this.blendEquation=Sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Zr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Z0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zl,this.stencilZFail=zl,this.stencilZPass=zl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){st(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new vi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Es=new z,vu=new z,vl=new z,Ml=new z,aa=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Es)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Es.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Es.copy(this.origin).addScaledVector(this.direction,t),Es.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){vu.copy(e).add(t).multiplyScalar(.5),vl.copy(t).sub(e).normalize(),Ml.copy(this.origin).sub(vu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(vl),a=Ml.dot(this.direction),c=-Ml.dot(vl),l=Ml.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*c-a,f=o*a-c,p=r*u,h>=0)if(f>=-p)if(f<=p){let _=1/u;h*=_,f*=_,d=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;else f<=-p?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=p?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(vu).addScaledVector(vl,f),d}intersectSphere(e,t){if(e.radius<0)return null;Es.subVectors(e.center,this.origin);let n=Es.dot(this.direction),s=Es.dot(Es)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Es)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,x=n.x-o.x,y=n.y-o.y,S=n.z-o.z,M=Math.abs(c),A=Math.abs(l),E=Math.abs(u),v,T,U,P,R,O,X,N,k,K,W,he;if(M>=A&&M>=E?(U=c,O=h,k=p,he=x,c>=0?(v=l,T=u,P=f,R=d,X=_,N=m,K=y,W=S):(v=u,T=l,P=d,R=f,X=m,N=_,K=S,W=y)):A>=E?(U=l,O=f,k=_,he=y,l>=0?(v=u,T=c,P=d,R=h,X=m,N=p,K=S,W=x):(v=c,T=u,P=h,R=d,X=p,N=m,K=x,W=S)):(U=u,O=d,k=m,he=S,u>=0?(v=c,T=l,P=h,R=f,X=p,N=_,K=x,W=y):(v=l,T=c,P=f,R=h,X=_,N=p,K=y,W=x)),U===0)return null;let j=v/U,re=T/U,le=1/U,Ie=P-j*O,Ze=R-re*O,$=X-j*k,Ae=N-re*k,Ge=K-j*he,tt=W-re*he,Pe=Ge*Ae-tt*$,nt=Ie*tt-Ze*Ge,ln=$*Ze-Ae*Ie;if(s){if(Pe<0||nt<0||ln<0)return null}else if((Pe<0||nt<0||ln<0)&&(Pe>0||nt>0||ln>0))return null;let rt=Pe+nt+ln;if(rt===0)return null;let St=le*(Pe*O+nt*k+ln*he);return(rt>0?St<0:St>0)?null:this.at(St/rt,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ls=class extends Ls{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ps,this.combine=Tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qd=new zt,gr=new aa,Sl=new Zi,e0=new z,bl=new z,wl=new z,Tl=new z,Mu=new z,Al=new z,t0=new z,El=new z,Qn=class extends qn{constructor(e=new Yn,t=new ls){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Al.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(Mu.fromBufferAttribute(h,e),o?Al.addScaledVector(Mu,u):Al.addScaledVector(Mu.sub(t),u))}t.add(Al)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(r),gr.copy(e.ray).recast(e.near),!(Sl.containsPoint(gr.origin)===!1&&(gr.intersectSphere(Sl,e0)===null||gr.origin.distanceToSquared(e0)>(e.far-e.near)**2))&&(Qd.copy(r).invert(),gr.copy(e.ray).applyMatrix4(Qd),!(n.boundingBox!==null&&gr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,gr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],x=o[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,A=S;M<A;M+=3){let E=a.getX(M),v=a.getX(M+1),T=a.getX(M+2);s=Rl(this,x,e,n,l,u,h,E,v,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,x=_;m<x;m+=3){let y=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);s=Rl(this,o,e,n,l,u,h,y,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],x=o[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let M=y,A=S;M<A;M+=3){let E=M,v=M+1,T=M+2;s=Rl(this,x,e,n,l,u,h,E,v,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=p,x=_;m<x;m+=3){let y=m,S=m+1,M=m+2;s=Rl(this,o,e,n,l,u,h,y,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function K1(i,e,t,n,s,r,o,a){let c;if(e.side===li?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===nr,a),c===null)return null;El.copy(a),El.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(El);return l<t.near||l>t.far?null:{distance:l,point:El.clone(),object:i}}function Rl(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,bl),i.getVertexPosition(c,wl),i.getVertexPosition(l,Tl);let u=K1(i,e,t,n,bl,wl,Tl,t0);if(u){let h=new z;$s.getBarycoord(t0,bl,wl,Tl,h),s&&(u.uv=$s.getInterpolatedAttribute(s,a,c,l,h,new Ee)),r&&(u.uv1=$s.getInterpolatedAttribute(r,a,c,l,h,new Ee)),o&&(u.normal=$s.getInterpolatedAttribute(o,a,c,l,h,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new z,materialIndex:0};$s.getNormal(bl,wl,Tl,f.normal),u.face=f,u.barycoord=h}return u}var la=class extends oi{constructor(e=null,t=1,n=1,s,r,o,a,c,l=zn,u=zn,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ca=class extends Mi{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Hr=new zt,n0=new zt,Cl=[],i0=new as,j1=new zt,Wo=new Qn,Xo=new Zi,Qr=class extends Qn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ca(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,j1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new as),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hr),i0.copy(e.boundingBox).applyMatrix4(Hr),this.boundingBox.union(i0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Hr),Xo.copy(e.boundingSphere).applyMatrix4(Hr),this.boundingSphere.union(Xo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Wo.geometry=this.geometry,Wo.material=this.material,Wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(n),e.ray.intersectsSphere(Xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Hr),n0.multiplyMatrices(n,Hr),Wo.matrixWorld=n0,Wo.raycast(e,Cl);for(let o=0,a=Cl.length;o<a;o++){let c=Cl[o];c.instanceId=r,c.object=this,t.push(c)}Cl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ca(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new la(new Float32Array(s*this.count),s,this.count,Lc,Pi));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xr=new Zi,$1=new Ee(.5,.5),Il=new z,cs=class{constructor(e=new vi,t=new vi,n=new vi,s=new vi,r=new vi,o=new vi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ci,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],u=r[4],h=r[5],f=r[6],d=r[7],p=r[8],_=r[9],m=r[10],x=r[11],y=r[12],S=r[13],M=r[14],A=r[15];if(s[0].setComponents(l-o,d-u,x-p,A-y).normalize(),s[1].setComponents(l+o,d+u,x+p,A+y).normalize(),s[2].setComponents(l+a,d+h,x+_,A+S).normalize(),s[3].setComponents(l-a,d-h,x-_,A-S).normalize(),n)s[4].setComponents(c,f,m,M).normalize(),s[5].setComponents(l-c,d-f,x-m,A-M).normalize();else if(s[4].setComponents(l-c,d-f,x-m,A-M).normalize(),t===Ci)s[5].setComponents(l+c,d+f,x+m,A+M).normalize();else if(t===Jr)s[5].setComponents(c,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xr)}intersectsSprite(e){xr.center.set(0,0,0);let t=$1.distanceTo(e.center);return xr.radius=.7071067811865476+t,xr.applyMatrix4(e.matrixWorld),this.intersectsSphere(xr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Il.x=s.normal.x>0?e.max.x:e.min.x,Il.y=s.normal.y>0?e.max.y:e.min.y,Il.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Il)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},s0=new zt,ec=class i{constructor(){this.coordinateSystem=Ci,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];s0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new cs),n[s].setFromProjectionMatrix(s0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new cs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var eo=class extends Ls{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tc=new z,nc=new z,r0=new zt,qo=new aa,Pl=new Zi,Su=new z,o0=new z,ic=class extends qn{constructor(e=new Yn,t=new eo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)tc.fromBufferAttribute(t,s-1),nc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=tc.distanceTo(nc);e.setAttribute("lineDistance",new Xt(n,1))}else st("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pl.copy(n.boundingSphere),Pl.applyMatrix4(s),Pl.radius+=r,e.ray.intersectsSphere(Pl)===!1)return;r0.copy(s).invert(),qo.copy(e.ray).applyMatrix4(r0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=l){let x=u.getX(_),y=u.getX(_+1),S=Ll(this,e,qo,c,x,y,_);S&&t.push(S)}if(this.isLineLoop){let _=u.getX(p-1),m=u.getX(d),x=Ll(this,e,qo,c,_,m,p-1);x&&t.push(x)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=l){let x=Ll(this,e,qo,c,_,_+1,_);x&&t.push(x)}if(this.isLineLoop){let _=Ll(this,e,qo,c,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ll(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(tc.fromBufferAttribute(a,s),nc.fromBufferAttribute(a,r),t.distanceSqToSegment(tc,nc,Su,o0)>n)return;Su.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Su);if(!(l<e.near||l>e.far))return{distance:l,point:o0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var a0=new z,l0=new z,ha=class extends ic{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)a0.fromBufferAttribute(t,s),l0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+a0.distanceTo(l0);e.setAttribute("lineDistance",new Xt(n,1))}else st("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ua=class extends oi{constructor(e=[],t=br,n,s,r,o,a,c,l,u){super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fa=class extends oi{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ns=class extends oi{constructor(e,t,n=Ji,s,r,o,a=zn,c=zn,l,u=Is,h=1){if(u!==Is&&u!==Fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new jr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},da=class extends Ns{constructor(e,t=Ji,n=br,s,r,o=zn,a=zn,c,l=Is){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,n,s,r,o,a,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},pa=class extends oi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hs=class i extends Yn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(h,2));function p(_,m,x,y,S,M,A,E,v,T,U){let P=M/v,R=A/T,O=M/2,X=A/2,N=E/2,k=v+1,K=T+1,W=0,he=0,j=new z;for(let re=0;re<K;re++){let le=re*R-X;for(let Ie=0;Ie<k;Ie++){let Ze=Ie*P-O;j[_]=Ze*y,j[m]=le*S,j[x]=N,l.push(j.x,j.y,j.z),j[_]=0,j[m]=0,j[x]=E>0?1:-1,u.push(j.x,j.y,j.z),h.push(Ie/v),h.push(1-re/T),W+=1}}for(let re=0;re<T;re++)for(let le=0;le<v;le++){let Ie=f+le+k*re,Ze=f+le+k*(re+1),$=f+(le+1)+k*(re+1),Ae=f+(le+1)+k*re;c.push(Ie,Ze,Ae),c.push(Ze,$,Ae),he+=6}a.addGroup(d,he,U),d+=he,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var to=class i extends Yn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],d=[],p=0,_=[],m=n/2,x=0;y(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(d,2));function y(){let M=new z,A=new z,E=0,v=(t-e)/n;for(let T=0;T<=r;T++){let U=[],P=T/r,R=P*(t-e)+e;for(let O=0;O<=s;O++){let X=O/s,N=X*c+a,k=Math.sin(N),K=Math.cos(N);A.x=R*k,A.y=-P*n+m,A.z=R*K,h.push(A.x,A.y,A.z),M.set(k,v,K).normalize(),f.push(M.x,M.y,M.z),d.push(X,1-P),U.push(p++)}_.push(U)}for(let T=0;T<s;T++)for(let U=0;U<r;U++){let P=_[U][T],R=_[U+1][T],O=_[U+1][T+1],X=_[U][T+1];(e>0||U!==0)&&(u.push(P,R,X),E+=3),(t>0||U!==r-1)&&(u.push(R,O,X),E+=3)}l.addGroup(x,E,0),x+=E}function S(M){let A=p,E=new Ee,v=new z,T=0,U=M===!0?e:t,P=M===!0?1:-1;for(let O=1;O<=s;O++)h.push(0,m*P,0),f.push(0,P,0),d.push(.5,.5),p++;let R=p;for(let O=0;O<=s;O++){let N=O/s*c+a,k=Math.cos(N),K=Math.sin(N);v.x=U*K,v.y=m*P,v.z=U*k,h.push(v.x,v.y,v.z),f.push(0,P,0),E.x=k*.5+.5,E.y=K*.5*P+.5,d.push(E.x,E.y),p++}for(let O=0;O<s;O++){let X=A+O,N=R+O;M===!0?u.push(N,N+1,X):u.push(N+1,N,X),T+=3}l.addGroup(x,T,M===!0?1:2),x+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var sc=class i extends Yn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),u(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new z,M=new z,A=new z;for(let E=0;E<t.length;E+=3)d(t[E+0],S),d(t[E+1],M),d(t[E+2],A),c(S,M,A,y)}function c(y,S,M,A){let E=A+1,v=[];for(let T=0;T<=E;T++){v[T]=[];let U=y.clone().lerp(M,T/E),P=S.clone().lerp(M,T/E),R=E-T;for(let O=0;O<=R;O++)O===0&&T===E?v[T][O]=U:v[T][O]=U.clone().lerp(P,O/R)}for(let T=0;T<E;T++)for(let U=0;U<2*(E-T)-1;U++){let P=Math.floor(U/2);U%2===0?(f(v[T][P+1]),f(v[T+1][P]),f(v[T][P])):(f(v[T][P+1]),f(v[T+1][P+1]),f(v[T+1][P]))}}function l(y){let S=new z;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(y),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function u(){let y=new z;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let M=m(y)/2/Math.PI+.5,A=x(y)/Math.PI+.5;o.push(M,1-A)}p(),h()}function h(){for(let y=0;y<o.length;y+=6){let S=o[y+0],M=o[y+2],A=o[y+4],E=Math.max(S,M,A),v=Math.min(S,M,A);E>.9&&v<.1&&(S<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,S){let M=y*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function p(){let y=new z,S=new z,M=new z,A=new z,E=new Ee,v=new Ee,T=new Ee;for(let U=0,P=0;U<r.length;U+=9,P+=6){y.set(r[U+0],r[U+1],r[U+2]),S.set(r[U+3],r[U+4],r[U+5]),M.set(r[U+6],r[U+7],r[U+8]),E.set(o[P+0],o[P+1]),v.set(o[P+2],o[P+3]),T.set(o[P+4],o[P+5]),A.copy(y).add(S).add(M).divideScalar(3);let R=m(A);_(E,P+0,y,R),_(v,P+2,S,R),_(T,P+4,M,R)}}function _(y,S,M,A){A<0&&y.x===1&&(o[S]=y.x-1),M.x===0&&M.z===0&&(o[S]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Si=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){st("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let u=n[s],f=n[s+1]-u,d=(o-u)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ee:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],o=[],a=new z,c=new zt;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,u=Math.abs(s[0].x),h=Math.abs(s[0].y),f=Math.abs(s[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Rt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Rt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},no=class extends Si{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*u-d*h+this.aX,l=f*h+d*u+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rc=class extends no{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function df(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,u,h){let f=(o-r)/l-(a-r)/(l+u)+(a-o)/u,d=(a-o)/u-(c-o)/(u+h)+(c-a)/h;f*=u,d*=u,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var c0=new z,h0=new z,bu=new df,wu=new df,Tu=new df,oc=class extends Si{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,u;this.closed||a>0?l=s[(a-1)%r]:(h0.subVectors(s[0],s[1]).add(s[0]),l=h0);let h=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?u=s[(a+2)%r]:(c0.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=c0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),bu.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,p,_,m),wu.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,p,_,m),Tu.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,p,_,m)}else this.curveType==="catmullrom"&&(bu.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),wu.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),Tu.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(bu.calc(c),wu.calc(c),Tu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function u0(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function Q1(i,e){let t=1-i;return t*t*e}function eg(i,e){return 2*(1-i)*i*e}function tg(i,e){return i*i*e}function Jo(i,e,t,n){return Q1(i,e)+eg(i,t)+tg(i,n)}function ng(i,e){let t=1-i;return t*t*t*e}function ig(i,e){let t=1-i;return 3*t*t*i*e}function sg(i,e){return 3*(1-i)*i*i*e}function rg(i,e){return i*i*i*e}function Ko(i,e,t,n,s){return ng(i,e)+ig(i,t)+sg(i,n)+rg(i,s)}var ma=class extends Si{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ko(e,s.x,r.x,o.x,a.x),Ko(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ac=class extends Si{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ko(e,s.x,r.x,o.x,a.x),Ko(e,s.y,r.y,o.y,a.y),Ko(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ga=class extends Si{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lc=class extends Si{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Si{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Jo(e,s.x,r.x,o.x),Jo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends Si{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Jo(e,s.x,r.x,o.x),Jo(e,s.y,r.y,o.y),Jo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_a=class extends Si{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],u=s[o>s.length-2?s.length-1:o+1],h=s[o>s.length-3?s.length-1:o+2];return n.set(u0(a,c.x,l.x,u.x,h.x),u0(a,c.y,l.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},Pu=Object.freeze({__proto__:null,ArcCurve:rc,CatmullRomCurve3:oc,CubicBezierCurve:ma,CubicBezierCurve3:ac,EllipseCurve:no,LineCurve:ga,LineCurve3:lc,QuadraticBezierCurve:xa,QuadraticBezierCurve3:cc,SplineCurve:_a}),hc=class extends Si{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Pu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ya=class extends hc{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new ga(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new xa(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new ma(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s),new Ee(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new _a(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new no(e,t,n,s,r,o,a,c);if(this.curves.length>0){let h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},io=class extends ya{constructor(e){super(e),this.uuid=po(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ya().fromJSON(s))}return this}};function og(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=ap(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=ug(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let u=a,h=c;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<c&&(c=p),d>u&&(u=d),p>h&&(h=p)}l=Math.max(u-a,h-c),l=l!==0?32767/l:0}return va(r,o,t,a,c,l,0),o}function ap(i,e,t,n,s){let r;if(s===Sg(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=f0(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=f0(o/n|0,i[o],i[o+1],r);return r&&so(r,r.next)&&(Sa(r),r=r.next),r}function yr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(so(t,t.next)||vn(t.prev,t,t.next)===0)){if(Sa(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function va(i,e,t,n,s,r,o){if(!i)return;!o&&r&&gg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?lg(i,n,s,r):ag(i)){e.push(c.i,i.i,l.i),Sa(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=cg(yr(i),e),va(i,e,t,n,s,r,2)):o===2&&hg(i,e,t,n,s,r):va(yr(i),e,t,n,s,r,1);break}}}function ag(i){let e=i.prev,t=i,n=i.next;if(vn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,u=Math.min(s,r,o),h=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&Yo(s,a,r,c,o,l,p.x,p.y)&&vn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function lg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(vn(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,u=s.y,h=r.y,f=o.y,d=Math.min(a,c,l),p=Math.min(u,h,f),_=Math.max(a,c,l),m=Math.max(u,h,f),x=Lu(d,p,e,t,n),y=Lu(_,m,e,t,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=x&&M&&M.z<=y;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&Yo(a,u,c,h,l,f,S.x,S.y)&&vn(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Yo(a,u,c,h,l,f,M.x,M.y)&&vn(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=x;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&Yo(a,u,c,h,l,f,S.x,S.y)&&vn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=y;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Yo(a,u,c,h,l,f,M.x,M.y)&&vn(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function cg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!so(n,s)&&cp(n,t,t.next,s)&&Ma(n,s)&&Ma(s,n)&&(e.push(n.i,t.i,s.i),Sa(t),Sa(t.next),t=i=s),t=t.next}while(t!==i);return yr(t)}function hg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&yg(o,a)){let c=hp(o,a);o=yr(o,o.next),c=yr(c,c.next),va(o,e,t,n,s,r,0),va(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ug(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=ap(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(_g(l))}s.sort(fg);for(let r=0;r<s.length;r++)t=dg(s[r],t);return t}function fg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function dg(i,e){let t=pg(i,e);if(!t)return e;let n=hp(t,i);return yr(n,n.next),yr(t,t.next)}function pg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(so(i,t))return t;do{if(so(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let h=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=n&&h>r&&(r=h,o=t.x<t.next.x?t:t.next,h===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&lp(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let h=Math.abs(s-t.y)/(n-t.x);Ma(t,i)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&mg(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function mg(i,e){return vn(i.prev,i,e.prev)<0&&vn(e.next,i,i.next)<0}function gg(i,e,t,n){let s=i;do s.z===0&&(s.z=Lu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,xg(s)}function xg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Lu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function _g(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function lp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Yo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&lp(i,e,t,n,s,r,o,a)}function yg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!vg(i,e)&&(Ma(i,e)&&Ma(e,i)&&Mg(i,e)&&(vn(i.prev,i,e.prev)||vn(i,e.prev,e))||so(i,e)&&vn(i.prev,i,i.next)>0&&vn(e.prev,e,e.next)>0)}function vn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function so(i,e){return i.x===e.x&&i.y===e.y}function cp(i,e,t,n){let s=Dl(vn(i,e,t)),r=Dl(vn(i,e,n)),o=Dl(vn(t,n,i)),a=Dl(vn(t,n,e));return!!(s!==r&&o!==a||s===0&&Nl(i,t,e)||r===0&&Nl(i,n,e)||o===0&&Nl(t,i,n)||a===0&&Nl(t,e,n))}function Nl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Dl(i){return i>0?1:i<0?-1:0}function vg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&cp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ma(i,e){return vn(i.prev,i,i.next)<0?vn(i,e,i.next)>=0&&vn(i,i.prev,e)>=0:vn(i,e,i.prev)<0||vn(i,i.next,e)<0}function Mg(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function hp(i,e){let t=Nu(i.i,i.x,i.y),n=Nu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function f0(i,e,t,n){let s=Nu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Sa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sg(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Du=class{static triangulate(e,t,n=2){return og(e,t,n)}},_r=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];d0(e),p0(n,e);let o=e.length;t.forEach(d0);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,p0(n,t[c]);let a=Du.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function d0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function p0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ba=class i extends Yn{constructor(e=new io([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:bg,S,M=!1,A,E,v,T;if(x){S=x.getSpacedPoints(u),M=!0,f=!1;let oe=x.isCatmullRomCurve3?x.closed:!1;A=x.computeFrenetFrames(u,oe),E=new z,v=new z,T=new z}f||(m=0,d=0,p=0,_=0);let U=a.extractPoints(l),P=U.shape,R=U.holes;if(!_r.isClockWise(P)){P=P.reverse();for(let oe=0,ye=R.length;oe<ye;oe++){let ge=R[oe];_r.isClockWise(ge)&&(R[oe]=ge.reverse())}}function X(oe){let ge=10000000000000001e-36,ze=oe[0];for(let Re=1;Re<=oe.length;Re++){let pt=Re%oe.length,Je=oe[pt],Et=Je.x-ze.x,Pt=Je.y-ze.y,Gt=Et*Et+Pt*Pt,B=Math.max(Math.abs(Je.x),Math.abs(Je.y),Math.abs(ze.x),Math.abs(ze.y)),En=ge*B*B;if(Gt<=En){oe.splice(pt,1),Re--;continue}ze=Je}}X(P),R.forEach(X);let N=R.length,k=P;for(let oe=0;oe<N;oe++){let ye=R[oe];P=P.concat(ye)}function K(oe,ye,ge){return ye||ct("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(ye,ge)}let W=P.length;function he(oe,ye,ge){let ze,Re,pt,Je=oe.x-ye.x,Et=oe.y-ye.y,Pt=ge.x-oe.x,Gt=ge.y-oe.y,B=Je*Je+Et*Et,En=Je*Gt-Et*Pt;if(Math.abs(En)>Number.EPSILON){let Tt=Math.sqrt(B),Qt=Math.sqrt(Pt*Pt+Gt*Gt),be=ye.x-Et/Tt,wn=ye.y+Je/Tt,it=ge.x-Gt/Qt,ut=ge.y+Pt/Qt,C=((it-be)*Gt-(ut-wn)*Pt)/(Je*Gt-Et*Pt);ze=be+Je*C-oe.x,Re=wn+Et*C-oe.y;let b=ze*ze+Re*Re;if(b<=2)return new Ee(ze,Re);pt=Math.sqrt(b/2)}else{let Tt=!1;Je>Number.EPSILON?Pt>Number.EPSILON&&(Tt=!0):Je<-Number.EPSILON?Pt<-Number.EPSILON&&(Tt=!0):Math.sign(Et)===Math.sign(Gt)&&(Tt=!0),Tt?(ze=-Et,Re=Je,pt=Math.sqrt(B)):(ze=Je,Re=Et,pt=Math.sqrt(B/2))}return new Ee(ze/pt,Re/pt)}let j=[];for(let oe=0,ye=k.length,ge=ye-1,ze=oe+1;oe<ye;oe++,ge++,ze++)ge===ye&&(ge=0),ze===ye&&(ze=0),j[oe]=he(k[oe],k[ge],k[ze]);let re=[],le,Ie=j.concat();for(let oe=0,ye=N;oe<ye;oe++){let ge=R[oe];le=[];for(let ze=0,Re=ge.length,pt=Re-1,Je=ze+1;ze<Re;ze++,pt++,Je++)pt===Re&&(pt=0),Je===Re&&(Je=0),le[ze]=he(ge[ze],ge[pt],ge[Je]);re.push(le),Ie=Ie.concat(le)}let Ze;if(m===0)Ze=_r.triangulateShape(k,R);else{let oe=[],ye=[];for(let ge=0;ge<m;ge++){let ze=ge/m,Re=d*Math.cos(ze*Math.PI/2),pt=p*Math.sin(ze*Math.PI/2)+_;for(let Je=0,Et=k.length;Je<Et;Je++){let Pt=K(k[Je],j[Je],pt);nt(Pt.x,Pt.y,-Re),ze===0&&oe.push(Pt)}for(let Je=0,Et=N;Je<Et;Je++){let Pt=R[Je];le=re[Je];let Gt=[];for(let B=0,En=Pt.length;B<En;B++){let Tt=K(Pt[B],le[B],pt);nt(Tt.x,Tt.y,-Re),ze===0&&Gt.push(Tt)}ze===0&&ye.push(Gt)}}Ze=_r.triangulateShape(oe,ye)}let $=Ze.length,Ae=p+_;for(let oe=0;oe<W;oe++){let ye=f?K(P[oe],Ie[oe],Ae):P[oe];M?(v.copy(A.normals[0]).multiplyScalar(ye.x),E.copy(A.binormals[0]).multiplyScalar(ye.y),T.copy(S[0]).add(v).add(E),nt(T.x,T.y,T.z)):nt(ye.x,ye.y,0)}for(let oe=1;oe<=u;oe++)for(let ye=0;ye<W;ye++){let ge=f?K(P[ye],Ie[ye],Ae):P[ye];M?(v.copy(A.normals[oe]).multiplyScalar(ge.x),E.copy(A.binormals[oe]).multiplyScalar(ge.y),T.copy(S[oe]).add(v).add(E),nt(T.x,T.y,T.z)):nt(ge.x,ge.y,h/u*oe)}for(let oe=m-1;oe>=0;oe--){let ye=oe/m,ge=d*Math.cos(ye*Math.PI/2),ze=p*Math.sin(ye*Math.PI/2)+_;for(let Re=0,pt=k.length;Re<pt;Re++){let Je=K(k[Re],j[Re],ze);nt(Je.x,Je.y,h+ge)}for(let Re=0,pt=R.length;Re<pt;Re++){let Je=R[Re];le=re[Re];for(let Et=0,Pt=Je.length;Et<Pt;Et++){let Gt=K(Je[Et],le[Et],ze);M?nt(Gt.x,Gt.y+S[u-1].y,S[u-1].x+ge):nt(Gt.x,Gt.y,h+ge)}}}Ge(),tt();function Ge(){let oe=s.length/3;if(f){let ye=0,ge=W*ye;for(let ze=0;ze<$;ze++){let Re=Ze[ze];ln(Re[2]+ge,Re[1]+ge,Re[0]+ge)}ye=u+m*2,ge=W*ye;for(let ze=0;ze<$;ze++){let Re=Ze[ze];ln(Re[0]+ge,Re[1]+ge,Re[2]+ge)}}else{for(let ye=0;ye<$;ye++){let ge=Ze[ye];ln(ge[2],ge[1],ge[0])}for(let ye=0;ye<$;ye++){let ge=Ze[ye];ln(ge[0]+W*u,ge[1]+W*u,ge[2]+W*u)}}n.addGroup(oe,s.length/3-oe,0)}function tt(){let oe=s.length/3,ye=0;Pe(k,ye),ye+=k.length;for(let ge=0,ze=R.length;ge<ze;ge++){let Re=R[ge];Pe(Re,ye),ye+=Re.length}n.addGroup(oe,s.length/3-oe,1)}function Pe(oe,ye){let ge=oe.length;for(;--ge>=0;){let ze=ge,Re=ge-1;Re<0&&(Re=oe.length-1);for(let pt=0,Je=u+m*2;pt<Je;pt++){let Et=W*pt,Pt=W*(pt+1),Gt=ye+ze+Et,B=ye+Re+Et,En=ye+Re+Pt,Tt=ye+ze+Pt;rt(Gt,B,En,Tt)}}}function nt(oe,ye,ge){c.push(oe),c.push(ye),c.push(ge)}function ln(oe,ye,ge){St(oe),St(ye),St(ge);let ze=s.length/3,Re=y.generateTopUV(n,s,ze-3,ze-2,ze-1);At(Re[0]),At(Re[1]),At(Re[2])}function rt(oe,ye,ge,ze){St(oe),St(ye),St(ze),St(ye),St(ge),St(ze);let Re=s.length/3,pt=y.generateSideWallUV(n,s,Re-6,Re-3,Re-2,Re-1);At(pt[0]),At(pt[1]),At(pt[3]),At(pt[1]),At(pt[2]),At(pt[3])}function St(oe){s.push(c[oe*3+0]),s.push(c[oe*3+1]),s.push(c[oe*3+2])}function At(oe){r.push(oe.x),r.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return wg(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Pu[s.type]().fromJSON(s)),new i(n,e.options)}},bg={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],u=e[s*3+1];return[new Ee(r,o),new Ee(a,c),new Ee(l,u)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],u=e[n*3+1],h=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ee(o,1-c),new Ee(l,1-h),new Ee(f,1-p),new Ee(_,1-x)]:[new Ee(a,1-c),new Ee(u,1-h),new Ee(d,1-p),new Ee(m,1-x)]}};function wg(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var wa=class i extends sc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var us=class i extends Yn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,d=[],p=[],_=[],m=[];for(let x=0;x<u;x++){let y=x*f-o;for(let S=0;S<l;S++){let M=S*h-r;p.push(M,-y,0),_.push(0,0,1),m.push(S/a),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let y=0;y<a;y++){let S=y+l*x,M=y+l*(x+1),A=y+1+l*(x+1),E=y+1+l*x;d.push(S,M,E),d.push(M,A,E)}this.setIndex(d),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ds=class i extends Yn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,u=[],h=new z,f=new z,d=[],p=[],_=[],m=[];for(let x=0;x<=n;x++){let y=[],S=x/n,M=o+S*a,A=e*Math.cos(M),E=Math.sqrt(e*e-A*A),v=0;x===0&&o===0?v=.5/t:x===n&&c===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){let U=T/t,P=s+U*r;h.x=-E*Math.cos(P),h.y=A,h.z=E*Math.sin(P),p.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),m.push(U+v,1-S),y.push(l++)}u.push(y)}for(let x=0;x<n;x++)for(let y=0;y<t;y++){let S=u[x][y+1],M=u[x][y],A=u[x+1][y],E=u[x+1][y+1];(x!==0||o>0)&&d.push(S,M,E),(x!==n-1||c<Math.PI)&&d.push(M,A,E)}this.setIndex(d),this.setAttribute("position",new Xt(p,3)),this.setAttribute("normal",new Xt(_,3)),this.setAttribute("uv",new Xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ro=class i extends Yn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],u=[],h=[],f=new z,d=new z,p=new z;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let x=0;x<=s;x++){let y=x/s*r;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(x/s),h.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let x=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,S=(s+1)*(_-1)+m,M=(s+1)*_+m;c.push(x,y,M),c.push(y,S,M)}this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(u,3)),this.setAttribute("uv",new Xt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Tr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(m0(s))s.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(m0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ei(i){let e={};for(let t=0;t<i.length;t++){let n=Tr(i[t]);for(let s in n)e[s]=n[s]}return e}function m0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function pf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}var up={clone:Tr,merge:ei},Ag=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Eg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ii=class extends Ls{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ag,this.fragmentShader=Eg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Tr(e.uniforms),this.uniformsGroups=Tg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new mt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new on().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new zt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},uc=class extends Ii{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ta=class extends Ls{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fh,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ps,this.combine=Tc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fc=class extends Ls{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=q0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dc=class extends Ls{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ul(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Qs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pc=class extends Qs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ru,endingEnd:Ru}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Cu:r=e,a=2*t-n;break;case Iu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Cu:o=e,c=2*n-t;break;case Iu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,x=-f*m+2*f*_-f*p,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,S=(-1-d)*m+(1.5+d)*_+.5*p,M=d*m-d*_;for(let A=0;A!==a;++A)r[A]=x*o[u+A]+y*o[l+A]+S*o[c+A]+M*o[h+A];return r}},mc=class extends Qs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},gc=class extends Qs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xc=class extends Qs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(n-t)/(s-t),_=1-p;for(let m=0;m!==a;++m)r[m]=o[l+m]*_+o[c+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let _=o[l+p],m=o[c+p],x=d*f+p*2,y=h[x],S=h[x+1],M=e*f+p*2,A=u[M],E=u[M+1],v=Cg(n,t,y,A,s);r[p]=fp(v,_,S,E,m)}return r}};function fp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Rg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Cg(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=fp(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=Rg(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var bi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wr(t,this.TimeBufferType),this.values=Wr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wr(e.times,Array),values:Wr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ul(e.settings)&&(n.settings={inTangents:Wr(e.settings.inTangents,Array),outTangents:Wr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case jo:t=this.InterpolantFactoryMethodDiscrete;break;case Jl:t=this.InterpolantFactoryMethodLinear;break;case Bl:t=this.InterpolantFactoryMethodSmooth;break;case Eu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return st("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jo;case this.InterpolantFactoryMethodLinear:return Jl;case this.InterpolantFactoryMethodSmooth:return Bl;case this.InterpolantFactoryMethodBezier:return Eu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ul(this.settings)&&(g0(this.settings.inTangents,e),g0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ul(this.settings)&&(x0(this.settings.inTangents,e),x0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){ct("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){ct("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&I1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ct("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Bl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,d=h+n;for(let p=0;p!==n;++p){let _=t[h+p];if(_!==t[f+p]||_!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[h+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ul(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function g0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function x0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}bi.prototype.ValueTypeName="";bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=Jl;var er=class extends bi{constructor(e,t,n){super(e,t,n)}};er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=jo;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}};_c.prototype.ValueTypeName="color";var yc=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}};yc.prototype.ValueTypeName="number";var vc=class extends Qs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)os.slerpFlat(r,0,o,l-a,o,l,c);return r}},Aa=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}};Aa.prototype.ValueTypeName="quaternion";Aa.prototype.InterpolantFactoryMethodSmooth=void 0;var tr=class extends bi{constructor(e,t,n){super(e,t,n)}};tr.prototype.ValueTypeName="string";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=jo;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}};Mc.prototype.ValueTypeName="vector";var Sc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dp=new Sc,bc=class{constructor(e){this.manager=e!==void 0?e:dp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};bc.DEFAULT_MATERIAL_NAME="__DEFAULT";var oo=class extends qn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ea=class extends oo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Au=new zt,_0=new z,y0=new z,Ra=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;_0.setFromMatrixPosition(e.matrixWorld),t.position.copy(_0),y0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(y0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Au.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Au,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Jr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(Au)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Fl=new z,Ol=new os,is=new z,Ca=class extends qn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new zt,this.projectionMatrix=new zt,this.projectionMatrixInverse=new zt,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Fl,Ol,is),is.x===1&&is.y===1&&is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,Ol,is.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Fl,Ol,is),is.x===1&&is.y===1&&is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fl,Ol,is.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},js=new z,v0=new Ee,M0=new Ee,Xn=class extends Ca{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Kl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Kl*2*Math.atan(Math.tan(tu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(js.x,js.y).multiplyScalar(-e/js.z),js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(js.x,js.y).multiplyScalar(-e/js.z)}getViewSize(e,t){return this.getViewBounds(e,v0,M0),t.subVectors(M0,v0)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tu*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Uu=class extends Ra{constructor(){super(new Xn(90,1,.5,500)),this.isPointLightShadow=!0}},Ia=class extends oo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Pa=class extends Ca{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fu=class extends Ra{constructor(){super(new Pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ao=class extends oo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qn.DEFAULT_UP),this.updateMatrix(),this.target=new qn,this.shadow=new Fu}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Xr=-90,qr=1,lo=class extends qn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xn(Xr,qr,e,t);s.layers=this.layers,this.add(s);let r=new Xn(Xr,qr,e,t);r.layers=this.layers,this.add(r);let o=new Xn(Xr,qr,e,t);o.layers=this.layers,this.add(o);let a=new Xn(Xr,qr,e,t);a.layers=this.layers,this.add(a);let c=new Xn(Xr,qr,e,t);c.layers=this.layers,this.add(c);let l=new Xn(Xr,qr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},wc=class extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var mf="\\[\\]\\.:\\/",Ig=new RegExp("["+mf+"]","g"),gf="[^"+mf+"]",Pg="[^"+mf.replace("\\.","")+"]",Lg=/((?:WC+[\/:])*)/.source.replace("WC",gf),Ng=/(WCOD+)?/.source.replace("WCOD",Pg),Dg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gf),Ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gf),Fg=new RegExp("^"+Lg+Ng+Dg+Ug+"$"),Og=["material","materials","bones","map"],Ou=class{constructor(e,t,n){let s=n||cn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},cn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ig,"")}static parseTrackName(e){let t=Fg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Og.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){st("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cn.Composite=Ou;cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};cn.prototype.GetterByBindingType=[cn.prototype._getValue_direct,cn.prototype._getValue_array,cn.prototype._getValue_arrayElement,cn.prototype._getValue_toArray];cn.prototype.SetterByBindingTypeAndVersioning=[[cn.prototype._setValue_direct,cn.prototype._setValue_direct_setNeedsUpdate,cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_array,cn.prototype._setValue_array_setNeedsUpdate,cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_arrayElement,cn.prototype._setValue_arrayElement_setNeedsUpdate,cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_fromArray,cn.prototype._setValue_fromArray_setNeedsUpdate,cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A3=new Float32Array(1);var Bu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function xf(i,e,t,n){let s=Bg(n);switch(t){case sf:return i*e;case Lc:return i*e/s.components*s.byteLength;case Nc:return i*e/s.components*s.byteLength;case ir:return i*e*2/s.components*s.byteLength;case Dc:return i*e*2/s.components*s.byteLength;case rf:return i*e*3/s.components*s.byteLength;case ji:return i*e*4/s.components*s.byteLength;case Uc:return i*e*4/s.components*s.byteLength;case Na:case Da:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ua:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oc:case zc:return Math.max(i,16)*Math.max(e,8)/4;case Fc:case Bc:return Math.max(i,8)*Math.max(e,8)/2;case kc:case Gc:case Hc:case Wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Vc:case Oa:case Xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $c:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case eh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case th:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ih:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case sh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case oh:case ah:case lh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ch:case hh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ba:case uh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Bg(i){switch(i){case pi:case Qu:return{byteLength:1,components:1};case fo:case ef:case Ki:return{byteLength:2,components:1};case Ic:case Pc:return{byteLength:2,components:4};case Ji:case Cc:case Pi:return{byteLength:4,components:1};case tf:case nf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Up(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function kg(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<h.length;d++){let p=h[f],_=h[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,p=h.length;d<p;d++){let _=h[d];i.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Gg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vg=`#ifdef USE_ALPHAHASH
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
#endif`,Hg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yg=`#ifdef USE_AOMAP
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
#endif`,Zg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jg=`#ifdef USE_BATCHING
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
#endif`,Kg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$g=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ex=`#ifdef USE_IRIDESCENCE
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
#endif`,tx=`#ifdef USE_BUMPMAP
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
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hx=`#define PI 3.141592653589793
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
} // validated`,ux=`vec3 transformedNormal = objectNormal;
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
#endif`,fx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,px=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gx="gl_FragColor = linearToOutputTexel( gl_FragColor );",xx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_x=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,vx=`#ifdef USE_ENVMAP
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
#endif`,Mx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sx=`#ifdef USE_ENVMAP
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
#endif`,wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ax=`#ifdef USE_FOG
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
}`,Rx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ix=`varying vec3 vViewPosition;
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
#include <lightprobes_pars_fragment>`,Lx=`#ifdef USE_ENVMAP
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
#endif`,Nx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ux=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fx=`varying vec3 vViewPosition;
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
#endif`,Bx=`uniform sampler2D dfgLUT;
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
}`,zx=`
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
#endif`,kx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kx=`#if defined( USE_POINTS_UV )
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
#endif`,jx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$x=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e_=`#if defined( USE_MORPHCOLORS )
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
#endif`,t_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n_=`#ifdef USE_MORPHTARGETS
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
#endif`,i_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,c_=`#ifdef USE_NORMALMAP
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
#endif`,h_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,f_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,g_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,x_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,__=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,y_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,v_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,M_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T_=`float getShadowMask() {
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
}`,A_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,E_=`#ifdef USE_SKINNING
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
#endif`,R_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C_=`#ifdef USE_SKINNING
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
#endif`,I_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,L_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,N_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,D_=`#ifdef USE_TRANSMISSION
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
#endif`,U_=`#ifdef USE_TRANSMISSION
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
#endif`,F_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,k_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G_=`uniform sampler2D t2D;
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
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`uniform float backgroundBlurriness;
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
}`,W_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q_=`#include <common>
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
}`,Y_=`#if DEPTH_PACKING == 3200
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
}`,Z_=`#define DISTANCE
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
}`,J_=`#define DISTANCE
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
}`,K_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$_=`uniform float scale;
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
}`,Q_=`uniform vec3 diffuse;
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
}`,ey=`#include <common>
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
}`,ty=`uniform vec3 diffuse;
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
}`,ny=`#define LAMBERT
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
}`,iy=`#define LAMBERT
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
}`,sy=`#define MATCAP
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
}`,ry=`#define MATCAP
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
}`,oy=`#define NORMAL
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
}`,ay=`#define NORMAL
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
}`,ly=`#define PHONG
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
}`,cy=`#define PHONG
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
}`,hy=`#define STANDARD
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
}`,uy=`#define STANDARD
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
}`,fy=`#define TOON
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
}`,dy=`#define TOON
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
}`,py=`uniform float size;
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
}`,my=`uniform vec3 diffuse;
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
}`,gy=`#include <common>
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
}`,xy=`uniform vec3 color;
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
}`,_y=`uniform float rotation;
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
}`,yy=`uniform vec3 diffuse;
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
}`,Mt={alphahash_fragment:Gg,alphahash_pars_fragment:Vg,alphamap_fragment:Hg,alphamap_pars_fragment:Wg,alphatest_fragment:Xg,alphatest_pars_fragment:qg,aomap_fragment:Yg,aomap_pars_fragment:Zg,batching_pars_vertex:Jg,batching_vertex:Kg,begin_vertex:jg,beginnormal_vertex:$g,bsdfs:Qg,iridescence_fragment:ex,bumpmap_pars_fragment:tx,clipping_planes_fragment:nx,clipping_planes_pars_fragment:ix,clipping_planes_pars_vertex:sx,clipping_planes_vertex:rx,color_fragment:ox,color_pars_fragment:ax,color_pars_vertex:lx,color_vertex:cx,common:hx,defaultnormal_vertex:ux,displacementmap_pars_vertex:fx,displacementmap_vertex:dx,emissivemap_fragment:px,emissivemap_pars_fragment:mx,colorspace_fragment:gx,colorspace_pars_fragment:xx,envmap_fragment:_x,envmap_common_pars_fragment:yx,envmap_pars_fragment:vx,envmap_pars_vertex:Mx,envmap_physical_pars_fragment:Lx,envmap_vertex:Sx,fog_vertex:bx,fog_pars_vertex:wx,fog_fragment:Tx,fog_pars_fragment:Ax,gradientmap_pars_fragment:Ex,lightmap_pars_fragment:Rx,lights_lambert_fragment:Cx,lights_lambert_pars_fragment:Ix,lights_pars_begin:Px,lights_toon_fragment:Nx,lights_toon_pars_fragment:Dx,lights_phong_fragment:Ux,lights_phong_pars_fragment:Fx,lights_physical_fragment:Ox,lights_physical_pars_fragment:Bx,lights_fragment_begin:zx,lights_fragment_maps:kx,lights_fragment_end:Gx,lightprobes_pars_fragment:Vx,logdepthbuf_fragment:Hx,logdepthbuf_pars_fragment:Wx,logdepthbuf_pars_vertex:Xx,logdepthbuf_vertex:qx,map_fragment:Yx,map_pars_fragment:Zx,map_particle_fragment:Jx,map_particle_pars_fragment:Kx,metalnessmap_fragment:jx,metalnessmap_pars_fragment:$x,morphinstance_vertex:Qx,morphcolor_vertex:e_,morphnormal_vertex:t_,morphtarget_pars_vertex:n_,morphtarget_vertex:i_,normal_fragment_begin:s_,normal_fragment_maps:r_,normal_pars_fragment:o_,normal_pars_vertex:a_,normal_vertex:l_,normalmap_pars_fragment:c_,clearcoat_normal_fragment_begin:h_,clearcoat_normal_fragment_maps:u_,clearcoat_pars_fragment:f_,iridescence_pars_fragment:d_,opaque_fragment:p_,packing:m_,premultiplied_alpha_fragment:g_,project_vertex:x_,dithering_fragment:__,dithering_pars_fragment:y_,roughnessmap_fragment:v_,roughnessmap_pars_fragment:M_,shadowmap_pars_fragment:S_,shadowmap_pars_vertex:b_,shadowmap_vertex:w_,shadowmask_pars_fragment:T_,skinbase_vertex:A_,skinning_pars_vertex:E_,skinning_vertex:R_,skinnormal_vertex:C_,specularmap_fragment:I_,specularmap_pars_fragment:P_,tonemapping_fragment:L_,tonemapping_pars_fragment:N_,transmission_fragment:D_,transmission_pars_fragment:U_,uv_pars_fragment:F_,uv_pars_vertex:O_,uv_vertex:B_,worldpos_vertex:z_,background_vert:k_,background_frag:G_,backgroundCube_vert:V_,backgroundCube_frag:H_,cube_vert:W_,cube_frag:X_,depth_vert:q_,depth_frag:Y_,distance_vert:Z_,distance_frag:J_,equirect_vert:K_,equirect_frag:j_,linedashed_vert:$_,linedashed_frag:Q_,meshbasic_vert:ey,meshbasic_frag:ty,meshlambert_vert:ny,meshlambert_frag:iy,meshmatcap_vert:sy,meshmatcap_frag:ry,meshnormal_vert:oy,meshnormal_frag:ay,meshphong_vert:ly,meshphong_frag:cy,meshphysical_vert:hy,meshphysical_frag:uy,meshtoon_vert:fy,meshtoon_frag:dy,points_vert:py,points_frag:my,shadow_vert:gy,shadow_frag:xy,sprite_vert:_y,sprite_frag:yy},Ne={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},ms={basic:{uniforms:ei([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:Mt.meshbasic_vert,fragmentShader:Mt.meshbasic_frag},lambert:{uniforms:ei([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:Mt.meshlambert_vert,fragmentShader:Mt.meshlambert_frag},phong:{uniforms:ei([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphong_vert,fragmentShader:Mt.meshphong_frag},standard:{uniforms:ei([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag},toon:{uniforms:ei([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new mt(0)}}]),vertexShader:Mt.meshtoon_vert,fragmentShader:Mt.meshtoon_frag},matcap:{uniforms:ei([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:Mt.meshmatcap_vert,fragmentShader:Mt.meshmatcap_frag},points:{uniforms:ei([Ne.points,Ne.fog]),vertexShader:Mt.points_vert,fragmentShader:Mt.points_frag},dashed:{uniforms:ei([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Mt.linedashed_vert,fragmentShader:Mt.linedashed_frag},depth:{uniforms:ei([Ne.common,Ne.displacementmap]),vertexShader:Mt.depth_vert,fragmentShader:Mt.depth_frag},normal:{uniforms:ei([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:Mt.meshnormal_vert,fragmentShader:Mt.meshnormal_frag},sprite:{uniforms:ei([Ne.sprite,Ne.fog]),vertexShader:Mt.sprite_vert,fragmentShader:Mt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Mt.background_vert,fragmentShader:Mt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:Mt.backgroundCube_vert,fragmentShader:Mt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Mt.cube_vert,fragmentShader:Mt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Mt.equirect_vert,fragmentShader:Mt.equirect_frag},distance:{uniforms:ei([Ne.common,Ne.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Mt.distance_vert,fragmentShader:Mt.distance_frag},shadow:{uniforms:ei([Ne.lights,Ne.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:Mt.shadow_vert,fragmentShader:Mt.shadow_frag}};ms.physical={uniforms:ei([ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:Mt.meshphysical_vert,fragmentShader:Mt.meshphysical_frag};var dh={r:0,b:0,g:0},vy=new zt,Fp=new ht;Fp.set(-1,0,0,0,1,0,0,0,1);function My(i,e,t,n,s,r){let o=new mt(0),a=s===!0?0:1,c,l,u=null,h=0,f=null;function d(y){let S=y.isScene===!0?y.background:null;if(S&&S.isTexture){let M=y.backgroundBlurriness>0;S=e.get(S,M)}return S}function p(y){let S=!1,M=d(y);M===null?m(o,a):M&&M.isColor&&(m(M,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,S){let M=d(S);M&&M.isCubeTexture?(l===void 0&&(l=new Qn(new hs(1,1,1),new Ii({name:"BackgroundCubeMaterial",uniforms:Tr(ms.backgroundCube.uniforms),vertexShader:ms.backgroundCube.vertexShader,fragmentShader:ms.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=M,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(vy.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Fp),l.material.toneMapped=Dt.getTransfer(M.colorSpace)!==Wt,(u!==M||h!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Qn(new us(2,2),new Ii({name:"BackgroundMaterial",uniforms:Tr(ms.background.uniforms),vertexShader:ms.background.vertexShader,fragmentShader:ms.background.fragmentShader,side:nr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Dt.getTransfer(M.colorSpace)!==Wt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||h!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,h=M.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,S){y.getRGB(dh,pf(i)),t.buffers.color.setClear(dh.r,dh.g,dh.b,S,r)}function x(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:_,dispose:x}}function Sy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(R,O,X,N,k){let K=!1,W=h(R,N,X,O);r!==W&&(r=W,l(r.object)),K=d(R,N,X,k),K&&p(R,N,X,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,M(R,O,X,N),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function l(R){return i.bindVertexArray(R)}function u(R){return i.deleteVertexArray(R)}function h(R,O,X,N){let k=N.wireframe===!0,K=n[O.id];K===void 0&&(K={},n[O.id]=K);let W=R.isInstancedMesh===!0?R.id:0,he=K[W];he===void 0&&(he={},K[W]=he);let j=he[X.id];j===void 0&&(j={},he[X.id]=j);let re=j[k];return re===void 0&&(re=f(c()),j[k]=re),re}function f(R){let O=[],X=[],N=[];for(let k=0;k<t;k++)O[k]=0,X[k]=0,N[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:X,attributeDivisors:N,object:R,attributes:{},index:null}}function d(R,O,X,N){let k=r.attributes,K=O.attributes,W=0,he=X.getAttributes();for(let j in he)if(he[j].location>=0){let le=k[j],Ie=K[j];if(Ie===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(Ie=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(Ie=R.instanceColor)),le===void 0||le.attribute!==Ie||Ie&&le.data!==Ie.data)return!0;W++}return r.attributesNum!==W||r.index!==N}function p(R,O,X,N){let k={},K=O.attributes,W=0,he=X.getAttributes();for(let j in he)if(he[j].location>=0){let le=K[j];le===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(le=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(le=R.instanceColor));let Ie={};Ie.attribute=le,le&&le.data&&(Ie.data=le.data),k[j]=Ie,W++}r.attributes=k,r.attributesNum=W,r.index=N}function _(){let R=r.newAttributes;for(let O=0,X=R.length;O<X;O++)R[O]=0}function m(R){x(R,0)}function x(R,O){let X=r.newAttributes,N=r.enabledAttributes,k=r.attributeDivisors;X[R]=1,N[R]===0&&(i.enableVertexAttribArray(R),N[R]=1),k[R]!==O&&(i.vertexAttribDivisor(R,O),k[R]=O)}function y(){let R=r.newAttributes,O=r.enabledAttributes;for(let X=0,N=O.length;X<N;X++)O[X]!==R[X]&&(i.disableVertexAttribArray(X),O[X]=0)}function S(R,O,X,N,k,K,W){W===!0?i.vertexAttribIPointer(R,O,X,k,K):i.vertexAttribPointer(R,O,X,N,k,K)}function M(R,O,X,N){_();let k=N.attributes,K=X.getAttributes(),W=O.defaultAttributeValues;for(let he in K){let j=K[he];if(j.location>=0){let re=k[he];if(re===void 0&&(he==="instanceMatrix"&&R.instanceMatrix&&(re=R.instanceMatrix),he==="instanceColor"&&R.instanceColor&&(re=R.instanceColor)),re!==void 0){let le=re.normalized,Ie=re.itemSize,Ze=e.get(re);if(Ze===void 0)continue;let $=Ze.buffer,Ae=Ze.type,Ge=Ze.bytesPerElement,tt=Ae===i.INT||Ae===i.UNSIGNED_INT||re.gpuType===Cc;if(re.isInterleavedBufferAttribute){let Pe=re.data,nt=Pe.isInterleavedBuffer===!0?Pe.stride:Pe.itemSize,ln=re.offset;if(Pe.isInstancedInterleavedBuffer||Pe.isInstancedBufferAttribute){for(let rt=0;rt<j.locationSize;rt++)x(j.location+rt,Pe.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let rt=0;rt<j.locationSize;rt++)m(j.location+rt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let rt=0;rt<j.locationSize;rt++)S(j.location+rt,Ie/j.locationSize,Ae,le,nt*Ge,(ln+Ie/j.locationSize*rt)*Ge,tt)}else{if(re.isInstancedBufferAttribute){for(let Pe=0;Pe<j.locationSize;Pe++)x(j.location+Pe,re.meshPerAttribute);R.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Pe=0;Pe<j.locationSize;Pe++)m(j.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Pe=0;Pe<j.locationSize;Pe++)S(j.location+Pe,Ie/j.locationSize,Ae,le,Ie*Ge,Ie/j.locationSize*Pe*Ge,tt)}}else if(W!==void 0){let le=W[he];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(j.location,le);break;case 3:i.vertexAttrib3fv(j.location,le);break;case 4:i.vertexAttrib4fv(j.location,le);break;default:i.vertexAttrib1fv(j.location,le)}}}}y()}function A(){U();for(let R in n){let O=n[R];for(let X in O){let N=O[X];for(let k in N){let K=N[k];for(let W in K)u(K[W].object),delete K[W];delete N[k]}}delete n[R]}}function E(R){if(n[R.id]===void 0)return;let O=n[R.id];for(let X in O){let N=O[X];for(let k in N){let K=N[k];for(let W in K)u(K[W].object),delete K[W];delete N[k]}}delete n[R.id]}function v(R){for(let O in n){let X=n[O];for(let N in X){let k=X[N];if(k[R.id]===void 0)continue;let K=k[R.id];for(let W in K)u(K[W].object),delete K[W];delete k[R.id]}}}function T(R){for(let O in n){let X=n[O],N=R.isInstancedMesh===!0?R.id:0,k=X[N];if(k!==void 0){for(let K in k){let W=k[K];for(let he in W)u(W[he].object),delete W[he];delete k[K]}delete X[N],Object.keys(X).length===0&&delete n[O]}}}function U(){P(),o=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function by(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function a(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let f=0;for(let d=0;d<u;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function wy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==ji&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let T=v===Ki&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==pi&&v!==Pi&&!T&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(st("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&st("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,maxSamples:A,samples:E}}function Ty(i){let e=this,t=null,n=0,s=!1,r=!1,o=new vi,a=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||n!==0||s;return s=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,x=i.get(h);if(!s||p===null||p.length===0||r&&!m)r?u(null):l();else{let y=r?0:n,S=y*4,M=x.clippingState||null;c.value=M,M=u(p,f,S,d);for(let A=0;A!==S;++A)M[A]=t[A];x.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,d,p){let _=h!==null?h.length:0,m=null;if(_!==0){if(m=c.value,p!==!0||m===null){let x=d+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let S=0,M=d;S!==_;++S,M+=4)o.copy(h[S]).applyMatrix4(y,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var Ga=class extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ua(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hs(5,5,5),r=new Ii({name:"CubemapFromEquirect",uniforms:Tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:li,blending:Mr});r.uniforms.tEquirect.value=t;let o=new Qn(s,r),a=t.minFilter;return t.minFilter===Us&&(t.minFilter=ri),new lo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},pp=256,Ay=3,Ey=20,Op=256,Bp=16,Ry=3,Cy=new z,Iy=new mt,mh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new lo(1,10,null),this._boxMesh=new Qn(new hs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=Cy}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(Iy));let m=new lo(n,s,u);return m.position.copy(a),m.update(c,e),c.autoClear=h,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(pp,rp(e))}_fromTexture(e,t){e.mapping===br||e.mapping===uo?this._setSize(e.image.length===0?pp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=mp(e,!1,!1),n=Math.log2(e)-Ay;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===br||e.mapping===uo?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Py(),this._integrationMaterial=Ly());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Bp);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-Ry)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(Op*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ny());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function mp(i,e,t){return new Ga(i,{minFilter:Us,generateMipmaps:e,type:Ki,colorSpace:$o,depthBuffer:t})}function Va(i,e,t){return new Ii({name:i,uniforms:e,vertexShader:Mt.cube_vert,fragmentShader:t,side:li,blending:Mr,depthTest:!1,depthWrite:!1})}function Py(){return Va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Op}u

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
	`)}function Ly(){return Va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bp}},`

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
	`)}function Ny(){return Va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ey}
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
	`)}function gp(){return Va("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xp(){return Va("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Dy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ac||d===Ec)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new Ga(p.height);return _.fromEquirectangularTexture(i,f),e.set(f,_),f.addEventListener("dispose",l),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Ac||d===Ec,_=d===br||d===uo;if(p||_){let m=t.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new mh(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||_&&y&&c(y)?(n===null&&(n=new mh(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===Ac?f.mapping=br:d===Ec&&(f.mapping=uo),f}function c(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:h}}function Uy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Zo("WebGLRenderer: "+n+" extension not supported."),s}}}function Fy(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function h(p){let _=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let y=_!==null?_.array.length:m.array.length/3-1,S=m.count>=65535?oa:ra,M=new S(Math.ceil(y/3)*6,1),A=M.array;if(_!==null){let v=_.array;x=_.version;for(let T=0,U=0;T<y;T+=3){let P=v[T+0],R=v[T+1],O=v[T+2];A[U++]=P,A[U++]=R,A[U++]=R,A[U++]=O,A[U++]=O,A[U++]=P}}else{x=m.version;for(let v=0,T=0;v<y;v+=3){let U=v+0,P=v+1,R=v+2;A[T++]=U,A[T++]=P,A[T++]=P,A[T++]=R,A[T++]=R,A[T++]=U}}M.version=x;let E=r.get(p);E&&e.remove(E),r.set(p,M)}function f(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&h(p)}else h(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:u,getWireframeAttribute:f,dispose:d}}function Oy(i,e,t){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,f){i.drawElements(n,f,r,h*o),t.update(f,n,1)}function l(h,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,h*o,d),t.update(f,n,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function By(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ct("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function zy(i,e,t){let n=new WeakMap,s=new on;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let U=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",U)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let M=a.attributes.position.count*S,A=1;M>e.maxTextureSize&&(A=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let E=new Float32Array(M*A*4*h),v=new ta(E,M,A,h);v.type=Pi,v.needsUpdate=!0;let T=S*4;for(let P=0;P<h;P++){let R=m[P],O=x[P],X=y[P],N=M*A*4*P;for(let k=0;k<R.count;k++){let K=k*T;d===!0&&(s.fromBufferAttribute(R,k),E[N+K+0]=s.x,E[N+K+1]=s.y,E[N+K+2]=s.z,E[N+K+3]=0),p===!0&&(s.fromBufferAttribute(O,k),E[N+K+4]=s.x,E[N+K+5]=s.y,E[N+K+6]=s.z,E[N+K+7]=0),_===!0&&(s.fromBufferAttribute(X,k),E[N+K+8]=s.x,E[N+K+9]=s.y,E[N+K+10]=s.z,E[N+K+11]=X.itemSize===4?s.w:1)}}f={count:h,texture:v,size:new Ee(M,A)},n.set(a,f),a.addEventListener("dispose",U)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ky(i,e,t,n,s){let r=new WeakMap;function o(l){let u=s.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==u&&(d.update(),r.set(d,u))}return f}function a(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var Gy={[Xu]:"LINEAR_TONE_MAPPING",[qu]:"REINHARD_TONE_MAPPING",[Yu]:"CINEON_TONE_MAPPING",[Zu]:"ACES_FILMIC_TONE_MAPPING",[Ku]:"AGX_TONE_MAPPING",[ju]:"NEUTRAL_TONE_MAPPING",[Ju]:"CUSTOM_TONE_MAPPING"};function Vy(i,e,t,n,s,r){let o=new ai(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,u=new Yn;u.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let h=new uc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Qn(u,h),d=new Pa(-1,1,1,-1,0,1),p=null,_=null,m=!1,x,y=null,S=[],M=!1;this.setSize=function(A,E){o.setSize(A,E),a!==null&&a.setSize(A,E),c!==null&&c.setSize(A,E);for(let v=0;v<S.length;v++){let T=S[v];T.setSize&&T.setSize(A,E)}},this.setEffects=function(A){S=A,M=S.length>0&&S[0].isRenderPass===!0;let E=o.width,v=o.height;S.length>0&&a===null&&(a=new ai(E,v,{type:Ki,depthBuffer:!1,stencilBuffer:!1}),c=new ai(E,v,{type:Ki,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&S.some(U=>U.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&l===null&&(l=new Ns(E,v),r===!0&&(l.format=Fs,l.type=wr)),o.dispose(),o.depthTexture=T?l:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let U=0;U<S.length;U++){let P=S[U];P.setSize&&P.setSize(E,v),T&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(A,E){if(m||A.toneMapping===ds&&S.length===0)return!1;if(y=E,E!==null){let v=E.width,T=E.height;(o.width!==v||o.height!==T)&&this.setSize(v,T)}return M===!1&&A.setRenderTarget(o),x=A.toneMapping,A.toneMapping=ds,!0},this.hasRenderPass=function(){return M},this.end=function(A,E){A.toneMapping=x,m=!0;let v=o,T=a;for(let U=0;U<S.length;U++){let P=S[U];P.enabled!==!1&&(P.render(A,T,v,E),P.needsSwap!==!1&&(v=T,T=T===a?c:a))}if(p!==A.outputColorSpace||_!==A.toneMapping){p=A.outputColorSpace,_=A.toneMapping,h.defines={},Dt.getTransfer(p)===Wt&&(h.defines.SRGB_TRANSFER="");let U=Gy[_];U&&(h.defines[U]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=v.texture,A.setRenderTarget(y),A.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var zp=new oi,kp=new Ns(1,1),Gp=new da(1),Vp=new ta,Hp=new Ql,Wp=new ua,_p=[],yp=[],vp=new Float32Array(16),Mp=new Float32Array(9),Sp=new Float32Array(4);function go(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=_p[s];if(r===void 0&&(r=new Float32Array(s),_p[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function xh(i,e){let t=yp[e];t===void 0&&(t=new Int32Array(e),yp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Hy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;i.uniform2fv(this.addr,e),Ln(t,e)}}function Xy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Pn(t,e))return;i.uniform3fv(this.addr,e),Ln(t,e)}}function qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;i.uniform4fv(this.addr,e),Ln(t,e)}}function Yy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ln(t,e)}else{if(Pn(t,n))return;Sp.set(n),i.uniformMatrix2fv(this.addr,!1,Sp),Ln(t,n)}}function Zy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ln(t,e)}else{if(Pn(t,n))return;Mp.set(n),i.uniformMatrix3fv(this.addr,!1,Mp),Ln(t,n)}}function Jy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ln(t,e)}else{if(Pn(t,n))return;vp.set(n),i.uniformMatrix4fv(this.addr,!1,vp),Ln(t,n)}}function Ky(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function jy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;i.uniform2iv(this.addr,e),Ln(t,e)}}function $y(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;i.uniform3iv(this.addr,e),Ln(t,e)}}function Qy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;i.uniform4iv(this.addr,e),Ln(t,e)}}function e2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function t2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Pn(t,e))return;i.uniform2uiv(this.addr,e),Ln(t,e)}}function n2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Pn(t,e))return;i.uniform3uiv(this.addr,e),Ln(t,e)}}function i2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Pn(t,e))return;i.uniform4uiv(this.addr,e),Ln(t,e)}}function _h(i){return i.version===0&&(i.compareFunction=lf,i.needsUpdate=!0),i}function s2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=_h(kp):r=zp,t.setTexture2D(e||r,s)}function r2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Hp,s)}function o2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=_h(Gp):r=Wp,t.setTextureCube(e||r,s)}function a2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Vp,s)}function l2(i){switch(i){case 5126:return Hy;case 35664:return Wy;case 35665:return Xy;case 35666:return qy;case 35674:return Yy;case 35675:return Zy;case 35676:return Jy;case 5124:case 35670:return Ky;case 35667:case 35671:return jy;case 35668:case 35672:return $y;case 35669:case 35673:return Qy;case 5125:return e2;case 36294:return t2;case 36295:return n2;case 36296:return i2;case 35678:case 36198:case 36298:case 36306:case 35682:return s2;case 35679:case 36299:case 36307:return r2;case 35680:case 36300:case 36308:case 36293:return o2;case 36289:case 36303:case 36311:case 36292:return a2}}function c2(i,e){i.uniform1fv(this.addr,e)}function h2(i,e){let t=go(e,this.size,2);i.uniform2fv(this.addr,t)}function u2(i,e){let t=go(e,this.size,3);i.uniform3fv(this.addr,t)}function f2(i,e){let t=go(e,this.size,4);i.uniform4fv(this.addr,t)}function d2(i,e){let t=go(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function p2(i,e){let t=go(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function m2(i,e){let t=go(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function g2(i,e){i.uniform1iv(this.addr,e)}function x2(i,e){i.uniform2iv(this.addr,e)}function _2(i,e){i.uniform3iv(this.addr,e)}function y2(i,e){i.uniform4iv(this.addr,e)}function v2(i,e){i.uniform1uiv(this.addr,e)}function M2(i,e){i.uniform2uiv(this.addr,e)}function S2(i,e){i.uniform3uiv(this.addr,e)}function b2(i,e){i.uniform4uiv(this.addr,e)}function w2(i,e,t){let n=this.cache,s=e.length,r=xh(t,s);Pn(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=_h(kp):o=zp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function T2(i,e,t){let n=this.cache,s=e.length,r=xh(t,s);Pn(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Hp,r[o])}function A2(i,e,t){let n=this.cache,s=e.length,r=xh(t,s);Pn(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=_h(Gp):o=Wp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function E2(i,e,t){let n=this.cache,s=e.length,r=xh(t,s);Pn(n,r)||(i.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Vp,r[o])}function R2(i){switch(i){case 5126:return c2;case 35664:return h2;case 35665:return u2;case 35666:return f2;case 35674:return d2;case 35675:return p2;case 35676:return m2;case 5124:case 35670:return g2;case 35667:case 35671:return x2;case 35668:case 35672:return _2;case 35669:case 35673:return y2;case 5125:return v2;case 36294:return M2;case 36295:return S2;case 36296:return b2;case 35678:case 36198:case 36298:case 36306:case 35682:return w2;case 35679:case 36299:case 36307:return T2;case 35680:case 36300:case 36308:case 36293:return A2;case 36289:case 36303:case 36311:case 36292:return E2}}var vf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=l2(t.type)}},Mf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R2(t.type)}},Sf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},_f=/(\w+)(\])?(\[|\.)?/g;function bp(i,e){i.seq.push(e),i.map[e.id]=e}function C2(i,e,t){let n=i.name,s=n.length;for(_f.lastIndex=0;;){let r=_f.exec(n),o=_f.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){bp(t,l===void 0?new vf(a,i,e):new Mf(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new Sf(a),bp(t,h)),t=h}}}var mo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);C2(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function wp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var I2=37297,P2=0;function L2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Tp=new ht;function N2(i){Dt._getMatrix(Tp,Dt.workingColorSpace,i);let e=`mat3( ${Tp.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(i)){case Qo:return[e,"LinearTransferOETF"];case Wt:return[e,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ap(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+L2(i.getShaderSource(e),a)}else return r}function D2(i,e){let t=N2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var U2={[Xu]:"Linear",[qu]:"Reinhard",[Yu]:"Cineon",[Zu]:"ACESFilmic",[Ku]:"AgX",[ju]:"Neutral",[Ju]:"Custom"};function F2(i,e){let t=U2[e];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ph=new z;function O2(){Dt.getLuminanceCoefficients(ph);let i=ph.x.toFixed(4),e=ph.y.toFixed(4),t=ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ka).join(`
`)}function z2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function k2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ka(i){return i!==""}function Ep(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Rp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var G2=/^[ \t]*#include +<([\w\d./]+)>/gm;function bf(i){return i.replace(G2,V2)}function V2(i,e){let t=Mt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return bf(t)}var H2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cp(i){return i.replace(H2,W2)}function W2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ip(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var X2={[vr]:"SHADOWMAP_TYPE_PCF",[co]:"SHADOWMAP_TYPE_VSM"};function q2(i){return X2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Y2={[uo]:"ENVMAP_MODE_REFRACTION"};function Z2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Y2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var J2={[Tc]:"ENVMAP_BLENDING_MULTIPLY",[H0]:"ENVMAP_BLENDING_MIX",[W0]:"ENVMAP_BLENDING_ADD"};function K2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":J2[i.combine]||"ENVMAP_BLENDING_NONE"}function j2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=q2(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Z2(t),h=K2(t),f=B2(t),d=z2(r),p=s.createProgram(),_,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ka).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ka).join(`
`),m.length>0&&(m+=`
`)):(_=[Ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ka).join(`
`),m=[Ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ds?"#define TONE_MAPPING":"",t.toneMapping!==ds?Mt.tonemapping_pars_fragment:"",t.toneMapping!==ds?F2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Mt.colorspace_pars_fragment,D2("linearToOutputTexel",t.outputColorSpace),O2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ka).join(`
`)),o=bf(o),o=Ep(o,t),o=Rp(o,t),a=bf(a),a=Ep(a,t),a=Rp(a,t),o=Cp(o),a=Cp(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===hf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+_+o,S=x+m+a,M=wp(s,s.VERTEX_SHADER,y),A=wp(s,s.FRAGMENT_SHADER,S);s.attachShader(p,M),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(P){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(M)||"",X=s.getShaderInfoLog(A)||"",N=R.trim(),k=O.trim(),K=X.trim(),W=!0,he=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,A);else{let j=Ap(s,M,"vertex"),re=Ap(s,A,"fragment");ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+j+`
`+re)}else N!==""?st("WebGLProgram: Program Info Log:",N):(k===""||K==="")&&(he=!1);he&&(P.diagnostics={runnable:W,programLog:N,vertexShader:{log:k,prefix:_},fragmentShader:{log:K,prefix:m}})}s.deleteShader(M),s.deleteShader(A),v=new mo(s,p),T=k2(s,p)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(p,I2)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=P2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=A,this}var $2=0,wf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Tf(e),t.set(e,n)),n}},Tf=class{constructor(e){this.id=$2++,this.code=e,this.usedTimes=0}};function Q2(i){return i===ir||i===Oa||i===Ba}function ev(i,e,t,n,s,r){let o=new na,a=new wf,c=new Set,l=[],u=new Map,h=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,T,U,P,R,O){let X=P.fog,N=R.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,W=e.get(v.envMap||k,K),he=f[v.type],j=n.precision;v.precision!==null&&(j=n.getMaxPrecision(v.precision),j!==v.precision&&st("WebGLProgram.getParameters:",v.precision,"not supported, using",j,"instead."));let re=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,le=re!==void 0?re.length:0,Ie=0;N.morphAttributes.position!==void 0&&(Ie=1),N.morphAttributes.normal!==void 0&&(Ie=2),N.morphAttributes.color!==void 0&&(Ie=3);let Ze,$,Ae,Ge;if(he){let Le=ms[he];Ze=Le.vertexShader,$=Le.fragmentShader}else{Ze=v.vertexShader,$=v.fragmentShader;let Le=a.getVertexShaderStage(v),Yt=a.getFragmentShaderStage(v);a.update(v,Le,Yt),Ae=Le.id,Ge=Yt.id}let tt=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),nt=R.isInstancedMesh===!0,ln=R.isBatchedMesh===!0,rt=!!v.map,St=!!v.matcap,At=!!W,oe=At&&W.isPMREMTexture===!0,ye=!!v.aoMap,ge=!!v.lightMap,ze=!!v.bumpMap&&v.wireframe===!1,Re=!!v.normalMap,pt=!!v.displacementMap,Je=!!v.emissiveMap,Et=!!v.metalnessMap,Pt=!!v.roughnessMap,Gt=v.anisotropy>0,B=v.clearcoat>0,En=v.diffuseRoughness>0,Tt=v.dispersion>0,Qt=v.retroreflectivity>0,be=v.iridescence>0,wn=v.sheen>0,it=v.transmission>0,ut=Gt&&!!v.anisotropyMap,C=B&&!!v.clearcoatMap,b=B&&!!v.clearcoatNormalMap,V=B&&!!v.clearcoatRoughnessMap,fe=En&&!!v.diffuseRoughnessMap,se=be&&!!v.iridescenceMap,xe=be&&!!v.iridescenceThicknessMap,we=wn&&!!v.sheenColorMap,ee=wn&&!!v.sheenRoughnessMap,te=!!v.specularMap,ve=!!v.specularColorMap,D=!!v.specularIntensityMap,ne=it&&!!v.transmissionMap,Q=it&&!!v.thicknessMap,Me=!!v.gradientMap,me=!!v.alphaMap,_e=v.alphaTest>0,je=!!v.alphaHash,vt=!!v.extensions,de=ds;v.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(de=i.toneMapping);let Qe=oe?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,xt={shaderID:he,shaderType:v.type,shaderName:v.name,vertexShader:Ze,fragmentShader:$,defines:v.defines,customVertexShaderID:Ae,customFragmentShaderID:Ge,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:j,batching:ln,batchingColor:ln&&R._colorsTexture!==null,instancing:nt,instancingColor:nt&&R.instanceColor!==null,instancingMorph:nt&&R.morphTexture!==null,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Dt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:rt,matcap:St,envMap:At,envMapMode:At&&W.mapping,envMapPMREM:oe,envMapMaxLod:oe?Qe.length-1:null,envMapSize:oe?Qe[0].width:null,aoMap:ye,lightMap:ge,bumpMap:ze,normalMap:Re,displacementMap:pt,emissiveMap:Je,normalMapObjectSpace:Re&&v.normalMapType===Y0,normalMapTangentSpace:Re&&v.normalMapType===fh,packedNormalMap:Re&&v.normalMapType===fh&&Q2(v.normalMap.format),metalnessMap:Et,roughnessMap:Pt,anisotropy:Gt,anisotropyMap:ut,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:En,diffuseRoughnessMap:fe,dispersion:Tt,retroreflection:Qt,iridescence:be,iridescenceMap:se,iridescenceThicknessMap:xe,sheen:wn,sheenColorMap:we,sheenRoughnessMap:ee,specularMap:te,specularColorMap:ve,specularIntensityMap:D,transmission:it,transmissionMap:ne,thicknessMap:Q,gradientMap:Me,opaque:v.transparent===!1&&v.blending===ho&&v.alphaToCoverage===!1,alphaMap:me,alphaTest:_e,alphaHash:je,combine:v.combine,mapUv:rt&&d(v.map.channel),aoMapUv:ye&&d(v.aoMap.channel),lightMapUv:ge&&d(v.lightMap.channel),bumpMapUv:ze&&d(v.bumpMap.channel),normalMapUv:Re&&d(v.normalMap.channel),displacementMapUv:pt&&d(v.displacementMap.channel),emissiveMapUv:Je&&d(v.emissiveMap.channel),metalnessMapUv:Et&&d(v.metalnessMap.channel),roughnessMapUv:Pt&&d(v.roughnessMap.channel),anisotropyMapUv:ut&&d(v.anisotropyMap.channel),clearcoatMapUv:C&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:se&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:we&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:ee&&d(v.sheenRoughnessMap.channel),specularMapUv:te&&d(v.specularMap.channel),specularColorMapUv:ve&&d(v.specularColorMap.channel),specularIntensityMapUv:D&&d(v.specularIntensityMap.channel),transmissionMapUv:ne&&d(v.transmissionMap.channel),thicknessMapUv:Q&&d(v.thicknessMap.channel),alphaMapUv:me&&d(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Re||Gt),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!N.attributes.uv&&(rt||me),fog:!!X,useFog:v.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&Re===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Pe,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Ie,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:O.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:rt&&v.map.isVideoTexture===!0&&Dt.getTransfer(v.map.colorSpace)===Wt,decodeVideoTextureEmissive:Je&&v.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(v.emissiveMap.colorSpace)===Wt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===fs,flipSided:v.side===li,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:vt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(vt&&v.extensions.multiDraw===!0||ln)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return xt.vertexUv1s=c.has(1),xt.vertexUv2s=c.has(2),xt.vertexUv3s=c.has(3),c.clear(),xt}function _(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let U in v.defines)T.push(U),T.push(v.defines[U]);return v.isRawShaderMaterial===!1&&(m(T,v),x(T,v),T.push(i.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function m(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function x(v,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let T=f[v.type],U;if(T){let P=ms[T];U=up.clone(P.uniforms)}else U=v.uniforms;return U}function S(v,T){let U=u.get(T);return U!==void 0?++U.usedTimes:(U=new j2(i,T,v,s),l.push(U),u.set(T,U)),U}function M(v){if(--v.usedTimes===0){let T=l.indexOf(v);l[T]=l[l.length-1],l.pop(),u.delete(v.cacheKey),v.destroy()}}function A(v){a.remove(v)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:S,releaseProgram:M,releaseShaderCache:A,programs:l,dispose:E}}function tv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function nv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Pp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Lp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,_,m,x){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:x},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=m,y.group=x),e++,y}function c(f,d,p,_,m,x,y){y.reversedDepth===!0&&(m=-m);let S=a(f,d,p,_,m,x);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):t.push(S)}function l(f,d,p,_,m,x){let y=a(f,d,p,_,m,x);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function u(f,d){t.length>1&&t.sort(f||nv),n.length>1&&n.sort(d||Pp),s.length>1&&s.sort(d||Pp)}function h(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:h,sort:u}}function iv(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Lp,i.set(n,[o])):s>=r.length?(o=new Lp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function sv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new mt};break;case"SpotLight":t={position:new z,direction:new z,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function rv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ov=0;function av(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function lv(i){let e=new sv,t=rv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let s=new z,r=new zt,o=new zt;function a(l){let u=0,h=0,f=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let d=0,p=0,_=0,m=0,x=0,y=0,S=0,M=0,A=0,E=0,v=0,T=0,U=0,P=0;l.sort(av);for(let O=0,X=l.length;O<X;O++){let N=l[O],k=N.color,K=N.intensity,W=N.distance,he=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ir?he=N.shadow.map.texture:he=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=k.r*K,h+=k.g*K,f+=k.b*K;else if(N.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(N.sh.coefficients[j],K);P++}else if(N.isSunLight){let j=e.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let re=N.shadow,le=t.get(N);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),n.sunShadow[p]=le,n.sunShadowMap[p]=he;let Ie=re.getViewportCount();for(let Ze=0;Ze<Ie;Ze++)n.sunShadowMatrix[_+Ze]=re.getMatrix(Ze),n.sunShadowCascade[_+Ze]=re._cascadeData[Ze];_+=Ie,p++}n.sun[d]=j,d++}else if(N.isDirectionalLight){let j=e.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let re=N.shadow,le=t.get(N);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,n.directionalShadow[m]=le,n.directionalShadowMap[m]=he,n.directionalShadowMatrix[m]=N.shadow.matrix,A++}n.directional[m]=j,m++}else if(N.isSpotLight){let j=e.get(N);j.position.setFromMatrixPosition(N.matrixWorld),j.color.copy(k).multiplyScalar(K),j.distance=W,j.coneCos=Math.cos(N.angle),j.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),j.decay=N.decay,n.spot[y]=j;let re=N.shadow;if(N.map&&(n.spotLightMap[T]=N.map,T++,re.updateMatrices(N),N.castShadow&&U++),n.spotLightMatrix[y]=re.matrix,N.castShadow){let le=t.get(N);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,n.spotShadow[y]=le,n.spotShadowMap[y]=he,v++}y++}else if(N.isRectAreaLight){let j=e.get(N);j.color.copy(k).multiplyScalar(K),j.halfWidth.set(N.width*.5,0,0),j.halfHeight.set(0,N.height*.5,0),n.rectArea[S]=j,S++}else if(N.isPointLight){let j=e.get(N);if(j.color.copy(N.color).multiplyScalar(N.intensity),j.distance=N.distance,j.decay=N.decay,N.castShadow){let re=N.shadow,le=t.get(N);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,le.shadowCameraNear=re.camera.near,le.shadowCameraFar=re.camera.far,n.pointShadow[x]=le,n.pointShadowMap[x]=he,n.pointShadowMatrix[x]=N.shadow.matrix,E++}n.point[x]=j,x++}else if(N.isHemisphereLight){let j=e.get(N);j.skyColor.copy(N.color).multiplyScalar(K),j.groundColor.copy(N.groundColor).multiplyScalar(K),n.hemi[M]=j,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let R=n.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==x||R.spotLength!==y||R.rectAreaLength!==S||R.hemiLength!==M||R.numSunShadows!==p||R.numDirectionalShadows!==A||R.numPointShadows!==E||R.numSpotShadows!==v||R.numSpotMaps!==T||R.numLightProbes!==P)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=S,n.point.length=x,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+T-U,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=P,R.sunLength=d,R.directionalLength=m,R.pointLength=x,R.spotLength=y,R.rectAreaLength=S,R.hemiLength=M,R.numSunShadows=p,R.numDirectionalShadows=A,R.numPointShadows=E,R.numSpotShadows=v,R.numSpotMaps=T,R.numLightProbes=P,n.version=ov++)}function c(l,u){let h=0,f=0,d=0,p=0,_=0,m=0,x=u.matrixWorldInverse;for(let y=0,S=l.length;y<S;y++){let M=l[y];if(M.isSunLight){let A=n.sun[h];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(x),h++}else if(M.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),f++}else if(M.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(x),A.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(x),p++}else if(M.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(x),o.identity(),r.copy(M.matrixWorld),r.premultiply(x),o.extractRotation(r),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(x),d++}else if(M.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(x),m++}}}return{setup:a,setupView:c,state:n}}function Np(i){let e=new lv(i),t=[],n=[],s=[];function r(h){u.camera=h,t.length=0,n.length=0,s.length=0}function o(h){h.isLightProbeGrid?s.push(h):t.push(h)}function a(h){n.push(h)}function c(){e.setup(t),s.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function l(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function cv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Np(i),e.set(s,[a])):r>=o.length?(a=new Np(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var hv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uv=`uniform sampler2D shadow_pass;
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
}`,fv=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],dv=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Dp=new zt,za=new z,yf=new z;function pv(i,e,t){let n=new cs,s=new Ee,r=new Ee,o=new on,a=new fc,c=new dc,l={},u=t.maxTextureSize,h={[nr]:li,[li]:nr,[fs]:fs},f=new Ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:hv,fragmentShader:uv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Yn;p.setAttribute("position",new Mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Qn(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vr;let x=this.type;this.render=function(E,v,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===w0&&(st("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vr);let U=i.getRenderTarget(),P=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Mr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let X=x!==this.type;X&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(k=>k.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,k=E.length;N<k;N++){let K=E[N],W=K.shadow;if(W===void 0){st("WebGLShadowMap:",K,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let he=W.getFrameExtents();s.multiply(he),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/he.x),s.x=r.x*he.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/he.y),s.y=r.y*he.y,W.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=j,W.map===null||X===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===co){if(K.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new ai(s.x,s.y,{format:ir,type:Ki,minFilter:ri,magFilter:ri,generateMipmaps:!1}),W.map.texture.name=K.name+".shadowMap",W.map.depthTexture=new Ns(s.x,s.y,Pi),W.map.depthTexture.name=K.name+".shadowMapDepth",W.map.depthTexture.format=Is,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=zn,W.map.depthTexture.magFilter=zn}else K.isPointLight?(W.map=new Ga(s.x),W.map.depthTexture=new da(s.x,Ji)):(W.map=new ai(s.x,s.y),W.map.depthTexture=new Ns(s.x,s.y,Ji)),W.map.depthTexture.name=K.name+".shadowMap",W.map.depthTexture.format=Is,this.type===vr?(W.map.depthTexture.compareFunction=j?af:of,W.map.depthTexture.minFilter=ri,W.map.depthTexture.magFilter=ri):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=zn,W.map.depthTexture.magFilter=zn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let re=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();K.isPointLight!==!0&&W.updateMatrices(K,T);let le=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:T.layers;for(let Ie=0;Ie<re;Ie++){let Ze=W.getCamera(Ie);if(K.isPointLight){let $=W.camera,Ae=W.matrix,Ge=K.distance||$.far;Ge!==$.far&&($.far=Ge,$.updateProjectionMatrix()),za.setFromMatrixPosition(K.matrixWorld),$.position.copy(za),yf.copy($.position),yf.add(fv[Ie]),$.up.copy(dv[Ie]),$.lookAt(yf),$.updateMatrixWorld(),Ae.makeTranslation(-za.x,-za.y,-za.z),Dp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Dp,$.coordinateSystem,$.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Ie),i.clear();else{Ie===0&&(i.setRenderTarget(W.map),i.clear());let $=W.getViewport(Ie);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),O.viewport(o)}n=W.getFrustum(Ie),M(v,T,Ze,K,le,this.type)}W.isPointLightShadow!==!0&&this.type===co&&y(W,T),W.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(U,P,R)};function y(E,v){let T=e.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new ai(s.x,s.y,{format:ir,type:Ki}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(v,null,T,f,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(v,null,T,d,_,null)}function S(E,v,T,U){let P=null,R=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)P=R;else if(P=T.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=P.uuid,X=v.uuid,N=l[O];N===void 0&&(N={},l[O]=N);let k=N[X];k===void 0&&(k=P.clone(),N[X]=k,v.addEventListener("dispose",A)),P=k}if(P.visible=v.visible,P.wireframe=v.wireframe,U===co?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:h[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let O=i.properties.get(P);O.light=T}return P}function M(E,v,T,U,P,R){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===co)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let N=e.update(E),k=E.material;if(Array.isArray(k)){let K=N.groups;for(let W=0,he=K.length;W<he;W++){let j=K[W],re=k[j.materialIndex];if(re&&re.visible){let le=S(E,re,U,R);E.onBeforeShadow(i,E,v,T,N,le,j),i.renderBufferDirect(T,null,N,le,E,j),E.onAfterShadow(i,E,v,T,N,le,j)}}}else if(k.visible){let K=S(E,k,U,R);E.onBeforeShadow(i,E,v,T,N,K,null),i.renderBufferDirect(T,null,N,K,E,null),E.onAfterShadow(i,E,v,T,N,K,null)}}let X=E.children;for(let N=0,k=X.length;N<k;N++)M(X[N],v,T,U,P,R)}function A(E){E.target.removeEventListener("dispose",A);for(let T in l){let U=l[T],P=E.target.uuid;P in U&&(U[P].dispose(),delete U[P])}}}function mv(i,e){function t(){let D=!1,ne=new on,Q=null,Me=new on(0,0,0,0);return{setMask:function(me){Q!==me&&!D&&(i.colorMask(me,me,me,me),Q=me)},setLocked:function(me){D=me},setClear:function(me,_e,je,vt,de){de===!0&&(me*=vt,_e*=vt,je*=vt),ne.set(me,_e,je,vt),Me.equals(ne)===!1&&(i.clearColor(me,_e,je,vt),Me.copy(ne))},reset:function(){D=!1,Q=null,Me.set(-1,0,0,0)}}}function n(){let D=!1,ne=!1,Q=null,Me=null,me=null;return{setReversed:function(_e){if(ne!==_e){let je=e.get("EXT_clip_control");_e?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),ne=_e;let vt=me;me=null,this.setClear(vt)}},getReversed:function(){return ne},setTest:function(_e){_e?Pe(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(_e){Q!==_e&&!D&&(i.depthMask(_e),Q=_e)},setFunc:function(_e){if(ne&&(_e=sp[_e]),Me!==_e){switch(_e){case kl:i.depthFunc(i.NEVER);break;case Gl:i.depthFunc(i.ALWAYS);break;case Vl:i.depthFunc(i.LESS);break;case Zr:i.depthFunc(i.LEQUAL);break;case Hl:i.depthFunc(i.EQUAL);break;case Wl:i.depthFunc(i.GEQUAL);break;case Xl:i.depthFunc(i.GREATER);break;case ql:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=_e}},setLocked:function(_e){D=_e},setClear:function(_e){me!==_e&&(me=_e,ne&&(_e=1-_e),i.clearDepth(_e))},reset:function(){D=!1,Q=null,Me=null,me=null,ne=!1}}}function s(){let D=!1,ne=null,Q=null,Me=null,me=null,_e=null,je=null,vt=null,de=null;return{setTest:function(Qe){D||(Qe?Pe(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(Qe){ne!==Qe&&!D&&(i.stencilMask(Qe),ne=Qe)},setFunc:function(Qe,xt,Le){(Q!==Qe||Me!==xt||me!==Le)&&(i.stencilFunc(Qe,xt,Le),Q=Qe,Me=xt,me=Le)},setOp:function(Qe,xt,Le){(_e!==Qe||je!==xt||vt!==Le)&&(i.stencilOp(Qe,xt,Le),_e=Qe,je=xt,vt=Le)},setLocked:function(Qe){D=Qe},setClear:function(Qe){de!==Qe&&(i.clearStencil(Qe),de=Qe)},reset:function(){D=!1,ne=null,Q=null,Me=null,me=null,_e=null,je=null,vt=null,de=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],_=null,m=!1,x=null,y=null,S=null,M=null,A=null,E=null,v=null,T=new mt(0,0,0),U=0,P=!1,R=null,O=null,X=null,N=null,k=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,he=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(j)[1]),W=he>=1):j.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),W=he>=2);let re=null,le={},Ie=i.getParameter(i.SCISSOR_BOX),Ze=i.getParameter(i.VIEWPORT),$=new on().fromArray(Ie),Ae=new on().fromArray(Ze);function Ge(D,ne,Q,Me){let me=new Uint8Array(4),_e=i.createTexture();i.bindTexture(D,_e),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let je=0;je<Q;je++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(ne+je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return _e}let tt={};tt[i.TEXTURE_2D]=Ge(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=Ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=Ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=Ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Pe(i.DEPTH_TEST),o.setFunc(Zr),ze(!1),Re(zu),Pe(i.CULL_FACE),ye(Mr);function Pe(D){u[D]!==!0&&(i.enable(D),u[D]=!0)}function nt(D){u[D]!==!1&&(i.disable(D),u[D]=!1)}function ln(D,ne){return f[D]!==ne?(i.bindFramebuffer(D,ne),f[D]=ne,D===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ne),D===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function rt(D,ne){let Q=p,Me=!1;if(D){Q=d.get(ne),Q===void 0&&(Q=[],d.set(ne,Q));let me=D.textures;if(Q.length!==me.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,je=me.length;_e<je;_e++)Q[_e]=i.COLOR_ATTACHMENT0+_e;Q.length=me.length,Me=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,Me=!0);Me&&i.drawBuffers(Q)}function St(D){return _!==D?(i.useProgram(D),_=D,!0):!1}let At={[Sr]:i.FUNC_ADD,[A0]:i.FUNC_SUBTRACT,[E0]:i.FUNC_REVERSE_SUBTRACT};At[R0]=i.MIN,At[C0]=i.MAX;let oe={[I0]:i.ZERO,[P0]:i.ONE,[L0]:i.SRC_COLOR,[Hu]:i.SRC_ALPHA,[B0]:i.SRC_ALPHA_SATURATE,[F0]:i.DST_COLOR,[D0]:i.DST_ALPHA,[N0]:i.ONE_MINUS_SRC_COLOR,[Wu]:i.ONE_MINUS_SRC_ALPHA,[O0]:i.ONE_MINUS_DST_COLOR,[U0]:i.ONE_MINUS_DST_ALPHA,[z0]:i.CONSTANT_COLOR,[k0]:i.ONE_MINUS_CONSTANT_COLOR,[G0]:i.CONSTANT_ALPHA,[V0]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(D,ne,Q,Me,me,_e,je,vt,de,Qe){if(D===Mr){m===!0&&(nt(i.BLEND),m=!1);return}if(m===!1&&(Pe(i.BLEND),m=!0),D!==T0){if(D!==x||Qe!==P){if((y!==Sr||A!==Sr)&&(i.blendEquation(i.FUNC_ADD),y=Sr,A=Sr),Qe)switch(D){case ho:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ku:i.blendFunc(i.ONE,i.ONE);break;case Gu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ct("WebGLState: Invalid blending: ",D);break}else switch(D){case ho:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ku:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gu:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vu:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",D);break}S=null,M=null,E=null,v=null,T.set(0,0,0),U=0,x=D,P=Qe}return}me=me||ne,_e=_e||Q,je=je||Me,(ne!==y||me!==A)&&(i.blendEquationSeparate(At[ne],At[me]),y=ne,A=me),(Q!==S||Me!==M||_e!==E||je!==v)&&(i.blendFuncSeparate(oe[Q],oe[Me],oe[_e],oe[je]),S=Q,M=Me,E=_e,v=je),(vt.equals(T)===!1||de!==U)&&(i.blendColor(vt.r,vt.g,vt.b,de),T.copy(vt),U=de),x=D,P=!1}function ge(D,ne){D.side===fs?nt(i.CULL_FACE):Pe(i.CULL_FACE);let Q=D.side===li;ne&&(Q=!Q),ze(Q),D.blending===ho&&D.transparent===!1?ye(Mr):ye(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);let Me=D.stencilWrite;a.setTest(Me),Me&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Je(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Pe(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ze(D){R!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),R=D)}function Re(D){D!==S0?(Pe(i.CULL_FACE),D!==O&&(D===zu?i.cullFace(i.BACK):D===b0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),O=D}function pt(D){D!==X&&(W&&i.lineWidth(D),X=D)}function Je(D,ne,Q){D?(Pe(i.POLYGON_OFFSET_FILL),(N!==ne||k!==Q)&&(N=ne,k=Q,o.getReversed()&&(ne=-ne,Q=-Q),i.polygonOffset(ne,Q))):nt(i.POLYGON_OFFSET_FILL)}function Et(D){D?Pe(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function Pt(D){D===void 0&&(D=i.TEXTURE0+K-1),re!==D&&(i.activeTexture(D),re=D)}function Gt(D,ne,Q){Q===void 0&&(re===null?Q=i.TEXTURE0+K-1:Q=re);let Me=le[Q];Me===void 0&&(Me={type:void 0,texture:void 0},le[Q]=Me),(Me.type!==D||Me.texture!==ne)&&(re!==Q&&(i.activeTexture(Q),re=Q),i.bindTexture(D,ne||tt[D]),Me.type=D,Me.texture=ne)}function B(){let D=le[re];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function En(){try{i.compressedTexImage2D(...arguments)}catch(D){ct("WebGLState:",D)}}function Tt(){try{i.compressedTexImage3D(...arguments)}catch(D){ct("WebGLState:",D)}}function Qt(){try{i.texSubImage2D(...arguments)}catch(D){ct("WebGLState:",D)}}function be(){try{i.texSubImage3D(...arguments)}catch(D){ct("WebGLState:",D)}}function wn(){try{i.compressedTexSubImage2D(...arguments)}catch(D){ct("WebGLState:",D)}}function it(){try{i.compressedTexSubImage3D(...arguments)}catch(D){ct("WebGLState:",D)}}function ut(){try{i.texStorage2D(...arguments)}catch(D){ct("WebGLState:",D)}}function C(){try{i.texStorage3D(...arguments)}catch(D){ct("WebGLState:",D)}}function b(){try{i.texImage2D(...arguments)}catch(D){ct("WebGLState:",D)}}function V(){try{i.texImage3D(...arguments)}catch(D){ct("WebGLState:",D)}}function fe(D){return h[D]!==void 0?h[D]:i.getParameter(D)}function se(D,ne){h[D]!==ne&&(i.pixelStorei(D,ne),h[D]=ne)}function xe(D){$.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),$.copy(D))}function we(D){Ae.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Ae.copy(D))}function ee(D,ne){let Q=l.get(ne);Q===void 0&&(Q=new WeakMap,l.set(ne,Q));let Me=Q.get(D);Me===void 0&&(Me=i.getUniformBlockIndex(ne,D.name),i.uniformBlockBinding(ne,Me,Me),Q.set(D,Me))}function te(D,ne,Q){let me=l.get(ne).get(D);c[me]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,Q),c[me]=Q)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},h={},re=null,le={},f={},c={},d=new WeakMap,p=[],_=null,m=!1,x=null,y=null,S=null,M=null,A=null,E=null,v=null,T=new mt(0,0,0),U=0,P=!1,R=null,O=null,X=null,N=null,k=null,$.set(0,0,i.canvas.width,i.canvas.height),Ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Pe,disable:nt,bindFramebuffer:ln,drawBuffers:rt,useProgram:St,setBlending:ye,setMaterial:ge,setFlipSided:ze,setCullFace:Re,setLineWidth:pt,setPolygonOffset:Je,setScissorTest:Et,activeTexture:Pt,bindTexture:Gt,unbindTexture:B,compressedTexImage2D:En,compressedTexImage3D:Tt,texImage2D:b,texImage3D:V,pixelStorei:se,getParameter:fe,updateUBOMapping:ee,uniformBlockBinding:te,texStorage2D:ut,texStorage3D:C,texSubImage2D:Qt,texSubImage3D:be,compressedTexSubImage2D:wn,compressedTexSubImage3D:it,scissor:xe,viewport:we,reset:ve}}function gv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ee,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,b){return m?new OffscreenCanvas(C,b):ea("canvas")}function y(C,b,V){let fe=1,se=ut(C);if((se.width>V||se.height>V)&&(fe=V/Math.max(se.width,se.height)),fe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let xe=Math.floor(fe*se.width),we=Math.floor(fe*se.height);f===void 0&&(f=x(xe,we));let ee=b?x(xe,we):f;return ee.width=xe,ee.height=we,ee.getContext("2d").drawImage(C,0,0,xe,we),st("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+xe+"x"+we+")."),ee}else return"data"in C&&st("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function S(C){return C.generateMipmaps}function M(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(C,b,V,fe,se,xe=!1){if(C!==null){if(i[C]!==void 0)return i[C];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let we;fe&&(we=e.get("EXT_texture_norm16"),we||st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=b;if(b===i.RED&&(V===i.FLOAT&&(ee=i.R32F),V===i.HALF_FLOAT&&(ee=i.R16F),V===i.UNSIGNED_BYTE&&(ee=i.R8),V===i.UNSIGNED_SHORT&&we&&(ee=we.R16_EXT),V===i.SHORT&&we&&(ee=we.R16_SNORM_EXT)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ee=i.R8UI),V===i.UNSIGNED_SHORT&&(ee=i.R16UI),V===i.UNSIGNED_INT&&(ee=i.R32UI),V===i.BYTE&&(ee=i.R8I),V===i.SHORT&&(ee=i.R16I),V===i.INT&&(ee=i.R32I)),b===i.RG&&(V===i.FLOAT&&(ee=i.RG32F),V===i.HALF_FLOAT&&(ee=i.RG16F),V===i.UNSIGNED_BYTE&&(ee=i.RG8),V===i.UNSIGNED_SHORT&&we&&(ee=we.RG16_EXT),V===i.SHORT&&we&&(ee=we.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ee=i.RG8UI),V===i.UNSIGNED_SHORT&&(ee=i.RG16UI),V===i.UNSIGNED_INT&&(ee=i.RG32UI),V===i.BYTE&&(ee=i.RG8I),V===i.SHORT&&(ee=i.RG16I),V===i.INT&&(ee=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),V===i.UNSIGNED_INT&&(ee=i.RGB32UI),V===i.BYTE&&(ee=i.RGB8I),V===i.SHORT&&(ee=i.RGB16I),V===i.INT&&(ee=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),V===i.UNSIGNED_INT&&(ee=i.RGBA32UI),V===i.BYTE&&(ee=i.RGBA8I),V===i.SHORT&&(ee=i.RGBA16I),V===i.INT&&(ee=i.RGBA32I)),b===i.RGB&&(V===i.UNSIGNED_SHORT&&we&&(ee=we.RGB16_EXT),V===i.SHORT&&we&&(ee=we.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),b===i.RGBA){let te=xe?Qo:Dt.getTransfer(se);V===i.FLOAT&&(ee=i.RGBA32F),V===i.HALF_FLOAT&&(ee=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ee=te===Wt?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&we&&(ee=we.RGBA16_EXT),V===i.SHORT&&we&&(ee=we.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(C,b){let V;return C?b===null||b===Ji||b===wr?V=i.DEPTH24_STENCIL8:b===Pi?V=i.DEPTH32F_STENCIL8:b===fo&&(V=i.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ji||b===wr?V=i.DEPTH_COMPONENT24:b===Pi?V=i.DEPTH_COMPONENT32F:b===fo&&(V=i.DEPTH_COMPONENT16),V}function T(C,b){return S(C)===!0||C.isFramebufferTexture&&C.minFilter!==zn&&C.minFilter!==ri?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function U(C){let b=new WeakRef(C);n.get(C).__ref=b,p.add(b),_.register(C,b,b)}function P(C){let b=n.get(C).__ref;b!==void 0&&(p.delete(b),_.unregister(b))}function R(C){X(C.target)}function O(C){N(C.target)}function X(C){C.removeEventListener("dispose",R),P(C),K(C),C.isVideoTexture&&u.delete(C),C.isHTMLTexture&&h.delete(C)}function N(C){C.removeEventListener("dispose",O),P(C),he(C)}function k(){for(let C of p){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?N(b):X(b))}p.clear(),h.clear()}function K(C){let b=n.get(C);if(b.__webglInit===void 0)return;let V=C.source,fe=d.get(V);if(fe){let se=fe[b.__cacheKey];se.usedTimes--,se.usedTimes===0&&W(C),Object.keys(fe).length===0&&d.delete(V)}n.remove(C)}function W(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let V=C.source,fe=d.get(V);delete fe[b.__cacheKey],o.memory.textures--}function he(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C&&X(V),C.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(b.__webglFramebuffer[se]))for(let xe=0;xe<b.__webglFramebuffer[se].length;xe++)i.deleteFramebuffer(b.__webglFramebuffer[se][xe]);else i.deleteFramebuffer(b.__webglFramebuffer[se]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[se])}else{if(Array.isArray(b.__webglFramebuffer))for(let se=0;se<b.__webglFramebuffer.length;se++)i.deleteFramebuffer(b.__webglFramebuffer[se]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let se=0;se<b.__webglColorRenderbuffer.length;se++)b.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[se]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let fe=C.textures;for(let se=0,xe=fe.length;se<xe;se++){let we=n.get(fe[se]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),o.memory.textures--),n.remove(fe[se])}n.remove(C)}let j=0;function re(){j=0}function le(){return j}function Ie(C){j=C}function Ze(){let C=j;return C>=s.maxTextures&&st("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,C}function $(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function Ae(C,b){let V=n.get(C);if(C.isVideoTexture&&wn(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let fe=C.image;if(fe===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(V,C,b);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function Ge(C,b){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ge(V,C,b);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function tt(C,b){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ge(V,C,b);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function Pe(C,b){let V=n.get(C);if(C.version>0&&V.__version!==C.version){ze(V,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}let nt={[Yl]:i.REPEAT,[ss]:i.CLAMP_TO_EDGE,[Zl]:i.MIRRORED_REPEAT},ln={[zn]:i.NEAREST,[X0]:i.NEAREST_MIPMAP_NEAREST,[La]:i.NEAREST_MIPMAP_LINEAR,[ri]:i.LINEAR,[Rc]:i.LINEAR_MIPMAP_NEAREST,[Us]:i.LINEAR_MIPMAP_LINEAR},rt={[J0]:i.NEVER,[lf]:i.ALWAYS,[K0]:i.LESS,[of]:i.LEQUAL,[j0]:i.EQUAL,[af]:i.GEQUAL,[$0]:i.GREATER,[Q0]:i.NOTEQUAL};function St(C,b){if(b.type===Pi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===ri||b.magFilter===Rc||b.magFilter===La||b.magFilter===Us||b.minFilter===ri||b.minFilter===Rc||b.minFilter===La||b.minFilter===Us)&&st("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,nt[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,nt[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,nt[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ln[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ln[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,rt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===zn||b.minFilter!==La&&b.minFilter!==Us||b.type===Pi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function At(C,b){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",R),U(b));let fe=b.source,se=d.get(fe);se===void 0&&(se={},d.set(fe,se));let xe=$(b);if(xe!==C.__cacheKey){se[xe]===void 0&&(se[xe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),se[xe].usedTimes++;let we=se[C.__cacheKey];we!==void 0&&(se[C.__cacheKey].usedTimes--,we.usedTimes===0&&W(b)),C.__cacheKey=xe,C.__webglTexture=se[xe].texture}return V}function oe(C,b,V){return Math.floor(Math.floor(C/V)/b)}function ye(C,b,V,fe){let xe=C.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,V,fe,b.data);else{xe.sort((D,ne)=>D.start-ne.start);let we=0;for(let D=1;D<xe.length;D++){let ne=xe[we],Q=xe[D],Me=ne.start+ne.count,me=oe(Q.start,b.width,4),_e=oe(ne.start,b.width,4);Q.start<=Me+1&&me===_e&&oe(Q.start+Q.count-1,b.width,4)===me?ne.count=Math.max(ne.count,Q.start+Q.count-ne.start):(++we,xe[we]=Q)}xe.length=we+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let D=0,ne=xe.length;D<ne;D++){let Q=xe[D],Me=Math.floor(Q.start/4),me=Math.ceil(Q.count/4),_e=Me%b.width,je=Math.floor(Me/b.width),vt=me,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,je),t.texSubImage2D(i.TEXTURE_2D,0,_e,je,vt,de,V,fe,b.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function ge(C,b,V){let fe=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(fe=i.TEXTURE_3D);let se=At(C,b),xe=b.source;t.bindTexture(fe,C.__webglTexture,i.TEXTURE0+V);let we=n.get(xe);if(xe.version!==we.__version||se===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let de=Dt.getPrimaries(Dt.workingColorSpace),Qe=b.colorSpace===Os?null:Dt.getPrimaries(b.colorSpace),xt=b.colorSpace===Os||de===Qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let te=y(b.image,!1,s.maxTextureSize);te=it(b,te);let ve=r.convert(b.format,b.colorSpace),D=r.convert(b.type),ne=E(b.internalFormat,ve,D,b.normalized,b.colorSpace,b.isVideoTexture);St(fe,b);let Q,Me=b.mipmaps,me=b.isVideoTexture!==!0,_e=we.__version===void 0||se===!0,je=xe.dataReady,vt=T(b,te);if(b.isDepthTexture)ne=v(b.format===Fs,b.type),_e&&(me?t.texStorage2D(i.TEXTURE_2D,1,ne,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,ne,te.width,te.height,0,ve,D,null));else if(b.isDataTexture)if(Me.length>0){me&&_e&&t.texStorage2D(i.TEXTURE_2D,vt,ne,Me[0].width,Me[0].height);for(let de=0,Qe=Me.length;de<Qe;de++)Q=Me[de],me?je&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Q.width,Q.height,ve,D,Q.data):t.texImage2D(i.TEXTURE_2D,de,ne,Q.width,Q.height,0,ve,D,Q.data);b.generateMipmaps=!1}else me?(_e&&t.texStorage2D(i.TEXTURE_2D,vt,ne,te.width,te.height),je&&ye(b,te,ve,D)):t.texImage2D(i.TEXTURE_2D,0,ne,te.width,te.height,0,ve,D,te.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){me&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,vt,ne,Me[0].width,Me[0].height,te.depth);for(let de=0,Qe=Me.length;de<Qe;de++)if(Q=Me[de],b.format!==ji)if(ve!==null)if(me){if(je)if(b.layerUpdates.size>0){let xt=xf(Q.width,Q.height,b.format,b.type);for(let Le of b.layerUpdates){let Yt=Q.data.subarray(Le*xt/Q.data.BYTES_PER_ELEMENT,(Le+1)*xt/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Le,Q.width,Q.height,1,ve,Yt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Q.width,Q.height,te.depth,ve,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,ne,Q.width,Q.height,te.depth,0,Q.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?je&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Q.width,Q.height,te.depth,ve,D,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,ne,Q.width,Q.height,te.depth,0,ve,D,Q.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{me&&_e&&t.texStorage2D(i.TEXTURE_2D,vt,ne,Me[0].width,Me[0].height);for(let de=0,Qe=Me.length;de<Qe;de++)Q=Me[de],b.format!==ji?ve!==null?me?je&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,Q.width,Q.height,ve,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,de,ne,Q.width,Q.height,0,Q.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?je&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Q.width,Q.height,ve,D,Q.data):t.texImage2D(i.TEXTURE_2D,de,ne,Q.width,Q.height,0,ve,D,Q.data)}else if(b.isDataArrayTexture)if(me){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,vt,ne,te.width,te.height,te.depth),je)if(b.layerUpdates.size>0){let de=xf(te.width,te.height,b.format,b.type);for(let Qe of b.layerUpdates){let xt=te.data.subarray(Qe*de/te.data.BYTES_PER_ELEMENT,(Qe+1)*de/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qe,te.width,te.height,1,ve,D,xt)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ve,D,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,te.width,te.height,te.depth,0,ve,D,te.data);else if(b.isData3DTexture)me?(_e&&t.texStorage3D(i.TEXTURE_3D,vt,ne,te.width,te.height,te.depth),je&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ve,D,te.data)):t.texImage3D(i.TEXTURE_3D,0,ne,te.width,te.height,te.depth,0,ve,D,te.data);else if(b.isFramebufferTexture){if(_e)if(me)t.texStorage2D(i.TEXTURE_2D,vt,ne,te.width,te.height);else{let de=te.width,Qe=te.height;for(let xt=0;xt<vt;xt++)t.texImage2D(i.TEXTURE_2D,xt,ne,de,Qe,0,ve,D,null),de>>=1,Qe>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let de=i.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),te.parentNode!==de){de.appendChild(te),h.add(b),de.onpaint=Qe=>{let xt=Qe.changedElements;for(let Le of h)xt.includes(Le.image)&&(Le.needsUpdate=!0)},de.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,te);else{let xt=i.RGBA,Le=i.RGBA,Yt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,xt,Le,Yt,te)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Me.length>0){if(me&&_e){let de=ut(Me[0]);t.texStorage2D(i.TEXTURE_2D,vt,ne,de.width,de.height)}for(let de=0,Qe=Me.length;de<Qe;de++)Q=Me[de],me?je&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ve,D,Q):t.texImage2D(i.TEXTURE_2D,de,ne,ve,D,Q);b.generateMipmaps=!1}else if(me){if(_e){let de=ut(te);t.texStorage2D(i.TEXTURE_2D,vt,ne,de.width,de.height)}je&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,D,te)}else t.texImage2D(i.TEXTURE_2D,0,ne,ve,D,te);S(b)&&b.mipmapsAutoUpdate===!0&&M(fe),we.__version=xe.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ze(C,b,V){if(b.image.length!==6)return;let fe=At(C,b),se=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let xe=n.get(se);if(se.version!==xe.__version||fe===!0){t.activeTexture(i.TEXTURE0+V);let we=Dt.getPrimaries(Dt.workingColorSpace),ee=b.colorSpace===Os?null:Dt.getPrimaries(b.colorSpace),te=b.colorSpace===Os||we===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ve=b.isCompressedTexture||b.image[0].isCompressedTexture,D=b.image[0]&&b.image[0].isDataTexture,ne=[];for(let Le=0;Le<6;Le++)!ve&&!D?ne[Le]=y(b.image[Le],!0,s.maxCubemapSize):ne[Le]=D?b.image[Le].image:b.image[Le],ne[Le]=it(b,ne[Le]);let Q=ne[0],Me=r.convert(b.format,b.colorSpace),me=r.convert(b.type),_e=E(b.internalFormat,Me,me,b.normalized,b.colorSpace),je=b.isVideoTexture!==!0,vt=xe.__version===void 0||fe===!0,de=se.dataReady,Qe=T(b,Q);St(i.TEXTURE_CUBE_MAP,b);let xt;if(b.isDepthTexture){if(_e=v(b.format===Fs,b.type),vt)if(je)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,Q.width,Q.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,_e,Q.width,Q.height,0,Me,me,null)}else if(ve){je&&vt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,_e,Q.width,Q.height);for(let Le=0;Le<6;Le++){xt=ne[Le].mipmaps;for(let Yt=0;Yt<xt.length;Yt++){let Fn=xt[Yt];b.format!==ji?Me!==null?je?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Yt,0,0,Fn.width,Fn.height,Me,Fn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Yt,_e,Fn.width,Fn.height,0,Fn.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Yt,0,0,Fn.width,Fn.height,Me,me,Fn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Yt,_e,Fn.width,Fn.height,0,Me,me,Fn.data)}}}else{if(xt=b.mipmaps,je&&vt){xt.length>0&&Qe++;let Le=ut(ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,_e,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(D){je?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,ne[Le].width,ne[Le].height,Me,me,ne[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,_e,ne[Le].width,ne[Le].height,0,Me,me,ne[Le].data);for(let Yt=0;Yt<xt.length;Yt++){let Xs=xt[Yt].image[Le].image;je?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Yt+1,0,0,Xs.width,Xs.height,Me,me,Xs.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Yt+1,_e,Xs.width,Xs.height,0,Me,me,Xs.data)}}else{je?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Me,me,ne[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,_e,Me,me,ne[Le]);for(let Yt=0;Yt<xt.length;Yt++){let Fn=xt[Yt];je?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Yt+1,0,0,Me,me,Fn.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Yt+1,_e,Me,me,Fn.image[Le])}}}S(b)&&b.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),xe.__version=se.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Re(C,b,V,fe,se,xe){let we=r.convert(V.format,V.colorSpace),ee=r.convert(V.type),te=E(V.internalFormat,we,ee,V.normalized,V.colorSpace),ve=n.get(b),D=n.get(V);if(D.__renderTarget=b,!ve.__hasExternalTextures){let ne=Math.max(1,b.width>>xe),Q=Math.max(1,b.height>>xe);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,xe,te,ne,Q,b.depth,0,we,ee,null):t.texImage2D(se,xe,te,ne,Q,0,we,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),be(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,se,D.__webglTexture,0,Qt(b)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,se,D.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(C,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let fe=b.depthTexture,se=fe&&fe.isDepthTexture?fe.type:null,xe=v(b.stencilBuffer,se),we=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt(b),xe,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt(b),xe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,xe,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,C)}else{let fe=b.textures;for(let se=0;se<fe.length;se++){let xe=fe[se],we=r.convert(xe.format,xe.colorSpace),ee=r.convert(xe.type),te=E(xe.internalFormat,we,ee,xe.normalized,xe.colorSpace);be(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt(b),te,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt(b),te,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,te,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Je(C,b,V){let fe=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(b.depthTexture);se.__renderTarget=b;let xe=fe?b.depthTexture.image[0]:b.depthTexture.image;(!se.__webglTexture||xe.width!==b.width||xe.height!==b.height)&&(xe.width=b.width,xe.height=b.height,b.depthTexture.needsUpdate=!0),fe?Pe(b.depthTexture,0):Ae(b.depthTexture,0);let we=se.__webglTexture,ee=Qt(b),te=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ve=b.depthTexture.format===Fs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Is)be(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,te,we,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ve,te,we,0);else if(b.depthTexture.format===Fs)be(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,te,we,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ve,te,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Et(C){let b=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let fe=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),fe){let se=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,fe.removeEventListener("dispose",se)};fe.addEventListener("dispose",se),b.__depthDisposeCallback=se}b.__boundDepthTexture=fe}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let fe=0;fe<6;fe++)Je(b.__webglFramebuffer[fe],C,fe);else C.texture.mipmaps.length>0?Je(b.__webglFramebuffer[0],C,0):Je(b.__webglFramebuffer,C,0);else if(V){b.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[fe]),b.__webglDepthbuffer[fe]===void 0)b.__webglDepthbuffer[fe]=i.createRenderbuffer(),pt(b.__webglDepthbuffer[fe],C,!1);else{let se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,xe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),pt(b.__webglDepthbuffer,C,!1);else{let se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(C,b,V){let fe=n.get(C);b!==void 0&&Re(fe.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Et(C)}function Gt(C){let b=C.texture,V=n.get(C),fe=n.get(b);C.addEventListener("dispose",O),U(C);let se=C.textures,xe=C.isWebGLCubeRenderTarget===!0,we=se.length>1;if(we||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=b.version,o.memory.textures++),xe){V.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(b.mipmaps.length>0){V.__webglFramebuffer[ee]=[];for(let te=0;te<b.mipmaps.length;te++)V.__webglFramebuffer[ee][te]=i.createFramebuffer()}else V.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let ee=0;ee<b.mipmaps.length;ee++)V.__webglFramebuffer[ee]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(we)for(let ee=0,te=se.length;ee<te;ee++){let ve=n.get(se[ee]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&be(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ee=0;ee<se.length;ee++){let te=se[ee];V.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ee]);let ve=r.convert(te.format,te.colorSpace),D=r.convert(te.type),ne=E(te.internalFormat,ve,D,te.normalized,te.colorSpace,C.isXRRenderTarget===!0),Q=Qt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,ne,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,V.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),St(i.TEXTURE_CUBE_MAP,b);for(let ee=0;ee<6;ee++)if(b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)Re(V.__webglFramebuffer[ee][te],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else Re(V.__webglFramebuffer[ee],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);S(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(we){for(let ee=0,te=se.length;ee<te;ee++){let ve=se[ee],D=n.get(ve),ne=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ne=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,D.__webglTexture),St(ne,ve),Re(V.__webglFramebuffer,C,ve,i.COLOR_ATTACHMENT0+ee,ne,0),S(ve)&&M(ne)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ee=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,fe.__webglTexture),St(ee,b),b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)Re(V.__webglFramebuffer[te],C,b,i.COLOR_ATTACHMENT0,ee,te);else Re(V.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,ee,0);S(b)?M(ee):b.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Et(C)}function B(C){let b=C.textures;for(let V=0,fe=b.length;V<fe;V++){let se=b[V];if(S(se)&&se.mipmapsAutoUpdate===!0){let xe=A(C),we=n.get(se).__webglTexture;t.bindTexture(xe,we),M(xe),t.unbindTexture()}}}let En=[];function Tt(C){if(C.samples>0){if(be(C)===!1){let b=C.textures,V=C.width,fe=C.height,se=i.COLOR_BUFFER_BIT,xe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(C),ee=b.length>1;if(ee)for(let ve=0;ve<b.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let ve=0;ve<b.length;ve++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[ve]);let D=n.get(b[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,V,fe,0,0,V,fe,se,i.NEAREST),c===!0&&(En.length=0,En.push(i.COLOR_ATTACHMENT0+ve),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&En.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,En))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let ve=0;ve<b.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,we.__webglColorRenderbuffer[ve]);let D=n.get(b[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,D,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Qt(C){return Math.min(s.maxSamples,C.samples)}function be(C){let b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function wn(C){let b=o.render.frame;u.get(C)!==b&&(u.set(C,b),C.update())}function it(C,b){let V=C.colorSpace,fe=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==$o&&V!==Os&&(Dt.getTransfer(V)===Wt?(fe!==ji||se!==pi)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",V)),b}function ut(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Ze,this.resetTextureUnits=re,this.getTextureUnits=le,this.setTextureUnits=Ie,this.setTexture2D=Ae,this.setTexture2DArray=Ge,this.setTexture3D=tt,this.setTextureCube=Pe,this.rebindTextures=Pt,this.setupRenderTarget=Gt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Tt,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=be,this.dispose=k}function xv(i,e){function t(n,s=Os){let r,o=Dt.getTransfer(s);if(n===pi)return i.UNSIGNED_BYTE;if(n===Ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qu)return i.BYTE;if(n===ef)return i.SHORT;if(n===fo)return i.UNSIGNED_SHORT;if(n===Cc)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===Pi)return i.FLOAT;if(n===Ki)return i.HALF_FLOAT;if(n===sf)return i.ALPHA;if(n===rf)return i.RGB;if(n===ji)return i.RGBA;if(n===Is)return i.DEPTH_COMPONENT;if(n===Fs)return i.DEPTH_STENCIL;if(n===Lc)return i.RED;if(n===Nc)return i.RED_INTEGER;if(n===ir)return i.RG;if(n===Dc)return i.RG_INTEGER;if(n===Uc)return i.RGBA_INTEGER;if(n===Na||n===Da||n===Ua||n===Fa)if(o===Wt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Na)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Na)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Da)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Fc||n===Oc||n===Bc||n===zc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Fc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kc||n===Gc||n===Vc||n===Hc||n===Wc||n===Oa||n===Xc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kc||n===Gc)return o===Wt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Vc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Hc)return r.COMPRESSED_R11_EAC;if(n===Wc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Oa)return r.COMPRESSED_RG11_EAC;if(n===Xc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===qc||n===Yc||n===Zc||n===Jc||n===Kc||n===jc||n===$c||n===Qc||n===eh||n===th||n===nh||n===ih||n===sh||n===rh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===qc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$c)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qc)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eh)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===th)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nh)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ih)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sh)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rh)return o===Wt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===oh||n===ah||n===lh)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===oh)return o===Wt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ah)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ch||n===hh||n===Ba||n===uh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ch)return r.COMPRESSED_RED_RGTC1_EXT;if(n===hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===uh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===wr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var _v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yv=`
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

}`,Af=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ii({vertexShader:_v,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Qn(new us(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ef=class extends rs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new Af,x={},y=t.getContextAttributes(),S=null,M=null,A=[],E=[],v=new Ee,T=null,U=null,P=new Xn;P.viewport=new on;let R=new Xn;R.viewport=new on;let O=[P,R],X=new wc,N=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Ae=A[$];return Ae===void 0&&(Ae=new $r,A[$]=Ae),Ae.getTargetRaySpace()},this.getControllerGrip=function($){let Ae=A[$];return Ae===void 0&&(Ae=new $r,A[$]=Ae),Ae.getGripSpace()},this.getHand=function($){let Ae=A[$];return Ae===void 0&&(Ae=new $r,A[$]=Ae),Ae.getHandSpace()};function K($){let Ae=E.indexOf($.inputSource);if(Ae===-1)return;let Ge=A[Ae];Ge!==void 0&&(Ge.update($.inputSource,$.frame,l||o),Ge.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",he);for(let $=0;$<A.length;$++){let Ae=E[$];Ae!==null&&(E[$]=null,A[$].disconnect(Ae))}N=null,k=null,m.reset();for(let $ in x)delete x[$];if(e.setRenderTarget(S),d=null,f=null,h=null,s=null,M=null,Ze.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(v.width,v.height,!1),U!==null){let $=U.camera;$.fov=U.fov,$.zoom=U.zoom,$.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,t)),h},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",W),s.addEventListener("inputsourceschange",he),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ge=null,tt=null,Pe=null;y.depth&&(Pe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ge=y.stencil?Fs:Is,tt=y.stencil?wr:Ji);let nt={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};h=this.getBinding(),f=h.createProjectionLayer(nt),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new ai(f.textureWidth,f.textureHeight,{format:ji,type:pi,depthTexture:new Ns(f.textureWidth,f.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,Ge),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ge={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ge),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new ai(d.framebufferWidth,d.framebufferHeight,{format:ji,type:pi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ze.setContext(s),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function he($){for(let Ae=0;Ae<$.removed.length;Ae++){let Ge=$.removed[Ae],tt=E.indexOf(Ge);tt>=0&&(E[tt]=null,A[tt].disconnect(Ge))}for(let Ae=0;Ae<$.added.length;Ae++){let Ge=$.added[Ae],tt=E.indexOf(Ge);if(tt===-1){for(let nt=0;nt<A.length;nt++)if(nt>=E.length){E.push(Ge),tt=nt;break}else if(E[nt]===null){E[nt]=Ge,tt=nt;break}if(tt===-1)break}let Pe=A[tt];Pe&&Pe.connect(Ge)}}function j($,Ae){Ae===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Ae.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let Ae=$.near,Ge=$.far;m.texture!==null&&(m.depthNear>0&&(Ae=m.depthNear),m.depthFar>0&&(Ge=m.depthFar)),X.near=R.near=P.near=Ae,X.far=R.far=P.far=Ge,(N!==X.near||k!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),N=X.near,k=X.far),X.layers.mask=$.layers.mask|6,P.layers.mask=X.layers.mask&-5,R.layers.mask=X.layers.mask&-3;let tt=$.parent,Pe=X.cameras;j(X,tt);for(let nt=0;nt<Pe.length;nt++)j(Pe[nt],tt);X.projectionMatrix.copy(P.projectionMatrix),X.projectionMatrixInverse.copy(P.projectionMatrixInverse),U===null&&$.isPerspectiveCamera&&(U={camera:$,fov:$.fov,zoom:$.zoom}),re($,X,tt)};function re($,Ae,Ge){Ge===null?$.matrix.copy(Ae.matrixWorld):($.matrix.copy(Ge.matrixWorld),$.matrix.invert(),$.matrix.multiply(Ae.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Ae.projectionMatrix),$.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Kl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function($){return x[$]};let le=null;function Ie($,Ae){if(u=Ae.getViewerPose(l||o),p=Ae,u!==null){let Ge=u.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let tt=!1;Ge.length!==X.cameras.length&&(X.cameras.length=0,tt=!0);for(let rt=0;rt<Ge.length;rt++){let St=Ge[rt],At=null;if(d!==null)At=d.getViewport(St);else{let ye=h.getViewSubImage(f,St);At=ye.viewport,rt===0&&(e.setRenderTargetTextures(M,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(M))}let oe=O[rt];oe===void 0&&(oe=new Xn,oe.layers.enable(rt),oe.viewport=new on,O[rt]=oe),oe.matrix.fromArray(St.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(St.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(At.x,At.y,At.width,At.height),rt===0&&(X.matrix.copy(oe.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),tt===!0&&X.cameras.push(oe)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=n.getBinding();let rt=h.getDepthInformation(Ge[0]);rt&&rt.isValid&&rt.texture&&m.init(rt,s.renderState)}if(Pe&&Pe.includes("camera-access")&&_){e.state.unbindTexture(),h=n.getBinding();for(let rt=0;rt<Ge.length;rt++){let St=Ge[rt].camera;if(St){let At=x[St];At||(At=new pa,x[St]=At);let oe=h.getCameraImage(St);At.sourceTexture=oe}}}}for(let Ge=0;Ge<A.length;Ge++){let tt=E[Ge],Pe=A[Ge];tt!==null&&Pe!==void 0&&Pe.update(tt,Ae,l||o)}le&&le($,Ae),Ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ae}),p=null}let Ze=new Up;Ze.setAnimationLoop(Ie),this.setAnimationLoop=function($){le=$},this.dispose=function(){}}},vv=new zt,Xp=new ht;Xp.set(-1,0,0,0,1,0,0,0,1);function Mv(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,pf(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,y,S,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),h(m,x)):x.isMeshPhongMaterial?(r(m,x),u(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&d(m,x,M)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?c(m,x,y,S):x.isSpriteMaterial?l(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===li&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===li&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=e.get(x),S=y.envMap,M=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(vv.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Xp),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function c(m,x,y,S){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=S*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function l(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function h(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,y){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===li&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let y=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sv(i,e,t,n){let s={},r={};function o(y,S){let M=S.program;n.uniformBlockBinding(y,M,s[y.id])}function a(y,S){let M=s[y.id];M===void 0&&(p(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",m));let A=S.program;n.updateUBOMapping(y,A);let E=e.render.frame;r[y.id]!==E&&(l(y),r[y.id]=E)}function c(y){let S=i.createBuffer(),M=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,A),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function l(y){let S=s[y.id],M=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,v=M.length;E<v;E++){let T=M[E];if(Array.isArray(T))for(let U=0,P=T.length;U<P;U++)u(T[U],E,U,A);else u(T,E,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,S,M,A){if(f(y,S,M,A)===!0){let E=y.__offset,v=y.value;if(Array.isArray(v)){let T=0;for(let U=0;U<v.length;U++){let P=v[U],R=_(P,!0);h(P,y.__data,T),T+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function h(y,S,M){typeof y=="number"||typeof y=="boolean"?S[M]=y:y.isMatrix3?(S[M]=y.elements[0],S[M+1]=y.elements[1],S[M+2]=y.elements[2],S[M+3]=0,S[M+4]=y.elements[3],S[M+5]=y.elements[4],S[M+6]=y.elements[5],S[M+7]=0,S[M+8]=y.elements[6],S[M+9]=y.elements[7],S[M+10]=y.elements[8],S[M+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-M),M):y.toArray(S,M)}function f(y,S,M,A){let E=y.value,v=S+"_"+M;if(Array.isArray(E)){A[v]===void 0&&(A[v]=[]);let T=A[v],U=!1;for(let P=0;P<E.length;P++)d(E[P],T,P)===!0&&(U=!0);return U}return d(E,A,v)}function d(y,S,M){if(S[M]===void 0)return typeof y=="number"||typeof y=="boolean"?S[M]=y:ArrayBuffer.isView(y)?S[M]=y.slice():S[M]=y.clone(),!0;{let A=S[M];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return S[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function p(y){let S=y.uniforms,M=0,A=16;for(let v=0,T=S.length;v<T;v++){let U=Array.isArray(S[v])?S[v]:[S[v]];for(let P=0,R=U.length;P<R;P++){let O=U[P],X=Array.isArray(O.value)?O.value:[O.value],N=Array.isArray(S[v])||Array.isArray(O.value),k=M;for(let W=0,he=X.length;W<he;W++){let j=X[W],re=_(j,N),le=M%A,Ie=le%re.boundary,Ze=le+Ie;M+=Ie,Ze!==0&&A-Ze<re.storage&&(M+=A-Ze),W===0&&(k=M),M+=re.storage}let K=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new K((M-k)/Float32Array.BYTES_PER_ELEMENT),O.__offset=k}}let E=M%A;return E>0&&(M+=A-E),y.__size=M,y.__cache={},this}function _(y,S){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):st("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let S=y.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:x}}var bv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ps=null;function wv(){return ps===null&&(ps=new la(bv,16,16,ir,Ki),ps.name="DFG_LUT",ps.minFilter=ri,ps.magFilter=ri,ps.wrapS=ss,ps.wrapT=ss,ps.generateMipmaps=!1,ps.needsUpdate=!0),ps}var gh=class{constructor(e={}){let{canvas:t=tp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=pi}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,m=new Set([Uc,Dc,Nc]),x=new Set([pi,Ji,fo,wr,Ic,Pc]),y=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,E=null,v=[],T=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ds,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,R=!1,O=null,X=null,N=null,k=null;this._outputColorSpace=si;let K=0,W=0,he=null,j=-1,re=null,le=new on,Ie=new on,Ze=null,$=new mt(0),Ae=0,Ge=t.width,tt=t.height,Pe=1,nt=null,ln=null,rt=new on(0,0,Ge,tt),St=new on(0,0,Ge,tt),At=!1,oe=new cs,ye=new ec,ge=!1,ze=!1,Re=new zt,pt=new z,Je=new on,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pt=!1;function Gt(){return he===null?Pe:1}let B=n;function En(w,F){return t.getContext(w,F)}let Tt,Qt,be,wn,it,ut,C,b,V,fe,se,xe,we,ee,te,ve,D,ne,Q,Me,me,_e,je;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",xt,!1),t.addEventListener("webglcontextcreationerror",Le,!1),B===null){let F="webgl2";if(B=En(F,w),B===null)throw En(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}vt()}catch(w){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",xt,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),ct("WebGLRenderer: "+w.message),w}function vt(){Tt=new Uy(B),Tt.init(),me=new xv(B,Tt),Qt=new wy(B,Tt,e,me),be=new mv(B,Tt),Qt.reversedDepthBuffer&&f&&be.buffers.depth.setReversed(!0),X=B.createFramebuffer(),N=B.createFramebuffer(),k=B.createFramebuffer(),wn=new By(B),it=new tv,ut=new gv(B,Tt,be,it,Qt,me,wn),C=new Dy(P),b=new kg(B),_e=new Sy(B,b),V=new Fy(B,b,wn,_e),fe=new ky(B,V,b,_e,wn),ne=new zy(B,Qt,ut),te=new Ty(it),se=new ev(P,C,Tt,Qt,_e,te),xe=new Mv(P,it),we=new iv,ee=new cv(Tt),D=new My(P,C,be,fe,p,c),ve=new pv(P,fe,Qt),je=new Sv(B,wn,Qt,be),Q=new by(B,Tt,wn),Me=new Oy(B,Tt,wn),wn.programs=se.programs,P.capabilities=Qt,P.extensions=Tt,P.properties=it,P.renderLists=we,P.shadowMap=ve,P.state=be,P.info=wn}_!==pi&&(U=new Vy(_,t.width,t.height,a,s,r));let de=new Ef(P,B);this.xr=de,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=Tt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Tt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Pe},this.setPixelRatio=function(w){w!==void 0&&(Pe=w,this.setSize(Ge,tt,!1))},this.getSize=function(w){return w.set(Ge,tt)},this.setSize=function(w,F,J=!0){if(de.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}Ge=w,tt=F,t.width=Math.floor(w*Pe),t.height=Math.floor(F*Pe),J===!0&&(t.style.width=w+"px",t.style.height=F+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(Ge*Pe,tt*Pe).floor()},this.setDrawingBufferSize=function(w,F,J){Ge=w,tt=F,Pe=J,t.width=Math.floor(w*J),t.height=Math.floor(F*J),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(_===pi){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(le)},this.getViewport=function(w){return w.copy(rt)},this.setViewport=function(w,F,J,G){w.isVector4?rt.set(w.x,w.y,w.z,w.w):rt.set(w,F,J,G),be.viewport(le.copy(rt).multiplyScalar(Gt()).round())},this.getScissor=function(w){return w.copy(St)},this.setScissor=function(w,F,J,G){w.isVector4?St.set(w.x,w.y,w.z,w.w):St.set(w,F,J,G),be.scissor(Ie.copy(St).multiplyScalar(Gt()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(w){be.setScissorTest(At=w)},this.setOpaqueSort=function(w){nt=w},this.setTransparentSort=function(w){ln=w},this.getClearColor=function(w){return w.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,J=!0){let G=0;if(w){let H=!1;if(he!==null){let Te=he.texture.format;H=m.has(Te)}if(H){let Te=he.texture.type,Ve=x.has(Te),Se=D.getClearColor(),Ue=D.getClearAlpha(),qe=Se.r,dt=Se.g,Lt=Se.b;Ve?(y[0]=qe,y[1]=dt,y[2]=Lt,y[3]=Ue,B.clearBufferuiv(B.COLOR,0,y)):(S[0]=qe,S[1]=dt,S[2]=Lt,S[3]=Ue,B.clearBufferiv(B.COLOR,0,S))}else G|=B.COLOR_BUFFER_BIT}F&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",xt,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),D.dispose(),we.dispose(),ee.dispose(),ut.dispose(),it.dispose(),C.dispose(),fe.dispose(),V.dispose(),_e.dispose(),je.dispose(),se.dispose(),de.dispose(),de.removeEventListener("sessionstart",Pd),de.removeEventListener("sessionend",Ld),ur.stop()};function Qe(w){w.preventDefault(),uf("WebGLRenderer: Context Lost."),R=!0}function xt(){uf("WebGLRenderer: Context Restored."),R=!1;let w=wn.autoReset,F=ve.enabled,J=ve.autoUpdate,G=ve.needsUpdate,H=ve.type;vt(),wn.autoReset=w,ve.enabled=F,ve.autoUpdate=J,ve.needsUpdate=G,ve.type=H}function Le(w){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Yt(w){let F=w.target;F.removeEventListener("dispose",Yt),Fn(F)}function Fn(w){Xs(w),it.remove(w)}function Xs(w){let F=it.get(w).programs;F!==void 0&&(F.forEach(function(J){se.releaseProgram(J)}),w.isShaderMaterial&&se.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,J,G,H,Te){F===null&&(F=Et);let Ve=H.isMesh&&H.matrixWorld.determinantAffine()<0,Se=A1(w,F,J,G,H);be.setMaterial(G,Ve);let Ue=J.index,qe=1;if(G.wireframe===!0){if(Ue=V.getWireframeAttribute(J),Ue===void 0)return;qe=2}let dt=J.drawRange,Lt=J.attributes.position,He=dt.start*qe,Nt=(dt.start+dt.count)*qe;Te!==null&&(He=Math.max(He,Te.start*qe),Nt=Math.min(Nt,(Te.start+Te.count)*qe)),Ue!==null?(He=Math.max(He,0),Nt=Math.min(Nt,Ue.count)):Lt!=null&&(He=Math.max(He,0),Nt=Math.min(Nt,Lt.count));let Rn=Nt-He;if(Rn<0||Rn===1/0)return;_e.setup(H,G,Se,J,Ue);let rn,en=Q;if(Ue!==null&&(rn=b.get(Ue),en=Me,en.setIndex(rn)),H.isMesh)G.wireframe===!0?(be.setLineWidth(G.wireframeLinewidth*Gt()),en.setMode(B.LINES)):en.setMode(B.TRIANGLES);else if(H.isLine){let Jn=G.linewidth;Jn===void 0&&(Jn=1),be.setLineWidth(Jn*Gt()),H.isLineSegments?en.setMode(B.LINES):H.isLineLoop?en.setMode(B.LINE_LOOP):en.setMode(B.LINE_STRIP)}else H.isPoints?en.setMode(B.POINTS):H.isSprite&&en.setMode(B.TRIANGLES);if(H.isBatchedMesh)if(Tt.get("WEBGL_multi_draw"))en.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Jn=H._multiDrawStarts,We=H._multiDrawCounts,ii=H._multiDrawCount,Ht=Ue?b.get(Ue).bytesPerElement:1,fr=it.get(G).currentProgram.getUniforms();for(let Kn=0;Kn<ii;Kn++)fr.setValue(B,"_gl_DrawID",Kn),en.render(Jn[Kn]/Ht,We[Kn])}else if(H.isInstancedMesh)en.renderInstances(He,Rn,H.count);else if(J.isInstancedBufferGeometry){let Jn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,We=Math.min(J.instanceCount,Jn);en.renderInstances(He,Rn,We)}else en.render(He,Rn)};function Id(w,F,J,G){O!==null&&w.isNodeMaterial&&O.setObject(G,w),ge===!0&&te.setState(w,J,!1),w.transparent===!0&&w.side===fs&&w.forceSinglePass===!1?(w.side=li,w.needsUpdate=!0,zo(w,F,G),w.side=nr,w.needsUpdate=!0,zo(w,F,G),w.side=fs):zo(w,F,G)}this.compile=function(w,F,J=null){J===null&&(J=w),O!==null&&O.renderStart(w,F,J),E=ee.get(J),E.init(F),T.push(E),J.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),w!==J&&w.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),ze=this.localClippingEnabled,ge=te.init(this.clippingPlanes,ze),ge===!0&&te.setGlobalState(this.clippingPlanes,F),O!==null&&ve.render(E.state.shadowsArray,J,F);let G=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let Te=H.material;if(Te)if(Array.isArray(Te))for(let Ve=0;Ve<Te.length;Ve++){let Se=Te[Ve];Id(Se,J,F,H),G.add(Se)}else Id(Te,J,F,H),G.add(Te)}),E=T.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(w,F,J=null){let G=this.compile(w,F,J);return new Promise(H=>{function Te(){if(G.forEach(function(Ve){let Ue=it.get(Ve).currentProgram;(Ue===void 0||Ue.isReady())&&G.delete(Ve)}),G.size===0){H(w);return}setTimeout(Te,10)}Tt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Qh=null;function w1(w){Qh&&Qh(w)}function Pd(){ur.stop()}function Ld(){ur.start()}let ur=new Up;ur.setAnimationLoop(w1),typeof self<"u"&&ur.setContext(self),this.setAnimationLoop=function(w){Qh=w,de.setAnimationLoop(w),w===null?ur.stop():ur.start()},de.addEventListener("sessionstart",Pd),de.addEventListener("sessionend",Ld),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;O!==null&&O.renderStart(w,F);let J=de.enabled===!0&&de.isPresenting===!0,G=U!==null&&(he===null||J)&&U.begin(P,he);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(F),F=de.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,F,he),E=ee.get(w,T.length),E.init(F),E.state.textureUnits=ut.getTextureUnits(),T.push(E),Re.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ye.setFromArrayCamera(F):oe.setFromProjectionMatrix(Re,Ci,F.reversedDepth),ze=this.localClippingEnabled,ge=te.init(this.clippingPlanes,ze),A=we.get(w,v.length),A.init(),v.push(A),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Ve=P.xr.getDepthSensingMesh();Ve!==null&&eu(Ve,F,-1/0,P.sortObjects)}eu(w,F,0,P.sortObjects),A.finish(),O!==null&&O.updateLights(E.state.lightsArray),P.sortObjects===!0&&A.sort(nt,ln),Pt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Pt&&D.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),ge===!0&&te.beginShadows();let H=E.state.shadowsArray;if(ve.render(H,w,F),ge===!0&&te.endShadows(),(G&&U.hasRenderPass())===!1){let Ve=A.opaque,Se=A.transmissive;if(E.setupLights(),F.isArrayCamera){let Ue=F.cameras;if(Se.length>0)for(let qe=0,dt=Ue.length;qe<dt;qe++){let Lt=Ue[qe];Dd(Ve,Se,w,Lt)}Pt&&D.render(w);for(let qe=0,dt=Ue.length;qe<dt;qe++){let Lt=Ue[qe];Nd(A,w,Lt,Lt.viewport)}}else Se.length>0&&Dd(Ve,Se,w,F),Pt&&D.render(w),Nd(A,w,F)}he!==null&&W===0&&(ut.updateMultisampleRenderTarget(he),ut.updateRenderTargetMipmap(he)),G&&U.end(P),w.isScene===!0&&w.onAfterRender(P,w,F),_e.resetDefaultState(),j=-1,re=null,T.pop(),T.length>0?(E=T[T.length-1],ut.setTextureUnits(E.state.textureUnits),ge===!0&&te.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,O!==null&&O.renderEnd()};function eu(w,F,J,G){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Ve=F.isArrayCamera?ye:oe;if(!w.frustumCulled||w.intersectsFrustum(Ve)){G&&Je.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Re);let Se=fe.update(w),Ue=w.material;Ue.visible&&A.push(w,Se,Ue,J,Je.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let Ve=F.isArrayCamera?ye:oe;if(!w.frustumCulled||w.intersectsFrustum(Ve)){let Se=fe.update(w),Ue=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Je.copy(w.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Je.copy(Se.boundingSphere.center)),Je.applyMatrix4(w.matrixWorld).applyMatrix4(Re)),Array.isArray(Ue)){let qe=Se.groups;for(let dt=0,Lt=qe.length;dt<Lt;dt++){let He=qe[dt],Nt=Ue[He.materialIndex];Nt&&Nt.visible&&A.push(w,Se,Nt,J,Je.z,He,F)}}else Ue.visible&&A.push(w,Se,Ue,J,Je.z,null,F)}}}let Te=w.children;for(let Ve=0,Se=Te.length;Ve<Se;Ve++)eu(Te[Ve],F,J,G)}function Nd(w,F,J,G){let{opaque:H,transmissive:Te,transparent:Ve}=w;E.setupLightsView(J),ge===!0&&te.setGlobalState(P.clippingPlanes,J),G&&be.viewport(le.copy(G)),H.length>0&&ul(H,F,J),Te.length>0&&ul(Te,F,J),Ve.length>0&&ul(Ve,F,J),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function Dd(w,F,J,G){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){let He=Tt.has("EXT_color_buffer_half_float")||Tt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new ai(1,1,{generateMipmaps:!0,type:He?Ki:pi,minFilter:Us,samples:Math.max(4,Qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}let Te=E.state.transmissionRenderTarget[G.id],Ve=G.viewport||le;Te.setSize(Ve.z*P.transmissionResolutionScale,Ve.w*P.transmissionResolutionScale);let Se=P.getRenderTarget(),Ue=P.getActiveCubeFace(),qe=P.getActiveMipmapLevel();P.setRenderTarget(Te),P.getClearColor($),Ae=P.getClearAlpha(),Ae<1&&P.setClearColor(16777215,.5),P.clear(),Pt&&D.render(J);let dt=P.toneMapping;P.toneMapping=ds;let Lt=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),E.setupLightsView(G),ge===!0&&te.setGlobalState(P.clippingPlanes,G),ul(w,J,G),ut.updateMultisampleRenderTarget(Te),ut.updateRenderTargetMipmap(Te),Tt.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let Nt=0,Rn=F.length;Nt<Rn;Nt++){let rn=F[Nt],{object:en,geometry:Jn,material:We,group:ii}=rn;if(We.side===fs&&en.layers.test(G.layers)){let Ht=We.side;We.side=li,We.needsUpdate=!0,Ud(en,J,G,Jn,We,ii),We.side=Ht,We.needsUpdate=!0,He=!0}}He===!0&&(ut.updateMultisampleRenderTarget(Te),ut.updateRenderTargetMipmap(Te))}P.setRenderTarget(Se,Ue,qe),P.setClearColor($,Ae),Lt!==void 0&&(G.viewport=Lt),P.toneMapping=dt}function ul(w,F,J){let G=F.isScene===!0?F.overrideMaterial:null;for(let H=0,Te=w.length;H<Te;H++){let Ve=w[H],{object:Se,geometry:Ue,group:qe}=Ve,dt=Ve.material;dt.allowOverride===!0&&G!==null&&(dt=G),Se.layers.test(J.layers)&&Ud(Se,F,J,Ue,dt,qe)}}function Ud(w,F,J,G,H,Te){O!==null&&H.isNodeMaterial&&O.setObject(w,H),w.onBeforeRender(P,F,J,G,H,Te),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(P,F,J,G,w,Te),H.transparent===!0&&H.side===fs&&H.forceSinglePass===!1?(H.side=li,H.needsUpdate=!0,P.renderBufferDirect(J,F,G,H,w,Te),H.side=nr,H.needsUpdate=!0,P.renderBufferDirect(J,F,G,H,w,Te),H.side=fs):P.renderBufferDirect(J,F,G,H,w,Te),w.onAfterRender(P,F,J,G,H,Te)}function Fd(w){let F=0;for(let J of w)J.texture!==null&&F++;return F}function zo(w,F,J){F.isScene!==!0&&(F=Et);let G=it.get(w),H=E.state.lights,Te=E.state.shadowsArray,Ve=H.state.version,Se=se.getParameters(w,H.state,Te,F,J,E.state.lightProbeGridArray),Ue=se.getProgramCacheKey(Se),qe=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let dt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=C.get(w.envMap||G.environment,dt),G.envMapRotation=G.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,qe===void 0&&(w.addEventListener("dispose",Yt),qe=new Map,G.programs=qe,G.programVariants=new Map);let Lt=qe.get(Ue);if(Lt!==void 0){if(G.currentProgram===Lt&&G.lightsStateVersion===Ve)return Bd(w,Se),Lt}else Se.uniforms=se.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,J,Se),w.onBeforeCompile(Se,P),Lt=se.acquireProgram(Se,Ue),qe.set(Ue,Lt),G.uniforms=Se.uniforms;let He=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(He.clippingPlanes=te.uniform),Bd(w,Se),G.needsLights=R1(w),G.lightsStateVersion=Ve,G.needsLights&&(He.ambientLightColor.value=H.state.ambient,He.lightProbe.value=H.state.probe,He.sunLights.value=H.state.sun,He.sunLightShadows.value=H.state.sunShadow,He.directionalLights.value=H.state.directional,He.directionalLightShadows.value=H.state.directionalShadow,He.spotLights.value=H.state.spot,He.spotLightShadows.value=H.state.spotShadow,He.rectAreaLights.value=H.state.rectArea,He.ltc_1.value=H.state.rectAreaLTC1,He.ltc_2.value=H.state.rectAreaLTC2,He.pointLights.value=H.state.point,He.pointLightShadows.value=H.state.pointShadow,He.hemisphereLights.value=H.state.hemi,He.sunShadowMatrix.value=H.state.sunShadowMatrix,He.sunShadowCascade.value=H.state.sunShadowCascade,He.directionalShadowMatrix.value=H.state.directionalShadowMatrix,He.spotLightMatrix.value=H.state.spotLightMatrix,He.spotLightMap.value=H.state.spotLightMap,He.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=Fd(E.state.lightProbeGridArray),G.currentProgram=Lt,G.uniformsList=null,Lt}function T1(w,F,J,G,H){let Te=it.get(w),Ve=Te.currentProgram.id+","+G+","+H,Se=Te.programVariants.get(Ve);return Se===void 0?(Se=zo(w,F,J),Te.programVariants.set(Ve,Se)):(Te.currentProgram=Se,Te.uniformsList=null,Te.outputColorSpace=G,Te.toneMapping=H),Se}function Od(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=mo.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function Bd(w,F){let J=it.get(w);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function A1(w,F,J,G,H){F.isScene!==!0&&(F=Et),ut.resetTextureUnits();let Te=F.fog,Ve=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,Se=he===null?P.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Dt.workingColorSpace,Ue=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,qe=C.get(G.envMap||Ve,Ue),dt=G.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Lt=!!J.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),He=!!J.morphAttributes.position,Nt=!!J.morphAttributes.normal,Rn=!!J.morphAttributes.color,rn=ds;G.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(rn=P.toneMapping);let en=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Jn=en!==void 0?en.length:0,We=it.get(G),ii=E.state.lights;if(ge===!0&&(ze===!0||w!==re)){let yn=w===re&&G.id===j;te.setState(G,w,yn)}let Ht=!1,fr=!1;G.version===We.__version?We.needsLights&&We.lightsStateVersion!==ii.state.version||H.isBatchedMesh&&We.batching===!1||!H.isBatchedMesh&&We.batching===!0||H.isBatchedMesh&&We.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&We.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&We.instancing===!1||!H.isInstancedMesh&&We.instancing===!0||H.isSkinnedMesh&&We.skinning===!1||!H.isSkinnedMesh&&We.skinning===!0||H.isInstancedMesh&&We.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&We.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&We.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&We.instancingMorph===!1&&H.morphTexture!==null||We.envMap!==qe||G.fog===!0&&We.fog!==Te||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==te.numPlanes||We.numIntersection!==te.numIntersection)||We.vertexAlphas!==dt||We.vertexTangents!==Lt||We.morphTargets!==He||We.morphNormals!==Nt||We.morphColors!==Rn||We.morphTargetsCount!==Jn||We.numLightProbeGrids!==Fd(E.state.lightProbeGridArray)?Ht=!0:(We.outputColorSpace!==Se||We.toneMapping!==rn)&&(fr=!0):(Ht=!0,We.__version=G.version);let Kn=We.currentProgram;(Ht===!0||fr===!0)&&(Kn=fr===!0?T1(G,F,H,Se,rn):zo(G,F,H),O&&G.isNodeMaterial&&O.onUpdateProgram(G,Kn,We));let fl=!1,qs=!1,dr=!1,Bt=Kn.getUniforms(),Wn=We.uniforms;if(be.useProgram(Kn.program)&&(fl=!0,qs=!0,dr=!0),G.id!==j&&(j=G.id,qs=!0),fl||re!==w){be.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Bt.setValue(B,"projectionMatrix",w.projectionMatrix),Bt.setValue(B,"viewMatrix",w.matrixWorldInverse);let On=Bt.map.cameraPosition;On!==void 0&&On.setValue(B,pt.setFromMatrixPosition(w.matrixWorld)),Qt.logarithmicDepthBuffer&&Bt.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Bt.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),re!==w&&(re=w,qs=!0,dr=!0)}if(We.needsLights&&(ii.state.sunShadowMap.length>0&&Bt.setValue(B,"sunShadowMap",ii.state.sunShadowMap,ut),ii.state.directionalShadowMap.length>0&&Bt.setValue(B,"directionalShadowMap",ii.state.directionalShadowMap,ut),ii.state.spotShadowMap.length>0&&Bt.setValue(B,"spotShadowMap",ii.state.spotShadowMap,ut),ii.state.pointShadowMap.length>0&&Bt.setValue(B,"pointShadowMap",ii.state.pointShadowMap,ut)),H.isSkinnedMesh){Bt.setOptional(B,H,"bindMatrix"),Bt.setOptional(B,H,"bindMatrixInverse");let yn=H.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),Bt.setValue(B,"boneTexture",yn.boneTexture,ut))}H.isBatchedMesh&&(Bt.setOptional(B,H,"batchingTexture"),Bt.setValue(B,"batchingTexture",H._matricesTexture,ut),Bt.setOptional(B,H,"batchingIdTexture"),Bt.setValue(B,"batchingIdTexture",H._indirectTexture,ut),Bt.setOptional(B,H,"batchingColorTexture"),H._colorsTexture!==null&&Bt.setValue(B,"batchingColorTexture",H._colorsTexture,ut));let Wi=J.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&ne.update(H,J,Kn),(qs||We.receiveShadow!==H.receiveShadow)&&(We.receiveShadow=H.receiveShadow,Bt.setValue(B,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(Wn.envMapIntensity.value=F.environmentIntensity),Wn.dfgLUT!==void 0&&(Wn.dfgLUT.value=wv()),qs){if(Bt.setValue(B,"toneMappingExposure",P.toneMappingExposure),We.needsLights&&E1(Wn,dr),Te&&G.fog===!0&&xe.refreshFogUniforms(Wn,Te),xe.refreshMaterialUniforms(Wn,G,Pe,tt,E.state.transmissionRenderTarget[w.id]),We.needsLights&&We.numLightProbeGrids>0){let yn=M,On=0;for(let Ss of E.state.lightProbeGridArray)Ss.texture!==null&&(yn.textures[On]=Ss.texture,yn.min[On]=Ss.boundingBox.min,yn.max[On]=Ss.boundingBox.max,yn.resolution[On]=Ss.resolution,On++);for(let Ss in yn)yn[Ss].length=On;Wn.probesSH.value=yn.textures,Wn.probesMin.value=yn.min,Wn.probesMax.value=yn.max,Wn.probesResolution.value=yn.resolution}mo.upload(B,Od(We),Wn,ut)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(mo.upload(B,Od(We),Wn,ut),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Bt.setValue(B,"center",H.center),Bt.setValue(B,"modelViewMatrix",H.modelViewMatrix),Bt.setValue(B,"normalMatrix",H.normalMatrix),Bt.setValue(B,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let yn=G.uniformsGroups;for(let On=0,Ss=yn.length;On<Ss;On++){let kd=yn[On];je.update(kd,Kn),je.bind(kd,Kn)}}return Kn}function E1(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function R1(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(w,F,J){let G=it.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),it.get(w.texture).__webglTexture=F,it.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:J,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let J=it.get(w);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,J=0){he=w,K=F,W=J;let G=null,H=!1,Te=!1;if(w){let Se=it.get(w);if(Se.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(B.FRAMEBUFFER,Se.__webglFramebuffer),le.copy(w.viewport),Ie.copy(w.scissor),Ze=w.scissorTest,be.viewport(le),be.scissor(Ie),be.setScissorTest(Ze),j=-1;return}else if(Se.__webglFramebuffer===void 0)ut.setupRenderTarget(w);else if(Se.__hasExternalTextures)ut.rebindTextures(w,it.get(w.texture).__webglTexture,it.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let dt=w.depthTexture;if(Se.__boundDepthTexture!==dt){if(dt!==null&&it.has(dt)&&(w.width!==dt.image.width||w.height!==dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ut.setupDepthRenderbuffer(w)}}let Ue=w.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(Te=!0);let qe=it.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qe[F])?G=qe[F][J]:G=qe[F],H=!0):w.samples>0&&ut.useMultisampledRTT(w)===!1?G=it.get(w).__webglMultisampledFramebuffer:Array.isArray(qe)?G=qe[J]:G=qe,le.copy(w.viewport),Ie.copy(w.scissor),Ze=w.scissorTest}else le.copy(rt).multiplyScalar(Pe).floor(),Ie.copy(St).multiplyScalar(Pe).floor(),Ze=At;if(J!==0&&(G=X),be.bindFramebuffer(B.FRAMEBUFFER,G)&&be.drawBuffers(w,G),be.viewport(le),be.scissor(Ie),be.setScissorTest(Ze),H){let Se=it.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,Se.__webglTexture,J)}else if(Te){let Se=F;for(let Ue=0;Ue<w.textures.length;Ue++){let qe=it.get(w.textures[Ue]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ue,qe.__webglTexture,J,Se)}}else if(w!==null&&J!==0){let Se=it.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Se.__webglTexture,J)}j=-1};function zd(w){let F=it.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=Qt.textureFormatReadable(w.format),F.__typeReadable=Qt.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,J,G,H,Te,Ve,Se=0){if(!(w&&w.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=it.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ue=Ue[Ve],Array.isArray(Ue)&&(Ue=Ue[0])),Ue){be.bindFramebuffer(B.FRAMEBUFFER,Ue);try{let qe=w.textures[Se],dt=qe.format,Lt=qe.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Se);let He=zd(qe);if(He.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-G&&J>=0&&J<=w.height-H&&B.readPixels(F,J,G,H,me.convert(dt),me.convert(Lt),Te)}finally{let qe=he!==null?it.get(he).__webglFramebuffer:null;be.bindFramebuffer(B.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(w,F,J,G,H,Te,Ve,Se=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=it.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ue=Ue[Ve],Array.isArray(Ue)&&(Ue=Ue[0])),Ue)if(F>=0&&F<=w.width-G&&J>=0&&J<=w.height-H){be.bindFramebuffer(B.FRAMEBUFFER,Ue);let qe=w.textures[Se],dt=qe.format,Lt=qe.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Se);let He=zd(qe);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Nt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Nt),B.bufferData(B.PIXEL_PACK_BUFFER,Te.byteLength,B.STREAM_READ),B.readPixels(F,J,G,H,me.convert(dt),me.convert(Lt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Rn=he!==null?it.get(he).__webglFramebuffer:null;be.bindFramebuffer(B.FRAMEBUFFER,Rn);let rn=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await ip(B,rn,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Nt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Te),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Nt),B.deleteSync(rn),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,J=0){let G=Math.pow(2,-J),H=Math.floor(w.image.width*G),Te=Math.floor(w.image.height*G),Ve=F!==null?F.x:0,Se=F!==null?F.y:0;ut.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,Ve,Se,H,Te),be.unbindTexture()},this.copyTextureToTexture=function(w,F,J=null,G=null,H=0,Te=0){let Ve,Se,Ue,qe,dt,Lt,He,Nt,Rn,rn=w.isCompressedTexture?w.mipmaps[Te]:w.image;if(J!==null)Ve=J.max.x-J.min.x,Se=J.max.y-J.min.y,Ue=J.isBox3?J.max.z-J.min.z:1,qe=J.min.x,dt=J.min.y,Lt=J.isBox3?J.min.z:0;else{let Bt=Math.pow(2,-H);Ve=Math.floor(rn.width*Bt),Se=Math.floor(rn.height*Bt),w.isDataArrayTexture?Ue=rn.depth:w.isData3DTexture?Ue=Math.floor(rn.depth*Bt):Ue=1,qe=0,dt=0,Lt=0}G!==null?(He=G.x,Nt=G.y,Rn=G.z):(He=0,Nt=0,Rn=0);let en=me.convert(F.format),Jn=me.convert(F.type),We;F.isData3DTexture?(ut.setTexture3D(F,0),We=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ut.setTexture2DArray(F,0),We=B.TEXTURE_2D_ARRAY):(ut.setTexture2D(F,0),We=B.TEXTURE_2D),be.activeTexture(B.TEXTURE0),be.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),be.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),be.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let ii=be.getParameter(B.UNPACK_ROW_LENGTH),Ht=be.getParameter(B.UNPACK_IMAGE_HEIGHT),fr=be.getParameter(B.UNPACK_SKIP_PIXELS),Kn=be.getParameter(B.UNPACK_SKIP_ROWS),fl=be.getParameter(B.UNPACK_SKIP_IMAGES);be.pixelStorei(B.UNPACK_ROW_LENGTH,rn.width),be.pixelStorei(B.UNPACK_IMAGE_HEIGHT,rn.height),be.pixelStorei(B.UNPACK_SKIP_PIXELS,qe),be.pixelStorei(B.UNPACK_SKIP_ROWS,dt),be.pixelStorei(B.UNPACK_SKIP_IMAGES,Lt);let qs=w.isDataArrayTexture||w.isData3DTexture,dr=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let Bt=it.get(w),Wn=it.get(F),Wi=it.get(Bt.__renderTarget),yn=it.get(Wn.__renderTarget);be.bindFramebuffer(B.READ_FRAMEBUFFER,Wi.__webglFramebuffer),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,yn.__webglFramebuffer);for(let On=0;On<Ue;On++)qs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,it.get(w).__webglTexture,H,Lt+On),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,it.get(F).__webglTexture,Te,Rn+On)),B.blitFramebuffer(qe,dt,qe+Ve,dt+Se,He,Nt,He+Ve,Nt+Se,B.DEPTH_BUFFER_BIT,B.NEAREST);be.bindFramebuffer(B.READ_FRAMEBUFFER,null),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||it.has(w)){let Bt=it.get(w),Wn=it.get(F);be.bindFramebuffer(B.READ_FRAMEBUFFER,N),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let Wi=0;Wi<Ue;Wi++)qs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Bt.__webglTexture,H,Lt+Wi):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Bt.__webglTexture,H),dr?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Wn.__webglTexture,Te,Rn+Wi):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Wn.__webglTexture,Te),H!==0?B.blitFramebuffer(qe,dt,qe+Ve,dt+Se,He,Nt,He+Ve,Nt+Se,B.COLOR_BUFFER_BIT,B.NEAREST):dr?B.copyTexSubImage3D(We,Te,He,Nt,Rn+Wi,qe,dt,Ve,Se):B.copyTexSubImage2D(We,Te,He,Nt,qe,dt,Ve,Se);be.bindFramebuffer(B.READ_FRAMEBUFFER,null),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else dr?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(We,Te,He,Nt,Rn,Ve,Se,Ue,en,Jn,rn.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(We,Te,He,Nt,Rn,Ve,Se,Ue,en,rn.data):B.texSubImage3D(We,Te,He,Nt,Rn,Ve,Se,Ue,en,Jn,rn):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Te,He,Nt,Ve,Se,en,Jn,rn.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Te,He,Nt,rn.width,rn.height,en,rn.data):B.texSubImage2D(B.TEXTURE_2D,Te,He,Nt,Ve,Se,en,Jn,rn);be.pixelStorei(B.UNPACK_ROW_LENGTH,ii),be.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ht),be.pixelStorei(B.UNPACK_SKIP_PIXELS,fr),be.pixelStorei(B.UNPACK_SKIP_ROWS,Kn),be.pixelStorei(B.UNPACK_SKIP_IMAGES,fl),Te===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(We),be.unbindTexture()},this.initRenderTarget=function(w){it.get(w).__webglFramebuffer===void 0&&ut.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ut.setTextureCube(w,0):w.isData3DTexture?ut.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ut.setTexture2DArray(w,0):ut.setTexture2D(w,0),be.unbindTexture()},this.resetState=function(){K=0,W=0,he=null,be.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}};var Ha=new z;function Li(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ha.copy(e),Ha[n]=0,Ha.normalize();let l=.5*o/(o+a),u=1-Ha.angleTo(i)/c;return Math.sign(Ha[t])===1?u*l:a/(o+a)+l+l*(1-u)}var yh=class i extends hs{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new z,l=new z,u=new z(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,_=new z,m=.5/o;for(let x=0,y=0;x<h.length;x+=3,y+=2)switch(c.fromArray(h,x),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),h[x+0]=u.x*Math.sign(c.x)+l.x*r,h[x+1]=u.y*Math.sign(c.y)+l.y*r,h[x+2]=u.z*Math.sign(c.z)+l.z*r,f[x+0]=l.x,f[x+1]=l.y,f[x+2]=l.z,Math.floor(x/p)){case 0:_.set(1,0,0),d[y+0]=Li(_,l,"z","y",r,n),d[y+1]=1-Li(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),d[y+0]=1-Li(_,l,"z","y",r,n),d[y+1]=1-Li(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),d[y+0]=1-Li(_,l,"x","z",r,e),d[y+1]=Li(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[y+0]=1-Li(_,l,"x","z",r,e),d[y+1]=1-Li(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[y+0]=1-Li(_,l,"x","y",r,e),d[y+1]=1-Li(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),d[y+0]=Li(_,l,"x","y",r,e),d[y+1]=1-Li(_,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Wa=[{id:"lane",name:"\u4E95\u5DF7 \xB7 16 \u53F7\u5355\u95F4",x:-143.4,y:22.7,ny:-1,type:"bed",model:"Bedsit",w:3.78,d:5,text:"18.9 \u33A1 \u6837\u95F4\u3002\u5E8A\u3001\u4E66\u684C\u4E0E\u7089\u53F0\u5171\u7528\u4E00\u6247\u7A97\uFF0C\u6574\u6237\u9762\u79EF\u53E6\u89C1\u751F\u6D3B\u624B\u8D26\u3002"},{id:"shop",name:"\u65E9\u5B89\u4FBF\u5229\u5E97",x:-156.4,y:19.33,ny:1,type:"shop",w:7,d:8,goods:"\u8C46\u4E73\u9762\u5305",cost:5,open:5,end:23,text:"\u65E9\u73ED\u521A\u5230\u7684\u65B0\u9C9C\u9762\u5305\u3002\u4E0A\u591C\u73ED\u7684\u4EBA\uFF0C\u4E5F\u80FD\u8D76\u4E0A\u7B2C\u4E00\u7089\u3002"},{id:"north",name:"\u5317\u5DF7 \xB7 \u591C\u73ED\u5BBF\u820D",x:-132,y:60.34,ny:-1,w:4.1,d:4.65,type:"flat",text:"\u95FB\u9752\u7684\u591C\u73ED\u7ED3\u675F\u540E\u8981\u62C9\u4E0A\u906E\u5149\u5E18\u3002\u4E66\u67B6\u4E0E\u9910\u684C\u90FD\u5728\u5E8A\u8FB9\u3002",bunk:!0},{id:"east",name:"\u4E1C\u5CB8 \xB7 \u51FA\u79DF\u5C4B",x:106,y:-126.64,ny:-1,w:5,d:7,type:"flat",text:"\u9646\u5C9A\u6BCF\u5929\u8FC7\u6CB3\u51FA\u644A\u3002\u6309 P \u8BD5\u8BD5\u5E02\u573A\u8FB9\u7684\u66F4\u65B0\u4F4F\u5B85\u3002",bunk:!0},{id:"studio",name:"\u4E07\u8BED\u8857 \xB7 \u66F4\u65B0\u4F4F\u5B85",x:164,y:45.67,ny:-1,w:6.25,d:8,type:"flat",text:"\u4ECE\u4E1C\u5CB8\u642C\u56DE\u644A\u4F4D\u65C1\uFF0C\u901A\u52E4\u7F29\u77ED\uFF0C\u4F46\u6BCF\u6708\u591A\u652F\u51FA 130 C\u3002",policyC:!0},{id:"villa",name:"\u767D\u6C99\u5CB8 \xB7 \u4E34\u6C34\u4F1A\u5BA2\u5385",x:-12.5,y:-132,ny:-1,w:7,d:6,type:"salon",text:"\u5468\u5C91\u5BB6\u7684\u4F1A\u5BA2\u5385\u3002\u4EC5\u8FD9\u95F4\u8D77\u5C45\u7A7A\u95F4\u5C31\u8D85\u8FC7\u4E95\u5DF7\u4E24\u95F4\u6837\u95F4\u7684\u9762\u79EF\u3002",model:"Salon"},{id:"strand",name:"\u5357\u5CB8 \xB7 \u5496\u5561\u5E08\u4E4B\u5BB6",x:-13,y:-148.75,ny:1,w:6,d:8,type:"flat",text:"\u7530\u79BE\u4E0A\u65E9\u73ED\u3002\u9910\u53F0\u4E0A\u603B\u6709\u4E00\u676F\u8BD5\u51B2\uFF0C\u684C\u8FB9\u8BB0\u7740\u7B2C\u4E00\u73ED\u6E21\u8239\u3002",accent:9979452},{id:"court",name:"\u5317\u82D1 \xB7 \u5BB6\u5EAD\u516C\u5BD3",x:-55,y:93.64,ny:-1,w:8,d:8.5,type:"flat",text:"\u5B89\u5B81\u628A\u9910\u684C\u7559\u4F5C\u5907\u8BFE\u684C\u3002\u5367\u5BA4\u4E0E\u516C\u5171\u8D77\u5C45\u5206\u5F00\uFF0C\u653E\u5B66\u540E\u53EF\u4EE5\u4E00\u8FB9\u505A\u996D\u4E00\u8FB9\u8F85\u5BFC\u529F\u8BFE\u3002",double:!0},{id:"commons",name:"\u677E\u5EAD \xB7 \u5408\u4F5C\u4F4F\u5B85",x:54,y:144.61,ny:-1,w:8,d:8,type:"flat",text:"\u9648\u8DEF\u628A\u9760\u7A97\u4E00\u89D2\u7559\u7ED9\u90BB\u91CC\u6362\u4E66\u3002\u697C\u5916\u7684\u5171\u4EAB\u5EAD\u9662\u5EF6\u7EED\u4E86\u5BA2\u5385\u3002",books:!0},{id:"west",name:"\u8239\u5DE5\u91CC \xB7 \u5408\u79DF\u623F",x:-120,y:-125.5,ny:-1,w:4.5,d:6,type:"flat",text:"\u6C99\u66FC\u628A\u4E0D\u540C\u73ED\u6B21\u7684\u5DE5\u670D\u5206\u5C42\u6536\u597D\u3002\u4E24\u5F20\u5E8A\u5171\u7528\u4E00\u4E2A\u6D17\u624B\u6C60\u3002",bunk:!0,accent:12149822},{id:"SG",name:"\u7EC4\u5C4B \xB7 \u67B6\u7A7A\u5C42\u95E8\u5385",x:-22,y:44.86,ny:-1,w:7.6,d:8,type:"flat",text:"\u97E9\u6885\u7684\u5BA2\u5385\u4E0E\u996D\u684C\u76F8\u8FDE\u3002\u697C\u4E0B\u67B6\u7A7A\u5C42\u7559\u7ED9\u90BB\u5C45\u906E\u9634\u3001\u804A\u5929\u3002",double:!0,accent:3374194},{id:"CN",name:"\u4E0A\u6D77 \xB7 \u5C0F\u533A\u95E8\u5385",x:-17.5,y:7.24,ny:-1,w:8,d:6.8,type:"flat",text:"\u95E8\u7981\u540E\u662F\u4E0A\u697C\u7684\u5165\u53E3\u3002\u9633\u53F0\u8FB9\u7684\u7EFF\u690D\u548C\u667E\u8863\u67B6\u6324\u5728\u4E00\u8D77\u3002",double:!0,accent:8602695},{id:"US",name:"\u5E15\u8428\u8FEA\u7EB3 \xB7 \u95E8\u5ECA",x:7.62,y:-12.62,ny:0,w:9,d:7,type:"flat",text:"\u4ECE\u8349\u576A\u7ECF\u8FC7\u524D\u5ECA\u62B5\u8FBE\u5BA2\u5385\u3002\u82B1\u56ED\u7559\u7ED9\u4E00\u6237\u4EBA\u5BB6\uFF0C\u5BA4\u5185\u53EF\u4EE5\u56F4\u7740\u6C99\u53D1\u8D70\u3002",nx:-1,books:!0,accent:4874621},{id:"JP",name:"\u4E1C\u4EAC \xB7 \u7384\u5173",x:-8.02,y:-16.51,ny:0,w:4,d:7,type:"flat",text:"\u7384\u5173\u5185\u53EA\u6709\u4E00\u6761\u7EB5\u5411\u901A\u9053\u3002\u4F4E\u5E8A\u4E0E\u77EE\u684C\u628A\u6709\u9650\u7684\u7A97\u524D\u7A7A\u95F4\u7559\u51FA\u6765\u3002",nx:1,tatami:!0},{id:"cafe",name:"\u6F6E\u6C50\u9762\u5305\u623F",x:125,y:26.52,ny:1,w:6.4,d:6.6,type:"cafe",text:"\u6BCF\u5929\u65E9\u4E0A\u4E03\u70B9\u5F00\u7089\u3002\u65E7\u6E2F\u6709\u4E86\u5199\u5B57\u697C\uFF0C\u5496\u5561\u7684\u9500\u91CF\u4E5F\u8DDF\u7740\u6DA8\u3002",model:"Bakery",goods:"\u624B\u51B2\u5496\u5561",cost:12,open:7,end:19,exitX:.58,useY:-.2},{id:"supper",name:"\u4E07\u8BED\u665A\u5E02",x:137,y:26.06,ny:1,w:8.3,d:8,type:"shop",text:"\u4ECE\u5357\u5CB8\u8D76\u6765\u7684\u644A\u4E3B\u5E26\u6765\u4E86\u9999\u6599\u548C\u9C9C\u6A59\u3002\u5165\u591C\u540E\u644A\u706F\u4F1A\u4E00\u76F4\u4EAE\u5230\u5341\u4E00\u70B9\u3002",goods:"\u9999\u6A59\u996D\u76D2",cost:9,open:17,end:23,hostAt:[-.89,2.23]},{id:"clinic",name:"\u6CB3\u6E7E\u793E\u533A\u8BCA\u6240",x:119,y:-148.64,ny:1,w:8.4,d:8,type:"service",text:"\u4ECE\u5DE5\u4F5C\u5730\u56DE\u5230\u6CB3\u6E7E\u590D\u8BCA\uFF0C\u8FC7\u6CB3\u7684\u65B9\u5F0F\u4E5F\u51B3\u5B9A\u4E86\u770B\u75C5\u7684\u8017\u65F6\u3002",hostAt:[.24,2.1],action:"\u9886\u53D6\u968F\u8EAB\u6025\u6551\u5305"},{id:"library",name:"\u677E\u5EAD\u56FE\u4E66\u9986",x:61,y:117.74,ny:-1,w:9,d:9,type:"service",text:"\u9760\u7A97\u7684\u5EA7\u4F4D\u5F88\u5B89\u9759\u3002\u4E00\u672C\u300A\u4E24\u5CB8\u4E4B\u95F4\u300B\u8BB0\u5F55\u4E86\u6E21\u53E3\u548C\u7801\u5934\u7684\u8FC7\u53BB\u3002",hostAt:[-.57,2.1],action:"\u501F\u9605\u300A\u4E24\u5CB8\u4E4B\u95F4\u300B"},{id:"cargo",name:"\u897F\u57E0 \xB7 \u5206\u62E3\u4ED3",x:-149.65,y:-31.29,ny:-1,w:11,d:9,type:"service",text:"\u628A\u5305\u88F9\u9001\u5230\u4E95\u5DF7\u4FBF\u5229\u5E97\u3002\u65E9\u73ED\u5F00\u59CB\u524D\uFF0C\u8FD9\u91CC\u6700\u5FD9\u3002",hostAt:[.55,2.12],action:"\u63A5\u5355 \xB7 \u9001\u5F80\u65E9\u5B89\u4FBF\u5229\u5E97"},{id:"office",name:"\u6F6E\u95E8 \xB7 \u8054\u5408\u529E\u516C",x:110,y:-32.42,ny:-1,w:10,d:8,type:"service",text:"\u529E\u516C\u5BA4\u77ED\u73ED\uFF0C\u6BCF\u6B21 30 \u5206\u949F\u3002\u65F6\u95F4\u4F1A\u63A8\u8FDB\uFF0C\u9519\u8FC7\u672B\u73ED\u8F66\u5C31\u53EA\u80FD\u8D70\u8DEF\u56DE\u5BB6\u4E86\u3002",hostAt:[.34,2.18],action:"\u6574\u7406\u8D26\u5355 \xB7 30 \u5206\u949F / 14 C"},{id:"print",name:"\u65E7\u7EBA\u7EC7\u573A \xB7 \u7248\u753B\u5BA4",x:-139,y:93.66,ny:-1,w:8,d:8,type:"service",text:"\u65E7\u8F66\u95F4\u4FDD\u7559\u4E86\u5DE5\u4F5C\u53F0\u3002\u4ECA\u5929\u53EF\u4EE5\u5370\u4E00\u5F20\u63CF\u7ED8\u6EE8\u6C34\u5CB8\u7EBF\u7684\u9650\u91CF\u660E\u4FE1\u7247\u3002",hostAt:[.48,2.13],action:"\u5370\u5236\u660E\u4FE1\u7247"}];var bt=i=>document.getElementById(i),Oe=Math.PI,wo=2*Oe,{cos:$e,sin:ce,abs:ae,min:It,max:Ft,hypot:gt,atan2:fi}=Math,ys=z,In=(i,e,t)=>Ft(e,It(i,t)),hi=(i,e,t)=>i+(e-i)*t,Vs=516;function Dn(){return Vs=Math.imul(Vs,1664525)+1013904223>>>0,Vs/4294967296}var gn=i=>i[Math.floor(Dn()*i.length)],tn=i=>(Dn()-.5)*i*2,mn=new sa,pn=new Xn(34,1,.06,1600),ti=new gh({canvas:bt("stage"),antialias:!0,alpha:!1,powerPreference:"low-power",preserveDrawingBuffer:!1});ti.shadowMap.enabled=!0;ti.shadowMap.type=vr;ti.shadowMap.autoUpdate=!1;mn.background=new mt(12115674);var Ar=new Ea(16775151,15842477,1.82),un=new ao(16772037,2.1),nd=new ao(12839679,.48);un.castShadow=!0;un.shadow.mapSize.set(2048,2048);un.shadow.bias=-28e-5;un.shadow.normalBias=.025;un.shadow.radius=3.2;Object.assign(un.shadow.camera,{left:-27,right:27,top:27,bottom:-27,near:.8,far:115});nd.position.set(-15,8,-20);mn.add(Ar,un,un.target,nd);var q=16772551,wt=16775135,et=16438944,Ke=13981501,dn=10765363,um=7749435,pe=11889728,Fe=14260309,ke=7620402,qt=9486236,ie=2324088,Ce=2637387,ft=5410715,jt=4416132,Be=16758058,Vt=6589507,Kt=2717528,lt=15764604,kt=(i,e=1)=>new mt(i).multiplyScalar(e);function $t(i,e=0,t=0,n=0){return i.position.set(e,t,n),i}function Y(i,e,t,n,s=0){let r=new Rs;return i.add(r),r.rotation.y=s,$t(r,e,t,n)}var sn=Y(mn),Fi=Y(mn),fm=Y(sn);Fi.visible=!1;var dm={value:new on},id={value:0},pm={value:0},zf={value:0},mm={value:0},Ev=new Ds(.5,9,7),To=!1,Rf=new Map,Cf=new Map;function sl(i,e){return Rf.has(i)||Rf.set(i,e()),Rf.get(i)}function _o(i="clay"){if(Cf.has(i))return Cf.get(i);let e=new Ta({color:16777215}),t={clay:"diffuseColor.rgb*=.966+.065*n;",glaze:"diffuseColor.rgb*=.89+.14*n;diffuseColor.rgb+=vec3(.16,.13,.11)*smoothstep(.86,.95,sin(q.x*12.+q.z*9.));",steel:"diffuseColor.rgb*=.89+.11*n+.18*sin(q.y*5.);diffuseColor.rgb+=.044;",road:"vec2 patch5=fract(q.xz*vec2(.22,.29));float a5=noise2(q.xz*.6);diffuseColor.rgb*=.68+.067*n+.21*a5+.06*smoothstep(.003,.018,min(patch5.x,patch5.y));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.32,.48,.54),wet*smoothstep(.46,.92,a5)*.51);",wood:"float j=sin((q.y*3.+q.z*.6+q.x*.11+n*.19)*35.);diffuseColor.rgb*=.90+.068*j+.105*n+.11*noise2(vec2(q.x*.84+q.z,q.y*9.));",plaster:"diffuseColor.rgb*=.84+.12*n+.105*noise2(q.xy*2.+q.z)+.022*sin(q.y*32.+n)+.07*smoothstep(0.,2.,q.y);",brick:"vec2 b=q.xy+vec2(q.z,0.);b*=vec2(2.35,4.9);b.x+=.5*mod(floor(b.y),2.);float f=min(fract(b.x)*2.,fract(b.y));diffuseColor.rgb=mix(diffuseColor.rgb*(.92+.18*hash(floor(b))+.05*n),vec3(.88,.65,.46),.29*(1.-smoothstep(.03,.115,f)));",felt:"diffuseColor.rgb*=.92+.078*n+.054*sin((q.x+q.z)*27.+sin(q.y*3.));",grass:"float gf=noise2(q.xz*.82);diffuseColor.rgb=mix(diffuseColor.rgb, vec3(.53,.34,.14),smoothstep(.71,.97,gf)*.73);diffuseColor.rgb*=.69+.36*gf+.16*noise2(q.xz*9.);",paving:"diffuseColor.rgb*=.89+.08*n+.13*noise2(q.xz*1.7);vec2 tile=fract(q.xz*vec2(.88,1.4));diffuseColor.rgb*=.92+.08*smoothstep(.005,.035,min(tile.x,tile.y));float puddle=smoothstep(.48,.8,noise2(q.xz*.91));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.37,.52,.58),(.19+.48*puddle)*wet);diffuseColor.rgb+=wet*puddle*.12*smoothstep(.4,.7,noise2(q.xz*vec2(.4,9.)));",glass:"float l=fract(q.y*.31);float g5=noise2(q.xz*.25+vec2(0.,q.y*.25));diffuseColor.rgb*=.49+.67*l+.38*g5;diffuseColor.rgb+=vec3(.075,.129,.159)*smoothstep(.32,.76,l)*(.6+g5);diffuseColor.rgb+=vec3(.115,.138,.14)*smoothstep(.79,.825,fract((q.x+q.z)*.72+q.y*.42));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.45,.68,.19),light5*.4);",canopy:"diffuseColor.rgb*=.49+.069*clamp(q.y,0.,6.)+.1*n+.29*noise2(q.xz*4.);if(season>0. && !(q.x<0.&&q.x> -76.&&q.z< -32.&&q.z> -76.)){float shift=noise2(q.xz*.21);diffuseColor.rgb=mix(diffuseColor.rgb,season<1.5?vec3(.91,.53,.53):season<2.5?vec3(.82,.27,.045):vec3(.33,.43,.39),smoothstep(.32,.81,shift)*.79);}",water:"vec2 u=q.xz*vec2(1.6,4.2);float a=noise2(u+tm*.62);float s=noise2(u*.84-vec2(.8,1.)*tm*.48);diffuseColor.rgb*=.82+.3*a+.22*s;diffuseColor.rgb+=vec3(.37,.45,.34)*smoothstep(1.48,1.73,a+s);"};return e.customProgramCacheKey=()=>i,e.onBeforeCompile=n=>{Object.assign(n.uniforms,{sight:dm,season:id,hours5:Sm,tm:pm,glow:zf,wet:mm}),n.vertexShader=`uniform float tm; varying vec3 vp;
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
 if(q.x>92.&&q.x<187.)pool+=.81*max(0.,1.-abs(q.z+33.)*.22);if(q.x< -89.)pool+=.67*max(0.,1.-abs(q.z+21.)*.41);totalEmissiveRadiance+=vec3(.66,.31,.065)*pool*pool*glow;`)),i==="glass"&&(n.fragmentShader=n.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=light5*(.34+.58*key5)*mix(vec3(1.,.37,.057),vec3(.59,.65,.71),step(.77,key5));"))},Cf.set(i,e),e}var If=new Map;function ot(i,e,t,n,s,r,o,a,c,l="clay"){let u=t?.isMaterial,h=u?"":l+":"+kt(t).getHexString();if(!u&&!If.has(h)){let d=_o(l).clone();d.customProgramCacheKey=_o(l).customProgramCacheKey,d.onBeforeCompile=_o(l).onBeforeCompile,d.color.copy(kt(t)),d.userData.style=l,If.set(h,d)}let f=new Qn(e,u?t:If.get(h));return i.add(f),f.scale.set(o,a,c),f.castShadow=!u&&l!=="water",f.receiveShadow=!u,$t(f,n,s,r)}var Rv=new hs,qp=new Ds(.5,14,10),Gi=new Ds(.5,7,4),Cv=new wa(.5,0);function I(i,e,t,n,s,r,o,a,c=.05,l="clay"){let u=Rv;if(c>0&&(To||c>=.04||l==="felt"||l==="paving")){let h=It(r,o,a),f=It(c,h*.49),d=[r,o,a,f].map(p=>p.toFixed(3)).join("/");u=sl(d,()=>new yh(r,o,a,1,f).scale(1/r,1/o,1/a))}return ot(i,u,e,t,n,s,r,o,a,l)}function ue(i,e,t,n,s,r,o=r,a=r,c="clay"){return ot(i,To?r>.27?qp:Ev:r>.48?qp:r>.21?Gi:Cv,e,t,n,s,r,o,a,c)}function Z(i,e,t,n,s,r,o,a=1,c="clay",l=16){let u=sl("cy"+a+"/"+l,()=>new to(.5*a,.5,1,l));return ot(i,u,e,t,n,s,r,o,r,c)}function Jt(i,e,t,n,s,r,o,a=!1){let c=sl("ring"+r+"/"+o,()=>new ro(r,o,7,28)),l=ot(i,c,e,t,n,s,1,1,1);return a&&(l.rotation.x=Oe/2),l}function at(i,e,t,n,s,r=1,o="clay"){let a=new ys(...t),c=new ys(...n),l=Z(i,e,0,0,0,s,a.distanceTo(c),r,o,10);return l.position.lerpVectors(a,c,.5),l.quaternion.setFromUnitVectors(new ys(0,1,0),c.sub(a).normalize()),l}function sd(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new fa(n);return s.colorSpace=si,s.anisotropy=4,s}var gm=new ls({transparent:!0,depthWrite:!1,map:sd(64,64,i=>{let e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#45232b88"),e.addColorStop(.47,"#56294042"),e.addColorStop(1,"#5b372000"),i.fillStyle=e,i.fillRect(0,0,64,64)})}),Xh=new us;function ts(i,e,t,n,s,r=.052){let o=ot(i,Xh,gm,e,r,t,n,s,1);return o.rotation.x=-Oe/2,o}function an(i,e,t,n,s,r,o,a="#276665",c="#fff6d4"){I(i,ke,t,n,s,r+.1,o+.1,.108,.05,"wood");let l=sd(384,Math.round(384*o/r),(u,h,f)=>{u.fillStyle=a,u.fillRect(0,0,h,f);let d=u.createLinearGradient(0,0,0,f);d.addColorStop(0,"#fff1bc30"),d.addColorStop(1,"#231e251c"),u.fillStyle=d,u.fillRect(0,0,h,f),u.lineWidth=3,u.strokeStyle=c,u.beginPath(),u.roundRect(9,9,h-18,f-18,16),u.stroke(),u.fillStyle=c,u.textAlign="center",u.textBaseline="middle",u.font="800 "+It(f*.66,326/e.length)+'px "PingFang SC",system-ui',u.fillText(e,h/2,f*.507,303);for(let p of[24,360])u.fillStyle="#ffcb65",u.beginPath(),u.arc(p,f*.51,6,0,wo),u.fill()});return ot(i,Xh,new ls({map:l}),t,n,s+.06,r,o,1)}function Uh(i){i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),t=new Map;i.traverse(n=>{if(!n.isMesh||!n.material.userData.style||n.isInstancedMesh)return;let s=n.geometry.uuid+n.material.userData.style;t.has(s)||t.set(s,[]),t.get(s).push(n)});for(let n of t.values()){if(n.length<5)continue;let s=n[0],r=new Qr(s.geometry,_o(s.material.userData.style),n.length);r.castShadow=s.castShadow,r.receiveShadow=!0,n.forEach((o,a)=>{r.setMatrixAt(a,new zt().multiplyMatrices(e,o.matrixWorld)),r.setColorAt(a,o.material.color),o.removeFromParent()}),i.add(r)}Mm(i)}var rd=[],xm=[],od=[],Fh=[];function Zt(i,e,t,n,s=!1){(s?xm:rd).push([i-t/2,e-n/2,i+t/2,e+n/2])}function Gn(i,e,t,n,s=2.05,r=!1){od.push({x:i,z:e,name:t,fn:n,reach:s,room:r})}function Vi(i,e,t,n,s=.35){let r=new ls({color:16767619});Fh.push(r),ue(i,r,e,t,n,s,s*1.18,s),Z(i,Ce,e,t+s*.66,n,s*1.38,s*.52,.36)}function xn(i,e,t,n,s=.53,r=13924172,o=!0){let a=Y(i,e,t,n);if(Z(a,r,0,s*.37,0,s*.69,s*.74,1.31,"glaze",12),Z(a,r,0,s*.71,0,s,.154*s),Z(a,ke,0,s*.79,0,s*.86,.05*s),s>.38){for(let c=0;c<3;c++)Jh(a,(c-1)*s*.26,s*(1.32+.14*$e(c*4+e)),s*.22,c%2?q:lt);Z(a,q,0,s*.57,0,s*.867,.034,1,"glaze",10)}for(let c=0;c<7;c++){let l=c*2.4,u=Y(a,0,s*.8,0,l);ue(u,gn([Vt,Kt,8695368]),s*.24,s*.24,0,s*.32,s*.72,s*.25).rotation.z=-.72,c%3===0&&o&&ue(u,gn([lt,q,Be]),.31*s,s*.59,0,s*.34,s*.34,s*.32)}}function kf(i,e,t,n,s){I(i,pe,e,t,n,s,.28,.4,.045,"wood");for(let r=0;r<s/.25;r++){let o=e-s*.5+.12+r*.24;ue(i,gn([Vt,Kt]),o,t+.19,n,.41,.29,.4),ue(i,gn([q,lt,Be]),o,t+.32+tn(.07),n+.09,.16)}}function qh(i,e,t,n,s,r,o,a=0){let c=Y(i,e,t,n);I(c,ke,0,0,0,s+.19,r+.16,.16,.072),I(c,q,0,0,.046,s+.15,r+.1,.17,.07),I(c,a===2?4288121:7120305,0,0,.137,s-.1,r-.13,.044,.02,"glass");for(let l of[-1,1])if(a===1){I(c,o,l*(s*.65+.15),0,0,s*.27,r,.14,.044,"wood");for(let u=-2;u<3;u++)I(c,kt(o,1.17),l*(s*.65+.15),u*r*.153,.08,s*.21,.062,.062,.02)}else a!==2&&I(c,16762247,l*(s*.43-.05),.04,.166,s*.13,r*.79,.034,.015,"felt");I(c,q,0,0,.177,.073,r,.06,.02),I(c,q,0,r*.169,.18,s,.067,.058,.02),I(c,q,0,-r*.5-.072,.059,s+.34,.125,.37,.035),(a===1||a===3)&&kf(c,0,-r*.5-.045,.32,s*.9)}function Yh(i,e,t,n,s){let r=Y(i,e,0,t);I(r,q,0,1.29,0,1.92,2.58,.27,.13),I(r,ke,0,1.216,.12,1.63,2.42,.17,.08),I(r,n,0,1.209,.213,1.46,2.285,.12,.052,"wood"),I(r,3694435,0,1.637,.286,1.117,1.024,.056,.027,"glass");for(let o of[-.2,.2])I(r,et,o,1.64,.324,.048,1.05,.049,.02);I(r,et,0,1.65,.326,1.12,.05,.034,.015),I(r,kt(n,.77),0,.62,.276,1.07,.68,.09,.043),ue(r,Be,.53,.98,.38,.18),I(r,13676424,0,.082,.413,2.01,.19,.84,.086,"paving"),Vi(r,-1.17,2.09,.2,.3),s&&an(r,s,1.23,1.77,.108,.61,.45)}function No(i,e,t,n,s,r){let o=Y(i,e,t,n),a=Math.ceil(s/.437)|1;for(let c=0;c<a;c++){let l=c%2?q:r,u=s*((c+.5)/a-.5);I(o,l,u,-.196,.626,s/a+.015,.125,1.46,.047,"felt").rotation.x=.316,I(o,l,u,-.49,1.283,s/a+.014,.32,.118,.05,"felt"),ot(o,Hn,l,u,-.623,1.277,s/a,.223,.122,"felt"),L(o,et,u,-.53,1.347,s/a,.037,.022),L(o,kt(l,.77),u-s/a*.46,-.193,.62,.025,.14,1.42,"felt").rotation.x=.316}for(let c of[-1,1])at(o,pe,[s*.457*c,-.91,0],[s*.457*c,-.44,1.23],.07)}function Ya(i,e,t,n,s,r,o,a,c){let l=Y(i,e,t,n),u=new io;u.moveTo(-s/2,0),u.lineTo(s/2,0),u.lineTo(0,o),u.closePath();let h=new ba(u,{depth:r,bevelThickness:.024,bevelSize:.015,bevelSegments:1});ot(l,h,a,0,0,-r/2,1,1,1,"plaster");let f=gt(o,s/2)+.52;for(let d of[-1,1]){let p=Y(l);p.rotation.z=-d*fi(o,s/2),p.position.y=o,I(p,q,d*f/2,.048,0,f,.251,r+.74,.084),I(p,kt(c,.78),d*f/2,.195,0,f+.042,.165,r+.84,.058);let _=Math.ceil(f/.55),m=Math.ceil((r+.95)/.63);for(let x=0;x<_;x++){let y=(x+.51)*f/_;I(p,kt(c,1+tn(.062)),d*y,.31,0,f/_+.073,.127,r+.89,.05);for(let S=0;S<m;S++){let M=(S+.5-m/2)*(r+.89)/m;I(p,kt(c,1+tn(.125)),d*y,.365,M,f/_+.025,.089,(r+.89)/m-.018,.038).rotation.z=-d*.06}}for(let x of[-1,1])I(p,kt(c,.84),d*f/2,.241,x*(r/2+.494),f+.13,.23,.143,.065)}I(l,kt(c,.91),0,o+.377,0,.41,.324,r+1.21,.15)}function Yp(i,e,t,n){I(i,12019522,e,t,n,.74,1.94,.82,.085,"brick"),I(i,q,e,t+.78,n,.95,.179,.96,.078),I(i,dn,e,t+.99,n,.85,.253,.87,.076)}var _m=[],Hn=new Ds(.5,10,6),Bi=new Ds(.5,6,4);for(let i of[Hn,Bi]){let e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=e.getY(t),r=e.getZ(t);if(i===Hn){let o=1+.084*ce(n*17+r*6)*$e(s*8-r*14)+.049*ce(r*17+n*6);e.setXYZ(t,n*o*(1-.27*s),s*o,r*o*(1-.27*s))}else e.setXYZ(t,n,s+1.24*n*n-.43*ae(r),r*(1-1.18*n))}i.computeVertexNormals()}function Za(i,e,t,n,s=0){let r=Y(sn,0,_n(e,t),0);Oh(r,e,t,n),Zt(e,t,.45,.45),ts(i,e,t,n*.94,n*.77,.082),_m.push({a:r,x:e,z:t,h:n}),nn(r)}function Iv(i,e,t,n,s=0){let r=Y(i,e,0,t,s);for(let o=0;o<n;o+=.475)I(r,q,o,.478,0,.29,.96,.13,.062,"wood");for(let o of[.31,.71])I(r,et,n/2-.08,o,-.06,n,.11,.14,.046,"wood");Zt(e+$e(s)*n/2,t-ce(s)*n/2,ae($e(s))*n+.14,ae(ce(s))*n+.14)}function Pv(i,e,t){Z(i,Ce,e,1.29,t,.128,2.58,.8),Z(i,ie,e,.343,t,.328,.623,.599),Vi(i,e,2.69,t,.448),ue(i,Be,e,3.125,t,.139),Zt(e,t,.24,.24)}function ad(i,e,t){for(let n=-1;n<2;n++)I(i,Fe,e,.516,t+.196*n,2.26,.129,.177,.04,"wood");for(let n=0;n<2;n++)I(i,Fe,e,.79+n*.211,t-.302,2.26,.189,.131,.04,"wood");for(let n of[-1,1])I(i,ie,e+n*.849,.304,t,.124,.537,.56,.044),I(i,ie,e+n*.849,.69,t-.332,.127,.861,.115,.044);ts(i,e,t,3,1.48,.096),Zt(e,t,2.24,.68)}function Gf(i,e,t,n=!0){Z(i,ke,e,.48,t,.135,.941),Z(i,q,e,.952,t,1.32,.115,1,"wood",28);for(let s of[-1,1]){let r=e+s*1.139;Z(i,ie,r,.352,t,.412,.57),Z(i,Fe,r,.62,t,.682,.118),I(i,ie,r+s*.261,.908,t,.14,.662,.58,.066),Z(i,wt,e+s*.367,1.09,t,.217,.18),Z(i,ke,e+s*.367,1.186,t,.17,.014)}if(n){Z(i,ke,e,1.55,t,.077,3.12);for(let s=0;s<12;s++){let r=s*Oe/6,o=Y(i,e,2.86,t,r);ot(o,sl("wedge",()=>new to(.036,1.596,.64,4,1,!1,-Oe/12,Oe/6)),s%2?q:Ke,0,0,0,1,1,1,"felt"),ue(o,s%2?q:Ke,0,-.31,1.485,.826,.273,.257)}ue(i,Be,e,3.238,t,.206)}ts(i,e,t,3.27,2.11,.059),Zt(e,t,2.78,1.25)}function ld(i,e,t){let n=Y(i,e,0,t);I(n,15112006,0,.777,0,4.08,.931,1.85,.31),I(n,q,-.34,1.43,0,3.37,1.23,1.89,.36),I(n,ie,1.262,1.54,0,.29,.725,1.65,.141,"glass");for(let s of[-1,1]){I(n,ie,.746,1.53,.915*s,.911,.681,.12,.057,"glass"),I(n,qt,-.887,1.536,.916*s,1.827,.669,.101,.048);for(let r of[-1,1]){let o=Z(n,Ce,1.262*r,.45,s*.84,.817,.31);o.rotation.x=Oe/2,ue(n,q,r*1.262,.452,s*1,.473,.473,.099)}ue(n,q,2,.842,s*.557,.188,.334,.362)}an(n,"\u65E9\u5B89\u914D\u9001",-.842,1.536,1.002,1.411,.487),I(n,ke,2.021,.485,0,.189,.17,1.694,.083),ts(i,e,t,5.9,2.93),Zt(e,t,4.17,2)}var kn=window.atlas.people,ym=[[4271664,5076107,3160912,"cap",12153171,"\u5929\u4EAE\u624D\u7761\u3002\u559C\u6B22\u628A\u67DA\u76AE\u667E\u5728\u7A97\u8FB9\uFF0C\u591C\u73ED\u56DE\u6765\u6B63\u597D\u95FB\u5230\u3002"],[5516841,14777154,2709618,"beret",16170376,"\u7231\u7528\u5370\u5237\u8FB9\u89D2\u7EB8\u6298\u5C0F\u8239\u3002\u7A97\u8FB9\u4E24\u53EA\u676F\u5B50\uFF0C\u4E00\u53EA\u7559\u7ED9\u665A\u5F52\u7684\u5BB6\u4EBA\u3002"],[3417651,11551552,4604247,"bun",14980964,"\u5B69\u5B50\u7231\u5403\u644A\u4E0A\u7684\u6700\u540E\u4E00\u4E2A\u6A58\u5B50\u3002\u60F3\u5728\u5E02\u573A\u9644\u8FD1\u627E\u5230\u80FD\u8D1F\u62C5\u7684\u623F\u95F4\u3002"],[3484457,3496048,3422804,"specs",15839104,"\u56DE\u5BB6\u5148\u7ED9\u9633\u53F0\u7684\u9999\u8349\u6D47\u6C34\u3002\u9694\u7740\u6CB3\u80FD\u770B\u89C1\u81EA\u5DF1\u52A0\u73ED\u7684\u529E\u516C\u5BA4\u3002"],[6699301,3838340,7422778,"apron",15113061,"\u7B2C\u4E00\u58F6\u5496\u5561\u603B\u7559\u7ED9\u8D76\u65E9\u73ED\u7684\u4EBA\u3002\u4F34\u4FA3\u5E2E\u5FD9\u7F1D\u4E86\u56F4\u88D9\u4E0A\u7684\u53F6\u5B50\u3002"],[3681323,10310755,3887725,"bob",15974285,"\u6BCF\u5468\u6311\u4E00\u5929\u5E26\u5168\u5BB6\u8D70\u4E00\u6761\u6CA1\u8D70\u8FC7\u7684\u8DEF\uFF0C\u518D\u8BF7\u5B66\u751F\u753B\u4E0B\u5B83\u3002"],[6372406,12030790,4547680,"specs",13732709,"\u559C\u6B22\u6536\u65E7\u5730\u56FE\u3002\u548C\u5BB6\u91CC\u8001\u4EBA\u4E00\u8D77\u8BB0\u4E0B\u642C\u8D70\u7684\u5E97\u94FA\u3002"],[2630709,3902620,3492192,"bun",10968385,"\u7528\u5236\u670D\u5269\u4E0B\u7684\u5E03\u505A\u53D1\u5E26\u3002\u628A\u65E9\u73ED\u65F6\u95F4\u8BB0\u5728\u5408\u79DF\u5C4B\u95E8\u80CC\u540E\u3002"],[4206123,14983463,2378084,"cap",15178343,"\u5934\u76D4\u91CC\u85CF\u4E86\u4E00\u5F20\u624B\u753B\u7684\u8857\u5DF7\u56FE\u3002\u6BCF\u6B21\u9001\u4EF6\u90FD\u4F1A\u770B\u4E00\u773C\u5DF7\u53E3\u7684\u732B\u3002"],[13939873,7833175,6307920,"specs",14985342,"\u66FF\u8001\u4F34\u517B\u4E86\u4E00\u76C6\u8584\u8377\uFF0C\u53BB\u6CB3\u6E7E\u590D\u8BCA\u524D\u4F1A\u5148\u5230\u957F\u6905\u4E0A\u6B47\u4F1A\u513F\u3002"]];function Ir(i,e,t=!1){To=!0;let n=Y(i),s=Y(n),r=Y(s,0,.818,0),o=[],a=[],c=[],[l,u,h,f,d]=ym[e],p=16773841;t&&g.coat&&(u=[u,ie,lt,jt][g.coat]);let _=(R,O,X,N,k,K,W,he)=>I(R,O,X,N,k,K,W,he,It(K,W,he)*.36,"felt");ue(r,d,0,0,0,.652,.622,.606),ue(r,l,0,.082,-.086,.711,.637,.618),ue(r,l,0,.205,.038,.696,.362,.617);for(let R=-2;R<=2;R++){let O=R/2;ue(r,l,.133*R,.221-.068*O*O,.231-.1*O*O,.197,.154+.044*ce(R*4+e),.164).rotation.z=O*.6+.29}if((f==="bob"||f==="apron")&&ue(r,l,0,-.058,-.139,.73,.61,.521),(f==="bun"||f==="apron")&&(ue(r,u,.1,.327,-.18,.29,.207,.229),ue(r,l,.106,.399,-.211,.308,.29,.31)),["cap","beret"].includes(f)){let R=Y(r,0,.292,-.035);R.rotation.z=f==="cap"?0:-.112;let O=f==="cap"?u:2715502;ue(R,O,0,0,0,.779,.31,.724,"felt"),ue(R,kt(O,.79),0,-.055,.02,.76,.141,.733,"felt"),f==="cap"&&ue(R,O,0,-.06,.302,.616,.078,.42),ue(R,Fe,0,.171,0,.087,.071,.085),ue(R,Be,.158,.035,.314,.121,.115,.06),ue(R,8961637,.191,.094,.294,.097,.048,.055).rotation.z=.45}for(let R of[-1,1]){ue(r,d,.308*R,-.026,-.008,.104,.153,.1),ue(r,l,.304*R,.078,.068,.082,.218,.142);let O=Y(r,.116*R,-.019,.282);O.rotation.y=R*.297,ue(O,3677988,0,0,0,.064,.093,.043),ue(O,16774605,.009,.021,.019,.019),c.push(O),ue(r,15040099,R*.179,-.081,.238,.103,.052,.026).rotation.y=R*.54,ue(r,l,R*.123,.072,.274,.084,.022,.022).rotation.z=R*.124,f==="specs"&&Jt(r,ke,R*.121,-.019,.303,.091,.0115)}f==="specs"&&I(r,ke,0,-.009,.31,.062,.018,.016,0),ue(r,15832680,0,-.069,.303,.043,.038,.039);let m=ot(r,sl("smile",()=>new ro(.046,.008,5,12,Oe*.74)),8599857,0,-.097,.291,1,.77,1);m.rotation.z=Oe*1.13,ue(s,u,0,.247,0,.518,.54,.374,"felt"),Z(s,u,0,.188,0,.5,.292,.94,"felt").scale.z=.361,ue(s,kt(u,.87),0,.055,0,.505,.115,.37,"felt");for(let R of[-1,1])ue(s,p,R*.071,.442,.109,.175,.084,.149,"felt").rotation.z=.42*R,ue(r,l,.251*R,.155,.163,.148,.264,.16).rotation.z=R*.39,e%3===0&&ue(r,l,.281*R,.005,-.107,.189,.34,.237);if(ue(s,p,0,.463,.019,.355,.099,.331),Z(s,d,0,.521,.013,.174,.152),_(s,h,0,.019,0,.408,.161,.306),["apron","bun"].includes(f)){_(s,et,0,.205,.171,.331,.419,.053),_(s,pe,0,.128,.205,.226,.138,.044);for(let R of[-1,1])_(s,q,R*.151,.391,.136,.049,.205,.068)}else{for(let R=0;R<3;R++)ue(s,q,0,.341-R*.11,.173,.034);e===3&&_(s,dn,0,.31,.191,.053,.253,.03)}if(t||e===8){let R=e===8?jt:11228206;_(s,R,0,.255,-.206,.413,.432,.241),_(s,Fe,0,.164,-.339,.346,.182,.097),_(s,16503428,0,.355,-.326,.354,.09,.057);for(let O of[-1,1])_(s,R,O*.18,.322,.149,.056,.297,.075),_(s,et,O*.18,.261,.189,.058,.078,.034);ue(s,Be,0,.164,-.394,.074)}for(let R of[-1,1]){let O=Y(s,R*.265,.371,0),X=Y(O,0,-.218,0);ue(O,u,0,-.073,0,.217,.345,.229,"felt"),ue(O,u,0,-.184,0,.185,.184,.21,"felt"),ue(X,d,-R*.057,-.135,.074,.078,.099,.092),Z(X,et,0,-.097,0,.178,.044,1,"felt"),_(X,kt(u,.82),0,-.041,0,.16,.149,.18),ue(X,d,0,-.149,.018,.164,.18,.167),o.push([O,X,R]);let N=Y(s,R*.116,0,0),k=Y(N,0,-.219,0);_(N,h,0,-.083,0,.202,.299,.246),_(k,h,0,-.078,0,.179,.231,.192),_(k,q,0,-.168,0,.176,.079,.198),_(k,t?um:ke,0,-.212,.057,.209,.143,.336),_(k,et,0,-.266,.058,.222,.054,.337),ue(k,q,0,-.168,.134,.13,.027,.074),a.push([N,k,R])}for(let R of[-1,1])_(s,p,R*.084,.45,.166,.15,.094,.074).rotation.z=-R*.5,_(s,Fe,R*.092,.156,.182,.076,.047,.046);let x=Y(s,0,.473,.02);ue(x,e%2?dn:Be,0,0,0,.555,.138,.467,"felt"),_(x,Ke,.123,-.114,.195,.133,.28,.067);let y=Y(s,0,.27,.39),S=Y(y),M=Y(y),A=Y(y),E=Y(y),v=Y(y);for(let R of[-1,1])_(S,ie,.14*R,0,0,.285,.353,.061).rotation.y=R*-.21,_(S,q,.14*R,.012,-.039,.249,.33,.04).rotation.y=R*-.21;_(A,Ce,.135,.04,0,.177,.274,.068),_(M,Fe,0,-.086,.021,.651,.37,.389),_(M,wt,0,-.086,.216,.086,.37,.019),Z(E,q,.13,.1,0,.17,.215,1.08),Z(E,ke,.13,.205,0,.15,.025),at(v,ke,[.19,.25,0],[.42,-.63,.31],.044),_(v,Be,.42,-.69,.31,.345,.208,.17);let T=e*11,U=0,P=ts(n,0,0,1.16,.832,.023);return n.act=(R,O,X,N="idle")=>{let k=N==="bike",K=N==="sit",W=N==="wave",he=N==="talk",j=N==="work",re=N==="shop";U=hi(U,In(O/Ft(.001,X)*.8,0,1),It(X*13,1)),T+=O*(k?2.59:5.74),s.position.y=k?.938:K?.589:.514+.051*U*ae(ce(T))+.008*ce(R*3+e),s.rotation.x=k?.254:j?.16+.084*ce(R*4):U*.088,s.rotation.z=.045*$e(T)*U,s.position.x=.022*U*ce(T),r.rotation.z=W?.115:he?.089*ce(R*3):.036*ce(R*1.1+e),m.scale.y=W?1.12:he?.72+.3*ce(R*16):.72,r.rotation.y=.226*ce(R*1.37+e)*(1-U),r.rotation.x=k?-.37:he?.119*ce(R*7):j?.166:-.074+.045*ce(R*2.1+e);for(let Ie of c)Ie.scale.y=(R+e*.744)%4.04<.092?.088:W?.55:he?1.14:1;for(let[Ie,Ze,$]of a){let Ae=$e(T)*$;Ie.rotation.x=K?-1.54:k?-1.2+.562*Ae:-.649*U*Ae,Ze.rotation.x=K?1.55:k?1.12+ce(T)*$*.588:.85*U*Ft(0,-$*ce(T))}for(let[Ie,Ze,$]of o)Ie.rotation.z=$*(W&&$===-1?2.16+.249*ce(R*9):.114),Ie.rotation.x=k?-1.16:K?-.47:j?-.83+.24*$*ce(R*4):re?-1.07:he?-.41+.28*ce(R*5+$):.61*U*$*$e(T),Ze.rotation.x=k?-.189:j?-.79:-.093-U*.36;let le={read:S,carry:M,sweep:v,phone:A,sip:E}[N];for(let Ie of[S,M,v,A,E])Ie.scale.setScalar(Ie===le?1:0);if(x.scale.setScalar(id.value===3||t&&g.ribbon?1:0),le){for(let[Ie,Ze,$]of o)Ie.rotation.x=N==="sweep"?-.79+ce(R*4)*.27:-1.28,Ze.rotation.x=-.39;r.rotation.x=.28+.057*ce(R*3),y.position.y=.285+(N==="sip"?.13+.09*ce(R*3):.018*ce(R*3)),y.rotation.z=N==="sweep"?.42*ce(R*4):0}P.visible=N!=="jump"},To=!1,n.act(e,0,.016),n}function Pr(i){let e=Y(i),t=[];for(let n of[-1,1]){let s=Y(e,0,.343,n*.557);s.rotation.y=Oe/2,Jt(s,Ce,0,0,0,.307,.043),Jt(s,q,0,0,0,.273,.011);for(let r=0;r<6;r++){let o=Oe*r/6;at(s,13876626,[.27*$e(o),.27*ce(o),0],[-.27*$e(o),-.27*ce(o),0],.013)}t.push(s)}for(let[n,s]of[[[0,.343,-.557],[0,.871,-.143]],[[0,.343,-.557],[0,.331,0]],[[0,.331,0],[0,.871,-.143]],[[0,.331,0],[0,.746,.394]],[[0,.343,.557],[0,1.111,.373]],[[0,.687,-.108],[0,.751,.411]]])at(e,Ke,n,s,.067);ue(e,ke,0,.872,-.091,.297,.139,.33),at(e,ke,[-.34,1.116,.361],[.34,1.116,.361],.064),I(e,Fe,0,.948,.642,.483,.289,.339,.06,"wood");for(let n=0;n<3;n++)I(e,et,0,.882+n*.088,.642,.495,.035,.36,.016);return ts(e,0,0,.798,1.94,.02),e.spin=n=>t.forEach(s=>s.rotateZ(-n/.35)),e}function vm(i){To=!0;let e=Y(i);ue(e,Fe,0,.275,0,.441,.409,.759),ue(e,q,0,.356,.201,.36,.367,.427),ue(e,Fe,0,.539,.295,.529,.44,.411);for(let n of[-1,1]){Z(e,Fe,n*.169,.759,.285,.183,.198,.05,"clay",5),ue(e,Ce,n*.104,.564,.48,.039,.056,.032),ue(e,q,n*.08,.496,.476,.159,.116,.074);for(let s of[-1,1])ue(e,wt,n*.146,.136,s*.227,.145,.207,.181)}ue(e,lt,0,.52,.529,.044);let t=Y(e,0,.31,-.299);for(let n=0;n<7;n++)ue(t,n<5?Fe:q,.071*ce(n*.71),.072*n,-n*.047,.147);return e.tick=n=>t.rotation.z=ce(n*3)*.61,To=!1,ts(e,0,0,.976,1.51,.02),e}var rl=[],cd=[];function Lv(){let i=Y(Fi);I(i,pe,0,-.183,0,4.24,.39,5.43,.118,"wood");for(let t=0;t<16;t++)I(i,kt(Fe,.94+tn(.131)),0,.009,-2.388+t*.319,3.962,.073,.311,.026,"wood");for(let t of[-1,1])for(let n of[0,1]){let s=Y(Fi,n?1.99*t:0,0,n?0:2.575*t,n?-t*Oe/2:t===1?Oe:0),r=n?5.3:4.14;rl.push({o:s,x:n?t:0,z:n?0:t}),I(s,t===-1&&!n?10602669:16769714,0,1.54,0,r,3.16,.174,.067,"plaster");for(let o of[.19,2.993])I(s,pe,0,o,.096,r,.181,.148,.042,"wood");if(!n&&t===-1){qh(s,-.499,1.974,.158,1.786,1.49,ie,2),I(s,pe,-.5,2.789,.302,2.43,.071,.07,.032);for(let o of[-1,1]){let a=Y(s,-.5+o*.903,2.754,.348);for(let c=0;c<5;c++)I(a,c%2?q:et,c*.096-.186,-.779,c%2*.061,.136,1.529,.074,.032,"felt");cd.push(a)}xn(s,-.814,1.15,.504,.318)}else if(!n)Yh(s,0,.148,ie,"16");else for(let o of[-1,0,1])I(s,pe,o*.847,2.041,.128,.694,.791,.113),I(s,q,o*.847,2.041,.197,.61,.713,.042,.02),ue(s,[ie,Ke,Be][o+1],o*.847,2.079,.233,.339,.329,.035),ue(s,Vt,o*.847+.111,2.254,.241,.189,.093,.032).rotation.z=.774}I(i,ie,-.106,.063,.659,1.664,.037,1.998,.018,"felt");for(let t of[-1,1])for(let n=0;n<3;n++)I(i,et,-.106,.086,.659+t*(.84-n*.065),1.65,.011,.027,0);I(i,pe,1.171,.256,-1.149,1.301,.43,2.341,.107,"wood"),I(i,Fe,1.171,.673,-2.286,1.382,.94,.11,.049),I(i,q,1.171,.576,-1.149,1.305,.308,2.262,.149,"felt"),I(i,wt,1.171,.801,-1.927,1.04,.21,.594,.101,"felt"),I(i,14907218,1.171,.712,-.777,1.347,.294,1.568,.141,"felt");for(let t=0;t<5;t++)I(i,t%2?lt:et,1.171,.846,-1.34+.251*t,1.214,.039,.095,.017,"felt");Zt(1.171,-1.149,1.37,2.433,!0),I(i,Fe,-1.376,.811,-.783,.896,.108,1.831,.05,"wood");for(let t of[-1,1])I(i,pe,-1.376,.431,-.783+t*.783,.859,.747,.128,.05);Zt(-1.376,-.783,.932,1.821,!0);for(let t=0;t<6;t++)I(i,t%2?wt:et,-1.358,.872+.019*t,-.594,.54,.021,.541,.01).rotation.y=tn(.126);ue(i,Ke,-1.358,.992,-.594,.266,.012,.28),Z(i,ie,-1.462,.986,-.136,.18,.232),Jt(i,ie,-1.352,.99,-.136,.06,.021);for(let t=0;t<8;t++)I(i,[ie,Ke,et,qt][t%4],-1.622,1.061,-1.472+.065*t,.28,.368+tn(.141),.057,.019);let e=Y(i,-.772,0,-.421);Z(e,ie,0,.29,0,.181,.531),Z(e,pe,0,.552,0,.557,.113),Zt(-.767,-.427,.539,.526,!0),I(i,Fe,1.564,.646,1.424,.583,1.152,1.689,.081,"wood"),Zt(1.56,1.42,.633,1.688,!0);for(let t=0;t<4;t++)I(i,pe,1.27,.307+t*.239,1.424,.048,.206,1.544,.02),ue(i,Be,1.228,.307+t*.239,1.424,.079);xn(i,1.533,1.234,1.908,.507);for(let t=0;t<4;t++)I(i,[ie,Ke,qt,q][t],1.585,1.248+t*.094,1.036,.421,.093,.528,.025);xn(i,-1.51,.056,1.941,.718),Zt(-1.51,1.941,.58,.58,!0),Z(i,ke,-.088,2.733,-1.342,.042,.624),Z(i,ie,-.088,2.372,-1.342,.669,.338,.382),Vi(i,-.088,2.167,-1.342,.239),ts(i,1.075,-1.183,2.049,3.228,.053),ts(i,-1.285,-.833,1.812,2.762,.052),Uh(i)}var Ja=new Map,Zp=new cs,vh=new Zi,Nv=new zt;function Zh(i){i.userData.pieces=[],i.traverse(e=>{if(!e.isMesh||!e.material.userData.style)return;let t=e.material.userData.style,n=e.geometry.uuid+t;if(!Ja.has(n)){let s=new Qr(e.geometry,_o(t),t==="felt"?150:512);s.instanceMatrix.setUsage(cf),s.frustumCulled=!1,s.receiveShadow=!0,mn.add(s),Ja.set(n,s)}i.userData.pieces.push([e,Ja.get(n)]),e.visible=!1})}function Dv(){pn.updateMatrixWorld(),Zp.setFromProjectionMatrix(Nv.multiplyMatrices(pn.projectionMatrix,pn.matrixWorldInverse));for(let i of Ja.values())i.count=0;for(let i of[ui,ci,...Ui,...ns.map(e=>e.o)])if(!(!i?.visible||g.inRoom&&i!==ui&&i!==ci)&&(vh.center.copy(i.position),vh.center.y+=.92,vh.radius=1.21,!!Zp.intersectsSphere(vh))){i.updateWorldMatrix(!0,!0);for(let[e,t]of i.userData.pieces){if(t.count>=t.instanceMatrix.count)continue;let n=e,s=!1;for(;n&&n!==i;){if(!n.scale.x){s=!0;break}n=n.parent}if(s)continue;let r=t.count++;t.setMatrixAt(r,e.matrixWorld),t.setColorAt(r,e.material.color)}}for(let i of Ja.values())(i.visible=i.count>0)&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}function Mm(i){let e=i.matrixWorld.clone().invert(),t=new Map;i.traverse(n=>{if(!n.isMesh||n.isInstancedMesh||!n.material.userData.style)return;let s=n.material.userData.style;t.has(s)||t.set(s,[]),t.get(s).push(n)});for(let[n,s]of t){if(s.length<3)continue;let r=[],o=[],a=[],c=[];for(let d of s){let p=d.geometry,_=new zt().multiplyMatrices(e,d.matrixWorld);if(_.determinant()===0){d.removeFromParent();continue}let m=new ht().getNormalMatrix(_),x=new ys,y=r.length/3;for(let S=0;S<p.attributes.position.count;S++){x.fromBufferAttribute(p.attributes.position,S).applyMatrix4(_),r.push(x.x,x.y,x.z),x.fromBufferAttribute(p.attributes.normal,S).applyNormalMatrix(m),o.push(x.x,x.y,x.z);let M=d.material.color;a.push(M.r,M.g,M.b)}if(p.index)for(let S of p.index.array)c.push(y+S);else for(let S=0;S<p.attributes.position.count;S++)c.push(y+S);d.removeFromParent()}let l=new Yn;for(let[d,p]of Object.entries({position:r,normal:o,color:a}))l.setAttribute(d,new Xt(p,3));l.setIndex(c);let u=_o(n),h=u.clone();h.onBeforeCompile=u.onBeforeCompile,h.customProgramCacheKey=u.customProgramCacheKey,h.vertexColors=!0;let f=new Qn(l,h);f.castShadow=!0,f.receiveShadow=!0,i.add(f)}}var hd=new Qn(new us(2,2),new Ii({depthWrite:!1,depthTest:!1,uniforms:{base:{value:mn.background}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.9999,1.);}",fragmentShader:`varying vec2 v;uniform vec3 base;
 void main(){
 vec2 a=v-vec2(.51,.56);
 float k=1.1-dot(a,a)*.64+(v.y-.6)*.11;
 float tooth=fract(sin(dot(gl_FragCoord.xy,vec2(31.151,12.1414)))*14465.);
 gl_FragColor=vec4(base*k+vec3(.016,.009,.0)*(tooth-.41),1.);
 #include <colorspace_fragment>
 }`}));hd.frustumCulled=!1;hd.renderOrder=-500;mn.add(hd);var ud=ot(mn,Xh,new ls({transparent:!0,depthWrite:!1,map:sd(256,256,(i,e,t)=>{i.fillStyle="#27494db5",i.filter="blur(9px)",i.fillRect(33,33,190,190)})}),.76,-2.05,-.25,53.9,53.9,1);ud.rotation.x=-Oe/2;ud.visible=!1;mn.fog=new ia(16574402,.01);function Ai(i,e=0){let t=ce(i*78.233+e*13.761)*43758.5453;return t-Math.floor(t)}var Sm={value:9.5};function Oh(i,e,t,n,s=!1){let r=Ai(e,t),o=s?5:Math.floor(r*5),a=Y(i,e,.06,t,r*6),c=[5279826,3635302,10005833,6914880,8166492,3312496][o],l=[10402117,7512919,15320909,13146441,14851721,7780970][o],u=[1,1.28,.76,1,.95,1][o];a.scale.setScalar(n/5),Z(a,12160354,0,.008,0,1.37,.045,1.05,"wood",10);for(let h=0;h<6;h++){let f=Y(a,0,0,0,h*2.37);at(f,ke,[0,.39,0],[.61,.025,0],.184,.27,"wood"),ot(f,Bi,h%2?l:Vt,.57,.13,.19,.4,.06,.16,"canopy").rotation.z=.48}at(a,7361093,[0,0,0],[.16,1.26,.04],o===1?.54:.39,.79,"wood"),at(a,9003846,[.16,1.23,.04],[-.07,s?4.24:3.29,.18],.32,.61,"wood");for(let h=0;h<(s?11:9);h++){let f=Y(a,0,0,0,h*2.398),d=Ai(e+h,t+.3);if(s){let x=Y(f,0,4.12,.08);x.rotation.z=.12+.44*d-.34*(h%3);for(let y=0;y<4;y++){let S=y*.52;ot(x,Bi,y<2?c:l,S+.19,.54*S-.33*S*S,0,.88,.13,.68-y*.087,"canopy").rotation.z=.39-.67*S}continue}let p=1.21*u*(1-h*.063)*(.74+.44*d),_=2.42+h*.183+d*.41+(o===2?.23:0);at(f,pe,[.03,1.26+h*.104,0],[p*.54,_-.64,0],.18,.65,"wood"),at(f,ke,[p*.54,_-.64,0],[p,_,0],.13,.46,"wood"),o===1&&h<5&&at(f,ke,[p,_,0],[p*.89,.25+d,0],.043,.4);let m=(1.49-.035*h)*u;ot(f,Hn,kt(c,.76+h*.047),p,_,0,m,m*(o===2?1.23:.75),m,"canopy");for(let x=0;x<4;x++){let y=x*2.4,S=_+m*(.17+.18*ce(x*4+h)),M=p+m*.31*$e(y),A=m*.32*ce(y);ot(f,Gi,kt(x%4===1?l:c,.86+d*.42),M,S,A,m*.6,m*.38,m*.54,"canopy");for(let E of[1])ot(f,Bi,kt(l,.96+.25*d),M+.15*E,S+m*.16,A,.49,.079,.252,"canopy").rotation.set(.19,y,.27*E)}if(o===0)for(let x of[-1,1])ot(f,Gi,Be,p+m*.44,_-.18,x*.17,.245,.24,.25)}}function Uv(i){let{o:e,w:t,h:n,n:s,d:r,num:o,id:a,glass:c,plant:l}=i;if(i.k==="deck"||i.k==="site")return;let u=r/2,h=Ai(o),f=[2318430,8141879,3692665,11953468,5993049][Math.floor(h*5)],d=Y(e,0,0,u);for(let p of[-1,1]){let _=p*(t/2-.24);if(L(d,f,_,n*.5,.12,.24,n,.21),L(d,q,_-p*.16,n*.5,.14,.075,n,.13),!c&&s>1)for(let m=0;m<s;m++)L(d,et,_,m*3.23+.78,.195,.35,.23,.24);L(e,l?Ce:kt(f,.82),p*t*.5,.29,0,.164,.55,r)}if(L(e,f,0,.28,-u,t,.42,.18),!c&&!l){let p=h>.5?1:-1;if(L(d,f,0,n-.31,.18,t+.29,.133,.56),!["US","DE","NL","UK","JP","villa"].includes(a)){let _=Y(e,p*t*.24,n+.29,-r*.21);if(o%3){for(let m of[-1,1])for(let x of[-1,1])L(_,ke,m*1.45,.8,x*.98,.117,1.6,.12);for(let m=-3;m<=3;m++)L(_,m%2?pe:f,m*.5,1.66,0,.27,.125,2.48);for(let m=-1;m<=1;m++)ot(_,Hn,Vt,m,.41,0,1.25,.89,1.49,"canopy")}else{for(let m=-1;m<=1;m++)L(_,f,m*.94,.44,0,.88,.92,1.42);L(_,q,0,1,0,3.24,.165,1.83).rotation.x=.17}}}else if(c){for(let p=1;p<s;p+=3)L(d,f,0,p*3.23+.13,.35,t+.17,.17,1.05);for(let p of[-1,1])L(e,4285031,p*t*.41,n+.74,0,.7,1.76,r*.91)}else for(let p=-t*.42;p<t*.45;p+=4.7)L(d,f,p,2.34,.16,.26,4.71,.33),L(d,et,p,.45,.32,.34,.85,.26)}function Jh(i,e,t,n,s){let r=Y(i,e,t,n);for(let o=0;o<5;o++){let a=Y(r);a.rotation.z=o*wo/5,ot(a,Gi,s,.055,0,0,.113,.078,.069)}ot(r,Gi,Be,0,0,.046,.073,.073,.05)}function Fv(i){let{trim:e,w:t,d:n,num:s,id:r,title:o,glass:a,plant:c}=i;if(i.k==="deck")return;let l=Y(e,0,.07,n/2),u=Ai(s)>.5?1:-1,h=u*It(t*.396,3.78);s===16&&(h=-3.86);let f=[2185555,11750716,3692150,14850892][s%4],d=Y(l,h,0,.51);if(s%3!==0||s===16){L(d,pe,0,.18,0,1.18,.33,.53,"wood");for(let p of[-1,1])L(d,q,0,.19,p*.276,1.23,.08,.054);for(let p=0;p<7;p++){let _=Ai(p,s);ot(d,Bi,p%2?Vt:Kt,(p-3)*.17,.54,.055,.67,.24,.25,"canopy").rotation.z=1.1+p*.19,Jh(d,(p-3)*.16,.56+_*.24,.185,p%2?q:lt)}}else for(let p=0;p<(c?3:2);p++){let _=Y(d,p*.07,.26+p*.47,0,p*.15);L(_,p%2?Fe:12354905,0,0,0,.79,.46,.67,"wood"),L(_,et,-.12,0,.34,.09,.47,.025),L(_,wt,.16,.08,.35,.29,.16,.024)}if(o||s%4===0){let p=Y(l,-h,2.62,.18,1.571);L(p,Ce,-.52,.41,0,1.21,.071,.071);for(let _ of[-1,1])at(p,ke,[-.66+.25*_,.39,0],[-.66+.25*_,.21,0],.03);I(p,f,-.67,-.12,0,.83,.78,.157,.095);for(let _ of[-1,1])Z(p,Be,-.67,.07,_*.11,.19,.081),ue(p,16760136,-.67,-.131,_*.102,.403,.411,.085),ot(p,Bi,qt,-.54,.084,_*.14,.23,.078,.06).rotation.z=.46}if(!a){let p=Y(l,t*.42,0,.3);for(let _=0;_<9;_++){let m=_*.313;ot(p,Bi,_%3?Kt:Vt,.115*$e(_*3),.26+m,.016,.44,.219,.168,"canopy").rotation.z=.78*ce(_*4)}at(p,Kt,[0,.04,0],[0,2.85,0],.039)}if(s===16||s===40||r==="bazaar"){let p=Y(l,-1.01,1.41,.375);L(p,ke,0,0,0,.52,.69,.11,"wood");for(let _ of[-1,1]){let m=Y(p,.063*_,.112*_,.069+_*.004);m.rotation.z=_*.112,L(m,_===1?wt:et,0,0,0,.32,.39,.016);for(let x=0;x<4;x++)L(m,x?Ce:Ke,0,.096-.049*x,.017,.21-x*.021,.015,.01)}}}function Ov(i){let{trim:e,w:t,d:n,num:s,id:r,glass:o,plant:a}=i;if(i.k==="deck"||i.k==="site")return;let c=Ai(s,25)>.5?1:-1,l=Y(e,c*t*.24,.085,-n*.5-.075,Oe),u=qm[s%13];if(L(l,u,-1.37,1.48,0,.104,2.96,.135),a||o||s%4===1){L(l,o?Ce:pe,0,.28,.26,2.19,.54,.61,"wood");for(let h of[-1,1])L(l,o?ie:Fe,h*.49,.39,.58,.88,.22,.046),L(l,q,h*.49,.39,.607,.33,.11,.016);for(let h=0;h<4;h++)ot(l,Hn,Vt,(h-1.5)*.53,.76,.23,.71,.56+.21*ce(h),.62,"canopy")}else if(["villa","UK","US","DE","NL"].includes(r)||s%4===2){for(let h of[-1,1])Z(l,pe,h*.97,1.39,.18,.087,2.76);for(let h=0;h<5;h++){L(l,Fe,0,.57+h*.46,.15,2,.067,.065);for(let f=0;f<4;f++)ot(l,Bi,f%2?Kt:Vt,.56*f-.85,.57+h*.46+.17*ce(f+h),.23,.53,.29,.204,"canopy").rotation.z=$e(h+f),(f+h)%3===0&&Jh(l,.56*f-.85,.55+h*.46,.32,lt)}}else if(s%4===3){vo(l,0,2.54,.24,2.61);for(let h of[-1,1])at(l,pe,[h*1.42,.1,.26],[h*1.42,2.68,.26],.069)}else{I(l,ie,0,1.56,.064,1.59,1.04,.166,.067);for(let h=-1;h<=1;h++){let f=Y(l,h*.447,1.55,.157);f.rotation.z=ce(h+s)*.12,L(f,h?q:Be,0,0,0,.377,.654,.041);for(let d=0;d<5;d++)L(f,d?ke:Ke,0,.216-d*.091,.025,.232,d?.022:.061,.013)}}}function Bv(){for(let[i,e]of[[-187,26],[-182,155],[-168,151],[-179,48],[-127,-98],[-186,35]]){let t=Y(Xe(i,e),i,.088,e,.17);for(let n=0;n<4;n++){for(let s=-2;s<=2;s++)L(t,n%2?Fe:pe,s*.254,.146+n*.153,.86,.22,.08,1.35,"wood");for(let s of[-1,1])L(t,ke,0,.071+n*.153,.86+s*.43,1.26,.077,.114)}for(let n of[0,1]){let s=Y(t,1.37+n*.54,0,.53-1.24*n);for(let r of[.093,1.13])Z(s,Fe,0,r,0,1.22,.13);Z(s,Ce,0,.61,0,.926,1);for(let r=0;r<9;r++)Jt(s,n?5723474:dn,0,.22+.099*r,0,.46,.047,!0)}Zt(i+1,e,3.93,2.54)}for(let[i,e]of[[-64,-145],[51,-118],[-144,145],[16,57],[6,-60],[115,119]]){let t=Y(Xe(i,e),i,.079,e,.15);for(let n=0;n<7;n++)for(let s of n===2||n===5?[-.39,.39]:[0]){let r=Y(t,s,0,.79*n);for(let o of[-1,1])L(r,q,o*.36,0,0,.047,.014,.76),L(r,q,0,0,o*.36,.76,.014,.042);Jt(r,n%2?ie:lt,0,.012,0,.153,.024,!0)}for(let n of[-1,1])xn(t,n*1.27,0,.3,.85)}for(let[i,e]of[[-60,-149],[17,62],[-29,57],[172,-181],[116,-135],[166,12],[49,115],[-174,-151],[146,-81]]){if(ae(e+82)<5)continue;let t=Y(Xe(i,e),i,.08,e,.19);for(let n=-1;n<=1;n++){let s=Y(t,2.2*n,0,.36*ce(n),n*.3);I(s,pe,0,.21,0,2.14,.38,1.39,.145,"wood"),L(s,ke,0,.43,0,2.03,.077,1.21);for(let r=-2;r<=2;r++)ot(s,Hn,r%2?Kt:Vt,r*.391,.55,.19,.63,.54,.69,"canopy"),Jh(s,r*.37,.82,.34,n?Be:lt)}Oh(t,0,-.21,5.8),Zt(i,e,5.94,1.67)}for(let i=0;i<17;i++){let e=163+1.65*i,t=-184+2.21*ce(i*.57);i%4===1?Oh(Xe(e,t),e,t,5+ce(i)):ot(Xe(e,t),Hn,Vt,e,.37,t,2.84,1.34,2.26,"canopy")}}function Di(i,e,t){return In((i-e)/(t-e),0,1)}function _n(i,e){let t=Di(-i,74,93);return 2.28*Di(-e,72,91)+t*(1.26*Di(-e,36,44)+3.12*Di(-e,143,161))+1.78*Di(e,130,148)+.72*Ft(0,1-ae(i-82)/12)*Di(e,20,35)*Di(62-e,0,15)}function zv(i,e){let t=It(ae(ae(i)-82),ae(i+10),ae(i-(e===1?42:19)));return Di(t,7,19)*(2.5+1.9*ce(i*.078+e)+.57*ce(i*.29))}function bm(i){return 4.2*Di(12-ae(i),0,6.5)}function Do(i,e){return _n(i,e)+(ae(e-83)<15&&ae(ae(i)-82)<6?.49*$e((e-83)*Oe/30):0)}function wh(i,e){return Do(i,e)+(g.upper&&ae(e+148)<2.12?bm(i):0)}function fd(i){i.updateWorldMatrix(!0,!0);for(let e of[...i.children]){if(e.userData.absolute)continue;let{x:t,z:n}=e.position;if(e.userData.street){fd(e);continue}let s=e.getWorldPosition(new ys),r=_n(s.x,s.z);if(e.isMesh&&e.scale.y<.13&&e.position.y<.3&&(e.scale.x>1||e.scale.z>1)&&e.material.userData.style){let o=e.scale.x,a=e.scale.z,c=e.position.y+e.scale.y/2,l=e.localToWorld(new ys(-.5,0,-.5)),u=e.localToWorld(new ys(.5,0,.5));if(It(l.z,u.z)<-34||Ft(l.z,u.z)>129||Ft(l.x,u.x)>69&&It(l.x,u.x)<95){let h=function(S,M,A){return[0,...A.map(E=>(E-S)/(M-S)).filter(E=>E>0&&E<1).sort((E,v)=>E-v),1]},f=h(l.x,u.x,[-93,-74,70,82,94,...i.userData.avenue?Array.from({length:96},(S,M)=>M*4-191):[]]),d=h(l.z,u.z,[-161,-143,-91,-72,-44,-36,20,35,47,62,130,148]),p=ae(e.matrixWorld.elements[0])<.01,_=p?d:f,m=p?f:d,x=new us(1,1,_.length-1,m.length-1).rotateX(-Oe/2),y=x.attributes.position;for(let S=0;S<y.count;S++){y.setXYZ(S,_[S%_.length]-.5,0,m[Math.floor(S/_.length)]-.5);let M=new ys().fromBufferAttribute(y,S).applyMatrix4(e.matrixWorld);if(i.userData.avenue){let A=dd(M.x,i.userData.avenue);y.setZ(S,y.getZ(S)+A/a),M.z+=A}y.setY(S,_n(M.x,M.z))}x.computeVertexNormals(),e.scale.y=1,e.position.y=c,e.geometry=x;continue}}e.position.y+=r}}function dd(i,e){return(e===140?1.86:1.48)*ce(i*.078)*ce(i*Oe/82)**2}function kv(i){for(let[e,t]of[[-62,260],[133,70]])L(i,15191977,0,-.03,e,384,.078,t,"paving");L(i,4233117,0,-.68,83,3900,.58,3900,"water");for(let e of[-1,1])for(let t=-192;t<192;t++){let n=e>0?98:68,s=zv(t+.5,e),r=n-e*s;L(i,12033664,t+.5,-.42,n-e*(s/2-.08),1.04,.87,s+.44,"brick"),s>1.1?(L(i,9547110,t+.5,.034,r+e*s*.5,1.04,.027,s,"grass"),Dn()<.55&&ot(i,Hn,gn([Vt,Kt,11450967]),t,.12,r,1.7,.53+Dn(),1.38,"canopy"),Dn()<.38&&ot(i,Gi,13088148,t,-.36,r-e*.75,1.3,.63,1.5)):t%5===0&&Z(i,ke,t,.02,n,.32,.88)}}function Gv(){let i=Y(sn);for(let e of[-1,1])for(let t of[-1,1]){let n=new us(334,336,94,88).rotateX(-Oe/2),s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r)+t*167,a=s.getZ(r)+(e>0?266:-100),c=Ft(ae(o)-192,a-168,-192-a),l=.8*ce(o*.063+a*.046)+.53*$e(a*.147-o*.07)+.29*ce(o*.21-a*.13),u=c-30-15*l-14*ce(a*.04),h=_n(o,a)-.19;c<0?h-=.041:h+=Di(c,1,21)*(2.2+2.5*l+Ft(0,-a-137)*.11+Ft(0,o-195)*.08)-Ft(0,u)*.74,s.setXYZ(r,o,h,a)}n.computeVertexNormals(),ot(i,n,10007914,0,0,0,1,1,1,"grass")}for(let e=0;e<2500;e++){let t=tn(233),n=tn(220)-11,s=Ft(ae(t)-192,n-168,-192-n);if(s<3||s>30||ae(n-83)<21||ae(ae(t)-82)<7||It(ae(n),ae(n+82),ae(n-140),ae(n-42))<7)continue;let r=_n(t,n),o=Dn()*6;ot(i,Hn,gn([7379038,9746276,6459753,11912818]),t,r-.8,n,7+o,7+Dn()*14,6+o,"canopy")}nn(i)}function Vv(){let i=Y(sn,0,_n(0,-148),-148);for(let e of[-1,1]){for(let n=0;n<24;n++){let s=12-(n+.5)*6.5/24,r=(n+1)*.175;L(i,n%3?13677460:et,s*e,r/2,0,.276,r,3.82,"paving");for(let o of[-1,1])L(i,q,s*e,r+.13,o*1.9,.28,.32,.2)}for(let n of[-1,1]){at(i,ie,[12*e,1,n*1.86],[5.5*e,5.2,n*1.86],.11);for(let s of[6,8,10,11.9])Z(i,ie,s*e,bm(s)+.52,n*1.86,.09,1.09);L(i,Fe,4.89*e,2,n*1.44,.46,4,.53,"wood")}let t=Y(i,e*6,0,-3.12);I(t,ie,0,2.72,0,2.34,5.44,2.34,.22);for(let n of[0,4.2])I(t,ie,0,5.75,0,2.34,1,2.34),L(t,ft,0,n+1.04,1.18,1.57,2,.12,"glass"),Z(t,q,0,n+1.04,1.26,.055,2);I(t,q,0,6.34,0,2.59,.24,2.6),Zt(6*e,-151.12,2.35,2.32),Gn(4*e,-151,"\u4E58\u5347\u964D\u68AF\u4E0A\u6652\u53F0",()=>pd(!0,e),1.73),Zt(8.8*e,-148,6.45,3.77)}I(i,q,0,4.01,0,11.16,.4,4,.09);for(let e of[-1,1]){for(let t=-5;t<=5;t++)Z(i,ie,t,4.7,1.86*e,.089,1);I(i,ie,0,5.19,e*1.86,11,.122,.15);for(let t=-4;t<=4;t+=2)xn(i,t,4.2,1.51*e,1.16)}for(let e of[-3.4,3.4])Z(i,pe,e,5.73,-1.71,.12,3.2);at(i,ke,[-3.4,7.25,-1.71],[3.4,7.25,-1.71],.04);for(let e=-3;e<=3;e++)L(i,[ie,jt,et,qt][(e+4)%4],e,6.66,-1.71,.86,1.14,.055,"felt");nn(i),wm=i}var wm;function pd(i,e){wi(),Tn=!1,g.upper=i,es(e*4,i?-148:-151),De(i?"\u6652\u84DD\u5ECA \xB7 \u6CBF\u4E1C\u897F\u4E24\u7AEF\u4E0B\u9636":"\u56DE\u5230\u677E\u5EAD\u5317\u8857"),bn()}function Tm(i,e,t){return g.inRoom||g.layer||Ct||Tn?!1:g.upper?ae(e+148)<1.69&&ae(i)<12.6:ae(e+148)<1.6&&ae(i)>11.45&&ae(i)<12.6&&ae(g.x)>=11.45}var gi=window.atlas,Hv=[],Ao=[sn,...[-5.6,-11.15,-3.6,-4.68].map(i=>Y(mn,0,i,0))],vs=[0,-5.6,-11.15,-3.6,-4.68],Am=["\u8DEF\u9762","M1 \xB7 \u6F6E\u95E8\u7AD9\u5385","M1 \xB7 \u7AD9\u53F0","B1 \xB7 \u5355\u8F66\u5E93","\u84C4\u6C34\u5ECA"],Th=Y(mn),fn=!1,Ye=null,Ka=-1,md,Em=0,Rm=0,yo=new Map,Hs=[],Eo=new Map;function Xe(i,e){let t=Math.floor(i/32),n=Math.floor(e/32),s=t+","+n;return yo.has(s)||yo.set(s,{x:t*32+16,z:n*32+16,p:Y(sn)}),yo.get(s).p}function nn(i){i.updateWorldMatrix(!0,!0),Mm(i),i.traverse(e=>{e.isMesh&&(e.frustumCulled=!0)})}function Wv(i){i.removeFromParent(),i.traverse(e=>{if(e.isMesh){if(e.material.vertexColors)e.geometry.dispose(),e.material.dispose();else if(e.material.map&&e.material!==gm)e.material.map.dispose(),e.material.dispose();else if(!e.material.userData.style){let t=Fh.indexOf(e.material);t>=0&&Fh.splice(t,1),e.material.dispose()}}})}function Xv(i,e){return g.layer?vs[g.layer]:Do(i,e)}var L=(i,e,t,n,s,r,o,a,c="clay")=>I(i,e,t,n,s,r,o,a,0,c);function Cm(i,e,t,n,s,r,o,a,c="",l=0,u="",h){let f=Y(sn,t,_n(t,n),n,l),d={id:i,k:e,x:t,z:n,w:s,d:r,n:o,num:a,title:c,rot:l,key:u,paint:h,o:f,h:["mill","shed","hall"].includes(e)?7.3:3.23*o,dx:t+(r/2+1.08)*ce(l),dz:n+(r/2+1.08)*$e(l)};u&&Eo.set(u,d),Hs.push(d),e==="deck"?Zt(t,n,s*.25,r*.8):e!=="site"&&Zt(t,n,ae(ce(l))>.71?r:s,ae(ce(l))>.71?s:r),Yv(d),Kv(d),Uv(d),nn(f)}function Im(i,e,t,n,s){let r=pn.position,o=r.x-i,a=r.z-e,c=_t||fn||Zn&&r.y>92,l=[],u=(h,f)=>gt(h-i,f-e);for(let h of yo.values())h.p.visible=c||u(h.x,h.z)<(s||Zn?148:85);for(let h of Hs){let f=Ft(ae(h.x-i)-h.w/2,ae(h.z-e)-h.d/2),d=!!c||f<(s||Zn?168:92);if(d&&!s&&!c&&!Zn&&!g.inRoom&&!g.layer&&f<50)for(let _=.035;_<=1;_+=.03){let m=i+_*o-h.x,x=e+_*a-h.z;if(ae(m*$e(h.rot)-x*ce(h.rot))<h.w/2+.2&&ae(m*ce(h.rot)+x*$e(h.rot))<h.d/2+.55&&t+n*_<h.o.position.y+h.h+1.9){d=!1;break}}h.k==="site"&&!(g.mask&4)&&(d=!1),d!==h.o.visible&&(h.o.visible=d,f<35&&(ni=!0)),!c&&!g.inRoom&&!g.layer&&f<[14,23,35][g.quality]&&!h.trim&&l.push([f,h]),h.trim&&(h.trim.visible=d&&!c,f>48&&!c&&!g.inRoom&&(Wv(h.trim),h.trim=null,Rm++))}if(l.length){let h=l.sort((d,p)=>d[0]-p[0])[0][1],f=Vs;Vs=103+h.num*317,h.trim=Y(sn,h.x,_n(h.x,h.z),h.z,h.rot),Zv(h),jv(h),Fv(h),Ov(h),nn(h.trim),h.trim.visible=h.o.visible,Em++,Vs=f,ni=!0}}var qv={CN:[q,et],US:[9682871],JP:[q,11909292,15516566],FR:[16770751],UK:[12543570,14056276,11754051],NL:[12145976,15907948,4947849,12544336,9347975],SG:[10144962,16762498,q],ES:[15901816,et,15381350],DE:[Fe,16177041,9155990],works:[9547442,13996640],lane:[et,12830109,14061161,9746611,16764815],mill:[12281936,13336920],court:[14402182,12760480,15309170],commons:[qt,et,q],heights:[q,12114131],bazaar:[lt,16761201,10076066,15111264],bank:[9749960,9810622],west:[11913402,13269840],villa:[wt,et],east:[13022110,15578498],yards:[13399123,9878202],strand:[8894123,15836255,15042153],clinic:[q,qt]};function Jp(i,e,t,n,s,r){let o=Y(i,e,t,n);o.rotation.x=.24,I(o,q,0,0,0,s,.17,r,.06),L(o,jt,0,.102,0,s-.17,.044,r-.17);for(let a=1;a<s;a++)L(o,qt,a-s/2,.14,0,.035,.02,r-.2);for(let a=1;a<r;a++)L(o,qt,0,.14,a-r/2,s-.2,.02,.03)}function Yv(i){let{id:e,k:t,w:n,d:s,n:r,num:o,h:a,o:c}=i,l=s/2,u=i.c=i.paint??gn(qv[e]),h=i.accent=gn([ie,um,Ke,Kt,jt,pe]),f=i.plant=["mill","shed","hall"].includes(t),d=i.glass=["glass","tower","library","office","clinic"].includes(t),p=["mill","UK","NL","west","yards"].includes(e)?"brick":["DE","US","JP"].includes(e)?"wood":"plaster";if(t==="site"){i.empty=Y(sn,i.x,0,i.z);let m=i.empty;for(let x=-2;x<=2;x++)for(let y of[-7,7])L(m,11966581,x*7,2,y,.6,4,.6);L(m,Fe,0,4,0,30,.35,16),L(m,ie,0,1,11,34,2,.2),an(m,"\u4E07\u8BED\u8857  /  \u4F4F\u5B85\u66F4\u65B0\u5DE5\u5730",0,1.2,11.2,6,.75);for(let x of[0,2,4,6,8,10,12,14])I(m,Be,10,x+1,0,1,2.04,1),L(m,Ce,10,x,0,1.2,.14,1.2);I(m,Be,1,16,0,29,.65,1.34),at(m,Ce,[-12,16,0],[-12,8,0],.1),nn(m)}_n(i.x,i.z)&&L(c,10190953,0,-.48,0,n,1.08,s,"brick");let _=t==="deck"?3.12:0;if(I(c,u,0,(a+_)/2,0,n,a-_,s,d?.67:.145,p),_){for(let m=-n/2+.8;m<n/2;m+=4)for(let x of[-1,1])I(c,q,m,1.6,x*(l-.8),.55,3.2,.55,.12);I(c,ie,0,1.6,0,n*.25,3.2,s*.8)}if(I(c,q,0,a,0,n+.59,.36,s+.61,.156),I(c,d?ft:10319451,0,a+.22,0,n+.24,.19,s+.3,.072),f){let m=Math.ceil(n/8),x=n/m;for(let y=0;y<m;y++){let S=(y+.5)*x-n/2;I(c,e==="mill"?dn:ft,S,a+1,0,x+.1,.36,s+.6,.1).rotation.z=.26,L(c,ie,S+x*.46,a+.74,0,.23,1.43,s,"glass");for(let M of[-1,1])L(c,q,S-x/2,a*.5,M*l,.34,a,.39)}for(let y of[-1,1]){let S=Y(c,y*n*.28,0,l);L(S,Ce,0,2.1,0,4.6,4.2,.24);for(let M=0;M<11;M++)L(S,y>0?ie:pe,0,.22+M*.37,.19,4.38,.34,.1);I(S,Fe,0,4.36,.59,5.4,.21,1.8)}}else if(["US","JP","UK","DE","villa"].includes(e)){let m=e==="UK"?1.46:e==="villa"?1.8:2.21;if(Ya(c,0,a+.15,0,n,s,m,u,e==="JP"?Ce:e==="UK"?jt:e==="villa"?12088153:dn),Yp(c,-n*.31,a+m+.37,-l*.59),["DE","US"].includes(e)){let x=Y(c,n*.22,a+m*.67+1,0,-Oe/2);Jp(x,0,0,0,s*.66,n*.37)}e==="US"&&Ya(c,-n*.18,a+.28,l-.83,n*.49,3.14,1.64,u,jt)}else if(e==="NL"){Ya(c,0,a,0,n,s,2.97,u,dn);for(let m of[-1,1])for(let x=0;x<4;x++){let y=n*(1-x*.208);L(c,u,0,a+.47+.83*x,m*(l+.47),y,.92,.23,"brick"),I(c,q,0,a+.92+.83*x,m*(l+.47),y+.27,.18,.43)}}else if(e==="FR"){I(c,jt,0,a+1.26,0,n,2.45,s,.46),I(c,Ce,0,a+2.4,0,n-.69,.25,s-.63);for(let m=-n/2+1.6;m<n/2-1;m+=3.1)I(c,q,m,a+1.17,l,1.49,1.96,.71,.21),L(c,ie,m,a+1.21,l+.36,1.13,1.57,.11,"glass"),I(c,Ce,m,a+2.1,l,1.76,.25,1.02);for(let m of[-1,1])Yp(c,m*n*.38,a+3,-l*.64)}else if(I(c,d?ft:et,-n*.21,a+.95,-l*.31,n*.34,1.73,s*.46,.32),d){for(let m of[-1,1])I(c,q,m*n*.447,a*.52,0,n*.064,a*1.04,s+.41,.6);t==="glass"&&Z(c,Ce,0,a+2.7,0,.46,6,.29)}else o%3===0||t==="coop"?Jp(c,n*.18,a+1.12,1,n*.43,s*.39):(Z(c,ft,n*.3,a+1,0,1.78,1.52),Z(c,q,n*.3,a+1.8,0,1.93,.15));for(let m=0;m<4;m++){let x=Y(c,0,0,0,m*Oe/2),y=m%2?s:n,S=(m%2?n:s)/2,M=Math.max(2,Math.round(y/(d?3.7:3.04))),A=y/M;for(let E=_?1:0;E<r;E++){let v=f?5.61:E*3.23+1.65;if(d){if(I(x,o%2?5605273:4814976,0,v,S,y-.33,2.6,.18,.08,"glass"),L(x,E%4?q:Fe,0,v-1.4,S,y+.23,.26,.66),!E)for(let T=1;T<M;T++)L(x,q,T*A-y/2,a/2,S+.13,.18,a,.29);continue}if(E&&["SG","lane","east","FR","ES","CN","US"].includes(e)&&L(x,e==="US"?wt:q,0,v-1.38,S,y+.14,.19,.33),!(!m&&!E&&!f&&y<11)){if(!m&&!E&&!f&&y>=11){for(let T of[-1,1])for(let U=4;U<y/2-1;U+=3)L(x,q,U*T,1.52,S,2.36,2.42,.23),L(x,ft,U*T,1.51,S+.16,2.12,2.14,.083,"glass");continue}for(let T=0;T<M;T++){let U=(T+.5)*A-y/2,P=A*(f?.82:e==="FR"?.49:.59),R=e==="FR"?2.21:1.46+.44*Ai(o,m),O=(o*31+T*7+E*19+m*5)%11;if(!f&&O<4){L(x,[et,10471083,13402469,8886194][O],U,v+.13,S+.22,P*.91,R*.76,.08,"felt");for(let N of[-1,1])L(x,q,U+N*P*.34,v+.13,S+.27,.058,R*.71,.035)}let X=e==="UK"&&!m?.44:0;if(L(x,q,U,v,S,P+.21,R+.27,.19+X*2),L(x,gn([4285814,6460309,4289668,5801368]),U,v,S+.134+X,P,R,.105,"glass"),!f&&(!m||m===2)&&O%3!==0&&(L(x,O%2?ke:wt,U,v-R*.5-.098,S+.213+X,P+.38,.123,.41),O===6||O===4))for(let N of[-1,1])L(x,h,U+N*P*.49,v,S+.22+X,.17,R,.09);if(L(x,q,U,v,S+.207+X,.084,R,.08),(T+E+o)%3===0&&!f&&L(x,h,U,v+R*.334,S+X+.24,P,.35,.09),!m&&!f&&["SG","CN","ES","FR","east","west","lane","bazaar","court","commons","strand","villa"].includes(e)&&(e==="FR"||(T+E+o)%3)){L(x,q,U,v-1.07,S+.39,A-.17,.2,1.14),L(x,h,U,v-.32,S+.89,A-.19,.12,.14);for(let N=-2;N<=2;N++)L(x,h,U+N*A*.21,v-.71,S+.89,.072,.76,.08);(T+E)%3===0&&L(x,gn([q,lt,ft,Be]),U+.19,v-.44,S+1,.84,.87,.1,"felt")}else if(e==="ES")for(let N of[-1,1])L(x,ie,U+N*P*.61,v,S+.13,.34,R,.14,"wood")}}}}if(n<11&&!f&&!_&&!d)for(let m of[-1,1])L(c,ie,m*n*.31,1.5,l,.34*n,1.7,.15,"glass");if(t==="clinic"){let m=Y(c,-n*.34,a+.6,l+.49);I(m,ie,0,.28,0,3.31,3.31,.32,.28);for(let x=0;x<2;x++)I(m,q,0,.28,.21,x?.69:2.34,x?2.34:.69,.16,.067)}if(t==="school"){let m=Y(c,0,a+.57,l);I(m,Ke,0,0,0,3.72,2.39,.51,.16),Z(m,q,0,.26,.36,2.11,.19).rotation.x=Oe/2,at(m,ke,[0,.26,.54],[-.52,.72,.54],.11),at(m,ke,[0,.26,.54],[0,1.02,.54],.084)}if(i.id==="heights"&&o%2===0)for(let m of[-1,1])for(let x=1;x<r;x+=2)I(c,q,m*n*.38,3.23*x,l+.43,4.81,.39,1.5,.18);if(t==="coop"||t==="library")for(let m=0;m<7;m++)ot(c,Hn,m%2?Vt:Kt,n*(m/9-.29),a+.71,-l*.72,2.94,1.39,2.01,"canopy");(i.title||i.key)&&I(c,h,0,2.93,l+.48,It(n-.24,7),.24,1.48,.11)}function Zv(i){let{id:e,k:t,n,w:s,d:r,title:o,num:a,plant:c,glass:l,accent:u}=i,h=i.trim,f=t==="deck"?r*.4:r/2,d=Y(h,0,0,f),p=o&&!["lane","SG","US","JP","villa","north","east","court","commons","west","strand","studio","CN","guest","floral","music"].includes(i.key);if(Yh(d,0,.12,u,i.key==="lane"?"16":String(a+1)),(o||{JP:"\u3053\u3082\u308C\u3073",US:"Cedar Lane",floral:"12 \u53F7\u82B1\u623F"}[i.key]||i.key)&&an(d,(o||{JP:"\u3053\u3082\u308C\u3073",US:"Cedar Lane",floral:"12 \u53F7\u82B1\u623F"}[i.key]||i.key)+"  "+(i.key&&Ut.some(_=>_[1]===i.dx)?"\u25C6":""),0,3.39,.77,It(6.7,s-.45),.81,["#2c6659","#894339","#315968","#996431"][a%4]),t!=="deck"){p&&e!=="NL"&&e!=="FR"&&No(d,0,2.87,.6,It(6.4,s-.59),a%2?Ke:ie),(e==="FR"||e==="NL")&&(I(d,e==="NL"?ie:Kt,0,2.73,.67,It(s-.28,6.8),.15,1.37,.06).rotation.x=.17,L(d,q,0,2.54,1.32,It(s-.28,6.8),.091,.12)),!o&&!p&&!c&&!l&&!i.key&&e!=="US"&&e!=="villa"&&Ya(d,0,2.69,.68,2.09,1,.66,q,u);for(let _ of[-1,1]){if(xn(d,_*1.69,.07,.67,.55+Dn()*.37),!c&&s>5.1){let m=_*s*.32;if(qh(d,m,1.56,.14,It(3.5,s*.33),1.76,u,p?2:3),e==="JP"||e==="DE")for(let x=0;x<6;x++)L(d,pe,m-.64+x*.25,1.53,.38,.069,1.91,.09,"wood");if(p){I(d,Fe,m,.49,.51,1.94,.75,.71,.053,"wood");for(let x=-3;x<=3;x++)for(let y=0;y<2;y++)ue(d,gn([lt,Ke,Be,Vt,et]),m+x*.241,.99+y*.141,.72-y*.208,.267,.243,.269)}else(e==="UK"||e==="NL")&&kf(d,m,3.94,.81,1.64)}if(!c&&!l){L(d,q,_*(s*.5-.22),i.h/2,.21,.109,i.h,.137);for(let m=1;m<It(4,n);m++)(m+_+a)%2===0?kf(d,_*s*.26,m*3.23+.89,1,1.56):(e==="lane"||e==="CN")&&(I(d,q,_*s*.35,m*3.23+.5,.42,.87,.64,.53,.077),Z(d,Ce,_*s*.35,m*3.23+.5,.701,.47,.071).rotation.x=Oe/2)}}if(e==="US"||e==="villa"){I(d,Fe,0,.12,1.22,s*.72,.28,2.65,.092,"wood");for(let _ of[-1,1])Z(d,q,_*s*.3,1.51,2.2,.21,2.96);I(d,ft,0,2.97,1.22,s*.73,.26,2.75,.11)}}}var ks=!1;function Jv(i,e,t,n){L(i,10978141,0,.67,0,e-.16,.14,2.28,"wood");for(let s of[-1,1]){I(i,q,0,2.73,1.16*s,e-.21,.36,.125),I(i,t,0,1,1.16*s,e,.72,.126),at(i,Fe,[-e*.41,2.61,.53*s],[e*.41,2.61,.53*s],.067);for(let r=-Math.floor(e/2)+1;r<=Math.floor(e/2)-1;r++)if(r&&(L(i,q,r,1.97,1.17*s,.109,1.55,.144),Jt(i,Be,r,2.43,s*.53,.112,.024),!(ae(r)<2||ae(r)>e/2-.65)&&(I(i,t,r,1.04,s*.84,.95,.26,.6,.086),I(i,3302773,r,1.42,s*1.07,.95,.92,.16,.082),(r+s*3)%3===1||r===-2&&s===1))){let o=Ir(i,(r+11)%10);$t(o,r,.73,s*.82),o.rotation.y=s>0?Oe:0,o.scale.setScalar(.91),o.act(2,0,.02,"sit")}for(let r of[-1,1])Z(i,Be,r*1.31,1.66,.57*s,.068,1.92);L(i,q,(e/2-.12)*s,1.76,0,.15,2.12,2.31)}L(i,et,0,2.76,0,e-.18,.12,2.19);for(let s of[-1,1])L(i,wt,0,2.68,.52*s,e*.81,.05,.21)}function Kv(i){let{o:e,w:t,d:n,h:s,n:r,id:o,k:a,accent:c,num:l,glass:u,plant:h}=i,f=n/2;if(h){for(let d of[-1,1]){let p=Y(e,d*t*.35,0,f+.51);for(let _=0;_<3;_++)L(p,_===1?Be:Ce,0,.3+_*.46,0,.2,.47,.2);L(p,ie,0,3.37,0,3.45,.2,1.51)}for(let d=-t/2+2;d<t/2;d+=5)L(e,8406584,d,s*.46,-f,.36,s,.47)}else if(u)if(o==="bank")for(let d=-t/2+2;d<t/2;d+=4.1)L(e,14007694,d,s*.51,f+.45,.34,s*1.02,.92);else for(let d=3;d<r;d+=4){L(e,q,0,d*3.23,f,t+1,.41,2.9);for(let p=-t/2+1;p<t/2;p+=3.5)ot(e,Hn,Vt,p,d*3.23+.52,f+.87,3.6,1.28,1.22,"canopy")}else{for(let d of[1,-1]){let p=Y(e,0,0,0,d===1?0:Oe),_=t*.5-.32;L(p,6903364,-_,s*.5,f+.19,.146,s,.18),L(p,c,0,s-.22,f+.25,t+.25,.15,.21);for(let m=1;m<r;m++){let x=m*3.23;if((l+m)%3===1&&o!=="FR"){let y=(l%2?1:-1)*t*.22;L(p,c,y,x+2.64,f+.41,2.6,.12,1.02).rotation.x=.16;for(let S=-1;S<=1;S++)L(p,q,y+.63*S,x+2.72,f+.41,.22,.029,1).rotation.x=.16}if(d<0&&(m+l)%2===0&&["west","east","lane","court","strand","CN","commons"].includes(o)){L(p,ke,0,x+2.27,f+.64,4.13,.066,.07);for(let y=-2;y<=2;y++)L(p,[lt,et,ft,qt,q][(y+l+2)%5],y*.78,x+1.86,f+.64,.61,.84,.06,"felt");for(let y of[-2,2])L(p,ke,y,x+2.27,f+.32,.05,.07,.68)}}}if(["east","west","SG","lane","commons","court","strand","clinic","bazaar"].includes(o)){let d=Y(e,-t*.21,s+1.92,-n*.155);for(let p=0;p<4;p++)L(d,pe,0,.11+p*.15,0,t*.33,.075,n*.42,"wood");for(let p=0;p<5;p++)L(d,ie,t*.07*(p-2),.37,n*.211,.067,1,.1);if(l%2){for(let p=0;p<4;p++)L(e,ke,(p%2?1:-1)*t*.32,s+1,(p<2?.25:.41)*n,.11,1.61,.11);L(e,q,0,s+1.8,n*.33,t*.7,.16,n*.24);for(let p=-3;p<=3;p++)ot(e,Hn,p%2?Kt:Vt,p*t*.085,s+.74,.38*n,t*.114,.91,1.31,"canopy")}}}}function mi(i,e,t,n,s,r=0){let o=Y(i,e,t,n);L(o,ke,0,.058,0,1,.11,.68);for(let a of[-1,1]){for(let c=0;c<2;c++)L(o,Fe,0,.11+.15*c,a*.325,1,.115,.06,"wood");L(o,pe,a*.48,.19,0,.075,.31,.65)}for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){let l=.33+Dn()*.1;r?L(o,gn([et,lt,qt,ft]),.29*a,l,.19*c,.251,.27+Dn()*.4,.127,"felt").rotation.z=.12*a:ot(o,Gi,kt(s,.8+Dn()*.32),.29*a,l,.19*c,.32,.29,.26)}}function vo(i,e,t,n,s){let r=Y(i,e,t,n);at(r,pe,[-1.56,0,0],[1.56,0,0],.04);for(let o=0;o<5;o++){let a=(o-2)*.583;L(r,[et,jt,wt,qt,lt][(o+s)%5],a,-.34,.03,.48,.72,.036,"felt").rotation.z=.036*(o-2);for(let c of[-1,1])L(r,Fe,a+c*.14,-.03,.052,.038,.135,.036)}}function jv(i){let{id:e,num:t,trim:n,w:s,d:r,n:o,h:a,accent:c}=i,l=Y(n,0,0,r/2),u=s*.39;if(!i.plant&&!i.glass&&(I(l,t%2?ie:Ke,.98,1.19,.28,.36,.43,.23,.07),L(l,Ce,.98,1.28,.41,.27,.04,.034),ue(l,Be,.31,1,.26,.115),(t%2||e==="lane")&&Vi(l,-1,2.05,.42,.23)),e==="lane"){if(t===16){No(l,0,2.72,.29,5.68,ie),vo(l,2.35,4.69,1.14,1);for(let h of[-1,1]){let f=h===1;I(l,pe,2.76*h,.37,.53,1.26,.71,.67,.051,"wood"),mi(l,2.76*h,.72,.53,lt,f),Vi(l,2.61*h,2.13,.7,.47)}for(let h=0;h<4;h++)L(l,[Ke,ie,Be,qt][h],-1.3+h*.31,1.64,.34,.23,.33,.03)}else if(t%3){let h=(t%2?1:-1)*u;mi(l,h,.065,.47,gn([Be,lt,Vt])),o>1&&vo(l,0,5.18,1.14,t),I(l,q,-h,.61,.53,.83,1.13,.84,.11),Z(l,ft,-h,.62,.99,.62,.071).rotation.x=Oe/2,L(l,ie,-h,1.035,.98,.53,.145,.06)}}if(e==="UK"){let h=Y(l,1.79,0,2.48);for(let f=-4;f<=4;f++)Z(h,Ce,f*.247,.48,0,.047,.95);L(h,Ce,0,.9,0,2.11,.075,.08);for(let f of[-1,1])I(h,dn,f*1.09,.54,0,.32,1.05,.34,.035,"brick");for(let f=0;f<3;f++)xn(h,(f-1)*.59,.06,-.57,.44+Dn()*.19,t%2?ft:Fe);I(l,q,0,2.57,.48,2.2,.18,1)}if(e==="NL"){L(n,ke,0,a+1.15,-r/2-.68,.17,.19,1.57),at(n,ke,[0,a+1.16,-r/2-1.33],[0,a+.32,-r/2-1.33],.05),Jt(n,Ce,0,a+.26,-r/2-1.33,.14,.034);for(let h of[-1,1])L(l,q,h*s*.4,1.58,.21,.16,3.16,.23)}if(e==="FR"){for(let h=1;h<o;h++){L(l,Ce,0,h*3.23+.96,.92,s-.15,.093,.13);for(let f of[-1,1])for(let d=0;d<3;d++){let p=(3+d*1.23)*f;Jt(l,Ce,p,h*3.23+.66,.947,.244,.026),L(l,Ce,p,h*3.23+.67,.93,.054,.57,.093)}}for(let h=1;h<o;h++)for(let f=-3;f<=3;f++)Jt(l,Ce,f*.42,h*3.23+.84,1,.17,.025)}if(i.plant||e==="yards"){for(let h=0;h<5;h++)L(l,Fe,-u,.14+h*.146,.87,2,.09,1.22,"wood"),L(l,pe,-u,.21+h*.146,.87,1.53,.07,.98);for(let h of[-1,1])L(l,Ce,u+h*.36,2.68,.38,.082,5.36,.12);for(let h=0;h<14;h++)L(l,ie,u,.28+h*.37,.38,.8,.065,.12)}else if(["east","west","court","CN","strand","commons","bazaar"].includes(e)){for(let h=0;h<3;h++)for(let f=0;f<4;f++){let d=u-.54+f*.36;L(l,h%2?ie:q,d,.76+.31*h,.41,.33,.289,.46),L(l,ke,d,.79+.31*h,.65,.18,.036,.035)}o>1&&vo(l,0,4.9,1.12,t)}}function Qi(i,e,t=5,n=!1){Oh(Xe(i,e),i,e,t,n),Zt(i,e,.36,.36)}function Ni(i,e,t,n,s=6){let r=Xe(i,e);I(r,11782254,i,.027,e,t,.087,n,.04,"grass");for(let o=0;o<s;o++){let a=i+tn(t*.46),c=e+tn(n*.46);ot(r,Hn,gn([Vt,9614662,7840340]),a,.196,c,1.2,.59,.81,"canopy");for(let l=0;l<3;l++)ue(r,gn([q,lt,Be]),a+tn(.42),.46+tn(.07),c+tn(.22),.18)}}function Vf(i,e,t=Ke){let n=Xe(i,e);I(n,t,i,1.13,e,1.45,2.2,.68,.13),L(n,q,i,1.59,e+.35,1.23,.96,.1);for(let s=-2;s<=2;s++)for(let r of[0,1])Z(n,gn([ie,Ke,Be]),i+s*.221,1.42+r*.38,e+.419,.14,.28);L(n,Ce,i,.42,e+.35,1,.33,.07),Zt(i,e,1.45,.71)}function ja(i,e,t,n,s=ie,r=6,o=22){let a=Xe(i,e),c=Y(a,i,0,e);for(let l of[-1,1])Z(c,pe,l*1.45,1.39,0,.115,2.67);I(c,Fe,0,.54,0,3,1.04,1,.09,"wood"),No(c,0,2.88,-.68,3.56,s),an(c,t,0,1,.57,2.29,.53);for(let l=-4;l<=4;l++)for(let u=0;u<3;u++)ue(c,[lt,Be,Vt][(l+6)%3],l*.302,1.24+u*.06,.29-u*.29,.34);Zt(i,e,3,1.08),Gn(i,e+1,t,()=>al(t,r,o,...n),2.07)}function Ah(i,e){let t=Xe(i,e);Z(t,Ke,i,.72,e,.61,1.34),ue(t,Ke,i,1.39,e,.7,.35,.7),L(t,q,i,1.17,e+.28,.46,.24,.085),L(t,Ce,i,1.17,e+.33,.36,.082,.028),Gn(i,e,"\u5BC4\u660E\u4FE1\u7247",vM,1.79)}function $v(){let i=110;function e(n,s,r,o,a,c,l="",u=0,h="",f="home"){Cm(n,f,s,r,o,a,c,i++,l,u,h)}e("CN",-17.5,-21,18.8,10.8,7,"\u68A7\u6850\u91CC",0,"CN");let t=Xe(-18,-9);for(let n of[-26,-10])Ni(n,-11,3.5,6),Za(t,n,-11,5.1,1);for(let n of[-20,-15])I(t,dn,n,1.37,-8,1,2.74,1,.11,"brick");I(t,pe,-17.5,2.84,-8,7,.28,1.52),an(t,"\u68A7\u6850\u91CC  \xB7  \u90BB\u91CC\u98DF\u5802",-17.5,2.72,-7.21,4,.62),Vf(-13,-13,Be),ja(-22.5,-12,"\u5F04\u5802\u65E9\u996D",[["\u8471\u6CB9\u997C",4],["\u6C64\u9762",8]],Ke,5,14),e("US",19,15.3,10.2,10,2,"",-Oe/2,"US"),Ni(10.1,16.5,5.4,16,3),Ni(26,17,3.6,20),Iv(Xe(16,27),9,27,18),t=Xe(22,23),I(t,qt,21,1.58,23.44,6,3.14,5.47),Ya(t,21,3.11,23.44,6,5.6,1.32,qt,jt),Zt(21,23.44,6,5.47);for(let n=0;n<8;n++)L(t,q,17.97,.22+n*.32,23.44,.13,.29,4);ld(t,14,23.3),Z(t,Ce,9,25*.064,25,.13,3.2),I(t,wt,9,3.07,25,1.5,1,.12),Jt(t,Ke,9,2.71,24.6,.39,.052,!0),Ah(8.1,12.1),Qi(11,10);for(let n=0;n<3;n++)e("JP",-16.5,10.45+n*6.26,5.35,11,n===0?2:3,["\u5C0F\u753A\u4FBF\u5F53","","\u7EB8\u4F1E\u5C4B"][n],Oe/2,n===1?"JP":"");for(let n of[9,24])Z(Xe(-8,n),ke,-8,3.5,n,.2,7);for(let n of[0,1,2])for(let s=0;s<10;s++){let r=o=>[-8+n*.21,6.42-.61*ce(Oe*o/10),9+o*1.5];at(Xe(-8,12),Ce,r(s),r(s+1),.029)}Vf(-9.62,20.5),Gn(-9.62,21.5,"\u81EA\u8CA9\u6A5F",()=>bd("\u67DA\u5B50",3,0,24)),e("FR",17.7,-15.4,19.6,11.6,5,"Fleurs  \xB7  \u82B1\u820D",0,"blooms"),e("FR",13,-24.35,9.94,6.21,5,"Pain",Oe/2),Gf(Xe(22,-7),23,-7.34),Za(Xe(10,-7),10,-7.1,4.7);for(let n=0;n<6;n++){let s=-68.5+n*6.28;e("UK",s,-17,6.02,11.6,n===5?3:2,n===0?"The Reed \xB7 \u9EA6\u7A57":"",0,n===0?"pub":""),Ni(s-1.93,-9.3,1.96,3.3,2),n%2&&Qi(s-2,-9,3.55)}for(let n=0;n<6;n++)for(let s of[-1,1]){let r=(35+n*6.5)*s;e("NL",r,59.46,5.92,8.6,3+n%3,n===2?"Koffie":"",Oe,n===2?"quay"+s:""),Ni(r-1.2,65.7,1.6,1.37,2),n%2&&Qi(r+1,66,3.99)}for(let n of[-55,-22]){e("SG",n,-53,28,12,8,"\u8857\u574A\u5BA2\u5385",0,n===-22?"SG":"floral","deck"),e("SG",n,-68,26,8,6,"",0,"","deck");for(let s of[-11,-6,8])Qi(n+s,-44,5.88,!0)}for(let n=0;n<9;n++)Z(Xe(-38,-61),wt,-68+7*n,1.4,-61,.24,2.8);I(Xe(-38,-61),ft,-40,2.87,-61,58,.3,2.7),ja(-45,-46,"Kopi \xB7 \u98DF\u9601",[["\u5357\u98CE\u5496\u5561",12],["\u6C64\u9762",8]],Ke),e("ES",51,-67,35,9,5,"Patio");for(let n of[-1,1])e("ES",51+n*16.3,-50,22,8,5,"",-n*Oe/2);e("ES",44,-37,9,7.4,5,"Pan y Sal",0,"tapas"),e("ES",58,-37,9,7.4,5,"Flor");for(let n of[-1,1])e("ES",51+n*13.57,-38.5,7.14,6.86,5,"",n*Oe/4);Ni(51,-52,16,11,14),Qi(48,-52,6),Qi(55,-55,4),Gf(Xe(53,-44),53,-44);for(let n of[-63,-41]){e("DE",n,15,15,11,3,"Sonne",Oe);for(let s=-1;s<=1;s++)Ni(n+3*s,28,2.27,6.4,8),L(Xe(n,28),pe,n+3*s,.21,31.2,2.49,.37,.14);Za(Xe(n,22),n,22,4.5,1)}Ni(-52,22,5,16),ad(Xe(-49,26),-49,26),Gn(-41,31.2,"\u5171\u8015\u56ED \xB7 \u9886\u82B1\u79CD",()=>{Sn("\u82B1\u79CD"),De("\u5E26\u56DE\u4E95\u5DF7\u7684\u82B1\u5E8A\u3002")})}var Hi=[[-158,30.9,"\u8FC7\u78C5\u53F0","\u4EA4\u73ED\u524D\u8981\u4E00\u8D77\u5FF5\u51FA\u7BB1\u53F7\uFF0C\u96E8\u91CC\u5199\u7684\u7C89\u7B14\u5B57\u53C8\u6DE1\u4E86\u3002","scales",5,12],[-149,-46.7,"\u8865\u4F1E\u53F0","\u82B1\u5E8A\u7684\u6C34\u6F0F\u8FDB\u4E86\u4F1E\u6876\uFF0C\u5148\u628A\u6652\u67B6\u632A\u4E00\u6B65\u5427\u3002","mend",8,18],[-117,-125,"\u6652\u7248\u67B6","\u5E03\u6837\u8981\u80CC\u7740\u98CE\u6652\uFF0C\u8001\u7EC7\u673A\u90A3\u95F4\u5382\u623F\u6B63\u597D\u6321\u98CE\u3002","art",12,19],[-43,-111,"\u653E\u5B66\u89D2","\u7559\u4E0B\u534A\u8FB9\u957F\u51F3\u7ED9\u6765\u63A5\u5B69\u5B50\u7684\u5BB6\u957F\u3002","chalk",15,18],[35,-115,"\u6362\u4E66\u4EAD","\u4E66\u91CC\u5939\u7684\u65E7\u8F66\u7968\uFF0C\u80FD\u6362\u6765\u4E00\u4E2A\u6545\u4E8B\u3002","book",10,19],[138,-128,"\u5348\u95F4\u5531\u7247\u644A","\u4E0B\u697C\u53EA\u591F\u542C\u4E00\u9996\u6B4C\uFF0C\u56DE\u6765\u8FD8\u5F97\u53BB\u5F00\u4F1A\u3002","music",12,14],[133,-41,"\u9999\u6599\u94FA","\u4E0A\u9762\u7684\u623F\u79DF\u53C8\u6DA8\u4E86\uFF0C\u5148\u8DDF\u9694\u58C1\u5408\u79DF\u95E8\u524D\u8FD9\u534A\u5F20\u684C\u5B50\u3002","spice",16,23],[143,36,"\u591C\u73ED\u70ED\u8336","\u95E8\u7981\u8FC7\u4E86\u5341\u70B9\u624D\u653E\u6E05\u6D01\u63A8\u8F66\u8FDB\u6765\u3002","tea",19,24],[-130,109,"\u4FEE\u978B\u51F3","\u7801\u5934\u7684\u4EBA\u628A\u4E24\u53CC\u978B\u4EA4\u66FF\u7A7F\uFF0C\u4E00\u53CC\u603B\u5728\u4FEE\u3002","mend",6,13],[5,108,"\u542C\u96E8\u53F0","\u82B1\u56ED\u5F88\u5B89\u9759\uFF0C\u6765\u8C03\u7434\u7684\u5E08\u5085\u5F97\u5750\u4E24\u8D9F\u8F66\u3002","music",14,18],[127,105,"\u516C\u7528\u667E\u67B6","\u8C01\u90FD\u4E0D\u7528\u591A\u4ED8\u4E00\u4EFD\u70D8\u5E72\u94B1\uFF0C\u96E8\u5929\u5C31\u9EBB\u70E6\u4E9B\u3002","dry",8,16],[-149,147,"\u6652\u7F51\u573A","\u4E00\u6761\u6761\u637B\u7D27\uFF0C\u4E0B\u4E00\u573A\u98CE\u6765\u4E4B\u524D\u5F97\u8865\u5B8C\u3002","nets",6,15],[24,148,"\u6E05\u6668\u83DC\u644A","\u5148\u628A\u5E26\u9732\u6C34\u7684\u83DC\u7559\u7ED9\u65E9\u73ED\u4E0B\u5DE5\u7684\u4EBA\u3002","spice",5,11],[147,148,"\u4E49\u8BCA\u5019\u8BCA\u89D2","\u5750\u4E00\u4F1A\u513F\uFF0C\u53BB\u8BCA\u6240\u524D\u5148\u91CF\u91CF\u8EAB\u9AD8\u3002","chalk",9,16],[-25,-8.8,"\u5F04\u53E3\u62A5\u680F","\u65E9\u996D\u644A\u7684\u84B8\u6C7D\u906E\u4F4F\u4E86\u8F6C\u89D2\u955C\uFF0C\u64E6\u4E00\u64E6\u518D\u9A91\u8F66\u3002","mirror",5,10],[10,18.6,"\u8F66\u5E93\u4EA4\u6362\u65E5","\u628A\u591A\u4F59\u7684\u8349\u76AE\u6362\u6210\u5C0F\u77F3\u5B50\uFF0C\u518D\u628A\u65E7\u70E4\u7089\u7ED9\u90BB\u5C45\u3002","grill",14,19],[-9,14,"\u5DF7\u53E3\u501F\u4F1E","\u56DE\u6536\u7684\u74F6\u5B50\u6D17\u51C0\uFF0C\u96E8\u5929\u62FF\u6765\u63D2\u4E00\u679D\u8584\u8377\u3002","pots",7,12],[14,-6.2,"\u8857\u89D2\u996E\u6C34","\u63A5\u5B69\u5B50\u524D\u5148\u704C\u6EE1\u6C34\u74F6\u3002\u957F\u6905\u4E0B\u7761\u7740\u4E00\u53EA\u732B\u3002","water",15,19],[-53,-7.7,"\u8857\u8FB9\u82B1\u56ED","\u95E8\u53E3\u7684\u4E24\u6237\u4EBA\u5BB6\u8F6E\u6D41\u7ED9\u8FD9\u6392\u82B1\u6D47\u6C34\u3002","garden",9,15],[-30,64.9,"\u7801\u5934\u7EF3\u7ED3","\u5CB8\u5899\u68C0\u4FEE\u6682\u505C\u9760\u8239\uFF0C\u9A91\u8F66\u7684\u4EBA\u6539\u4ECE\u8857\u540E\u7ECF\u8FC7\u3002","nets",7,17],[-34,-49,"\u96E8\u68DA\u68CB\u5C40","\u9635\u96E8\u518D\u5927\uFF0C\u697C\u4E0B\u7684\u68CB\u4E5F\u4E0D\u4F1A\u505C\u3002","chess",13,20],[54,-45,"\u6A59\u6811\u5C0F\u5E7F\u573A","\u4E2D\u5348\u628A\u6905\u5B50\u653E\u56DE\u6811\u5F71\u91CC\uFF0C\u665A\u4E0A\u518D\u6446\u51FA\u6765\u5403\u996D\u3002","orange",17,22],[-56,23,"\u5171\u7528\u5DE5\u5177\u7BB1","\u5B69\u5B50\u628A\u65E7\u96E8\u9774\u5F53\u80B2\u82D7\u676F\uFF0C\u7B49\u660E\u5929\u6765\u8BA4\u9886\u3002","grow",7,12]],Pm=[jt,ie,dn,qt,Kt,jt,Ke,ie,ft,q,Fe,jt,Kt,qt,Ke,ie,ft,Kt,dn,jt,Be,lt,Vt];function gd(i){let e=Hi[i];return g.time>=e[5]&&g.time<e[6]}function Qv(i){let[e,t,n,s,r,o,a]=Hi[i],c=gd(i),l=g.visitedStalls[i]===g.day;Ot(n,(c?s:"\u6728\u724C\u7FFB\u5230\u4E86\u80CC\u9762\u3002")+"<p>"+o+" \u2013 "+a+" \u65F6\u3000"+(g.rain?"\u96E8\u4E2D\u7684\u8857\u574A":"\u4ECA\u5929\u7684\u8857\u574A")+"</p>",[[c?l?"\u518D\u804A\u51E0\u53E5":"\u4E00\u8D77\u642D\u628A\u624B":"\u5728\u624B\u8D26\u4E0A\u8BB0\u4E0B\u65F6\u95F4",()=>{c&&!l?(g.visitedStalls[i]=g.day,Sn("\u8857\u574A\u5370\u8BB0"),Un("work",3),Ms(.25),De("\u7559\u4E0B\u4E00\u4E2A\u8857\u574A\u5370\u8BB0 \xB7 "+s,6)):De(c?s:"\u4E0B\u6B21 "+o+" \u70B9\u8DEF\u8FC7\u8FD9\u91CC\u3002",5)}],...i===2||i===4||i===1?[["\u8857\u574A\u7684\u6765\u4FE1",()=>$m(i===2?1:i===4?0:2)]]:[]])}function eM(i){let[e,t,n,s,r]=Hi[i],o=Pm[i],a=Y(Xe(e,t),e,.065,t-1.44);Gn(e,t,n,()=>Qv(i),1.52),Zt(e,t-1.44,2.31,.85),ts(a,0,0,4.08,2.35,.016);let c=["garden","grow","orange","water","chess","grill"].includes(r);if(L(a,c?13080423:11770243,0,-.013,0,3.84,.042,1.84,"paving"),!c&&!["dry","nets","art","mirror","chalk"].includes(r)){for(let l of[-1,1])Z(a,pe,l*1.31,1.31,-.24,.088,2.62);No(a,0,2.76,-.53,3.14,o),I(a,o,0,.44,0,2.45,.85,.87,.064,"wood"),I(a,q,0,.9,0,2.61,.115,1,.054)}if(r==="art"||r==="dry"||r==="nets"){for(let l of[-1,1])Z(a,Fe,l*1.54,1.2,0,.127,2.45);if(r==="nets"){for(let l=-7;l<=7;l++)for(let u of[-1,1])at(a,et,[l*.17,2.3,0],[l*.17+u*.45,.6,0],.02);at(a,ke,[-1.55,2.31,0],[1.55,2.31,0],.067);for(let l=0;l<4;l++)Jt(a,Fe,.86,.12+l*.09,.34,.4,.054,!0)}else vo(a,0,2.2,0,i);mi(a,-.82,.07,.22,ft,1)}else if(r==="mirror"||r==="chalk"){for(let l of[-1,1])Z(a,pe,l*1.1,1,0,.096,2);I(a,ke,0,1.44,0,2.51,1.38,.18),L(a,ie,0,1.44,.11,2.39,1.27,.064);for(let l=0;l<6;l++)L(a,[wt,Be,lt][l%3],l*.35-.86,1.46+tn(.19),.16,.31,.52,.031).rotation.z=tn(.19);r==="mirror"&&(Z(a,Ke,.97,1.36,0,.126,2.76),ue(a,ft,.97,2.55,0,.82,.82,.22),Jt(a,Ke,.97,2.55,.09,.41,.056))}else if(r==="garden"||r==="grow"||r==="pots"){for(let l=-2;l<=2;l++)xn(a,.58*l,c?.1:.97,0,.46+Dn()*.35,l%2?Fe:o);if(r==="grow"){for(let l of[-1,1])at(a,Fe,[l,0,0],[l,2.1,0],.072);for(let l=0;l<4;l++)L(a,pe,0,.99+l*.26,0,2.48,.12,.09);for(let l=-2;l<=2;l++)L(a,ie,l*.38,1.42,.11,.067,.94,.08),L(a,q,l*.38,1,.14,.3,.24,.07)}}else if(r==="water"){Z(a,Kt,0,.72,0,.48,1.44),Z(a,ie,0,.78,.39,.59,.35,1.4),Z(a,ft,0,.951,.39,.75,.02),at(a,q,[0,1.31,0],[0,1.31,.38],.09);for(let l of[-1,1])xn(a,l*1.33,0,0,.79)}else if(r==="chess"||r==="orange"){if(Z(a,pe,0,.35,0,.37,.72),L(a,et,0,.76,0,1.34,.09,1.12),r==="chess")for(let l=0;l<8;l++)for(let u=0;u<8;u++)(l+u)%2&&L(a,ke,l*.13-.45,.81,u*.13-.45,.13,.02,.13),(u===0||u===7)&&Z(a,u?Ke:wt,l*.13-.45,.87,u*.13-.45,.09,.12);else{mi(a,0,.83,0,Be),Z(a,pe,1.53,1.4,0,.21,2.8),ot(a,Hn,Kt,1.53,2.93,0,3.25,2.4,3.15,"canopy");for(let l=0;l<17;l++)ue(a,Be,1.53+1.44*ce(l*2.4),2.56+tn(.52),1.44*$e(l*2.4),.27)}for(let l of[-1,1])Z(a,o,l,.26,0,.64,.52)}else if(r==="grill"){for(let l of[-1,1])at(a,Ce,[l*.36,0,0],[0,.95,0],.074);ue(a,Ke,0,.97,0,1.32,.98,1.24),Z(a,Ce,0,.99,0,1.34,.085),I(a,ke,0,1.47,0,.34,.11,.12);for(let l=0;l<8;l++)ot(a,Gi,12624766,tn(1.74),.05,.62+tn(.21),.47,.23,.38);xn(a,-1.21,0,0,.67)}else if(r==="music"){I(a,pe,0,1.21,0,1.14,.46,.73);for(let l of[-1,1])Jt(a,Ce,l*.29,1.2,.37,.16,.052);mi(a,-.91,.98,0,o,1)}else if(r==="mend"){Jt(a,Ce,-.54,1.39,0,.45,.066);for(let l=0;l<10;l++)at(a,q,[-.54,1.39,0],[-.54+.44*$e(l*.65),1.39+.44*ce(l*.65),0],.017);mi(a,.65,.97,0,o,1)}else{for(let l of[-1,1])mi(a,l*.61,.98,0,l<0?Be:Ke,r!=="spice");if(r==="tea")for(let l=-1;l<=1;l++)Z(a,q,l*.31,1.49,.18,.2,.32)}}function tM(){Hi.forEach((i,e)=>eM(e));for(let[i,e,t,n,s]of[[-185,-39,-95,-40,2.7],[-181,-120,-106,-120,1.9],[97,-45,179,-40,3.1],[11,-115,72,-112,2.8],[-70,133,71,133,2.1],[97,-132,187,-128,4.7],[-14,-14,-7,-20,1.7],[-72,49,-24,49,1.35],[32,-27,70,-27,1.26],[-70,25,-38,25,1.4]]){let r=Math.ceil(gt(i-t,e-n)/2);for(let o=0;o<r;o++){let a=o/r,c=hi(i,t,a),l=hi(e,n,a)+s*ce(a*6.28),u=Xe(c,l);if(ot(u,Gi,13021849,c,.03,l,5,.065,3.36,"paving"),o%3===0){for(let h of[-1,1])if(!(o%6===0&&h<0))for(let f=0;f<6;f++)ot(u,Gi,f%2?11056471:Vt,c+tn(1.18),.16,l+h*2+tn(.48),.97,.57,.76,"canopy")}}}for(let[i,e,t]of[[-139,-21,4.42],[-163,-21,4.7],[112,-40,13],[155,-39,12]]){let n=Xe(i,e);for(let s of[-1,1])Z(n,pe,i,1.95,e+s*t/2,.094,3.9);for(let s=0;s<10;s++){let r=o=>[i,3.87-.68*ce(Oe*o/10),e+t*(o/10-.5)];if(at(n,Ce,r(s),r(s+1),.043),s%2){let[o,a,c]=r(s);ue(n,s%3?lt:Be,o,a-.23,c,.32,.49,.32)}}}for(let i=0;i<17;i++){let e=-10.39+Dn()*.51,t=8+Dn()*16;ae(t-16.7)>1.2&&xn(Xe(e,t),e,.04,t,.29+Dn()*.26,i%2?pe:ft)}for(let i of[-1,1])for(let e=0;e<5;e++){let t=-64+i*1.33,n=25+e*1.27,s=Xe(t,n);L(s,pe,t,.255,n,.128,.42,1.3,"wood"),i===1&&L(s,ke,t-1.33,.17,n,2.61,.18,1.21),Z(s,Fe,t,.94,n,.065,1.82),at(s,Kt,[t,.4,n],[t+.18*i,1.72,n+.09],.04);for(let r=0;r<6;r++){let o=r*.2;ot(s,Bi,r%2?Vt:Kt,t+tn(.16),.56+o,n,.43,.17,.42,"canopy"),ue(s,r%2?Ke:Be,t+.15,.57+o,n+.14,.162)}}for(let i=0;i<10;i++){let e=-76+i*1.52,t=64.85,n=Xe(e,t);i%2===0&&Pr(Y(n,e,.09,t,.62)),Z(n,ie,e,.64,66.29,.134,1.24),i<9&&at(n,pe,[e,1.11,66.29],[e+1.53,1.11,66.29],.13)}for(let i=0;i<28;i++)L(Xe(-8,17),Ce,-8.56,.071,7+i*.69,.26,.035,.46)}var Lm=[],nM=[],Nm=[],Dm=[];function xo(i,e,t,n){let s=Y(sn,i,Do(i,e)+.073,e);n(s),nn(s),Lm.push({x:i,z:e,test:t,o:s})}function Cr(i,e,t,n,s){let r=Y(i,e,t,n);L(r,ke,0,.072,0,.86,.14,.57,"wood");for(let o of[-1,1])for(let a of[.12,.26])L(r,Fe,0,a,.28*o,.87,.108,.038,"wood"),L(r,pe,.425*o,a,0,.053,.115,.55,"wood");for(let o=0;o<8;o++)if(s===0){let a=Y(r,(o-3.5)*.095,.32,0,.06);L(a,[ie,Ke,jt,q][o%4],0,0,0,.087,.36+.08*ce(o),.34),L(a,et,0,.085,.176,.057,.038,.01)}else ot(r,Gi,[Be,12271913,Vt][s%3],(o%4-1.5)*.195,.291,.21*(Math.floor(o/4)-.5),.233,.262,.23)}function Kp(i,e,t,n,s){let r=Y(i,e,t,n);Z(r,Ce,0,.296,0,.037,.5),Z(r,s,0,-.16,0,.412,.492,1,"felt",12);for(let o of[-1,1])Z(r,ke,0,-.16+o*.261,0,.32,.069);Vi(r,0,-.18,.116,.267),at(r,Be,[0,-.39,0],[0,-.69,0],.047)}function iM(){let i=Vs;Vs=82123;for(let[t,n]of[[-113,-127.6],[-153,-39.9],[17,105],[110,-37],[141,32],[-39,-141],[67,18],[-124,142]]){let s=Xe(t,n);ad(s,t,n),nM.push([t,n]),Gn(t,n+.93,"\u5750\u4E0B\u770B\u8857\u666F",()=>{zs={x:g.x,z:g.z,outdoor:!0},Tn=!1,di=!0,g.x=t-.29,g.z=n+.12,g.facing=0,De("E \u8D77\u8EAB \xB7 Y \u770B\u8857\u574A\u8FD1\u51B5")},1.31),L(s,q,t+.67,.604,n,.51,.027,.36).rotation.y=.16;for(let r=0;r<4;r++)L(s,Ce,t+.69,.62,n+.054*r-.096,.34,.01,.015)}xo(-111,-129.92,(t,n)=>t>=9&&t<21&&n!==1,t=>{for(let n=-1;n<=1;n++)Cr(t,n,.08,.08,0);an(t,"\u4E00\u672C\u6362\u4E00\u672C",0,.74,.06,1.44,.4,"#913d31"),at(t,pe,[0,.05,0],[0,.94,0],.07)});for(let t=0;t<4;t++)xo(113,-33.8,(n,s)=>s!==1&&n>7&&n<22&&(g.season||0)===t,n=>{let s=[ie,lt,dn,jt][t];L(n,Fe,0,.46,0,1.97,.88,.87,"wood");for(let r=-1;r<=1;r++)t===1?xn(n,r*.59,.91,0,.54):t===3?(Z(n,q,r*.54,1.03,0,.34,.27),Z(n,s,r*.54,1.17,0,.36,.06)):ot(n,Hn,t?Gm:Vt,r*.54,1.08,0,.57,.41,.54);an(n,["\u51B0\u897F\u74DC","\u6625\u82D7","\u5357\u74DC","\u70ED\u8C46\u6D46"][t],0,.59,.454,1.27,.455)});for(let[t,n]of[[123,37],[23,37]]){let s=Xe(t,n);for(let r of[-1,1])L(s,Ce,t+r*1.88,1.38,n-1.21,.112,2.8,.117,"steel");I(s,ie,t,2.86,n-.78,4.45,.23,1.56,.098),L(s,et,t,2.71,n-.08,4.43,.075,.068),L(s,jt,t,1.32,n-1.19,3.79,.11,.1),an(s,"B2   \u6CB3\u6E7E\u73AF\u884C",t,2.03,n-1.17,2.33,.55)}let e=Y(Xe(-15,-151),-15,0,-151);for(let t of[-1,1])L(e,ie,.65*t,3.5,0,.19,7,.3);I(e,q,0,6.64,0,2.12,2.52,.74,.19);for(let t=0;t<12;t++)L(e,dn,.68*ce(t*Oe/6),6.6+.68*$e(t*Oe/6),.397,.066,.137,.056).rotation.z=-t*Oe/6;at(e,Ce,[0,6.6,.42],[-.31,6.93,.42],.089),at(e,Ce,[0,6.6,.42],[.54,6.69,.42],.072),Z(e,ie,0,8.21,0,3.32,.91,.16,"steel",4).rotation.y=.786;for(let t=-1;t<2;t++)Kp(e,t*.47,5.36,.15,t?Ke:Be);for(let t=102;t<165;t+=9){let n=Xe(t,-33);for(let s=0;s<7;s++){at(n,Ce,[t+(s-3)*1.15,4.05+(s-3)**2*.058,-32.84],[t+(s-2)*1.15,4.05+(s-2)**2*.058,-32.84],.044);let r=s-3;Kp(n,t+r*1.15,3.54+r*r*.058,-32.84,[dn,Be,ie][s%3])}xo(t,-31.93,(s,r)=>s>16&&s<23.5&&r!==1,s=>{for(let r=-1;r<=1;r++)Cr(s,r,.08,0,1+(t+r)%3);for(let r of[-1,1])Z(s,Ce,r*1.28,1.25,-.27,.071,2.5),Vi(s,r*1.28,2.14,-.1,.33);No(s,0,2.61,-.42,3.06,t%2?ie:Ke)})}for(let[t,[n,s,,,r,o,a]]of Hi.entries())xo(n,s-1.14,(c,l)=>c>=o&&c<a&&l!==1,c=>{let l=Y(c,t%2?-1.28:1.28,0,0,.17);[4,1,5,14,18].includes(t)?Cr(l,0,.02,0,0):[3,10,17,20,13,21,8].includes(t)?(Z(l,pe,0,.34,0,.23,.66),Z(l,q,0,.664,0,.77,.085),Z(l,ie,0,.812,0,.216,.22,1.12,"glaze"),Jt(l,ie,.12,.81,0,.074,.021)):[12,6,16,22,15].includes(t)?Cr(l,0,0,0,t%3+1):(L(l,Pm[t],0,.26,0,.61,.49,.48),L(l,wt,0,.26,.25,.19,.48,.015))}),xo(n,s-1,(c,l)=>l===1||l===2,c=>{let l=t%2?-1.34:1.34;Z(c,ke,l,1.04,0,.048,2.08),Z(c,t%2?ie:lt,l,2.09,0,1.77,.39,.074,"felt",12)});for(let t=0;t<7;t++){let n=Y(sn),s=[4815472,15839058,9351867,9518634,q][t%5];I(n,s,0,.61,0,3.32,.88,1.62,.32),I(n,Ce,-.18,1.14,0,2.27,.88,1.52,.27,"glass"),I(n,s,-.18,1.62,0,2.27,.18,1.52,.078),t%3===0&&(I(n,q,-.65,1.46,0,2.09,1.74,1.67,.15),L(n,ie,-.62,1.25,.84,2.09,.21,.03));for(let r of[-1,1]){L(n,s,.03,1.29,.742*r,.12,.58,.096),I(n,wt,1.62,.76,.48*r,.122,.181,.32,.06),I(n,Ke,-1.62,.76,.48*r,.122,.181,.32,.06);for(let o of[-1,1]){let a=Y(n,o*1.12,.36,r*.77);a.rotation.x=1.571,Z(a,Ce,0,0,0,.668,.23),Z(a,q,0,r*.127,0,.369,.052)}}nn(n),ts(n,0,0,4.11,2.33,.052),Nm.push(n)}for(let t=0;t<13;t++){let n=Y(sn);for(let s of[-1,1])ot(n,Bi,s===1?Be:q,s*.072,0,0,.189,.084,.156).rotation.z=s*.41;Dm.push(n)}Vs=i}function sM(){let i=g.time,e=g.weather,t=Ye||g;for(let n of Lm)n.o.visible=!g.inRoom&&!g.layer&&gt(n.x-t.x,n.z-t.z)<62&&n.test(i,e);for(let[n,s]of Nm.entries()){let r=n%2?1:-1,o=(yt*(n===6?4.3:5.3)+n*56)%406-203,a=r*o,c=(n<4?-82:140)+r*2.04+dd(a,n<4?-82:140);s.visible=!g.inRoom&&!g.layer&&(n%3===0||i>6&&i<22)&&gt(a-t.x,c-t.z)<94&&gt(a-g.x,c-g.z)>2.23,s.visible&&($t(s,a,_n(a,c)+.046,c),s.rotation.y=r===1?0:Oe)}for(let[n,s]of Dm.entries()){let[r,o]=Hi[n*7%23],a=yt*1.55+n;s.visible=e!==1&&i>6&&i<18&&g.season!==3&&gt(t.x-r,t.z-o)<34,s.visible&&($t(s,r+ce(a)*2,_n(r,o)+1.18+.26*ce(a*2),o+$e(a*.73)),s.rotation.y=a,s.rotation.x=ce(a*12))}}var $a=Y(sn),Eh=Y(sn),Rh=Y(sn);function rM(){let i=Y(sn);kv(i),Gv(),Vv();for(let[e,t,n,s]of gi.roads){let r=n-e,o=t-s,a=gt(r,o),c=Y(i,e,0,-t,-fi(o,r));c.userData.street=!0,r&&(t===82||t===-140)&&(c.userData.avenue=-t);for(let[l,u,h]of[[12.8,.016,14402462],[8.7,.026,16113347],[8.2,.034,9801095]])L(c,h,a/2,u+(r?.003:0),0,a,.015,l,l===8.2?"road":"paving");for(let l=3;l<a;l+=6){let u=e+r*l/a,h=-t+o*l/a;ae(h-83)<16||ae(ae(u)-82)<6&&r||!r&&It(ae(h),ae(h+82),ae(h-42),ae(h-140))<6||(t!==0&&L(c,q,l,.048,0,2,.01,.119),c.userData.avenue&&(h+=dd(u,-t)),l%24===3&&Pv(Xe(u,h),u+(r?0:5.76),h+(r?5.82:0)))}}for(let e of[-82,82,0])for(let t of[-82,0,42,140])if(!(!e&&t>42))for(let n=-3;n<=3;n++)for(let s of[-1,1])L(i,wt,e+s*6,.055,t+n,2,.012,.49);for(let e of[-82,82])for(let t=0;t<30;t++){let n=.49*ce((t+.5)*Oe/30);L(i,10062726,e,n-.064,68.5+t,12,.237,1.01).rotation.x=-.051*$e(t*Oe/30);for(let s of[-1,1]){let r=e+s*5.9;L(i,q,r,n+.34,68.5+t,.21,.7,1.01),L(i,ie,r,n+.81,68.5+t,.32,.21,1.06)}}for(let e of[-.71,.71])L(i,Ce,0,.061,e,384,.03,.084);for(let e=-190;e<192;e+=20)Z(i,ie,e,2.81,-3.19,.142,5.6),L(i,ie,e,5.58,-1.45,.13,.16,3.8);L(i,ke,0,5.53,0,384,.033,.048),fd(i);for(let e=-186;e<190;e+=19)for(let t of[66,100])ae(ae(e)-82)>8&&ae(e)>73&&Qi(e,t,4+Dn()*3);nn(i)}function oM(){let i={1:"cargo",7:"shop",16:"lane",17:"guest",32:"north",37:"print",43:"court",50:"library",52:"commons",61:"cafe",62:"supper",70:"studio",71:"office",82:"west",88:"villa",89:"music",95:"strand",101:"east",104:"clinic"},e={0:"\u51B7\u94FE\u4ED3",2:"\u7EF4\u4FEE\u5E93",3:"\u6CB3\u8FD0\u8F6C\u4ED3",5:"\u591C\u73ED\u98DF\u5802",6:"\u4E91\u541E\u94FA",9:"\u5C0F\u96EA\u7406\u53D1",11:"\u7CD6\u6C34",13:"\u4FEE\u4F1E",14:"\u65E7\u5F71\u7247",15:"\u5357\u98CE\u5496\u5561",16:"\u67DA\u706F\u91CC 16",17:"27 \u53F7",89:"\u542C\u6F6E\u5385",19:"\u7D20\u9762",21:"\u4FEE\u8F66",22:"\u9488\u7EC7\u4F5C\u574A",23:"\u8C46\u82B1",29:"\u663C\u591C\u6D17\u8863",36:"\u8001\u7EC7\u673A",38:"\u7EC7\u7269\u5C55",39:"\u8D64\u571F\u9676\u574A",40:"\u72EC\u7ACB\u4E66\u5C4B",41:"\u952F\u6728\u95F4",42:"\u6253\u7248",44:"\u793E\u533A\u8D85\u5E02",48:"\u5317\u82D1\u6258\u80B2",49:"\u677E\u5EAD\u5C0F\u5B66",54:"\u4E91\u53F0\u53CC\u5854",55:"\u4E91\u53F0\u4E1C\u5EA7",57:"\u521B\u4E1A\u5DE5\u573A",58:"\u4E91\u4EAB\u9910\u5385",59:"Chai \u8336",60:"\u9999\u6599\u884C",63:"Roti",64:"\u5C0F\u98DF\u5802",65:"\u5357\u6D0B\u767E\u8D27",66:"Re:Use",67:"\u7C73\u7C89",68:"\u4FEE\u8868",69:"Bakery",72:"\u6F6E\u95E8\u5927\u9152\u5E97",73:"\u79D1\u6280\u9986",74:"\u6E2F\u6E7E\u5348\u9910",75:"\u8BBE\u8BA1\u4E8B\u52A1\u6240",77:"\u9020\u8239\u574A",79:"\u4FEE\u7406",81:"\u7535\u673A\u793E",83:"\u5E06\u5E03\u884C",85:"\u78E8\u574A",92:"\u6587\u5177",93:"\u65E9\u9910",94:"\u6742\u5FD7",96:"\u6258\u7BA1",97:"\u6C64\u5C4B",98:"\u836F\u5C40",99:"\u852C\u679C",100:"\u5496\u5561",105:"\u6CB3\u6E7E\u9605\u89C8\u5BA4"};gi.blocks.forEach(({id:n,k:s,x:r,y:o,w:a,d:c,n:l,a:u},h)=>{[36,39,41,42,57,77,79,83,85,97,99,28,25,33,11].includes(h)&&(u+=(h%2?-1:1)*(h>35?4.3:7.7)),h>=59&&h<66&&(o+=1.46*ce(h*1.2)),[21,24,26,30,34,13,10].includes(h)&&(o+=.98);let f=Ch.get(h)?.id||i[h],d=h>=5&&h<=12||h>=59&&h<=65||["clinic","yards","strand"].includes(n)||h===74||h===75;Cm(n,s,r,-o,a,c,s==="site"?6:l,h,Ch.get(h)?.name||e[h]||Wa.find(p=>p.id===f)?.name||"",(d?Oe:0)+u*Oe/180,f)});for(let n of Hs){if(Ch.has(n.num)||!n.title||n.key&&Wa.some(o=>o.id===n.key)||["guest","floral","music"].includes(n.key))continue;let s=/书|影片|阅览|杂志/.test(n.title)?[["\u9ED1\u80F6\u5531\u7247",24],["\u65E7\u753B\u62A5",7]]:/咖啡|Koffie|Kopi/.test(n.title)?[["\u5357\u98CE\u5496\u5561",12]]:/花舍|超市|蔬果|百货/.test(n.title)?[["\u6842\u82B1",5],["\u82B1\u79CD",2],["\u67DA\u5B50",3]]:/食|汤|茶|早餐|面|午餐|Pain|Chai|Pan|Roti|Bakery|麦穗|便当|豆花|米粉/.test(n.title)?[["\u6C64\u9762",8],["\u8C46\u4E73\u9762\u5305",5]]:null,r=gi.places.find(o=>o.id===n.id);Gn(n.dx,n.dz,n.title,()=>s?al(n.title,6,22,...s):Ot(n.title,r.use+"<p>"+y1[gi.places.indexOf(r)]+"</p>",[["\u67E5\u770B\u8857\u533A",()=>Lo(gi.places.indexOf(r))]]))}for(let n of[-62.5,-37.5,-12.5,12.5,37.5,62.5]){let s=Xe(n,108);Ni(n,107,22,10,4),I(s,q,n,.099,106,10.6,.2,5.6,.1),I(s,5618873,n,.198,106,10,.13,5,.05,"water"),Gf(s,n+7.53,107),Qi(n-8,106,5.7),Zt(n,106,10,5);for(let r of[-1,1])Zt(n+r*11,116,1.08,25.9);for(let r of[-1,1])I(s,Vt,n+r*11,.63,116,1.1,1.26,26,.36,"grass")}for(let[n,s,r,o]of[[-52,-117,35,8],[-35,-147,27,8],[24,-123,25,20],[134,-185,30,7],[135,-130,13,12],[98,-169,10,32],[111,-45,28,9],[-146,-51,9,14],[-102,37,14,6],[49,16,37,19],[51,-14,37,12],[-45,48,41,6],[111,103,30,6],[-149,103,39,6],[164,102,29,6],[109,64,29,5],[-158,-149,58,7],[17,-53,13,31]]){Ni(n,s,r,o,Math.ceil(r*o/12));for(let a=-r/2+2;a<r/2;a+=7)Qi(n+a,s+tn(o*.28),4+Dn()*3.7);ad(Xe(n,s),n,s+o*.5+.18)}for(let n of[32,43,55,69])for(let s of[-20,24])Za(Xe(n,s),n,s,4.9,1);for(let n of[98,106,114,123,131,139,148,156,164,174,182]){ja(n,-33,gn(["\u665A\u5E02 \xB7 \u67D1\u6A58","Makan","\u8336\u70B9","Mesa","\u9EBA\u5C4B"]),[["\u67DA\u5B50",3],["\u6C64\u9762",8]],gn([ie,Ke,Fe]),7,24);let s=Xe(n,-33);for(let r=-2;r<=2;r++)Vi(s,n+r*1.8,3.66+.11*r*r,-33,.42);at(s,ke,[n-4.5,4.42,-33],[n+4.5,4.42,-33],.055)}for(let n of[40,48,56,64])ja(n,-11,"\u82B1\u5E02",[["\u6842\u82B1",5],["\u82B1\u79CD",2]],Kt);for(let n of[-171,-122,-104])ld(Xe(n,33),n,33);for(let n of[-180,-168,-147,-135,-114,-101]){let s=Xe(n,45);for(let r=0;r<(n%2?2:1);r++){let o=gn([Ke,ie,Fe,jt]);I(s,o,n,1.37+r*2.63,45,8.81,2.61,3.02);for(let a=-4;a<=4;a+=.48)L(s,kt(o,.74),n+a,1.37+r*2.63,46.57,.17,2.37,.16)}Zt(n,45,8.8,3)}for(let[n,s]of[[-188,-133],[-151,-105],[-189,157],[-91,157]]){let r=Xe(n,s);Z(r,dn,n,9,s,3.53,18,.58,"brick");for(let o of[0,1,2])Z(r,q,n,17-o*1.1,s,2.38,.41)}for(let n=-187;n<-92;n+=2)L(Xe(n,-155),pe,n,.076,-155,.41,.086,3);for(let n of[-156,-154])L(Xe(-140,n),Ce,-140,.137,n,98,.14,.122);for(let n=0;n<5;n++){let s=-177+n*6,r=Xe(s,-121);Z(r,n%2?ie:dn,s,1,-121,1.3,2,.51),Jt(r,Fe,s,2.6,-121,1.24,.22)}let t=Xe(131,23);I(t,ft,131,22,21,18,3.46,5,.55,"glass");for(let n of[20.3,23.7])I(t,q,131,n,21,18,.39,5.51);for(let n of[100,130,162,180])Ni(n,36,12,3),Qi(n,36,4.1);for(let n of[13,37,66,-63,-35]){let s=n>0?-113:-111;Vf(n,s,ft)}for(let[n,s]of[[23,-125],[-55,-118],[45,15]]){let r=Xe(n,s);for(let o of[-1,1])for(let a of[-1,1])at(r,Ke,[n+o*1.8,.06,s+a],[n+o*1.8,3,s],.16);I(r,Be,n,3,s,4,.2,.2);for(let o of[-1,1]){for(let a of[-1,1])at(r,ke,[n+o+.34*a,3,s],[n+o+.34*a,.67,s],.044);I(r,ie,n+o,.65,s,.91,.12,.51)}}for(let[n,s]of[[-145,-55],[-151,-51],[-163,-22],[-126,-22],[-149,-90],[156,-40],[50,30]])Za(Xe(n,s),n,s,4.89);Ah(-141.4,-22.37),Ah(40,-29),Ah(45,146),ja(-146,37,"\u8239\u5DE5\u7076",[["\u8239\u575E\u5957\u9910",13]],Ke),I($a,pe,-139,1.5,-39,5,3,.36),an($a,"\u4F4F\u6237\u901A\u9053 \xB7 \u5F85\u8BAE",-139,2,-38.77,3,.62),I(Rh,ft,-139,3,-39,5,.23,4);for(let n of[-1,1])Z(Rh,pe,-139+n*2.32,1.52,-39,.23,3);L(Eh,pe,-10,-.08,83,4,.29,31,"wood");for(let n of[-1,1]){L(Eh,ie,-10+n*1.94,.96,83,.16,.16,30);for(let s=68;s<99;s+=2)Z(Eh,q,-10+n*1.94,.49,s,.13,.99)}for(let[n,s]of[[-55,71],[-41,72],[61,71],[151,95],[-141,94]]){let r=Xe(n,s);ue(r,Ke,n,-.16,s,4.81,1.18,1.87),ue(r,et,n,.27,s,4.08,.52,1.46),Z(r,pe,n,1.64,s,.103,3.2),I(r,wt,n+.65,2.5,s,1.25,1.13,.087)}aM(),tM(),iM(),Bv();for(let n of yo.values())fd(n.p),nn(n.p);$a.position.y=Rh.position.y=_n(-139,-39)}function aM(){for(let[i,e]of gi.places.entries())for(let[t,n,s,r]of e.box){let o=[11840660,14004117,12557184,13287059,14864038,14076336,14066042,11254962,13348746,10535805,14334615,11906201,14596496,15124122][i]||[13286044,11782009,12627872][i%3],a=Xe((t+s)/2,-(n+r)/2);L(a,o,(t+s)/2,.018,-(n+r)/2,s-t-.2,.007,r-n-.2,"paving")}for(let i of Hs){let{x:e,z:t,k:n,id:s,w:r,d:o,num:a,dx:c,dz:l,rot:u,h}=i;if(n==="site")continue;let f=Xe(e,t),d=Y(f,e,0,t,u);if(L(d,11440759,0,.024,0,r+.96,.003,o+.95,"paving"),s!=="lane"){if(s==="villa")for(let p of[-1,1]){I(d,q,p*r*.28,3.42,-o/2-.81,r*.43,.22,1.95);for(let _=0;_<=8;_++)L(d,ie,p*r*.28+r*.047*(_-4),3.96,-o/2-1.65,.07,1.08,.07);I(d,ie,p*r*.28,4.53,-o/2-1.65,r*.43,.16,.16)}if(r>13&&s!=="NL")for(let p of[-1,1]){let _=p*r*.36,m=o*.5+1.18;I(d,q,_,.29,m,r*.18,.45,1.07,.12);for(let x=-2;x<=2;x++)ot(d,Hn,x%2?Vt:Kt,_+x*r*.032,.74+tn(.11),m,r*.059,.92,.89,"canopy")}}}for(let[i,e,t]of[[-184,131,10],[91,130,10],[-73,145,15],[-182,-89,9],[94,-89,9],[94,145,10],[88,-4.9,10],[-71,-29,4],[-68,38,5],[8,4.9,6],[-68,-77,5],[98,6,7],[-185,6.1,8]])for(let n=0;n<t;n++){let s=i+9.4*n;ae(ae(s)-82)<5||ae(s)<5||(Qi(s,e,3.72+tn(1)),n%2===1&&Ni(s,e,4.35,1.67,4))}for(let[i,e]of[[-101,-119],[-39,-146],[124,-137],[100,-119],[-66,51],[176,35],[-42,102],[92,105],[57,134],[167,131],[-117,132],[60,-26]])ld(Xe(i,e),i,e);for(let i of[-65,-20,31,101,145])for(let e of[-79,137]){let t=Xe(i,e);for(let n=0;n<3;n++)L(t,q,i+5*n,.054,e,.099,.013,1.9)}for(let i of[102,128,162,-41,-114])for(let e of[-80,138]){let t=Y(Xe(i,e),i,0,e);I(t,gn([Ke,ft,qt,et]),0,.61,0,4.24,.88,1.9,.29),I(t,Ce,.18,1.17,0,2.65,.86,1.72,.33,"glass"),I(t,wt,.21,1.62,0,2.21,.14,1.67,.068);for(let n of[-1,1])for(let s of[-1,1])ue(t,Ce,1.29*n,.46,s*.89,.82,.82,.38),ue(t,et,1.29*n,.46,s*1.03,.46,.46,.09);Zt(i,e,4.23,1.87)}for(let i of[-187,-176,-159,-142,-116,-94]){let e=Xe(i,-42);for(let t of[-38,-42])L(e,q,i,.043,t,3.91,.009,.087)}for(let i of[-173,-107,-134]){let e=Xe(i,38);I(e,Be,i,.67,38,2.4,1.11,1.5,.21);for(let t of[-1,1]){for(let n of[-1,1])ue(e,Ce,i+.77*n,.4,38+t*.67,.73,.8,.39);L(e,Ce,i+1.26,1.36,38+t*.49,.12,2.66,.14),L(e,Ce,i+2,.22,38+t*.49,1.5,.11,.17)}I(e,ie,i-.3,2.54,38,2.18,.13,1.5),Zt(i,38,2.48,1.5)}for(let[i,e]of[[-31,-15],[36,15],[66,54],[165,-43],[174,102],[-161,-85],[-172,130],[-65,-113],[31,-111]]){let t=Y(Xe(i,e),i,.09,e);Pr(t);let n=Pr(t);$t(n,1,0,0)}for(let[i,e,t,n]of[[-145,-21,98,2],[-144,-42,96,3],[138,-30,96,3],[141,-37,97,3],[-42,51,60,2],[45,51,60,2],[-142,32,96,4],[51,-29,46,4],[137,130,97,3],[42,1,3,1]]){let s=Xe(i,e);L(s,15057815,i,.036,e,t,.009,n,"paving");for(let r=-t/2+2;r<t/2;r+=2)L(s,11901562,i+r,.043,e,.026,.004,n)}for(let[i,e]of[[40,38],[-45,-93],[-66,-156],[138,-114]]){let t=Xe(i,e);Z(t,q,i,.24,e,5.1,.52),Z(t,5743004,i,.52,e,4.67,.15,1,"water"),Z(t,q,i,1.21,e,.57,1.52),Z(t,et,i,1.59,e,1.41,.51,1.58),ue(t,ie,i,2.21,e,.67,.85,.67),Zt(i,e,4.11,4.11)}for(let[i,e]of[[-161,-47],[-124,-36],[-108,-59],[-173,-58],[-153,-19.95]]){let t=Xe(i,e);for(let n=0;n<3;n++)xn(t,i+n*.58,0,e,.52+n*.16)}for(let i of Hs)if(i.id==="lane"||i.id==="east"||i.id==="west"){let e=Y(Xe(i.x,i.z),i.x,0,i.z,i.rot);for(let t of[-1,1])L(e,pe,t*(i.w/2-.21),i.h/2,-i.d/2-.19,.13,i.h,.21);for(let t=1;t<i.n;t+=2){let n=(t%4-1.8)*1.4;I(e,ft,n,t*3.23+.74,-i.d*.5-.42,2.37,.27,.81,.088);for(let s=-2;s<=2;s++)ue(e,Vt,n+.42*s,t*3.23+.99,-i.d*.5-.61,.51,.37,.41)}}}function Um(i,e,t,n){let s=i===3||i===8?10073716:i===2||i===5?12031609:14203539;I(e,pe,0,-.42,0,t*2+3.25,.53,n*2+3.25,.22,"wood"),I(e,s,0,-.219,0,t*2+3.21,.21,n*2+3.21,.1,"paving");for(let r of[-1,1]){I(e,q,r*(t+.94),.13,0,.96,.42,2*n+2.22,.17);for(let o=-n;o<=n;o+=.53)ot(e,Hn,r===1?Kt:Vt,r*(t+.94),.49,o,.78,.67,.84,"canopy"),ue(e,i%2?lt:Be,r*(t+.91),.79,o,.206);xn(e,r*(t-.31),-.08,n+.81,.92)}for(let r=-1;r<=1;r++)L(e,Fe,0,-.069,n+.51+r*.3,1.94,.12,.28,"wood")}var zi=[],Uo=[];var Fm=[[-143,-20.04],[-148,5],[-7,20],[26,30],[46,66],[-54,33],[122,-29],[40,97],[-140,-86],[112,36],[-52,-5]];function gs(i,e,t,n,s,r=i,o=e){Uo.push({x:i,z:e,i:t,j:n,label:s,X:r,Z:o});let a=Y(Ao[t],i,0,e-1.06);I(a,ie,0,1.42,0,2.7,2.84,1.47,.22);for(let c of[-1,1])I(a,qt,c*.47,1.27,.76,.91,2.31,.18,.076,"glass");an(a,s,0,2.68,.89,2.89,.66),nn(a)}function lM(){gs(26.5,32,0,1,"M1  \u6F6E\u95E8  Quay",26.5,34),gs(26.5,34,1,0,"\u2191 \u516C\u56ED",26.5,32),gs(-24,32,0,1,"M1  \u897F\u53E3",-24,34),gs(-24,34,1,0,"\u2191 \u897F\u53E3",-24,32),gs(4,42,1,2,"\u2193 M1 \u7AD9\u53F0",4,42),gs(4,42,2,1,"\u2191 \u7AD9\u5385"),gs(-51,32,0,3,"B1  \u5355\u8F66\u5E93"),gs(-51,32,3,0,"\u2191 \u5171\u8015\u56ED"),gs(44,29,0,4,"\u96E8\u6C34\u89C2\u5BDF\u5ECA"),gs(44,29,4,0,"\u2191 \u516C\u56ED");for(let[e,t,n,s,r]of[[1,0,42,64,21.4],[2,0,42,64,7.82],[3,-51,26,27,19],[4,44,26,16,12]]){let o=Y(Ao[e]);I(o,14992019,t,-.23,n,s,.52,r,.09,"paving");for(let a of[-1,1])L(o,4611431,t+a*s/2,1.29,n,.25,2.56,r);L(o,7511446,t,1.57,n-r/2,s,3.12,.25);for(let a=0;a<s-1;a+=2.05)L(o,q,t-s*.5+a,.039,n,.039,.012,r);for(let a of[-1,1]){L(o,Be,t,.055,n+a*(r*.5-.57),s,.028,.26);for(let c=t-s/2+2;c<t+s/2;c+=7){if(e===2&&a>0)continue;let l=n+a*(r*.5-2);Z(o,ie,c,1.87,l,.42,3.8),Z(o,et,c,3.41,l,1.41,.35),L(o,q,c,3.68,l,6.98,.22,.68),Vi(o,c,3.15,l,.51)}}if(e===2){for(let a=-31;a<=31;a++){L(o,a%3?2778724:9750455,a,.69,38.28,.965,1.25,.09);for(let c of[-1,1])L(o,q,a+c*.24,.091,45.28,.25,.036,.107);a%4||L(o,Be,a,.113,44.99,.67,.035,.049)}for(let a of[-1,1])for(let c=1;c<5;c++){let l=Y(o,7*c*a,3.16,41.9);L(l,Ce,0,0,0,4.1,.69,.19);for(let u of[-1,1])at(l,Ce,[u*1.52,.22,0],[u*1.52,.62,-2],.061);an(l,c%2?"\u4E1C\u90CA  \u2192   \u7AD9\u53F0 2":"\u2191 \u51FA\u53E3    \u6F6E\u95E8",0,.02,.12,3.85,.51,"#183c4d")}}if(e===1||e===2){for(let a=-28;a<=28;a+=7){an(o,a%2?"\u770B\u4E00\u573A\u5C55  /  \u65E7\u7EBA\u7EC7\u573A":"\u6F6E\u95E8  QUAY    M1  \u203A",a,2.19,n-r*.5+.24,4.89,1,a%2?"#9a4430":"#236977");for(let c=0;c<3;c++)I(o,a%2?Ke:ie,a+c*.82,.53,n-1,.77,.26,.79,.099),I(o,Fe,a+c*.82,.91,n-1.36,.73,.91,.19,.089)}if(e===1){for(let a=-3;a<=3;a++)I(o,ft,a*1.32,1,38,.53,1.4,1.97,.16);for(let a of[-17,-15,15,17])I(o,Ke,a,1.08,35,1.4,2.15,.69,.17),L(o,Ce,a,1.47,35.36,.96,.56,.1),an(o,"\u7968  TICKETS",a,2.36,35.3,1.68,.48);I(o,pe,15,.63,47,7,1.23,1),No(o,15,3,46.7,7.2,Ke),an(o,"\u5730\u4E0B\u4E66\u644A",15,1.19,47.7,2.7,.65);for(let a=0;a<20;a++)I(o,gn([qt,lt,Be]),12+a*.31,1.56,47,.26,.64,.38)}}else if(e===3){for(let a=-61;a<-40;a+=3.5){L(o,q,a,.052,22,.14,.01,6);let c=Y(o,a+1.68,0,22,Oe/2);I(c,gn([jt,Be,Ke,ft]),0,.7,0,4.2,.98,1.87,.41),I(c,ft,-.23,1.29,0,2.69,1.06,1.72,.39,"glass");for(let l of[-1,1])for(let u of[-1,1])ue(c,Ce,u*1.25,.42,l*.9,.72,.79,.35)}for(let a=-60;a<-55;a++){let c=Pr(o);$t(c,a,.08,30)}an(o,"B1  /  \u81EA\u884C\u8F66  \xB7  \u5171\u4EAB\u8F66",-52,2.33,16.8,6,.73)}else{I(o,ie,44,.24,24,8.38,.52,6.16),L(o,5615281,44,.51,24,8,.1,5.8,"water");for(let a=0;a<5;a++)at(o,a%2?Ke:ie,[38+a*2,2.9,21],[38+a*2,.31,24],.37);an(o,"\u8C03\u84C4\u6C60  8 \xD7 5.8 m",44,2.34,21,5,.94)}nn(o)}let i=Y(Ao[2]);L(i,et,230,-.24,42,51,.55,7.81,"paving"),L(i,Be,230,.06,45.59,51,.035,.28),L(i,ie,230,1.6,38.42,51,3.21,.33);for(let e=208;e<=252;e+=7)an(i,"\u4E1C\u90CA  /  M1  \u2190  \u6F6E\u95E8",e,2.19,38.69,4.82,.87),I(i,Fe,e,.53,39.5,3,.56,.88),Vi(i,e,3.15,39,.46);for(let e of[36.52,47.48]){L(i,Ce,0,-1.28,e,512,.22,4);for(let t=-248;t<249;t+=1.24)L(i,ke,t,-1.07,e,.27,.21,2.58);for(let t of[-1,1])L(i,ft,0,-.94,e+t*.72,506,.18,.14);for(let t=-252;t<252;t+=4)ae(t)>32&&ae(t-230)>26&&(L(i,Ce,t,.39,e-2,4,4,.33),at(i,ft,[t,-1,e-1.75],[t,2.4,e-1.75],.29),t%12===0&&L(i,Be,t,1.6,e-1.71,2,.24,.2))}nn(i);for(let[e,t]of[jt,Ke,ie,Be].entries()){let n=[-.81,-1.68,-2.41,-3.14][e];at(Th,t,[-192,n,39+e],[192,n,39+e],.42),at(Th,t,[37+e,n,-165],[37+e,n,68],.34)}nn(Th);for(let[e,t]of Fm){let n=Y(sn,e,_n(e,t),t);for(let s=-1;s<2;s++)I(n,ie,s*.75,.38,0,.11,.78,.28);if(e!==-143){let s=Pr(n);$t(s,0,.09,0)}nn(n)}}function cM(i,e,t){let n=g.layer;return Uo.some(s=>s.i===n&&ae(i-s.x)<1.38+t&&e>s.z-1.78-t&&e<s.z-.29-t)?!1:n===1?ae(i)<31.7-t&&ae(e-42)<10.31-t&&!(ae(i)<4.3&&ae(e-38)<1.1&&ae(i%1.32)<.48)&&!(ae(i-15)<3.68&&ae(e-47)<.73):n===2?(ae(i)<31.7-t||ae(i-230)<25-t)&&ae(e-42)<3.64-t:n===3?ae(i+51)<13-t&&ae(e-26)<9-t&&e>24.6:ae(i-44)<7.51-t&&ae(e-26)<5.75-t&&!(ae(i-44)<4.4&&e<27.28)}function Mh(i,e,t,n,s,r,o){let a=Y(Ao[n]),c=i==="M1",l=i==="F1",u=c?13.4:l?6.2:9.3,h=[],f=[];for(let p of c?[-1,0,1]:[0]){let _=Y(a,p*13.7,0,0),m=Y(_);l&&(ue(m,q,0,.03,0,9,1.23,3.8),I(m,pe,0,.49,0,7.4,.32,3.1,.19)),Jv(m,u,t,l),I(m,t,0,2.96,0,u+.03,.26,2.54,.16);for(let x of[-1,1]){I(m,Ce,x*(u/2-.071),2,0,.2,1.21,2.02,.096,"glass");for(let S of[-1,1])ue(m,Be,x*u/2,1,S*.82,.19,.28,.28);let y=Y(m,0,0,0,x<0?Oe:0);an(y,i+"  "+e,0,2.92,1.28,3,.51);for(let S of[-1,1]){let M=Y(_,S*.43,0,1.26*x);if(I(M,ft,0,1.56,0,.85,2.21,.14),L(M,Ce,0,1.93,x*.081,.73,1.14,.066,"glass"),h.push([M,S]),!l){let A=Y(_,S*u*.31,.47,x*1.14);Z(A,Ce,0,0,0,.94,.29).rotation.x=Oe/2,I(A,et,0,0,.16*x,.51,.14,.09),f.push(A)}}}nn(m)}let d={root:a,code:i,name:e,layer:n,hours:s,v:r,stops:o,doors:h,wheels:f,index:0,wait:7,x:o[0][0],z:o[0][1],open:!0};zi.push(d);for(let[p,_,m,x]of o){if(!m||c)continue;let y=Y(Ao[n],p,0,x);l&&L(y,Fe,0,-.09,0,6,.31,3.1,"wood");for(let S of[-1,1])Z(y,ie,S*2.1,1.54,0,.17,3.1);I(y,t,0,3.18,0,5.2,.29,2.19,.14);for(let S of[0,Oe])an(Y(y,0,0,0,S),i+"  "+m,0,2.76,.19,3.88,.66);nn(y)}return d}function hM(){md=Mh("T1","\u67DA\u706F\u7EBF",ie,0,[5,24],10,[[-148,0,"\u4E95\u5DF7",3.4],[-52,0,"\u8054\u6392",3.4],[19,0,"\u82B1\u5E02",3.4],[123,0,"\u6F6E\u95E8",3.4],[170,0,"\u4E07\u8BED",3.4],[123,0],[19,0],[-52,0]]).root,Mh("B2","\u6E2F\u6E7E",Ke,0,[5,23],8,[[123,40,"\u6F6E\u95E8",37.5],[23,40,"\u516C\u56ED",37.5],[11,42],[23,44,"\u897F\u7801\u5934",46.7],[123,44,"\u5348\u5E02",46.7],[174,44,"\u4E1C\u57E0",46.7],[184,42],[174,40,"\u4E1C\u57E0",37.5]]),Mh("F1","\u767D\u6C99\u6E21",jt,0,[6,22],4,[[19,70.1,"\u5317\u7801\u5934",67.4],[42,95.9,"\u5357\u5824",98.5]]),Mh("M1","Quay",13998143,2,[5,24],16,[[0,47.48,"\u6F6E\u95E8",45],[230,47.48,"\u4E1C\u90CA\u6298\u8FD4\u7AD9",45]])}function uM(i){for(let e of zi){let{root:t,stops:n,index:s}=e,r=n[s],o=n[(s+1)%n.length];if(e.code==="T1"&&s>=5&&(r=n[8-s]),e.open=Ye===e||g.time>=e.hours[0]&&g.time<e.hours[1],t.visible=e.open,!!e.open){if(e.wait=Ft(0,e.wait-i),!e.wait){let a=gt(o[0]-e.x,o[1]-e.z),c=It(1,e.v*i/Ft(a,.001));e.x=hi(e.x,o[0],c),e.z=hi(e.z,o[1],c),c===1&&(e.index=(s+1)%n.length,Ye===e&&Bh(e,e.index)[2]&&(De(e.code+" \xB7 "+Bh(e,e.index)[2]+" \u5230\u7AD9",4),Mn(660,.22,.071),Mn(495,.35,.063,2,"sine",.23)),e.wait=o[2]||e.code==="T1"?6:0);for(let l of e.wheels)l.rotation.z-=i*e.v*2}$t(t,e.x,e.code==="M1"?-1.21:e.code==="F1"?.05*ce(yt*2):.045+_n(e.x,e.z),e.z),e.code==="F1"&&(t.rotation.y=-.839),e.code==="B2"&&!e.wait&&(t.rotation.y=-fi(o[1]-r[1],o[0]-r[0]));for(let[a,c]of e.doors)a.position.x=hi(a.position.x,c*(e.wait>.48?1.16:.43),It(1,i*7))}}Ka=zi[0].wait?zi[0].index:-1}function Bh(i,e){return i.code==="T1"&&e>=5?i.stops[8-e]:i.stops[e]}function fM(){if(!(g.inRoom||Ct)){for(let i of zi)if(i.layer===g.layer){let e=Bh(i,i.index),t=i.wait>.42&&e[2];if(Ye===i)return{kind:"vehicle",name:t?"\u5728 "+e[2]+" \u4E0B\u8F66":i.code==="M1"&&ae(i.x)>190?"\u5E02\u754C\u5916 \xB7 \u4E1C\u90CA\u6298\u8FD4\u6BB5":i.code+" "+i.name+" \xB7 \u884C\u9A76\u4E2D",fn:()=>{if(!t)return De("\u8BF7\u7B49\u8F66\u8F86\u505C\u7A33");i1(),es(e[0],e[3]),bn(),ki("bell")}};if(Ye)continue;for(let n of i.stops)if(n[2]&&gt(g.x-n[0],g.z-n[3])<3){let s=i.open&&t&&e===n;return{kind:"station",name:i.code+" "+n[2]+(s?" \xB7 \u4E0A\u8F66":i.open?" \xB7 \u5019\u8F66":" \xB7 \u505C\u8FD0"),fn:()=>{if(!s)return De(i.name+" \xB7 "+i.hours.join("\u2014")+" \u65F6  /  "+i.stops.filter(r=>r[2]).map(r=>r[2]).join(" \u2192 "));Tn=!1,Ye=i,ks=!1,De("\u6309 V \u770B\u8F66\u53A2 \xB7 \u62D6\u52A8\u65CB\u8F6C\u89C6\u7EBF"),ki("bell"),Sn(i.code),Co={mode:0,yaw:g.yaw,tilt:.51,zoom:10},wi()}}}}for(let i of Uo)if(i.i===g.layer&&gt(i.x-g.x,i.z-g.z)<1.95)return{kind:"lift",name:i.label,fn:()=>{Tn=!1,wi(),g.layer=i.j,es(i.X,i.Z+.69),hr(),ki("door"),bn(),De(Am[i.j])}};return g.layer===1&&Nn({x:15,z:48})<3?{kind:"facility",name:"\u5730\u4E0B\u4E66\u644A",fn:()=>al("\u5730\u4E0B\u4E66\u644A",6,22,["\u65E7\u753B\u62A5",7])}:null}}var Om=[];function dM(){for(let i=0;i<7;i++){let e=Y(sn),t=[];ot(e,Gi,wt,0,0,0,.25,.21,.61);for(let n of[-1,1]){let s=Y(e);t.push(s),ot(s,Bi,q,n*.31,0,0,.79,.09,.33),ot(s,Bi,Ce,n*.67,0,.04,.32,.068,.26)}Om.push({p:e,w:t})}for(let i of[-1,1])for(let e=0;e<9;e++){let t=-176+43*e+8*i;if(ae(t-19)<10||ae(t-42)<10||ae(ae(t)-82)<8||ae(t+10)<6)continue;let n=Y(sn,t,.03,83+i*12.8);for(let s of[-1,1])Z(n,ke,s*1.84,-.75,0,.26,2.06);for(let s=0;s<13;s++)L(n,pe,(s-6)*.326,0,0,.305,.13,1.63,"wood");for(let s=0;s<7;s++)Jt(n,Fe,1.14,.11+s*.049,0,.39,.036,!0);Jt(n,Ke,-1,.49,0,.44,.085),at(n,et,[-1.84,.28,0],[1.84,.28,0],.047),nn(n)}}function pM(){for(let[i,{p:e,w:t}]of Om.entries()){let n=yt*.18+i*3.15;e.position.set(119*ce(n*.32)+i,6+ce(n)+i*.47,82+7*$e(n*.64)+i*.72),e.rotation.y=1.57+2.93*Di(-$e(n*.32),-.1,.1),t[0].rotation.z=.36*ce(n*21),t[1].rotation.z=-t[0].rotation.z}}function xd(i){return'<svg viewBox="0 0 120 76" aria-hidden="true" class="ink">'+['<path d="M9 69Q66 16 113 18" stroke="#764b37" fill="none" stroke-width="4"/><g fill="#347965"><ellipse cx="76" cy="22" rx="22" ry="8" transform="rotate(17 76 22)"/><ellipse cx="30" cy="34" rx="8" ry="20" transform="rotate(-25 30 34)"/></g><g fill="#ffa823"><circle cx="56" cy="49" r="16"/><circle cx="91" cy="41" r="13"/></g><path d="M47 47l4 -6M83 41l3 -5" stroke="#fff7d2" stroke-width="4"/>','<path d="M10 68h100M69 13L56 6 45 13" fill="none" stroke="#37556b" stroke-width="3"/><rect x="14" y="14" width="92" height="48" rx="12" fill="#277a91"/><path d="M18 37h84" stroke="#f6a12a" stroke-width="5"/><path d="M23 27h76" stroke="#ffecce" stroke-dasharray="11 5" stroke-width="11"/><g fill="#364057"><circle cx="33" cy="62" r="6"/><circle cx="87" cy="62" r="6"/></g><circle cx="65" cy="49" r="6" fill="#f6c143"/>','<circle cx="79" cy="29" r="18" fill="#ef794f"/><path d="M0 54Q53 25 120 53V77H0" fill="#68a6a1"/><path d="M0 58Q60 3 120 56" fill="none" stroke="#8b513d" stroke-width="7"/><path d="M16 64h25M54 55h38M62 68h18" stroke="#ffdda6" stroke-width="3"/>'][i]+"</svg>"}var mM=["\u591C\u73ED\u603B\u6709\u4EBA\u56F0\u5F97\u76F4\u70B9\u5934\uFF0C\u5265\u5F00\u679C\u76AE\u7684\u9999\u5473\u80FD\u8BA9\u5168\u8F66\u4EBA\u9192\u8FC7\u6765\u3002","\u60F3\u627E\u5F20\u65E7\u5E7F\u544A\u8BD5\u7740\u91CD\u5957\u4E00\u5C42\u84DD\u3002","\u5C0F\u670B\u53CB\u8BF4\u6211\u71AC\u7684\u9171\u4E0D\u5982\u5916\u5A46\u9178\u3002\u4ECA\u5929\u518D\u8BD5\u4E00\u6B21\u3002","\u5531\u5934\u4FEE\u597D\u4E86\uFF0C\u60F3\u627E\u70B9\u8001\u58F0\u97F3\u8BD5\u8BD5\u3002","\u660E\u5929\u7ED9\u7B2C\u4E00\u676F\u62FF\u94C1\u6492\u4E00\u70B9\u82B1\u9999\u3002","\u7F8E\u672F\u8BFE\u8981\u62FC\u8D34\u4E00\u6761\u5927\u5BB6\u653E\u5B66\u56DE\u5BB6\u7684\u8DEF\u3002","\u6211\u5728\u627E\u5DE5\u5382\u6539\u9020\u4E4B\u524D\u7684\u8857\u666F\u3002","\u4EA4\u73ED\u7684\u65F6\u5019\u8FD8\u6CA1\u6709\u94FA\u5B50\u5F00\u95E8\u3002","\u63A5\u5355\u592A\u65E9\uFF0C\u9519\u8FC7\u4E86\u65E9\u9910\u3002","\u7ED9\u8001\u4F34\u7559\u4E00\u7F50\u79CB\u5929\u7684\u5473\u9053\u3002"];function gM(){let i=(g.day+1)%3,e=il[i]+"\u660E\u4FE1\u7247";if(g.time<8||g.time>=20)return De("\u5C55\u5BA4 8 \u81F3 20 \u70B9\u5F00\u95E8");Ot("\u65E7\u5382\u5C55\u5BA4 \xB7 \u4ECA\u65E5\u5F81\u5370",xd(i)+"<b>"+e+"\u3000\xB7\u3000\u7A3F\u916C 16 C</b><p>\u4ECE 16 \u53F7\u5370\u4E00\u5F20\u5E26\u6765\u3002\u6BCF\u5929\u6536\u4E00\u5F20\uFF0C\u7559\u7ED9\u660E\u5929\u901B\u5C55\u7684\u8857\u574A\u3002</p>",[[g.contributed===g.day?"\u4ECA\u65E5\u5DF2\u6536\u5F55":"\u7559\u4E0B\u6211\u7684\u7248\u753B",()=>{if(g.contributed===g.day)return De("\u660E\u5929\u518D\u6765\u770B\u770B");if(!g.item[e])return De("\u9700\u8981\u4E00\u5F20"+e);Sn(e,-1),g.contributed=g.day,g.wallet[g.id]+=16,Sn("\u5C55\u5BA4\u6536\u5F55"),ki("card"),De("\u5DF2\u6536\u5165\u8857\u574A\u5C0F\u5C55 \xB7 +16 C")}]])}var Ws=[["\u9752\u5E74 \xB7 \u6162\u70ED","\u5317\u7AD9\u5408\u79DF\u5C4B","\u591C\u666F\u6444\u5F71","\u67DA\u5B50","\u5F3A\u5149","\u5C0F\u6797\u66FF\u6211\u7559\u8FC7\u6700\u65E9\u4E00\u73ED\u8F66\u3002","\u6211\u628A\u5206\u62E3\u6761\u7801\u8D34\u5728\u76F8\u518C\u80CC\u9762\u3002","\u7B2C\u4E00\u5F20\u591C\u666F\u662F\u706F\u6CE1\u574F\u4E86\u90A3\u5929\uFF0C\u6708\u5149\u628A\u5DF7\u5B50\u7167\u5F97\u50CF\u767D\u5929\u3002"],["\u9752\u5E74 \xB7 \u7231\u52A8\u624B","\u67DA\u706F\u91CC 16 \u53F7","\u5957\u8272\u5370\u5237","\u65E7\u753B\u62A5","\u6D6A\u8D39\u7EB8\u5F20","\u548C\u9648\u8DEF\u4EA4\u6362\u65E7\u4E66\u3002","\u7EB8\u8FB9\u4E5F\u591F\u5370\u4E00\u5C0F\u679A\u6708\u4EAE\u3002","\u6211\u7238\u7684\u65E7\u5B57\u6A21\uFF0C\u8FD8\u7559\u5728\u5382\u91CC\u7B2C\u4E8C\u4E2A\u62BD\u5C49\u3002"],["\u58EE\u5E74 \xB7 \u723D\u5FEB","\u5E02\u96C6\u4E1C\u697C","\u505A\u679C\u9171","\u67DA\u5B50","\u98DF\u7269\u6D6A\u8D39","\u5B89\u5B81\u6559\u6211\u5BB6\u5B69\u5B50\u753B\u753B\u3002","\u4F60\u6311\u5927\u7684\uFF0C\u78D5\u4F24\u7684\u5C0F\u679C\u6211\u7559\u7740\u71AC\u9171\u3002","\u644A\u79DF\u6DA8\u4E86\uFF0C\u9694\u58C1\u628A\u534A\u5F20\u684C\u5B50\u501F\u7ED9\u6211\u653E\u9505\u3002"],["\u58EE\u5E74 \xB7 \u514B\u5236","\u767D\u6C99\u5CB8 8 \u53F7","\u542C\u5531\u7247","\u9ED1\u80F6\u5531\u7247","\u55A7\u54D7","\u966A\u97E9\u6885\u5750\u8F66\u53BB\u8FC7\u95E8\u8BCA\u3002","\u8FD9\u91CC\u542C\u5F97\u89C1\u7535\u8F66\u7684\u7B2C\u4E8C\u58F0\u94C3\u3002","\u6709\u4E86\u4E34\u6C34\u7684\u5BA2\u5385\uFF0C\u624D\u53D1\u73B0\u6700\u60F3\u5FF5\u7684\u662F\u5408\u79DF\u65F6\u5927\u5BB6\u6324\u5728\u6C99\u53D1\u4E0A\u542C\u6B4C\u3002"],["\u9752\u5E74 \xB7 \u7EC6\u5FC3","\u5357\u8857\u516C\u5BD3","\u70D8\u7119","\u6842\u82B1","\u7126\u5473","\u8DDF\u9646\u5C9A\u4E00\u8D77\u8BD5\u8FC7\u67DA\u76AE\u7CD6\u3002","\u4ECA\u5929\u7684\u8C46\u5B50\u5E26\u70B9\u674F\u5E72\u5473\u3002","\u7B2C\u4E00\u95F4\u5C0F\u5E97\u53EA\u6709\u4E00\u53F0\u624B\u78E8\u673A\uFF0C\u4F34\u4FA3\u8E29\u7740\u5355\u8F66\u66FF\u6211\u9001\u4E86\u6574\u4E2A\u51AC\u5929\u3002"],["\u58EE\u5E74 \xB7 \u597D\u5947","\u5B66\u6821\u9662\u843D","\u6C34\u5F69","\u65E7\u753B\u62A5","\u50AC\u4FC3","\u9648\u8DEF\u4E3A\u73ED\u91CC\u7559\u7740\u9760\u7A97\u7684\u684C\u5B50\u3002","\u770B\u89C1\u6CA1\uFF1F\u8DEF\u706F\u6295\u4E0B\u7684\u5F71\u5B50\u662F\u7D2B\u7684\u3002","\u642C\u5BB6\u90A3\u5929\uFF0C\u5B69\u5B50\u4EEC\u9001\u4E86\u6211\u4E00\u5F20\u753B\u6EE1\u8FD1\u8DEF\u7684\u5730\u56FE\u3002"],["\u58EE\u5E74 \xB7 \u5BE1\u8A00","\u5171\u5C45\u9662","\u5730\u56FE","\u65E7\u753B\u62A5","\u6298\u4E66\u89D2","\u540C\u97E9\u6885\u4E00\u8D77\u6536\u96C6\u8001\u5730\u540D\u3002","\u8FD9\u9875\u7528\u4E00\u7247\u53F6\u5B50\u5939\u7740\u5C31\u597D\u3002","\u8001\u5382\u7684\u5730\u540D\u5DEE\u70B9\u6D88\u5931\u3002\u6211\u628A\u5B83\u5199\u8FDB\u6BCF\u4E00\u672C\u501F\u9605\u5361\u3002"],["\u4E2D\u5E74 \xB7 \u5229\u843D","\u897F\u5DF7\u5355\u8EAB\u697C","\u7EC7\u8865","\u8C46\u4E73\u9762\u5305","\u79EF\u6C34","\u95FB\u9752\u603B\u5728\u6211\u4EA4\u73ED\u524D\u56DE\u6765\u3002","\u65E9\u73ED\u7684\u4EBA\u90FD\u8BA4\u5F97\u8FD9\u6761\u8DEF\u3002","\u6700\u521D\u63A5\u73ED\u65F6\u6211\u7ED9\u6BCF\u4E00\u628A\u626B\u5E1A\u7CFB\u4E86\u4E0D\u540C\u989C\u8272\u7684\u7EBF\u3002"],["\u9752\u5E74 \xB7 \u70ED\u5FC3","\u4E95\u5DF7 27 \u53F7","\u4FEE\u8F66","\u8C46\u4E73\u9762\u5305","\u7206\u80CE","\u8DDF\u95FB\u9752\u4EA4\u6362\u591C\u5BB5\u3002","\u8F66\u94C3\u54CD\u4E00\u4E0B\u662F\u501F\u8FC7\uFF0C\u4E24\u4E0B\u662F\u65E9\u5B89\u3002","\u623F\u4E1C\u4E0D\u8BA9\u628A\u8F66\u63A8\u4E0A\u697C\uFF0C\u697C\u4E0B\u4FEE\u8F66\u5E08\u5085\u817E\u4E86\u4E2A\u89D2\u843D\u7ED9\u6211\u3002"],["\u9000\u4F11 \xB7 \u5065\u8C08","\u67DA\u706F\u91CC 12 \u53F7","\u517B\u82B1","\u6842\u82B1","\u95F7\u70ED","\u5E38\u548C\u6C99\u66FC\u4EA4\u6362\u8584\u8377\u679D\u3002","\u5148\u5728\u9634\u51C9\u5904\u517B\u4E0A\u4E24\u5929\uFF0C\u518D\u6652\u592A\u9633\u3002","\u90A3\u682A\u8584\u8377\u4ECE\u8001\u5BB6\u4E00\u8DEF\u642D\u706B\u8F66\u8FC7\u6765\uFF0C\u6BD4\u5B59\u5B50\u8FD8\u5927\u4E24\u5C81\u3002"]],il=["\u67DA\u679D","\u84DD\u7535\u8F66","\u66AE\u8272\u6865"],ol=gi.places.map(i=>i.name);function Ei(i=g.x,e=g.z){let t=1/0,n=0;return gi.places.forEach((s,r)=>{for(let[o,a,c,l]of s.box){let u=Ft(o-i,i-c,0)**2+Ft(a+e,-e-l,0)**2;u<t&&(t=u,n=r)}}),n}function xM(){return{day:1,visitedStalls:{},plots4:{},roomId:0,weather:0,mail:[],plots:[0,0,0],watered:0,harvest:0,visits:[],decor:0,curtain:!1,light:!0,volume:[45,18,55],mute:!1,memories:kn.map(()=>({days:[],sent:[],gifts:[],done:!1,asked:!1,last:"",visits:0})),photos:[]}}var An=i=>kn[i].name;function Ot(i,e,t=[]){Bo(i,'<div class="prose">'+e+'</div><div class="tiles">'+t.map(([n],s)=>'<button data-option="'+s+'">'+n+"</button>").join("")+"</div>"),Vn.querySelectorAll("[data-option]").forEach((n,s)=>n.onclick=()=>{Oi(),t[s][1](),bn()}),Vn.scrollTop=0}function _M(){g.day++,g.holdSeason||(g.season=[0,2,3,1][Math.floor((g.day-1)/7)%4]),zM(),qM(),g.mail.forEach(i=>{!i.reply&&i.due<=g.day&&(i.reply=!0,g.memories[i.i].sent.push(i.card),De(An(i.i)+" \u56DE\u4FE1\u4E86 \xB7 B \u67E5\u770B",6))}),g.plots=g.plots.map(i=>i>0&&(g.watered||g.weather===1)?It(3,i+1):i),g.watered=0,bn()}function Ms(i){for(g.time+=i;g.time>=24;)g.time-=24,_M()}var Er=["\u67DA\u5B50","\u65E7\u753B\u62A5","\u67DA\u5B50","\u9ED1\u80F6\u5531\u7247","\u6842\u82B1","\u65E7\u753B\u62A5","\u65E7\u753B\u62A5","\u8C46\u4E73\u9762\u5305","\u8C46\u4E73\u9762\u5305","\u6842\u82B1"];function yM(i){ki("chat");let e=i.id,t=Ws[e],n=g.memories[e],s=n.days.includes(g.day);i.until=yt+6,s||n.days.push(g.day);let r=n.days.length===1&&!n.last?ym[e][5]:n.done?"\u4E0A\u56DE\u4F60\u634E\u6765\u7684"+Er[e]+"\uFF0C\u5E2E\u4E86\u6211\u5927\u5FD9\u3002"+t[6]:n.sent.length?"\u4F60\u5BC4\u7684\u300C"+n.sent.at(-1)+"\u300D\u8FD8\u5728\u684C\u4E0A\u3002"+t[7]:n.gifts.length?"\u8FD8\u8BB0\u5F97\u4F60\u9001\u7684"+n.gifts.at(-1)+"\u3002"+t[6]:n.days.length>1?t[7]:g.weather===1?"\u5C4B\u6A90\u4E0B\u8FD8\u6709\u4F4D\u7F6E\u3002"+t[6]:g.time>18?"\u8FD9\u4E48\u665A\u4E86\uFF0C\u6162\u6162\u8D70\u554A\u3002"+t[6]:t[6];n.last&&n.days.length===1&&!n.done&&!n.gifts.length&&s&&n.ties&&(r=t[5]),e===4&&n.visits>=2&&(r="\u8FD8\u662F\u5357\u98CE\u5496\u5561\uFF1F\u6211\u8BB0\u5F97\u4F60\u7684\u676F\u5B50\u3002"+r),n.news&&(r=n.news+"\u3000"+r),n.proposal&&(r=n.proposal+"\u3000"+r),n.last=Cd();let o=[["\u804A\u804A\u8FD1\u51B5",()=>{n.ties=!0,Ot(An(e),"\u300C"+t[5]+"\u300D<br>"+["\u5DF7\u5C3E\u7684\u5899\u62C6\u4E86\uFF0C\u56DE\u5BB6\u8FD1\u4E86\u4E9B\u3002\u53EF\u6E05\u65E9\u7684\u624B\u63A8\u8F66\u58F0\u4E5F\u8FD1\u4E86\u3002","\u5370\u5237\u95F4\u79DF\u7EA6\u8981\u5230\u671F\u4E86\u3002\u6211\u4EEC\u5728\u5546\u91CF\u80FD\u4E0D\u80FD\u51E0\u5BB6\u4E00\u8D77\u7EED\u3002","\u5B69\u5B50\u653E\u5B66\u7684\u65F6\u5019\uFF0C\u6B63\u662F\u644A\u5B50\u4E0A\u6700\u5FD9\u7684\u65F6\u5019\u3002","\u642C\u8FDB\u6CB3\u8FB9\u4EE5\u540E\uFF0C\u8FD8\u662F\u8981\u8D70\u5230\u6865\u5934\u53BB\u5750\u8F66\u3002","\u770B\u89C1\u6CB3\u90A3\u8FB9\u7684\u5C0F\u5C4B\u4E86\u5417\uFF1F\u4ECE\u5BB6\u91CC\u7ED5\u8FC7\u6765\u5F97\u8FC7\u4E24\u6761\u8857\u3002","\u5B66\u6821\u79BB\u5F97\u8FD1\uFF0C\u53BB\u770B\u533B\u751F\u5C31\u8981\u8FC7\u6865\u4E86\u3002","\u9605\u8BFB\u4F1A\u6700\u8FD1\u6539\u5728\u5348\u540E\uFF0C\u9519\u5F00\u4E86\u9662\u91CC\u7EC3\u7434\u7684\u65F6\u95F4\u3002","\u540C\u4E00\u4E2A\u7AD9\u53F0\uFF0C\u6709\u4EBA\u7B49\u8F66\u4E0A\u73ED\uFF0C\u6709\u4EBA\u6536\u5DE5\u56DE\u5BB6\u3002","\u53D6\u5B8C\u8D27\u8FD8\u8981\u9001\u3002\u6700\u6015\u9047\u4E0A\u6CA1\u5199\u95E8\u724C\u7684\u5C0F\u8DEF\u3002","\u8D70\u5230\u95E8\u8BCA\u65F6\u6211\u603B\u6B47\u4E24\u6B21\uFF0C\u5E78\u597D\u6CBF\u6CB3\u7684\u51F3\u5B50\u591A\u3002"][e])}],["\u9001\u4E2A\u5C0F\u793C\u7269",()=>Ro(e)]];n.done||(n.asked?g.item[Er[e]]?o.push(["\u634E\u6765"+Er[e],()=>{Sn(Er[e],-1),n.done=!0,g.wallet[g.id]+=18,Sn("\u8857\u574A\u5370\u8BB0"),Un("wave"),Ot("\u4E00\u679A\u624B\u523B\u5370\u8BB0","\u300C\u8C22\u8C22\uFF0C\u8DD1\u817F\u7684 18 C \u6536\u597D\u3002"+t[7]+"\u300D")}]):r+=" \u8FD8\u60F3\u6258\u4F60\u5E26\u4E00\u4EFD"+Er[e]+"\u3002":o.push(["\u542C\u542C\u6709\u4EC0\u4E48\u80FD\u5E2E\u5FD9\u7684",()=>{n.asked=!0,Ot(An(e),"\u300C"+mM[e]+"\u8DEF\u4E0A\u8981\u662F\u89C1\u5230"+Er[e]+"\uFF0C\u80FD\u5E2E\u6211\u5E26\u4E00\u4EFD\u5417\uFF1F\u4E0D\u6025\u3002\u300D<br>\u5DF2\u8BB0\u5728 J \u624B\u8D26\u91CC\u3002")}])),Ot(An(e)+" \xB7 "+kn[e].job,"\u300C"+r+"\u300D",o)}function Bm(i=g.id){let e=kn[i],t=e.versions[g.mask],n=Ws[i],s=g.memories[i],r=ns.find(o=>o.id===i).o.position;Ot("\u8857\u574A\u624B\u8D26 \xB7 "+e.name,"<b>"+e.job+"\u3000"+n[0]+"</b><br>"+(Wa.find(o=>o.id===t.home)?.name||n[1])+" \xB7 "+e.family+" \xB7 "+t.area+" \u33A1 \xB7 \u6708\u79DF "+t.rent+" C<br>\u6B64\u523B \xB7 "+window.journey(i,g.mask,g.time*60).label+" \xB7 "+e.routine+"<br>\u7231\u597D"+n[2]+"\uFF0C\u559C\u6B22"+n[3]+"\uFF0C\u4E0D\u559C\u6B22"+n[4]+"\u3002<br>"+(s.ties?n[5]:"\u804A\u804A\u8FD1\u51B5\uFF0C\u542C\u542C\u8857\u574A\u7684\u6545\u4E8B\u3002")+"<br>"+(i===g.id?"\u4F60\u5728\u8FD9\u91CC":ol[Ei(r.x,r.z)]+" \xB7 "+(s.last?"\u4E0A\u6B21\u76F8\u89C1 "+s.last:"\u8FD8\u6CA1\u6253\u8FC7\u62DB\u547C"))+(s.asked?"<br>"+(s.done?"\u5DF2\u5E2E\u5FD9\u634E\u6765":"\u60F3\u8BF7\u4F60\u5E26\u6765")+" \xB7 "+Er[i]:"")+(s.gifts.length?"<br>\u6536\u8FC7 "+s.gifts.join("\u3001"):"")+(s.sent.length?"<br>\u5DF2\u56DE\u4FE1 "+s.sent.length+" \u6B21":"")+(s.done||s.sent.length||s.days.length>1?"<p>"+n[7]+"</p>":""),[...kn.map((o,a)=>[o.name+" \xB7 "+o.job,()=>Bm(a)]),["\u968F\u8EAB\u888B\u4E0E\u56DE\u4FE1",()=>Ro()],["\u6807\u8BB0\u5F53\u524D\u4F4D\u7F6E \xB7 "+window.journey(i,g.mask,g.time*60).label,()=>bo(e.name,r.x,r.z)],...i===g.id?[]:[["\u6362\u6210"+e.name+"\u6F2B\u6E38",()=>Sd(i)]]])}function vM(){let i=il.filter(e=>g.item[e+"\u660E\u4FE1\u7247"]);Ot("\u5DF7\u53E3\u90AE\u7B52",i.length?"\u6311\u4E00\u5F20\u5361\u7247\uFF0C\u518D\u9009\u6536\u4EF6\u4EBA\u3002":"\u53BB 16 \u53F7\u5DE6\u8FB9\u7684\u5370\u5237\u684C\u505A\u4E00\u5F20\u5361\u7247\u3002",i.map(e=>[e,()=>Ot("\u5BC4\u51FA\u300C"+e+"\u300D","\u660E\u5929\u65E9\u6668\u6253\u5F00\u968F\u8EAB\u888B\u770B\u56DE\u4FE1\u3002",kn.flatMap((t,n)=>n===g.id?[]:[[t.name,()=>{Sn(e+"\u660E\u4FE1\u7247",-1),g.mail.push({i:n,card:e,due:g.day+1}),Un("wave"),De("\u5BC4\u7ED9\u4E86"+t.name+" \xB7 \u660E\u5929\u89C1")}]]))]))}function zm(){Ot("\u7A97\u8FB9\u5C0F\u5370\u574A","\u628A\u4ECA\u5929\u5370\u5728\u7EB8\u4E0A\u3002",il.map((i,e)=>[xd(e)+i,()=>{ki("card"),Sn(i+"\u660E\u4FE1\u7247"),Un("work"),De("\u5370\u597D\u4E86 \xB7 \u5E26\u53BB\u95E8\u4E1C\u8FB9\u7684\u7EA2\u90AE\u7B52")}]))}var Sh=["\u8C46\u4E73\u9762\u5305","\u5357\u98CE\u5496\u5561","\u6842\u82B1","\u67DA\u5B50","\u65E7\u753B\u62A5","\u9ED1\u80F6\u5531\u7247","\u6C64\u9762","\u82B1\u79CD","\u8239\u575E\u5957\u9910","\u8471\u6CB9\u997C","\u624B\u51B2\u5496\u5561","\u9999\u6A59\u996D\u76D2","\u67DA\u5B50\u8336","\u9999\u7682\u888B","\u6728\u68B3","\u7682\u7247","\u4E24\u5CB8\u4E4B\u95F4"];function Ro(i=-1){let e=Sh.filter(t=>g.item[t]).map(t=>[t+" \xD7 "+g.item[t],()=>{i>=0?(Sn(t,-1),g.memories[i].gifts.push(t),Un("wave"),De(An(i)+(Ws[i][3]===t?" \u7B11\u4E86\u8D77\u6765\uFF0C\u6B63\u662F\u6700\u559C\u6B22\u7684"+t:" \u6536\u4E0B\u4E86"+t))):[0,1,3,6,8,9,10,11,12].includes(Sh.indexOf(t))?(Sn(t,-1),Sn("\u597D\u5473\u9053"),g.hearts[g.id].food=0,Un("sip",3),De("\u6162\u6162\u4EAB\u7528\u4E86\u4E00\u4EFD"+t)):t==="\u82B1\u79CD"?De("\u5230\u679C\u56ED\u82B1\u5E8A\u64AD\u79CD"):Sh.indexOf(t)>12?De(t==="\u4E24\u5CB8\u4E4B\u95F4"?"\u56DE\u5BB6\u6309 I \u9605\u8BFB\u3002":"\u53EF\u4EE5\u628A\u5B83\u4F5C\u4E3A\u4E00\u4EF6\u5C0F\u793C\u7269\u3002"):!g.inRoom||g.roomId?De("\u56DE 16 \u53F7\u53EF\u4EE5\u9648\u5217\u8FD9\u4EF6\u7269\u54C1"):(g.decor=Sh.indexOf(t),De("\u6362\u597D\u4E86\u684C\u9762\u9648\u5217"))}]);Ot(i<0?"\u968F\u8EAB\u888B \xB7 \u7B2C "+g.day+" \u5929":"\u8D60\u7ED9"+An(i),i>=0?"\u9009\u4E00\u4EFD\u793C\u7269\u9001\u51FA\u53BB\u3002":(Object.entries(g.item).filter(([t,n])=>n).map(([t,n])=>t+" \xD7 "+n).join("\u3000")||"\u53E3\u888B\u8F7B\u8F7B\u7684\u3002")+"<p>\u70B9\u5546\u54C1\u4EAB\u7528\uFF0C\u6216\u5728\u81EA\u5DF1\u5BB6\u4E2D\u9648\u5217\u3002\u5DF2\u62CD\u7167 "+g.photos.length+" \u6B21\u3002</p>"+Object.entries(g.plots4).map(([t,n])=>'<p class="stamp">'+jh[t][0]+" \xB7 "+(n.reply||"\u660E\u5929\u518D\u6765\u770B")+"</p>").join("")+"<b>\u90AE\u518C</b>"+g.mail.slice().reverse().map(t=>'<p class="stamp">'+xd(il.indexOf(t.card))+t.card+" \xB7 "+An(t.i)+"<br>"+(t.reply?["\u7EB8\u4E0A\u7684\u53F6\u5B50\uFF0C\u6211\u62FF\u6765\u505A\u4E86\u4E66\u7B7E\u3002","\u8FD9\u8F86\u5C0F\u8F66\u8BA9\u6211\u60F3\u8D77\u6BCF\u5929\u8D76\u7684\u65E9\u73ED\u3002","\u90A3\u5929\u6865\u4E0A\u7684\u5149\uFF0C\u771F\u7684\u548C\u4F60\u5370\u7684\u4E00\u6837\u3002"][il.indexOf(t.card)]+Ws[t.i][7]:"\u6295\u9012\u4E2D \xB7 \u7B2C "+t.due+" \u5929\u56DE\u4FE1")+"</p>").join(""),e)}var MM=["\u8FDB\u95E8\u662F\u8BB8\u6E14\u7684\u5957\u8272\u5370\u5237\u684C\u3002\u8FD9\u91CC\u80FD\u7761\u5230\u660E\u5929\uFF0C\u6574\u7406\u6765\u4FE1\uFF0C\u6309 I \u5E03\u7F6E\u623F\u95F4\u3002","\u97E9\u6885\u628A\u82B1\u76C6\u632A\u5230\u7A97\u65C1\uFF0C\u7ED9\u5230\u5BB6\u590D\u8BCA\u7684\u4EBA\u7559\u4E86\u8FC7\u9053\u3002","\u5C0F\u6797\u7684\u4E0A\u94FA\u4E34\u7740\u9001\u8D27\u8DEF\u7EBF\u56FE\uFF0C\u8FDB\u95E8\u8BB0\u5F97\u653E\u8F7B\u811A\u6B65\u3002","\u5468\u5C91\u628A\u4E24\u628A\u6905\u5B50\u671D\u5411\u540C\u4E00\u5F20\u5531\u7247\uFF0C\u7A97\u5916\u5C31\u662F\u6C34\u3002","\u6E05\u65E9\u9001\u6765\u7684\u8C46\u4E73\u9762\u5305\uFF0C\u53E6\u6709\u82B1\u79CD\u3001\u65E7\u753B\u62A5\u3002\u8FD9\u91CC\u4E5F\u6536\u897F\u57E0\u7684\u5305\u88F9\u3002","\u95FB\u9752\u4E0B\u591C\u73ED\u540E\u62C9\u8D77\u5E18\u5B50\uFF0C\u7167\u7247\u53EA\u80FD\u7B49\u508D\u665A\u518D\u6652\u3002","\u9646\u5C9A\u628A\u679C\u9171\u74F6\u548C\u5B69\u5B50\u7684\u753B\u6536\u5728\u540C\u4E00\u5F20\u684C\u4E0A\u3002","\u4F4F\u6237\u7B49\u5230\u66F4\u65B0\u653F\u7B56\u751F\u6548\u624D\u62FF\u5230\u8FD9\u91CC\u7684\u95E8\u5361\u3002","\u79C1\u5BB6\u5EAD\u56ED\u91CC\u7684\u7B2C\u4E8C\u95F4\u8D77\u5C45\u5BA4\uFF0C\u9002\u5408\u542C\u4E00\u6574\u9762\u5531\u7247\u3002","\u7530\u79BE\u628A\u8BD5\u505A\u70D8\u7119\u7528\u7684\u5668\u76BF\u5E26\u56DE\u4E86\u5357\u5CB8\u3002","\u5B89\u5B81\u4E00\u5BB6\u5171\u7528\u996D\u684C\uFF0C\u5403\u5B8C\u996D\u624D\u8F6E\u5230\u5C0F\u753B\u5BB6\u3002","\u9648\u8DEF\u7684\u8BFB\u7269\u6709\u51E0\u672C\u662F\u4ECE\u65E7\u4E66\u5C4B\u6362\u6765\u7684\u3002","\u6C99\u66FC\u7761\u4E0B\u94FA\uFF0C\u79BB\u660E\u65E9\u4EA4\u63A5\u7684\u8D27\u7BB1\u8FD1\u3002","\u96E8\u5929\u7EA6\u5728\u6709\u9876\u7684\u95E8\u5385\u78B0\u5934\uFF0C\u4E0D\u5FC5\u6253\u4F1E\u3002","\u9662\u91CC\u6536\u4EF6\u540E\u53EF\u4EE5\u5728\u95E8\u5385\u7B49\u90BB\u5C45\u4E00\u8D77\u4E0A\u697C\u3002","\u8349\u576A\u540E\u9762\u7684\u95E8\u5ECA\uFF0C\u662F\u5DE5\u5177\u548C\u5BA2\u4EBA\u8FDB\u5C4B\u524D\u7684\u7B2C\u4E00\u7AD9\u3002","\u7384\u5173\u5C0F\uFF0C\u9001\u6765\u7684\u7BB1\u5B50\u8981\u9760\u8FB9\u645E\u3002","\u6A71\u7A97\u91CC\u7684\u9762\u5305\u6309\u7089\u6B21\u8865\u8D27\uFF0C\u6CBF\u8857\u80FD\u671B\u89C1\u8FC7\u8DEF\u7684\u7535\u8F66\u3002","\u644A\u4E3B\u5C06\u5907\u6599\u7559\u5728\u5C4B\u91CC\uFF0C\u5916\u9762\u7684\u706F\u4E32\u5165\u591C\u624D\u597D\u770B\u3002","\u95EE\u8BCA\u53F0\u53EF\u4EE5\u9886\u53D6\u6025\u6551\u7528\u54C1\u3002","\u9986\u5185\u501F\u9605\u300A\u4E24\u5CB8\u4E4B\u95F4\u300B\uFF0C\u8FD8\u53EF\u4EE5\u5728\u5BB6\u8BFB\u3002","\u5148\u9886\u4E00\u4EF6\u5305\u88F9\uFF0C\u518D\u9001\u5230\u65E9\u5B89\u4FBF\u5229\u5E97\u3002","\u5728\u5171\u4EAB\u5DE5\u4F4D\u63A5\u534A\u5C0F\u65F6\u7684\u4E34\u5DE5\uFF0C\u7559\u610F\u65F6\u95F4\u3002","\u65E7\u7EC7\u673A\u65C1\u7684\u5DE5\u4F5C\u5BA4\u5F00\u653E\u5F81\u5370\u548C\u660E\u4FE1\u7247\u5236\u4F5C\u3002","\u65E7\u753B\u62A5\u3001\u9ED1\u80F6\u548C\u7EED\u7EA6\u7684\u6D88\u606F\u90FD\u5728\u67DC\u53F0\uFF0C\u95E8\u524D\u6709\u6362\u4E66\u7BB1\u3002","\u751F\u9C9C\u67B6\u6311\u67DA\u5B50\uFF0C\u65C1\u8FB9\u8FD8\u5907\u6709\u82B1\u79CD\u3002","\u540E\u7A97\u5C31\u662F\u4F4F\u5BB6\uFF0C\u665A\u4E9B\u65F6\u5019\u4F1A\u6536\u8D77\u673A\u5668\u3002","\u82B1\u820D\u7684\u74F6\u82B1\u548C\u79CD\u5B50\u90FD\u80FD\u5E26\u56DE\u5BB6\u3002","\u95E8\u5E18\u540E\u662F\u5355\u4EBA\u4F4D\uFF0C\u8D76\u65F6\u95F4\u5C31\u5E26\u4E00\u5757\u8471\u6CB9\u997C\u3002","\u5C0F\u96EA\u7ED9\u591C\u73ED\u5BA2\u7559\u4E86\u9760\u7A97\u7684\u8F6C\u6905\uFF0C\u6362\u9886\u5DFE\u8981\u4E00\u523B\u949F\u3002","\u96E8\u5929\u628A\u5916\u8863\u9001\u8FDB\u6EDA\u7B52\uFF0C\u7B49\u534A\u5C0F\u65F6\u518D\u53D6\u3002"];function _d(i,e,t){return i.code+" "+e+(i.code==="B2"&&e==="\u4E1C\u57E0"?t<40?" \xB7 \u5F80\u6F6E\u95E8":" \xB7 \u5F80\u6298\u8FD4\u70B9":"")}function SM(i,e,t){let n=Ut.findIndex(a=>a[0]===i),s=Hi.find(a=>a[2]===i),r=Lr[n];if(n>=0)return MM[n]+(r?.open!=null?"\u3000\u8425\u4E1A "+r.open+"\u2013"+r.end+" \u65F6":"");if(s)return s[3]+"\u3000\u5230\u8BBF "+s[5]+"\u2013"+s[6]+" \u65F6";let o=kn.findIndex((a,c)=>An(c)===i);if(o>=0)return Ws[o][1]+" \xB7 "+Ws[o][2]+"\u3002\u6B63\u5728"+g.hearts[o].what+"\uFF0C\u53EA\u6807\u8BB0\u6B64\u523B\u7684\u4F4D\u7F6E\u3002";for(let a of zi)for(let[c,l]of a.stops.entries())if(l[2]&&i===_d(a,l[2],l[3])){if(a.code==="T1")return"\u67DA\u706F\u7EBF \xB7 "+l[2]+"\u3002"+(c===0?"\u5411\u4E1C\u53D1\u5F80\u8054\u6392\u3002":c===4?"\u6298\u8FD4\u6F6E\u95E8\u3002":"\u4E1C\u897F\u53CC\u5411\u505C\u9760\uFF0C\u5F80\u4E1C\u662F"+a.stops[c+1][2]+"\uFF0C\u5F80\u897F\u662F"+a.stops[c-1][2]+"\u3002");let u=a.stops.slice(c+1).concat(a.stops.slice(0,c)).find(h=>h[2]);return a.name+" \xB7 "+l[2]+"\uFF0C\u4E0B\u4E00\u7AD9"+u[2]+"\u3002\u5728\u7AD9\u70B9\u6309 E \u5019\u4E58\u3002"}return i.startsWith("M1")?(e<0?"\u897F\u53E3\u901A\u5411\u7AD9\u5385\u897F\u4FA7\u3002":"\u516C\u56ED\u5165\u53E3\u901A\u5411\u7AD9\u5385\u4E1C\u4FA7\u3002")+"\u5230\u7AD9\u5385\u4E2D\u90E8\u518D\u4E0B\u7AD9\u53F0\uFF0C\u4E1C\u90CA\u968F\u8F66\u6298\u8FD4\u3002":{\u6652\u84DD\u5ECA\u897F\u9636:"\u6CBF\u5761\u5411\u4E1C\u4E0A\u5230\u6652\u5E03\u67B6\uFF0C\u53EF\u6B65\u884C\u8FC7\u8857\u3002",\u6652\u84DD\u5ECA\u4E1C\u68AF:"\u4ECE\u5C0F\u5DF7\u8FD9\u4E00\u7AEF\u4E0A\u5ECA\uFF0C\u671D\u897F\u770B\u949F\u3002",\u65E7\u8F68\u9AD8\u53F0:"\u9760\u8FD1\u65E7\u4ED3\u5E93\u7684\u94C1\u8DEF\u9057\u8FF9\uFF0C\u9002\u5408\u4FEF\u77B0\u5382\u533A\u3002",\u4E95\u5DF7\u82B1\u5E8A:"\u4ECE\u5E97\u91CC\u5E26\u79CD\u5B50\u6765\uFF0C\u79CD\u4E0B\u540E\u8BB0\u5F97\u6D47\u6C34\u3002",\u7EA2\u90AE\u7B52:"\u628A\u5370\u597D\u7684\u7247\u5B50\u5BC4\u51FA\uFF0C\u9694\u65E5\u7FFB\u5F00\u968F\u8EAB\u888B\u3002",\u67DA\u5B50\u6811:"\u679D\u5934\u7684\u679C\u5B50\u6BCF\u5929\u53EA\u6458\u4E00\u9897\u3002",\u8857\u8FB9\u82B1\u644A:"\u82B1\u79CD\u5C31\u5728\u8DEF\u65C1\u7684\u5C0F\u644A\u3002",\u591C\u5E02:"\u706F\u4E0B\u8BAE\u4E8B\u7C3F Y \u8BB0\u5F55\u644A\u8D29\u548C\u697C\u4E0A\u5C45\u6C11\u7684\u5546\u91CF\u3002",\u6478\u6478\u67DA\u76AE:"\u5DF7\u53E3\u7684\u732B\u613F\u610F\u8BA9\u719F\u4EBA\u6478\u6478\u5934\u3002",\u5750\u5728\u6811\u4E0B:"\u6811\u836B\u91CC\u6709\u80FD\u6B47\u811A\u770B\u6CB3\u7684\u957F\u6905\u3002","\u897F\u57E0 \xB7 \u8239\u5DE5\u7076":"\u8FC7\u78C5\u540E\u5728\u7076\u8FB9\u542C\u6362\u73ED\u7684\u6D88\u606F\u3002"}[i]||i+"\u5165\u53E3\uFF0C\u6309 E \u524D\u5F80"+(e<0?"\u5730\u4E0B\u5355\u8F66\u5E93\u3002":"\u84C4\u6C34\u5ECA\u3002")}var km=[[40,"pages","\u534A\u9875\u65E7\u4E66\u5C4B",9,8,9,21,pe,"\u65E7\u753B\u62A5",7,"\u8001\u4E66\u5E97\u8981\u7EED\u79DF\uFF0C\u697C\u4E0A\u4E0D\u65B9\u4FBF\u518D\u5F00\u591C\u8BFB\u3002\u4E66\u9875\u91CC\u7684\u5370\u7AE0\uFF0C\u90FD\u662F\u90BB\u5C45\u523B\u7684\u3002"],[44,"grocer","\u5317\u82D1\u751F\u9C9C\u8D85\u5E02",12,10,6,22,Kt,"\u67DA\u5B50",3,"\u665A\u73ED\u6253\u6298\u524D\u5148\u628A\u78B0\u4F24\u7684\u67DA\u5B50\u6311\u51FA\u6765\uFF0C\u7559\u4F5C\u679C\u9171\u3002"],[15,"roast","\u5357\u98CE\u5496\u5561",8,8,7,20,ie,"\u5357\u98CE\u5496\u5561",12,"\u540E\u7A97\u5BF9\u7740\u4E8C\u697C\u7684\u4F4F\u6237\uFF0C\u508D\u665A\u53EA\u7528\u624B\u6447\u78E8\u8C46\u673A\u3002"],[115,"blooms","\u82B1\u820D",9,8,9,18,lt,"\u6842\u82B1",5,"\u9000\u4E0B\u6765\u7684\u73BB\u7483\u7F50\u6D17\u5E72\u51C0\uFF0C\u63D2\u679D\u6BD4\u82B1\u74F6\u7A33\u3002"],[19,"noodle","\u4E24\u5206\u9762\u94FA",8,7.5,5,15,dn,"\u6C64\u9762",8,"\u65E9\u5E02\u6536\u644A\u524D\u591A\u716E\u4E00\u9505\u6C64\uFF0C\u7ED9\u591C\u73ED\u5DE5\u4EBA\u7559\u7740\u3002"]];km.push([9,"barber","\u5C0F\u96EA\u7406\u53D1",8,7,8,20,lt,"\u6728\u68B3",4,"\u8F6C\u6905\u4E0B\u9762\u6709\u4E00\u9053\u78E8\u767D\u7684\u5706\uFF0C\u662F\u5C0F\u96EA\u7684\u5E08\u5085\u7559\u4E0B\u7684\u3002"],[29,"wash","\u663C\u591C\u6D17\u8863",8,7,0,24,ie,"\u7682\u7247",2,"\u6700\u540E\u4E00\u9505\u7559\u7ED9\u7801\u5934\u4E0B\u73ED\u7684\u4EBA\uFF0C\u8BA4\u51C6\u84DD\u8272\u7684\u7BEE\u5B50\u3002"]);var Ch=new Map(km.map(([i,e,t,n,s,r,o,a,c,l,u])=>[i,{id:e,name:t,w:n,d:s,open:r,end:o,accent:a,goods:c,cost:l,text:u,type:"shop"}])),yd=[];function bM(i,e,t,n,s,r){I(i,s,e,.58,t,n,1.12,.92,.08,"wood"),r(e,t,n,.96),I(i,et,e,1.16,t,n+.14,.14,1,.055),I(i,Ce,e-.53,1.42,t,.69,.44,.26,.084),L(i,qt,e-.53,1.44,t+.137,.53,.26,.025);for(let o of[-1,1])Z(i,q,e+.36+o*.14,1.37,t,.21,.34,.94)}function Pf(i,e,t,n,s){Z(i,ke,e,.49,t,.15,.91),Z(i,q,e,.94,t,1.16,.095),s(e,t,1.18,1.18);for(let r of[-1,1]){let o=e+r*.96;I(i,n,o,.47,t,.64,.15,.64,.062);for(let a of[-1,1])Z(i,pe,o,.26,t+.22*a,.09,.47);I(i,n,o+r*.28,.73,t,.11,.67,.64),Z(i,n,e+r*.25,1.12,t,.24,.24),s(o,t,.64,.65)}}function wM(i,e,t,n,s,r){let{id:o,accent:a}=e,c=o==="grocer"?3:o==="pages"?-1.5:0,l=-n+1.96;if(bM(i,c,l,3.32,a,s),an(i,e.name,c,.78,l+.5,2.25,.48),o==="barber"||o==="wash"){let u=o==="barber";for(let h of[-1,1]){let f=Y(i,h*3.26,.075,.02,-h*Oe/2);for(let d of[-1,1]){let p=d*1.24;if(u){I(f,pe,p,1.93,-.44,1.55,1.86,.15,.06,"wood"),I(f,ft,p,1.93,-.32,1.38,1.67,.09,.041,"glass"),L(f,Fe,p,1.08,-.11,1.76,.12,.71);for(let _=0;_<3;_++)Z(f,[lt,ie,wt][_],p-.54+_*.26,1.28,.07,.19,.29,.78);Z(f,Ce,p,.14,1.24,.82,.22),Z(f,pe,p,.41,1.24,.21,.52),I(f,a,p,.62,1.24,.94,.28,.92,.126,"felt"),I(f,a,p,.99,1.61,.94,.86,.31,.131,"felt");for(let _ of[-1,1])I(f,ke,p+_*.47,.81,1.23,.14,.27,.86,.057);s(h*2.02,d*1.24,1.22,1.1)}else for(let _ of[0,1]){let m=.68+1.34*_;I(f,wt,p,m,0,1.7,1.32,1.11,.114),I(f,ie,p+.4,m+.48,.57,.59,.17,.06),ue(f,Ce,p,m-.07,.58,.9,.9,.17,"glass"),Jt(f,ft,p,m-.07,.62,.45,.074);for(let x of[-1,1])ue(f,x>0?lt:jt,p+.12*x,m-.2,.669,.38,.24,.06)}s(3.25*h,d*1.24,1.23,1.74)}if(!u){I(f,Fe,0,.57,1.29,2.28,1.08,1.04,.11,"wood"),s(h*1.96,0,1.18,2.34);for(let d=0;d<4;d++)I(f,d%2?qt:wt,.43,1.19+d*.15,1.32,.92,.15,.76,.07,"felt");mi(f,-.51,1.11,1.31,ie)}}}else if(o==="pages"){an(i,"\u7EED\u79DF\u5546\u8BAE\u4E2D",-1.87,1.57,l+.39,1.12,.49),an(i,"\u591C\u8BFB\u6539\u671F",-3.42,2.4,-n+.37,1.06,.6);for(let u=0;u<3;u++)r(t-1,-n+.69+u*2.5,!0),Xf(i,-t+1,-.66+u*1.75,s);mi(i,-2,.15,1,a,1),L(i,12089161,.92,.103,1.6,2.77,.024,2.1,"felt"),I(i,ie,1.82,.53,1.62,1.57,.83,.89,.184),I(i,ie,1.82,1.07,1.24,1.57,.9,.3,.126),s(1.82,1.63,1.6,1.1)}else if(o==="grocer"){for(let u=0;u<4;u++)r(-4.93+1.88*u,-n+.49,!1);for(let u of[-4.55,-2.1,2.07,4.56]){I(i,pe,u,.51,1,1.49,.81,4.44,.09);for(let h=0;h<5;h++)mi(i,u,.91,-.61+.81*h,[Ke,Be,qt,lt,Vt][h]);s(u,1,1.49,4.44)}for(let u of[-4,-2])I(i,ft,u,1.43,-n+1.8,1.81,2.7,.86,.13,"glass"),s(u,-n+1.8,1.81,.86)}else if(o==="blooms"){for(let u of[-1,1])for(let h=0;h<3;h++){let f=u*(t-.97),d=-2.1+1.89*h;Z(i,pe,f,.39,d,1.5,.69),s(f,d,1.6,1.6);for(let p=0;p<3;p++)xn(i,f+.46*ce(p*2.1),.735,d+.46*$e(p*2.1),.69,[Fe,ie,lt][p])}for(let u=-2;u<=2;u++)Vi(i,u*1.46,2.89,.6,.32);mi(i,-1.85,.08,2.52,Vt)}else if(o==="roast"){for(let u of[-1,1])Pf(i,u*2.02,.33,a,s);Pf(i,-1.81,2.65,Gm,s);for(let u of[-1,1]){I(i,ke,u*2.86,1,-3.12,1.61,1.83,.91,.13),s(u*2.86,-3.12,1.61,.91);for(let h of[-1,1])Z(i,Fe,u*2.86+h*.35,2.26,-3.12,.53,.77,1.15)}Jt(i,q,2.78,2.2,1.12,.71,.045,!0);for(let u of[-1,1])at(i,pe,[2.78+u*.69,2.2,1.12],[2.78+u*.69,3.18,1.12],.04)}else{I(i,Fe,-2.19,.92,.29,.68,1.74,4.36,.08,"wood"),s(-2.19,.29,.68,4.36);for(let u=-1;u<=1;u++){let h=.36+1.43*u;Z(i,dn,-1.31,.44,h,.61,.81),s(-1.31,h,.59,.59),Z(i,wt,-2.19,2,h,.37,.29,1.53),Z(i,13859625,-2.19,2.15,h,.49,.02);for(let f of[-1,1])at(i,pe,[-2.2,.01+2,h],[-2+.066*f,2.62,h],.031)}Pf(i,1.98,1.86,a,s);for(let u=0;u<4;u++)L(i,u%2?q:a,1.09+u*.54,2.73,-.91,.51,.84,.07,"felt")}return[c,l-.97]}var Gm=13333815;function jp(i,e,t,n,s){let r=Ir(i,(t+3)%10),o=Ir(i,(t+1)%10);$t(r,n,.09,s),$t(o,n+.74,.09,s+1.96),o.rotation.y=Oe,yd.push({k:t,s:e,host:r,client:o})}function TM(i,e){let{item:t}=g,n=g.time>=(e.open??0)&&g.time<(e.end??24),s=[];if(n&&["barber","wash"].includes(e.id)){let r=e.id==="wash",o=r?3:8;s.push([(r?"\u6D17\u6652\u5916\u8863 \xB7 \u534A\u5C0F\u65F6":"\u6362\u9886\u5DFE \xB7 \u4E00\u523B\u949F")+" \xB7 "+o+" C",()=>{if(g.wallet[g.id]<o)return De("\u96F6\u94B1\u4E0D\u591F\u4E86\u3002");g.wallet[g.id]-=o,Ms(r?.5:.25),r?(g.washDay=g.day,g.hearts[g.id].rest=.1,Sn("\u9999\u7682\u888B")):g.ribbon=!g.ribbon,De(r?"\u6D17\u597D\u4E86\uFF0C\u8863\u888B\u91CC\u8FD8\u7559\u7740\u4E00\u679A\u9999\u7682\u888B\u3002":"\u4ECA\u5929\u6362\u4E2A\u6837\u5B50\u3002"),ki("shop")}])}return e.goods&&n&&s.push(["\u8DDF\u5E97\u4E3B\u804A\u804A",()=>{g.memories[(i+3)%10].visits++,Un("talk"),De(e.text,7)}],["\u6D4F\u89C8\u5F53\u65E5\u8D27\u67B6",()=>al(e.name,e.open,e.end,[e.goods,e.cost],...{grocer:[["\u82B1\u79CD",2],["\u8C46\u4E73\u9762\u5305",5]],pages:[["\u9ED1\u80F6\u5531\u7247",24]],blooms:[["\u82B1\u79CD",2]],noodle:[["\u8471\u6CB9\u997C",4]],roast:[["\u8C46\u4E73\u9762\u5305",5]]}[e.id]||[["\u67DA\u5B50",3]])]),["pages","print","shop"].includes(e.id)&&s.push(["\u95EE\u95EE\u8857\u574A\u8FD1\u51B5",()=>$m({pages:0,print:1,shop:2}[e.id])]),["pages","roast","noodle"].includes(e.id)&&s.push(["\u5750\u4E0B\u6765\u6B47\u4E00\u4F1A\u513F",()=>{i3(i)}]),s}function AM(i,e,t,n){let r={north:1,east:1,studio:2,west:1,villa:3,commons:4,court:2,strand:4,SG:4,CN:4,US:3,JP:1}[e];if(!r||Kh[Ut.findIndex((a,c)=>Lr[c]?.id===e)]>=0)return;let o=Y(i,t-.19,1.98,-.32,-Oe/2);for(let a=0;a<r;a++){let c=Y(o,(a-(r-1)/2)*.71,a%2*.12,0);L(c,pe,0,0,0,.66,.83,.09),L(c,et,0,0,.06,.58,.74,.05),L(c,[ie,jt,Ke,Vt][a],0,-.11,.097,.48,.39,.018),ue(c,Be,.1,.16,.103,.18,.18,.023)}r===1&&vo(Y(i,-t+.28,0,0,Oe/2),0,2.78,0,2)}var Ut=[["\u8BB8\u6E14 \xB7 16 \u53F7\u5370\u5237\u95F4",1.6,-1,1.9,2.42],["\u97E9\u6885 \xB7 12 \u53F7\u82B1\u623F",11.46,-4,3,3],["\u5C0F\u6797 \xB7 27 \u53F7\u5408\u79DF\u95F4",-33,-1.37,2.22,2.56],["\u5468\u5C91 \xB7 8 \u53F7\u542C\u6F6E\u5385",12,29.4,4.72,3.79]],xi=[],Hf=[],Vm=[],Wf=new Ia(16760689,6,7);function EM(){let i=Y(Fi);for(let n of Fi.children.slice())n!==i&&i.add(n);xi.push({o:i,blocks:xm.slice(),walls:rl.slice()});for(let n=1;n<=3;n++){let[s,r,o,a,c]=Ut[n],l=Y(Fi),u=Y(l),h=[],f=[],d=(_,m,x,y)=>f.push([_-x/2,m-y/2,_+x/2,m+y/2]),p=[0,7970678,4422532,9130310][n];I(u,ke,0,-.105,0,2*a+.4,.22,2*c+.4,.06);for(let _=0;_<18;_++)I(u,kt(n===3?12749926:Fe,.93+tn(.09)),0,.01,c*((_+.5)/9-1),2*a,.083,c/9-.008,0,"wood");for(let _ of[-1,1])for(let m of[0,1]){let x=Y(l,m?_*(a+.08):0,0,m?0:_*(c+.08),m?-_*Oe/2:_===1?Oe:0),y=m?c:a;h.push({o:x,x:m?_:0,z:m?0:_}),I(x,m?q:n===2?11849419:16176800,0,1.65,0,y*2+.29,3.28,.158,.065,"plaster");for(let S of[.16,3.19])I(x,ke,0,S,.1,y*2+.26,.14,.105,.02,"wood");if(!m&&_===1)Yh(x,0,0,p,["","12","27","8"][n]);else if(!m||_<0){qh(x,0,1.94,.091,y*1.18,1.89,p,2);for(let S of[-1,1])for(let M=0;M<5;M++)I(x,M%2?et:p,S*(.63*y+M*.091),1.877,.32+M%2*.05,.148,2.29,.08,.04,"felt")}else for(let S of[-1,0,1])I(x,ke,S,2,.14,.86,.96,.1,.05),I(x,wt,S,2,.2,.78,.88,.06),I(x,ft,S,2,.24,.66,.68,.03),ue(x,Be,S+.09,2.1,.27,.23,.23,.04),ue(x,Kt,S,1.81,.27,.67,.27,.048);Uh(x)}I(u,p,0,.064,.226,a*1.07,.036,c*1.181,.07,"felt");for(let _ of[-1,1])for(let m=0;m<3;m++)I(u,et,0,.09,.226+_*(c*.51-m*.104),a,.016,.043,0);if(n===1){for(let _=0;_<6;_++)xn(u,-2.48+_*.968,.65,-c+.6,.66,[dn,ft,wt][_%3]),I(u,pe,-2.48+_*.968,.36,-c+.6,.94,.58,.8,.043,"wood");d(0,-c+.6,5.85,.88);for(let _ of[-1,1])I(u,Fe,_*1.8,.4,.74,1.14,.69,1.46,.1,"wood"),I(u,Kt,_*1.8,.778,.74,1.117,.18,1.36,.082,"felt"),I(u,p,_*2.23,1.03,.74,.3,1.06,1.41,.12,"felt"),d(_*1.8,.74,1.23,1.48);Z(u,pe,0,.37,.39,1.22,.63,1,"wood"),d(0,.39,1.2,1.2);for(let _ of[-.33,0,.33])Z(u,wt,_,.8,.39,.21,.214,.95);ue(u,ie,.1,.847,.048,.413,.36,.416),Jt(u,ie,.294,.87,.079,.118,.024)}else if(n===2){for(let m of[0,1]){let x=.56+1.31*m;I(u,ke,-1.51,x,-.68,1.236,.166,2.76,.04,"wood"),I(u,m?ft:dn,-1.51,x+.159,-.46,1.18,.21,2.18,.082,"felt"),I(u,wt,-1.51,x+.187,-1.69,1,.232,.55,.09,"felt");for(let y of[-1,1])I(u,Fe,-1.51+y*.6,1.19,-.68+(m?1:-1)*1.34,.1,2.4,.1,.021)}d(-1.5,-.68,1.34,2.84);let _=Pr(u);$t(_,1.636,.089,.5),d(1.63,.5,.83,2.11);for(let m=0;m<3;m++)I(u,m===2?Be:Fe,1.52,m*.47+.307,-1.744,1,.46,.81,.04),I(u,wt,1.52,m*.47+.307,-1.31,.59,.19,.05);d(1.52,-1.74,1.01,.862),Jt(u,Ce,0,2.36,-c+.4,.402,.047)}else{for(let _ of[-1,0,1])I(u,12617046,_*1.43,.434,1.49,1.45,.736,1.374,.146,"felt"),I(u,et,_*1.43,1,2,1.43,1.04,.448,.167,"felt"),I(u,p,_*1.43,.97,1.61,.71,.65,.26,.12,"felt").rotation.z=_*.34;d(0,1.5,4.48,1.51);for(let _ of[-1,1]){I(u,Ce,_*2,1,-c+.65,.87,1.9,.84,.062);for(let m of[.65,1.38])Z(u,ke,_*2,m,-c+1.083,.56,.09).rotation.x=Oe/2,ue(u,Ce,_*2,m,-c+1.15,.33,.33,.077)}I(u,pe,0,.546,-c+.684,3.22,1.06,.85,.074,"wood"),d(0,-c+.684,5,.94),Z(u,Ce,0,1.108,-c+.684,.743,.052),Z(u,Be,0,1.145,-c+.684,.22,.036);for(let _=0;_<17;_++)I(u,gn([lt,q,qt,jt]),-1.41+.049*_,1.41,-c+.564,.044,.67,.55,0);for(let _ of[-1,1])xn(u,_*3.56,.09,-2,1.38)}Uh(u),xi.push({o:l,blocks:f,walls:h}),Gn(r,o,"\u62DC\u8BBF "+s,()=>Po(!0,n),2.08)}Fi.add(Wf),$t(Wf,0,2.58,-.5);let e=Y(i,1.58,1.268,1.482);for(let n of[2,4,5]){let s=Y(e);if(Hf.push([n,s]),n===2)xn(s,0,0,0,.357);else if(n===4)for(let r=0;r<4;r++)I(s,r%2?lt:q,0,r*.049,0,.35,.046,.386);else Z(s,Ce,0,.045,0,.379,.07),Z(s,Ke,0,.086,0,.113,.026)}for(let n=0;n<5;n++){let s=Y(i,-1.54+n*.49,1.018,-2.211);I(s,wt,0,0,0,.414,.289,.02),ue(s,[ie,lt,Fe][n%3],0,0,.022,.193,.19,.024),Hf.push([-n-1,s])}let t=Y(sn,-145,.099+_n(-145,-50),-50);I(t,pe,0,.1,0,3.08,.18,1.16,.061,"wood"),I(t,ke,0,.188,0,2.93,.06,1.042,.025),Zt(-145,-50,3.08,1.16);for(let n of[-1,0,1]){let s=Y(t,n,.2,0);Vm.push(s);for(let r=0;r<5;r++){let o=tn(.32),a=tn(.31);Z(s,Vt,o,.27,a,.04,.55);for(let c=0;c<6;c++)ue(s,n===0?lt:Be,o+.11*$e(c*Oe/3),.54+.11*ce(c*Oe/3),a,.181,.16,.11);ue(s,wt,o,.54,a+.05,.134)}}Gn(-145,-50,"\u7167\u6599\u82B1\u5E8A",CM,2.11),Gn(-145,-55,"\u6458\u4E00\u679A\u67DA\u5B50",()=>{if(g.harvest===g.day)return De("\u4ECA\u5929\u7559\u4E9B\u7ED9\u522B\u4EBA\u5427");g.harvest=g.day,Sn("\u67DA\u5B50"),Un("work"),De("\u4E00\u679A\u67DA\u5B50 \xB7 \u53EF\u4EE5\u9001\u7ED9\u9646\u5C9A")},1.37)}function RM(){xi[g.roomId]||FM(g.roomId),xi.forEach((i,e)=>i&&(i.o.visible=e===g.roomId)),rl=xi[g.roomId].walls,g.inRoom&&Mo(g.roomId)}function CM(){let i=g.plots.filter(Boolean).length;Ot("\u679C\u56ED \xB7 \u82B1\u5E8A",i+" / 3 \u5DF2\u79CD\u4E0B \xB7 "+(g.watered?"\u6D47\u8FC7\u6C34\u4E86":"\u6D47\u6C34\u6216\u4E0B\u96E8\u540E\uFF0C\u9694\u5929\u957F\u9AD8\u3002\u4E24\u665A\u540E\u53EF\u6536\u83B7\u3002"),[["\u79CD\u4E00\u682A",()=>{if(i===3||!g.item.\u82B1\u79CD)return De("\u9700\u8981\u7A7A\u4F4D\u4E0E\u82B1\u79CD \xB7 \u53BB\u4FBF\u5229\u5E97\u770B\u770B");g.plots[g.plots.indexOf(0)]=1,Sn("\u82B1\u79CD",-1),Un("work")}],["\u6D47\u6C34",()=>{g.watered=1,Un("work"),De("\u571F\u58E4\u6E7F\u6DA6\u4E86")}],["\u6458\u6842\u82B1",()=>{let e=g.plots.indexOf(3);if(e<0)return De("\u518D\u7B49\u51E0\u5929");Sn("\u6842\u82B1"),g.plots[e]=0,De("\u6536\u83B7\u4E86\u6842\u82B1")}]])}function IM(){let i=g.roomId;if(!g.inRoom){Vm.forEach((e,t)=>{e.visible=!!g.plots[t],e.scale.setScalar(g.plots[t]/3)});return}for(let e of yd)e.k===i&&(e.host.visible=!e.s.goods||g.time>=e.s.open&&g.time<e.s.end,e.client.visible=e.host.visible&&Nn(e.client.position)>1.05,e.host.act(yt,0,.033,ce(yt)>0?"work":"talk"),e.client.act(yt,0,.033,ce(yt)>0?"talk":"shop"));Hf.forEach(([e,t])=>t.visible=e<0?g.mail.filter(n=>n.reply).length>=-e:g.decor===e),cd.forEach((e,t)=>{e.scale.x=g.curtain?2.39:1,e.position.x=-.5+(t?1:-1)*(g.curtain?.53:.903)}),Wf.intensity=g.light?5:0}function Hm(){if(g.roomId>=4)return OM(g.roomId);let i=g.roomId;Ot(Ut[i][0],["\u4E24\u53EA\u676F\u5B50\uFF0C\u7559\u7ED9\u4E0D\u540C\u7684\u4E0B\u73ED\u65F6\u95F4\u3002","\u8584\u8377\u679D\u4E0B\u538B\u7740\u590D\u8BCA\u8F66\u7968\uFF0C\u8336\u76CF\u8FD8\u6E29\u7740\u3002","\u4E0A\u94FA\u7684\u591C\u73ED\u8868\u65C1\u8D34\u7740\u4E00\u5F20\u624B\u7ED8\u7684\u9001\u4EF6\u5730\u56FE\u3002","\u9ED1\u80F6\u5531\u7247\u80CC\u540E\u5199\u7740\u7B2C\u4E00\u6B21\u5728\u5408\u79DF\u5C4B\u542C\u6B4C\u7684\u65E5\u671F\u3002"][i],[[g.light?"\u5173\u706F":"\u5F00\u706F",()=>{g.light=!g.light}],...i?[]:[[g.curtain?"\u62C9\u5F00\u7A97\u5E18":"\u5408\u4E0A\u7A97\u5E18",()=>{g.curtain=!g.curtain}],["\u6574\u7406\u9648\u5217",()=>Ro()],["\u6536\u8D77\u9648\u5217",()=>g.decor=0],["\u7761\u5230\u660E\u65E9",Wm],["\u6362\u4E00\u4EF6\u5916\u5957",()=>{g.coat=((g.coat||0)+1)%4,Sd(g.id)}]],["\u89C2\u5BDF\u65E7\u7269",()=>Ot("\u7269\u4EF6\u80CC\u9762",Ws[[1,9,8,3][i]][7])]])}function Wm(){Ms(31-g.time),ni=!0,De("\u7B2C "+g.day+" \u5929 \xB7 \u65E9\u5B89\uFF01\u6309 B \u67E5\u4FE1")}function al(i,e,t,...n){if(g.time<e||g.time>=t)return De(i+" \xB7 "+e+" \u81F3 "+t+" \u70B9\u8425\u4E1A");Ot(i,e+" \u2014 "+t+" \u65F6\u8425\u4E1A \xB7 \u4F59\u989D "+g.wallet[g.id]+" C",n.map(([s,r])=>[s+" \xB7 "+r+" C",()=>bd(s,r,e,t)]))}var Kh=[1,9,8,3,-1,0,2,-1,3,4,5,6,7],vd=["\u67DA\u6728\u77EE\u51F3","\u6761\u7EB9\u706F\u51E0","\u8584\u8377\u76C6\u67B6","\u4FE1\u7B3A\u5C0F\u67DC"],Xm=["\u5957\u8272\u8BD5\u6837","\u590D\u8BCA \xB7 \u5468\u4E09","\u9001\u8D27\u987A\u5E8F","\u6D77\u8FB9\u5F55\u97F3","","\u591C\u73ED\u6697\u623F","\u67DA\u5B50\u9171\u914D\u65B9","\u65B0\u5BB6\u94A5\u5319","\u6F6E\u6C50\u624B\u8BB0","\u7B2C\u4E00\u7089","\u4ECA\u5929\u8F6E\u6211\u6D17\u7897","\u56FE\u4E66\u5F52\u8FD8\u65E5","\u4EA4\u63A5\u672C"],qm=[ie,lt,Kt,jt,dn,6518931,14652228,qt,5727833,10708808,14785392,5473666,4284797];function Md(i){return g.flat5[i]??={wall:0,floor:0,stuff:[null,null,null,null]}}function PM(i,e){let t=[dn,Be,Kt,jt][e];for(let n of[-1,1])for(let s of[-1,1])Z(i,pe,.206*n,.197,.168*s,.072,.39,.87);if(I(i,Fe,0,.394,0,.575,.102,.484,.047,"wood"),!e)I(i,dn,0,.471,0,.557,.086,.451,.04,"felt"),I(i,pe,0,.653,-.217,.52,.36,.068,.033,"wood");else if(e===1)Z(i,ie,0,.55,0,.23,.22,.59),Z(i,pe,0,.745,0,.054,.29),Z(i,Be,0,.896,0,.487,.33,.64,"felt"),Jt(i,q,0,.78,0,.215,.023,!0);else if(e===2)xn(i,0,.45,0,.49);else{I(i,t,0,.648,0,.55,.45,.421,.044);for(let n of[-1,1])L(i,wt,0,.65+n*.105,.21,.47,.17,.04),ue(i,pe,0,.65+n*.105,.244,.07,.07,.056);L(i,q,.04,.89,.05,.26,.027,.18).rotation.y=.31}}function Mo(i){if(Kh[i]==null||i===4)return;let e=xi[i],t=Md(i),{o:n,walls:s}=e,[,,,r,o]=Ut[i],a=qm[i];if(!e.props5){e.panel5=[],e.rugs5=[];let c=Y(n),l=i===0?.92:It(1.4,r*.56);for(let f=-3;f<=3;f++){let d=L(c,f%2?a:q,f*l*.193,.108,o*.41,.18*l,.011,.043);d.rotation.y=f%2?.4:-.4}let u=s.find(f=>f.x===1).o,h=Y(u,i<4?-o*.64:0,1.86,.221);I(h,ke,0,0,0,1.04,1.25,.077,.033,"wood"),I(h,Fe,0,0,.046,.96,1.16,.046,.02),an(h,Xm[i],0,.404,.101,.92,.236);for(let f of[-1,1]){let d=Y(h,f*.204,-.08,.104);d.rotation.z=f*(.056+i*.013),L(d,wt,0,0,0,.36,.51,.03),L(d,f===1?a:ft,0,.037,.021,.29,.33,.021),ue(d,Be,f*.054,.09,.039,.112,.098,.017),ue(d,dn,0,.222,.046,.052,.052,.043)}if(nn(h),i>=5){if(i===5||i===12){let d=Y(c,-r+1.72,0,-o+1.56);for(let p=-1;p<=1;p++)L(d,i===5?ie:dn,0,1.12,p*.68,.091,1.76,.674,"felt"),L(d,q,.051,1.84,p*.68,.013,.088,.675);L(d,pe,0,2.11,0,.123,.126,2.28),xi[i].blocks.push([-r+1.62,-o+.46,-r+1.83,-o+2.66])}if([6,8,9,10,11].includes(i)){let d=Y(c,-r+.75,0,o-.97,-.13);if(i===6||i===9)for(let p=0;p<3;p++)Cr(d,.41,.09+p*.48,-.82,1+p%2);else if(i===10){for(let p of[-1,1])at(d,pe,[.42+p*.64,.09,-.94],[.42,2.55,-1.24],.11);I(d,q,.42,1.54,-.97,1.44,1.46,.087);for(let p=-1;p<=1;p++)ue(d,p?Kt:lt,.42+p*.37,1.38+.21*p,-.902,.43,.57,.056);ue(d,Be,.09,1.89,-.894,.259,.259,.061)}else if(i===11){for(let p=0;p<4;p++)I(d,p%2?Fe:ie,.47,.3+.54*p,-.79,1.31,.5,.82,.076);for(let p=0;p<4;p++)L(d,wt,.47,.3+.54*p,-.36,.29,.11,.05)}else Z(d,pe,.51,.79,-.77,.12,1.51),Z(d,q,.51,.157,-.77,.59,.15),Z(d,Be,.51,1.81,-.77,1.01,.73,.42,"felt");xi[i].blocks.push([-r+.6,o-2.39,-r+2.13,o-1.19])}let f=Y(c,r-.8,.821,0);if([6,9,12].includes(i))for(let d=-1;d<=1;d++)Z(f,[lt,q,ie][d+1],d*.252,.19,0,.224,.38),Z(f,Fe,d*.252,.39,0,.24,.068);else if([8,11].includes(i))for(let d=0;d<5;d++)I(f,d%2?q:a,0,.043+d*.086,0,.57,.08,.39,.019).rotation.y=.087*d;else if(i===10)for(let d=-2;d<=2;d++)Z(f,[ft,lt,Fe,Be,ie][d+2],d*.122,.142,0,.085,.285);else I(f,Ce,0,.17,0,.57,.35,.22,.049),Jt(f,q,0,.187,.144,.128,.021),Z(f,lt,.146,.363,0,.078,.037)}nn(c);for(let f of s){if(f.z===1)continue;let d=f.x?o:r;for(let[p,_]of[a,12744028,5867395,13608537].entries()){let m=Y(f.o);L(m,_,0,.59,.106,d*2,.793,.022,"wood"),L(m,pe,0,1,.137,d*2,.066,.069,"wood");for(let x=-d+.29;x<d;x+=.55)L(m,_,x,.599,.145,.045,.754,.047);nn(m),e.panel5.push([m,p])}}for(let f of[9459267,13482893,7965824]){let d=Y(n);for(let p=0;p<16;p++)L(d,kt(f,p%2?.97:1),0,.069,((p+.5)/8-1)*o,r*2,.014,o/8-.011,"wood");nn(d),e.rugs5.push(d)}e.props5=vd.map((f,d)=>{let p=Y(n);return PM(p,d),nn(p),p})}for(let[c,l]of e.panel5)c.visible=t.wall===l;e.rugs5.forEach((c,l)=>c.visible=t.floor===l+1),e.props5.forEach((c,l)=>{let u=t.stuff[l];c.visible=!!u,u&&($t(c,u.x,.085,u.z),c.rotation.y=u.r*Oe/2)})}function Ym(i,e,t,n,s=-1){let r=g.flat5[i];return r?r.stuff.some((o,a)=>a!==s&&o&&ae(e-o.x)<.303+n&&ae(t-o.z)<.303+n)||!!(r.guest&&gt(e-r.guest.x,t-r.guest.z)<n+.26):!1}function Zm(i,e){let[,,,t,n]=Ut[i],s=[];for(let r=-Math.floor(n/.4);r<=Math.floor(n/.4);r++)for(let o=-Math.floor(t/.4);o<=Math.floor(t/.4);o++){let a=o*.4,c=r*.4;ae(a)>t-.4||ae(c)>n-.4||ae(a)<.72&&c>n-1.66||gt(g.x-a,g.z-c)<.82||Ym(i,a,c,.36,e)||xi[i].blocks.some(([l,u,h,f])=>a>l-.34&&a<h+.34&&c>u-.34&&c<f+.34)||s.push({x:a,z:c,r:0})}return s}function LM(i){let e=g.roomId,t=Md(e),[,,,n,s]=Ut[e],r=t.stuff[i],o=Zm(e,i),a='<svg style="display:block;width:100%;height:38vh" viewBox="'+[-n,-s,n*2,s*2].join(" ")+'"><rect x="'+-n+'" y="'+-s+'" width="'+2*n+'" height="'+2*s+'" fill="#ddbb8d"/>';for(let[c,l,u,h]of xi[e].blocks)a+='<rect fill="#926556" x="'+c+'" y="'+l+'" width="'+(u-c)+'" height="'+(h-l)+'"/>';for(let[c,l]of t.stuff.entries())l&&(a+='<circle cx="'+l.x+'" cy="'+l.z+'" r=".29" fill="'+(i===c?"#b65232":"#446857")+'"/>');a+='<circle cx="'+g.x+'" cy="'+g.z+'" r=".23" fill="#ffe393"/>',o.forEach(({x:c,z:l},u)=>a+='<circle data-spot="'+u+'" style="cursor:pointer" fill="#fffae2" cx="'+c+'" cy="'+l+'" r=".156"/>'),Ot(vd[i],"\u4E0B\u65B9\u662F\u95E8\u3002\u9EC4\u8272\u662F\u4F60\uFF0C\u767D\u70B9\u53EF\u653E\u7F6E\uFF0C\u7EA2\u8272\u4E3A\u5F53\u524D\u7269\u4EF6\u3002"+a+"</svg>",[...r?[["\u65CB\u8F6C 90\xB0",()=>{r.r=(r.r+1)%4,Mo(e)}],["\u6536\u8FDB\u67DC\u5B50",()=>{t.stuff[i]=null,Mo(e)}]]:[],["\u5176\u4ED6\u7269\u4EF6",Jm]]),Vn.querySelectorAll("[data-spot]").forEach(c=>c.onclick=()=>{t.stuff[i]={...o[c.dataset.spot],r:r?.r||0},Mo(e),Oi(),bn()})}var ci;function NM(){let i=g.inRoom&&g.flat5[g.roomId]?.guest;if(ci&&(ci.visible=!1),!!i){if(i.day!==g.day||i.until<g.time){delete g.flat5[g.roomId].guest;return}(!ci||ci.person!==i.id)&&(ci?.removeFromParent(),ci=Ir(Fi,i.id),Zh(ci),ci.person=i.id),ci.visible=!0,$t(ci,i.x,.081,i.z),ci.rotation.y=fi(g.x-i.x,g.z-i.z),ci.act(yt,0,.033,"talk")}}function Jm(){let i=g.roomId;if(!g.inRoom||Kh[i]==null||i===4)return De("\u5230\u4F4F\u5B85\u91CC\u518D\u6309 I\u3002");if(!p1())return Ot(Ut[i][0],Xm[i]+" \xB7 \u62DC\u8BBF\u65F6\u8BF7\u4FDD\u7559\u539F\u6837\u3002");di&&wd();let e=Md(i);Ot("\u5B89\u987F\u4E0B\u6765","\u6BCF\u4E00\u4EF6\u90FD\u53EF\u4EE5\u632A\u52A8\u3001\u8F6C\u5411\u6216\u6536\u8D77\u3002\u66F4\u6362\u5899\u88D9\u65F6\u4FDD\u7559\u539F\u6709\u7A97\u6846\u3002",[...vd.map((t,n)=>[(e.stuff[n]?"\u632A\u52A8 ":"\u6446\u653E ")+t,()=>LM(n)]),["\u66F4\u6362\u5899\u88D9",()=>{e.wall=(e.wall+1)%4,Mo(i)}],["\u66F4\u6362\u5730\u677F",()=>{e.floor=(e.floor+1)%4,Mo(i)}],["\u716E\u67DA\u5B50\u8336",()=>{if(!g.item.\u67DA\u5B50)return De("\u9700\u8981\u4E00\u9897\u67DA\u5B50\u3002");Sn("\u67DA\u5B50",-1),Sn("\u67DA\u5B50\u8336"),Ms(.25),Un("sip"),De("\u7559\u4E86\u4E00\u676F\u8336\u3002")}],["\u8BFB\u4E00\u4F1A\u513F",()=>{let t=["\u65E7\u753B\u62A5","\u4E24\u5CB8\u4E4B\u95F4"].find(n=>g.item[n]);if(!t)return De("\u5E26\u4E00\u672C\u9986\u85CF\u6216\u65E7\u753B\u62A5\u56DE\u6765\u5427\u3002");Ms(.25),Un("read",8),De(t+" \xB7 "+Ws[g.id][7],7)}],[e.guest?"\u9001\u5BA2":"\u8BF7\u670B\u53CB\u559D\u8336",()=>{if(e.guest){delete e.guest;return}let t=g.memories.flatMap((n,s)=>s!==g.id&&n.days.length?[[An(s),()=>{let r=Zm(i,-1).sort((o,a)=>gt(o.x,o.z)-gt(a.x,a.z))[0];if(!r)return De("\u7ED9\u670B\u53CB\u7559\u70B9\u7A7A\u4F4D\u3002");e.guest={...r,id:s,day:g.day,until:g.time+1},n.visits++,De(An(s)+" \xB7 "+Ws[s][6],6)}]]:[]);Ot("\u6765\u5750\u4E00\u5C0F\u65F6",t.length?"\u670B\u53CB\u6765\u5750\u4E00\u5C0F\u65F6\uFF0C\u6700\u665A\u5230\u5348\u591C\u3002":"\u5148\u51FA\u95E8\u804A\u804A\uFF0C\u8BA4\u8BC6\u4E00\u4F4D\u90BB\u5C45\u3002",t)}]])}function DM(){if(!bn())return;let i=[],e=[];for(let t of[1,2]){let n=Qa+"."+t,s,r;try{s=localStorage.getItem(n),s!==null&&(r=Ih(s))}catch{e.push("\u7B2C "+t+" \u69FD\u635F\u574F\u6216\u4E0D\u53EF\u8BFB\uFF0C\u5DF2\u8DF3\u8FC7\u3002")}i.push(["\u53E6\u5B58 "+t+(s!==null?" \xB7 \u8986\u76D6\u65E7\u8BB0\u5F55":""),()=>{function o(){try{let a=localStorage.getItem(Qa);Ih(a),localStorage.setItem(n,a),De("\u5DF2\u4FDD\u5B58\u5230 "+t)}catch{De("\u672A\u80FD\u4FDD\u5B58\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u5B58\u50A8\u3002")}}s!==null?Ot("\u8986\u76D6\u7B2C "+t+" \u4EFD\u8BB0\u5F55\uFF1F","\u6B64\u64CD\u4F5C\u65E0\u6CD5\u64A4\u9500\u3002",[["\u786E\u8BA4\u8986\u76D6",o]]):o()}]),r&&i.push(["\u8BFB\u53D6 "+t+" \xB7 "+An(r.id)+" \u7B2C"+r.day+"\u5929",()=>Ot("\u56DE\u5230\u8FD9\u4E00\u5929\uFF1F","\u4F1A\u66FF\u6362\u5F53\u524D\u7684\u81EA\u52A8\u8FDB\u5EA6\u3002",[["\u786E\u8BA4\u56DE\u8BFB",()=>{try{let o=localStorage.getItem(n);if(o!==s)return De("\u5B58\u6863\u5DF2\u53D8\u52A8\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u5B58\u6863\u62BD\u5C49\u3002");localStorage.setItem(Qa,JSON.stringify(Ih(o))),o1=!0,location.reload()}catch{De("\u7B2C "+t+" \u69FD\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u5DF2\u4FDD\u7559\u81EA\u52A8\u8FDB\u5EA6\u3002")}}]])])}Ot("\u5B58\u6863\u62BD\u5C49","\u6B64\u6D4F\u89C8\u5668\u4E0E\u5730\u5740\u4E0B\u6709\u4E00\u4E2A\u81EA\u52A8\u8FDB\u5EA6\u3001\u4E24\u4EFD\u624B\u52A8\u8BB0\u5F55\u3002"+e.join(" "),i)}var Lr=[null,null,null,null];function UM(){for(let[i,e]of["lane","floral","guest","music"].entries()){let t=Eo.get(e);Ut[i][1]=t.dx,Ut[i][2]=t.dz}Lv(),EM(),xi.forEach(({o:i},e)=>{let t=Y(i);Um(e,t,Ut[e][3],Ut[e][4]),nn(t)});for(let i of[...Wa.slice(1),...Ch.values()]){let e=Eo.get(i.id),t=Ut.length;Ut.push([i.name,e.dx,e.dz,i.w/2,i.d/2]),Lr.push(i),xi.push(null),Gn(e.dx,e.dz,"\u8FDB\u5165 "+i.name,()=>Po(!0,t),2.21)}Gn(-145,-22.26,"\u8D70\u8FDB 16 \u53F7",()=>Po(!0),1.91)}function FM(i){let e=Lr[i],[t,,,n,s]=Ut[i],r=Y(Fi),o=Y(r),a=[],c=[],l=e.accent||[ft,Ke,Kt,jt,Fe][i%5];function u(d,p,_,m){a.push([d-_/2,p-m/2,d+_/2,p+m/2])}let h=e.type!=="flat"&&e.type!=="salon";I(o,pe,0,-.14,0,n*2+.41,.34,s*2+.41,.12);for(let d=0;d<18;d++)L(o,h?et:e.tatami?13745528:Fe,0,.046,(d+.5)*s/9-s,n*2,.043,s/9-.018,h?"paving":"wood");for(let d=0;d<4;d++){let p=d*Oe/2,_=d%2?n:s,m=d%2?s:n,x=Y(r,-ce(p)*(_+.09),0,-$e(p)*(_+.09),p);c.push({o:x,x:-ce(p),z:-$e(p)}),I(x,d===0?kt(l,.96):q,0,1.68,0,2*m+.27,3.38,.187,.078,"plaster");for(let y of[.21,3.22])L(x,pe,0,y,.13,m*2,.18,.16,"wood");d===2?Yh(x,0,.14,l,"\u51FA"):d!==3?qh(x,0,1.97,.22,m*1.19,1.77,l,2):i>12&&an(x,e.name,0,2.26,.27,m*1.51,.76),nn(x)}function f(d,p,_){I(o,ke,d,1.21,p,1.71,2.34,.58,.063,"wood"),u(d,p,1.75,.7);for(let m=0;m<4;m++){let x=.29+m*.55;L(o,Fe,d,x,p+.15,1.72,.084,.57,"wood");for(let y=-3;y<=3;y++){let S=gn([lt,q,ie,qt,Be]);_?L(o,S,d+y*.219,x+.19,p+.23,.184,.3+Dn()*.16,.36):Z(o,S,d+y*.22,x+.23,p+.23,.187,.39,.74)}}}if(i>=24){let[d,p]=wM(o,e,n,s,u,f);jp(r,e,i,d,p),u(d,p,.55,.51)}else if(h){let d=e.id==="cargo",p=e.goods,_=e.id==="office",m=e.id==="library";I(o,l,0,.62,-1.21,n*1.26,1.13,1.05,.12,"wood"),u(0,-1.21,n*1.28,1.11),I(o,q,0,1.21,-1.21,n*1.31,.13,1.11),an(o,e.name,0,.75,-.63,n*1.14,.54);for(let x of[-1,1]){if(d){for(let y=0;y<3;y++)I(o,Fe,x*(n-1),.57+y,0,1.32,.94,1.63),L(o,q,x*(n-1),.57+y,.81,.18,.94,.062);u(x*(n-1),0,1.32,1.63)}else f(x*(n-1.03),-s+.61,m||_||e.id==="print");if(p)for(let y=1;y<=5;y++)ue(o,y%2?Fe:et,y*x*.31,1.45,-1.13,.34,.31,.48);else _||e.id==="print"?(I(o,Ce,x*1.34,1.72,-1.36,1.25,.87,.173),L(o,ft,x*1.34,1.75,-1.27,1.18,.69,.03)):e.id==="clinic"&&(I(o,q,x*2.91,.66,.72,1.11,1.17,2.65,.13),I(o,qt,x*2.91,1.23,.84,1.11,.16,1.71),u(x*2.91,.72,1.11,2.65))}(m||p)&&(Z(o,pe,n-1.12,.5,1.34,1.46,.86),u(n-1.12,1.34,1.47,1.47)),jp(r,e,i,0,-2.18),u(0,-2.18,.5,.5)}else{let d=e.double?2.02:1.34,p=-n+d/2+.28,_=-s+1.83;if(e.type==="salon"||e.id==="US")I(o,l,p,.48,_,1.36,.88,2.81,.28,"felt"),I(o,l,p-.51,.94,_,.48,1.02,2.72,.19),u(p,_,1.47,2.81);else{for(let x=0;x<=(e.bunk?1:0);x++){let y=(e.tatami?.18:.43)+x*1.34;I(o,ke,p,y,_,d,.21,2.63,.088,"wood"),I(o,l,p,y+.21,_+.12,d,.29,2.23,.14,"felt"),I(o,wt,p,y+.23,_-.92,d*.83,.22,.59,.11)}if(e.bunk)for(let x of[-1,1])for(let y of[-1,1])Z(o,pe,p+x*d*.49,1,_+y*1.27,.11,2.1);u(p,_,d,2.66)}n>2.4&&f(n-1.16,-s+.61,e.books||e.id==="court");let m=e.tatami?.34:.74;I(o,pe,n-.79,m,.01,1.22,.143,1.84,.086,"wood"),u(n-.79,0,1.22,1.84);for(let x of[-1,1])L(o,pe,n-.79,m/2,x*.74,.91,m,.11),Z(o,wt,n-.77,m+.21,x*.41,.26,.25);L(o,l,0,.08,s*.42,1.53,.02,1.12,"felt"),e.id==="strand"&&Z(o,ie,n-.56,m+.42,0,.42,.72,.79)}xn(o,-n+.55,.09,s-.66,.87),i<24&&WM(o,e,n,s,l,u),AM(o,e.id,n,s),Um(i,o,n,s),Vi(o,0,2.91,-.68,.51),nn(o),xi[i]={o:r,walls:c,blocks:a}}function OM(i){let e=Lr[i],t=[];e.goods&&t.push(["\u4E70 "+e.goods+" \xB7 "+e.cost+" C",()=>bd(e.goods,e.cost,e.open,e.end)]),e.id==="shop"&&(t.push(["\u5E97\u91CC\u7684\u5176\u4ED6\u4E1C\u897F",()=>al("\u65E9\u5B89\u4FBF\u5229\u5E97",5,23,["\u82B1\u79CD",2],["\u65E7\u753B\u62A5",7])]),g.item.\u5305\u88F9&&t.push(["\u4EA4\u5305\u88F9 +18 C",()=>{g.wallet[g.id]+=18,Sn("\u5305\u88F9",-1),De("\u5DF2\u7B7E\u6536 \xB7 18 C")}])),e.action&&t.push([e.action,()=>{if(e.id==="cargo"){g.item.\u5305\u88F9=1;let r=Eo.get("shop");bo("\u65E9\u5B89\u4FBF\u5229\u5E97",r.dx,r.dz)}e.id==="office"&&(Ms(.5),g.wallet[g.id]+=14);let s={library:"\u4E24\u5CB8\u4E4B\u95F4",clinic:"\u968F\u8EAB\u6025\u6551\u5305",print:"\u5CB8\u7EBF\u660E\u4FE1\u7247"}[e.id];s&&Sn(s),De(s||e.action),Un("work")}]),e.id==="print"&&t.push(["\u53C2\u52A0\u5F81\u5370",gM],["\u5370\u660E\u4FE1\u7247",zm]),t.length||t.push(["\u5750\u4E0B\u6765\u6B47\u4E00\u4F1A\u513F",()=>{Un("sit",3),Ms(.25)}]);let n=e.goods&&(g.time<e.open||g.time>=e.end);Ot(e.name,(e.goods?(n?"\u5DF2\u6253\u70CA \xB7 ":"\u8425\u4E1A\u4E2D \xB7 ")+e.open+"\u2013"+e.end+" \u65F6<p>":"")+e.text.replace("\u6309 P","\u6309 U"),(n?[]:t).concat(TM(i,e)))}var Lf="",Km=new ai(320,192),BM=new ls({map:Km.texture});function jm(){if(!g.inRoom){Lf="";return}let i=g.roomId,e=[i,Math.floor(g.time),g.weather].join("/");if(e===Lf)return;Lf=e;let[,t,n,s]=Ut[i],r=Hs.find(c=>c.dx===t&&c.dz===n);if(!r)return;let o=rl.find(c=>c.z<-.9).o;if(!o.userData.pane){let c=i===0?1.61:1.16*s-.14;ot(o,Xh,BM,i===0?-.499:0,i===0?1.97:1.95,i===0?.367:i<4?.305:.43,c,i===0?1.32:1.68,1);for(let l of[-1,1])L(o,q,(i===0?-.499:0)+c*.25*l,1.95,i===0?.385:i<4?.322:.45,.05,1.48,.04);o.userData.pane=!0}let a=new Xn(67,5/3,.12,106);$t(a,t,_n(t,n)+2.1,n),a.lookAt(t+ce(r.rot)*6,_n(t,n)+1.68,n+$e(r.rot)*6),sn.visible=!0,Fi.visible=!1,Im(t,n,2,0,!0),ti.setRenderTarget(Km),ti.render(mn,a),ti.setRenderTarget(null),Fi.visible=!0,sn.visible=!1,ni=!0}var jh=[["\u534A\u9875\u706F\u706B",6,"\u9694\u58C1\u8981\u65E9\u7761\uFF0C\u591C\u8BFB\u7684\u4EBA\u5374\u53EA\u6709\u4E0B\u73ED\u540E\u624D\u6709\u7A7A\u3002\u65E7\u4E66\u5C4B\u6700\u540E\u8FD9\u4EFD\u79DF\u7EA6\uFF0C\u600E\u4E48\u7EED\uFF1F",["\u5408\u5F00\u65E9\u8BFB\u684C","\u79FB\u5230\u5DF7\u53E3\u81EA\u53D6"],["\u65E9\u4E0A\u516D\u65F6\u6211\u6765\u5F00\u95E8\u3002\u4E66\u684C\u591A\u4E86\u4E00\u5F20\uFF0C\u591C\u91CC\u5012\u80FD\u65E9\u70B9\u628A\u706F\u5173\u4E86\u3002","\u81EA\u53D6\u7BEE\u9489\u597D\u4E86\u3002\u98CE\u5927\u7684\u591C\u91CC\uFF0C\u9EBB\u70E6\u6700\u540E\u4E00\u4E2A\u8BFB\u8005\u76D6\u597D\u76D6\u5B50\u3002"],"\u6728\u523B\u4E66\u7B7E"],["\u65E7\u8F68\u6700\u540E\u4E00\u73ED",0,"\u5E08\u5085\u7684\u7EC7\u673A\u4E0D\u518D\u63A5\u5355\u4E86\uFF0C\u5F92\u5F1F\u60F3\u628A\u58F0\u97F3\u7559\u4E0B\u6765\u3002\u6709\u4EBA\u8BF4\uFF0C\u8FD8\u4E0D\u5982\u628A\u4F4D\u7F6E\u8BA9\u7ED9\u5B69\u5B50\u3002",["\u4FDD\u7559\u4E00\u67B6\u7EC7\u673A","\u529E\u4E00\u56DE\u5C0F\u753B\u5C55"],["\u5E08\u5085\u628A\u65E7\u98DE\u8F6E\u64E6\u4EAE\u4E86\uFF0C\u661F\u671F\u65E5\u4F1A\u7ED9\u5B69\u5B50\u4EEC\u6F14\u793A\u3002","\u6211\u4EEC\u628A\u7A7A\u753B\u5939\u6302\u4E0A\u4E86\uFF0C\u7B2C\u4E00\u5F20\u662F\u5C0F\u5B69\u753B\u7684\u5317\u5761\u3002"],"\u65E7\u7EB1\u952D"],["\u6A90\u4E0B\u90A3\u6EF4\u96E8",8,"\u8865\u4F1E\u53F0\u7684\u7BF7\u5E03\u6F0F\u4E86\u3002\u4FEE\u597D\u80FD\u7559\u7ED9\u9001\u8D27\u7684\u4EBA\u7B49\u96E8\uFF0C\u4E5F\u53EF\u4EE5\u66FF\u5171\u7528\u82B1\u5E8A\u5B58\u6C34\u3002\u5730\u65B9\u53EA\u591F\u4E00\u79CD\u3002",["\u642D\u4E00\u628A\u516C\u7528\u4F1E","\u63A5\u96E8\u6C34\u7ED9\u82B1\u5E8A"],["\u6211\u56DE\u6765\u518D\u665A\u4E5F\u6709\u4E2A\u5730\u65B9\u5750\u7740\u628A\u978B\u64E6\u5E72\u4E86\u3002","\u63A5\u6C34\u6876\u5DF2\u7ECF\u6EE1\u4E86\u3002\u65E9\u4E0A\u6211\u4F1A\u987A\u624B\u6D47\u82B1\uFF0C\u4E0D\u7528\u7279\u610F\u8D77\u65E9\u5566\u3002"],"\u84DD\u5E03\u5FBD\u7AE0"]];function $m(i){let[e,t,n,s,r,o]=jh[i],a=g.plots4[i];if(!a)return Ot(e,An(t)+" \xB7 "+n,s.map((c,l)=>[c,()=>{g.plots4[i]={k:l,day:g.day,by:g.id},g.memories[t].proposal=c,De("\u660E\u65E5\u6765\u770B \xB7 "+c)}]));if(!a.reply)return Ot(e,"\u5DF2\u7ECF\u7EA6\u597D\u300C"+s[a.k]+"\u300D\u3002\u7B49\u5929\u4EAE\u518D\u6765\u5427\u3002");if(!a.thanks)return Ot(e,An(t)+" \u7559\u7684\u5B57\u6761 \xB7 "+r[a.k],[["\u628A\u8FD9\u5929\u8BB0\u4E0B\u6765",()=>{Sn(o),a.thanks=!0,g.memories[t].visits++,De("\u6536\u5230 "+o)}]]);Ot(e,r[a.k]+"<p>\u7B2C "+a.day+" \u5929\uFF0C\u548C"+An(a.by)+"\u4E00\u8D77\u51B3\u5B9A\u3002</p>")}function zM(){jh.forEach(([i,e,t,n,s],r)=>{let o=g.plots4[r];o&&o.day<g.day&&!o.reply&&(o.reply=s[o.k],g.memories[e].proposal=o.reply,r===2&&o.k===1&&(g.watered=1))}),g.plots4[2]?.reply&&g.plots4[2].k===1&&(g.watered=1)}var Qm=[];function kM(){for(let[i,e]of[40,37,16].entries())for(let t of[0,1]){let n=Hs.find(a=>a.num===e),[s,r]=i===2?[-147,-50]:[n.dx+(i===0?4:6),n.dz+.41],o=Y(sn,s,_n(s,r),r);if(i===0)if(t)mi(o,0,.04,0,ie,1),mi(o,1.16,.04,0,Ke,1);else{I(o,pe,0,.76,0,2.16,.17,.96);for(let a of[-1,1])Z(o,ke,a*.79,.39,0,.17,.8);mi(o,0,.88,0,q,1)}else if(i===1)if(t)for(let a=-1;a<=1;a++)Z(o,ke,a*1.19,.71,0,.14,1.44),L(o,q,a*1.19,1.46,0,1.11,1.27,.1),ue(o,[Be,ie,lt][a+1],a*1.19,1.46,.084,.83,.83,.08);else{Jt(o,ie,0,1.01,0,.95,.111);for(let a=0;a<8;a++)at(o,pe,[0,1,0],[.95*ce(a*.79),1+.95*$e(a*.79),0],.09);I(o,pe,0,.18,0,2.31,.34,.83)}else t?(Z(o,jt,0,.57,0,.86,1.17),Z(o,ft,0,1.17,0,.8,.09,1,"water")):(Z(o,pe,0,1.23,0,.11,2.54),Z(o,Ke,0,2.44,0,3.2,.66,.08,"felt",10));nn(o),o.visible=!1,Qm.push({a:o,i,k:t})}}function GM(){for(let{a:i,i:e,k:t}of Qm){let n=g.plots4[e];i.visible=!!n?.reply&&n.k===t}}var VM=[[12,-117,-124,"work"],[18,-117,-124,"talk"],[18,134,-40,"shop"],[13,143,35,"idle"],[12,-118,-124,"talk"],[16,-43,-110,"wave"],[10,35,-114,"talk"],[18,133,-40,"talk"],[16,-42,-110,"talk"],[10,36,-114,"idle"]];function HM(i,e){let[t,n,s,r]=VM[i];return e<t||e>t+.62?null:{x:n,y:-s+(g.rain?1.44:0),custom:r}}function WM(i,e,t,n,s,r){let o=Y(i,0,0,-n+.54),a=e.id;function c(h,f,d,p){for(let _=0;_<4;_++)I(h,[qt,q,lt,et][_],f,d+.034*_,p,.59,.029,.48,.012).rotation.y=_*.083}function l(h,f,d,p){Z(h,q,f,d+.13,p,.2,.23),Jt(h,pe,f+.108,d+.14,p,.067,.019),Z(h,ke,f,d+.249,p,.158,.01)}function u(h,f,d=.51){Z(i,pe,h,d/2,f,.36,d,.69),Z(i,s,h,d,f,.76,.16,1,"felt"),r(h,f,.68,.68)}if(["court","commons","SG","CN","US","villa","studio"].includes(a)){let h=.08,f=-n+1;I(i,Fe,h,.75,f,1.88,.13,.94,.08,"wood");for(let d of[-1,1])L(i,pe,h+d*.71,.41,f,.13,.74,.68);if(r(h,f,1.86,.94),u(h-.22,f+.93),a==="SG"||a==="CN")xn(i,h+.47,.84,f,.54),l(i,h-.4,.84,f);else if(a==="US"||a==="villa"){I(i,Ce,.16,1.29,f,1.18,.78,.15,.075),L(i,ft,.16,1.29,f+.09,1.05,.62,.035,"glass"),l(i,-.63,.84,f);for(let d=-1;d<2;d++)I(i,[lt,et,q][d+1],-t+1.08,.99,-n+1.94+d*.71,.76,.21,.59,.098,"felt")}else c(i,h-.29,.84,f),l(i,h+.56,.84,f);for(let d=-1;d<=1;d++)L(i,[q,ft,lt][d+1],t-.79,1.07+.06*d,.04+.28*d,.42,.58,.061)}if(e.bunk){for(let h=0;h<4;h++)L(i,pe,-t+1.64,.43+.34*h,-n+2.67,.083,.074,.73);for(let h=0;h<3;h++)I(i,[ft,Ke,q][h],-t+.26,1.57,.64+h*.39,.149,.64,.33,.064,"felt");I(i,Fe,-t+.22,2.17,1,.26,.14,1.33)}if(a==="JP"){for(let h=0;h<4;h++)L(i,15322763,-.86+h*.57,.088,1,.54,.059,2.32,"felt");for(let h of[-1,1])I(i,ie,h*.54,.19,1.51,.76,.16,.61,.075,"felt")}if(a==="strand"&&(u(t-1.97,.24),xn(o,-.13,.079,.28,.83),c(i,t-.75,.85,.64)),["library","shop","supper","cafe"].includes(a)){let h=t-1.12,f=1.34;if(a==="library"){c(i,h,.99,f);for(let d of[-1,1])Xf(i,-t+.44,d*1.29,r)}else l(i,h,.99,f),ue(i,Fe,h+.34,1.11,f,.33,.22,.28);if(u(h-.91,f+.51),a==="shop"&&Xf(i,-t+.39,1.32,r),a==="supper")for(let d of[-1,1])Z(i,ie,d*1.82,1.57,-1.03,.69,.54,1.12),Z(i,pe,d*1.82,1.88,-1.03,.82,.11)}if(a==="print"){I(i,pe,-t+1.43,.62,1,2,1.08,1.52,.092,"wood"),r(-t+1.43,1,2,1.52);for(let h of[-1,1])Z(i,Ce,-t+1.43,1.51,1+h*.32,.39,1.74).rotation.z=Oe/2;Jt(i,ie,-t+1.42,1.54,1.89,.67,.075),c(i,-t+1.38,1.21,1.22)}if(a==="clinic")for(let h of[-1,1]){let f=h*3.63;Z(i,ft,f,1.14,1.91,.085,2.21),I(i,wt,f,2.14,1.91,.33,.48,.19),L(i,Ke,f,2.12,2.02,.23,.13,.019)}if(a==="office"){for(let h=0;h<3;h++)u(-2+h*2,.18);xn(i,3.62,.08,1.33,1.45)}if(a==="cargo")for(let h=0;h<4;h++)L(i,Be,-3.54,.089,-1+h*1.14,.15,.016,.76)}function Xf(i,e,t,n){I(i,ke,e,1.12,t,.71,2.12,1.82,.061,"wood"),n(e,t,.76,1.82);for(let s=0;s<4;s++)for(let r=0;r<6;r++)L(i,[ie,lt,et,Ke,qt][(r+s)%5],e+.22,.33+s*.47,t-.69+r*.27,.49,.38,.21)}var ll=[["\u665A\u5E02\u6536\u644A\u4EE5\u540E",125,-31,2,"\u5B69\u5B50\u7A97\u4E0B\u53EA\u5269\u6536\u644A\u58F0\uFF0C\u6C64\u9762\u644A\u5374\u9760\u591C\u73ED\u5BA2\u7EF4\u6301\u751F\u610F\u3002","\u6536\u6389\u4E24\u5F20\u5916\u684C","\u4FDD\u7559\u591C\u5BB5\uFF0C\u6DFB\u9694\u5C4F","\u7559\u4E86\u4E00\u6761\u5B89\u9759\u7684\u56DE\u5BB6\u8DEF\uFF0C\u9646\u5C9A\u5C11\u5356\u4E86\u51E0\u7897\u9762\u3002","\u6DFB\u4E86\u6728\u9694\u5C4F\uFF0C\u591C\u73ED\u4EBA\u8FD8\u6709\u5730\u65B9\u5403\u996D\u3002",-8,6],["\u6CB3\u8FB9\u7684\u94A5\u5319",5,108,3,"\u5824\u5CB8\u4E1A\u4E3B\u5728\u8BA8\u8BBA\u95E8\u524D\u7684\u7A7A\u5730\u3002\u9662\u91CC\u60F3\u6E05\u9759\uFF0C\u6563\u6B65\u7684\u4EBA\u60F3\u770B\u6C34\u3002","\u5171\u7528\u4F11\u61A9\u89D2","\u7559\u4E0B\u79C1\u5BB6\u5EAD\u9662","\u5468\u5C91\u5206\u62C5\u4E86\u9760\u6905\u548C\u517B\u62A4\u8D39\u7528\u3002","\u5EAD\u9662\u591A\u4E86\u4E00\u6392\u76C6\u683D\uFF0C\u5CB8\u8FB9\u4ECD\u6CA1\u6709\u4F11\u606F\u7684\u5730\u65B9\u3002",-16,0],["\u65E7\u5382\u7684\u661F\u671F\u5929",-117,-125,1,"\u7248\u753B\u5E08\u60F3\u5408\u79DF\u4E00\u4E2A\u644A\u4F4D\uFF0C\u5382\u91CC\u6253\u7B97\u6309\u6574\u5929\u6536\u8D39\u3002","\u5408\u6446\u5370\u5237\u684C","\u7ED9\u65E7\u673A\u5668\u8BA9\u8DEF","\u591A\u4E86\u5370\u5237\u684C\uFF0C\u8BB8\u6E14\u6536\u5230\u7B2C\u4E00\u7B14\u644A\u4F4D\u5206\u6210\u3002","\u7559\u51FA\u68C0\u4FEE\u9053\uFF0C\u82B1\u4E86\u70B9\u94B1\u6362\u96F6\u4EF6\u3002",12,-5]];function XM(i){let[e,t,n,s,r,o,a,c,l]=ll[i],u=g.forum[i];Ot(e,u?u.settled?(u.choice?l:c)+"\u3000"+An(s)+" \u7684\u968F\u8EAB\u94B1\u53D8\u5316 "+u.amount+" C":"\u660E\u65E9\u518D\u6765\uFF0C\u5927\u5BB6\u8FD8\u5728\u5546\u91CF\u3002":r,u?[["\u8BFB\u4E00\u904D\u65E7\u8BAE\u9898",()=>De(r,6)]]:[o,a,"\u7559\u7ED9\u90BB\u5C45\u51B3\u5B9A"].map((h,f)=>[h,()=>{g.forum[i]={choice:f,day:g.day,by:g.id},De("\u7B49\u660E\u5929\u8857\u574A\u56DE\u8BDD\u3002")}]))}function qM(){ll.forEach(([i,e,t,n,s,r,o,a,c,l,u],h)=>{let f=g.forum[h];if(!f&&g.day>=h+3&&(f=g.forum[h]={choice:2,day:g.day-1,by:-1}),!f||f.settled||f.day>=g.day)return;f.choice===2&&(f.delegated=!0,f.choice=+(Ai(n,g.day)>.46));let d=f.choice?u:l;f.amount=Ft(d,-g.wallet[n]),g.wallet[n]+=f.amount,f.settled=g.day,g.memories[n].news=f.choice?c:a})}function YM(){for(let[i,[,e,t]]of ll.entries())for(let n=0;n<2;n++)xo(e+2.66,t-1.56,()=>{let s=g.forum[i];return s?.settled&&s.choice===n},s=>{if(i===0&&n)for(let r=-2;r<=2;r++)L(s,r%2?ie:qt,r*.42,.87,0,.4,1.73,.14,"wood");else if(i===1&&n||i===0&&!n)for(let r=-1;r<=1;r++)xn(s,r,.03,0,.74);else if(i===2&&n)Jt(s,Ce,0,.62,0,.56,.12),Cr(s,1,0,0,0);else{L(s,pe,0,.46,0,2.31,.19,.67,"wood");for(let r of[-1,1])L(s,ie,r*.81,.2,0,.17,.47,.57);i===2&&Cr(s,0,.56,0,0)}})}var ZM=[8,6,5,4,7,2,1,4,0,6],qf=[0,2,6,7,12,3,4,8,1,20];function JM(){let i=g.time,e=g.day*96+Math.floor(i*4),t=g.weather;if(e===g.thoughtAt&&t===g.lastSky)return;g.lastSky=t;let n=e!==g.thoughtAt;g.thoughtAt=e;for(let s=0;s<10;s++){let r=g.hearts[s],o=window.diary.days[s],a=o[0]<o[1]?i*60>=o[0]&&i*60<o[1]:i*60>=o[0]||i*60<o[1];n&&(r.food=It(1,r.food+.071),r.company=It(1,r.company+.048),r.rest=It(1,r.rest+(a?.066:.032)));let c=Ai(s,2),l=g.wallet[s]>12,u=ZM[s],h=[["\u5403\u996D",r.food+(l?.08:-.27)],["\u6B47\u811A",r.rest+(t===1?.17:0)],["\u627E"+An(u),r.company+c*.15],["\u901B\u8857",.35+Ai(e,s)*.24]];h.sort((d,p)=>p[1]-d[1]);let f=a?"\u5F53\u73ED":i<5.5||i>22.5?"\u7761\u89C9":t===1&&c<.54?"\u907F\u96E8":h[0][0];r.mood=r.rest>.84?"\u56F0\u5026":f==="\u907F\u96E8"?"\u60E6\u8BB0\u5929\u6C14":r.company>.78?"\u60F3\u89C1\u670B\u53CB":"\u81EA\u5728",r.what=f,r.place=qf[s],f.startsWith("\u627E")&&(r.place=qf[u]),n&&(f==="\u5403\u996D"&&(r.food=.08),(f==="\u6B47\u811A"||f==="\u7761\u89C9")&&(r.rest=.11),f.startsWith("\u627E")&&(r.company=.09,r.met=g.day,r.bond++,r.last="\u7B2C"+g.day+"\u5929\u60F3\u53BB\u627E"+An(u)),r.recent.push([e,f]),r.recent.length>12&&r.recent.shift())}}function KM(i,e){let t=g.hearts[i];if(!t||["\u5F53\u73ED","\u7761\u89C9"].includes(t.what)||e%1>.34)return;let[n,s]=Hi[t.place];return{x:n+(i%2?.95:-.92),y:-s-(t.what==="\u907F\u96E8"?.24:1.19),custom:t.what==="\u5403\u996D"?"sip":t.what==="\u6B47\u811A"?"read":t.what==="\u901B\u8857"?"shop":"talk"}}function jM(){let[i,e]=g.inRoom?Ut[g.roomId].slice(1):[g.x,g.z],t=[];for(let[s,[r,o,a]]of ll.entries()){let c=gt(o-i,a-e),l=g.forum[s];t.push([r+" \xB7 "+(l?.settled?"\u5DF2\u56DE\u4FE1":l?"\u5546\u8BAE\u4E2D":Math.round(c)+" m"),()=>{l||c<6?XM(s):g.inRoom||g.layer||Ye?De("\u5148\u56DE\u8857\u4E0A\uFF0C\u518D\u8DDF\u8D70\u5230\u73B0\u573A\u3002"):bo(r,o,a,!0)}])}let n=g.hearts.map((s,r)=>An(r)+"\u3000"+s.what+" \xB7 "+s.mood+(g.memories[r].news?"\u3000"+g.memories[r].news:"")).join("<br>");Ot("\u706F\u4E0B\u8BAE\u4E8B\u7C3F","\u5230\u73B0\u573A\u516D\u7C73\u5185\u518D\u51B3\u5B9A\u3002\u4E0D\u53C2\u52A0\u7684\u8BAE\u9898\u4ECE\u7B2C\u4E09\u5929\u5F00\u59CB\u9010\u4E2A\u4EA4\u7ED9\u90BB\u5C45\u3002<p>"+n+"</p>",t)}rM();$v();oM();UM();lM();hM();kM();YM();dM();var Qa="Cozy.World.5",$h=new Set,cr=bt("stage"),Yf=bt("hud"),Vn=bt("paper"),e1=()=>({...xM(),forum:{},flat5:{},hearts:kn.map((i,e)=>({what:"\u51FA\u95E8",mood:"\u81EA\u5728",place:qf[e],company:Ai(e),food:Ai(9,e),rest:.27,bond:0,recent:[]})),id:1,time:9.35,layer:0,mask:0,seen:[],goal:null,x:-145,z:-20.99,yaw:-.32,tilt:.55,zoom:10,mode:0,camLock:!1,camOutdoor:null,camIndoor:null,miniMap:!matchMedia("(pointer:coarse)").matches&&!navigator.maxTouchPoints,rain:!1,item:{},wallet:kn.map(i=>i.versions[0].balance),quality:1,eco:!0,bike:null,facing:2.68,inRoom:!1}),g=e1(),Tn=!1,el=[],_s=i=>!!i&&typeof i=="object"&&!Array.isArray(i),Xa=i=>_s(i)&&Number.isFinite(i.x)&&Number.isFinite(i.z),$i=(i,e)=>Number.isInteger(e)&&e>=0&&e<i.length;function Zf(i,e){return{mode:[0,1,2,3].includes(i?.mode)?i.mode:e.mode,yaw:Number.isFinite(i?.yaw)?i.yaw:e.yaw,tilt:Number.isFinite(i?.tilt)&&i.tilt>=-.82&&i.tilt<=1.28?i.tilt:e.tilt,zoom:Number.isFinite(i?.zoom)&&i.zoom>=7.4&&i.zoom<=23.8?i.zoom:e.zoom}}function Ih(i){let e=JSON.parse(i),t=e1(),n=(r,o)=>Array.isArray(r)&&r.length===kn.length&&r.every(o);if(!_s(e)||!$i(kn,e.id)||!$i(Ut,e.roomId)||!$i(vs,e.layer)||typeof e.inRoom!="boolean"||e.inRoom&&e.layer||!Number.isInteger(e.mask)||e.mask<0||e.mask>7||!Number.isSafeInteger(e.day)||e.day<1||!Number.isFinite(e.time)||e.time<0||e.time>=24||!Xa(e)||ae(e.x)>=(e.layer===2?257:194)||ae(e.z)>=194||![0,1,2].includes(e.quality)||!n(e.wallet,Number.isFinite)||!n(e.memories,r=>_s(r)&&[r.days,r.sent,r.gifts].every(Array.isArray))||!Array.isArray(e.visits))throw Error("\u65E0\u6548\u7684\u5C45\u6C11\u6216\u573A\u666F\u8BB0\u5F55");let s={...t,...e,...Zf(e,t)};for(let r of["vehicleCamera","rideYaw","joy","aboard","onboard"])delete s[r];if(![s.item,s.forum,s.plots4,s.flat5,s.visitedStalls].every(_s)||![s.seen,s.mail,s.photos,s.plots,s.volume].every(Array.isArray)||s.volume.length!==3||!s.volume.every(Number.isFinite)||s.plots.length!==3||!s.plots.every(Number.isFinite)||!Object.values(s.item).every(Number.isFinite)||!Object.entries(s.plots4).every(([r,o])=>$i(jh,+r)&&_s(o)&&$i(kn,o.by)&&[0,1].includes(o.k))||!Object.entries(s.forum).every(([r,o])=>$i(ll,+r)&&_s(o)&&(o.by===-1||$i(kn,o.by))&&[0,1,2].includes(o.choice))||!s.mail.every(r=>_s(r)&&$i(kn,r.i))||!n(s.hearts,r=>_s(r)&&Array.isArray(r.recent)&&$i(Hi,r.place)&&[r.food,r.company,r.rest,r.bond].every(Number.isFinite))||!Object.entries(s.flat5).every(([r,o])=>$i(Ut,+r)&&_s(o)&&Array.isArray(o.stuff)&&o.stuff.length===4&&o.stuff.every(a=>a===null||Xa(a)&&Number.isInteger(a.r))&&(!o.guest||Xa(o.guest)&&$i(kn,o.guest.id))))throw Error("\u65E0\u6548\u7684\u751F\u6D3B\u8BB0\u5F55");for(let r of["camLock","miniMap"])typeof s[r]!="boolean"&&(s[r]=t[r]);for(let r of["camOutdoor","camIndoor"])s[r]=_s(e[r])?Zf(e[r],s):null;return Number.isFinite(s.facing)||(s.facing=t.facing),Number.isFinite(s.orbit)||delete s.orbit,Xa(s.bike)||(s.bike=null),(!Xa(s.goal)||typeof s.goal.name!="string"||/[<>]/.test(s.goal.name))&&(s.goal=null),s}try{let i=localStorage.getItem(Qa);i!==null&&(g=Ih(i))}catch{}var or={x:0,y:0,run:!1,active:!1},$M,QM,Co=null,So=0,Ph=null,cl=()=>Co||g;function t1(){!g.camLock&&!Co&&(g[g.inRoom?"camIndoor":"camOutdoor"]=Zf(g,g))}function n1(i){let e=i?g.camIndoor:g.camOutdoor;!g.camLock&&e&&Object.assign(g,e),wi()}function wi(){Ph=null,Fo()}function e3(){or.x=or.y=0,or.active=or.run=!1}function Fo(){$h.clear(),e3(),$M?.()}function i1(){Ye=Co=null,ks=!1,wi()}var ui,Ct=!1,di=!1,sr=0;var s1="",Io=0,r1=0,yt=0,Jf=!1,ni=!0,_t=!1,Kf=1;var Lh=0,Rr=0,$p=0,Zn=null,jf=0,ns=[],t3={x:-143,z:-20.04},Nf=Pr(sn),Gs=vm(sn),$f=vm(sn),o1=!1;function bn(){if(!o1)try{return localStorage.setItem(Qa,JSON.stringify({...g,bike:Ct?{x:g.x,z:g.z}:g.bike})),!0}catch{return De("\u65E0\u6CD5\u5199\u5165\u5B58\u6863\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u672C\u5730\u5B58\u50A8\u3002"),!1}}function De(i,e=3.3){bt("toast").textContent=i,bt("toast").hidden=!1,r1=yt+e}function Un(i,e=1.71){s1=i,Io=yt+e}function Sd(i){wi(),ui&&ui.removeFromParent(),g.id=i,ui=Ir(mn,i,!0),ui.traverse(e=>e.castShadow=!1),Zh(ui)}function hr(){Ao.forEach((i,e)=>i.visible=!g.inRoom&&(fn||g.layer===e)),Th.visible=fn,ti.clippingPlanes=fn?[new vi(new ys(0,0,-1),48)]:[],Fi.visible=g.inRoom,RM(),ni=!0}function n3(i,e,t,n,s="idle",r=0){let o=Ir(fm,i);o.rotation.y=n,$t(o,e,.079,t),o.traverse(c=>c.castShadow=!1),Zh(o);let a={id:i,o,x:e,z:t,mode:s,route:r,until:-1};ns.push(a)}for(let i=0;i<10;i++)n3(i,0,0,0);Sd(g.id);hr();function Ti(i,e,t=.277,n=!1){if(!n&&Tm(i,e,t))return!0;if(!n&&g.upper&&ae(g.x)<12)return!1;if(!n&&!g.inRoom&&g.layer)return cM(i,e,t);if(g.inRoom&&!n){if(Ym(g.roomId,i,e,t)||ae(i)>Ut[g.roomId][3]-t||ae(e)>Ut[g.roomId][4]-t)return!1}else if(ae(i)>191.8-t||e<-191.8+t||e>167.8-t||e>67.96-t&&e<98.04+t&&ae(ae(i)-82)>5.69-t&&(!(g.mask&2)||ae(i+10)>1.85-t)||!(g.mask&1)&&ae(i+139)<2.5+t&&ae(e+39)<.21+t||ae(i-164)<17+t&&ae(e+58)<11.5+t||Uo.some(s=>!s.i&&ae(i-s.x)<1.4+t&&ae(e-s.z+1)<.69+t))return!1;for(let[s,r,o,a]of g.inRoom&&!n?xi[g.roomId].blocks:rd)if(i>s-t&&i<o+t&&e>r-t&&e<a+t)return!1;return!0}function es(i,e){if(Ti(i,e)){g.x=i,g.z=e;return}for(let t=.21;t<6;t+=.174)for(let n=0;n<wo;n+=.33)if(Ti(i+t*$e(n),e+t*ce(n)))return es(i+t*$e(n),e+t*ce(n));g.x=0,g.z=0}es(g.x,g.z);var Nn=(i,e=g)=>gt(i.x-e.x,i.z-e.z);function Po(i,e=0){Tn=!1,di=!1,g.upper=!1,Io=0,ki("door");let t=Ut[i?e:g.roomId];g.roomId=e,i&&!g.visits.includes(e)&&g.visits.push(e),t1(),g.inRoom=i,n1(i),hr(),g.facing=i?Oe:0,es(i?0:t[1],i?t[4]-.69:t[2]),De(i?t[0]+" \xB7 R \u770B\u770B\u5C4B\u91CC":"\u56DE\u5230"+ol[Ei()]),bn()}function Sn(i,e=1){g.item[i]=(g.item[i]||0)+e}function bd(i,e,t,n){if(g.time<t||g.time>=n)return De("\u5E97\u4F11 \xB7 "+t+" \u70B9\u81F3 "+n+" \u70B9\u8425\u4E1A\uFF0C\u6309 T \u8C03\u6574\u65F6\u95F4");if(g.wallet[g.id]<e)return De("\u968F\u8EAB\u7684\u94B1\u4E0D\u591F\u4E86");g.wallet[g.id]-=e,ki("shop"),Sn(i),i==="\u5357\u98CE\u5496\u5561"&&g.memories[4].visits++,Un("shop"),De(i+" \xD7 "+g.item[i]+"\u3000\u2212"+e+" C"),bn()}Gn(0,2.21,"\u56DE\u5230\u8857\u4E0A",()=>Po(!1),1.287,!0);Gn(-1.32,-.79,"\u5370\u660E\u4FE1\u7247",zm,1.51,!0);Gn(1.28,-1.15,"\u4F11\u606F",()=>Ot("\u4F11\u606F","\u660E\u65E9\u4F1A\u6536\u5230\u6765\u4FE1\u3002",[["\u7761\u5230\u660E\u65E9",Wm],["\u5348\u7761\u4E00\u5C0F\u65F6",()=>Ms(1)]]),1.32,!0);Gn(-147,-19.89,"\u6478\u6478\u67DA\u76AE",()=>{Un("wave"),Gs.happy=yt+3,Sn("\u6478\u732B"),ki("cat"),De("\u67DA\u76AE\u772F\u8D77\u773C\uFF0C\u5495\u565C\u5495\u565C\u3002")});Gn(49,26,"\u5750\u5728\u6811\u4E0B",()=>{di=!0,g.x=49,g.z=25.95,g.facing=0,Un("sit",1e4)});function a1(){return[...Fm.map(([e,t])=>({x:e,z:t})),...g.bike?[g.bike]:[]].sort((e,t)=>Nn(e)-Nn(t))[0]}function l1(){return!g.inRoom&&g.layer===0&&!g.upper&&!Ye&&!Ct&&!di&&Nn(a1())<2.322}function c1(){if(g.upper)return[{k:"E",name:"\u5347\u964D\u68AF\u4E0B\u8857",fn:()=>pd(!1,Math.sign(g.x)||1)}];if(Ct)return[{k:"F",name:"\u505C\u8F66",fn:Qp}];if(di)return[{k:"E",name:"\u8D77\u8EAB",fn:wd}];if(g.inRoom&&g.roomId)return[{k:"E",name:g.z>Ut[g.roomId][4]-1.32?"\u56DE\u5230\u8857\u4E0A":"\u770B\u770B\u5C4B\u91CC",fn:g.z>Ut[g.roomId][4]-1.32?()=>Po(!1):Hm}];let i=fM();if(Ye||g.layer!==0)return i?[{...i,k:"E"}]:[];let e=i||od.filter(n=>(g.mask&4||!n.name.includes("\u66F4\u65B0\u4F4F\u5B85"))&&n.room===g.inRoom&&Nn(n)<=n.reach).sort((n,s)=>Nn(n)-Nn(s))[0],t=e?[{...e,k:"E"}]:[];if(!g.inRoom){let n=ns.filter(s=>s.o.visible&&Nn(s.o.position)<1.86).sort((s,r)=>Nn(s.o.position)-Nn(r.o.position))[0];n&&t.push({k:e?"Q":"E",name:"\u8DDF"+An(n.id)+"\u6253\u62DB\u547C",fn:()=>yM(n)})}return l1()&&t.push({k:"F",name:"\u9A91\u4E0A\u5355\u8F66",fn:Qp}),t}var zs;function i3(i){zs={x:g.x,z:g.z};let[e,t]={24:[1.82,1.66],26:[-1.06,.33],28:[1.02,1.86]}[i]||[g.x,g.z];di=!0,g.x=e,g.z=t,g.facing=i===24?0:i===28?Oe/2:-Oe/2,Un("sit",1e4),Ms(.25),De("\u6B47\u4E86\u5341\u4E94\u5206\u949F \xB7 E \u8D77\u8EAB")}function wd(){di=!1,Io=0,g.inRoom&&zs?es(zs.x,zs.z):zs?.outdoor?(es(zs.x,zs.z),zs=null):es(49,26.87)}function Qp(){if(!Ct){if(!l1())return;let i=a1(),e=!1;for(let t of[.72,.48,.93,1.1,1.29,1.55,.25,0]){let n=i.x,s=i.z-t;if(Ti(n,s,.435)&&Nn({x:n,z:s})<2.58){g.x=n,g.z=s,e=!0;break}}if(!e)for(let t=0;t<12;t++){let n=t*Oe/6,s=g.x+.57*$e(n),r=g.z+.57*ce(n);if(Ti(s,r,.44)){g.x=s,g.z=r,e=!0;break}}if(!e)return De("\u9760\u8FD1\u8F66\u9053\u4E00\u4FA7\u518D\u8BD5")}if(Tn=!1,Ct=!Ct,sr=0,g.bike={x:g.x,z:g.z},Ct&&(So=g.yaw),g.facing=Oe+So,wi(),Ct)De("W \u52A0\u901F\u3000S \u5239\u8F66\u6216\u5012\u8F66\u3000A / D \u8F6C\u5411\u3000F \u505C\u8F66");else{let i=g.x,e=g.z;for(let t=0;t<10;t++){let n=g.facing+Oe/2+(t%2?-1:1)*Math.floor(t/2)*.72;if(Ti(i+ce(n)*.78,e+$e(n)*.78)){es(i+ce(n)*.78,e+$e(n)*.78);break}}}bn()}function s3(i){let e=M=>Number($h.has(M)),t=e("KeyD")||e("KeyA")||e("KeyW")||e("KeyS"),n=t?e("KeyD")-e("KeyA"):or.x,s=t?e("KeyW")-e("KeyS"):Ct&&ae(or.y)<.14?0:or.y,r=cl();if(r.yaw+=i*1.76*(e("ArrowLeft")-e("ArrowRight")),r.tilt=In(r.tilt+i*(e("ArrowDown")-e("ArrowUp")),-.82,1.28),Ye)return;let o=t?e("ShiftLeft")||e("ShiftRight"):or.run,a=i*(o?4.64:2.25)/(t?Ft(gt(n,s),1):1);if(Ct){let M=n*i*(1.74-.082*ae(sr));So-=M,g.camLock||(g.yaw-=M),sr=In(sr+i*(4.43*s-(s?0:Math.sign(sr)*It(3.41,ae(sr)/i))),-2.4,7.76)}let c=Ct?i*sr:s*a,l=Ct?0:n*a,u=Ct?So:g.yaw,h=l*$e(u)-c*ce(u),f=-l*ce(u)-c*$e(u);if(di&&(h=f=0),Tn)if(n||s||Ct||di||g.layer||g.inRoom)Tn=!1;else if(el.length){let[M,A]=el[0],E=gt(M-g.x,A-g.z),v=It(1,i*4.3/Ft(E,.01));h=(M-g.x)*v,f=(A-g.z)*v,v===1&&el.shift()}else Tn=!1;if(!g.inRoom&&!g.layer&&gt(h,f)>.001){let M=(wh(g.x+h,g.z+f)-wh(g.x,g.z))/gt(h,f),A=1/(1+Ft(0,M)*(Ct?2.5:1.32));Tn||(h*=A,f*=A)}let d=Ft(1,Math.ceil(gt(h,f)/.071)),p=g.x,_=g.z,m=Ct?.371:.272;for(let M=0;M<d;M++){let A=g.x+h/d;Ti(A,g.z,m)&&(!g.inRoom&&!g.layer&&!Ct&&!Tn&&(Tm(A,g.z,m)&&ae(A)<12&&(g.upper=!0),ae(A)>=12&&(g.upper=!1)),g.x=A),Ti(g.x,g.z+f/d,m)&&(g.z+=f/d)}let x=gt(g.x-p,g.z-_);if(Tn&&x<.001&&gt(h,f)>.01&&(Tn=!1,De("\u8DEF\u8FB9\u6709\u969C\u788D\uFF0C\u8BD5\u8BD5\u7ED5\u4E00\u6B65\u3002")),Uf+=x,Uf>(Ct?1.1:.82)&&!Rr&&(Uf=0,Mn(Ct?82:g.inRoom||g.z>12.8?235:146,Ct?.13:.089,Ct?.09:.172,2,"triangle",0,55)),Ct)g.facing=So+Oe,x===0&&(sr*=.65);else if(x>1e-4){let M=fi(h,f)-g.facing;g.facing+=fi(ce(M),$e(M))*It(1,i*16),Io=0}Rr=Ft(0,Rr+i*Lh),Lh=Rr?Lh-i*12:0;let y=Ct?"bike":di?"sit":Rr?"jump":yt<Io?s1:"idle",S=g.inRoom?.072:(g.layer?vs[g.layer]:wh(g.x,g.z))+.081+0;if($t(ui,g.x,S+Rr,g.z),ui.rotation.y=g.facing,ui.act(yt,x,i,y),!g.inRoom){let M=Ct?g:g.bike||t3;$t(Nf,M.x,Ct?S:.08+Xv(M.x,M.z),M.z),Ct&&(Nf.rotation.y=g.facing,Nf.spin(x))}}function r3(i){uM(i),GM(),sM(),pM(),IM(),NM();let e=yt;JM(),a3(i),m3(),c3(),f3(),(!g.item.\u6478\u732B||g.item.\u6478\u732B<2)&&$t(Gs,-147,.08,-19.89),Gs.tick(e*(Gs.happy>e?3:1)),Gs.rotation.y=2,$t($f,40+.8*ce(e),.09,103),$f.tick(e),$a.visible=!(g.mask&1),Rh.visible=!$a.visible,Eh.visible=!!(g.mask&2);let t=Eo.get("studio");if(t.empty.visible=!(g.mask&4),!g.inRoom&&!g.layer&&!Ye&&!_t){let n=Ei(),s=gi.places[n];!g.seen.includes(n)&&s.box.some(([r,o,a,c])=>r<=g.x&&a>=g.x&&o<=-g.z&&c>=-g.z)&&(g.seen.push(n),De("\u521D\u8BBF \xB7 "+s.name+"   "+g.seen.length+"/23")),g.goal&&Nn(g.goal)<2.48&&(De("\u62B5\u8FBE \xB7 "+g.goal.name),g.goal=null,ki("card"))}for(let[n,s]of cd.entries())s.rotation.x=.074*ce(e*1.77+n)}var Qf=[];function o3(i){let e=Y(fm);Z(e,ke,.251,1.376,0,.033,1.33),Z(e,[lt,ie,Be][i%3],0,2.073,0,1.54,.34,.11,"felt",10);for(let t=0;t<10;t++)ue(e,[lt,ie,Be][i%3],.651*$e(t*wo/10),1.91,.651*ce(t*wo/10),.48,.161,.476);return Uh(e),e}for(let i of ns)Qf[i.id]=o3(i.id);var Td=new Yn,Bs=new Float32Array(760*6);Td.setAttribute("position",new Mi(Bs,3));var zh=new ha(Td,new eo({color:14218239,transparent:!0,opacity:.48,depthWrite:!1}));zh.frustumCulled=!1;sn.add(zh);function a3(i){let e=yt,t=g.time,n=g.weather===1;if(n&&(g.watered=1),zh.visible=n&&!_t,zh.visible){for(let r=0;r<Bs.length;r+=6){let o=_n(g.x,g.z)+13-(r*3.77+e*12)%13;Bs[r]=Bs[r+3]=(Ye?Ye.x:g.x)+ce(r*31.223)*12,Bs[r+1]=o,Bs[r+4]=o+.36,Bs[r+2]=(Ye?Ye.z:g.z)+ce(r*8.159)*12+.14*o,Bs[r+5]=Bs[r+2]+.062}Td.attributes.position.needsUpdate=!0}for(let r of ns){let o=r.id,a=r.o;if(yt>(r.refresh||0)&&r.until<yt){let h=HM(o,t)||KM(o,t)||window.journey(o,g.mask,t*60);r.refresh=yt+(Nn(a.position)<32?.17:1.2);let f=h.x,d=-h.y;if(!Ti(f,d,.16,!0)){e:for(let p=.4;p<12;p+=.46)for(let _=0;_<wo;_+=.57)if(Ti(f+p*$e(_),d+p*ce(_),.16,!0)){f+=p*$e(_),d+=p*ce(_);break e}}r.x=f,r.z=d,r.mode=h.custom?h.custom:h.moving?"idle":h.service===0?"work":h.service===2?"shop":"idle"}let c=gt(a.position.x-r.x,a.position.z-r.z),l=It(1,c>5?1:i*7);if(c>.04){let h=fi(r.x-a.position.x,r.z-a.position.z)-a.rotation.y;a.rotation.y+=fi(ce(h),$e(h))*It(1,i*9)}$t(a,hi(a.position.x,r.x,l),.081+Do(hi(a.position.x,r.x,l),hi(a.position.z,r.z,l)),hi(a.position.z,r.z,l));let u=Nn(a.position,Ye||g);u<2.1&&(a.rotation.y=fi(g.x-a.position.x,g.z-a.position.z)),a.visible=!g.layer&&!g.inRoom&&!_t&&o!==g.id&&u<43,a.visible&&a.act(e,c*l,i,r.until>e?"wave":r.mode),Qf[o].visible=n&&a.visible,Qf[o].position.copy(a.position)}u3(i);let s=Gs.position;if(Gs.position.y||$t(Gs,-147,.08,-19.89),!g.inRoom&&g.item.\u6478\u732B>=2&&Nn(s)<4.6&&!Ct){let r=Nn(s),o=fi(g.x-s.x,g.z-s.z),a=s.x+ce(o)*i,c=s.z+$e(o)*i;r>1&&Ti(a,c,.14)&&(s.x=a,s.z=c),Gs.rotation.y=o;let l=od.find(u=>u.name==="\u6478\u6478\u67DA\u76AE");l.x=s.x,l.z=s.z}$f.visible=t>6&&t<20&&!n}var hn,kh=[],Nh,Df,em=0,tm=0,nm=-1,Uf=0,Ff=0;function l3(){if(hn){hn.state==="suspended"&&hn.resume();return}hn=new AudioContext,Nh=hn.createGain(),Df=hn.createAnalyser(),Nh.connect(Df),Df.connect(hn.destination),kh=g.volume.map(()=>{let s=hn.createGain();return s.connect(Nh),s});let i=hn.createBuffer(1,hn.sampleRate*3,hn.sampleRate),e=i.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;let t=hn.createBufferSource(),n=hn.createBiquadFilter();t.buffer=i,t.loop=!0,t.connect(n),n.connect(kh[0]),t.start(),hn.wind=n,Gh()}function Gh(){hn&&(Nh.gain.value=g.mute||document.hidden?0:.45,kh.forEach((i,e)=>i.gain.value=g.volume[e]/100))}function Mn(i,e=.17,t=.18,n=2,s="sine",r=0,o=i){if(!hn||g.mute||!g.volume[n])return;let a=hn.createOscillator(),c=hn.createGain(),l=hn.currentTime+r;a.type=s,a.frequency.value=i,a.frequency.exponentialRampToValueAtTime(o,l+e),c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(t,l+.009),c.gain.exponentialRampToValueAtTime(1e-4,l+e),a.connect(c),c.connect(kh[n]),a.start(l),a.stop(l+e+.02)}function ki(i){if(i==="cat"){Mn(650,.33,.21,2,"triangle",0,411);return}let e={door:189,bell:1221,shop:784,chat:447,card:533}[i]||654;Mn(e,.192,.26,2,"triangle"),Mn(1.5*e,.32,.17,2,"sine",.09)}function c3(){if(!hn)return;let i=hn.currentTime,e=g.inRoom?99:gt(g.x-md.position.x,g.z),t=1/(1+e*.086);if(hn.wind.frequency.setTargetAtTime(g.inRoom?79:g.weather===1?2944:g.z>65&&g.z<102?978:Ye?620:260+ce(i)*54,i,.25),nm!==Ka&&(nm=Ka,Ka>=0&&e<29&&(Mn(885,.512,.52*t,0),Mn(660,.73,.4*t,0,"sine",.24))),i>em){if(em=i+1.82+Math.random()*2.7,Ye||g.layer||[0,2,11].includes(Ei()))Mn(Ye?.code==="M1"?49:85,.93,.11,0,"triangle",0,64),Mn(132,.15,.07,0,"triangle",.36,82);else if(!g.inRoom&&!Ye)if([1,6,12].includes(Ei()))for(let n=0;n<4;n++)Mn(206+n*41,.191,.051,0,"triangle",n*.141,166);else for(let n=0;n<3;n++)Mn(g.time>19?3370:1750,.12,.052,0,"sine",n*.161,g.time>19?3120:2410)}if(i>tm){let n=[0,7,12,14,16,7,4,2,0,4,11,7,-3,2,4,7],s=n[Ff++%16];tm=i+(Ff%4===0?2.4:.84),Mn((g.time>=18?174.61:196)*2**(s/12),1.88,.36,1),Ff%4===1&&Mn(98,2.44,.29,1,"triangle")}}for(let i of["pointerdown","keydown"])addEventListener(i,l3,{capture:!0});document.addEventListener("visibilitychange",Gh);function Ad(){Bo("\u58F0\u97F3\u4E0E\u8DDD\u79BB",["\u5DF7\u5B50\u91CC\u7684\u98CE\u548C\u96E8","\u97F3\u4E50","\u811A\u6B65\u4E0E\u52A8\u4F5C"].map((i,e)=>"<p>"+i+' <input aria-label="'+i+'" data-v="'+e+'" type="range" value="'+g.volume[e]+'"></p>').join("")+'<button id="mute">'+(g.mute?"\u6062\u590D\u58F0\u97F3":"\u5168\u90E8\u9759\u97F3")+"</button>"),Vn.querySelectorAll("[data-v]").forEach(i=>i.oninput=()=>{g.volume[+i.dataset.v]=+i.value,Gh(),bn()}),bt("mute").onclick=()=>{g.mute=!g.mute,Gh(),Ad()}}var h3=[[-149,-21],[-157,-21],[-145,-48],[-142,32],[-162,-92],[-25,-9],[21,-7],[-53,-9],[-21,-44],[48,-45],[-50,25],[42,13],[46,50],[22,63],[-52,52],[42,-91],[61,-115],[-51,-112],[122,-88],[123,-30],[125,-28],[129,-31],[112,-36],[136,-31],[110,34],[120,35],[150,36],[119,47],[131,146],[-140,146],[-130,131],[105,130],[20,102],[21,146],[15,41,1],[9,43,2],[-2,44,2],[-5,36,1],[-9,43,2],[13,16],[-11,18]],Ui=Array.from({length:13},(i,e)=>{let t=Ir(mn,(e*7+1)%10);return Zh(t),t});function u3(i){let e=0,t=Ye||g;if(!g.inRoom&&!g.layer&&!_t){for(let[n,[s,r]]of Hi.entries())if(!(!gd(n)||gt(s-t.x,r-t.z)>25||e>Ui.length-2))for(let o of[-1,1]){let a=Ui[e++],c=s+.83*o,l=r+.49+(g.rain?-.68:.13*ce(yt));if(!Ti(c,l,.15,!0)){a.visible=!1;continue}a.visible=!0,$t(a,c,.09+Do(c,l),l),a.rotation.y=-o*1.57,a.act(yt,0,i,o*ce(yt*1.5)>0?"talk":n%3?"work":"wave")}}e=g3(i,e),e=p3(i,e);for(let[n,s,r=0]of h3){if((g.time<5||g.time>22.6)&&n%4!==0||r!==g.layer||g.inRoom||_t||gt(n-t.x,s-t.z)>30||e>=Ui.length)continue;let o=Ui[e++],a=yt*.63+n;$t(o,n+ce(a)*1.6,vs[r]+.09+(r?0:_n(n+ce(a)*1.6,s)),s),o.rotation.y=$e(a)>0?1.44:-1.46,o.visible=(r!==0||Ti(o.position.x,s,.18,!0))&&gt(g.x-o.position.x,g.z-s)>.72,o.act(yt,ae($e(a))*i,i,e%2?"talk":"idle")}for(;e<Ui.length;e++)Ui[e].visible=!1}var im=0;function f3(){if(!hn||yt<im)return;im=yt+1.48;let i=Ye||g;if(g.inRoom){[17,18,20,21,22,23].includes(g.roomId)&&Mn(360,.16,.05,0,"triangle",.17,210);return}for(let n of zi)if(n.layer===g.layer&&n.open){let s=gt(i.x-n.x,i.z-n.z);if(s<36){let r={M1:55,B2:77,T1:123,F1:98}[n.code];Mn(n.wait?2*r:r,1.42,.11/(1+s*.25),0,"triangle",0,n.wait?r:r*1.2)}}let e=Ei(i.x,i.z);if(e>=14&&g.time>6&&g.time<21){let n=[311,392,740,587,220,165,466,523,659][e-14];Mn(n,.16,.028,0,e%2?"sine":"triangle",.07,n*.94),gd(e)&&Mn(n*1.5,.24,.026,0,"sine",.31)}let t=[0,2,11].includes(e)?112:[6,12,20,17].includes(e)?298:e===7?523:ae(i.z-83)<30?175:0;if(t&&g.time<22)for(let n=0;n<3;n++)Mn(t*(1+.04*n),.21,.039,0,"sine",n*.22,t*.76)}var d3=[[-153,-21,10,0,6,21,"carry"],[-112,-128,8,0,8,21,"read"],[114,-30,12,0,6,23,"sip"],[120,-29,11,0,17,24,"carry"],[131,35,12,0,7,21,"phone"],[-132,-91,12,0,6,20,"carry"],[-10,-144,18,0,6,20,"wave"],[-124,111,6,0,4,24,"sweep"],[19,66,5,0,6,22,"phone"],[23,37,5,0,6,22,"phone"],[1,44,-9,0,5,24,"read",2],[10,44,7,0,6,23,"phone",2],[-144,-38,0,8,6,20,"sweep"],[3,105,8,0,6,22,"sip"],[123,37,6,0,6,23,"phone"],...[[123,36],[23,36],[19,4],[123,4],[-52,4],[3,44,2]].flatMap(([i,e,t])=>[7,17].flatMap(n=>[-1,1].map(s=>[i+1.9*s,e,1.37*s,0,n,n+2.45,s<0?"phone":"read",t]))),...Hi.map(([i,e,t,n,s,r,o],a)=>[i-2,e+.82,4,0,r,o,["shop","wave","read","sweep","sip","phone","carry"][a%7]])],ed=0,sm=0;function p3(i,e){if(ed=0,g.inRoom||_t)return e;let t=Ye||g;for(let[n,[s,r,o,a,c,l,u,h=0]]of d3.entries()){if(h!==g.layer||g.time<c||g.time>=l||gt(t.x-s,t.z-r)>28||e>=Ui.length)continue;let f=(yt*(.83+.38*Ai(n))+n*2.86)%28,d=In(f/9,0,1)-In((f-14)/9,0,1),p=f<9||f>14&&f<23,_=s+o*d,m=r+a*d+(g.weather===1&&!h?-.48:0);if(!h&&!Ti(_,m,.23,!0)||gt(g.x-_,g.z-m)<.69)continue;let x=Ui[e++];$t(x,_,.08+(h?vs[h]:Do(_,m)),m),x.rotation.y=fi(o,a)+(f<11.5?0:Oe),x.visible=!0,x.act(yt+n,p?i*gt(o,a)/9:0,i,p?"idle":u),ed++}return e}function m3(){if(!hn||yt<sm)return;sm=yt+4.6+1.76*ce(yt*.4);let i=(Ye||g).x,e=(Ye||g).z,t=g.time;if(g.inRoom){[17,18,26,28].includes(g.roomId)&&t>6&&t<20&&(Mn(1191,.23,.023,0),Mn(1685,.16,.012,0,"sine",.13));return}if(!g.layer)for(let[n,s,r,o]of[[125,-31,336,.03],[-130,-88,131,.034],[23,69,190,.022],[-49,24,2210,.015]]){let a=Ft(0,1-gt(i-n,e-s)/34)*o;a&&t>5&&t<22&&(Mn(r,.21,a,0,"sine",0,r*1.21),Mn(r*1.33,.27,a*.72,0,"triangle",.27,r*.9))}}function g3(i,e){if(g.inRoom||_t||Ye)return e;let t=g.time,n=t>=7&&t<9.5||t>=17&&t<19.5;for(let s of zi){if(!s.open||s.layer!==g.layer||!s.wait||s.code==="F1"||gt(s.x-g.x,s.z-g.z)>23)continue;let r=Bh(s,s.index);if(r[2])for(let o=0;o<(n?4:2)&&e<Ui.length;o++){let a=o%2,c=(6-s.wait-.66*Math.floor(o/2)-2.21*a)/1.86;if(c<0||c>1)continue;let l=a?1-c:c,u=Math.sign(r[3]-r[1]),h=s.x+(o<2?1:-1)*l*1.53,f=s.z+u*(1.31+l*1.83);if(gt(h-g.x,f-g.z)<.63)continue;let d=Ui[e++];$t(d,h,vs[s.layer]+(s.layer?.08:_n(h,f)+.081+.65*(1-l)**5),f),d.rotation.y=fi(o<2?1.53:-1.53,u*1.83)+Oe*a,d.visible=!0,d.act(yt+o,1.28*i,i,"idle")}}return e}var rm=-999,bh=-1;function Ed(){let i=innerWidth,e=innerHeight;if(i<1||e<1)return;bh=g.quality,ti.setPixelRatio(It(devicePixelRatio,[.84,1.05,1.45][bh],[1024,1480,2112][bh]/i)),ti.setSize(i,e,!1),pn.aspect=i/e,pn.updateProjectionMatrix();let t=[1024,2048,2048][bh];un.shadow.mapSize.x!==t&&(un.shadow.mapSize.set(t,t),un.shadow.map?.dispose(),un.shadow.map=null),ni=!0}function h1(){Sm.value=g.time;let i=g.time,e=(i-6)*Oe/12,t=In((ce(e)+.19)*3.04,0,1),n=In(1-ae(ce(e))/.569,0,1),s=g.rain,r=g.inRoom;un.color.set(16772557).lerp(kt(16750944),n).lerp(kt(8427489),1-t),Ar.color.set(13295103).lerp(kt(16768437),n*.46).lerp(kt(7900371),1-t),Ar.groundColor.set(15314835).lerp(kt(8937892),1-t),un.intensity=r?g.curtain?.42:1.25:(s?.81:2.36)*(.4+.6*t),Ar.intensity=r?g.light?1.94:.81:1.53+t*.179,nd.intensity=r?.42:.26+t*.21,zf.value=1-t+t*n*.52,mm.value=s?1:0,mn.fog.density=fn?.0021:r?.022:_t||Zn?.eye[1]>20?55e-5:cl().mode===1?.006:.012,ud.visible=!1;for(let o of Hv)o.material.opacity=zf.value*.86;for(let o of Fh)o.color.set(t<.65?16764251:16772272);if(mn.background.set(r?15980464:s?11783120:12245718).lerp(kt(16234389),n*.61).lerp(kt(2835052),1-t),(g.layer||fn)&&(mn.background.set(3492185),Ar.intensity=1.89,un.intensity=fn?1.72:.91),!r&&!g.layer&&!fn){let o=g.weather===3?.37:g.weather===4?.54:g.weather===1?.24:0;mn.background.lerp(kt(11648452),o),un.intensity*=1-o,Ar.intensity*=.97+o*.17,g.weather===4&&(mn.fog.density*=2.3);let a=In(1-ae(i-5.42)/.94,0,1);mn.background.lerp(kt(7374772),a*.83),Ar.color.lerp(kt(9019367),a*.64)}if(mn.fog.color.copy(mn.background),!r&&!_t&&gt(un.target.position.x-(Ye||g).x,un.target.position.z-(Ye||g).z)>12&&(ni=!0),ni||ae(rm-i)>.1){rm=i,un.position.set(r?3:-32*$e(e),r?7:18+32*Ft(ce(e),0),r?4:23);let o=r||_t?0:(Ye||g).x,a=r||_t?0:(Ye||g).z;un.position.x+=o,un.position.z+=a,un.target.position.set(o,r?0:g.layer?vs[g.layer]:_n(o,a),a);let c=r?6.4:36;Object.assign(un.shadow.camera,{left:-c,right:c,top:c,bottom:-c}),un.shadow.camera.updateProjectionMatrix(),un.shadow.normalBias=r?.008:.026,ti.shadowMap.needsUpdate=!0,ni=!1}}var rr=new ys,Rd=g.yaw;function om(i,e,t,n){let s=ce(t),r=$e(t);for(let o of Hs){let a=i-o.x,c=e-o.z;if(ae(a)>22+o.w/2||ae(c)>22+o.d/2||a*s+c*r>=0||o.k==="site"&&!(g.mask&4))continue;let l=$e(o.rot),u=ce(o.rot),h=Ft(ae(a*l-c*u)-o.w/2,ae(a*u+c*l)-o.d/2);if(h>=3.5)continue;let f=Di(3.5-h,0,3.25);n.distance=It(n.distance,12-4*f),n.tilt=Ft(n.tilt,.47+.38*f)}}function u1(i=0){let e=g.inRoom,t=cl(),n=t.mode,s=n===3&&!_t;ui.visible=!s&&!Ye;let r=t.yaw,o=In(t.tilt,.18,1.25),a=t.zoom,c=34,l=.86;n===1&&(c=13,a*=2.6,o=Ft(.65,o)),n===2&&(a=3.33*t.zoom/10,c=55,o=In(o*.45,.147,.619),l=1.21),e&&!s&&(o=Ft(.496,o),a=n===1?26.9*t.zoom/10:n===2?3.24*t.zoom/10:Ft(6.65,t.zoom*.634),c=n===1?13:44),e||(l+=g.layer?vs[g.layer]:wh(g.x,g.z)),Ct&&!s&&(a*=1.19);let u=!Zn&&!_t&&!fn&&pn.aspect<1?In((1-pn.aspect)/.54,0,1):0;!s&&!Ye&&(c+=u*(e?[5,3,6][n]:[18,7,10][n]),a*=1+u*(e?.035:[.09,.04,.12][n])),_t&&(a=Ft(646,826/pn.aspect),c=34,r=g.orbit??.21,o=.821,l=1);let h=_t?0:g.x,f=_t?0:g.z;e&&!s&&n!==2&&(a*=Ut[g.roomId][3]**.68/1.9**.68,h*=.18,f*=.132,l=1.11),s&&(l=ui.position.y+(Ct?1.69:1.397),a=.003,o=t.tilt,c=67+u*(e?6:9)),Ye&&!_t&&(h=Ye.x,f=Ye.z,l=vs[g.layer]+1.6+(g.layer?0:_n(h,f)),a=1.9*t.zoom,o=In(t.tilt,.24,1.19),s=!1,c=44+u*8),Ye&&ks&&(s=!0,a=.002,o=In(t.tilt-.22,-.45,.54),l=vs[g.layer]+Ye.root.position.y+1.98,r=t.yaw+Ye.root.rotation.y,c=81),fn&&(h=0,f=42,l=-4,r=.14,o=.145,a=106,c=37);let d=!s&&!Ye&&!Zn&&!_t&&!fn,p=i>0&&d&&Ph?.mode===n?Ph:null,_={distance:a,tilt:-1/0},m=d&&!e&&!g.layer&&n===0;if(m&&om(h,f,r,_),p){let A=1-Math.exp(-i*16);h=hi(p.x,h,A),f=hi(p.z,f,A),l=hi(p.h,l,A);let E=r-p.a;r=p.a+fi(ce(E),$e(E))*A,o=hi(p.b,o,A),m&&om(h,f,r,_),a=It(_.distance,hi(p.d,_.distance,1-Math.exp(-i*6)))}else a=_.distance;o=Ft(o,_.tilt),Ph=d?{mode:n,x:h,z:f,h:l,a:r,b:o,d:a}:null;let x=a*ce(o);$t(pn,h+ce(r)*a*$e(o),l+x,f+$e(r)*a*$e(o)),rr.set(h,l,f),s&&rr.set(h-ce(r)*$e(o)*4,l-4*ce(o),f-$e(r)*$e(o)*4),Zn&&(pn.position.fromArray(Zn.eye),rr.fromArray(Zn.look),c=Zn.fov,ui.visible=Zn.hero!==!1),pn.fov!==c&&(pn.fov=c,pn.updateProjectionMatrix()),Rd=r,pn.lookAt(rr),Zn&&(h=rr.x,f=rr.z,l=rr.y);let y=pn.position.x-h,S=pn.position.z-f;x=pn.position.y-l,dm.value.set(h,l,f,s||g.inRoom||_t||fn||Zn||Ye||g.layer?0:1),id.value=g.season||0,Im(h,f,l,x,s);let M=Eo.get("studio");g.mask&4||(M.o.visible=!1,M.trim&&(M.trim.visible=!1)),wm.visible=!0;for(let A of _m){let E=In(((A.x-h)*y+(A.z-f)*S)/(y*y+S*S+.01),.01,1),v=!s&&!e&&!Zn&&!_t&&gt(h+E*y-A.x,f+E*S-A.z)<A.h*.41&&l+x*E>A.a.position.y+A.h*.29&&l+x*E<A.a.position.y+A.h*1.13;gt(A.x-h,A.z-f)>77&&!_t&&!Zn&&(v=!0),A.a.visible===v&&(A.a.visible=!v,ni=!0)}for(let A of rl){let E=s||pn.position.x*A.x+pn.position.z*A.z<1.88;!_t&&!e&&gt(A.x-h,A.z-f)>73&&(E=!1),E!==A.o.visible&&(A.o.visible=E,ni=!0)}}window.addEventListener("resize",Ed);Ed();var Of=0,am=0,lm=0;function f1(i){if(requestAnimationFrame(f1),Vn.open||document.hidden)return;let e=g.eco?1e3/30:1e3/60;if(i-Of<e-1.8)return;Of=i-In(i-Of-e,-1,e*.66);let t=It(.08,Ft(.001,(i-am)/1e3));am=i,yt+=t,pm.value=yt,Jf||Ms(t*Kf/60),!_t&&!fn&&s3(t),r3(t),u1(t),hl(),jm(),h1(),Dv(),yt-lm>.139&&(lm=yt,Oo()),yt-$p>12&&(bn(),$p=yt),ti.render(mn,pn),jf++,nl&&M3(),jf===2&&(bt("splash").hidden=!0)}function x3(){if(g.inRoom||g.layer||g.upper)return;let i=g;try{g={...i,inRoom:!0,roomId:0,x:0,z:1.62,mode:0,tilt:.72},hr(),u1(0),jm(),h1(),ti.render(mn,pn)}finally{g=i,wi(),hr(),ni=!0}}var d1=["\u659C\u4FEF\u8DDF\u968F","\u8FDC\u7126\u4FEF\u89C6","\u8FD1\u8EAB\u8DDF\u968F","\u7B2C\u4E00\u4EBA\u79F0"];function Cd(){let i=Math.floor(g.time*60);return"\u7B2C"+g.day+"\u5929  "+[Math.floor(i/60),i%60].map(e=>String(e).padStart(2,"0")).join(":")}function p1(){return g.inRoom&&(g.roomId===0||g.roomId!==4&&Kh[g.roomId]===g.id)}function _3(i,e){let t=String(g.camLock);i.getAttribute("aria-pressed")!==t&&i.setAttribute("aria-pressed",t);let n=g.camLock?"\u5DF2\u9501\u5B9A":"\u9501\u89C6\u89D2";e.textContent!==n&&(e.textContent=n)}var m1=[...bt("dock").querySelectorAll("[data-shortcut]")];function y3(i){for(let e of["keydown","keyup"])window.dispatchEvent(new KeyboardEvent(e,{code:i,bubbles:!0,cancelable:!0}))}for(let i of m1)i.onclick=()=>y3("Key"+i.dataset.shortcut);function v3(){for(let i of m1){let e=i.dataset.shortcut,t=Ye?e==="V"||e==="E":fn?e==="P":e==="I"?p1():e==="R"?g.inRoom:e!=="E";if(i.hidden===t&&(i.hidden=!t),e==="V"){let n=Ye?"\u8F66\u7A97":"\u89C6\u89D2";i.firstElementChild.textContent!==n&&(i.firstElementChild.textContent=n)}e==="K"&&_3(i,i.firstElementChild)}}function Oo(){bt("who").textContent=(g.inRoom?Ut[g.roomId][0]:fn?"\u8054\u5408\u5256\u9762":g.layer?Am[g.layer]:_t?"\u5168\u57CE\u603B\u89C8":ol[Ei()])+" \xB7 "+kn[g.id].name,bt("clock").textContent=(g.weather===1?"\u2602":g.time<6||g.time>18?"\u263E":"\u2600")+"\u3000"+Cd(),bt("purse").innerHTML="<i>C</i> "+g.wallet[g.id],bt("energy").textContent=g.eco?"\u8282\u80FD 30":"\u6D41\u7545 60",v3(),QM?.(),hl(),bt("toast").hidden=yt>r1;let i=bt("prompt");if(i.innerHTML=_t?"<kbd>M</kbd>\u56DE\u5230\u8857\u4E0A\u3000\xB7\u3000\u62D6\u52A8\u7ED5\u884C":c1().map(e=>"<kbd>"+e.k+"</kbd>"+e.name).join("\u3000"),fn&&(i.innerHTML="X  \u56DE\u5230\u8857\u9053 \xB7 \u8DEF\u9762 / \u7BA1\u7EBF / \u7AD9\u5385 \u22125.6 m / \u7AD9\u53F0 \u221211.15 m"),!i.innerHTML&&g.layer===1&&(i.innerHTML="M1 \xB7 \u7AD9\u5385\u4E2D\u90E8\u4E0B\u7AD9\u53F0\u3000\u4E24\u7AEF\u5317\u4FA7\u56DE\u5730\u9762"),!i.innerHTML&&g.layer===2&&(i.innerHTML=g.x>190?"\u4E1C\u90CA\u6298\u8FD4\u7AD9 \xB7 \u4E2D\u592E\u9EC4\u7EBF\u5019\u8F66":"\u4E2D\u592E\u9EC4\u7EBF\u4E58\u8F66 \xB7 \u4E1C\u4FA7\u7535\u68AF\u56DE\u7AD9\u5385"),g.layer===0&&!i.innerHTML&&g.goal&&!g.inRoom){let e=g.goal,t=fi(e.x-g.x,g.z-e.z)+Rd;i.innerHTML='<span style="display:inline-block;transform:rotate('+t+'rad)">\u2191</span>\u3000'+e.name+" \xB7 "+Math.round(Nn(e))+" m"}i.hidden=!i.innerHTML}function cm(){let i=g.inRoom;i&&t1(),i1(),di=Ct=!1,Io=0,g.bike=null,g.roomId=0,g.inRoom=!1,i&&n1(!1),g.facing=2.66,fn=_t=Tn=!1,g.goal=null,g.upper=!1,g.layer=0,es(-145,-20.99),hr(),bn(),De("\u56DE\u5230 16 \u53F7\u95E8\u524D")}function Oi(){Vn.close(),Fo(),bn(),Oo()}function Bo(i,e){Fo(),bn(),Vn.innerHTML='<button id="done">\u56DE\u53BB\u3000\xD7</button><small>\u4EBA\u95F4\u70DF\u706B\u3000/\u3000YUZU LANE V</small><h2>'+i+"</h2>"+e,Vn.open||Vn.showModal(),bt("done").onclick=Oi}function ar(i,e,t,n=-1){return'<div class="row">'+i.map((s,r)=>'<button class="'+(n===r?"on":"")+'" data-set="'+e+'" data-id="'+r+'">'+s+"</button>").join("")+"</div>"}function lr(i,e){Vn.querySelectorAll('[data-set="'+i+'"]').forEach(t=>t.onclick=()=>e(Number(t.dataset.id)))}function g1(){Bo("\u8FD9\u4E00\u523B\u7684\u5149","<p>\u8857\u4E0A\u7684\u949F\u73B0\u5728\u662F "+Cd()+"\u3002\u9009\u53D6\u65F6\u523B\u4F1A\u7559\u5728\u539F\u5730\uFF0C\u5546\u5E97\u8DDF\u968F\u8425\u4E1A\u65F6\u95F4\u3002</p>"+ar(["\u6E05\u6668 06:30","\u4E0A\u5348 09:20","\u65E5\u95F4 14:00","\u9EC4\u660F 17:55","\u84DD\u591C 20:15"],"hr")+"<h3>\u5B63\u8282 \xB7 \u9ED8\u8BA4\u6BCF\u4E03\u5929\u6362\u5B63</h3>"+ar(["\u76DB\u590F","\u6625\u82B1","\u79CB\u8272","\u51AC\u9752","\u968F\u65E5\u5386"],"season",null,g.holdSeason?g.season:4)+"<h3>\u5929\u6C14\u548C\u65F6\u95F4</h3>"+ar(["\u6674\u6717","\u5C0F\u96E8","\u96E8\u540E","\u591A\u4E91","\u8584\u96FE"],"rain",null,g.weather)+"<br>"+ar(["\u6682\u505C\u65F6\u95F4","\u5E38\u901F","\u5341\u500D\u901F","\u516D\u5341\u500D\u901F"],"rate",null,[0,1,10,60].indexOf(Jf?0:Kf))),lr("hr",i=>{g.time=[6.5,9.3334,14,17.917,20.25][i],ni=!0,Oi()}),lr("season",i=>{g.holdSeason=i!==4,g.season=g.holdSeason?i:[0,2,3,1][Math.floor((g.day-1)/7)%4],ni=!0,Oi()}),lr("rain",i=>{g.weather=i,g.rain=i===1||i===2,Oi()}),lr("rate",i=>{Jf=i===0,Kf=[1,1,10,60][i],Oi()})}function x1(i){wi(),g.mode=i,g.tilt=[.55,.686,.39,.075][i],_t=!1,De(d1[i]),Oi()}function tl(){Bo("\u6B47\u4E00\u4F1A\u513F","<p>WASD \u8D70\u8DEF\uFF0CShift \u8DD1\uFF0C\u7A7A\u683C\u8DF3\u3002\u62D6\u52A8\u753B\u9762\u6216\u7528\u65B9\u5411\u952E\u8F6C\u52A8\uFF0C\u6EDA\u8F6E\u7F29\u653E\u3002K \u9501\u89C6\u89D2\uFF0CV \u6362\u89C6\u89D2\u3002Y \u706F\u4E0B\u8BAE\u4E8B\uFF0CI \u5C4B\u5185\u5E03\u7F6E\uFF0C\u6309 E \u4E92\u52A8\uFF0CF \u501F\u8FD8\u8F66\uFF0C\u9A91\u8F66\u65F6 W \u52A0\u901F\u3001S \u5239\u8F66\u3001A D \u8F6C\u5411\u3002</p>"+(Ye?"":ar(d1,"view",null,g.mode)+'<div class="row" style="margin-top:8px"><button id="lockCam" class="'+(g.camLock?"on":"")+'">'+(g.camLock?"\u5DF2\u9501\u5B9A\u89C6\u89D2 \xB7 \u70B9\u51FB\u89E3\u9501 (K)":"\u9501\u5B9A\u5F53\u524D\u89C6\u89D2 (K)")+"</button></div>")+"<h3>\u753B\u8D28</h3>"+ar(["\u4F4E","\u4E2D","\u9AD8"],"q",null,g.quality)+"<br>"+ar(["\u8282\u80FD 30 FPS","\u6D41\u7545 60 FPS"],"fps",null,g.eco?0:1)+'<h3>\u4ECE\u54EA\u513F\u5F00\u59CB</h3><p>\u4ECE\u5E8A\u8FB9\u8D70\u5230\u5370\u5237\u684C\uFF0C\u5370\u597D\u5361\u7247\u540E\u6295\u8FDB\u95E8\u4E1C\u7684\u7EA2\u90AE\u7B52\u3002J \u8857\u574A\uFF0CB \u968F\u8EAB\u888B\uFF0CR \u770B\u770B\u5C4B\u91CC\uFF0CT \u5929\u6C14\uFF0CG \u6325\u624B\u6216\u8F66\u94C3\uFF0CH \u51C0\u5C4F\uFF0CP \u4E0B\u8F7D\u7167\u7247\u3002</p><div class="row"><button id="slots5">\u4FDD\u5B58\u4E0E\u56DE\u8BFB</button><button id="nav">N \u6563\u6B65\u5730\u56FE</button><button id="audio">L \u58F0\u97F3</button><button id="return">\u56DE\u5BB6</button><button id="again">\u56DE\u5230\u5DF7\u53E3</button><button id="research">U \u57CE\u5E02\u7814\u7A76</button></div><p>\u5728\u7AD9\u724C\u65C1\u6309 E \u4E0A\u4E0B\u8F66\u3002X \u5256\u9762\uFF0CN \u6807\u8BB0\u6CBF\u9014\u76EE\u6807\u3002\u25C6 \u4E3A\u53EF\u8FDB\u5165\u5BA4\u5185\u3002</p>'),bt("slots5").onclick=DM,bt("nav").onclick=Wh,bt("research").onclick=()=>Lo(Ei()),bt("audio").onclick=Ad,bt("return").onclick=()=>{Oi(),cm(),Po(!0)},lr("view",x1),bt("lockCam")&&(bt("lockCam").onclick=()=>{g.camLock=!g.camLock,De(g.camLock?"\u5DF2\u9501\u5B9A\u89C6\u89D2 \xB7 \u65B9\u5411\u952E\u5FAE\u8C03":"\u5DF2\u89E3\u9501\u89C6\u89D2"),bn(),Oo(),tl()}),lr("q",i=>{g.quality=i,Ed(),tl()}),lr("fps",i=>{g.eco=!i,tl()}),bt("again").onclick=()=>{_t=!1,cm(),Oi()}}function _1(){Bm()}function td(){if(fn||g.layer)return De("\u5148\u56DE\u5230\u5730\u9762");if(Ye)return De("\u5148\u4E0B\u8F66\u518D\u770B\u5730\u56FE");if(g.inRoom)return De("\u5148\u8D70\u51FA\u5BA4\u5185\uFF0C\u518D\u770B\u5168\u666F");_t=!_t,wi(),ni=!0,Oo()}bt("menu").onclick=tl;bt("book").onclick=()=>_1();bt("purse").onclick=()=>Ro();bt("clock").onclick=g1;bt("map").onclick=td;bt("energy").onclick=()=>{g.eco=!g.eco,bn(),Oo()};Vn.addEventListener("cancel",i=>{i.preventDefault(),Oi()});addEventListener("keydown",i=>{if(Vn.open){["KeyY","KeyI","KeyU","KeyJ","KeyT","KeyB","KeyL","KeyN","KeyR"].includes(i.code)&&Oi();return}if(!i.repeat){if(i.code==="KeyI")return Jm();if(i.code==="KeyY")return jM();if(i.code==="Escape"){i.preventDefault(),fn?(wi(),fn=!1,hr()):_t?td():tl();return}if(i.code==="KeyU")return Lo(g.inRoom?Ei(Ut[g.roomId][1],Ut[g.roomId][2]):Ei((Ye||g).x,(Ye||g).z));if(i.code==="KeyX"&&!g.inRoom&&!Ye&&!_t){fn=!fn,wi(),hr();return}if(i.code==="KeyH"){Yf.hidden=!Yf.hidden,hl();return}if(fn){i.code==="KeyP"&&(nl=!0);return}if(i.code==="KeyK"&&!Ye){g.camLock=!g.camLock,De(g.camLock?"\u5DF2\u9501\u5B9A\u89C6\u89D2 \xB7 \u65B9\u5411\u952E\u5FAE\u8C03":"\u5DF2\u89E3\u9501\u89C6\u89D2"),bn(),Oo();return}i.code==="KeyM"&&td(),i.code==="KeyT"&&g1(),i.code==="KeyJ"&&_1(),Ye&&i.code==="KeyV"&&(ks=!ks,Co.yaw=ks?2.03:g.yaw,Co.tilt=ks?.28:.51,wi()),!Ye&&i.code==="KeyV"&&x1((g.mode+1)%4),i.code==="KeyP"&&_t&&(nl=!0),_t&&i.code==="KeyN"&&Wh(),_t&&i.code==="KeyB"&&Ro(),!(_t||Vn.open)&&(i.code==="KeyR"&&g.inRoom&&(di&&wd(),Hm()),i.code==="KeyB"&&Ro(),i.code==="KeyG"&&(Ct?ki("bell"):Un("wave",2.35)),i.code==="KeyP"&&(nl=!0),i.code==="KeyN"&&Wh(),i.code==="KeyL"&&Ad(),!di&&!Ct&&i.code==="Space"&&!Rr&&(Lh=3.84,i.preventDefault()),["KeyE","KeyF","KeyQ"].includes(i.code)&&c1().find(e=>e.k===i.code.slice(3))?.fn(),/^(Key[WASD]|ShiftLeft|ShiftRight|Arrow(Left|Right|Up|Down))$/.test(i.code)&&$h.add(i.code))}});addEventListener("keyup",i=>$h.delete(i.code));addEventListener("blur",()=>{Fo(),bn()});document.addEventListener("visibilitychange",Fo);addEventListener("pagehide",()=>{Fo(),bn()});cr.onpointerdown=i=>{cr.setPointerCapture(i.pointerId),document.activeElement?.blur()};cr.onpointermove=i=>{if(!cr.hasPointerCapture(i.pointerId)||!i.buttons)return;if(_t){g.orbit=(g.orbit??.434)-i.movementX*.007;return}let e=cl(),t=e.mode===3||ks;(!g.camLock||t)&&(e.yaw-=i.movementX*.006),i.movementY&&(e.tilt=In(e.tilt+i.movementY*(t?.004:-.004),t?-.82:.2,1.235))};cr.onwheel=i=>{let e=cl();e.zoom=In(e.zoom+i.deltaY*.015,7.4,23.8),i.preventDefault()};window.lane={get state(){return{...structuredClone(g),onboard:ks,altitude:ui.position.y,audio:hn?.state,aboard:Ye?.code||!1,loads:Em,dropsLOD:Rm,near:Hs.filter(i=>i.trim).length,stops:zi.map(i=>[i.code,i.index,i.wait,i.x,i.z]),auto:Tn,halt:Ka,trainX:md.position.x,people:ns.map(i=>[i.id,i.o.position.x,i.o.position.z,i.mode]),actors5:Number(ui.visible)+(g.inRoom?+!!ci?.visible+yd.filter(i=>i.k===g.roomId).reduce((i,e)=>i+Number(e.host.visible)+Number(e.client.visible),0):Ui.filter(i=>i.visible).length+ns.filter(i=>i.o.visible).length),pass5:ed,tiles5:[...yo.values()].filter(i=>i.p.visible).length,steps:jf,ride:Ct,rideYaw:So,seat:di,vista:_t,elapsed:yt,tri:ti.info.render.triangles,calls:ti.info.render.calls,geometry:ti.info.memory.geometries,textures:ti.info.memory.textures,draw:[cr.width,cr.height],eye:pn.position.toArray(),look:rr.toArray(),fov:pn.fov}}};x3();requestAnimationFrame(f1);var nl=!1;function M3(){nl=!1;let i=(g.inRoom?Ut[g.roomId][0]:ol[Ei((Ye||g).x,(Ye||g).z)])+"-"+g.day+"-"+Date.now();cr.toBlob(e=>{if(!e)return De("\u6682\u672A\u80FD\u4FDD\u5B58");let t=document.createElement("a");t.href=URL.createObjectURL(e),t.download="\u67DA\u706F\u91CC-"+i+".png",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3),g.photos.push(i),bn(),De("\u7167\u7247\u5DF2\u4EA4\u7ED9\u6D4F\u89C8\u5668\u4FDD\u5B58")})}var y1=["\u957F\u8DE8\u5E93\u623F\u548C\u77ED\u9A73\u8F66\u5171\u4EAB\u4E00\u5757\u786C\u5730\u3002\u591C\u73ED\u4ECE\u5DF7\u91CC\u8FC7\u6765\uFF0C\u5728\u5206\u62E3\u4ED3\u9886\u4E00\u5355\uFF0C\u9001\u5230\u65E9\u5B89\u4FBF\u5229\u5E97\u3002","\u5DF7\u53E3\u7684\u65E9\u9910\u548C\u591C\u73ED\u5728\u516D\u70B9\u76F8\u9047\u3002\u95E8\u724C\u4E0A\u697C\u662F\u79DF\u5C4B\uFF0C\u80CC\u540E\u7684\u5C0F\u56ED\u7531\u6574\u6761\u8857\u5171\u7528\u3002\u5317\u95E8\u80FD\u4E0D\u80FD\u5E38\u5F00\uFF1F","\u8001\u94C1\u8DEF\u65C1\u4FDD\u7559\u4E86\u7EC7\u673A\u3001\u952F\u6728\u95F4\u548C\u9676\u7A91\u3002\u5E26\u4E00\u5F20\u81EA\u5370\u7684\u660E\u4FE1\u7247\u53BB\u7248\u753B\u5BA4\uFF0C\u770B\u770B\u4ECA\u5929\u5F81\u4EC0\u4E48\u7A3F\u3002","\u677F\u697C\u4E4B\u95F4\u7559\u4E0B\u63A5\u9001\u5B69\u5B50\u7684\u7A7A\u573A\u3002\u4E24\u5C45\u5BA4\u91CC\uFF0C\u5907\u8BFE\u684C\u5230\u4E86\u665A\u996D\u65F6\u95F4\u8FD8\u8981\u817E\u7ED9\u5B69\u5B50\u3002","\u5171\u7528\u5EAD\u9662\u628A\u5C0F\u5B66\u3001\u4F4F\u5B85\u548C\u56FE\u4E66\u9986\u63A5\u5728\u4E00\u8D77\u3002\u8FD1\u5904\u5C31\u6709\u4E66\uFF0C\u590D\u8BCA\u5374\u8981\u8FC7\u6CB3\u3002","\u659C\u6392\u5854\u697C\u628A\u9633\u5149\u8BA9\u7ED9\u4E2D\u592E\u7EFF\u5730\u3002\u5927\u5802\u3001\u5171\u4EAB\u5DE5\u4F4D\u4E0E\u9910\u5385\u5728\u4E0A\u73ED\u65F6\u95F4\u6700\u5FD9\u3002","\u98DF\u7269\u3001\u65E7\u7269\u3001\u4E0D\u540C\u8BED\u8A00\u7684\u62DB\u724C\u5728\u68DA\u4E0B\u76F8\u9047\u3002\u66F4\u65B0\u540E\u9646\u5C9A\u80FD\u4F4F\u56DE\u644A\u4F4D\u65C1\u8FB9\uFF0C\u4EE3\u4EF7\u662F\u66F4\u9AD8\u7684\u623F\u79DF\u3002","\u5929\u6865\u8FDE\u7740\u4E24\u5EA7\u5854\u697C\uFF0C\u5730\u9762\u6709\u9152\u5E97\u548C\u77ED\u73ED\u3002\u6E05\u6668\u5230\u5C97\u7684\u4FDD\u6D01\u73ED\u957F\u8981\u4ECE\u8239\u5DE5\u91CC\u51FA\u53D1\u3002","\u5DE5\u88C5\u6309\u73ED\u6B21\u6536\u597D\uFF0C\u4E24\u5F20\u5E8A\u53EA\u9694\u4E00\u628A\u6905\u5B50\u3002\u6CBF\u5824\u8D70\uFF0C\u9694\u58C1\u662F\u5E26\u6CF3\u6C60\u7684\u72EC\u95E8\u4F4F\u5B85\u3002","\u516D\u4E2A\u6CF3\u6C60\u548C\u4E00\u6392\u72EC\u4EAB\u6C34\u9762\u7684\u5EAD\u9662\u3002\u6253\u5F00\u6B65\u6865\uFF0C\u770B\u770B\u54EA\u4E9B\u4F4F\u6237\u7684\u901A\u52E4\u8FD8\u9700\u8981\u7ED5\u884C\u3002","\u5C42\u5C42\u667E\u6652\u7684\u51FA\u79DF\u623F\u4E0E\u5BF9\u5CB8\u7684\u529E\u516C\u697C\u9694\u6C34\u76F8\u671B\u3002\u4F4F\u5F97\u8FD1\u4E0D\u4EE3\u8868\u8D70\u5F97\u8FD1\u3002","\u4FEE\u7406\u94FA\u548C\u5E06\u5E03\u884C\u63A5\u7740\u7801\u5934\u7684\u8BA2\u5355\u3002\u5357\u5CB8\u4E0D\u662F\u4E00\u6761\u7EAF\u7CB9\u7684\u4F11\u95F2\u5E26\u3002","\u5E97\u94FA\u697C\u4E0A\u8FD8\u6709\u65E9\u73ED\u4EBA\u7684\u5BB6\u3002\u8BD5\u7740\u5728\u5F00\u8239\u4EE5\u524D\u4ECE\u7530\u79BE\u5BB6\u53BB\u5317\u5CB8\u3002","\u516C\u5171\u8BCA\u6240\u4E0E\u9605\u89C8\u5BA4\u76F8\u90BB\uFF0C\u5317\u90E8\u5C45\u6C11\u590D\u8BCA\u65F6\u5374\u9700\u8981\u8DE8\u6CB3\u3002","\u65E9\u996D\u644A\u5728\u95E8\u5C97\u5916\uFF0C\u9001\u9910\u3001\u53D6\u4EF6\u548C\u667E\u6652\u5171\u7528\u540C\u4E00\u7247\u9662\u843D\u3002","\u524D\u5ECA\u3001\u5145\u7535\u8F66\u9053\u4E0E\u8349\u576A\u5360\u636E\u8857\u89D2\uFF0C\u5C4B\u540E\u7684\u5149\u4F0F\u548C\u8F66\u5E93\u670D\u52A1\u540C\u4E00\u6237\u4EBA\u5BB6\u3002","\u76C6\u683D\u3001\u7384\u5173\u4E0E\u552E\u8D27\u673A\u6324\u5728\u7535\u7EBF\u6746\u65C1\u7684\u7A84\u7F1D\u91CC\u3002\u5367\u5BA4\u6CBF\u8FDB\u6DF1\u5C55\u5F00\u3002","\u6298\u9876\u4E0E\u9AD8\u7A97\u4E0B\uFF0C\u82B1\u5E97\u548C\u9732\u53F0\u628A\u5BB6\u95E8\u53E3\u53D8\u6210\u4E86\u8DEF\u4EBA\u7684\u505C\u7559\u5904\u3002","\u70DF\u56F1\u548C\u51F8\u7A97\u7EF4\u6301\u8FDE\u7EED\u7684\u8857\u5899\uFF0C\u524D\u9662\u548C\u4E0D\u540C\u989C\u8272\u7684\u95E8\u628A\u6BCF\u5BB6\u5206\u5F00\u3002","\u7A84\u5C71\u5899\u671D\u5411\u6162\u884C\u9053\uFF0C\u80CC\u9762\u7D27\u9760\u62A4\u5CB8\u3002\u4ECE\u53F0\u9636\u53BB\u770B\u6E21\u8239\u3002","\u697C\u4E0B\u53EF\u7A7F\u884C\u7684\u67F1\u5ECA\u662F\u90BB\u5C45\u7684\u5BA2\u5385\uFF0C\u98DF\u9601\u548C\u82B1\u623F\u4E0D\u6015\u9635\u96E8\u3002","\u5207\u89D2\u8BA9\u51FA\u6B65\u884C\u8F6C\u89D2\uFF0C\u5916\u5708\u7684\u767E\u53F6\u7A97\u548C\u5185\u9662\u7684\u906E\u9634\u6811\u5404\u81EA\u7F13\u548C\u65E5\u6652\u3002","\u6728\u677F\u3001\u5C4B\u9762\u5149\u4F0F\u3001\u5171\u8015\u7566\u548C\u5730\u5E93\u5355\u8F66\u628A\u65E5\u5E38\u51FA\u884C\u4E0E\u79CD\u690D\u653E\u5728\u4E00\u8D77\u3002"],hm=[["\u4E5D\u79CD\u95E8\u524D",[14,15,16,17,18,19,20,21,22]],["\u79DF\u5C4B\u5230\u91D1\u878D\u6E2F",[10,6,7]],["\u7801\u5934\u4E0E\u5EAD\u9662",[0,8,9,19]],["\u5DE5\u5382\u518D\u751F",[11,0,2]],["\u706F\u706B\u4E0E\u591C\u73ED",[1,6,12]],["\u516C\u5171\u751F\u6D3B",[3,4,13]],["\u9AD8\u5904\u4E0E\u4F4E\u5904",[5,1,8,9]]];function S3(i){let e=385,t=e*361,n=new Int32Array(t).fill(-1),s=new Int32Array(t),r=0,o=1,a=(_,m)=>Math.round(_)+192+e*(Math.round(m)+192),c=_=>_%e-192,l=_=>Math.floor(_/e)-192,u=a(g.x,g.z),h=u,f=1/0;s[0]=u,n[u]=u;let d=b3();for(;r<o;){let _=s[r++],m=c(_),x=l(_),y=gt(i.x-m,i.z-x);if(y<f&&(h=_,f=y,y<.81))break;for(let S of[1,-1,e,-e]){let M=_+S;n[M]===-1&&!d[M]&&(n[M]=_,s[o++]=M)}}let p=[];for(;h!==u;)p.push([c(h),l(h)]),h=n[h];return p.reverse()}var Bf;function b3(){if(Bf?.mask===g.mask)return Bf;let i=new Uint8Array(385*361),e=([t,n,s,r],o=.36)=>{for(let a=Ft(-192,Math.ceil(n-o));a<=It(168,r+o);a++)i.fill(1,(a+192)*385+192+Ft(-192,Math.ceil(t-o)),(a+192)*385+193+It(192,Math.floor(s+o)))};for(let t of rd)e(t);for(let t of Uo)t.i||e([t.x-1.4,t.z-1.76,t.x+1.4,t.z-.3]);for(let t of[[-192,-192,-192,168],[192,-192,192,168],[-192,-192,192,-192],[-192,168,192,168],[147,-69.5,181,-46.5],[-192,68,-87.6,98],[87.6,68,192,98],[-76.4,68,g.mask&2?-11.8:76.4,98]])e(t);return g.mask&2&&e([-8.2,68,76.4,98]),g.mask&1||e([-141.5,-39.21,-136.5,-38.79]),i.mask=g.mask,Bf=i}function bo(i,e,t,n=!1){g.upper&&pd(!1,Math.sign(g.x)||1),g.goal={name:i,x:e,z:t},Tn=n&&!g.layer&&!g.inRoom&&!Ct&&!Ye&&!fn&&!_t,el=Tn?S3(g.goal):[],De(Tn?"\u8DDF\u8D70\u4E2D \xB7 WASD \u53EF\u63A5\u624B":"\u5DF2\u6807\u8BB0 "+i)}var w3=gi.places.flatMap((i,e)=>i.box.map(([t,n,s,r])=>({place:i,i:e,x:t,z:-r,w:s-t,h:r-n}))),v1='<rect x="-192" y="-192" width="384" height="360" rx="13" fill="#ffebc7"/><path d="M-192 83H192" stroke="#74bbca" stroke-width="30"/>'+gi.roads.map(([i,e,t,n])=>`<path stroke="#beb6a3" stroke-width="7" d="M${i} ${-e}L${t} ${-n}"/>`).join("");function M1(i){return w3.map(({place:e,i:t,x:n,z:s,w:r,h:o})=>{let a=`<rect x="${n}" y="${s}" width="${r}" height="${o}" rx="3" fill="#${e.color}" opacity="${i&&g.seen.includes(t)?.89:.56}"/>`;return i?`<g data-go="${i(e.name,e.entry[0],-e.entry[1])}">${a}<text x="${n+r/2}" y="${s+o/2+2}">${r<25?e.id:e.name}</text></g>`:a}).join("")}function S1(i,e){return i.stops.filter(([t,,n])=>n&&ae(t)<=192).map(([t,,n,s])=>`<circle ${e?`data-go="${i.layer?e("M1  \u6F6E\u95E8  Quay",26.5,32):e(_d(i,n,s),t,s)}"`:""} cx="${t}" cy="${s}" r="${e?2.8:5}" fill="white" stroke="#244e48" stroke-width="${e?1:2}"/>`).join("")}function b1(){let i=g.goal;i&&!(g.mask&4)&&Ut.some(([e,t,n],s)=>Lr[s]?.policyC&&(i.name===e||i.x===t&&i.z===n))&&(g.goal=null,el=[],Tn=!1)}b1();var Vh=bt("minimap"),Hh=bt("miniOpen"),Dh=bt("miniToggle");Hh.innerHTML=`<svg viewBox="-196 -196 392 368" aria-hidden="true">
  <g id="miniBase">${v1}${M1()}</g>
  <g id="miniPolicy" stroke-linecap="round">
    <path id="miniGate" d="M-146 -39h14" stroke-width="7"/>
    <path id="miniBridge" d="M-10 67v32" stroke="#fff7cd" stroke-width="7"/>
  </g>
  <g id="miniStops">${zi.map(i=>S1(i)).join("")}</g>
  <g id="miniHomes" fill="#ffca43" stroke="#815120" stroke-width="1.8">
    ${Ut.map(([,i,e],t)=>`<circle data-home="${t}" cx="${i}" cy="${e}" r="4.4"/>`).join("")}
  </g>
  <g id="miniPeople" fill="#245e58" stroke="#ffffec" stroke-width="1.8">
    ${ns.map(i=>`<circle r="5"><title>${An(i.id)}</title></circle>`).join("")}
  </g>
  <g id="miniGoal" fill="#a33566" stroke="white" stroke-width="3">
    <circle r="10" fill="none" stroke="#a33566" stroke-width="5"/>
    <path d="M0 -13L10 9L0 5L-10 9Z"/>
  </g>
  <g id="miniPlayer">
    <path d="M0 0L-27 -41Q0 -57 27 -41Z" fill="#d4432f" fill-opacity=".45" stroke="#fff4dc" stroke-width="2"/>
    <circle r="9" fill="#d4432f" stroke="#fff" stroke-width="4"/>
  </g>
</svg>`;var T3=[...bt("miniPeople").children],qa=-1;function xs(i,e,t){i.getAttribute(e)!==String(t)&&i.setAttribute(e,t)}function hl(){let i=g.inRoom||!!g.layer||_t||fn||Yf.hidden||!!Zn;if(Vh.hidden!==i&&(Vh.hidden=i),i)return;Hh.hidden===g.miniMap&&(Hh.hidden=!g.miniMap),xs(Dh,"aria-expanded",g.miniMap);let e=g.miniMap?"\u6536\u8D77\u5730\u56FE":"\u5C0F\u5730\u56FE";if(Dh.textContent!==e&&(Dh.textContent=e),!g.miniMap)return;qa!==g.mask&&(qa=g.mask,xs(bt("miniGate"),"stroke",qa&1?"#268868":"#aa4832"),xs(bt("miniBridge"),"display",qa&2?"inline":"none"),xs(bt("miniHomes").children[7],"display",qa&4?"inline":"none"));let t=(l,u)=>`translate(${l.toFixed(2)} ${u.toFixed(2)})`;for(let l of ns){let{x:u,z:h}=l.o.position;xs(T3[l.id],"transform",t(u,h))}let{x:n,z:s}=Ye||g;xs(bt("miniPlayer"),"transform",t(n,s)+` rotate(${-Rd*180/Oe})`);let r=g.goal,o=bt("miniGoal");if(xs(o,"display",r?"inline":"none"),!r)return;let a=ae(r.x)>192||r.z<-192||r.z>168;xs(o.firstElementChild,"display",a?"none":"inline"),xs(o.lastElementChild,"display",a?"inline":"none");let c=fi(r.x-n,s-r.z)*180/Oe;xs(o,"transform",a?t(In(r.x,-180,180),In(r.z,-180,156))+` rotate(${c})`:t(r.x,r.z))}for(let i of["pointerdown","pointerup","click"])Vh.addEventListener(i,e=>e.stopPropagation());Vh.addEventListener("keydown",i=>{(i.code==="Space"||i.code==="Enter")&&i.stopPropagation()});Hh.onclick=Wh;Dh.onclick=()=>{g.miniMap=!g.miniMap,hl(),bn()};function Wh(){let i=Ye?.x??(g.inRoom?Ut[g.roomId][1]:g.x),e=Ye?.z??(g.inRoom?Ut[g.roomId][2]:g.z),t=[],n=g.goal,s=(c,l,u)=>(t.push([c,l,u]),t.length-1),r=(c,l,u)=>'<button data-go="'+s(c,l,u)+'">'+c+"</button>",o='<svg viewBox="-196 -196 392 368" class="atlas">'+v1+M1(s);for(let[c,l]of zi.entries())o+='<path fill="none" stroke="'+["#228476","#e78443","#436284","#913a66"][c]+'" stroke-width="2.3" d="'+["M-148 0H170","M174 40H23V44H174","M19 70L42 96","M-32 48H32"][c]+'"/>',o+=S1(l,s);let a=Ut.map(([c,l,u],h)=>Lr[h]?.policyC&&!(g.mask&4)?"":(o+='<circle data-go="'+s(c,l,u)+'" cx="'+l+'" cy="'+u+'" r="2.3" fill="#ffce53" stroke="#61473c"/>',r(c,l,u))).join("");n&&(o+='<circle cx="'+n.x+'" cy="'+n.z+'" r="6" fill="none" stroke="#af3134" stroke-width="2"/>'),o+='<circle cx="'+i+'" cy="'+e+'" r="4" fill="#e44c37" stroke="white" stroke-width="1.8"/></svg>',Bo("\u4EBA\u95F4\u70DF\u706B\u3000"+g.seen.length+" / 23","<p>"+ol[Ei(i,e)]+"\u3000\xB7\u3000\u7EA2\u70B9\u662F\u4F60\uFF0C\u767D\u70B9\u662F\u8F66\u7AD9\uFF0C\u91D1\u70B9\u53EF\u5165\u5185\u3002\u9009\u5730\u70B9\u540E\u53EF\u8DDF\u8D70\u3002"+(n?"\u76EE\u6807\u3000"+n.name:"")+"</p>"+o+"<details><summary>\u8857\u574A\u5C0F\u4E8B \xB7 "+Object.keys(g.visitedStalls).length+' / 23</summary><div class="tiles">'+Hi.map(([c,l,u])=>r(u,c,l)).join("")+'</div></details><h3>\u9AD8\u4F4E\u8857</h3><div class="tiles">'+r("\u6652\u84DD\u5ECA\u897F\u9636",-13,-148)+r("\u6652\u84DD\u5ECA\u4E1C\u68AF",4,-151)+r("\u65E7\u8F68\u9AD8\u53F0",-160,-155)+'</div><h3>\u7535\u8F66 \xB7 \u5DF4\u58EB \xB7 \u6E21\u8239 \xB7 \u5730\u4E0B</h3><div class="tiles">'+zi.map(c=>c.layer?"":c.stops.filter(l=>l[2]).map(l=>r(_d(c,l[2],l[3]),l[0],l[3])).join("")).join("")+Uo.filter(c=>!c.i).map(c=>r(c.label,c.x,c.z)).join("")+'</div><h3>\u95E8\u724C\u548C\u65E5\u5E38</h3><div class="tiles">'+a+r("\u4E95\u5DF7\u82B1\u5E8A",-145,-49)+r("\u7EA2\u90AE\u7B52",-141,-22)+r("\u67DA\u5B50\u6811",-145,-54)+r("\u8857\u8FB9\u82B1\u644A",40,-10)+r("\u591C\u5E02",125,-31)+r("\u6478\u6478\u67DA\u76AE",-147,-20)+r("\u5750\u5728\u6811\u4E0B",49,26)+r("\u897F\u57E0 \xB7 \u8239\u5DE5\u7076",-146,38)+'</div><h3>\u6563\u6B65\u7B7E</h3><div class="tiles">'+hm.map(([c],l)=>'<button data-tour="'+l+'">'+c+"</button>").join("")+'</div><h3>\u5341\u6237\u5C45\u6C11 \xB7 \u6B64\u523B</h3><div class="tiles">'+ns.map(c=>r(An(c.id),c.o.position.x,c.o.position.z)).join("")+"</div>"),Vn.scrollTop=0,Vn.querySelectorAll("[data-tour]").forEach(c=>c.onclick=()=>{let[l,u]=hm[+c.dataset.tour];Ot(l,"\u6309\u987A\u5E8F\u9009\u4E00\u7AD9\uFF0C\u6216\u6311\u559C\u6B22\u7684\u5730\u65B9\u5F00\u59CB\u3002",u.map(h=>{let f=gi.places[h];return[(g.seen.includes(h)?"\u2713 ":"")+f.name,()=>bo(f.name,f.entry[0],-f.entry[1],!0)]}))}),Vn.querySelectorAll("[data-go]").forEach(c=>c.onclick=()=>{let l=t[+c.dataset.go];Ot(l[0],SM(...l)+"<p>\u76F4\u7EBF "+Math.round(gt(l[1]-i,l[2]-e))+" \u7C73\u3002\u5730\u9762\u6B65\u884C\u53EF\u81EA\u52A8\u8DDF\u8D70\uFF0C\u6309\u65B9\u5411\u952E\u8F6C\u52A8\u955C\u5934\u3002</p>",[["\u6807\u8BB0\u65B9\u5411",()=>bo(...l)],["\u8DDF\u8D70\u81F3\u9644\u8FD1",()=>bo(...l,!0)],["\u8857\u533A\u6863\u6848",()=>Lo(Ei(l[1],l[2]))]])})}function Lo(i){let e=gi.places[i],t=e.routes[g.mask],n=[["A \u4E95\u5DF7\u5F00\u95E8","\u6DF1\u591C\u7A7F\u884C\u7F29\u77ED\u8DEF\u7A0B\uFF0C\u4E5F\u4F1A\u5E26\u6765\u566A\u58F0\u3002"],["B \u767D\u6C99\u6B65\u6865","\u7A7F\u8D8A\u539F\u672C\u79C1\u7528\u7684\u5CB8\u7EBF\uFF0C\u6539\u53D8\u4E24\u5CB8\u53EF\u8FBE\u6027\u3002"],["C \u4E07\u8BED\u66F4\u65B0","\u9646\u5C9A\u642C\u5165\u5E02\u573A\u65C1\uFF0C\u6708\u652F\u51FA\u589E\u52A0 130 C\u3002"]];Bo(e.name+"  /  \u57CE\u5E02\u672D\u8BB0","<p>"+y1[i]+"</p><p>\u865A\u6784\u5B9E\u9A8C \xB7 \u539F\u89C4\u5212\u53F0\u8D26\uFF0C\u5E74\u4EE3 "+e.year+"\u3002\u5730\u5757 "+e.land+" \u33A1\u3000\u697C\u9762 "+e.gfa+" \u33A1\u3000\u8986\u76D6 "+e.bcr+"%\u3000\u5BB9\u79EF\u7387 "+e.far+"\u3000\u4F4F\u5B85 "+e.units+"\u3000\u5C97\u4F4D "+(e.jobs??"\u672A\u8BA1")+"\u3000\u8DDD\u897F\u57E0\u88C5\u5378\u53E3\uFF08\u76F4\u7EBF m\uFF09 "+e.truck+"</p><p>\u7AD9\u53E3 "+t.metro+" m\u3000\u8BCA\u6240 "+t.clinic+" m\u3000\u516C\u56ED "+t.park+" m</p><h3>\u653F\u7B56\u5B9E\u9A8C \xB7 \u53EF\u7EC4\u5408</h3>"+ar(n.map(([s],r)=>(g.mask&1<<r?"\u2713 ":"")+s),"policy")+"<p>"+n.map(([,s])=>s).join(" ")+"</p><h3>\u5341\u6237\u6708\u8D26 \xB7 C</h3><table><tr><th>\u6237</th><th>\u33A1</th><th>\u6536\u5165</th><th>\u79DF\u91D1</th><th>\u7ED3\u4F59</th><th>\u901A\u52E4 min</th></tr>"+kn.map(s=>{let r=s.versions[g.mask];return"<tr>"+[s.name,r.area,s.wage,r.rent,r.balance,r.minutes].map(o=>"<td>"+o+"</td>").join("")+"</tr>"}).join("")+'</table><p>\u7ED3\u4F59\u6263\u9664\u79DF\u91D1\u3001\u5FC5\u8981\u652F\u51FA\u548C\u4EA4\u901A\u3002\u5B9E\u9A8C\u4F1A\u6309\u5DEE\u989D\u8C03\u6574\u94B1\u5305\uFF0C\u4FDD\u7559\u4E2A\u4EBA\u6D88\u8D39\u3002</p><h3>1935 \u2192 1985 \u2192 2026</h3><p>\u6C34\u8FD0\u548C\u7EBA\u7EC7\u50AC\u751F\u5DE5\u4EBA\u8857\u5DF7\uFF0C\u5317\u4FA7\u677F\u697C\u548C\u5B66\u6821\u968F\u4EBA\u53E3\u589E\u957F\u3002\u6E2F\u53E3\u9010\u6B65\u8F6C\u5411\u5546\u52A1\uFF0C\u4ED3\u5E93\u548C\u4F4E\u79DF\u5DE5\u4F4D\u9762\u4E34\u66F4\u65B0\u3002X \u67E5\u770B\u5730\u4E0A\u5730\u4E0B\u5256\u9762\u3002</p><div class="tiles">'+gi.places.map((s,r)=>'<button data-place="'+r+'">'+s.name+"</button>").join("")+"</div>"),lr("policy",s=>{if(Ye||g.inRoom||Ct||g.layer||ae(g.z-83)<16||Nn({x:-139,z:-39})<4)return Ot("\u8BF7\u5148\u8D70\u5230\u5730\u9762\u5B89\u5168\u5904","\u8FC7\u6865\u3001\u4E58\u8F66\u3001\u5165\u5BA4\u548C\u95E8\u4E0B\u4E0D\u80FD\u5207\u6362\u3002");let r=g.mask;g.mask^=1<<s,b1(),hl(),kn.forEach((o,a)=>g.wallet[a]+=o.versions[g.mask].balance-o.versions[r].balance),Tn=!1,ni=!0,bn(),Lo(i)}),Vn.querySelectorAll("[data-place]").forEach(s=>s.onclick=()=>Lo(+s.dataset.place)),Vn.scrollTop=0}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
