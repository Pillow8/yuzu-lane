(()=>{var X0=0,rf=1,q0=2;var Ir=1,Y0=2,Eo=3,fr=0,yi=1,bs=2,Pr=0,Ro=1,of=2,af=3,lf=4,Z0=5;var Lr=100,$0=101,J0=102,K0=103,j0=104,Q0=200,ep=201,tp=202,np=203,cf=204,hf=205,ip=206,sp=207,rp=208,op=209,ap=210,lp=211,cp=212,hp=213,up=214,ic=0,sc=1,rc=2,fo=3,oc=4,ac=5,lc=6,cc=7,Vc=0,fp=1,dp=2,ws=0,uf=1,ff=2,df=3,pf=4,mf=5,gf=6,xf=7;var _f=300,Nr=301,Co=302,Hc=303,Wc=304,hc=1e3,gs=1001,uc=1002,Qn=1003,pp=1004;var Ka=1005;var gi=1006,Xc=1007;var Hs=1008;var Mi=1009,yf=1010,vf=1011,Io=1012,qc=1013,os=1014,Xi=1015,as=1016,Yc=1017,Zc=1018,Dr=1020,Mf=35902,Sf=35899,bf=1021,wf=1022,ls=1023,zs=1026,Ws=1027,$c=1028,Jc=1029,dr=1030,Kc=1031;var jc=1033,ja=33776,Qa=33777,el=33778,tl=33779,Qc=35840,eh=35841,th=35842,nh=35843,ih=36196,sh=37492,rh=37496,oh=37488,ah=37489,nl=37490,lh=37491,ch=37808,hh=37809,uh=37810,fh=37811,dh=37812,ph=37813,mh=37814,gh=37815,xh=37816,_h=37817,yh=37818,vh=37819,Mh=37820,Sh=37821,bh=36492,wh=36494,Th=36495,Ah=36283,Eh=36284,il=36285,Rh=36286;var ga=2300,fc=2301,tc=2302,qu=2303,Yu=2400,Zu=2401,$u=2402;var mp=3200;var Ch=0,gp=1,Xs="",mi="srgb",xa="srgb-linear",_a="linear",jt="srgb";var nc=7680;var xp=519,_p=512,yp=513,vp=514,Tf=515,Mp=516,Sp=517,Af=518,Ef=519,bp=35044,Rf=35048;var Cf="300 es",Hi=2e3,po=2001;function cg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function hg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wp(){let i=ya("canvas");return i.style.display="block",i}var h0={},mo=null;function If(...i){let e="THREE."+i.shift();mo?mo("log",e,...i):console.log(e,...i)}function Tp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ht(...i){i=Tp(i);let e="THREE."+i.shift();if(mo)mo("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function pt(...i){i=Tp(i);let e="THREE."+i.shift();if(mo)mo("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function da(...i){let e=i.join(" ");e in h0||(h0[e]=!0,ht(...i))}function Ap(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ep={[ic]:ic,[rc]:lc,[oc]:oc,[fo]:ac,[sc]:sc,[lc]:rc,[cc]:cc,[ac]:fo},xs=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ci=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var vu=Math.PI/180,dc=180/Math.PI;function Po(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ci[i&255]+ci[i>>8&255]+ci[i>>16&255]+ci[i>>24&255]+"-"+ci[e&255]+ci[e>>8&255]+"-"+ci[e>>16&15|64]+ci[e>>24&255]+"-"+ci[t&63|128]+ci[t>>8&255]+"-"+ci[t>>16&255]+ci[t>>24&255]+ci[n&255]+ci[n>>8&255]+ci[n>>16&255]+ci[n>>24&255]).toLowerCase()}function Ot(i,e,t){return Math.max(e,Math.min(t,i))}function ug(i,e){return(i%e+e)%e}function Mu(i,e,t){return(1-t)*i+t*e}function Rp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Pf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fg(i,e){if(e.constructor===Float32Array)return i;let t=Pf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function dg(i,e){if(e.constructor===Float32Array)return i;let t=Pf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var De=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ot(this.x,e.x,t.x),this.y=Ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ot(this.x,e,t),this.y=Ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},_s=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],g=r[o+2],_=r[o+3];if(u!==_||l!==f||c!==d||h!==g){let m=l*f+c*d+h*g+u*_;m<0&&(f=-f,d=-d,g=-g,_=-_,m=-m);let x=1-a;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);x=Math.sin(x*v)/S,a=Math.sin(a*v)/S,l=l*x+f*a,c=c*x+d*a,h=h*x+g*a,u=u*x+_*a}else{l=l*x+f*a,c=c*x+d*a,h=h*x+g*a,u=u*x+_*a;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-a*d,e[t+2]=c*g+h*d+a*f-l*u,e[t+3]=h*g-a*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:ht("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(u0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(u0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ot(this.x,e.x,t.x),this.y=Ot(this.y,e.y,t.y),this.z=Ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ot(this.x,e,t),this.y=Ot(this.y,e,t),this.z=Ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Su.copy(this).projectOnVector(e),this.sub(Su)}reflect(e){return this.sub(Su.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Su=new H,u0=new _s,mt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],m=s[3],x=s[6],v=s[1],S=s[4],M=s[7],R=s[2],A=s[5],y=s[8];return r[0]=o*_+a*v+l*R,r[3]=o*m+a*S+l*A,r[6]=o*x+a*M+l*y,r[1]=c*_+h*v+u*R,r[4]=c*m+h*S+u*A,r[7]=c*x+h*M+u*y,r[2]=f*_+d*v+g*R,r[5]=f*m+d*S+g*A,r[8]=f*x+d*M+g*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return da("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bu.makeScale(e,t)),this}rotate(e){return da("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bu.makeRotation(-e)),this}translate(e,t){return da("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bu=new mt,f0=new mt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),d0=new mt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pg(){let i={enabled:!0,workingColorSpace:xa,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===jt&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===jt&&(s.r=uo(s.r),s.g=uo(s.g),s.b=uo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Xs?_a:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xa]:{primaries:e,whitePoint:n,transfer:_a,toXYZ:f0,fromXYZ:d0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:mi},outputColorSpaceConfig:{drawingBufferColorSpace:mi}},[mi]:{primaries:e,whitePoint:n,transfer:jt,toXYZ:f0,fromXYZ:d0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:mi}}}),i}var Gt=pg();function Bs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function uo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Kr,pc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Kr===void 0&&(Kr=ya("canvas")),Kr.width=e.width,Kr.height=e.height;let s=Kr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Kr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ya("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bs(t[n]/255)*255):t[n]=Bs(t[n]);return{data:t,width:e.width,height:e.height}}else return ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mg=0,go=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=Po(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wu(s[o].image)):r.push(wu(s[o]))}else r=wu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function wu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ht("Texture: Unable to serialize Texture."),{})}var gg=0,Tu=new H,xi=class i extends xs{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=gs,s=gs,r=gi,o=Hs,a=ls,l=Mi,c=i.DEFAULT_ANISOTROPY,h=Xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gg++}),this.uuid=Po(),this.name="",this.source=new go(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new mt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tu).x}get height(){return this.source.getSize(Tu).y}get depth(){return this.source.getSize(Tu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ht(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ht(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==_f)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case hc:e.x=e.x-Math.floor(e.x);break;case gs:e.x=e.x<0?0:1;break;case uc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case hc:e.y=e.y-Math.floor(e.y);break;case gs:e.y=e.y<0?0:1;break;case uc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xi.DEFAULT_IMAGE=null;xi.DEFAULT_MAPPING=_f;xi.DEFAULT_ANISOTROPY=1;var gn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(d+1)/2,R=(x+1)/2,A=(h+f)/4,y=(u+_)/4,b=(g+m)/4;return S>M&&S>R?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=A/n,r=y/n):M>R?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=b/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=y/r,s=b/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ot(this.x,e.x,t.x),this.y=Ot(this.y,e.y,t.y),this.z=Ot(this.z,e.z,t.z),this.w=Ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ot(this.x,e,t),this.y=Ot(this.y,e,t),this.z=Ot(this.z,e,t),this.w=Ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mc=class extends xs{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new gn(0,0,e,t),this.scissorTest=!1,this.viewport=new gn(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new xi({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:gi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new go(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends mc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},va=class extends xi{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gc=class extends xi{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Qn,this.minFilter=Qn,this.wrapR=gs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var qt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,f,d,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,_,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,d,g,_,m){let x=this.elements;return x[0]=e,x[4]=t,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=g,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/jr.setFromMatrixColumn(e,0).length(),r=1/jr.setFromMatrixColumn(e,1).length(),o=1/jr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f+_*a,t[4]=g*a-d,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-g,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f-_*a,t[4]=-o*u,t[8]=g+d*a,t[1]=d+g*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,d=o*u,g=a*h,_=a*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=_-f*u,t[8]=g*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*l,d=o*c,g=a*l,_=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xg,e,_g)}lookAt(e,t,n){let s=this.elements;return Ii.subVectors(e,t),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),ir.crossVectors(n,Ii),ir.lengthSq()===0&&(Math.abs(n.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),ir.crossVectors(n,Ii)),ir.normalize(),Il.crossVectors(Ii,ir),s[0]=ir.x,s[4]=Il.x,s[8]=Ii.x,s[1]=ir.y,s[5]=Il.y,s[9]=Ii.y,s[2]=ir.z,s[6]=Il.z,s[10]=Ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],x=n[14],v=n[3],S=n[7],M=n[11],R=n[15],A=s[0],y=s[4],b=s[8],U=s[12],L=s[1],I=s[5],C=s[9],z=s[13],N=s[2],X=s[6],j=s[10],Y=s[14],ue=s[3],te=s[7],le=s[11],K=s[15];return r[0]=o*A+a*L+l*N+c*ue,r[4]=o*y+a*I+l*X+c*te,r[8]=o*b+a*C+l*j+c*le,r[12]=o*U+a*z+l*Y+c*K,r[1]=h*A+u*L+f*N+d*ue,r[5]=h*y+u*I+f*X+d*te,r[9]=h*b+u*C+f*j+d*le,r[13]=h*U+u*z+f*Y+d*K,r[2]=g*A+_*L+m*N+x*ue,r[6]=g*y+_*I+m*X+x*te,r[10]=g*b+_*C+m*j+x*le,r[14]=g*U+_*z+m*Y+x*K,r[3]=v*A+S*L+M*N+R*ue,r[7]=v*y+S*I+M*X+R*te,r[11]=v*b+S*C+M*j+R*le,r[15]=v*U+S*z+M*Y+R*K,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],_=e[7],m=e[11],x=e[15],v=l*d-c*f,S=a*d-c*u,M=a*f-l*u,R=o*d-c*h,A=o*f-l*h,y=o*u-a*h;return t*(_*v-m*S+x*M)-n*(g*v-m*R+x*A)+s*(g*S-_*R+x*y)-r*(g*M-_*A+m*y)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],_=e[13],m=e[14],x=e[15],v=t*a-n*o,S=t*l-s*o,M=t*c-r*o,R=n*l-s*a,A=n*c-r*a,y=s*c-r*l,b=h*_-u*g,U=h*m-f*g,L=h*x-d*g,I=u*m-f*_,C=u*x-d*_,z=f*x-d*m,N=v*z-S*C+M*I+R*L-A*U+y*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/N;return e[0]=(a*z-l*C+c*I)*X,e[1]=(s*C-n*z-r*I)*X,e[2]=(_*y-m*A+x*R)*X,e[3]=(f*A-u*y-d*R)*X,e[4]=(l*L-o*z-c*U)*X,e[5]=(t*z-s*L+r*U)*X,e[6]=(m*M-g*y-x*S)*X,e[7]=(h*y-f*M+d*S)*X,e[8]=(o*C-a*L+c*b)*X,e[9]=(n*L-t*C-r*b)*X,e[10]=(g*A-_*M+x*v)*X,e[11]=(u*M-h*A-d*v)*X,e[12]=(a*U-o*I-l*b)*X,e[13]=(t*I-n*U+s*b)*X,e[14]=(_*S-g*R-m*v)*X,e[15]=(h*R-u*S+f*v)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,g=r*u,_=o*h,m=o*u,x=a*u,v=l*c,S=l*h,M=l*u,R=n.x,A=n.y,y=n.z;return s[0]=(1-(_+x))*R,s[1]=(d+M)*R,s[2]=(g-S)*R,s[3]=0,s[4]=(d-M)*A,s[5]=(1-(f+x))*A,s[6]=(m+v)*A,s[7]=0,s[8]=(g+S)*y,s[9]=(m-v)*y,s[10]=(1-(f+_))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=jr.set(s[0],s[1],s[2]).length(),a=jr.set(s[4],s[5],s[6]).length(),l=jr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ts.copy(this);let c=1/o,h=1/a,u=1/l;return ts.elements[0]*=c,ts.elements[1]*=c,ts.elements[2]*=c,ts.elements[4]*=h,ts.elements[5]*=h,ts.elements[6]*=h,ts.elements[8]*=u,ts.elements[9]*=u,ts.elements[10]*=u,t.setFromRotationMatrix(ts),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Hi,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Hi)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===po)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Hi,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Hi)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===po)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},jr=new H,ts=new qt,xg=new H(0,0,0),_g=new H(1,1,1),ir=new H,Il=new H,Ii=new H,p0=new qt,m0=new _s,ks=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ot(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ot(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ot(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return p0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(p0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return m0.setFromEuler(this),this.setFromQuaternion(m0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ks.DEFAULT_ORDER="XYZ";var Ma=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},yg=0,g0=new H,Qr=new _s,Ls=new qt,Pl=new H,ra=new H,vg=new H,Mg=new _s,x0=new H(1,0,0),_0=new H(0,1,0),y0=new H(0,0,1),v0={type:"added"},Sg={type:"removed"},eo={type:"childadded",child:null},Au={type:"childremoved",child:null},si=class i extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=Po(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new ks,n=new _s,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new mt}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.multiply(Qr),this}rotateOnWorldAxis(e,t){return Qr.setFromAxisAngle(e,t),this.quaternion.premultiply(Qr),this}rotateX(e){return this.rotateOnAxis(x0,e)}rotateY(e){return this.rotateOnAxis(_0,e)}rotateZ(e){return this.rotateOnAxis(y0,e)}translateOnAxis(e,t){return g0.copy(e).applyQuaternion(this.quaternion),this.position.add(g0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(x0,e)}translateY(e){return this.translateOnAxis(_0,e)}translateZ(e){return this.translateOnAxis(y0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ls.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pl.copy(e):Pl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ls.lookAt(ra,Pl,this.up):Ls.lookAt(Pl,ra,this.up),this.quaternion.setFromRotationMatrix(Ls),s&&(Ls.extractRotation(s.matrixWorld),Qr.setFromRotationMatrix(Ls),this.quaternion.premultiply(Qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(pt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(v0),eo.child=e,this.dispatchEvent(eo),eo.child=null):pt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sg),Au.child=e,this.dispatchEvent(Au),Au.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ls.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ls.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ls),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(v0),eo.child=e,this.dispatchEvent(eo),eo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,vg),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,Mg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};si.DEFAULT_UP=new H(0,1,0);si.DEFAULT_MATRIX_AUTO_UPDATE=!0;si.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Os=class extends si{constructor(){super(),this.isGroup=!0,this.type="Group"}},bg={type:"move"},xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Os,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Os,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Os,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),x=this._getHandJoint(c,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Os;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Cp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},Ll={h:0,s:0,l:0};function Eu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var bt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Gt.workingColorSpace){if(e=ug(e,1),t=Ot(t,0,1),n=Ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Eu(o,r,e+1/3),this.g=Eu(o,r,e),this.b=Eu(o,r,e-1/3)}return Gt.colorSpaceToWorking(this,s),this}setStyle(e,t=mi){function n(r){r!==void 0&&parseFloat(r)<1&&ht("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ht("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ht("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mi){let n=Cp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ht("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bs(e.r),this.g=Bs(e.g),this.b=Bs(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mi){return Gt.workingToColorSpace(hi.copy(this),e),Math.round(Ot(hi.r*255,0,255))*65536+Math.round(Ot(hi.g*255,0,255))*256+Math.round(Ot(hi.b*255,0,255))}getHexString(e=mi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Gt.workingColorSpace){Gt.workingToColorSpace(hi.copy(this),t);let n=hi.r,s=hi.g,r=hi.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Gt.workingColorSpace){return Gt.workingToColorSpace(hi.copy(this),t),e.r=hi.r,e.g=hi.g,e.b=hi.b,e}getStyle(e=mi){Gt.workingToColorSpace(hi.copy(this),e);let t=hi.r,n=hi.g,s=hi.b;return e!==mi?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(sr),this.setHSL(sr.h+e,sr.s+t,sr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(sr),e.getHSL(Ll);let n=Mu(sr.h,Ll.h,t),s=Mu(sr.s,Ll.s,t),r=Mu(sr.l,Ll.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hi=new bt;bt.NAMES=Cp;var Sa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new bt(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ba=class extends si{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ks,this.environmentIntensity=1,this.environmentRotation=new ks,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ns=new H,Ns=new H,Ru=new H,Ds=new H,to=new H,no=new H,M0=new H,Cu=new H,Iu=new H,Pu=new H,Lu=new gn,Nu=new gn,Du=new gn,lr=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ns.subVectors(e,t),s.cross(ns);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ns.subVectors(s,t),Ns.subVectors(n,t),Ru.subVectors(e,t);let o=ns.dot(ns),a=ns.dot(Ns),l=ns.dot(Ru),c=Ns.dot(Ns),h=Ns.dot(Ru),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ds)===null?!1:Ds.x>=0&&Ds.y>=0&&Ds.x+Ds.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ds)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ds.x),l.addScaledVector(o,Ds.y),l.addScaledVector(a,Ds.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Lu.setScalar(0),Nu.setScalar(0),Du.setScalar(0),Lu.fromBufferAttribute(e,t),Nu.fromBufferAttribute(e,n),Du.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Lu,r.x),o.addScaledVector(Nu,r.y),o.addScaledVector(Du,r.z),o}static isFrontFacing(e,t,n,s){return ns.subVectors(n,t),Ns.subVectors(e,t),ns.cross(Ns).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ns.subVectors(this.c,this.b),Ns.subVectors(this.a,this.b),ns.cross(Ns).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;to.subVectors(s,n),no.subVectors(r,n),Cu.subVectors(e,n);let l=to.dot(Cu),c=no.dot(Cu);if(l<=0&&c<=0)return t.copy(n);Iu.subVectors(e,s);let h=to.dot(Iu),u=no.dot(Iu);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(to,o);Pu.subVectors(e,r);let d=to.dot(Pu),g=no.dot(Pu);if(g>=0&&d<=g)return t.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(no,a);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return M0.subVectors(r,s),a=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(M0,a);let x=1/(m+_+f);return o=_*x,a=f*x,t.copy(n).addScaledVector(to,o).addScaledVector(no,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ys=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(is.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(is.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=is.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,is):is.fromBufferAttribute(r,o),is.applyMatrix4(e.matrixWorld),this.expandByPoint(is);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Nl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nl.copy(n.boundingBox)),Nl.applyMatrix4(e.matrixWorld),this.union(Nl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,is),is.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(oa),Dl.subVectors(this.max,oa),io.subVectors(e.a,oa),so.subVectors(e.b,oa),ro.subVectors(e.c,oa),rr.subVectors(so,io),or.subVectors(ro,so),br.subVectors(io,ro);let t=[0,-rr.z,rr.y,0,-or.z,or.y,0,-br.z,br.y,rr.z,0,-rr.x,or.z,0,-or.x,br.z,0,-br.x,-rr.y,rr.x,0,-or.y,or.x,0,-br.y,br.x,0];return!Uu(t,io,so,ro,Dl)||(t=[1,0,0,0,1,0,0,0,1],!Uu(t,io,so,ro,Dl))?!1:(Ul.crossVectors(rr,or),t=[Ul.x,Ul.y,Ul.z],Uu(t,io,so,ro,Dl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,is).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(is).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Us[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Us[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Us[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Us[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Us[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Us[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Us[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Us[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Us),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Us=[new H,new H,new H,new H,new H,new H,new H,new H],is=new H,Nl=new ys,io=new H,so=new H,ro=new H,rr=new H,or=new H,br=new H,oa=new H,Dl=new H,Ul=new H,wr=new H;function Uu(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){wr.fromArray(i,r);let a=s.x*Math.abs(wr.x)+s.y*Math.abs(wr.y)+s.z*Math.abs(wr.z),l=e.dot(wr),c=t.dot(wr),h=n.dot(wr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Gn=new H,Fl=new De,wg=0,Ni=class extends xs{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bp,this.updateRanges=[],this.gpuType=Xi,this.version=0,this._normalizationScale=e!==void 0?Pf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fl.fromBufferAttribute(this,t),Fl.applyMatrix3(e),this.setXY(t,Fl.x,Fl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix3(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix4(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.applyNormalMatrix(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Gn.fromBufferAttribute(this,t),Gn.transformDirection(e),this.setXYZ(t,Gn.x,Gn.y,Gn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):dg(e,this.array)}};var wa=class extends Ni{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ta=class extends Ni{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Qt=class extends Ni{constructor(e,t,n){super(new Float32Array(e),t,n)}},Tg=new ys,aa=new H,Fu=new H,ss=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;aa.subVectors(e,this.center);let t=aa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(aa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(aa.copy(e.center).add(Fu)),this.expandByPoint(aa.copy(e.center).sub(Fu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ag=0,Vi=new qt,Ou=new si,oo=new H,Pi=new ys,la=new ys,jn=new H,ri=class i extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=Po(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cg(e)?Ta:wa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new mt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vi.makeRotationFromQuaternion(e),this.applyMatrix4(Vi),this}rotateX(e){return Vi.makeRotationX(e),this.applyMatrix4(Vi),this}rotateY(e){return Vi.makeRotationY(e),this.applyMatrix4(Vi),this}rotateZ(e){return Vi.makeRotationZ(e),this.applyMatrix4(Vi),this}translate(e,t,n){return Vi.makeTranslation(e,t,n),this.applyMatrix4(Vi),this}scale(e,t,n){return Vi.makeScale(e,t,n),this.applyMatrix4(Vi),this}lookAt(e){return Ou.lookAt(e),Ou.updateMatrix(),this.applyMatrix4(Ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Pi.setFromBufferAttribute(r),this.morphTargetsRelative?(jn.addVectors(this.boundingBox.min,Pi.min),this.boundingBox.expandByPoint(jn),jn.addVectors(this.boundingBox.max,Pi.max),this.boundingBox.expandByPoint(jn)):(this.boundingBox.expandByPoint(Pi.min),this.boundingBox.expandByPoint(Pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){pt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Pi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];la.setFromBufferAttribute(a),this.morphTargetsRelative?(jn.addVectors(Pi.min,la.min),Pi.expandByPoint(jn),jn.addVectors(Pi.max,la.max),Pi.expandByPoint(jn)):(Pi.expandByPoint(la.min),Pi.expandByPoint(la.max))}Pi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)jn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(jn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)jn.fromBufferAttribute(a,c),l&&(oo.fromBufferAttribute(e,c),jn.add(oo)),s=Math.max(s,n.distanceToSquared(jn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ni(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let U=0;U<n.count;U++)a[U]=new H,l[U]=new H;let h=new H,u=new H,f=new H,d=new De,g=new De,_=new De,m=new H,x=new H;function v(U,L,I){c[U]=c[L]=c[I]=1,h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,L),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,U),g.fromBufferAttribute(r,L),_.fromBufferAttribute(r,I),u.sub(h),f.sub(h),g.sub(d),_.sub(d);let C=1/(g.x*_.y-_.x*g.y);isFinite(C)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(C),x.copy(f).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(C),a[U].add(m),a[L].add(m),a[I].add(m),l[U].add(x),l[L].add(x),l[I].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let U=0,L=S.length;U<L;++U){let I=S[U],C=I.start,z=I.count;for(let N=C,X=C+z;N<X;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let M=new H,R=new H,A=new H,y=new H;function b(U){A.fromBufferAttribute(s,U),y.copy(A);let L=a[U];M.copy(L),M.sub(A.multiplyScalar(A.dot(L))).normalize(),R.crossVectors(y,L);let C=R.dot(l[U])<0?-1:1;o.setXYZW(U,M.x,M.y,M.z,C)}for(let U=0,L=n.count;U<L;++U)c[U]&&b(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ni(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,o=new H,a=new H,l=new H,c=new H,h=new H,u=new H;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)jn.fromBufferAttribute(e,t),jn.normalize(),e.setXYZ(t,jn.x,jn.y,jn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*h;for(let x=0;x<h;x++)f[g++]=c[d++]}return new Ni(f,h,u)}if(this.index===null)return ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Bu=new H,Eg=new H,Rg=new mt,Li=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Bu.subVectors(n,t).cross(Eg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Bu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rg.getNormalMatrix(e),s=this.coplanarPoint(Bu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cg=0,Gs=class extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Po(),this.name="",this.type="Material",this.blending=Ro,this.side=fr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cf,this.blendDst=hf,this.blendEquation=Lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=nc,this.stencilZFail=nc,this.stencilZPass=nc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ht(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ht(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new De().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Fs=new H,zu=new H,Ol=new H,Bl=new H,Aa=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Fs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Fs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Fs.copy(this.origin).addScaledVector(this.direction,t),Fs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){zu.copy(e).add(t).multiplyScalar(.5),Ol.copy(t).sub(e).normalize(),Bl.copy(this.origin).sub(zu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ol),a=Bl.dot(this.direction),l=-Bl.dot(Ol),c=Bl.lengthSq(),h=Math.abs(1-o*o),u,f,d,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(zu).addScaledVector(Ol,f),d}intersectSphere(e,t){if(e.radius<0)return null;Fs.subVectors(e.center,this.origin);let n=Fs.dot(this.direction),s=Fs.dot(Fs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Fs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,g=t.x-o.x,_=t.y-o.y,m=t.z-o.z,x=n.x-o.x,v=n.y-o.y,S=n.z-o.z,M=Math.abs(l),R=Math.abs(c),A=Math.abs(h),y,b,U,L,I,C,z,N,X,j,Y,ue;if(M>=R&&M>=A?(U=l,C=u,X=g,ue=x,l>=0?(y=c,b=h,L=f,I=d,z=_,N=m,j=v,Y=S):(y=h,b=c,L=d,I=f,z=m,N=_,j=S,Y=v)):R>=A?(U=c,C=f,X=_,ue=v,c>=0?(y=h,b=l,L=d,I=u,z=m,N=g,j=S,Y=x):(y=l,b=h,L=u,I=d,z=g,N=m,j=x,Y=S)):(U=h,C=d,X=m,ue=S,h>=0?(y=l,b=c,L=u,I=f,z=g,N=_,j=x,Y=v):(y=c,b=l,L=f,I=u,z=_,N=g,j=v,Y=x)),U===0)return null;let te=y/U,le=b/U,K=1/U,me=L-te*C,Ve=I-le*C,Q=z-te*X,ve=N-le*X,We=j-te*ue,ot=Y-le*ue,Fe=We*ve-ot*Q,at=me*ot-Ve*We,yn=Q*Ve-ve*me;if(s){if(Fe<0||at<0||yn<0)return null}else if((Fe<0||at<0||yn<0)&&(Fe>0||at>0||yn>0))return null;let ft=Fe+at+yn;if(ft===0)return null;let It=K*(Fe*C+at*X+yn*ue);return(ft>0?It<0:It>0)?null:this.at(It/ft,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Di=class extends Gs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ks,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},S0=new qt,Tr=new Aa,zl=new ss,b0=new H,kl=new H,Gl=new H,Vl=new H,ku=new H,Hl=new H,w0=new H,Wl=new H,Yn=class extends si{constructor(e=new ri,t=new Di){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Hl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ku.fromBufferAttribute(u,e),o?Hl.addScaledVector(ku,h):Hl.addScaledVector(ku.sub(t),h))}t.add(Hl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zl.copy(n.boundingSphere),zl.applyMatrix4(r),Tr.copy(e.ray).recast(e.near),!(zl.containsPoint(Tr.origin)===!1&&(Tr.intersectSphere(zl,b0)===null||Tr.origin.distanceToSquared(b0)>(e.far-e.near)**2))&&(S0.copy(r).invert(),Tr.copy(e.ray).applyMatrix4(S0),!(n.boundingBox!==null&&Tr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Tr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],x=o[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,R=S;M<R;M+=3){let A=a.getX(M),y=a.getX(M+1),b=a.getX(M+2);s=Xl(this,x,e,n,c,h,u,A,y,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=g,x=_;m<x;m+=3){let v=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);s=Xl(this,o,e,n,c,h,u,v,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=f.length;g<_;g++){let m=f[g],x=o[m.materialIndex],v=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,R=S;M<R;M+=3){let A=M,y=M+1,b=M+2;s=Xl(this,x,e,n,c,h,u,A,y,b),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,x=_;m<x;m+=3){let v=m,S=m+1,M=m+2;s=Xl(this,o,e,n,c,h,u,v,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ig(i,e,t,n,s,r,o,a){let l;if(e.side===yi?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===fr,a),l===null)return null;Wl.copy(a),Wl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Wl);return c<t.near||c>t.far?null:{distance:c,point:Wl.clone(),object:i}}function Xl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,kl),i.getVertexPosition(l,Gl),i.getVertexPosition(c,Vl);let h=Ig(i,e,t,n,kl,Gl,Vl,w0);if(h){let u=new H;lr.getBarycoord(w0,kl,Gl,Vl,u),s&&(h.uv=lr.getInterpolatedAttribute(s,a,l,c,u,new De)),r&&(h.uv1=lr.getInterpolatedAttribute(r,a,l,c,u,new De)),o&&(h.normal=lr.getInterpolatedAttribute(o,a,l,c,u,new H),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new H,materialIndex:0};lr.getNormal(kl,Gl,Vl,f.normal),h.face=f,h.barycoord=u}return h}var Ea=class extends xi{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Qn,h=Qn,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ra=class extends Ni{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ao=new qt,T0=new qt,ql=[],A0=new ys,Pg=new qt,ca=new Yn,ha=new ss,_o=class extends Yn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ra(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Pg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ys),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ao),A0.copy(e.boundingBox).applyMatrix4(ao),this.boundingBox.union(A0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ao),ha.copy(e.boundingSphere).applyMatrix4(ao),this.boundingSphere.union(ha)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ha.copy(this.boundingSphere),ha.applyMatrix4(n),e.ray.intersectsSphere(ha)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ao),T0.multiplyMatrices(n,ao),ca.matrixWorld=T0,ca.raycast(e,ql);for(let o=0,a=ql.length;o<a;o++){let l=ql[o];l.instanceId=r,l.object=this,t.push(l)}ql.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ra(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ea(new Float32Array(s*this.count),s,this.count,$c,Xi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ar=new ss,Lg=new De(.5,.5),Yl=new H,vs=class{constructor(e=new Li,t=new Li,n=new Li,s=new Li,r=new Li,o=new Li){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Hi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],x=r[11],v=r[12],S=r[13],M=r[14],R=r[15];if(s[0].setComponents(c-o,d-h,x-g,R-v).normalize(),s[1].setComponents(c+o,d+h,x+g,R+v).normalize(),s[2].setComponents(c+a,d+u,x+_,R+S).normalize(),s[3].setComponents(c-a,d-u,x-_,R-S).normalize(),n)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,x-m,R-M).normalize();else if(s[4].setComponents(c-l,d-f,x-m,R-M).normalize(),t===Hi)s[5].setComponents(c+l,d+f,x+m,R+M).normalize();else if(t===po)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ar.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ar.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ar)}intersectsSprite(e){Ar.center.set(0,0,0);let t=Lg.distanceTo(e.center);return Ar.radius=.7071067811865476+t,Ar.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ar)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Yl.x=s.normal.x>0?e.max.x:e.min.x,Yl.y=s.normal.y>0?e.max.y:e.min.y,Yl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Yl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},E0=new qt,xc=class i{constructor(){this.coordinateSystem=Hi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];E0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new vs),n[s].setFromProjectionMatrix(E0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new vs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var yo=class extends Gs{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_c=new H,yc=new H,R0=new qt,ua=new Aa,Zl=new ss,Gu=new H,C0=new H,vc=class extends si{constructor(e=new ri,t=new yo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)_c.fromBufferAttribute(t,s-1),yc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=_c.distanceTo(yc);e.setAttribute("lineDistance",new Qt(n,1))}else ht("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zl.copy(n.boundingSphere),Zl.applyMatrix4(s),Zl.radius+=r,e.ray.intersectsSphere(Zl)===!1)return;R0.copy(s).invert(),ua.copy(e.ray).applyMatrix4(R0);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){let x=h.getX(_),v=h.getX(_+1),S=$l(this,e,ua,l,x,v,_);S&&t.push(S)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(d),x=$l(this,e,ua,l,_,m,g-1);x&&t.push(x)}}else{let d=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let _=d,m=g-1;_<m;_+=c){let x=$l(this,e,ua,l,_,_+1,_);x&&t.push(x)}if(this.isLineLoop){let _=$l(this,e,ua,l,g-1,d,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function $l(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(_c.fromBufferAttribute(a,s),yc.fromBufferAttribute(a,r),t.distanceSqToSegment(_c,yc,Gu,C0)>n)return;Gu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Gu);if(!(c<e.near||c>e.far))return{distance:c,point:C0.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var I0=new H,P0=new H,Ca=class extends vc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)I0.fromBufferAttribute(t,s),P0.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+I0.distanceTo(P0);e.setAttribute("lineDistance",new Qt(n,1))}else ht("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ia=class extends xi{constructor(e=[],t=Nr,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pa=class extends xi{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vs=class extends xi{constructor(e,t,n=os,s,r,o,a=Qn,l=Qn,c,h=zs,u=1){if(h!==zs&&h!==Ws)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new go(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},La=class extends Vs{constructor(e,t=os,n=Nr,s,r,o=Qn,a=Qn,l,c=zs){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Na=class extends xi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rs=class i extends ri{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2));function g(_,m,x,v,S,M,R,A,y,b,U){let L=M/y,I=R/b,C=M/2,z=R/2,N=A/2,X=y+1,j=b+1,Y=0,ue=0,te=new H;for(let le=0;le<j;le++){let K=le*I-z;for(let me=0;me<X;me++){let Ve=me*L-C;te[_]=Ve*v,te[m]=K*S,te[x]=N,c.push(te.x,te.y,te.z),te[_]=0,te[m]=0,te[x]=A>0?1:-1,h.push(te.x,te.y,te.z),u.push(me/y),u.push(1-le/b),Y+=1}}for(let le=0;le<b;le++)for(let K=0;K<y;K++){let me=f+K+X*le,Ve=f+K+X*(le+1),Q=f+(K+1)+X*(le+1),ve=f+(K+1)+X*le;l.push(me,Ve,ve),l.push(Ve,Q,ve),ue+=6}a.addGroup(d,ue,U),d+=ue,f+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var vo=class i extends ri{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,_=[],m=n/2,x=0;v(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function v(){let M=new H,R=new H,A=0,y=(t-e)/n;for(let b=0;b<=r;b++){let U=[],L=b/r,I=L*(t-e)+e;for(let C=0;C<=s;C++){let z=C/s,N=z*l+a,X=Math.sin(N),j=Math.cos(N);R.x=I*X,R.y=-L*n+m,R.z=I*j,u.push(R.x,R.y,R.z),M.set(X,y,j).normalize(),f.push(M.x,M.y,M.z),d.push(z,1-L),U.push(g++)}_.push(U)}for(let b=0;b<s;b++)for(let U=0;U<r;U++){let L=_[U][b],I=_[U+1][b],C=_[U+1][b+1],z=_[U][b+1];(e>0||U!==0)&&(h.push(L,I,z),A+=3),(t>0||U!==r-1)&&(h.push(I,C,z),A+=3)}c.addGroup(x,A,0),x+=A}function S(M){let R=g,A=new De,y=new H,b=0,U=M===!0?e:t,L=M===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,m*L,0),f.push(0,L,0),d.push(.5,.5),g++;let I=g;for(let C=0;C<=s;C++){let N=C/s*l+a,X=Math.cos(N),j=Math.sin(N);y.x=U*j,y.y=m*L,y.z=U*X,u.push(y.x,y.y,y.z),f.push(0,L,0),A.x=X*.5+.5,A.y=j*.5*L+.5,d.push(A.x,A.y),g++}for(let C=0;C<s;C++){let z=R+C,N=I+C;M===!0?h.push(N,N+1,z):h.push(N+1,N,z),b+=3}c.addGroup(x,b,M===!0?1:2),x+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Mc=class i extends ri{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new H,M=new H,R=new H;for(let A=0;A<t.length;A+=3)d(t[A+0],S),d(t[A+1],M),d(t[A+2],R),l(S,M,R,v)}function l(v,S,M,R){let A=R+1,y=[];for(let b=0;b<=A;b++){y[b]=[];let U=v.clone().lerp(M,b/A),L=S.clone().lerp(M,b/A),I=A-b;for(let C=0;C<=I;C++)C===0&&b===A?y[b][C]=U:y[b][C]=U.clone().lerp(L,C/I)}for(let b=0;b<A;b++)for(let U=0;U<2*(A-b)-1;U++){let L=Math.floor(U/2);U%2===0?(f(y[b][L+1]),f(y[b+1][L]),f(y[b][L])):(f(y[b][L+1]),f(y[b+1][L+1]),f(y[b+1][L]))}}function c(v){let S=new H;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(v),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let v=new H;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let M=m(v)/2/Math.PI+.5,R=x(v)/Math.PI+.5;o.push(M,1-R)}g(),u()}function u(){for(let v=0;v<o.length;v+=6){let S=o[v+0],M=o[v+2],R=o[v+4],A=Math.max(S,M,R),y=Math.min(S,M,R);A>.9&&y<.1&&(S<.2&&(o[v+0]+=1),M<.2&&(o[v+2]+=1),R<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,S){let M=v*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function g(){let v=new H,S=new H,M=new H,R=new H,A=new De,y=new De,b=new De;for(let U=0,L=0;U<r.length;U+=9,L+=6){v.set(r[U+0],r[U+1],r[U+2]),S.set(r[U+3],r[U+4],r[U+5]),M.set(r[U+6],r[U+7],r[U+8]),A.set(o[L+0],o[L+1]),y.set(o[L+2],o[L+3]),b.set(o[L+4],o[L+5]),R.copy(v).add(S).add(M).divideScalar(3);let I=m(R);_(A,L+0,v,I),_(y,L+2,S,I),_(b,L+4,M,I)}}function _(v,S,M,R){R<0&&v.x===1&&(o[S]=v.x-1),M.x===0&&M.z===0&&(o[S]=R/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ht("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new De:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],o=[],a=new H,l=new qt;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new H)}r[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Ot(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Ot(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Mo=class extends Ui{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new De){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Sc=class extends Mo{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Lf(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var L0=new H,N0=new H,Vu=new Lf,Hu=new Lf,Wu=new Lf,bc=class extends Ui{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(N0.subVectors(s[0],s[1]).add(s[0]),c=N0);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(L0.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=L0),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Vu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),Hu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),Wu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Vu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Hu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Wu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Vu.calc(l),Hu.calc(l),Wu.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function D0(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Ng(i,e){let t=1-i;return t*t*e}function Dg(i,e){return 2*(1-i)*i*e}function Ug(i,e){return i*i*e}function pa(i,e,t,n){return Ng(i,e)+Dg(i,t)+Ug(i,n)}function Fg(i,e){let t=1-i;return t*t*t*e}function Og(i,e){let t=1-i;return 3*t*t*i*e}function Bg(i,e){return 3*(1-i)*i*i*e}function zg(i,e){return i*i*i*e}function ma(i,e,t,n,s){return Fg(i,e)+Og(i,t)+Bg(i,n)+zg(i,s)}var Da=class extends Ui{constructor(e=new De,t=new De,n=new De,s=new De){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ma(e,s.x,r.x,o.x,a.x),ma(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wc=class extends Ui{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ma(e,s.x,r.x,o.x,a.x),ma(e,s.y,r.y,o.y,a.y),ma(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ua=class extends Ui{constructor(e=new De,t=new De){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new De){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new De){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tc=class extends Ui{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends Ui{constructor(e=new De,t=new De,n=new De){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new De){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(pa(e,s.x,r.x,o.x),pa(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ac=class extends Ui{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(pa(e,s.x,r.x,o.x),pa(e,s.y,r.y,o.y),pa(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends Ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new De){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(D0(a,l.x,c.x,h.x,u.x),D0(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new De().fromArray(s))}return this}},Ju=Object.freeze({__proto__:null,ArcCurve:Sc,CatmullRomCurve3:bc,CubicBezierCurve:Da,CubicBezierCurve3:wc,EllipseCurve:Mo,LineCurve:Ua,LineCurve3:Tc,QuadraticBezierCurve:Fa,QuadraticBezierCurve3:Ac,SplineCurve:Oa}),Ec=class extends Ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ju[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ju[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ba=class extends Ec{constructor(e){super(),this.type="Path",this.currentPoint=new De,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ua(this.currentPoint.clone(),new De(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Fa(this.currentPoint.clone(),new De(e,t),new De(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Da(this.currentPoint.clone(),new De(e,t),new De(n,s),new De(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Oa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Mo(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},So=class extends Ba{constructor(e){super(e),this.uuid=Po(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ba().fromJSON(s))}return this}};function kg(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ip(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Xg(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return za(r,o,t,a,l,c,0),o}function Ip(i,e,t,n,s){let r;if(s===n2(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=U0(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=U0(o/n|0,i[o],i[o+1],r);return r&&bo(r,r.next)&&(Ga(r),r=r.next),r}function Rr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(bo(t,t.next)||Ln(t.prev,t,t.next)===0)){if(Ga(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function za(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Jg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Vg(i,n,s,r):Gg(i)){e.push(l.i,i.i,c.i),Ga(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Hg(Rr(i),e),za(i,e,t,n,s,r,2)):o===2&&Wg(i,e,t,n,s,r):za(Rr(i),e,t,n,s,r,1);break}}}function Gg(i){let e=i.prev,t=i,n=i.next;if(Ln(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&fa(s,a,r,l,o,c,g.x,g.y)&&Ln(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Vg(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Ln(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),g=Math.min(h,u,f),_=Math.max(a,l,c),m=Math.max(h,u,f),x=Ku(d,g,e,t,n),v=Ku(_,m,e,t,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=x&&M&&M.z<=v;){if(S.x>=d&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&fa(a,h,l,u,c,f,S.x,S.y)&&Ln(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&fa(a,h,l,u,c,f,M.x,M.y)&&Ln(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=x;){if(S.x>=d&&S.x<=_&&S.y>=g&&S.y<=m&&S!==s&&S!==o&&fa(a,h,l,u,c,f,S.x,S.y)&&Ln(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&fa(a,h,l,u,c,f,M.x,M.y)&&Ln(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Hg(i,e){let t=i;do{let n=t.prev,s=t.next.next;!bo(n,s)&&Lp(n,t,t.next,s)&&ka(n,s)&&ka(s,n)&&(e.push(n.i,t.i,s.i),Ga(t),Ga(t.next),t=i=s),t=t.next}while(t!==i);return Rr(t)}function Wg(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qg(o,a)){let l=Np(o,a);o=Rr(o,o.next),l=Rr(l,l.next),za(o,e,t,n,s,r,0),za(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Xg(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Ip(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(jg(c))}s.sort(qg);for(let r=0;r<s.length;r++)t=Yg(s[r],t);return t}function qg(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Yg(i,e){let t=Zg(i,e);if(!t)return e;let n=Np(t,i);return Rr(n,n.next),Rr(t,t.next)}function Zg(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(bo(i,t))return t;do{if(bo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Pp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);ka(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&$g(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function $g(i,e){return Ln(i.prev,i,e.prev)<0&&Ln(e.next,i,i.next)<0}function Jg(i,e,t,n){let s=i;do s.z===0&&(s.z=Ku(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kg(s)}function Kg(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Ku(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function jg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Pp(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function fa(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Pp(i,e,t,n,s,r,o,a)}function Qg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!e2(i,e)&&(ka(i,e)&&ka(e,i)&&t2(i,e)&&(Ln(i.prev,i,e.prev)||Ln(i,e.prev,e))||bo(i,e)&&Ln(i.prev,i,i.next)>0&&Ln(e.prev,e,e.next)>0)}function Ln(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function bo(i,e){return i.x===e.x&&i.y===e.y}function Lp(i,e,t,n){let s=Kl(Ln(i,e,t)),r=Kl(Ln(i,e,n)),o=Kl(Ln(t,n,i)),a=Kl(Ln(t,n,e));return!!(s!==r&&o!==a||s===0&&Jl(i,t,e)||r===0&&Jl(i,n,e)||o===0&&Jl(t,i,n)||a===0&&Jl(t,e,n))}function Jl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Kl(i){return i>0?1:i<0?-1:0}function e2(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Lp(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ka(i,e){return Ln(i.prev,i,i.next)<0?Ln(i,e,i.next)>=0&&Ln(i,i.prev,e)>=0:Ln(i,e,i.prev)<0||Ln(i,i.next,e)<0}function t2(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Np(i,e){let t=ju(i.i,i.x,i.y),n=ju(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function U0(i,e,t,n){let s=ju(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function ju(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function n2(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Qu=class{static triangulate(e,t,n=2){return kg(e,t,n)}},Er=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];F0(e),O0(n,e);let o=e.length;t.forEach(F0);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,O0(n,t[l]);let a=Qu.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function F0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function O0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Va=class i extends ri{constructor(e=new So([new De(.5,.5),new De(-.5,.5),new De(-.5,-.5),new De(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Qt(s,3)),this.setAttribute("uv",new Qt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,x=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:i2,S,M=!1,R,A,y,b;if(x){S=x.getSpacedPoints(h),M=!0,f=!1;let he=x.isCatmullRomCurve3?x.closed:!1;R=x.computeFrenetFrames(h,he),A=new H,y=new H,b=new H}f||(m=0,d=0,g=0,_=0);let U=a.extractPoints(c),L=U.shape,I=U.holes;if(!Er.isClockWise(L)){L=L.reverse();for(let he=0,Te=I.length;he<Te;he++){let Se=I[he];Er.isClockWise(Se)&&(I[he]=Se.reverse())}}function z(he){let Se=10000000000000001e-36,He=he[0];for(let Ue=1;Ue<=he.length;Ue++){let St=Ue%he.length,Qe=he[St],Ft=Qe.x-He.x,Bt=Qe.y-He.y,Zt=Ft*Ft+Bt*Bt,V=Math.max(Math.abs(Qe.x),Math.abs(Qe.y),Math.abs(He.x),Math.abs(He.y)),zn=Se*V*V;if(Zt<=zn){he.splice(St,1),Ue--;continue}He=Qe}}z(L),I.forEach(z);let N=I.length,X=L;for(let he=0;he<N;he++){let Te=I[he];L=L.concat(Te)}function j(he,Te,Se){return Te||pt("ExtrudeGeometry: vec does not exist"),he.clone().addScaledVector(Te,Se)}let Y=L.length;function ue(he,Te,Se){let He,Ue,St,Qe=he.x-Te.x,Ft=he.y-Te.y,Bt=Se.x-he.x,Zt=Se.y-he.y,V=Qe*Qe+Ft*Ft,zn=Qe*Zt-Ft*Bt;if(Math.abs(zn)>Number.EPSILON){let Nt=Math.sqrt(V),cn=Math.sqrt(Bt*Bt+Zt*Zt),Ie=Te.x-Ft/Nt,Nn=Te.y+Qe/Nt,lt=Se.x-Zt/cn,gt=Se.y+Bt/cn,P=((lt-Ie)*Zt-(gt-Nn)*Bt)/(Qe*Zt-Ft*Bt);He=Ie+Qe*P-he.x,Ue=Nn+Ft*P-he.y;let w=He*He+Ue*Ue;if(w<=2)return new De(He,Ue);St=Math.sqrt(w/2)}else{let Nt=!1;Qe>Number.EPSILON?Bt>Number.EPSILON&&(Nt=!0):Qe<-Number.EPSILON?Bt<-Number.EPSILON&&(Nt=!0):Math.sign(Ft)===Math.sign(Zt)&&(Nt=!0),Nt?(He=-Ft,Ue=Qe,St=Math.sqrt(V)):(He=Qe,Ue=Ft,St=Math.sqrt(V/2))}return new De(He/St,Ue/St)}let te=[];for(let he=0,Te=X.length,Se=Te-1,He=he+1;he<Te;he++,Se++,He++)Se===Te&&(Se=0),He===Te&&(He=0),te[he]=ue(X[he],X[Se],X[He]);let le=[],K,me=te.concat();for(let he=0,Te=N;he<Te;he++){let Se=I[he];K=[];for(let He=0,Ue=Se.length,St=Ue-1,Qe=He+1;He<Ue;He++,St++,Qe++)St===Ue&&(St=0),Qe===Ue&&(Qe=0),K[He]=ue(Se[He],Se[St],Se[Qe]);le.push(K),me=me.concat(K)}let Ve;if(m===0)Ve=Er.triangulateShape(X,I);else{let he=[],Te=[];for(let Se=0;Se<m;Se++){let He=Se/m,Ue=d*Math.cos(He*Math.PI/2),St=g*Math.sin(He*Math.PI/2)+_;for(let Qe=0,Ft=X.length;Qe<Ft;Qe++){let Bt=j(X[Qe],te[Qe],St);at(Bt.x,Bt.y,-Ue),He===0&&he.push(Bt)}for(let Qe=0,Ft=N;Qe<Ft;Qe++){let Bt=I[Qe];K=le[Qe];let Zt=[];for(let V=0,zn=Bt.length;V<zn;V++){let Nt=j(Bt[V],K[V],St);at(Nt.x,Nt.y,-Ue),He===0&&Zt.push(Nt)}He===0&&Te.push(Zt)}}Ve=Er.triangulateShape(he,Te)}let Q=Ve.length,ve=g+_;for(let he=0;he<Y;he++){let Te=f?j(L[he],me[he],ve):L[he];M?(y.copy(R.normals[0]).multiplyScalar(Te.x),A.copy(R.binormals[0]).multiplyScalar(Te.y),b.copy(S[0]).add(y).add(A),at(b.x,b.y,b.z)):at(Te.x,Te.y,0)}for(let he=1;he<=h;he++)for(let Te=0;Te<Y;Te++){let Se=f?j(L[Te],me[Te],ve):L[Te];M?(y.copy(R.normals[he]).multiplyScalar(Se.x),A.copy(R.binormals[he]).multiplyScalar(Se.y),b.copy(S[he]).add(y).add(A),at(b.x,b.y,b.z)):at(Se.x,Se.y,u/h*he)}for(let he=m-1;he>=0;he--){let Te=he/m,Se=d*Math.cos(Te*Math.PI/2),He=g*Math.sin(Te*Math.PI/2)+_;for(let Ue=0,St=X.length;Ue<St;Ue++){let Qe=j(X[Ue],te[Ue],He);at(Qe.x,Qe.y,u+Se)}for(let Ue=0,St=I.length;Ue<St;Ue++){let Qe=I[Ue];K=le[Ue];for(let Ft=0,Bt=Qe.length;Ft<Bt;Ft++){let Zt=j(Qe[Ft],K[Ft],He);M?at(Zt.x,Zt.y+S[h-1].y,S[h-1].x+Se):at(Zt.x,Zt.y,u+Se)}}}We(),ot();function We(){let he=s.length/3;if(f){let Te=0,Se=Y*Te;for(let He=0;He<Q;He++){let Ue=Ve[He];yn(Ue[2]+Se,Ue[1]+Se,Ue[0]+Se)}Te=h+m*2,Se=Y*Te;for(let He=0;He<Q;He++){let Ue=Ve[He];yn(Ue[0]+Se,Ue[1]+Se,Ue[2]+Se)}}else{for(let Te=0;Te<Q;Te++){let Se=Ve[Te];yn(Se[2],Se[1],Se[0])}for(let Te=0;Te<Q;Te++){let Se=Ve[Te];yn(Se[0]+Y*h,Se[1]+Y*h,Se[2]+Y*h)}}n.addGroup(he,s.length/3-he,0)}function ot(){let he=s.length/3,Te=0;Fe(X,Te),Te+=X.length;for(let Se=0,He=I.length;Se<He;Se++){let Ue=I[Se];Fe(Ue,Te),Te+=Ue.length}n.addGroup(he,s.length/3-he,1)}function Fe(he,Te){let Se=he.length;for(;--Se>=0;){let He=Se,Ue=Se-1;Ue<0&&(Ue=he.length-1);for(let St=0,Qe=h+m*2;St<Qe;St++){let Ft=Y*St,Bt=Y*(St+1),Zt=Te+He+Ft,V=Te+Ue+Ft,zn=Te+Ue+Bt,Nt=Te+He+Bt;ft(Zt,V,zn,Nt)}}}function at(he,Te,Se){l.push(he),l.push(Te),l.push(Se)}function yn(he,Te,Se){It(he),It(Te),It(Se);let He=s.length/3,Ue=v.generateTopUV(n,s,He-3,He-2,He-1);Ut(Ue[0]),Ut(Ue[1]),Ut(Ue[2])}function ft(he,Te,Se,He){It(he),It(Te),It(He),It(Te),It(Se),It(He);let Ue=s.length/3,St=v.generateSideWallUV(n,s,Ue-6,Ue-3,Ue-2,Ue-1);Ut(St[0]),Ut(St[1]),Ut(St[3]),Ut(St[1]),Ut(St[2]),Ut(St[3])}function It(he){s.push(l[he*3+0]),s.push(l[he*3+1]),s.push(l[he*3+2])}function Ut(he){r.push(he.x),r.push(he.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return s2(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ju[s.type]().fromJSON(s)),new i(n,e.options)}},i2={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new De(r,o),new De(a,l),new De(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],x=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new De(o,1-l),new De(c,1-u),new De(f,1-g),new De(_,1-x)]:[new De(a,1-l),new De(h,1-u),new De(d,1-g),new De(m,1-x)]}};function s2(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ha=class i extends Mc{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var Ms=class i extends ri{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,d=[],g=[],_=[],m=[];for(let x=0;x<h;x++){let v=x*f-o;for(let S=0;S<c;S++){let M=S*u-r;g.push(M,-v,0),_.push(0,0,1),m.push(S/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<a;v++){let S=v+c*x,M=v+c*(x+1),R=v+1+c*(x+1),A=v+1+c*x;d.push(S,M,A),d.push(M,R,A)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Ss=class i extends ri{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new H,f=new H,d=[],g=[],_=[],m=[];for(let x=0;x<=n;x++){let v=[],S=x/n,M=o+S*a,R=e*Math.cos(M),A=Math.sqrt(e*e-R*R),y=0;x===0&&o===0?y=.5/t:x===n&&l===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){let U=b/t,L=s+U*r;u.x=-A*Math.cos(L),u.y=R,u.z=A*Math.sin(L),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(U+y,1-S),v.push(c++)}h.push(v)}for(let x=0;x<n;x++)for(let v=0;v<t;v++){let S=h[x][v+1],M=h[x][v],R=h[x+1][v],A=h[x+1][v+1];(x!==0||o>0)&&d.push(S,M,A),(x!==n-1||l<Math.PI)&&d.push(M,R,A)}this.setIndex(d),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cr=class i extends ri{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new H,d=new H,g=new H;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let x=0;x<=s;x++){let v=x/s*r;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),u.push(x/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let x=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,S=(s+1)*(_-1)+m,M=(s+1)*_+m;l.push(x,v,M),l.push(v,S,M)}this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ur(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(B0(s))s.isRenderTargetTexture?(ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(B0(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ui(i){let e={};for(let t=0;t<i.length;t++){let n=Ur(i[t]);for(let s in n)e[s]=n[s]}return e}function B0(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function r2(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Gt.workingColorSpace}var Dp={clone:Ur,merge:ui},o2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Wi=class extends Gs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o2,this.fragmentShader=a2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ur(e.uniforms),this.uniformsGroups=r2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new bt().setHex(s.value);break;case"v2":this.uniforms[n].value=new De().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Rc=class extends Wi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Wa=class extends Gs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ch,this.normalScale=new De(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ks,this.combine=Vc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Cc=class extends Gs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=mp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ic=class extends Gs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lo(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function jl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var cr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pc=class extends cr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yu,endingEnd:Yu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zu:r=e,a=2*t-n;break;case $u:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zu:o=e,l=2*n-t;break;case $u:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,x=-f*m+2*f*_-f*g,v=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,S=(-1-d)*m+(1.5+d)*_+.5*g,M=d*m-d*_;for(let R=0;R!==a;++R)r[R]=x*o[h+R]+v*o[c+R]+S*o[l+R]+M*o[u+R];return r}},Lc=class extends cr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Nc=class extends cr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Dc=class extends cr{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),_=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*g;return r}let f=a*2,d=e-1;for(let g=0;g!==a;++g){let _=o[c+g],m=o[l+g],x=d*f+g*2,v=u[x],S=u[x+1],M=e*f+g*2,R=h[M],A=h[M+1],y=c2(n,t,v,R,s);r[g]=Up(y,_,S,A,m)}return r}};function Up(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function l2(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function c2(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Up(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=l2(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Fi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lo(t,this.TimeBufferType),this.values=lo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lo(e.times,Array),values:lo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),jl(e.settings)&&(n.settings={inTangents:lo(e.settings.inTangents,Array),outTangents:lo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Nc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Dc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ga:t=this.InterpolantFactoryMethodDiscrete;break;case fc:t=this.InterpolantFactoryMethodLinear;break;case tc:t=this.InterpolantFactoryMethodSmooth;break;case qu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ht("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ga;case this.InterpolantFactoryMethodLinear:return fc;case this.InterpolantFactoryMethodSmooth:return tc;case this.InterpolantFactoryMethodBezier:return qu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;jl(this.settings)&&(z0(this.settings.inTangents,e),z0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;jl(this.settings)&&(k0(this.settings.inTangents,e),k0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(pt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){pt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){pt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&hg(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){pt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===tc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[f+g]||_!==t[d+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,jl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function z0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function k0(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Fi.prototype.ValueTypeName="";Fi.prototype.TimeBufferType=Float32Array;Fi.prototype.ValueBufferType=Float32Array;Fi.prototype.DefaultInterpolation=fc;var hr=class extends Fi{constructor(e,t,n){super(e,t,n)}};hr.prototype.ValueTypeName="bool";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=ga;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Uc=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}};Uc.prototype.ValueTypeName="color";var Fc=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}};Fc.prototype.ValueTypeName="number";var Oc=class extends cr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)_s.slerpFlat(r,0,o,c-a,o,c,l);return r}},Xa=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Oc(this.times,this.values,this.getValueSize(),e)}};Xa.prototype.ValueTypeName="quaternion";Xa.prototype.InterpolantFactoryMethodSmooth=void 0;var ur=class extends Fi{constructor(e,t,n){super(e,t,n)}};ur.prototype.ValueTypeName="string";ur.prototype.ValueBufferType=Array;ur.prototype.DefaultInterpolation=ga;ur.prototype.InterpolantFactoryMethodLinear=void 0;ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends Fi{constructor(e,t,n,s){super(e,t,n,s)}};Bc.prototype.ValueTypeName="vector";var zc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Fp=new zc,kc=class{constructor(e){this.manager=e!==void 0?e:Fp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};kc.DEFAULT_MATERIAL_NAME="__DEFAULT";var wo=class extends si{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},qa=class extends wo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Xu=new qt,G0=new H,V0=new H,Ya=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new De(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vs,this._frameExtents=new De(1,1),this._viewportCount=1,this._viewports=[new gn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;G0.setFromMatrixPosition(e.matrixWorld),t.position.copy(G0),V0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(V0),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Xu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Xu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===po||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Xu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ql=new H,ec=new _s,ms=new H,Za=class extends si{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ql,ec,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ql,ec,ms.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ql,ec,ms),ms.x===1&&ms.y===1&&ms.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ql,ec,ms.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ar=new H,H0=new De,W0=new De,ii=class extends Za{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=dc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dc*2*Math.atan(Math.tan(vu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ar.x,ar.y).multiplyScalar(-e/ar.z),ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ar.x,ar.y).multiplyScalar(-e/ar.z)}getViewSize(e,t){return this.getViewBounds(e,H0,W0),t.subVectors(W0,H0)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vu*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ef=class extends Ya{constructor(){super(new ii(90,1,.5,500)),this.isPointLightShadow=!0}},$a=class extends wo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ef}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ja=class extends Za{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tf=class extends Ya{constructor(){super(new Ja(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},To=class extends wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(si.DEFAULT_UP),this.updateMatrix(),this.target=new si,this.shadow=new tf}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var co=-90,ho=1,Ao=class extends si{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ii(co,ho,e,t);s.layers=this.layers,this.add(s);let r=new ii(co,ho,e,t);r.layers=this.layers,this.add(r);let o=new ii(co,ho,e,t);o.layers=this.layers,this.add(o);let a=new ii(co,ho,e,t);a.layers=this.layers,this.add(a);let l=new ii(co,ho,e,t);l.layers=this.layers,this.add(l);let c=new ii(co,ho,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Hi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===po)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Gc=class extends ii{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Df="\\[\\]\\.:\\/",h2=new RegExp("["+Df+"]","g"),Uf="[^"+Df+"]",u2="[^"+Df.replace("\\.","")+"]",f2=/((?:WC+[\/:])*)/.source.replace("WC",Uf),d2=/(WCOD+)?/.source.replace("WCOD",u2),p2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uf),m2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uf),g2=new RegExp("^"+f2+d2+p2+m2+"$"),x2=["material","materials","bones","map"],nf=class{constructor(e,t,n){let s=n||vn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},vn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(h2,"")}static parseTrackName(e){let t=g2.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);x2.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){pt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){pt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){pt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){pt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){pt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){pt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;pt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){pt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vn.Composite=nf;vn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vn.prototype.GetterByBindingType=[vn.prototype._getValue_direct,vn.prototype._getValue_array,vn.prototype._getValue_arrayElement,vn.prototype._getValue_toArray];vn.prototype.SetterByBindingTypeAndVersioning=[[vn.prototype._setValue_direct,vn.prototype._setValue_direct_setNeedsUpdate,vn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_array,vn.prototype._setValue_array_setNeedsUpdate,vn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_arrayElement,vn.prototype._setValue_arrayElement_setNeedsUpdate,vn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_fromArray,vn.prototype._setValue_fromArray_setNeedsUpdate,vn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var LS=new Float32Array(1);var sf=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Ff(i,e,t,n){let s=_2(n);switch(t){case bf:return i*e;case $c:return i*e/s.components*s.byteLength;case Jc:return i*e/s.components*s.byteLength;case dr:return i*e*2/s.components*s.byteLength;case Kc:return i*e*2/s.components*s.byteLength;case wf:return i*e*3/s.components*s.byteLength;case ls:return i*e*4/s.components*s.byteLength;case jc:return i*e*4/s.components*s.byteLength;case ja:case Qa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case el:case tl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case eh:case nh:return Math.max(i,16)*Math.max(e,8)/4;case Qc:case th:return Math.max(i,8)*Math.max(e,8)/2;case ih:case sh:case oh:case ah:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case rh:case nl:case lh:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ch:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hh:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case uh:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case fh:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case dh:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ph:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case mh:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case gh:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xh:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case _h:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case yh:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Mh:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Sh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bh:case wh:case Th:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ah:case Eh:return Math.ceil(i/4)*Math.ceil(e/4)*8;case il:case Rh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function _2(i){switch(i){case Mi:case yf:return{byteLength:1,components:1};case Io:case vf:case as:return{byteLength:2,components:1};case Yc:case Zc:return{byteLength:2,components:4};case os:case qc:case Xi:return{byteLength:4,components:1};case Mf:case Sf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function sm(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function v2(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let _=u[d];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var M2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,S2=`#ifdef USE_ALPHAHASH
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
#endif`,b2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E2=`#ifdef USE_AOMAP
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
#endif`,R2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C2=`#ifdef USE_BATCHING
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
#endif`,I2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,P2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,N2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D2=`#ifdef USE_IRIDESCENCE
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
#endif`,U2=`#ifdef USE_BUMPMAP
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
#endif`,F2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,G2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,V2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,H2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,W2=`#define PI 3.141592653589793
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
} // validated`,X2=`vec3 transformedNormal = objectNormal;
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
#endif`,q2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J2="gl_FragColor = linearToOutputTexel( gl_FragColor );",K2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j2=`#ifdef USE_ENVMAP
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
#endif`,Q2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ex=`#ifdef USE_ENVMAP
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
#endif`,tx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ax=`#ifdef USE_GRADIENTMAP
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
}`,lx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ux=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fx=`#ifdef USE_ENVMAP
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
#endif`,dx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xx=`PhysicalMaterial material;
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
#endif`,_x=`uniform sampler2D dfgLUT;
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
}`,yx=`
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
#endif`,vx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ex=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ix=`#if defined( USE_POINTS_UV )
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
#endif`,Px=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Hx=`#ifdef USE_NORMALMAP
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
#endif`,Wx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$x=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,t_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r_=`float getShadowMask() {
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
}`,o_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a_=`#ifdef USE_SKINNING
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
#endif`,l_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c_=`#ifdef USE_SKINNING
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
#endif`,h_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p_=`#ifdef USE_TRANSMISSION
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
#endif`,m_=`#ifdef USE_TRANSMISSION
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
#endif`,g_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,__=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,v_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M_=`uniform sampler2D t2D;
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
}`,S_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b_=`uniform float backgroundBlurriness;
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
}`,w_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A_=`#include <common>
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
}`,E_=`#if DEPTH_PACKING == 3200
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
}`,R_=`#define DISTANCE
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
}`,C_=`#define DISTANCE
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
}`,I_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L_=`uniform float scale;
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
}`,N_=`uniform vec3 diffuse;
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
}`,D_=`#include <common>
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
}`,U_=`uniform vec3 diffuse;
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
}`,F_=`#define LAMBERT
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
}`,O_=`#define LAMBERT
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
}`,B_=`#define MATCAP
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
}`,z_=`#define MATCAP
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
}`,k_=`#define NORMAL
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
}`,G_=`#define NORMAL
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
}`,V_=`#define PHONG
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
}`,H_=`#define PHONG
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
}`,W_=`#define STANDARD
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
}`,X_=`#define STANDARD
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
}`,q_=`#define TOON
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
}`,Y_=`#define TOON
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
}`,Z_=`uniform float size;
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
}`,$_=`uniform vec3 diffuse;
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
}`,J_=`#include <common>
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
}`,K_=`uniform vec3 color;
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
}`,j_=`uniform float rotation;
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
}`,Q_=`uniform vec3 diffuse;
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
}`,Rt={alphahash_fragment:M2,alphahash_pars_fragment:S2,alphamap_fragment:b2,alphamap_pars_fragment:w2,alphatest_fragment:T2,alphatest_pars_fragment:A2,aomap_fragment:E2,aomap_pars_fragment:R2,batching_pars_vertex:C2,batching_vertex:I2,begin_vertex:P2,beginnormal_vertex:L2,bsdfs:N2,iridescence_fragment:D2,bumpmap_pars_fragment:U2,clipping_planes_fragment:F2,clipping_planes_pars_fragment:O2,clipping_planes_pars_vertex:B2,clipping_planes_vertex:z2,color_fragment:k2,color_pars_fragment:G2,color_pars_vertex:V2,color_vertex:H2,common:W2,defaultnormal_vertex:X2,displacementmap_pars_vertex:q2,displacementmap_vertex:Y2,emissivemap_fragment:Z2,emissivemap_pars_fragment:$2,colorspace_fragment:J2,colorspace_pars_fragment:K2,envmap_fragment:j2,envmap_common_pars_fragment:Q2,envmap_pars_fragment:ex,envmap_pars_vertex:tx,envmap_physical_pars_fragment:fx,envmap_vertex:nx,fog_vertex:ix,fog_pars_vertex:sx,fog_fragment:rx,fog_pars_fragment:ox,gradientmap_pars_fragment:ax,lightmap_pars_fragment:lx,lights_lambert_fragment:cx,lights_lambert_pars_fragment:hx,lights_pars_begin:ux,lights_toon_fragment:dx,lights_toon_pars_fragment:px,lights_phong_fragment:mx,lights_phong_pars_fragment:gx,lights_physical_fragment:xx,lights_physical_pars_fragment:_x,lights_fragment_begin:yx,lights_fragment_maps:vx,lights_fragment_end:Mx,lightprobes_pars_fragment:Sx,logdepthbuf_fragment:bx,logdepthbuf_pars_fragment:wx,logdepthbuf_pars_vertex:Tx,logdepthbuf_vertex:Ax,map_fragment:Ex,map_pars_fragment:Rx,map_particle_fragment:Cx,map_particle_pars_fragment:Ix,metalnessmap_fragment:Px,metalnessmap_pars_fragment:Lx,morphinstance_vertex:Nx,morphcolor_vertex:Dx,morphnormal_vertex:Ux,morphtarget_pars_vertex:Fx,morphtarget_vertex:Ox,normal_fragment_begin:Bx,normal_fragment_maps:zx,normal_pars_fragment:kx,normal_pars_vertex:Gx,normal_vertex:Vx,normalmap_pars_fragment:Hx,clearcoat_normal_fragment_begin:Wx,clearcoat_normal_fragment_maps:Xx,clearcoat_pars_fragment:qx,iridescence_pars_fragment:Yx,opaque_fragment:Zx,packing:$x,premultiplied_alpha_fragment:Jx,project_vertex:Kx,dithering_fragment:jx,dithering_pars_fragment:Qx,roughnessmap_fragment:e_,roughnessmap_pars_fragment:t_,shadowmap_pars_fragment:n_,shadowmap_pars_vertex:i_,shadowmap_vertex:s_,shadowmask_pars_fragment:r_,skinbase_vertex:o_,skinning_pars_vertex:a_,skinning_vertex:l_,skinnormal_vertex:c_,specularmap_fragment:h_,specularmap_pars_fragment:u_,tonemapping_fragment:f_,tonemapping_pars_fragment:d_,transmission_fragment:p_,transmission_pars_fragment:m_,uv_pars_fragment:g_,uv_pars_vertex:x_,uv_vertex:__,worldpos_vertex:y_,background_vert:v_,background_frag:M_,backgroundCube_vert:S_,backgroundCube_frag:b_,cube_vert:w_,cube_frag:T_,depth_vert:A_,depth_frag:E_,distance_vert:R_,distance_frag:C_,equirect_vert:I_,equirect_frag:P_,linedashed_vert:L_,linedashed_frag:N_,meshbasic_vert:D_,meshbasic_frag:U_,meshlambert_vert:F_,meshlambert_frag:O_,meshmatcap_vert:B_,meshmatcap_frag:z_,meshnormal_vert:k_,meshnormal_frag:G_,meshphong_vert:V_,meshphong_frag:H_,meshphysical_vert:W_,meshphysical_frag:X_,meshtoon_vert:q_,meshtoon_frag:Y_,points_vert:Z_,points_frag:$_,shadow_vert:J_,shadow_frag:K_,sprite_vert:j_,sprite_frag:Q_},Be={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new mt}},envmap:{envMap:{value:null},envMapRotation:{value:new mt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new mt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new mt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new mt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new mt},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new mt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new mt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new mt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new mt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0},uvTransform:{value:new mt}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new mt},alphaMap:{value:null},alphaMapTransform:{value:new mt},alphaTest:{value:0}}},As={basic:{uniforms:ui([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:Rt.meshbasic_vert,fragmentShader:Rt.meshbasic_frag},lambert:{uniforms:ui([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:Rt.meshlambert_vert,fragmentShader:Rt.meshlambert_frag},phong:{uniforms:ui([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphong_vert,fragmentShader:Rt.meshphong_frag},standard:{uniforms:ui([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag},toon:{uniforms:ui([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new bt(0)}}]),vertexShader:Rt.meshtoon_vert,fragmentShader:Rt.meshtoon_frag},matcap:{uniforms:ui([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:Rt.meshmatcap_vert,fragmentShader:Rt.meshmatcap_frag},points:{uniforms:ui([Be.points,Be.fog]),vertexShader:Rt.points_vert,fragmentShader:Rt.points_frag},dashed:{uniforms:ui([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rt.linedashed_vert,fragmentShader:Rt.linedashed_frag},depth:{uniforms:ui([Be.common,Be.displacementmap]),vertexShader:Rt.depth_vert,fragmentShader:Rt.depth_frag},normal:{uniforms:ui([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:Rt.meshnormal_vert,fragmentShader:Rt.meshnormal_frag},sprite:{uniforms:ui([Be.sprite,Be.fog]),vertexShader:Rt.sprite_vert,fragmentShader:Rt.sprite_frag},background:{uniforms:{uvTransform:{value:new mt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rt.background_vert,fragmentShader:Rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new mt}},vertexShader:Rt.backgroundCube_vert,fragmentShader:Rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rt.cube_vert,fragmentShader:Rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rt.equirect_vert,fragmentShader:Rt.equirect_frag},distance:{uniforms:ui([Be.common,Be.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rt.distance_vert,fragmentShader:Rt.distance_frag},shadow:{uniforms:ui([Be.lights,Be.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:Rt.shadow_vert,fragmentShader:Rt.shadow_frag}};As.physical={uniforms:ui([As.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new mt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new mt},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new mt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new mt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new mt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new mt},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new mt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new mt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new mt},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new mt},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new mt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new mt},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new mt}}]),vertexShader:Rt.meshphysical_vert,fragmentShader:Rt.meshphysical_frag};var Ih={r:0,b:0,g:0},ey=new qt,rm=new mt;rm.set(-1,0,0,0,1,0,0,0,1);function ty(i,e,t,n,s,r){let o=new bt(0),a=s===!0?0:1,l,c,h=null,u=0,f=null;function d(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let M=v.backgroundBlurriness>0;S=e.get(S,M)}return S}function g(v){let S=!1,M=d(v);M===null?m(o,a):M&&M.isColor&&(m(M,1),S=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(v,S){let M=d(S);M&&M.isCubeTexture?(c===void 0&&(c=new Yn(new rs(1,1,1),new Wi({name:"BackgroundCubeMaterial",uniforms:Ur(As.backgroundCube.uniforms),vertexShader:As.backgroundCube.vertexShader,fragmentShader:As.backgroundCube.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,A,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ey.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rm),c.material.toneMapped=Gt.getTransfer(M.colorSpace)!==jt,(h!==M||u!==M.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Yn(new Ms(2,2),new Wi({name:"BackgroundMaterial",uniforms:Ur(As.background.uniforms),vertexShader:As.background.vertexShader,fragmentShader:As.background.fragmentShader,side:fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Gt.getTransfer(M.colorSpace)!==jt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,S){v.getRGB(Ih,Nf(i)),t.buffers.color.setClear(Ih.r,Ih.g,Ih.b,S,r)}function x(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:g,addToRenderList:_,dispose:x}}function ny(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(I,C,z,N,X){let j=!1,Y=u(I,N,z,C);r!==Y&&(r=Y,c(r.object)),j=d(I,N,z,X),j&&g(I,N,z,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,M(I,C,z,N),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,C,z,N){let X=N.wireframe===!0,j=n[C.id];j===void 0&&(j={},n[C.id]=j);let Y=I.isInstancedMesh===!0?I.id:0,ue=j[Y];ue===void 0&&(ue={},j[Y]=ue);let te=ue[z.id];te===void 0&&(te={},ue[z.id]=te);let le=te[X];return le===void 0&&(le=f(l()),te[X]=le),le}function f(I){let C=[],z=[],N=[];for(let X=0;X<t;X++)C[X]=0,z[X]=0,N[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:z,attributeDivisors:N,object:I,attributes:{},index:null}}function d(I,C,z,N){let X=r.attributes,j=C.attributes,Y=0,ue=z.getAttributes();for(let te in ue)if(ue[te].location>=0){let K=X[te],me=j[te];if(me===void 0&&(te==="instanceMatrix"&&I.instanceMatrix&&(me=I.instanceMatrix),te==="instanceColor"&&I.instanceColor&&(me=I.instanceColor)),K===void 0||K.attribute!==me||me&&K.data!==me.data)return!0;Y++}return r.attributesNum!==Y||r.index!==N}function g(I,C,z,N){let X={},j=C.attributes,Y=0,ue=z.getAttributes();for(let te in ue)if(ue[te].location>=0){let K=j[te];K===void 0&&(te==="instanceMatrix"&&I.instanceMatrix&&(K=I.instanceMatrix),te==="instanceColor"&&I.instanceColor&&(K=I.instanceColor));let me={};me.attribute=K,K&&K.data&&(me.data=K.data),X[te]=me,Y++}r.attributes=X,r.attributesNum=Y,r.index=N}function _(){let I=r.newAttributes;for(let C=0,z=I.length;C<z;C++)I[C]=0}function m(I){x(I,0)}function x(I,C){let z=r.newAttributes,N=r.enabledAttributes,X=r.attributeDivisors;z[I]=1,N[I]===0&&(i.enableVertexAttribArray(I),N[I]=1),X[I]!==C&&(i.vertexAttribDivisor(I,C),X[I]=C)}function v(){let I=r.newAttributes,C=r.enabledAttributes;for(let z=0,N=C.length;z<N;z++)C[z]!==I[z]&&(i.disableVertexAttribArray(z),C[z]=0)}function S(I,C,z,N,X,j,Y){Y===!0?i.vertexAttribIPointer(I,C,z,X,j):i.vertexAttribPointer(I,C,z,N,X,j)}function M(I,C,z,N){_();let X=N.attributes,j=z.getAttributes(),Y=C.defaultAttributeValues;for(let ue in j){let te=j[ue];if(te.location>=0){let le=X[ue];if(le===void 0&&(ue==="instanceMatrix"&&I.instanceMatrix&&(le=I.instanceMatrix),ue==="instanceColor"&&I.instanceColor&&(le=I.instanceColor)),le!==void 0){let K=le.normalized,me=le.itemSize,Ve=e.get(le);if(Ve===void 0)continue;let Q=Ve.buffer,ve=Ve.type,We=Ve.bytesPerElement,ot=ve===i.INT||ve===i.UNSIGNED_INT||le.gpuType===qc;if(le.isInterleavedBufferAttribute){let Fe=le.data,at=Fe.isInterleavedBuffer===!0?Fe.stride:Fe.itemSize,yn=le.offset;if(Fe.isInstancedInterleavedBuffer||Fe.isInstancedBufferAttribute){for(let ft=0;ft<te.locationSize;ft++)x(te.location+ft,Fe.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Fe.meshPerAttribute*Fe.count)}else for(let ft=0;ft<te.locationSize;ft++)m(te.location+ft);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ft=0;ft<te.locationSize;ft++)S(te.location+ft,me/te.locationSize,ve,K,at*We,(yn+me/te.locationSize*ft)*We,ot)}else{if(le.isInstancedBufferAttribute){for(let Fe=0;Fe<te.locationSize;Fe++)x(te.location+Fe,le.meshPerAttribute);I.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Fe=0;Fe<te.locationSize;Fe++)m(te.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Fe=0;Fe<te.locationSize;Fe++)S(te.location+Fe,me/te.locationSize,ve,K,me*We,me/te.locationSize*Fe*We,ot)}}else if(Y!==void 0){let K=Y[ue];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv(te.location,K);break;case 3:i.vertexAttrib3fv(te.location,K);break;case 4:i.vertexAttrib4fv(te.location,K);break;default:i.vertexAttrib1fv(te.location,K)}}}}v()}function R(){U();for(let I in n){let C=n[I];for(let z in C){let N=C[z];for(let X in N){let j=N[X];for(let Y in j)h(j[Y].object),delete j[Y];delete N[X]}}delete n[I]}}function A(I){if(n[I.id]===void 0)return;let C=n[I.id];for(let z in C){let N=C[z];for(let X in N){let j=N[X];for(let Y in j)h(j[Y].object),delete j[Y];delete N[X]}}delete n[I.id]}function y(I){for(let C in n){let z=n[C];for(let N in z){let X=z[N];if(X[I.id]===void 0)continue;let j=X[I.id];for(let Y in j)h(j[Y].object),delete j[Y];delete X[I.id]}}}function b(I){for(let C in n){let z=n[C],N=I.isInstancedMesh===!0?I.id:0,X=z[N];if(X!==void 0){for(let j in X){let Y=X[j];for(let ue in Y)h(Y[ue].object),delete Y[ue];delete X[j]}delete z[N],Object.keys(z).length===0&&delete n[C]}}}function U(){L(),o=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:L,dispose:R,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function iy(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function sy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==ls&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let b=y===as&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Mi&&y!==Xi&&!b&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ht("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),A=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:M,maxSamples:R,samples:A}}function ry(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Li,a=new mt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,x=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,S=v*4,M=x.clippingState||null;l.value=M,M=h(g,f,S,d);for(let R=0;R!==S;++R)M[R]=t[R];x.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let x=d+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let S=0,M=d;S!==_;++S,M+=4)o.copy(u[S]).applyMatrix4(v,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var ol=class extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ia(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rs(5,5,5),r=new Wi({name:"CubemapFromEquirect",uniforms:Ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yi,blending:Pr});r.uniforms.tEquirect.value=t;let o=new Yn(s,r),a=t.minFilter;return t.minFilter===Hs&&(t.minFilter=gi),new Ao(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Op=256,oy=3,ay=20,om=256,am=16,ly=3,cy=new H,hy=new bt,Lh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ao(1,10,null),this._boxMesh=new Yn(new rs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=cy}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(hy));let m=new Ao(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Op,Rp(e))}_fromTexture(e,t){e.mapping===Nr||e.mapping===Co?this._setSize(e.image.length===0?Op:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Bp(e,!1,!1),n=Math.log2(e)-oy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bp(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Nr||e.mapping===Co?(this._cubemapMaterial===null&&(this._cubemapMaterial=kp()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=zp()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=uy(),this._integrationMaterial=fy());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/am);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-ly)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(om*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=dy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Bp(i,e,t){return new ol(i,{minFilter:Hs,generateMipmaps:e,type:as,colorSpace:xa,depthBuffer:t})}function al(i,e,t){return new Wi({name:i,uniforms:e,vertexShader:Rt.cube_vert,fragmentShader:t,side:yi,blending:Pr,depthTest:!1,depthWrite:!1})}function uy(){return al("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${om}u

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
	`)}function fy(){return al("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:am}},`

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
	`)}function dy(){return al("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ay}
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
	`)}function zp(){return al("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function kp(){return al("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function py(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Hc||d===Wc)if(e.has(f)){let g=e.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let _=new ol(g.height);return _.fromEquirectangularTexture(i,f),e.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===Hc||d===Wc,_=d===Nr||d===Co;if(g||_){let m=t.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return n===null&&(n=new Lh(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return g&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Lh(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===Hc?f.mapping=Nr:d===Wc&&(f.mapping=Co),f}function l(f){let d=0,g=6;for(let _=0;_<g;_++)f[_]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function my(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&da("WebGLRenderer: "+n+" extension not supported."),s}}}function gy(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function u(g){let _=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let v=_!==null?_.array.length:m.array.length/3-1,S=m.count>=65535?Ta:wa,M=new S(Math.ceil(v/3)*6,1),R=M.array;if(_!==null){let y=_.array;x=_.version;for(let b=0,U=0;b<v;b+=3){let L=y[b+0],I=y[b+1],C=y[b+2];R[U++]=L,R[U++]=I,R[U++]=I,R[U++]=C,R[U++]=C,R[U++]=L}}else{x=m.version;for(let y=0,b=0;y<v;y+=3){let U=y+0,L=y+1,I=y+2;R[b++]=U,R[b++]=L,R[b++]=L,R[b++]=I,R[b++]=I,R[b++]=U}}M.version=x;let A=r.get(g);A&&e.remove(A),r.set(g,M)}function f(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function xy(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function _y(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:pt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function yy(i,e,t){let n=new WeakMap,s=new gn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let U=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",U)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let M=a.attributes.position.count*S,R=1;M>e.maxTextureSize&&(R=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let A=new Float32Array(M*R*4*u),y=new va(A,M,R,u);y.type=Xi,y.needsUpdate=!0;let b=S*4;for(let L=0;L<u;L++){let I=m[L],C=x[L],z=v[L],N=M*R*4*L;for(let X=0;X<I.count;X++){let j=X*b;d===!0&&(s.fromBufferAttribute(I,X),A[N+j+0]=s.x,A[N+j+1]=s.y,A[N+j+2]=s.z,A[N+j+3]=0),g===!0&&(s.fromBufferAttribute(C,X),A[N+j+4]=s.x,A[N+j+5]=s.y,A[N+j+6]=s.z,A[N+j+7]=0),_===!0&&(s.fromBufferAttribute(z,X),A[N+j+8]=s.x,A[N+j+9]=s.y,A[N+j+10]=s.z,A[N+j+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new De(M,R)},n.set(a,f),a.addEventListener("dispose",U)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function vy(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var My={[uf]:"LINEAR_TONE_MAPPING",[ff]:"REINHARD_TONE_MAPPING",[df]:"CINEON_TONE_MAPPING",[pf]:"ACES_FILMIC_TONE_MAPPING",[gf]:"AGX_TONE_MAPPING",[xf]:"NEUTRAL_TONE_MAPPING",[mf]:"CUSTOM_TONE_MAPPING"};function Sy(i,e,t,n,s,r){let o=new _i(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ri;h.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let u=new Rc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Yn(h,u),d=new Ja(-1,1,1,-1,0,1),g=null,_=null,m=!1,x,v=null,S=[],M=!1;this.setSize=function(R,A){o.setSize(R,A),a!==null&&a.setSize(R,A),l!==null&&l.setSize(R,A);for(let y=0;y<S.length;y++){let b=S[y];b.setSize&&b.setSize(R,A)}},this.setEffects=function(R){S=R,M=S.length>0&&S[0].isRenderPass===!0;let A=o.width,y=o.height;S.length>0&&a===null&&(a=new _i(A,y,{type:as,depthBuffer:!1,stencilBuffer:!1}),l=new _i(A,y,{type:as,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&S.some(U=>U.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Vs(A,y),r===!0&&(c.format=Ws,c.type=Dr)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let U=0;U<S.length;U++){let L=S[U];L.setSize&&L.setSize(A,y),b&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(R,A){if(m||R.toneMapping===ws&&S.length===0)return!1;if(v=A,A!==null){let y=A.width,b=A.height;(o.width!==y||o.height!==b)&&this.setSize(y,b)}return M===!1&&R.setRenderTarget(o),x=R.toneMapping,R.toneMapping=ws,!0},this.hasRenderPass=function(){return M},this.end=function(R,A){R.toneMapping=x,m=!0;let y=o,b=a;for(let U=0;U<S.length;U++){let L=S[U];L.enabled!==!1&&(L.render(R,b,y,A),L.needsSwap!==!1&&(y=b,b=b===a?l:a))}if(g!==R.outputColorSpace||_!==R.toneMapping){g=R.outputColorSpace,_=R.toneMapping,u.defines={},Gt.getTransfer(g)===jt&&(u.defines.SRGB_TRANSFER="");let U=My[_];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,R.setRenderTarget(v),R.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var lm=new xi,cm=new Vs(1,1),hm=new La(1),um=new va,fm=new gc,dm=new Ia,Gp=[],Vp=[],Hp=new Float32Array(16),Wp=new Float32Array(9),Xp=new Float32Array(4);function No(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Gp[s];if(r===void 0&&(r=new Float32Array(s),Gp[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Zn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $n(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Dh(i,e){let t=Vp[e];t===void 0&&(t=new Int32Array(e),Vp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function by(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zn(t,e))return;i.uniform2fv(this.addr,e),$n(t,e)}}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Zn(t,e))return;i.uniform3fv(this.addr,e),$n(t,e)}}function Ay(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zn(t,e))return;i.uniform4fv(this.addr,e),$n(t,e)}}function Ey(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$n(t,e)}else{if(Zn(t,n))return;Xp.set(n),i.uniformMatrix2fv(this.addr,!1,Xp),$n(t,n)}}function Ry(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$n(t,e)}else{if(Zn(t,n))return;Wp.set(n),i.uniformMatrix3fv(this.addr,!1,Wp),$n(t,n)}}function Cy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Zn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$n(t,e)}else{if(Zn(t,n))return;Hp.set(n),i.uniformMatrix4fv(this.addr,!1,Hp),$n(t,n)}}function Iy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zn(t,e))return;i.uniform2iv(this.addr,e),$n(t,e)}}function Ly(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zn(t,e))return;i.uniform3iv(this.addr,e),$n(t,e)}}function Ny(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zn(t,e))return;i.uniform4iv(this.addr,e),$n(t,e)}}function Dy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Uy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Zn(t,e))return;i.uniform2uiv(this.addr,e),$n(t,e)}}function Fy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Zn(t,e))return;i.uniform3uiv(this.addr,e),$n(t,e)}}function Oy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Zn(t,e))return;i.uniform4uiv(this.addr,e),$n(t,e)}}function Uh(i){return i.version===0&&(i.compareFunction=Ef,i.needsUpdate=!0),i}function By(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Uh(cm):r=lm,t.setTexture2D(e||r,s)}function zy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||fm,s)}function ky(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Uh(hm):r=dm,t.setTextureCube(e||r,s)}function Gy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||um,s)}function Vy(i){switch(i){case 5126:return by;case 35664:return wy;case 35665:return Ty;case 35666:return Ay;case 35674:return Ey;case 35675:return Ry;case 35676:return Cy;case 5124:case 35670:return Iy;case 35667:case 35671:return Py;case 35668:case 35672:return Ly;case 35669:case 35673:return Ny;case 5125:return Dy;case 36294:return Uy;case 36295:return Fy;case 36296:return Oy;case 35678:case 36198:case 36298:case 36306:case 35682:return By;case 35679:case 36299:case 36307:return zy;case 35680:case 36300:case 36308:case 36293:return ky;case 36289:case 36303:case 36311:case 36292:return Gy}}function Hy(i,e){i.uniform1fv(this.addr,e)}function Wy(i,e){let t=No(e,this.size,2);i.uniform2fv(this.addr,t)}function Xy(i,e){let t=No(e,this.size,3);i.uniform3fv(this.addr,t)}function qy(i,e){let t=No(e,this.size,4);i.uniform4fv(this.addr,t)}function Yy(i,e){let t=No(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zy(i,e){let t=No(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function $y(i,e){let t=No(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Jy(i,e){i.uniform1iv(this.addr,e)}function Ky(i,e){i.uniform2iv(this.addr,e)}function jy(i,e){i.uniform3iv(this.addr,e)}function Qy(i,e){i.uniform4iv(this.addr,e)}function ev(i,e){i.uniform1uiv(this.addr,e)}function tv(i,e){i.uniform2uiv(this.addr,e)}function nv(i,e){i.uniform3uiv(this.addr,e)}function iv(i,e){i.uniform4uiv(this.addr,e)}function sv(i,e,t){let n=this.cache,s=e.length,r=Dh(t,s);Zn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Uh(cm):o=lm;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function rv(i,e,t){let n=this.cache,s=e.length,r=Dh(t,s);Zn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||fm,r[o])}function ov(i,e,t){let n=this.cache,s=e.length,r=Dh(t,s);Zn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Uh(hm):o=dm;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function av(i,e,t){let n=this.cache,s=e.length,r=Dh(t,s);Zn(n,r)||(i.uniform1iv(this.addr,r),$n(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||um,r[o])}function lv(i){switch(i){case 5126:return Hy;case 35664:return Wy;case 35665:return Xy;case 35666:return qy;case 35674:return Yy;case 35675:return Zy;case 35676:return $y;case 5124:case 35670:return Jy;case 35667:case 35671:return Ky;case 35668:case 35672:return jy;case 35669:case 35673:return Qy;case 5125:return ev;case 36294:return tv;case 36295:return nv;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return sv;case 35679:case 36299:case 36307:return rv;case 35680:case 36300:case 36308:case 36293:return ov;case 36289:case 36303:case 36311:case 36292:return av}}var zf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vy(t.type)}},kf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lv(t.type)}},Gf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Of=/(\w+)(\])?(\[|\.)?/g;function qp(i,e){i.seq.push(e),i.map[e.id]=e}function cv(i,e,t){let n=i.name,s=n.length;for(Of.lastIndex=0;;){let r=Of.exec(n),o=Of.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){qp(t,c===void 0?new zf(a,i,e):new kf(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Gf(a),qp(t,u)),t=u}}}var Lo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);cv(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Yp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var hv=37297,uv=0;function fv(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Zp=new mt;function dv(i){Gt._getMatrix(Zp,Gt.workingColorSpace,i);let e=`mat3( ${Zp.elements.map(t=>t.toFixed(4))} )`;switch(Gt.getTransfer(i)){case _a:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return ht("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $p(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+fv(i.getShaderSource(e),a)}else return r}function pv(i,e){let t=dv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var mv={[uf]:"Linear",[ff]:"Reinhard",[df]:"Cineon",[pf]:"ACESFilmic",[gf]:"AgX",[xf]:"Neutral",[mf]:"Custom"};function gv(i,e){let t=mv[e];return t===void 0?(ht("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ph=new H;function xv(){Gt.getLuminanceCoefficients(Ph);let i=Ph.x.toFixed(4),e=Ph.y.toFixed(4),t=Ph.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _v(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rl).join(`
`)}function yv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function rl(i){return i!==""}function Jp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Kp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Mv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vf(i){return i.replace(Mv,Sv)}function Sv(i,e){let t=Rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vf(t)}var bv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jp(i){return i.replace(bv,wv)}function wv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Tv={[Ir]:"SHADOWMAP_TYPE_PCF",[Eo]:"SHADOWMAP_TYPE_VSM"};function Av(i){return Tv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ev={[Co]:"ENVMAP_MODE_REFRACTION"};function Rv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Ev[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Cv={[Vc]:"ENVMAP_BLENDING_MULTIPLY",[fp]:"ENVMAP_BLENDING_MIX",[dp]:"ENVMAP_BLENDING_ADD"};function Iv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Cv[i.combine]||"ENVMAP_BLENDING_NONE"}function Pv(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Av(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Rv(t),u=Iv(t),f=_v(t),d=yv(r),g=s.createProgram(),_,m,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(rl).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(rl).join(`
`),m.length>0&&(m+=`
`)):(_=[Qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rl).join(`
`),m=[Qp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ws?"#define TONE_MAPPING":"",t.toneMapping!==ws?Rt.tonemapping_pars_fragment:"",t.toneMapping!==ws?gv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Rt.colorspace_pars_fragment,pv("linearToOutputTexel",t.outputColorSpace),xv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rl).join(`
`)),o=Vf(o),o=Jp(o,t),o=Kp(o,t),a=Vf(a),a=Jp(a,t),a=Kp(a,t),o=jp(o),a=jp(a),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Cf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Cf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+_+o,S=x+m+a,M=Yp(s,s.VERTEX_SHADER,v),R=Yp(s,s.FRAGMENT_SHADER,S);s.attachShader(g,M),s.attachShader(g,R),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(L){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",C=s.getShaderInfoLog(M)||"",z=s.getShaderInfoLog(R)||"",N=I.trim(),X=C.trim(),j=z.trim(),Y=!0,ue=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,R);else{let te=$p(s,M,"vertex"),le=$p(s,R,"fragment");pt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+N+`
`+te+`
`+le)}else N!==""?ht("WebGLProgram: Program Info Log:",N):(X===""||j==="")&&(ue=!1);ue&&(L.diagnostics={runnable:Y,programLog:N,vertexShader:{log:X,prefix:_},fragmentShader:{log:j,prefix:m}})}s.deleteShader(M),s.deleteShader(R),y=new Lo(s,g),b=vv(s,g)}let y;this.getUniforms=function(){return y===void 0&&A(this),y};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,hv)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uv++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=R,this}var Lv=0,Hf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Wf(e),t.set(e,n)),n}},Wf=class{constructor(e){this.id=Lv++,this.code=e,this.usedTimes=0}};function Nv(i){return i===dr||i===nl||i===il}function Dv(i,e,t,n,s,r){let o=new Ma,a=new Hf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,b,U,L,I,C){let z=L.fog,N=I.geometry,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,j=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,Y=e.get(y.envMap||X,j),ue=f[y.type],te=n.precision;y.precision!==null&&(te=n.getMaxPrecision(y.precision),te!==y.precision&&ht("WebGLProgram.getParameters:",y.precision,"not supported, using",te,"instead."));let le=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,K=le!==void 0?le.length:0,me=0;N.morphAttributes.position!==void 0&&(me=1),N.morphAttributes.normal!==void 0&&(me=2),N.morphAttributes.color!==void 0&&(me=3);let Ve,Q,ve,We;if(ue){let Oe=As[ue];Ve=Oe.vertexShader,Q=Oe.fragmentShader}else{Ve=y.vertexShader,Q=y.fragmentShader;let Oe=a.getVertexShaderStage(y),sn=a.getFragmentShaderStage(y);a.update(y,Oe,sn),ve=Oe.id,We=sn.id}let ot=i.getRenderTarget(),Fe=i.state.buffers.depth.getReversed(),at=I.isInstancedMesh===!0,yn=I.isBatchedMesh===!0,ft=!!y.map,It=!!y.matcap,Ut=!!Y,he=Ut&&Y.isPMREMTexture===!0,Te=!!y.aoMap,Se=!!y.lightMap,He=!!y.bumpMap&&y.wireframe===!1,Ue=!!y.normalMap,St=!!y.displacementMap,Qe=!!y.emissiveMap,Ft=!!y.metalnessMap,Bt=!!y.roughnessMap,Zt=y.anisotropy>0,V=y.clearcoat>0,zn=y.diffuseRoughness>0,Nt=y.dispersion>0,cn=y.retroreflectivity>0,Ie=y.iridescence>0,Nn=y.sheen>0,lt=y.transmission>0,gt=Zt&&!!y.anisotropyMap,P=V&&!!y.clearcoatMap,w=V&&!!y.clearcoatNormalMap,Z=V&&!!y.clearcoatRoughnessMap,ge=zn&&!!y.diffuseRoughnessMap,ce=Ie&&!!y.iridescenceMap,be=Ie&&!!y.iridescenceThicknessMap,Pe=Nn&&!!y.sheenColorMap,ie=Nn&&!!y.sheenRoughnessMap,oe=!!y.specularMap,Ae=!!y.specularColorMap,F=!!y.specularIntensityMap,ae=lt&&!!y.transmissionMap,ne=lt&&!!y.thicknessMap,Ee=!!y.gradientMap,_e=!!y.alphaMap,we=y.alphaTest>0,tt=!!y.alphaHash,Et=!!y.extensions,xe=ws;y.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(xe=i.toneMapping);let st=he?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Tt={shaderID:ue,shaderType:y.type,shaderName:y.name,vertexShader:Ve,fragmentShader:Q,defines:y.defines,customVertexShaderID:ve,customFragmentShaderID:We,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:te,batching:yn,batchingColor:yn&&I._colorsTexture!==null,instancing:at,instancingColor:at&&I.instanceColor!==null,instancingMorph:at&&I.morphTexture!==null,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Gt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ft,matcap:It,envMap:Ut,envMapMode:Ut&&Y.mapping,envMapPMREM:he,envMapMaxLod:he?st.length-1:null,envMapSize:he?st[0].width:null,aoMap:Te,lightMap:Se,bumpMap:He,normalMap:Ue,displacementMap:St,emissiveMap:Qe,normalMapObjectSpace:Ue&&y.normalMapType===gp,normalMapTangentSpace:Ue&&y.normalMapType===Ch,packedNormalMap:Ue&&y.normalMapType===Ch&&Nv(y.normalMap.format),metalnessMap:Ft,roughnessMap:Bt,anisotropy:Zt,anisotropyMap:gt,clearcoat:V,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:Z,diffuseRoughness:zn,diffuseRoughnessMap:ge,dispersion:Nt,retroreflection:cn,iridescence:Ie,iridescenceMap:ce,iridescenceThicknessMap:be,sheen:Nn,sheenColorMap:Pe,sheenRoughnessMap:ie,specularMap:oe,specularColorMap:Ae,specularIntensityMap:F,transmission:lt,transmissionMap:ae,thicknessMap:ne,gradientMap:Ee,opaque:y.transparent===!1&&y.blending===Ro&&y.alphaToCoverage===!1,alphaMap:_e,alphaTest:we,alphaHash:tt,combine:y.combine,mapUv:ft&&d(y.map.channel),aoMapUv:Te&&d(y.aoMap.channel),lightMapUv:Se&&d(y.lightMap.channel),bumpMapUv:He&&d(y.bumpMap.channel),normalMapUv:Ue&&d(y.normalMap.channel),displacementMapUv:St&&d(y.displacementMap.channel),emissiveMapUv:Qe&&d(y.emissiveMap.channel),metalnessMapUv:Ft&&d(y.metalnessMap.channel),roughnessMapUv:Bt&&d(y.roughnessMap.channel),anisotropyMapUv:gt&&d(y.anisotropyMap.channel),clearcoatMapUv:P&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ge&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:be&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:ie&&d(y.sheenRoughnessMap.channel),specularMapUv:oe&&d(y.specularMap.channel),specularColorMapUv:Ae&&d(y.specularColorMap.channel),specularIntensityMapUv:F&&d(y.specularIntensityMap.channel),transmissionMapUv:ae&&d(y.transmissionMap.channel),thicknessMapUv:ne&&d(y.thicknessMap.channel),alphaMapUv:_e&&d(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Ue||Zt),vertexNormals:!!N.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(ft||_e),fog:!!z,useFog:y.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||N.attributes.normal===void 0&&Ue===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Fe,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:K,morphTextureStride:me,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:C.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:ft&&y.map.isVideoTexture===!0&&Gt.getTransfer(y.map.colorSpace)===jt,decodeVideoTextureEmissive:Qe&&y.emissiveMap.isVideoTexture===!0&&Gt.getTransfer(y.emissiveMap.colorSpace)===jt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===bs,flipSided:y.side===yi,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Et&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&y.extensions.multiDraw===!0||yn)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Tt.vertexUv1s=l.has(1),Tt.vertexUv2s=l.has(2),Tt.vertexUv3s=l.has(3),l.clear(),Tt}function _(y){let b=[];if(y.shaderID?b.push(y.shaderID):(b.push(y.customVertexShaderID),b.push(y.customFragmentShaderID)),y.defines!==void 0)for(let U in y.defines)b.push(U),b.push(y.defines[U]);return y.isRawShaderMaterial===!1&&(m(b,y),x(b,y),b.push(i.outputColorSpace)),b.push(y.customProgramCacheKey),b.join()}function m(y,b){y.push(b.precision),y.push(b.outputColorSpace),y.push(b.envMapMode),y.push(b.envMapPMREM),y.push(b.envMapMaxLod),y.push(b.envMapSize),y.push(b.mapUv),y.push(b.alphaMapUv),y.push(b.lightMapUv),y.push(b.aoMapUv),y.push(b.bumpMapUv),y.push(b.normalMapUv),y.push(b.displacementMapUv),y.push(b.emissiveMapUv),y.push(b.metalnessMapUv),y.push(b.roughnessMapUv),y.push(b.anisotropyMapUv),y.push(b.clearcoatMapUv),y.push(b.clearcoatNormalMapUv),y.push(b.clearcoatRoughnessMapUv),y.push(b.diffuseRoughnessMapUv),y.push(b.iridescenceMapUv),y.push(b.iridescenceThicknessMapUv),y.push(b.sheenColorMapUv),y.push(b.sheenRoughnessMapUv),y.push(b.specularMapUv),y.push(b.specularColorMapUv),y.push(b.specularIntensityMapUv),y.push(b.transmissionMapUv),y.push(b.thicknessMapUv),y.push(b.combine),y.push(b.fogExp2),y.push(b.sizeAttenuation),y.push(b.morphTargetsCount),y.push(b.numSunLights),y.push(b.numDirLights),y.push(b.numPointLights),y.push(b.numSpotLights),y.push(b.numSpotLightMaps),y.push(b.numHemiLights),y.push(b.numRectAreaLights),y.push(b.numSunLightShadows),y.push(b.numDirLightShadows),y.push(b.numPointLightShadows),y.push(b.numSpotLightShadows),y.push(b.numSpotLightShadowsWithMaps),y.push(b.numLightProbes),y.push(b.numLightProbeGrids),y.push(b.shadowMapType),y.push(b.toneMapping),y.push(b.numClippingPlanes),y.push(b.numClipIntersection),y.push(b.depthPacking)}function x(y,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let b=f[y.type],U;if(b){let L=As[b];U=Dp.clone(L.uniforms)}else U=y.uniforms;return U}function S(y,b){let U=h.get(b);return U!==void 0?++U.usedTimes:(U=new Pv(i,b,y,s),c.push(U),h.set(b,U)),U}function M(y){if(--y.usedTimes===0){let b=c.indexOf(y);c[b]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function R(y){a.remove(y)}function A(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:M,releaseShaderCache:R,programs:c,dispose:A}}function Uv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Fv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function em(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,g,_,m,x){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:g,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:x},i[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=g,v.materialVariant=o(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=m,v.group=x),e++,v}function l(f,d,g,_,m,x,v){v.reversedDepth===!0&&(m=-m);let S=a(f,d,g,_,m,x);g.transmission>0?n.push(S):g.transparent===!0?s.push(S):t.push(S)}function c(f,d,g,_,m,x){let v=a(f,d,g,_,m,x);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,d){t.length>1&&t.sort(f||Fv),n.length>1&&n.sort(d||em),s.length>1&&s.sort(d||em)}function u(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Ov(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new tm,i.set(n,[o])):s>=r.length?(o=new tm,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Bv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new bt};break;case"SpotLight":t={position:new H,direction:new H,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new bt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":t={color:new bt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function zv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var kv=0;function Gv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Vv(i){let e=new Bv,t=zv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let s=new H,r=new qt,o=new qt;function a(c){let h=0,u=0,f=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let d=0,g=0,_=0,m=0,x=0,v=0,S=0,M=0,R=0,A=0,y=0,b=0,U=0,L=0;c.sort(Gv);for(let C=0,z=c.length;C<z;C++){let N=c[C],X=N.color,j=N.intensity,Y=N.distance,ue=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===dr?ue=N.shadow.map.texture:ue=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=X.r*j,u+=X.g*j,f+=X.b*j;else if(N.isLightProbe){for(let te=0;te<9;te++)n.probe[te].addScaledVector(N.sh.coefficients[te],j);L++}else if(N.isSunLight){let te=e.get(N);if(te.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let le=N.shadow,K=t.get(N);K.shadowIntensity=le.intensity,K.shadowBias=le.bias,K.shadowNormalBias=le.normalBias,K.shadowRadius=le.radius,K.shadowMapSize.copy(le.mapSize).multiply(le.getFrameExtents()),n.sunShadow[g]=K,n.sunShadowMap[g]=ue;let me=le.getViewportCount();for(let Ve=0;Ve<me;Ve++)n.sunShadowMatrix[_+Ve]=le.getMatrix(Ve),n.sunShadowCascade[_+Ve]=le._cascadeData[Ve];_+=me,g++}n.sun[d]=te,d++}else if(N.isDirectionalLight){let te=e.get(N);if(te.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let le=N.shadow,K=t.get(N);K.shadowIntensity=le.intensity,K.shadowBias=le.bias,K.shadowNormalBias=le.normalBias,K.shadowRadius=le.radius,K.shadowMapSize=le.mapSize,n.directionalShadow[m]=K,n.directionalShadowMap[m]=ue,n.directionalShadowMatrix[m]=N.shadow.matrix,R++}n.directional[m]=te,m++}else if(N.isSpotLight){let te=e.get(N);te.position.setFromMatrixPosition(N.matrixWorld),te.color.copy(X).multiplyScalar(j),te.distance=Y,te.coneCos=Math.cos(N.angle),te.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),te.decay=N.decay,n.spot[v]=te;let le=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,le.updateMatrices(N),N.castShadow&&U++),n.spotLightMatrix[v]=le.matrix,N.castShadow){let K=t.get(N);K.shadowIntensity=le.intensity,K.shadowBias=le.bias,K.shadowNormalBias=le.normalBias,K.shadowRadius=le.radius,K.shadowMapSize=le.mapSize,n.spotShadow[v]=K,n.spotShadowMap[v]=ue,y++}v++}else if(N.isRectAreaLight){let te=e.get(N);te.color.copy(X).multiplyScalar(j),te.halfWidth.set(N.width*.5,0,0),te.halfHeight.set(0,N.height*.5,0),n.rectArea[S]=te,S++}else if(N.isPointLight){let te=e.get(N);if(te.color.copy(N.color).multiplyScalar(N.intensity),te.distance=N.distance,te.decay=N.decay,N.castShadow){let le=N.shadow,K=t.get(N);K.shadowIntensity=le.intensity,K.shadowBias=le.bias,K.shadowNormalBias=le.normalBias,K.shadowRadius=le.radius,K.shadowMapSize=le.mapSize,K.shadowCameraNear=le.camera.near,K.shadowCameraFar=le.camera.far,n.pointShadow[x]=K,n.pointShadowMap[x]=ue,n.pointShadowMatrix[x]=N.shadow.matrix,A++}n.point[x]=te,x++}else if(N.isHemisphereLight){let te=e.get(N);te.skyColor.copy(N.color).multiplyScalar(j),te.groundColor.copy(N.groundColor).multiplyScalar(j),n.hemi[M]=te,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.sunLength!==d||I.directionalLength!==m||I.pointLength!==x||I.spotLength!==v||I.rectAreaLength!==S||I.hemiLength!==M||I.numSunShadows!==g||I.numDirectionalShadows!==R||I.numPointShadows!==A||I.numSpotShadows!==y||I.numSpotMaps!==b||I.numLightProbes!==L)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=x,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=A,n.pointShadowMap.length=A,n.pointShadowMatrix.length=A,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+b-U,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=L,I.sunLength=d,I.directionalLength=m,I.pointLength=x,I.spotLength=v,I.rectAreaLength=S,I.hemiLength=M,I.numSunShadows=g,I.numDirectionalShadows=R,I.numPointShadows=A,I.numSpotShadows=y,I.numSpotMaps=b,I.numLightProbes=L,n.version=kv++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0,m=0,x=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let M=c[v];if(M.isSunLight){let R=n.sun[u];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(x),u++}else if(M.isDirectionalLight){let R=n.directional[f];R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),f++}else if(M.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),g++}else if(M.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(x),o.identity(),r.copy(M.matrixWorld),r.premultiply(x),o.extractRotation(r),R.halfWidth.set(M.width*.5,0,0),R.halfHeight.set(0,M.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let R=n.point[d];R.position.setFromMatrixPosition(M.matrixWorld),R.position.applyMatrix4(x),d++}else if(M.isHemisphereLight){let R=n.hemi[m];R.direction.setFromMatrixPosition(M.matrixWorld),R.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:n}}function nm(i){let e=new Vv(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Hv(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new nm(i),e.set(s,[a])):r>=o.length?(a=new nm(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Wv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xv=`uniform sampler2D shadow_pass;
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
}`,qv=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Yv=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],im=new qt,sl=new H,Bf=new H;function Zv(i,e,t){let n=new vs,s=new De,r=new De,o=new gn,a=new Cc,l=new Ic,c={},h=t.maxTextureSize,u={[fr]:yi,[yi]:fr,[bs]:bs},f=new Wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:Wv,fragmentShader:Xv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new ri;g.setAttribute("position",new Ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Yn(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ir;let x=this.type;this.render=function(A,y,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;this.type===Y0&&(ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ir);let U=i.getRenderTarget(),L=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Pr),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let z=x!==this.type;z&&y.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(X=>X.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,X=A.length;N<X;N++){let j=A[N],Y=j.shadow;if(Y===void 0){ht("WebGLShadowMap:",j,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let ue=Y.getFrameExtents();s.multiply(ue),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ue.x),s.x=r.x*ue.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ue.y),s.y=r.y*ue.y,Y.mapSize.y=r.y));let te=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=te,Y.map===null||z===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Eo){if(j.isPointLight){ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new _i(s.x,s.y,{format:dr,type:as,minFilter:gi,magFilter:gi,generateMipmaps:!1}),Y.map.texture.name=j.name+".shadowMap",Y.map.depthTexture=new Vs(s.x,s.y,Xi),Y.map.depthTexture.name=j.name+".shadowMapDepth",Y.map.depthTexture.format=zs,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Qn,Y.map.depthTexture.magFilter=Qn}else j.isPointLight?(Y.map=new ol(s.x),Y.map.depthTexture=new La(s.x,os)):(Y.map=new _i(s.x,s.y),Y.map.depthTexture=new Vs(s.x,s.y,os)),Y.map.depthTexture.name=j.name+".shadowMap",Y.map.depthTexture.format=zs,this.type===Ir?(Y.map.depthTexture.compareFunction=te?Af:Tf,Y.map.depthTexture.minFilter=gi,Y.map.depthTexture.magFilter=gi):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Qn,Y.map.depthTexture.magFilter=Qn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let le=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();j.isPointLight!==!0&&Y.updateMatrices(j,b);let K=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:b.layers;for(let me=0;me<le;me++){let Ve=Y.getCamera(me);if(j.isPointLight){let Q=Y.camera,ve=Y.matrix,We=j.distance||Q.far;We!==Q.far&&(Q.far=We,Q.updateProjectionMatrix()),sl.setFromMatrixPosition(j.matrixWorld),Q.position.copy(sl),Bf.copy(Q.position),Bf.add(qv[me]),Q.up.copy(Yv[me]),Q.lookAt(Bf),Q.updateMatrixWorld(),ve.makeTranslation(-sl.x,-sl.y,-sl.z),im.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(im,Q.coordinateSystem,Q.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,me),i.clear();else{me===0&&(i.setRenderTarget(Y.map),i.clear());let Q=Y.getViewport(me);o.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),C.viewport(o)}n=Y.getFrustum(me),M(y,b,Ve,j,K,this.type)}Y.isPointLightShadow!==!0&&this.type===Eo&&v(Y,b),Y.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(U,L,I)};function v(A,y){let b=e.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new _i(s.x,s.y,{format:dr,type:as}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),f.uniforms.shadow_pass.value=A.map.depthTexture,f.uniforms.resolution.value.set(A.map.width,A.map.height),f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(y,null,b,f,_,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(y,null,b,d,_,null)}function S(A,y,b,U){let L=null,I=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)L=I;else if(L=b.isPointLight===!0?l:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let C=L.uuid,z=y.uuid,N=c[C];N===void 0&&(N={},c[C]=N);let X=N[z];X===void 0&&(X=L.clone(),N[z]=X,y.addEventListener("dispose",R)),L=X}if(L.visible=y.visible,L.wireframe=y.wireframe,U===Eo?L.side=y.shadowSide!==null?y.shadowSide:y.side:L.side=y.shadowSide!==null?y.shadowSide:u[y.side],L.alphaMap=y.alphaMap,L.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,L.map=y.map,L.clipShadows=y.clipShadows,L.clippingPlanes=y.clippingPlanes,L.clipIntersection=y.clipIntersection,L.displacementMap=y.displacementMap,L.displacementScale=y.displacementScale,L.displacementBias=y.displacementBias,L.wireframeLinewidth=y.wireframeLinewidth,L.linewidth=y.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let C=i.properties.get(L);C.light=b}return L}function M(A,y,b,U,L,I){if(A.visible===!1)return;if(A.layers.test(L)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&I===Eo)&&(!A.frustumCulled||A.intersectsFrustum(n))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let N=e.update(A),X=A.material;if(Array.isArray(X)){let j=N.groups;for(let Y=0,ue=j.length;Y<ue;Y++){let te=j[Y],le=X[te.materialIndex];if(le&&le.visible){let K=S(A,le,U,I);A.onBeforeShadow(i,A,y,b,N,K,te),i.renderBufferDirect(b,null,N,K,A,te),A.onAfterShadow(i,A,y,b,N,K,te)}}}else if(X.visible){let j=S(A,X,U,I);A.onBeforeShadow(i,A,y,b,N,j,null),i.renderBufferDirect(b,null,N,j,A,null),A.onAfterShadow(i,A,y,b,N,j,null)}}let z=A.children;for(let N=0,X=z.length;N<X;N++)M(z[N],y,b,U,L,I)}function R(A){A.target.removeEventListener("dispose",R);for(let b in c){let U=c[b],L=A.target.uuid;L in U&&(U[L].dispose(),delete U[L])}}}function $v(i,e){function t(){let F=!1,ae=new gn,ne=null,Ee=new gn(0,0,0,0);return{setMask:function(_e){ne!==_e&&!F&&(i.colorMask(_e,_e,_e,_e),ne=_e)},setLocked:function(_e){F=_e},setClear:function(_e,we,tt,Et,xe){xe===!0&&(_e*=Et,we*=Et,tt*=Et),ae.set(_e,we,tt,Et),Ee.equals(ae)===!1&&(i.clearColor(_e,we,tt,Et),Ee.copy(ae))},reset:function(){F=!1,ne=null,Ee.set(-1,0,0,0)}}}function n(){let F=!1,ae=!1,ne=null,Ee=null,_e=null;return{setReversed:function(we){if(ae!==we){let tt=e.get("EXT_clip_control");we?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),ae=we;let Et=_e;_e=null,this.setClear(Et)}},getReversed:function(){return ae},setTest:function(we){we?Fe(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(we){ne!==we&&!F&&(i.depthMask(we),ne=we)},setFunc:function(we){if(ae&&(we=Ep[we]),Ee!==we){switch(we){case ic:i.depthFunc(i.NEVER);break;case sc:i.depthFunc(i.ALWAYS);break;case rc:i.depthFunc(i.LESS);break;case fo:i.depthFunc(i.LEQUAL);break;case oc:i.depthFunc(i.EQUAL);break;case ac:i.depthFunc(i.GEQUAL);break;case lc:i.depthFunc(i.GREATER);break;case cc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ee=we}},setLocked:function(we){F=we},setClear:function(we){_e!==we&&(_e=we,ae&&(we=1-we),i.clearDepth(we))},reset:function(){F=!1,ne=null,Ee=null,_e=null,ae=!1}}}function s(){let F=!1,ae=null,ne=null,Ee=null,_e=null,we=null,tt=null,Et=null,xe=null;return{setTest:function(st){F||(st?Fe(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(st){ae!==st&&!F&&(i.stencilMask(st),ae=st)},setFunc:function(st,Tt,Oe){(ne!==st||Ee!==Tt||_e!==Oe)&&(i.stencilFunc(st,Tt,Oe),ne=st,Ee=Tt,_e=Oe)},setOp:function(st,Tt,Oe){(we!==st||tt!==Tt||Et!==Oe)&&(i.stencilOp(st,Tt,Oe),we=st,tt=Tt,Et=Oe)},setLocked:function(st){F=st},setClear:function(st){xe!==st&&(i.clearStencil(st),xe=st)},reset:function(){F=!1,ae=null,ne=null,Ee=null,_e=null,we=null,tt=null,Et=null,xe=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],_=null,m=!1,x=null,v=null,S=null,M=null,R=null,A=null,y=null,b=new bt(0,0,0),U=0,L=!1,I=null,C=null,z=null,N=null,X=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,ue=0,te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?(ue=parseFloat(/^WebGL (\d)/.exec(te)[1]),Y=ue>=1):te.indexOf("OpenGL ES")!==-1&&(ue=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),Y=ue>=2);let le=null,K={},me=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),Q=new gn().fromArray(me),ve=new gn().fromArray(Ve);function We(F,ae,ne,Ee){let _e=new Uint8Array(4),we=i.createTexture();i.bindTexture(F,we),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let tt=0;tt<ne;tt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ae,0,i.RGBA,1,1,Ee,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(ae+tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return we}let ot={};ot[i.TEXTURE_2D]=We(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=We(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=We(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=We(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Fe(i.DEPTH_TEST),o.setFunc(fo),He(!1),Ue(rf),Fe(i.CULL_FACE),Te(Pr);function Fe(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function at(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function yn(F,ae){return f[F]!==ae?(i.bindFramebuffer(F,ae),f[F]=ae,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ae),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ae),!0):!1}function ft(F,ae){let ne=g,Ee=!1;if(F){ne=d.get(ae),ne===void 0&&(ne=[],d.set(ae,ne));let _e=F.textures;if(ne.length!==_e.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let we=0,tt=_e.length;we<tt;we++)ne[we]=i.COLOR_ATTACHMENT0+we;ne.length=_e.length,Ee=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,Ee=!0);Ee&&i.drawBuffers(ne)}function It(F){return _!==F?(i.useProgram(F),_=F,!0):!1}let Ut={[Lr]:i.FUNC_ADD,[$0]:i.FUNC_SUBTRACT,[J0]:i.FUNC_REVERSE_SUBTRACT};Ut[K0]=i.MIN,Ut[j0]=i.MAX;let he={[Q0]:i.ZERO,[ep]:i.ONE,[tp]:i.SRC_COLOR,[cf]:i.SRC_ALPHA,[ap]:i.SRC_ALPHA_SATURATE,[rp]:i.DST_COLOR,[ip]:i.DST_ALPHA,[np]:i.ONE_MINUS_SRC_COLOR,[hf]:i.ONE_MINUS_SRC_ALPHA,[op]:i.ONE_MINUS_DST_COLOR,[sp]:i.ONE_MINUS_DST_ALPHA,[lp]:i.CONSTANT_COLOR,[cp]:i.ONE_MINUS_CONSTANT_COLOR,[hp]:i.CONSTANT_ALPHA,[up]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(F,ae,ne,Ee,_e,we,tt,Et,xe,st){if(F===Pr){m===!0&&(at(i.BLEND),m=!1);return}if(m===!1&&(Fe(i.BLEND),m=!0),F!==Z0){if(F!==x||st!==L){if((v!==Lr||R!==Lr)&&(i.blendEquation(i.FUNC_ADD),v=Lr,R=Lr),st)switch(F){case Ro:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case of:i.blendFunc(i.ONE,i.ONE);break;case af:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:pt("WebGLState: Invalid blending: ",F);break}else switch(F){case Ro:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case of:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case af:pt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lf:pt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pt("WebGLState: Invalid blending: ",F);break}S=null,M=null,A=null,y=null,b.set(0,0,0),U=0,x=F,L=st}return}_e=_e||ae,we=we||ne,tt=tt||Ee,(ae!==v||_e!==R)&&(i.blendEquationSeparate(Ut[ae],Ut[_e]),v=ae,R=_e),(ne!==S||Ee!==M||we!==A||tt!==y)&&(i.blendFuncSeparate(he[ne],he[Ee],he[we],he[tt]),S=ne,M=Ee,A=we,y=tt),(Et.equals(b)===!1||xe!==U)&&(i.blendColor(Et.r,Et.g,Et.b,xe),b.copy(Et),U=xe),x=F,L=!1}function Se(F,ae){F.side===bs?at(i.CULL_FACE):Fe(i.CULL_FACE);let ne=F.side===yi;ae&&(ne=!ne),He(ne),F.blending===Ro&&F.transparent===!1?Te(Pr):Te(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Ee=F.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Qe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Fe(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function He(F){I!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),I=F)}function Ue(F){F!==X0?(Fe(i.CULL_FACE),F!==C&&(F===rf?i.cullFace(i.BACK):F===q0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),C=F}function St(F){F!==z&&(Y&&i.lineWidth(F),z=F)}function Qe(F,ae,ne){F?(Fe(i.POLYGON_OFFSET_FILL),(N!==ae||X!==ne)&&(N=ae,X=ne,o.getReversed()&&(ae=-ae,ne=-ne),i.polygonOffset(ae,ne))):at(i.POLYGON_OFFSET_FILL)}function Ft(F){F?Fe(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function Bt(F){F===void 0&&(F=i.TEXTURE0+j-1),le!==F&&(i.activeTexture(F),le=F)}function Zt(F,ae,ne){ne===void 0&&(le===null?ne=i.TEXTURE0+j-1:ne=le);let Ee=K[ne];Ee===void 0&&(Ee={type:void 0,texture:void 0},K[ne]=Ee),(Ee.type!==F||Ee.texture!==ae)&&(le!==ne&&(i.activeTexture(ne),le=ne),i.bindTexture(F,ae||ot[F]),Ee.type=F,Ee.texture=ae)}function V(){let F=K[le];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function zn(){try{i.compressedTexImage2D(...arguments)}catch(F){pt("WebGLState:",F)}}function Nt(){try{i.compressedTexImage3D(...arguments)}catch(F){pt("WebGLState:",F)}}function cn(){try{i.texSubImage2D(...arguments)}catch(F){pt("WebGLState:",F)}}function Ie(){try{i.texSubImage3D(...arguments)}catch(F){pt("WebGLState:",F)}}function Nn(){try{i.compressedTexSubImage2D(...arguments)}catch(F){pt("WebGLState:",F)}}function lt(){try{i.compressedTexSubImage3D(...arguments)}catch(F){pt("WebGLState:",F)}}function gt(){try{i.texStorage2D(...arguments)}catch(F){pt("WebGLState:",F)}}function P(){try{i.texStorage3D(...arguments)}catch(F){pt("WebGLState:",F)}}function w(){try{i.texImage2D(...arguments)}catch(F){pt("WebGLState:",F)}}function Z(){try{i.texImage3D(...arguments)}catch(F){pt("WebGLState:",F)}}function ge(F){return u[F]!==void 0?u[F]:i.getParameter(F)}function ce(F,ae){u[F]!==ae&&(i.pixelStorei(F,ae),u[F]=ae)}function be(F){Q.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Q.copy(F))}function Pe(F){ve.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),ve.copy(F))}function ie(F,ae){let ne=c.get(ae);ne===void 0&&(ne=new WeakMap,c.set(ae,ne));let Ee=ne.get(F);Ee===void 0&&(Ee=i.getUniformBlockIndex(ae,F.name),i.uniformBlockBinding(ae,Ee,Ee),ne.set(F,Ee))}function oe(F,ae,ne){let _e=c.get(ae).get(F);l[_e]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,_e,ne),l[_e]=ne)}function Ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},le=null,K={},f={},l={},d=new WeakMap,g=[],_=null,m=!1,x=null,v=null,S=null,M=null,R=null,A=null,y=null,b=new bt(0,0,0),U=0,L=!1,I=null,C=null,z=null,N=null,X=null,Q.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Fe,disable:at,bindFramebuffer:yn,drawBuffers:ft,useProgram:It,setBlending:Te,setMaterial:Se,setFlipSided:He,setCullFace:Ue,setLineWidth:St,setPolygonOffset:Qe,setScissorTest:Ft,activeTexture:Bt,bindTexture:Zt,unbindTexture:V,compressedTexImage2D:zn,compressedTexImage3D:Nt,texImage2D:w,texImage3D:Z,pixelStorei:ce,getParameter:ge,updateUBOMapping:ie,uniformBlockBinding:oe,texStorage2D:gt,texStorage3D:P,texSubImage2D:cn,texSubImage3D:Ie,compressedTexSubImage2D:Nn,compressedTexSubImage3D:lt,scissor:be,viewport:Pe,reset:Ae}}function Jv(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new De,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,_=new FinalizationRegistry(P=>g.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(P,w){return m?new OffscreenCanvas(P,w):ya("canvas")}function v(P,w,Z){let ge=1,ce=gt(P);if((ce.width>Z||ce.height>Z)&&(ge=Z/Math.max(ce.width,ce.height)),ge<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let be=Math.floor(ge*ce.width),Pe=Math.floor(ge*ce.height);f===void 0&&(f=x(be,Pe));let ie=w?x(be,Pe):f;return ie.width=be,ie.height=Pe,ie.getContext("2d").drawImage(P,0,0,be,Pe),ht("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+be+"x"+Pe+")."),ie}else return"data"in P&&ht("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),P;return P}function S(P){return P.generateMipmaps}function M(P){i.generateMipmap(P)}function R(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(P,w,Z,ge,ce,be=!1){if(P!==null){if(i[P]!==void 0)return i[P];ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Pe;ge&&(Pe=e.get("EXT_texture_norm16"),Pe||ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ie=w;if(w===i.RED&&(Z===i.FLOAT&&(ie=i.R32F),Z===i.HALF_FLOAT&&(ie=i.R16F),Z===i.UNSIGNED_BYTE&&(ie=i.R8),Z===i.UNSIGNED_SHORT&&Pe&&(ie=Pe.R16_EXT),Z===i.SHORT&&Pe&&(ie=Pe.R16_SNORM_EXT)),w===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ie=i.R8UI),Z===i.UNSIGNED_SHORT&&(ie=i.R16UI),Z===i.UNSIGNED_INT&&(ie=i.R32UI),Z===i.BYTE&&(ie=i.R8I),Z===i.SHORT&&(ie=i.R16I),Z===i.INT&&(ie=i.R32I)),w===i.RG&&(Z===i.FLOAT&&(ie=i.RG32F),Z===i.HALF_FLOAT&&(ie=i.RG16F),Z===i.UNSIGNED_BYTE&&(ie=i.RG8),Z===i.UNSIGNED_SHORT&&Pe&&(ie=Pe.RG16_EXT),Z===i.SHORT&&Pe&&(ie=Pe.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ie=i.RG8UI),Z===i.UNSIGNED_SHORT&&(ie=i.RG16UI),Z===i.UNSIGNED_INT&&(ie=i.RG32UI),Z===i.BYTE&&(ie=i.RG8I),Z===i.SHORT&&(ie=i.RG16I),Z===i.INT&&(ie=i.RG32I)),w===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ie=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(ie=i.RGB16UI),Z===i.UNSIGNED_INT&&(ie=i.RGB32UI),Z===i.BYTE&&(ie=i.RGB8I),Z===i.SHORT&&(ie=i.RGB16I),Z===i.INT&&(ie=i.RGB32I)),w===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(ie=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(ie=i.RGBA16UI),Z===i.UNSIGNED_INT&&(ie=i.RGBA32UI),Z===i.BYTE&&(ie=i.RGBA8I),Z===i.SHORT&&(ie=i.RGBA16I),Z===i.INT&&(ie=i.RGBA32I)),w===i.RGB&&(Z===i.UNSIGNED_SHORT&&Pe&&(ie=Pe.RGB16_EXT),Z===i.SHORT&&Pe&&(ie=Pe.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(ie=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(ie=i.R11F_G11F_B10F)),w===i.RGBA){let oe=be?_a:Gt.getTransfer(ce);Z===i.FLOAT&&(ie=i.RGBA32F),Z===i.HALF_FLOAT&&(ie=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(ie=oe===jt?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Pe&&(ie=Pe.RGBA16_EXT),Z===i.SHORT&&Pe&&(ie=Pe.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(ie=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(ie=i.RGB5_A1)}return(ie===i.R16F||ie===i.R32F||ie===i.RG16F||ie===i.RG32F||ie===i.RGBA16F||ie===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ie}function y(P,w){let Z;return P?w===null||w===os||w===Dr?Z=i.DEPTH24_STENCIL8:w===Xi?Z=i.DEPTH32F_STENCIL8:w===Io&&(Z=i.DEPTH24_STENCIL8,ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===os||w===Dr?Z=i.DEPTH_COMPONENT24:w===Xi?Z=i.DEPTH_COMPONENT32F:w===Io&&(Z=i.DEPTH_COMPONENT16),Z}function b(P,w){return S(P)===!0||P.isFramebufferTexture&&P.minFilter!==Qn&&P.minFilter!==gi?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function U(P){let w=new WeakRef(P);n.get(P).__ref=w,g.add(w),_.register(P,w,w)}function L(P){let w=n.get(P).__ref;w!==void 0&&(g.delete(w),_.unregister(w))}function I(P){z(P.target)}function C(P){N(P.target)}function z(P){P.removeEventListener("dispose",I),L(P),j(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function N(P){P.removeEventListener("dispose",C),L(P),ue(P)}function X(){for(let P of g){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?N(w):z(w))}g.clear(),u.clear()}function j(P){let w=n.get(P);if(w.__webglInit===void 0)return;let Z=P.source,ge=d.get(Z);if(ge){let ce=ge[w.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&Y(P),Object.keys(ge).length===0&&d.delete(Z)}n.remove(P)}function Y(P){let w=n.get(P);i.deleteTexture(w.__webglTexture);let Z=P.source,ge=d.get(Z);delete ge[w.__cacheKey],o.memory.textures--}function ue(P){let w=n.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Z=P.depthTexture;if(Z&&Z.renderTarget===P&&z(Z),P.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(w.__webglFramebuffer[ce]))for(let be=0;be<w.__webglFramebuffer[ce].length;be++)i.deleteFramebuffer(w.__webglFramebuffer[ce][be]);else i.deleteFramebuffer(w.__webglFramebuffer[ce]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ce])}else{if(Array.isArray(w.__webglFramebuffer))for(let ce=0;ce<w.__webglFramebuffer.length;ce++)i.deleteFramebuffer(w.__webglFramebuffer[ce]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ce=0;ce<w.__webglColorRenderbuffer.length;ce++)w.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ce]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ge=P.textures;for(let ce=0,be=ge.length;ce<be;ce++){let Pe=n.get(ge[ce]);Pe.__webglTexture&&(i.deleteTexture(Pe.__webglTexture),o.memory.textures--),n.remove(ge[ce])}n.remove(P)}let te=0;function le(){te=0}function K(){return te}function me(P){te=P}function Ve(){let P=te;return P>=s.maxTextures&&ht("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),te+=1,P}function Q(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function ve(P,w){let Z=n.get(P);if(P.isVideoTexture&&Nn(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Z.__version!==P.version){let ge=P.image;if(ge===null)ht("WebGLRenderer: Texture marked for update but no image data found.");else if(ge.complete===!1)ht("WebGLRenderer: Texture marked for update but image is incomplete");else{Se(Z,P,w);return}}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+w)}function We(P,w){let Z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){Se(Z,P,w);return}else P.isExternalTexture&&(Z.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+w)}function ot(P,w){let Z=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Z.__version!==P.version){Se(Z,P,w);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+w)}function Fe(P,w){let Z=n.get(P);if(P.version>0&&Z.__version!==P.version){He(Z,P,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+w)}let at={[hc]:i.REPEAT,[gs]:i.CLAMP_TO_EDGE,[uc]:i.MIRRORED_REPEAT},yn={[Qn]:i.NEAREST,[pp]:i.NEAREST_MIPMAP_NEAREST,[Ka]:i.NEAREST_MIPMAP_LINEAR,[gi]:i.LINEAR,[Xc]:i.LINEAR_MIPMAP_NEAREST,[Hs]:i.LINEAR_MIPMAP_LINEAR},ft={[_p]:i.NEVER,[Ef]:i.ALWAYS,[yp]:i.LESS,[Tf]:i.LEQUAL,[vp]:i.EQUAL,[Af]:i.GEQUAL,[Mp]:i.GREATER,[Sp]:i.NOTEQUAL};function It(P,w){if(w.type===Xi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===gi||w.magFilter===Xc||w.magFilter===Ka||w.magFilter===Hs||w.minFilter===gi||w.minFilter===Xc||w.minFilter===Ka||w.minFilter===Hs)&&ht("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,at[w.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,at[w.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,at[w.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,yn[w.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,yn[w.minFilter]),w.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,ft[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Qn||w.minFilter!==Ka&&w.minFilter!==Hs||w.type===Xi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ut(P,w){let Z=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",I),U(w));let ge=w.source,ce=d.get(ge);ce===void 0&&(ce={},d.set(ge,ce));let be=Q(w);if(be!==P.__cacheKey){ce[be]===void 0&&(ce[be]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),ce[be].usedTimes++;let Pe=ce[P.__cacheKey];Pe!==void 0&&(ce[P.__cacheKey].usedTimes--,Pe.usedTimes===0&&Y(w)),P.__cacheKey=be,P.__webglTexture=ce[be].texture}return Z}function he(P,w,Z){return Math.floor(Math.floor(P/Z)/w)}function Te(P,w,Z,ge){let be=P.updateRanges;if(be.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,Z,ge,w.data);else{be.sort((F,ae)=>F.start-ae.start);let Pe=0;for(let F=1;F<be.length;F++){let ae=be[Pe],ne=be[F],Ee=ae.start+ae.count,_e=he(ne.start,w.width,4),we=he(ae.start,w.width,4);ne.start<=Ee+1&&_e===we&&he(ne.start+ne.count-1,w.width,4)===_e?ae.count=Math.max(ae.count,ne.start+ne.count-ae.start):(++Pe,be[Pe]=ne)}be.length=Pe+1;let ie=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),Ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let F=0,ae=be.length;F<ae;F++){let ne=be[F],Ee=Math.floor(ne.start/4),_e=Math.ceil(ne.count/4),we=Ee%w.width,tt=Math.floor(Ee/w.width),Et=_e,xe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,we),t.pixelStorei(i.UNPACK_SKIP_ROWS,tt),t.texSubImage2D(i.TEXTURE_2D,0,we,tt,Et,xe,Z,ge,w.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ie),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ae)}}function Se(P,w,Z){let ge=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ge=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ge=i.TEXTURE_3D);let ce=Ut(P,w),be=w.source;t.bindTexture(ge,P.__webglTexture,i.TEXTURE0+Z);let Pe=n.get(be);if(be.version!==Pe.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let xe=Gt.getPrimaries(Gt.workingColorSpace),st=w.colorSpace===Xs?null:Gt.getPrimaries(w.colorSpace),Tt=w.colorSpace===Xs||xe===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let oe=v(w.image,!1,s.maxTextureSize);oe=lt(w,oe);let Ae=r.convert(w.format,w.colorSpace),F=r.convert(w.type),ae=A(w.internalFormat,Ae,F,w.normalized,w.colorSpace,w.isVideoTexture);It(ge,w);let ne,Ee=w.mipmaps,_e=w.isVideoTexture!==!0,we=Pe.__version===void 0||ce===!0,tt=be.dataReady,Et=b(w,oe);if(w.isDepthTexture)ae=y(w.format===Ws,w.type),we&&(_e?t.texStorage2D(i.TEXTURE_2D,1,ae,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,ae,oe.width,oe.height,0,Ae,F,null));else if(w.isDataTexture)if(Ee.length>0){_e&&we&&t.texStorage2D(i.TEXTURE_2D,Et,ae,Ee[0].width,Ee[0].height);for(let xe=0,st=Ee.length;xe<st;xe++)ne=Ee[xe],_e?tt&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ne.width,ne.height,Ae,F,ne.data):t.texImage2D(i.TEXTURE_2D,xe,ae,ne.width,ne.height,0,Ae,F,ne.data);w.generateMipmaps=!1}else _e?(we&&t.texStorage2D(i.TEXTURE_2D,Et,ae,oe.width,oe.height),tt&&Te(w,oe,Ae,F)):t.texImage2D(i.TEXTURE_2D,0,ae,oe.width,oe.height,0,Ae,F,oe.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){_e&&we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Et,ae,Ee[0].width,Ee[0].height,oe.depth);for(let xe=0,st=Ee.length;xe<st;xe++)if(ne=Ee[xe],w.format!==ls)if(Ae!==null)if(_e){if(tt)if(w.layerUpdates.size>0){let Tt=Ff(ne.width,ne.height,w.format,w.type);for(let Oe of w.layerUpdates){let sn=ne.data.subarray(Oe*Tt/ne.data.BYTES_PER_ELEMENT,(Oe+1)*Tt/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Oe,ne.width,ne.height,1,Ae,sn)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ne.width,ne.height,oe.depth,Ae,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,ae,ne.width,ne.height,oe.depth,0,ne.data,0,0);else ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?tt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,ne.width,ne.height,oe.depth,Ae,F,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,ae,ne.width,ne.height,oe.depth,0,Ae,F,ne.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{_e&&we&&t.texStorage2D(i.TEXTURE_2D,Et,ae,Ee[0].width,Ee[0].height);for(let xe=0,st=Ee.length;xe<st;xe++)ne=Ee[xe],w.format!==ls?Ae!==null?_e?tt&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,ne.width,ne.height,Ae,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,ae,ne.width,ne.height,0,ne.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?tt&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,ne.width,ne.height,Ae,F,ne.data):t.texImage2D(i.TEXTURE_2D,xe,ae,ne.width,ne.height,0,Ae,F,ne.data)}else if(w.isDataArrayTexture)if(_e){if(we&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Et,ae,oe.width,oe.height,oe.depth),tt)if(w.layerUpdates.size>0){let xe=Ff(oe.width,oe.height,w.format,w.type);for(let st of w.layerUpdates){let Tt=oe.data.subarray(st*xe/oe.data.BYTES_PER_ELEMENT,(st+1)*xe/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,oe.width,oe.height,1,Ae,F,Tt)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Ae,F,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ae,oe.width,oe.height,oe.depth,0,Ae,F,oe.data);else if(w.isData3DTexture)_e?(we&&t.texStorage3D(i.TEXTURE_3D,Et,ae,oe.width,oe.height,oe.depth),tt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Ae,F,oe.data)):t.texImage3D(i.TEXTURE_3D,0,ae,oe.width,oe.height,oe.depth,0,Ae,F,oe.data);else if(w.isFramebufferTexture){if(we)if(_e)t.texStorage2D(i.TEXTURE_2D,Et,ae,oe.width,oe.height);else{let xe=oe.width,st=oe.height;for(let Tt=0;Tt<Et;Tt++)t.texImage2D(i.TEXTURE_2D,Tt,ae,xe,st,0,Ae,F,null),xe>>=1,st>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let xe=i.canvas;if(xe.hasAttribute("layoutsubtree")||xe.setAttribute("layoutsubtree","true"),oe.parentNode!==xe){xe.appendChild(oe),u.add(w),xe.onpaint=st=>{let Tt=st.changedElements;for(let Oe of u)Tt.includes(Oe.image)&&(Oe.needsUpdate=!0)},xe.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,oe);else{let Tt=i.RGBA,Oe=i.RGBA,sn=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Tt,Oe,sn,oe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ee.length>0){if(_e&&we){let xe=gt(Ee[0]);t.texStorage2D(i.TEXTURE_2D,Et,ae,xe.width,xe.height)}for(let xe=0,st=Ee.length;xe<st;xe++)ne=Ee[xe],_e?tt&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Ae,F,ne):t.texImage2D(i.TEXTURE_2D,xe,ae,Ae,F,ne);w.generateMipmaps=!1}else if(_e){if(we){let xe=gt(oe);t.texStorage2D(i.TEXTURE_2D,Et,ae,xe.width,xe.height)}tt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ae,F,oe)}else t.texImage2D(i.TEXTURE_2D,0,ae,Ae,F,oe);S(w)&&w.mipmapsAutoUpdate===!0&&M(ge),Pe.__version=be.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function He(P,w,Z){if(w.image.length!==6)return;let ge=Ut(P,w),ce=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+Z);let be=n.get(ce);if(ce.version!==be.__version||ge===!0){t.activeTexture(i.TEXTURE0+Z);let Pe=Gt.getPrimaries(Gt.workingColorSpace),ie=w.colorSpace===Xs?null:Gt.getPrimaries(w.colorSpace),oe=w.colorSpace===Xs||Pe===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Ae=w.isCompressedTexture||w.image[0].isCompressedTexture,F=w.image[0]&&w.image[0].isDataTexture,ae=[];for(let Oe=0;Oe<6;Oe++)!Ae&&!F?ae[Oe]=v(w.image[Oe],!0,s.maxCubemapSize):ae[Oe]=F?w.image[Oe].image:w.image[Oe],ae[Oe]=lt(w,ae[Oe]);let ne=ae[0],Ee=r.convert(w.format,w.colorSpace),_e=r.convert(w.type),we=A(w.internalFormat,Ee,_e,w.normalized,w.colorSpace),tt=w.isVideoTexture!==!0,Et=be.__version===void 0||ge===!0,xe=ce.dataReady,st=b(w,ne);It(i.TEXTURE_CUBE_MAP,w);let Tt;if(w.isDepthTexture){if(we=y(w.format===Ws,w.type),Et)if(tt)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,we,ne.width,ne.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,we,ne.width,ne.height,0,Ee,_e,null)}else if(Ae){tt&&Et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,st,we,ne.width,ne.height);for(let Oe=0;Oe<6;Oe++){Tt=ae[Oe].mipmaps;for(let sn=0;sn<Tt.length;sn++){let Jn=Tt[sn];w.format!==ls?Ee!==null?tt?xe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,sn,0,0,Jn.width,Jn.height,Ee,Jn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,sn,we,Jn.width,Jn.height,0,Jn.data):ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,sn,0,0,Jn.width,Jn.height,Ee,_e,Jn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,sn,we,Jn.width,Jn.height,0,Ee,_e,Jn.data)}}}else{if(Tt=w.mipmaps,tt&&Et){Tt.length>0&&st++;let Oe=gt(ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,st,we,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(F){tt?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,ae[Oe].width,ae[Oe].height,Ee,_e,ae[Oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,we,ae[Oe].width,ae[Oe].height,0,Ee,_e,ae[Oe].data);for(let sn=0;sn<Tt.length;sn++){let tr=Tt[sn].image[Oe].image;tt?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,sn+1,0,0,tr.width,tr.height,Ee,_e,tr.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,sn+1,we,tr.width,tr.height,0,Ee,_e,tr.data)}}else{tt?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,Ee,_e,ae[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,we,Ee,_e,ae[Oe]);for(let sn=0;sn<Tt.length;sn++){let Jn=Tt[sn];tt?xe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,sn+1,0,0,Ee,_e,Jn.image[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,sn+1,we,Ee,_e,Jn.image[Oe])}}}S(w)&&w.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),be.__version=ce.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function Ue(P,w,Z,ge,ce,be){let Pe=r.convert(Z.format,Z.colorSpace),ie=r.convert(Z.type),oe=A(Z.internalFormat,Pe,ie,Z.normalized,Z.colorSpace),Ae=n.get(w),F=n.get(Z);if(F.__renderTarget=w,!Ae.__hasExternalTextures){let ae=Math.max(1,w.width>>be),ne=Math.max(1,w.height>>be);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,be,oe,ae,ne,w.depth,0,Pe,ie,null):t.texImage2D(ce,be,oe,ae,ne,0,Pe,ie,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),Ie(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,ce,F.__webglTexture,0,cn(w)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ge,ce,F.__webglTexture,be),t.bindFramebuffer(i.FRAMEBUFFER,null)}function St(P,w,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,P),w.depthBuffer){let ge=w.depthTexture,ce=ge&&ge.isDepthTexture?ge.type:null,be=y(w.stencilBuffer,ce),Pe=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ie(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,cn(w),be,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,cn(w),be,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,be,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pe,i.RENDERBUFFER,P)}else{let ge=w.textures;for(let ce=0;ce<ge.length;ce++){let be=ge[ce],Pe=r.convert(be.format,be.colorSpace),ie=r.convert(be.type),oe=A(be.internalFormat,Pe,ie,be.normalized,be.colorSpace);Ie(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,cn(w),oe,w.width,w.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,cn(w),oe,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,oe,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qe(P,w,Z){let ge=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(w.depthTexture);ce.__renderTarget=w;let be=ge?w.depthTexture.image[0]:w.depthTexture.image;(!ce.__webglTexture||be.width!==w.width||be.height!==w.height)&&(be.width=w.width,be.height=w.height,w.depthTexture.needsUpdate=!0),ge?Fe(w.depthTexture,0):ve(w.depthTexture,0);let Pe=ce.__webglTexture,ie=cn(w),oe=ge?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Ae=w.depthTexture.format===Ws?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===zs)Ie(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,oe,Pe,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,oe,Pe,0);else if(w.depthTexture.format===Ws)Ie(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,oe,Pe,0,ie):i.framebufferTexture2D(i.FRAMEBUFFER,Ae,oe,Pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ft(P){let w=n.get(P),Z=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let ge=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ge){let ce=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ge.removeEventListener("dispose",ce)};ge.addEventListener("dispose",ce),w.__depthDisposeCallback=ce}w.__boundDepthTexture=ge}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(Z)for(let ge=0;ge<6;ge++)Qe(w.__webglFramebuffer[ge],P,ge);else P.texture.mipmaps.length>0?Qe(w.__webglFramebuffer[0],P,0):Qe(w.__webglFramebuffer,P,0);else if(Z){w.__webglDepthbuffer=[];for(let ge=0;ge<6;ge++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ge]),w.__webglDepthbuffer[ge]===void 0)w.__webglDepthbuffer[ge]=i.createRenderbuffer(),St(w.__webglDepthbuffer[ge],P,!1);else{let ce=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=w.__webglDepthbuffer[ge];i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,be)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),St(w.__webglDepthbuffer,P,!1);else{let ce=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,be),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,be)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(P,w,Z){let ge=n.get(P);w!==void 0&&Ue(ge.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Ft(P)}function Zt(P){let w=P.texture,Z=n.get(P),ge=n.get(w);P.addEventListener("dispose",C),U(P);let ce=P.textures,be=P.isWebGLCubeRenderTarget===!0,Pe=ce.length>1;if(Pe||(ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture()),ge.__version=w.version,o.memory.textures++),be){Z.__webglFramebuffer=[];for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0){Z.__webglFramebuffer[ie]=[];for(let oe=0;oe<w.mipmaps.length;oe++)Z.__webglFramebuffer[ie][oe]=i.createFramebuffer()}else Z.__webglFramebuffer[ie]=i.createFramebuffer()}else{if(w.mipmaps.length>0){Z.__webglFramebuffer=[];for(let ie=0;ie<w.mipmaps.length;ie++)Z.__webglFramebuffer[ie]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Pe)for(let ie=0,oe=ce.length;ie<oe;ie++){let Ae=n.get(ce[ie]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Ie(P)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let ie=0;ie<ce.length;ie++){let oe=ce[ie];Z.__webglColorRenderbuffer[ie]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[ie]);let Ae=r.convert(oe.format,oe.colorSpace),F=r.convert(oe.type),ae=A(oe.internalFormat,Ae,F,oe.normalized,oe.colorSpace,P.isXRRenderTarget===!0),ne=cn(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,ae,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ie])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),St(Z.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(be){t.bindTexture(i.TEXTURE_CUBE_MAP,ge.__webglTexture),It(i.TEXTURE_CUBE_MAP,w);for(let ie=0;ie<6;ie++)if(w.mipmaps.length>0)for(let oe=0;oe<w.mipmaps.length;oe++)Ue(Z.__webglFramebuffer[ie][oe],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,oe);else Ue(Z.__webglFramebuffer[ie],P,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0);S(w)?M(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Pe){for(let ie=0,oe=ce.length;ie<oe;ie++){let Ae=ce[ie],F=n.get(Ae),ae=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ae=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,F.__webglTexture),It(ae,Ae),Ue(Z.__webglFramebuffer,P,Ae,i.COLOR_ATTACHMENT0+ie,ae,0),S(Ae)&&M(ae)}t.unbindTexture()}else{let ie=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ie=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,ge.__webglTexture),It(ie,w),w.mipmaps.length>0)for(let oe=0;oe<w.mipmaps.length;oe++)Ue(Z.__webglFramebuffer[oe],P,w,i.COLOR_ATTACHMENT0,ie,oe);else Ue(Z.__webglFramebuffer,P,w,i.COLOR_ATTACHMENT0,ie,0);S(w)?M(ie):w.mipmaps.length>0&&i.texParameteri(ie,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&Ft(P)}function V(P){let w=P.textures;for(let Z=0,ge=w.length;Z<ge;Z++){let ce=w[Z];if(S(ce)&&ce.mipmapsAutoUpdate===!0){let be=R(P),Pe=n.get(ce).__webglTexture;t.bindTexture(be,Pe),M(be),t.unbindTexture()}}}let zn=[];function Nt(P){if(P.samples>0){if(Ie(P)===!1){let w=P.textures,Z=P.width,ge=P.height,ce=i.COLOR_BUFFER_BIT,be=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=n.get(P),ie=w.length>1;if(ie)for(let Ae=0;Ae<w.length;Ae++)t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Ae=0;Ae<w.length;Ae++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),ie){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ae]);let F=n.get(w[Ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,Z,ge,0,0,Z,ge,ce,i.NEAREST),l===!0&&(zn.length=0,zn.push(i.COLOR_ATTACHMENT0+Ae),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&zn.push(be),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ie)for(let Ae=0;Ae<w.length;Ae++){t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,Pe.__webglColorRenderbuffer[Ae]);let F=n.get(w[Ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Pe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,F,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let w=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function cn(P){return Math.min(s.maxSamples,P.samples)}function Ie(P){let w=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Nn(P){let w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function lt(P,w){let Z=P.colorSpace,ge=P.format,ce=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Z!==xa&&Z!==Xs&&(Gt.getTransfer(Z)===jt?(ge!==ls||ce!==Mi)&&ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pt("WebGLTextures: Unsupported texture color space:",Z)),w}function gt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ve,this.resetTextureUnits=le,this.getTextureUnits=K,this.setTextureUnits=me,this.setTexture2D=ve,this.setTexture2DArray=We,this.setTexture3D=ot,this.setTextureCube=Fe,this.rebindTextures=Bt,this.setupRenderTarget=Zt,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=Ie,this.dispose=X}function Kv(i,e){function t(n,s=Xs){let r,o=Gt.getTransfer(s);if(n===Mi)return i.UNSIGNED_BYTE;if(n===Yc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yf)return i.BYTE;if(n===vf)return i.SHORT;if(n===Io)return i.UNSIGNED_SHORT;if(n===qc)return i.INT;if(n===os)return i.UNSIGNED_INT;if(n===Xi)return i.FLOAT;if(n===as)return i.HALF_FLOAT;if(n===bf)return i.ALPHA;if(n===wf)return i.RGB;if(n===ls)return i.RGBA;if(n===zs)return i.DEPTH_COMPONENT;if(n===Ws)return i.DEPTH_STENCIL;if(n===$c)return i.RED;if(n===Jc)return i.RED_INTEGER;if(n===dr)return i.RG;if(n===Kc)return i.RG_INTEGER;if(n===jc)return i.RGBA_INTEGER;if(n===ja||n===Qa||n===el||n===tl)if(o===jt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===el)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===el)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qc||n===eh||n===th||n===nh)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===eh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===th)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===nh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ih||n===sh||n===rh||n===oh||n===ah||n===nl||n===lh)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ih||n===sh)return o===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===oh)return r.COMPRESSED_R11_EAC;if(n===ah)return r.COMPRESSED_SIGNED_R11_EAC;if(n===nl)return r.COMPRESSED_RG11_EAC;if(n===lh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ch||n===hh||n===uh||n===fh||n===dh||n===ph||n===mh||n===gh||n===xh||n===_h||n===yh||n===vh||n===Mh||n===Sh)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ch)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===uh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===fh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===dh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ph)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_h)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Mh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Sh)return o===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bh||n===wh||n===Th)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===bh)return o===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ah||n===Eh||n===il||n===Rh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ah)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Eh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var jv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qv=`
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

}`,Xf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Na(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Wi({vertexShader:jv,fragmentShader:Qv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Yn(new Ms(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qf=class extends xs{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new Xf,x={},v=t.getContextAttributes(),S=null,M=null,R=[],A=[],y=new De,b=null,U=null,L=new ii;L.viewport=new gn;let I=new ii;I.viewport=new gn;let C=[L,I],z=new Gc,N=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ve=R[Q];return ve===void 0&&(ve=new xo,R[Q]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(Q){let ve=R[Q];return ve===void 0&&(ve=new xo,R[Q]=ve),ve.getGripSpace()},this.getHand=function(Q){let ve=R[Q];return ve===void 0&&(ve=new xo,R[Q]=ve),ve.getHandSpace()};function j(Q){let ve=A.indexOf(Q.inputSource);if(ve===-1)return;let We=R[ve];We!==void 0&&(We.update(Q.inputSource,Q.frame,c||o),We.dispatchEvent({type:Q.type,data:Q.inputSource}))}function Y(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",ue);for(let Q=0;Q<R.length;Q++){let ve=A[Q];ve!==null&&(A[Q]=null,R[Q].disconnect(ve))}N=null,X=null,m.reset();for(let Q in x)delete x[Q];if(e.setRenderTarget(S),d=null,f=null,u=null,s=null,M=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),U!==null){let Q=U.camera;Q.fov=U.fov,Q.zoom=U.zoom,Q.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){a=Q,n.isPresenting===!0&&ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",ue),v.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let We=null,ot=null,Fe=null;v.depth&&(Fe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,We=v.stencil?Ws:zs,ot=v.stencil?Dr:os);let at={colorFormat:t.RGBA8,depthFormat:Fe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(at),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new _i(f.textureWidth,f.textureHeight,{format:ls,type:Mi,depthTexture:new Vs(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,We),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let We={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,We),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new _i(d.framebufferWidth,d.framebufferHeight,{format:ls,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ue(Q){for(let ve=0;ve<Q.removed.length;ve++){let We=Q.removed[ve],ot=A.indexOf(We);ot>=0&&(A[ot]=null,R[ot].disconnect(We))}for(let ve=0;ve<Q.added.length;ve++){let We=Q.added[ve],ot=A.indexOf(We);if(ot===-1){for(let at=0;at<R.length;at++)if(at>=A.length){A.push(We),ot=at;break}else if(A[at]===null){A[at]=We,ot=at;break}if(ot===-1)break}let Fe=R[ot];Fe&&Fe.connect(We)}}function te(Q,ve){ve===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ve.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ve=Q.near,We=Q.far;m.texture!==null&&(m.depthNear>0&&(ve=m.depthNear),m.depthFar>0&&(We=m.depthFar)),z.near=I.near=L.near=ve,z.far=I.far=L.far=We,(N!==z.near||X!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),N=z.near,X=z.far),z.layers.mask=Q.layers.mask|6,L.layers.mask=z.layers.mask&-5,I.layers.mask=z.layers.mask&-3;let ot=Q.parent,Fe=z.cameras;te(z,ot);for(let at=0;at<Fe.length;at++)te(Fe[at],ot);z.projectionMatrix.copy(L.projectionMatrix),z.projectionMatrixInverse.copy(L.projectionMatrixInverse),U===null&&Q.isPerspectiveCamera&&(U={camera:Q,fov:Q.fov,zoom:Q.zoom}),le(Q,z,ot)};function le(Q,ve,We){We===null?Q.matrix.copy(ve.matrixWorld):(Q.matrix.copy(We.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ve.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ve.projectionMatrix),Q.projectionMatrixInverse.copy(ve.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=dc*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(z)},this.getCameraTexture=function(Q){return x[Q]};let K=null;function me(Q,ve){if(h=ve.getViewerPose(c||o),g=ve,h!==null){let We=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let ot=!1;We.length!==z.cameras.length&&(z.cameras.length=0,ot=!0);for(let ft=0;ft<We.length;ft++){let It=We[ft],Ut=null;if(d!==null)Ut=d.getViewport(It);else{let Te=u.getViewSubImage(f,It);Ut=Te.viewport,ft===0&&(e.setRenderTargetTextures(M,Te.colorTexture,Te.depthStencilTexture),e.setRenderTarget(M))}let he=C[ft];he===void 0&&(he=new ii,he.layers.enable(ft),he.viewport=new gn,C[ft]=he),he.matrix.fromArray(It.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(It.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),ft===0&&(z.matrix.copy(he.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),ot===!0&&z.cameras.push(he)}let Fe=s.enabledFeatures;if(Fe&&Fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let ft=u.getDepthInformation(We[0]);ft&&ft.isValid&&ft.texture&&m.init(ft,s.renderState)}if(Fe&&Fe.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let ft=0;ft<We.length;ft++){let It=We[ft].camera;if(It){let Ut=x[It];Ut||(Ut=new Na,x[It]=Ut);let he=u.getCameraImage(It);Ut.sourceTexture=he}}}}for(let We=0;We<R.length;We++){let ot=A[We],Fe=R[We];ot!==null&&Fe!==void 0&&Fe.update(ot,ve,c||o)}K&&K(Q,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),g=null}let Ve=new sm;Ve.setAnimationLoop(me),this.setAnimationLoop=function(Q){K=Q},this.dispose=function(){}}},e3=new qt,pm=new mt;pm.set(-1,0,0,0,1,0,0,0,1);function t3(i,e){function t(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Nf(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,v,S,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&d(m,x,M)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,v,S):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,t(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===yi&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,t(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===yi&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,t(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,t(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,t(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let v=e.get(x),S=v.envMap,M=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(e3.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(pm),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,t(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,t(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,v,S){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=S*.5,x.map&&(m.map.value=x.map,t(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,t(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,t(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,t(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,t(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,v){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,t(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,t(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,t(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,t(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,t(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,t(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===yi&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,t(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,t(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,t(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,t(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,t(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,t(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,t(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let v=e.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function n3(i,e,t,n){let s={},r={};function o(v,S){let M=S.program;n.uniformBlockBinding(v,M,s[v.id])}function a(v,S){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let R=S.program;n.updateUBOMapping(v,R);let A=e.render.frame;r[v.id]!==A&&(c(v),r[v.id]=A)}function l(v){let S=i.createBuffer(),M=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,R),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],M=v.uniforms,R=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,y=M.length;A<y;A++){let b=M[A];if(Array.isArray(b))for(let U=0,L=b.length;U<L;U++)h(b[U],A,U,R);else h(b,A,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,S,M,R){if(f(v,S,M,R)===!0){let A=v.__offset,y=v.value;if(Array.isArray(y)){let b=0;for(let U=0;U<y.length;U++){let L=y[U],I=_(L,!0);u(L,v.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,A,v.__data)}}function u(v,S,M){typeof v=="number"||typeof v=="boolean"?S[M]=v:v.isMatrix3?(S[M]=v.elements[0],S[M+1]=v.elements[1],S[M+2]=v.elements[2],S[M+3]=0,S[M+4]=v.elements[3],S[M+5]=v.elements[4],S[M+6]=v.elements[5],S[M+7]=0,S[M+8]=v.elements[6],S[M+9]=v.elements[7],S[M+10]=v.elements[8],S[M+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-M),M):v.toArray(S,M)}function f(v,S,M,R){let A=v.value,y=S+"_"+M;if(Array.isArray(A)){R[y]===void 0&&(R[y]=[]);let b=R[y],U=!1;for(let L=0;L<A.length;L++)d(A[L],b,L)===!0&&(U=!0);return U}return d(A,R,y)}function d(v,S,M){if(S[M]===void 0)return typeof v=="number"||typeof v=="boolean"?S[M]=v:ArrayBuffer.isView(v)?S[M]=v.slice():S[M]=v.clone(),!0;{let R=S[M];if(typeof v=="number"||typeof v=="boolean"){if(R!==v)return S[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(R.equals(v)===!1)return R.copy(v),!0}}return!1}function g(v){let S=v.uniforms,M=0,R=16;for(let y=0,b=S.length;y<b;y++){let U=Array.isArray(S[y])?S[y]:[S[y]];for(let L=0,I=U.length;L<I;L++){let C=U[L],z=Array.isArray(C.value)?C.value:[C.value],N=Array.isArray(S[y])||Array.isArray(C.value),X=M;for(let Y=0,ue=z.length;Y<ue;Y++){let te=z[Y],le=_(te,N),K=M%R,me=K%le.boundary,Ve=K+me;M+=me,Ve!==0&&R-Ve<le.storage&&(M+=R-Ve),Y===0&&(X=M),M+=le.storage}let j=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new j((M-X)/Float32Array.BYTES_PER_ELEMENT),C.__offset=X}}let A=M%R;return A>0&&(M+=R-A),v.__size=M,v.__cache={},this}function _(v,S){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):ht("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let S=v.target;S.removeEventListener("dispose",m),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:x}}var i3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ts=null;function s3(){return Ts===null&&(Ts=new Ea(i3,16,16,dr,as),Ts.name="DFG_LUT",Ts.minFilter=gi,Ts.magFilter=gi,Ts.wrapS=gs,Ts.wrapT=gs,Ts.generateMipmaps=!1,Ts.needsUpdate=!0),Ts}var Nh=class{constructor(e={}){let{canvas:t=wp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Mi}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=d,m=new Set([jc,Kc,Jc]),x=new Set([Mi,os,Io,Dr,Yc,Zc]),v=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},R=null,A=null,y=[],b=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ws,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,I=!1,C=null,z=null,N=null,X=null;this._outputColorSpace=mi;let j=0,Y=0,ue=null,te=-1,le=null,K=new gn,me=new gn,Ve=null,Q=new bt(0),ve=0,We=t.width,ot=t.height,Fe=1,at=null,yn=null,ft=new gn(0,0,We,ot),It=new gn(0,0,We,ot),Ut=!1,he=new vs,Te=new xc,Se=!1,He=!1,Ue=new qt,St=new H,Qe=new gn,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function Zt(){return ue===null?Fe:1}let V=n;function zn(T,G){return t.getContext(T,G)}let Nt,cn,Ie,Nn,lt,gt,P,w,Z,ge,ce,be,Pe,ie,oe,Ae,F,ae,ne,Ee,_e,we,tt;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",st,!1),t.addEventListener("webglcontextrestored",Tt,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),V===null){let G="webgl2";if(V=zn(G,T),V===null)throw zn(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Et()}catch(T){throw t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",Tt,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),pt("WebGLRenderer: "+T.message),T}function Et(){Nt=new my(V),Nt.init(),_e=new Kv(V,Nt),cn=new sy(V,Nt,e,_e),Ie=new $v(V,Nt),cn.reversedDepthBuffer&&f&&Ie.buffers.depth.setReversed(!0),z=V.createFramebuffer(),N=V.createFramebuffer(),X=V.createFramebuffer(),Nn=new _y(V),lt=new Uv,gt=new Jv(V,Nt,Ie,lt,cn,_e,Nn),P=new py(L),w=new v2(V),we=new ny(V,w),Z=new gy(V,w,Nn,we),ge=new vy(V,Z,w,we,Nn),ae=new yy(V,cn,gt),oe=new ry(lt),ce=new Dv(L,P,Nt,cn,we,oe),be=new t3(L,lt),Pe=new Ov,ie=new Hv(Nt),F=new ty(L,P,Ie,ge,g,l),Ae=new Zv(L,ge,cn),tt=new n3(V,Nn,cn,Ie),ne=new iy(V,Nt,Nn),Ee=new xy(V,Nt,Nn),Nn.programs=ce.programs,L.capabilities=cn,L.extensions=Nt,L.properties=lt,L.renderLists=Pe,L.shadowMap=Ae,L.state=Ie,L.info=Nn}_!==Mi&&(U=new Sy(_,t.width,t.height,a,s,r));let xe=new qf(L,V);this.xr=xe,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let T=Nt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Nt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Fe},this.setPixelRatio=function(T){T!==void 0&&(Fe=T,this.setSize(We,ot,!1))},this.getSize=function(T){return T.set(We,ot)},this.setSize=function(T,G,ee=!0){if(xe.isPresenting){ht("WebGLRenderer: Can't change size while VR device is presenting.");return}We=T,ot=G,t.width=Math.floor(T*Fe),t.height=Math.floor(G*Fe),ee===!0&&(t.style.width=T+"px",t.style.height=G+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,T,G)},this.getDrawingBufferSize=function(T){return T.set(We*Fe,ot*Fe).floor()},this.setDrawingBufferSize=function(T,G,ee){We=T,ot=G,Fe=ee,t.width=Math.floor(T*ee),t.height=Math.floor(G*ee),this.setViewport(0,0,T,G)},this.setEffects=function(T){if(_===Mi){pt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let G=0;G<T.length;G++)if(T[G].isOutputPass===!0){ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(K)},this.getViewport=function(T){return T.copy(ft)},this.setViewport=function(T,G,ee,q){T.isVector4?ft.set(T.x,T.y,T.z,T.w):ft.set(T,G,ee,q),Ie.viewport(K.copy(ft).multiplyScalar(Zt()).round())},this.getScissor=function(T){return T.copy(It)},this.setScissor=function(T,G,ee,q){T.isVector4?It.set(T.x,T.y,T.z,T.w):It.set(T,G,ee,q),Ie.scissor(me.copy(It).multiplyScalar(Zt()).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(T){Ie.setScissorTest(Ut=T)},this.setOpaqueSort=function(T){at=T},this.setTransparentSort=function(T){yn=T},this.getClearColor=function(T){return T.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(T=!0,G=!0,ee=!0){let q=0;if(T){let J=!1;if(ue!==null){let Le=ue.texture.format;J=m.has(Le)}if(J){let Le=ue.texture.type,qe=x.has(Le),Ce=F.getClearColor(),ze=F.getClearAlpha(),je=Ce.r,yt=Ce.g,zt=Ce.b;qe?(v[0]=je,v[1]=yt,v[2]=zt,v[3]=ze,V.clearBufferuiv(V.COLOR,0,v)):(S[0]=je,S[1]=yt,S[2]=zt,S[3]=ze,V.clearBufferiv(V.COLOR,0,S))}else q|=V.COLOR_BUFFER_BIT}G&&(q|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(q|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&V.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),C=T},this.dispose=function(){t.removeEventListener("webglcontextlost",st,!1),t.removeEventListener("webglcontextrestored",Tt,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),F.dispose(),Pe.dispose(),ie.dispose(),gt.dispose(),lt.dispose(),P.dispose(),ge.dispose(),Z.dispose(),we.dispose(),tt.dispose(),ce.dispose(),xe.dispose(),xe.removeEventListener("sessionstart",e0),xe.removeEventListener("sessionend",t0),vr.stop()};function st(T){T.preventDefault(),If("WebGLRenderer: Context Lost."),I=!0}function Tt(){If("WebGLRenderer: Context Restored."),I=!1;let T=Nn.autoReset,G=Ae.enabled,ee=Ae.autoUpdate,q=Ae.needsUpdate,J=Ae.type;Et(),Nn.autoReset=T,Ae.enabled=G,Ae.autoUpdate=ee,Ae.needsUpdate=q,Ae.type=J}function Oe(T){pt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function sn(T){let G=T.target;G.removeEventListener("dispose",sn),Jn(G)}function Jn(T){tr(T),lt.remove(T)}function tr(T){let G=lt.get(T).programs;G!==void 0&&(G.forEach(function(ee){ce.releaseProgram(ee)}),T.isShaderMaterial&&ce.releaseShaderCache(T))}this.renderBufferDirect=function(T,G,ee,q,J,Le){G===null&&(G=Ft);let qe=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ce=og(T,G,ee,q,J);Ie.setMaterial(q,qe);let ze=ee.index,je=1;if(q.wireframe===!0){if(ze=Z.getWireframeAttribute(ee),ze===void 0)return;je=2}let yt=ee.drawRange,zt=ee.attributes.position,Ze=yt.start*je,kt=(yt.start+yt.count)*je;Le!==null&&(Ze=Math.max(Ze,Le.start*je),kt=Math.min(kt,(Le.start+Le.count)*je)),ze!==null?(Ze=Math.max(Ze,0),kt=Math.min(kt,ze.count)):zt!=null&&(Ze=Math.max(Ze,0),kt=Math.min(kt,zt.count));let kn=kt-Ze;if(kn<0||kn===1/0)return;we.setup(J,q,Ce,ee,ze);let mn,hn=ne;if(ze!==null&&(mn=w.get(ze),hn=Ee,hn.setIndex(mn)),J.isMesh)q.wireframe===!0?(Ie.setLineWidth(q.wireframeLinewidth*Zt()),hn.setMode(V.LINES)):hn.setMode(V.TRIANGLES);else if(J.isLine){let ai=q.linewidth;ai===void 0&&(ai=1),Ie.setLineWidth(ai*Zt()),J.isLineSegments?hn.setMode(V.LINES):J.isLineLoop?hn.setMode(V.LINE_LOOP):hn.setMode(V.LINE_STRIP)}else J.isPoints?hn.setMode(V.POINTS):J.isSprite&&hn.setMode(V.TRIANGLES);if(J.isBatchedMesh)if(Nt.get("WEBGL_multi_draw"))hn.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let ai=J._multiDrawStarts,$e=J._multiDrawCounts,pi=J._multiDrawCount,Jt=ze?w.get(ze).bytesPerElement:1,Mr=lt.get(q).currentProgram.getUniforms();for(let li=0;li<pi;li++)Mr.setValue(V,"_gl_DrawID",li),hn.render(ai[li]/Jt,$e[li])}else if(J.isInstancedMesh)hn.renderInstances(Ze,kn,J.count);else if(ee.isInstancedBufferGeometry){let ai=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,$e=Math.min(ee.instanceCount,ai);hn.renderInstances(Ze,kn,$e)}else hn.render(Ze,kn)};function Qd(T,G,ee,q){C!==null&&T.isNodeMaterial&&C.setObject(q,T),Se===!0&&oe.setState(T,ee,!1),T.transparent===!0&&T.side===bs&&T.forceSinglePass===!1?(T.side=yi,T.needsUpdate=!0,sa(T,G,q),T.side=fr,T.needsUpdate=!0,sa(T,G,q),T.side=bs):sa(T,G,q)}this.compile=function(T,G,ee=null){ee===null&&(ee=T),C!==null&&C.renderStart(T,G,ee),A=ie.get(ee),A.init(G),b.push(A),ee.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(A.pushLight(J),J.castShadow&&A.pushShadow(J))}),T!==ee&&T.traverseVisible(function(J){J.isLight&&J.layers.test(G.layers)&&(A.pushLight(J),J.castShadow&&A.pushShadow(J))}),A.setupLights(),C!==null&&C.updateLights(A.state.lightsArray),He=this.localClippingEnabled,Se=oe.init(this.clippingPlanes,He),Se===!0&&oe.setGlobalState(this.clippingPlanes,G),C!==null&&Ae.render(A.state.shadowsArray,ee,G);let q=new Set;return T.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Le=J.material;if(Le)if(Array.isArray(Le))for(let qe=0;qe<Le.length;qe++){let Ce=Le[qe];Qd(Ce,ee,G,J),q.add(Ce)}else Qd(Le,ee,G,J),q.add(Le)}),A=b.pop(),C!==null&&C.renderEnd(),q},this.compileAsync=function(T,G,ee=null){let q=this.compile(T,G,ee);return new Promise(J=>{function Le(){if(q.forEach(function(qe){let ze=lt.get(qe).currentProgram;(ze===void 0||ze.isReady())&&q.delete(qe)}),q.size===0){J(T);return}setTimeout(Le,10)}Nt.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let _u=null;function sg(T){_u&&_u(T)}function e0(){vr.stop()}function t0(){vr.start()}let vr=new sm;vr.setAnimationLoop(sg),typeof self<"u"&&vr.setContext(self),this.setAnimationLoop=function(T){_u=T,xe.setAnimationLoop(T),T===null?vr.stop():vr.start()},xe.addEventListener("sessionstart",e0),xe.addEventListener("sessionend",t0),this.render=function(T,G){if(G!==void 0&&G.isCamera!==!0){pt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;C!==null&&C.renderStart(T,G);let ee=xe.enabled===!0&&xe.isPresenting===!0,q=U!==null&&(ue===null||ee)&&U.begin(L,ue);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),xe.enabled===!0&&xe.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(xe.cameraAutoUpdate===!0&&xe.updateCamera(G),G=xe.getCamera()),T.isScene===!0&&T.onBeforeRender(L,T,G,ue),A=ie.get(T,b.length),A.init(G),A.state.textureUnits=gt.getTextureUnits(),b.push(A),Ue.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?Te.setFromArrayCamera(G):he.setFromProjectionMatrix(Ue,Hi,G.reversedDepth),He=this.localClippingEnabled,Se=oe.init(this.clippingPlanes,He),R=Pe.get(T,y.length),R.init(),y.push(R),this.info.render.frame++,xe.enabled===!0&&xe.isPresenting===!0){let qe=L.xr.getDepthSensingMesh();qe!==null&&yu(qe,G,-1/0,L.sortObjects)}yu(T,G,0,L.sortObjects),R.finish(),C!==null&&C.updateLights(A.state.lightsArray),L.sortObjects===!0&&R.sort(at,yn),Bt=xe.enabled===!1||xe.isPresenting===!1||xe.hasDepthSensing()===!1,Bt&&F.addToRenderList(R,T),this.info.autoReset===!0&&this.info.reset(),Se===!0&&oe.beginShadows();let J=A.state.shadowsArray;if(Ae.render(J,T,G),Se===!0&&oe.endShadows(),(q&&U.hasRenderPass())===!1){let qe=R.opaque,Ce=R.transmissive;if(A.setupLights(),G.isArrayCamera){let ze=G.cameras;if(Ce.length>0)for(let je=0,yt=ze.length;je<yt;je++){let zt=ze[je];i0(qe,Ce,T,zt)}Bt&&F.render(T);for(let je=0,yt=ze.length;je<yt;je++){let zt=ze[je];n0(R,T,zt,zt.viewport)}}else Ce.length>0&&i0(qe,Ce,T,G),Bt&&F.render(T),n0(R,T,G)}ue!==null&&Y===0&&(gt.updateMultisampleRenderTarget(ue),gt.updateRenderTargetMipmap(ue)),q&&U.end(L),T.isScene===!0&&T.onAfterRender(L,T,G),we.resetDefaultState(),te=-1,le=null,b.pop(),b.length>0?(A=b[b.length-1],gt.setTextureUnits(A.state.textureUnits),Se===!0&&oe.setGlobalState(L.clippingPlanes,A.state.camera)):A=null,y.pop(),y.length>0?R=y[y.length-1]:R=null,C!==null&&C.renderEnd()};function yu(T,G,ee,q){if(T.visible===!1)return;if(T.layers.test(G.layers)){if(T.isGroup)ee=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(G);else if(T.isLight)A.pushLight(T),T.castShadow&&A.pushShadow(T);else if(T.isSprite){let qe=G.isArrayCamera?Te:he;if(!T.frustumCulled||T.intersectsFrustum(qe)){q&&Qe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ue);let Ce=ge.update(T),ze=T.material;ze.visible&&R.push(T,Ce,ze,ee,Qe.z,null,G)}}else if(T.isMesh||T.isLine||T.isPoints){let qe=G.isArrayCamera?Te:he;if(!T.frustumCulled||T.intersectsFrustum(qe)){let Ce=ge.update(T),ze=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Qe.copy(T.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Qe.copy(Ce.boundingSphere.center)),Qe.applyMatrix4(T.matrixWorld).applyMatrix4(Ue)),Array.isArray(ze)){let je=Ce.groups;for(let yt=0,zt=je.length;yt<zt;yt++){let Ze=je[yt],kt=ze[Ze.materialIndex];kt&&kt.visible&&R.push(T,Ce,kt,ee,Qe.z,Ze,G)}}else ze.visible&&R.push(T,Ce,ze,ee,Qe.z,null,G)}}}let Le=T.children;for(let qe=0,Ce=Le.length;qe<Ce;qe++)yu(Le[qe],G,ee,q)}function n0(T,G,ee,q){let{opaque:J,transmissive:Le,transparent:qe}=T;A.setupLightsView(ee),Se===!0&&oe.setGlobalState(L.clippingPlanes,ee),q&&Ie.viewport(K.copy(q)),J.length>0&&Rl(J,G,ee),Le.length>0&&Rl(Le,G,ee),qe.length>0&&Rl(qe,G,ee),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function i0(T,G,ee,q){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[q.id]===void 0){let Ze=Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[q.id]=new _i(1,1,{generateMipmaps:!0,type:Ze?as:Mi,minFilter:Hs,samples:Math.max(4,cn.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Gt.workingColorSpace})}let Le=A.state.transmissionRenderTarget[q.id],qe=q.viewport||K;Le.setSize(qe.z*L.transmissionResolutionScale,qe.w*L.transmissionResolutionScale);let Ce=L.getRenderTarget(),ze=L.getActiveCubeFace(),je=L.getActiveMipmapLevel();L.setRenderTarget(Le),L.getClearColor(Q),ve=L.getClearAlpha(),ve<1&&L.setClearColor(16777215,.5),L.clear(),Bt&&F.render(ee);let yt=L.toneMapping;L.toneMapping=ws;let zt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),A.setupLightsView(q),Se===!0&&oe.setGlobalState(L.clippingPlanes,q),Rl(T,ee,q),gt.updateMultisampleRenderTarget(Le),gt.updateRenderTargetMipmap(Le),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let kt=0,kn=G.length;kt<kn;kt++){let mn=G[kt],{object:hn,geometry:ai,material:$e,group:pi}=mn;if($e.side===bs&&hn.layers.test(q.layers)){let Jt=$e.side;$e.side=yi,$e.needsUpdate=!0,s0(hn,ee,q,ai,$e,pi),$e.side=Jt,$e.needsUpdate=!0,Ze=!0}}Ze===!0&&(gt.updateMultisampleRenderTarget(Le),gt.updateRenderTargetMipmap(Le))}L.setRenderTarget(Ce,ze,je),L.setClearColor(Q,ve),zt!==void 0&&(q.viewport=zt),L.toneMapping=yt}function Rl(T,G,ee){let q=G.isScene===!0?G.overrideMaterial:null;for(let J=0,Le=T.length;J<Le;J++){let qe=T[J],{object:Ce,geometry:ze,group:je}=qe,yt=qe.material;yt.allowOverride===!0&&q!==null&&(yt=q),Ce.layers.test(ee.layers)&&s0(Ce,G,ee,ze,yt,je)}}function s0(T,G,ee,q,J,Le){C!==null&&J.isNodeMaterial&&C.setObject(T,J),T.onBeforeRender(L,G,ee,q,J,Le),T.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),J.onBeforeRender(L,G,ee,q,T,Le),J.transparent===!0&&J.side===bs&&J.forceSinglePass===!1?(J.side=yi,J.needsUpdate=!0,L.renderBufferDirect(ee,G,q,J,T,Le),J.side=fr,J.needsUpdate=!0,L.renderBufferDirect(ee,G,q,J,T,Le),J.side=bs):L.renderBufferDirect(ee,G,q,J,T,Le),T.onAfterRender(L,G,ee,q,J,Le)}function r0(T){let G=0;for(let ee of T)ee.texture!==null&&G++;return G}function sa(T,G,ee){G.isScene!==!0&&(G=Ft);let q=lt.get(T),J=A.state.lights,Le=A.state.shadowsArray,qe=J.state.version,Ce=ce.getParameters(T,J.state,Le,G,ee,A.state.lightProbeGridArray),ze=ce.getProgramCacheKey(Ce),je=q.programs;q.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?G.environment:null,q.fog=G.fog;let yt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;q.envMap=P.get(T.envMap||q.environment,yt),q.envMapRotation=q.environment!==null&&T.envMap===null?G.environmentRotation:T.envMapRotation,je===void 0&&(T.addEventListener("dispose",sn),je=new Map,q.programs=je,q.programVariants=new Map);let zt=je.get(ze);if(zt!==void 0){if(q.currentProgram===zt&&q.lightsStateVersion===qe)return a0(T,Ce),zt}else Ce.uniforms=ce.getUniforms(T),C!==null&&T.isNodeMaterial&&C.build(T,ee,Ce),T.onBeforeCompile(Ce,L),zt=ce.acquireProgram(Ce,ze),je.set(ze,zt),q.uniforms=Ce.uniforms;let Ze=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ze.clippingPlanes=oe.uniform),a0(T,Ce),q.needsLights=lg(T),q.lightsStateVersion=qe,q.needsLights&&(Ze.ambientLightColor.value=J.state.ambient,Ze.lightProbe.value=J.state.probe,Ze.sunLights.value=J.state.sun,Ze.sunLightShadows.value=J.state.sunShadow,Ze.directionalLights.value=J.state.directional,Ze.directionalLightShadows.value=J.state.directionalShadow,Ze.spotLights.value=J.state.spot,Ze.spotLightShadows.value=J.state.spotShadow,Ze.rectAreaLights.value=J.state.rectArea,Ze.ltc_1.value=J.state.rectAreaLTC1,Ze.ltc_2.value=J.state.rectAreaLTC2,Ze.pointLights.value=J.state.point,Ze.pointLightShadows.value=J.state.pointShadow,Ze.hemisphereLights.value=J.state.hemi,Ze.sunShadowMatrix.value=J.state.sunShadowMatrix,Ze.sunShadowCascade.value=J.state.sunShadowCascade,Ze.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ze.spotLightMatrix.value=J.state.spotLightMatrix,Ze.spotLightMap.value=J.state.spotLightMap,Ze.pointShadowMatrix.value=J.state.pointShadowMatrix),q.numLightProbeGrids=r0(A.state.lightProbeGridArray),q.currentProgram=zt,q.uniformsList=null,zt}function rg(T,G,ee,q,J){let Le=lt.get(T),qe=Le.currentProgram.id+","+q+","+J,Ce=Le.programVariants.get(qe);return Ce===void 0?(Ce=sa(T,G,ee),Le.programVariants.set(qe,Ce)):(Le.currentProgram=Ce,Le.uniformsList=null,Le.outputColorSpace=q,Le.toneMapping=J),Ce}function o0(T){if(T.uniformsList===null){let G=T.currentProgram.getUniforms();T.uniformsList=Lo.seqWithValue(G.seq,T.uniforms)}return T.uniformsList}function a0(T,G){let ee=lt.get(T);ee.outputColorSpace=G.outputColorSpace,ee.batching=G.batching,ee.batchingColor=G.batchingColor,ee.instancing=G.instancing,ee.instancingColor=G.instancingColor,ee.instancingMorph=G.instancingMorph,ee.skinning=G.skinning,ee.morphTargets=G.morphTargets,ee.morphNormals=G.morphNormals,ee.morphColors=G.morphColors,ee.morphTargetsCount=G.morphTargetsCount,ee.numClippingPlanes=G.numClippingPlanes,ee.numIntersection=G.numClipIntersection,ee.vertexAlphas=G.vertexAlphas,ee.vertexTangents=G.vertexTangents,ee.toneMapping=G.toneMapping}function og(T,G,ee,q,J){G.isScene!==!0&&(G=Ft),gt.resetTextureUnits();let Le=G.fog,qe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?G.environment:null,Ce=ue===null?L.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Gt.workingColorSpace,ze=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,je=P.get(q.envMap||qe,ze),yt=q.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,zt=!!ee.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ze=!!ee.morphAttributes.position,kt=!!ee.morphAttributes.normal,kn=!!ee.morphAttributes.color,mn=ws;q.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(mn=L.toneMapping);let hn=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,ai=hn!==void 0?hn.length:0,$e=lt.get(q),pi=A.state.lights;if(Se===!0&&(He===!0||T!==le)){let Pn=T===le&&q.id===te;oe.setState(q,T,Pn)}let Jt=!1,Mr=!1;q.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==pi.state.version||J.isBatchedMesh&&$e.batching===!1||!J.isBatchedMesh&&$e.batching===!0||J.isBatchedMesh&&$e.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&$e.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&$e.instancing===!1||!J.isInstancedMesh&&$e.instancing===!0||J.isSkinnedMesh&&$e.skinning===!1||!J.isSkinnedMesh&&$e.skinning===!0||J.isInstancedMesh&&$e.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&$e.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&$e.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&$e.instancingMorph===!1&&J.morphTexture!==null||$e.envMap!==je||q.fog===!0&&$e.fog!==Le||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==oe.numPlanes||$e.numIntersection!==oe.numIntersection)||$e.vertexAlphas!==yt||$e.vertexTangents!==zt||$e.morphTargets!==Ze||$e.morphNormals!==kt||$e.morphColors!==kn||$e.morphTargetsCount!==ai||$e.numLightProbeGrids!==r0(A.state.lightProbeGridArray)?Jt=!0:($e.outputColorSpace!==Ce||$e.toneMapping!==mn)&&(Mr=!0):(Jt=!0,$e.__version=q.version);let li=$e.currentProgram;(Jt===!0||Mr===!0)&&(li=Mr===!0?rg(q,G,J,Ce,mn):sa(q,G,J),C&&q.isNodeMaterial&&C.onUpdateProgram(q,li,$e));let Cl=!1,nr=!1,Sr=!1,Xt=li.getUniforms(),ni=$e.uniforms;if(Ie.useProgram(li.program)&&(Cl=!0,nr=!0,Sr=!0),q.id!==te&&(te=q.id,nr=!0),Cl||le!==T){Ie.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Xt.setValue(V,"projectionMatrix",T.projectionMatrix),Xt.setValue(V,"viewMatrix",T.matrixWorldInverse);let Kn=Xt.map.cameraPosition;Kn!==void 0&&Kn.setValue(V,St.setFromMatrixPosition(T.matrixWorld)),cn.logarithmicDepthBuffer&&Xt.setValue(V,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Xt.setValue(V,"isOrthographic",T.isOrthographicCamera===!0),le!==T&&(le=T,nr=!0,Sr=!0)}if($e.needsLights&&(pi.state.sunShadowMap.length>0&&Xt.setValue(V,"sunShadowMap",pi.state.sunShadowMap,gt),pi.state.directionalShadowMap.length>0&&Xt.setValue(V,"directionalShadowMap",pi.state.directionalShadowMap,gt),pi.state.spotShadowMap.length>0&&Xt.setValue(V,"spotShadowMap",pi.state.spotShadowMap,gt),pi.state.pointShadowMap.length>0&&Xt.setValue(V,"pointShadowMap",pi.state.pointShadowMap,gt)),J.isSkinnedMesh){Xt.setOptional(V,J,"bindMatrix"),Xt.setOptional(V,J,"bindMatrixInverse");let Pn=J.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),Xt.setValue(V,"boneTexture",Pn.boneTexture,gt))}J.isBatchedMesh&&(Xt.setOptional(V,J,"batchingTexture"),Xt.setValue(V,"batchingTexture",J._matricesTexture,gt),Xt.setOptional(V,J,"batchingIdTexture"),Xt.setValue(V,"batchingIdTexture",J._indirectTexture,gt),Xt.setOptional(V,J,"batchingColorTexture"),J._colorsTexture!==null&&Xt.setValue(V,"batchingColorTexture",J._colorsTexture,gt));let es=ee.morphAttributes;if((es.position!==void 0||es.normal!==void 0||es.color!==void 0)&&ae.update(J,ee,li),(nr||$e.receiveShadow!==J.receiveShadow)&&($e.receiveShadow=J.receiveShadow,Xt.setValue(V,"receiveShadow",J.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&G.environment!==null&&(ni.envMapIntensity.value=G.environmentIntensity),ni.dfgLUT!==void 0&&(ni.dfgLUT.value=s3()),nr){if(Xt.setValue(V,"toneMappingExposure",L.toneMappingExposure),$e.needsLights&&ag(ni,Sr),Le&&q.fog===!0&&be.refreshFogUniforms(ni,Le),be.refreshMaterialUniforms(ni,q,Fe,ot,A.state.transmissionRenderTarget[T.id]),$e.needsLights&&$e.numLightProbeGrids>0){let Pn=M,Kn=0;for(let Ps of A.state.lightProbeGridArray)Ps.texture!==null&&(Pn.textures[Kn]=Ps.texture,Pn.min[Kn]=Ps.boundingBox.min,Pn.max[Kn]=Ps.boundingBox.max,Pn.resolution[Kn]=Ps.resolution,Kn++);for(let Ps in Pn)Pn[Ps].length=Kn;ni.probesSH.value=Pn.textures,ni.probesMin.value=Pn.min,ni.probesMax.value=Pn.max,ni.probesResolution.value=Pn.resolution}Lo.upload(V,o0($e),ni,gt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Lo.upload(V,o0($e),ni,gt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Xt.setValue(V,"center",J.center),Xt.setValue(V,"modelViewMatrix",J.modelViewMatrix),Xt.setValue(V,"normalMatrix",J.normalMatrix),Xt.setValue(V,"modelMatrix",J.matrixWorld),q.uniformsGroups!==void 0){let Pn=q.uniformsGroups;for(let Kn=0,Ps=Pn.length;Kn<Ps;Kn++){let c0=Pn[Kn];tt.update(c0,li),tt.bind(c0,li)}}return li}function ag(T,G){T.ambientLightColor.needsUpdate=G,T.lightProbe.needsUpdate=G,T.sunLights.needsUpdate=G,T.sunLightShadows.needsUpdate=G,T.directionalLights.needsUpdate=G,T.directionalLightShadows.needsUpdate=G,T.pointLights.needsUpdate=G,T.pointLightShadows.needsUpdate=G,T.spotLights.needsUpdate=G,T.spotLightShadows.needsUpdate=G,T.rectAreaLights.needsUpdate=G,T.hemisphereLights.needsUpdate=G}function lg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(T,G,ee){let q=lt.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),lt.get(T.texture).__webglTexture=G,lt.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:ee,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,G){let ee=lt.get(T);ee.__webglFramebuffer=G,ee.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(T,G=0,ee=0){ue=T,j=G,Y=ee;let q=null,J=!1,Le=!1;if(T){let Ce=lt.get(T);if(Ce.__useDefaultFramebuffer!==void 0){Ie.bindFramebuffer(V.FRAMEBUFFER,Ce.__webglFramebuffer),K.copy(T.viewport),me.copy(T.scissor),Ve=T.scissorTest,Ie.viewport(K),Ie.scissor(me),Ie.setScissorTest(Ve),te=-1;return}else if(Ce.__webglFramebuffer===void 0)gt.setupRenderTarget(T);else if(Ce.__hasExternalTextures)gt.rebindTextures(T,lt.get(T.texture).__webglTexture,lt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let yt=T.depthTexture;if(Ce.__boundDepthTexture!==yt){if(yt!==null&&lt.has(yt)&&(T.width!==yt.image.width||T.height!==yt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");gt.setupDepthRenderbuffer(T)}}let ze=T.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Le=!0);let je=lt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(je[G])?q=je[G][ee]:q=je[G],J=!0):T.samples>0&&gt.useMultisampledRTT(T)===!1?q=lt.get(T).__webglMultisampledFramebuffer:Array.isArray(je)?q=je[ee]:q=je,K.copy(T.viewport),me.copy(T.scissor),Ve=T.scissorTest}else K.copy(ft).multiplyScalar(Fe).floor(),me.copy(It).multiplyScalar(Fe).floor(),Ve=Ut;if(ee!==0&&(q=z),Ie.bindFramebuffer(V.FRAMEBUFFER,q)&&Ie.drawBuffers(T,q),Ie.viewport(K),Ie.scissor(me),Ie.setScissorTest(Ve),J){let Ce=lt.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,Ce.__webglTexture,ee)}else if(Le){let Ce=G;for(let ze=0;ze<T.textures.length;ze++){let je=lt.get(T.textures[ze]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+ze,je.__webglTexture,ee,Ce)}}else if(T!==null&&ee!==0){let Ce=lt.get(T.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ce.__webglTexture,ee)}te=-1};function l0(T){let G=lt.get(T);return(G.__readFormat!==T.format||G.__readType!==T.type)&&(G.__readFormat=T.format,G.__readType=T.type,G.__formatReadable=cn.textureFormatReadable(T.format),G.__typeReadable=cn.textureTypeReadable(T.type)),G}this.readRenderTargetPixels=function(T,G,ee,q,J,Le,qe,Ce=0){if(!(T&&T.isWebGLRenderTarget)){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&qe!==void 0&&(ze=ze[qe],Array.isArray(ze)&&(ze=ze[0])),ze){Ie.bindFramebuffer(V.FRAMEBUFFER,ze);try{let je=T.textures[Ce],yt=je.format,zt=je.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ce);let Ze=l0(je);if(Ze.__formatReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){pt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=T.width-q&&ee>=0&&ee<=T.height-J&&V.readPixels(G,ee,q,J,_e.convert(yt),_e.convert(zt),Le)}finally{let je=ue!==null?lt.get(ue).__webglFramebuffer:null;Ie.bindFramebuffer(V.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(T,G,ee,q,J,Le,qe,Ce=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=lt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&qe!==void 0&&(ze=ze[qe],Array.isArray(ze)&&(ze=ze[0])),ze)if(G>=0&&G<=T.width-q&&ee>=0&&ee<=T.height-J){Ie.bindFramebuffer(V.FRAMEBUFFER,ze);let je=T.textures[Ce],yt=je.format,zt=je.type;T.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ce);let Ze=l0(je);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let kt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,kt),V.bufferData(V.PIXEL_PACK_BUFFER,Le.byteLength,V.STREAM_READ),V.readPixels(G,ee,q,J,_e.convert(yt),_e.convert(zt),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let kn=ue!==null?lt.get(ue).__webglFramebuffer:null;Ie.bindFramebuffer(V.FRAMEBUFFER,kn);let mn=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Ap(V,mn,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,kt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Le),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(kt),V.deleteSync(mn),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,G=null,ee=0){let q=Math.pow(2,-ee),J=Math.floor(T.image.width*q),Le=Math.floor(T.image.height*q),qe=G!==null?G.x:0,Ce=G!==null?G.y:0;gt.setTexture2D(T,0),V.copyTexSubImage2D(V.TEXTURE_2D,ee,0,0,qe,Ce,J,Le),Ie.unbindTexture()},this.copyTextureToTexture=function(T,G,ee=null,q=null,J=0,Le=0){let qe,Ce,ze,je,yt,zt,Ze,kt,kn,mn=T.isCompressedTexture?T.mipmaps[Le]:T.image;if(ee!==null)qe=ee.max.x-ee.min.x,Ce=ee.max.y-ee.min.y,ze=ee.isBox3?ee.max.z-ee.min.z:1,je=ee.min.x,yt=ee.min.y,zt=ee.isBox3?ee.min.z:0;else{let Xt=Math.pow(2,-J);qe=Math.floor(mn.width*Xt),Ce=Math.floor(mn.height*Xt),T.isDataArrayTexture?ze=mn.depth:T.isData3DTexture?ze=Math.floor(mn.depth*Xt):ze=1,je=0,yt=0,zt=0}q!==null?(Ze=q.x,kt=q.y,kn=q.z):(Ze=0,kt=0,kn=0);let hn=_e.convert(G.format),ai=_e.convert(G.type),$e;G.isData3DTexture?(gt.setTexture3D(G,0),$e=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(gt.setTexture2DArray(G,0),$e=V.TEXTURE_2D_ARRAY):(gt.setTexture2D(G,0),$e=V.TEXTURE_2D),Ie.activeTexture(V.TEXTURE0),Ie.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),Ie.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),Ie.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);let pi=Ie.getParameter(V.UNPACK_ROW_LENGTH),Jt=Ie.getParameter(V.UNPACK_IMAGE_HEIGHT),Mr=Ie.getParameter(V.UNPACK_SKIP_PIXELS),li=Ie.getParameter(V.UNPACK_SKIP_ROWS),Cl=Ie.getParameter(V.UNPACK_SKIP_IMAGES);Ie.pixelStorei(V.UNPACK_ROW_LENGTH,mn.width),Ie.pixelStorei(V.UNPACK_IMAGE_HEIGHT,mn.height),Ie.pixelStorei(V.UNPACK_SKIP_PIXELS,je),Ie.pixelStorei(V.UNPACK_SKIP_ROWS,yt),Ie.pixelStorei(V.UNPACK_SKIP_IMAGES,zt);let nr=T.isDataArrayTexture||T.isData3DTexture,Sr=G.isDataArrayTexture||G.isData3DTexture;if(T.isDepthTexture){let Xt=lt.get(T),ni=lt.get(G),es=lt.get(Xt.__renderTarget),Pn=lt.get(ni.__renderTarget);Ie.bindFramebuffer(V.READ_FRAMEBUFFER,es.__webglFramebuffer),Ie.bindFramebuffer(V.DRAW_FRAMEBUFFER,Pn.__webglFramebuffer);for(let Kn=0;Kn<ze;Kn++)nr&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,lt.get(T).__webglTexture,J,zt+Kn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,lt.get(G).__webglTexture,Le,kn+Kn)),V.blitFramebuffer(je,yt,je+qe,yt+Ce,Ze,kt,Ze+qe,kt+Ce,V.DEPTH_BUFFER_BIT,V.NEAREST);Ie.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(J!==0||T.isRenderTargetTexture||lt.has(T)){let Xt=lt.get(T),ni=lt.get(G);Ie.bindFramebuffer(V.READ_FRAMEBUFFER,N),Ie.bindFramebuffer(V.DRAW_FRAMEBUFFER,X);for(let es=0;es<ze;es++)nr?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Xt.__webglTexture,J,zt+es):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Xt.__webglTexture,J),Sr?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ni.__webglTexture,Le,kn+es):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ni.__webglTexture,Le),J!==0?V.blitFramebuffer(je,yt,je+qe,yt+Ce,Ze,kt,Ze+qe,kt+Ce,V.COLOR_BUFFER_BIT,V.NEAREST):Sr?V.copyTexSubImage3D($e,Le,Ze,kt,kn+es,je,yt,qe,Ce):V.copyTexSubImage2D($e,Le,Ze,kt,je,yt,qe,Ce);Ie.bindFramebuffer(V.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Sr?T.isDataTexture||T.isData3DTexture?V.texSubImage3D($e,Le,Ze,kt,kn,qe,Ce,ze,hn,ai,mn.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D($e,Le,Ze,kt,kn,qe,Ce,ze,hn,mn.data):V.texSubImage3D($e,Le,Ze,kt,kn,qe,Ce,ze,hn,ai,mn):T.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Le,Ze,kt,qe,Ce,hn,ai,mn.data):T.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Le,Ze,kt,mn.width,mn.height,hn,mn.data):V.texSubImage2D(V.TEXTURE_2D,Le,Ze,kt,qe,Ce,hn,ai,mn);Ie.pixelStorei(V.UNPACK_ROW_LENGTH,pi),Ie.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Jt),Ie.pixelStorei(V.UNPACK_SKIP_PIXELS,Mr),Ie.pixelStorei(V.UNPACK_SKIP_ROWS,li),Ie.pixelStorei(V.UNPACK_SKIP_IMAGES,Cl),Le===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&V.generateMipmap($e),Ie.unbindTexture()},this.initRenderTarget=function(T){lt.get(T).__webglFramebuffer===void 0&&gt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?gt.setTextureCube(T,0):T.isData3DTexture?gt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?gt.setTexture2DArray(T,0):gt.setTexture2D(T,0),Ie.unbindTexture()},this.resetState=function(){j=0,Y=0,ue=null,Ie.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Gt._getUnpackColorSpace()}};var ll=new H;function qi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ll.copy(e),ll[n]=0,ll.normalize();let c=.5*o/(o+a),h=1-ll.angleTo(i)/l;return Math.sign(ll[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Fh=class i extends rs{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new H,c=new H,h=new H(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,_=new H,m=.5/o;for(let x=0,v=0;x<u.length;x+=3,v+=2)switch(l.fromArray(u,x),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[x+0]=h.x*Math.sign(l.x)+c.x*r,u[x+1]=h.y*Math.sign(l.y)+c.y*r,u[x+2]=h.z*Math.sign(l.z)+c.z*r,f[x+0]=c.x,f[x+1]=c.y,f[x+2]=c.z,Math.floor(x/g)){case 0:_.set(1,0,0),d[v+0]=qi(_,c,"z","y",r,n),d[v+1]=1-qi(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),d[v+0]=1-qi(_,c,"z","y",r,n),d[v+1]=1-qi(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),d[v+0]=1-qi(_,c,"x","z",r,e),d[v+1]=qi(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),d[v+0]=1-qi(_,c,"x","z",r,e),d[v+1]=1-qi(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),d[v+0]=1-qi(_,c,"x","y",r,e),d[v+1]=1-qi(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),d[v+0]=qi(_,c,"x","y",r,e),d[v+1]=1-qi(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var cl=[{id:"lane",name:"\u4E95\u5DF7 \xB7 16 \u53F7\u5355\u95F4",x:-143.4,y:22.7,ny:-1,type:"bed",model:"Bedsit",w:3.78,d:5,text:"18.9 \u33A1 \u6837\u95F4\u3002\u5E8A\u3001\u4E66\u684C\u4E0E\u7089\u53F0\u5171\u7528\u4E00\u6247\u7A97\uFF0C\u6574\u6237\u9762\u79EF\u53E6\u89C1\u751F\u6D3B\u624B\u8D26\u3002"},{id:"shop",name:"\u65E9\u5B89\u4FBF\u5229\u5E97",x:-156.4,y:19.33,ny:1,type:"shop",w:7,d:8,goods:"\u8C46\u4E73\u9762\u5305",cost:5,open:5,end:23,text:"\u65E9\u73ED\u521A\u5230\u7684\u65B0\u9C9C\u9762\u5305\u3002\u4E0A\u591C\u73ED\u7684\u4EBA\uFF0C\u4E5F\u80FD\u8D76\u4E0A\u7B2C\u4E00\u7089\u3002"},{id:"north",name:"\u5317\u5DF7 \xB7 \u591C\u73ED\u5BBF\u820D",x:-132,y:60.34,ny:-1,w:4.1,d:4.65,type:"flat",text:"\u95FB\u9752\u7684\u591C\u73ED\u7ED3\u675F\u540E\u8981\u62C9\u4E0A\u906E\u5149\u5E18\u3002\u4E66\u67B6\u4E0E\u9910\u684C\u90FD\u5728\u5E8A\u8FB9\u3002",bunk:!0},{id:"east",name:"\u4E1C\u5CB8 \xB7 \u51FA\u79DF\u5C4B",x:106,y:-126.64,ny:-1,w:5,d:7,type:"flat",text:"\u9646\u5C9A\u6BCF\u5929\u8FC7\u6CB3\u51FA\u644A\u3002\u6309 P \u8BD5\u8BD5\u5E02\u573A\u8FB9\u7684\u66F4\u65B0\u4F4F\u5B85\u3002",bunk:!0},{id:"studio",name:"\u4E07\u8BED\u8857 \xB7 \u66F4\u65B0\u4F4F\u5B85",x:164,y:45.67,ny:-1,w:6.25,d:8,type:"flat",text:"\u4ECE\u4E1C\u5CB8\u642C\u56DE\u644A\u4F4D\u65C1\uFF0C\u901A\u52E4\u7F29\u77ED\uFF0C\u4F46\u6BCF\u6708\u591A\u652F\u51FA 130 C\u3002",policyC:!0},{id:"villa",name:"\u767D\u6C99\u5CB8 \xB7 \u4E34\u6C34\u4F1A\u5BA2\u5385",x:-12.5,y:-132,ny:-1,w:7,d:6,type:"salon",text:"\u5468\u5C91\u5BB6\u7684\u4F1A\u5BA2\u5385\u3002\u4EC5\u8FD9\u95F4\u8D77\u5C45\u7A7A\u95F4\u5C31\u8D85\u8FC7\u4E95\u5DF7\u4E24\u95F4\u6837\u95F4\u7684\u9762\u79EF\u3002",model:"Salon"},{id:"strand",name:"\u5357\u5CB8 \xB7 \u5496\u5561\u5E08\u4E4B\u5BB6",x:-13,y:-148.75,ny:1,w:6,d:8,type:"flat",text:"\u7530\u79BE\u4E0A\u65E9\u73ED\u3002\u9910\u53F0\u4E0A\u603B\u6709\u4E00\u676F\u8BD5\u51B2\uFF0C\u684C\u8FB9\u8BB0\u7740\u7B2C\u4E00\u73ED\u6E21\u8239\u3002",accent:9979452},{id:"court",name:"\u5317\u82D1 \xB7 \u5BB6\u5EAD\u516C\u5BD3",x:-55,y:93.64,ny:-1,w:8,d:8.5,type:"flat",text:"\u5B89\u5B81\u628A\u9910\u684C\u7559\u4F5C\u5907\u8BFE\u684C\u3002\u5367\u5BA4\u4E0E\u516C\u5171\u8D77\u5C45\u5206\u5F00\uFF0C\u653E\u5B66\u540E\u53EF\u4EE5\u4E00\u8FB9\u505A\u996D\u4E00\u8FB9\u8F85\u5BFC\u529F\u8BFE\u3002",double:!0},{id:"commons",name:"\u677E\u5EAD \xB7 \u5408\u4F5C\u4F4F\u5B85",x:54,y:144.61,ny:-1,w:8,d:8,type:"flat",text:"\u9648\u8DEF\u628A\u9760\u7A97\u4E00\u89D2\u7559\u7ED9\u90BB\u91CC\u6362\u4E66\u3002\u697C\u5916\u7684\u5171\u4EAB\u5EAD\u9662\u5EF6\u7EED\u4E86\u5BA2\u5385\u3002",books:!0},{id:"west",name:"\u8239\u5DE5\u91CC \xB7 \u5408\u79DF\u623F",x:-120,y:-125.5,ny:-1,w:4.5,d:6,type:"flat",text:"\u6C99\u66FC\u628A\u4E0D\u540C\u73ED\u6B21\u7684\u5DE5\u670D\u5206\u5C42\u6536\u597D\u3002\u4E24\u5F20\u5E8A\u5171\u7528\u4E00\u4E2A\u6D17\u624B\u6C60\u3002",bunk:!0,accent:12149822},{id:"SG",name:"\u7EC4\u5C4B \xB7 \u67B6\u7A7A\u5C42\u95E8\u5385",x:-22,y:44.86,ny:-1,w:7.6,d:8,type:"flat",text:"\u97E9\u6885\u7684\u5BA2\u5385\u4E0E\u996D\u684C\u76F8\u8FDE\u3002\u697C\u4E0B\u67B6\u7A7A\u5C42\u7559\u7ED9\u90BB\u5C45\u906E\u9634\u3001\u804A\u5929\u3002",double:!0,accent:3374194},{id:"CN",name:"\u4E0A\u6D77 \xB7 \u5C0F\u533A\u95E8\u5385",x:-17.5,y:7.24,ny:-1,w:8,d:6.8,type:"flat",text:"\u95E8\u7981\u540E\u662F\u4E0A\u697C\u7684\u5165\u53E3\u3002\u9633\u53F0\u8FB9\u7684\u7EFF\u690D\u548C\u667E\u8863\u67B6\u6324\u5728\u4E00\u8D77\u3002",double:!0,accent:8602695},{id:"US",name:"\u5E15\u8428\u8FEA\u7EB3 \xB7 \u95E8\u5ECA",x:7.62,y:-12.62,ny:0,w:9,d:7,type:"flat",text:"\u4ECE\u8349\u576A\u7ECF\u8FC7\u524D\u5ECA\u62B5\u8FBE\u5BA2\u5385\u3002\u82B1\u56ED\u7559\u7ED9\u4E00\u6237\u4EBA\u5BB6\uFF0C\u5BA4\u5185\u53EF\u4EE5\u56F4\u7740\u6C99\u53D1\u8D70\u3002",nx:-1,books:!0,accent:4874621},{id:"JP",name:"\u4E1C\u4EAC \xB7 \u7384\u5173",x:-8.02,y:-16.51,ny:0,w:4,d:7,type:"flat",text:"\u7384\u5173\u5185\u53EA\u6709\u4E00\u6761\u7EB5\u5411\u901A\u9053\u3002\u4F4E\u5E8A\u4E0E\u77EE\u684C\u628A\u6709\u9650\u7684\u7A97\u524D\u7A7A\u95F4\u7559\u51FA\u6765\u3002",nx:1,tatami:!0},{id:"cafe",name:"\u6F6E\u6C50\u9762\u5305\u623F",x:125,y:26.52,ny:1,w:6.4,d:6.6,type:"cafe",text:"\u6BCF\u5929\u65E9\u4E0A\u4E03\u70B9\u5F00\u7089\u3002\u65E7\u6E2F\u6709\u4E86\u5199\u5B57\u697C\uFF0C\u5496\u5561\u7684\u9500\u91CF\u4E5F\u8DDF\u7740\u6DA8\u3002",model:"Bakery",goods:"\u624B\u51B2\u5496\u5561",cost:12,open:7,end:19,exitX:.58,useY:-.2},{id:"supper",name:"\u4E07\u8BED\u665A\u5E02",x:137,y:26.06,ny:1,w:8.3,d:8,type:"shop",text:"\u4ECE\u5357\u5CB8\u8D76\u6765\u7684\u644A\u4E3B\u5E26\u6765\u4E86\u9999\u6599\u548C\u9C9C\u6A59\u3002\u5165\u591C\u540E\u644A\u706F\u4F1A\u4E00\u76F4\u4EAE\u5230\u5341\u4E00\u70B9\u3002",goods:"\u9999\u6A59\u996D\u76D2",cost:9,open:17,end:23,hostAt:[-.89,2.23]},{id:"clinic",name:"\u6CB3\u6E7E\u793E\u533A\u8BCA\u6240",x:119,y:-148.64,ny:1,w:8.4,d:8,type:"service",text:"\u4ECE\u5DE5\u4F5C\u5730\u56DE\u5230\u6CB3\u6E7E\u590D\u8BCA\uFF0C\u8FC7\u6CB3\u7684\u65B9\u5F0F\u4E5F\u51B3\u5B9A\u4E86\u770B\u75C5\u7684\u8017\u65F6\u3002",hostAt:[.24,2.1],action:"\u9886\u53D6\u968F\u8EAB\u6025\u6551\u5305"},{id:"library",name:"\u677E\u5EAD\u56FE\u4E66\u9986",x:61,y:117.74,ny:-1,w:9,d:9,type:"service",text:"\u9760\u7A97\u7684\u5EA7\u4F4D\u5F88\u5B89\u9759\u3002\u4E00\u672C\u300A\u4E24\u5CB8\u4E4B\u95F4\u300B\u8BB0\u5F55\u4E86\u6E21\u53E3\u548C\u7801\u5934\u7684\u8FC7\u53BB\u3002",hostAt:[-.57,2.1],action:"\u501F\u9605\u300A\u4E24\u5CB8\u4E4B\u95F4\u300B"},{id:"cargo",name:"\u897F\u57E0 \xB7 \u5206\u62E3\u4ED3",x:-149.65,y:-31.29,ny:-1,w:11,d:9,type:"service",text:"\u628A\u5305\u88F9\u9001\u5230\u4E95\u5DF7\u4FBF\u5229\u5E97\u3002\u65E9\u73ED\u5F00\u59CB\u524D\uFF0C\u8FD9\u91CC\u6700\u5FD9\u3002",hostAt:[.55,2.12],action:"\u63A5\u5355 \xB7 \u9001\u5F80\u65E9\u5B89\u4FBF\u5229\u5E97"},{id:"office",name:"\u6F6E\u95E8 \xB7 \u8054\u5408\u529E\u516C",x:110,y:-32.42,ny:-1,w:10,d:8,type:"service",text:"\u529E\u516C\u5BA4\u77ED\u73ED\uFF0C\u6BCF\u6B21 30 \u5206\u949F\u3002\u65F6\u95F4\u4F1A\u63A8\u8FDB\uFF0C\u9519\u8FC7\u672B\u73ED\u8F66\u5C31\u53EA\u80FD\u8D70\u8DEF\u56DE\u5BB6\u4E86\u3002",hostAt:[.34,2.18],action:"\u6574\u7406\u8D26\u5355 \xB7 30 \u5206\u949F / 14 C"},{id:"print",name:"\u65E7\u7EBA\u7EC7\u573A \xB7 \u7248\u753B\u5BA4",x:-139,y:93.66,ny:-1,w:8,d:8,type:"service",text:"\u65E7\u8F66\u95F4\u4FDD\u7559\u4E86\u5DE5\u4F5C\u53F0\u3002\u4ECA\u5929\u53EF\u4EE5\u5370\u4E00\u5F20\u63CF\u7ED8\u6EE8\u6C34\u5CB8\u7EBF\u7684\u9650\u91CF\u660E\u4FE1\u7247\u3002",hostAt:[.48,2.13],action:"\u5370\u5236\u660E\u4FE1\u7247"}];var nt=i=>document.getElementById(i),ye=Math.PI,Wr=2*ye,{cos:ke,sin:k,abs:se,min:At,max:Pt,hypot:dt,atan2:Rn}=Math,Cs=H,wn=(i,e,t)=>Pt(e,At(i,t)),bn=(i,e,t)=>i+(e-i)*t,js=516;function Dn(){return js=Math.imul(js,1664525)+1013904223>>>0,js/4294967296}var xn=i=>i[Math.floor(Dn()*i.length)],fn=i=>(Dn()-.5)*i*2,En=new ba,An=new ii(34,1,.06,1600),fi=new Nh({canvas:nt("stage"),antialias:!0,alpha:!1,powerPreference:"low-power",preserveDrawingBuffer:!1});fi.shadowMap.enabled=!0;fi.shadowMap.type=Ir;fi.shadowMap.autoUpdate=!1;En.background=new bt(12115674);var Fr=new qa(16775151,15842477,1.82),Sn=new To(16772037,2.1),Ed=new To(12839679,.48);Sn.castShadow=!0;Sn.shadow.mapSize.set(2048,2048);Sn.shadow.bias=-28e-5;Sn.shadow.normalBias=.025;Sn.shadow.radius=3.2;Object.assign(Sn.shadow.camera,{left:-27,right:27,top:27,bottom:-27,near:.8,far:115});Ed.position.set(-15,8,-20);En.add(Fr,Sn,Sn.target,Ed);var $=16772551,wt=16775135,it=16438944,Ye=13981501,_n=10765363,Wm=7749435,de=11889728,Re=14260309,Ne=7620402,nn=9486236,re=2324088,pe=2637387,_t=5410715,ln=4416132,Me=16758058,Ht=6589507,on=2717528,rt=15764604,Yt=(i,e=1)=>new bt(i).multiplyScalar(e);function ct(i,e=0,t=0,n=0){return i.position.set(e,t,n),i}function O(i,e,t,n,s=0){let r=new Os;return i.add(r),r.rotation.y=s,ct(r,e,t,n)}var et=O(En),$i=O(En),Xm=O(et);$i.visible=!1;var qm={value:new gn},Rd={value:0},Ym={value:0},ld={value:0},Zm={value:0},a3=new Ss(.5,9,7),Mt=!1,Yf=new Map,Zf=new Map;function bl(i,e){return Yf.has(i)||Yf.set(i,e()),Yf.get(i)}function Oo(i="clay"){if(Zf.has(i))return Zf.get(i);let e=new Wa({color:16777215}),t={clay:"diffuseColor.rgb*=.966+.065*n;",glaze:"diffuseColor.rgb*=.89+.14*n;diffuseColor.rgb+=vec3(.16,.13,.11)*smoothstep(.86,.95,sin(q.x*12.+q.z*9.));",steel:"diffuseColor.rgb*=.89+.11*n+.18*sin(q.y*5.);diffuseColor.rgb+=.044;",road:"vec2 patch5=fract(q.xz*vec2(.22,.29));float a5=noise2(q.xz*.6);diffuseColor.rgb*=.68+.067*n+.21*a5+.06*smoothstep(.003,.018,min(patch5.x,patch5.y));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.32,.48,.54),wet*smoothstep(.46,.92,a5)*.51);",wood:"float j=sin((q.y*3.+q.z*.6+q.x*.11+n*.19)*35.);diffuseColor.rgb*=.90+.068*j+.105*n+.11*noise2(vec2(q.x*.84+q.z,q.y*9.));",plaster:"diffuseColor.rgb*=.84+.12*n+.105*noise2(q.xy*2.+q.z)+.022*sin(q.y*32.+n)+.07*smoothstep(0.,2.,q.y);",brick:"vec2 b=q.xy+vec2(q.z,0.);b*=vec2(2.35,4.9);b.x+=.5*mod(floor(b.y),2.);float f=min(fract(b.x)*2.,fract(b.y));diffuseColor.rgb=mix(diffuseColor.rgb*(.92+.18*hash(floor(b))+.05*n),vec3(.88,.65,.46),.29*(1.-smoothstep(.03,.115,f)));",felt:"diffuseColor.rgb*=.92+.078*n+.054*sin((q.x+q.z)*27.+sin(q.y*3.));",grass:"float gf=noise2(q.xz*.82);diffuseColor.rgb=mix(diffuseColor.rgb, vec3(.53,.34,.14),smoothstep(.71,.97,gf)*.73);diffuseColor.rgb*=.69+.36*gf+.16*noise2(q.xz*9.);",paving:"diffuseColor.rgb*=.89+.08*n+.13*noise2(q.xz*1.7);vec2 tile=fract(q.xz*vec2(.88,1.4));diffuseColor.rgb*=.92+.08*smoothstep(.005,.035,min(tile.x,tile.y));float puddle=smoothstep(.48,.8,noise2(q.xz*.91));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.37,.52,.58),(.19+.48*puddle)*wet);diffuseColor.rgb+=wet*puddle*.12*smoothstep(.4,.7,noise2(q.xz*vec2(.4,9.)));",glass:"float l=fract(q.y*.31);float g5=noise2(q.xz*.25+vec2(0.,q.y*.25));diffuseColor.rgb*=.49+.67*l+.38*g5;diffuseColor.rgb+=vec3(.075,.129,.159)*smoothstep(.32,.76,l)*(.6+g5);diffuseColor.rgb+=vec3(.115,.138,.14)*smoothstep(.79,.825,fract((q.x+q.z)*.72+q.y*.42));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.45,.68,.19),light5*.4);",canopy:"diffuseColor.rgb*=.49+.069*clamp(q.y,0.,6.)+.1*n+.29*noise2(q.xz*4.);if(season>0. && !(q.x<0.&&q.x> -76.&&q.z< -32.&&q.z> -76.)){float shift=noise2(q.xz*.21);diffuseColor.rgb=mix(diffuseColor.rgb,season<1.5?vec3(.91,.53,.53):season<2.5?vec3(.82,.27,.045):vec3(.33,.43,.39),smoothstep(.32,.81,shift)*.79);}",water:"vec2 u=q.xz*vec2(1.6,4.2);float a=noise2(u+tm*.62);float s=noise2(u*.84-vec2(.8,1.)*tm*.48);diffuseColor.rgb*=.82+.3*a+.22*s;diffuseColor.rgb+=vec3(.37,.45,.34)*smoothstep(1.48,1.73,a+s);"};return e.customProgramCacheKey=()=>i,e.onBeforeCompile=n=>{Object.assign(n.uniforms,{sight:qm,season:Rd,hours5:t1,tm:Ym,glow:ld,wet:Zm}),n.vertexShader=`uniform float tm; varying vec3 vp;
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
 if(q.x>92.&&q.x<187.)pool+=.81*max(0.,1.-abs(q.z+33.)*.22);if(q.x< -89.)pool+=.67*max(0.,1.-abs(q.z+21.)*.41);totalEmissiveRadiance+=vec3(.66,.31,.065)*pool*pool*glow;`)),i==="glass"&&(n.fragmentShader=n.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=light5*(.34+.58*key5)*mix(vec3(1.,.37,.057),vec3(.59,.65,.71),step(.77,key5));"))},Zf.set(i,e),e}var $f=new Map;function ut(i,e,t,n,s,r,o,a,l,c="clay"){let h=t?.isMaterial,u=h?"":c+":"+Yt(t).getHexString();if(!h&&!$f.has(u)){let d=Oo(c).clone();d.customProgramCacheKey=Oo(c).customProgramCacheKey,d.onBeforeCompile=Oo(c).onBeforeCompile,d.color.copy(Yt(t)),d.userData.style=c,$f.set(u,d)}let f=new Yn(e,h?t:$f.get(u));return i.add(f),f.scale.set(o,a,l),f.castShadow=!h&&c!=="water",f.receiveShadow=!h,ct(f,n,s,r)}var l3=new rs,mm=new Ss(.5,14,10),Ki=new Ss(.5,7,4),c3=new Ha(.5,0);function E(i,e,t,n,s,r,o,a,l=.05,c="clay"){let h=l3;if(l>0&&(Mt||l>=.04||c==="felt"||c==="paving")){let u=At(r,o,a),f=At(l,u*.49),d=[r,o,a,f].map(g=>g.toFixed(3)).join("/");h=bl(d,()=>new Fh(r,o,a,1,f).scale(1/r,1/o,1/a))}return ut(i,h,e,t,n,s,r,o,a,c)}function B(i,e,t,n,s,r,o=r,a=r,l="clay"){return ut(i,Mt?r>.27?mm:a3:r>.48?mm:r>.21?Ki:c3,e,t,n,s,r,o,a,l)}function W(i,e,t,n,s,r,o,a=1,l="clay",c=16){let h=bl("cy"+a+"/"+c,()=>new vo(.5*a,.5,1,c));return ut(i,h,e,t,n,s,r,o,r,l)}function Kt(i,e,t,n,s,r,o,a=!1){let l=bl("ring"+r+"/"+o,()=>new Cr(r,o,7,28)),c=ut(i,l,e,t,n,s,1,1,1);return a&&(c.rotation.x=ye/2),c}function Ke(i,e,t,n,s,r=1,o="clay"){let a=new Cs(...t),l=new Cs(...n),c=W(i,e,0,0,0,s,a.distanceTo(l),r,o,10);return c.position.lerpVectors(a,l,.5),c.quaternion.setFromUnitVectors(new Cs(0,1,0),l.sub(a).normalize()),c}function Cd(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Pa(n);return s.colorSpace=mi,s.anisotropy=4,s}var $m=new Di({transparent:!0,depthWrite:!1,map:Cd(64,64,i=>{let e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#45232b88"),e.addColorStop(.47,"#56294042"),e.addColorStop(1,"#5b372000"),i.fillStyle=e,i.fillRect(0,0,64,64)})}),hu=new Ms;function Xn(i,e,t,n,s,r=.052){let o=ut(i,hu,$m,e,r,t,n,s,1);return o.rotation.x=-ye/2,o}function tn(i,e,t,n,s,r,o,a="#276665",l="#fff6d4"){E(i,Ne,t,n,s,r+.1,o+.1,.108,.05,"wood");let c=Cd(384,Math.round(384*o/r),(h,u,f)=>{h.fillStyle=a,h.fillRect(0,0,u,f);let d=h.createLinearGradient(0,0,0,f);d.addColorStop(0,"#fff1bc30"),d.addColorStop(1,"#231e251c"),h.fillStyle=d,h.fillRect(0,0,u,f),h.lineWidth=3,h.strokeStyle=l,h.beginPath(),h.roundRect(9,9,u-18,f-18,16),h.stroke(),h.fillStyle=l,h.textAlign="center",h.textBaseline="middle",h.font="800 "+At(f*.66,326/e.length)+'px "PingFang SC",system-ui',h.fillText(e,u/2,f*.507,303);for(let g of[24,360])h.fillStyle="#ffcb65",h.beginPath(),h.arc(g,f*.51,6,0,Wr),h.fill()});return ut(i,hu,new Di({map:c}),t,n,s+.06,r,o,1)}function Qh(i){i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),t=new Map;i.traverse(n=>{if(!n.isMesh||!n.material.userData.style||n.isInstancedMesh)return;let s=n.geometry.uuid+n.material.userData.style;t.has(s)||t.set(s,[]),t.get(s).push(n)});for(let n of t.values()){if(n.length<5)continue;let s=n[0],r=new _o(s.geometry,Oo(s.material.userData.style),n.length);r.castShadow=s.castShadow,r.receiveShadow=!0,n.forEach((o,a)=>{r.setMatrixAt(a,new qt().multiplyMatrices(e,o.matrixWorld)),r.setColorAt(a,o.material.color),o.removeFromParent()}),i.add(r)}e1(i)}var Id=[],Jm=[],Pd=[],eu=[];function vt(i,e,t,n,s=!1){(s?Jm:Id).push([i-t/2,e-n/2,i+t/2,e+n/2])}function $t(i,e,t,n,s=2.05,r=!1){Pd.push({x:i,z:e,name:t,fn:n,reach:s,room:r})}function On(i,e,t,n,s=.35){let r=new Di({color:16767619});eu.push(r),B(i,r,e,t,n,s,s*1.18,s),W(i,pe,e,t+s*.66,n,s*1.38,s*.52,.36)}function Tn(i,e,t,n,s=.53,r=13924172,o=!0){let a=O(i,e,t,n);if(W(a,r,0,s*.37,0,s*.69,s*.74,1.31,"glaze",12),W(a,r,0,s*.71,0,s,.154*s),W(a,Ne,0,s*.79,0,s*.86,.05*s),s>.38){for(let l=0;l<3;l++)pu(a,(l-1)*s*.26,s*(1.32+.14*ke(l*4+e)),s*.22,l%2?$:rt);W(a,$,0,s*.57,0,s*.867,.034,1,"glaze",10)}for(let l=0;l<7;l++){let c=l*2.4,h=O(a,0,s*.8,0,c);B(h,xn([Ht,on,8695368]),s*.24,s*.24,0,s*.32,s*.72,s*.25).rotation.z=-.72,l%3===0&&o&&B(h,xn([rt,$,Me]),.31*s,s*.59,0,s*.34,s*.34,s*.32)}}function cd(i,e,t,n,s){E(i,de,e,t,n,s,.28,.4,.045,"wood");for(let r=0;r<s/.25;r++){let o=e-s*.5+.12+r*.24;B(i,xn([Ht,on]),o,t+.19,n,.41,.29,.4),B(i,xn([$,rt,Me]),o,t+.32+fn(.07),n+.09,.16)}}function uu(i,e,t,n,s,r,o,a=0){let l=O(i,e,t,n);E(l,Ne,0,0,0,s+.19,r+.16,.16,.072),E(l,$,0,0,.046,s+.15,r+.1,.17,.07),E(l,a===2?4288121:7120305,0,0,.137,s-.1,r-.13,.044,.02,"glass");for(let c of[-1,1])if(a===1){E(l,o,c*(s*.65+.15),0,0,s*.27,r,.14,.044,"wood");for(let h=-2;h<3;h++)E(l,Yt(o,1.17),c*(s*.65+.15),h*r*.153,.08,s*.21,.062,.062,.02)}else a!==2&&E(l,16762247,c*(s*.43-.05),.04,.166,s*.13,r*.79,.034,.015,"felt");E(l,$,0,0,.177,.073,r,.06,.02),E(l,$,0,r*.169,.18,s,.067,.058,.02),E(l,$,0,-r*.5-.072,.059,s+.34,.125,.37,.035),(a===1||a===3)&&cd(l,0,-r*.5-.045,.32,s*.9)}function fu(i,e,t,n,s){let r=O(i,e,0,t);E(r,$,0,1.29,0,1.92,2.58,.27,.13),E(r,Ne,0,1.216,.12,1.63,2.42,.17,.08),E(r,n,0,1.209,.213,1.46,2.285,.12,.052,"wood"),E(r,3694435,0,1.637,.286,1.117,1.024,.056,.027,"glass");for(let o of[-.2,.2])E(r,it,o,1.64,.324,.048,1.05,.049,.02);E(r,it,0,1.65,.326,1.12,.05,.034,.015),E(r,Yt(n,.77),0,.62,.276,1.07,.68,.09,.043),B(r,Me,.53,.98,.38,.18),E(r,13676424,0,.082,.413,2.01,.19,.84,.086,"paving"),On(r,-1.17,2.09,.2,.3),s&&tn(r,s,1.23,1.77,.108,.61,.45)}function Qo(i,e,t,n,s,r){let o=O(i,e,t,n),a=Math.ceil(s/.437)|1;for(let l=0;l<a;l++){let c=l%2?$:r,h=s*((l+.5)/a-.5);E(o,c,h,-.196,.626,s/a+.015,.125,1.46,.047,"felt").rotation.x=.316,E(o,c,h,-.49,1.283,s/a+.014,.32,.118,.05,"felt"),ut(o,qn,c,h,-.623,1.277,s/a,.223,.122,"felt"),D(o,it,h,-.53,1.347,s/a,.037,.022),D(o,Yt(c,.77),h-s/a*.46,-.193,.62,.025,.14,1.42,"felt").rotation.x=.316}for(let l of[-1,1])Ke(o,de,[s*.457*l,-.91,0],[s*.457*l,-.44,1.23],.07)}function Gr(i,e,t,n,s,r,o,a,l){let c=O(i,e,t,n),h=new So;h.moveTo(-s/2,0),h.lineTo(s/2,0),h.lineTo(0,o),h.closePath();let u=new Va(h,{depth:r,bevelThickness:.024,bevelSize:.015,bevelSegments:1});ut(c,u,a,0,0,-r/2,1,1,1,"plaster");let f=dt(o,s/2)+.52;for(let d of[-1,1]){let g=O(c);g.rotation.z=-d*Rn(o,s/2),g.position.y=o,E(g,$,d*f/2,.048,0,f,.251,r+.74,.084),E(g,Yt(l,.78),d*f/2,.195,0,f+.042,.165,r+.84,.058);let _=Math.ceil(f/.55),m=Math.ceil((r+.95)/.63);for(let x=0;x<_;x++){let v=(x+.51)*f/_;E(g,Yt(l,1+fn(.062)),d*v,.31,0,f/_+.073,.127,r+.89,.05);for(let S=0;S<m;S++){let M=(S+.5-m/2)*(r+.89)/m;E(g,Yt(l,1+fn(.125)),d*v,.365,M,f/_+.025,.089,(r+.89)/m-.018,.038).rotation.z=-d*.06}}for(let x of[-1,1])E(g,Yt(l,.84),d*f/2,.241,x*(r/2+.494),f+.13,.23,.143,.065)}E(c,Yt(l,.91),0,o+.377,0,.41,.324,r+1.21,.15)}function gm(i,e,t,n){E(i,12019522,e,t,n,.74,1.94,.82,.085,"brick"),E(i,$,e,t+.78,n,.95,.179,.96,.078),E(i,_n,e,t+.99,n,.85,.253,.87,.076)}var Km=[],qn=new Ss(.5,10,6),Ji=new Ss(.5,6,4);for(let i of[qn,Ji]){let e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=e.getY(t),r=e.getZ(t);if(i===qn){let o=1+.084*k(n*17+r*6)*ke(s*8-r*14)+.049*k(r*17+n*6);e.setXYZ(t,n*o*(1-.27*s),s*o,r*o*(1-.27*s))}else e.setXYZ(t,n,s+1.24*n*n-.43*se(r),r*(1-1.18*n))}i.computeVertexNormals()}function Vh(i,e,t,n,s=0){let r=O(et,0,In(e,t),0);tu(r,e,t,n),vt(e,t,.45,.45),Xn(i,e,t,n*.94,n*.77,.082),Km.push({a:r,x:e,z:t,h:n}),dn(r)}function hd(i,e,t,n,s=0){let r=O(i,e,0,t,s);for(let o=0;o<n;o+=.475)E(r,$,o,.478,0,.29,.96,.13,.062,"wood");for(let o of[.31,.71])E(r,it,n/2-.08,o,-.06,n,.11,.14,.046,"wood");vt(e+ke(s)*n/2,t-k(s)*n/2,se(ke(s))*n+.14,se(k(s))*n+.14)}function h3(i,e,t){W(i,pe,e,1.29,t,.128,2.58,.8),W(i,re,e,.343,t,.328,.623,.599),On(i,e,2.69,t,.448),B(i,Me,e,3.125,t,.139),vt(e,t,.24,.24)}function Xo(i,e,t){for(let n=-1;n<2;n++)E(i,Re,e,.516,t+.196*n,2.26,.129,.177,.04,"wood");for(let n=0;n<2;n++)E(i,Re,e,.79+n*.211,t-.302,2.26,.189,.131,.04,"wood");for(let n of[-1,1])E(i,re,e+n*.849,.304,t,.124,.537,.56,.044),E(i,re,e+n*.849,.69,t-.332,.127,.861,.115,.044);Xn(i,e,t,3,1.48,.096),vt(e,t,2.24,.68)}function ud(i,e,t,n=!0){W(i,Ne,e,.48,t,.135,.941),W(i,$,e,.952,t,1.32,.115,1,"wood",28);for(let s of[-1,1]){let r=e+s*1.139;W(i,re,r,.352,t,.412,.57),W(i,Re,r,.62,t,.682,.118),E(i,re,r+s*.261,.908,t,.14,.662,.58,.066),W(i,wt,e+s*.367,1.09,t,.217,.18),W(i,Ne,e+s*.367,1.186,t,.17,.014)}if(n){W(i,Ne,e,1.55,t,.077,3.12);for(let s=0;s<12;s++){let r=s*ye/6,o=O(i,e,2.86,t,r);ut(o,bl("wedge",()=>new vo(.036,1.596,.64,4,1,!1,-ye/12,ye/6)),s%2?$:Ye,0,0,0,1,1,1,"felt"),B(o,s%2?$:Ye,0,-.31,1.485,.826,.273,.257)}B(i,Me,e,3.238,t,.206)}Xn(i,e,t,3.27,2.11,.059),vt(e,t,2.78,1.25)}function Ld(i,e,t){let n=O(i,e,0,t);E(n,15112006,0,.777,0,4.08,.931,1.85,.31),E(n,$,-.34,1.43,0,3.37,1.23,1.89,.36),E(n,re,1.262,1.54,0,.29,.725,1.65,.141,"glass");for(let s of[-1,1]){E(n,re,.746,1.53,.915*s,.911,.681,.12,.057,"glass"),E(n,nn,-.887,1.536,.916*s,1.827,.669,.101,.048);for(let r of[-1,1]){let o=W(n,pe,1.262*r,.45,s*.84,.817,.31);o.rotation.x=ye/2,B(n,$,r*1.262,.452,s*1,.473,.473,.099)}B(n,$,2,.842,s*.557,.188,.334,.362)}tn(n,"\u65E9\u5B89\u914D\u9001",-.842,1.536,1.002,1.411,.487),E(n,Ne,2.021,.485,0,.189,.17,1.694,.083),Xn(i,e,t,5.9,2.93),vt(e,t,4.17,2)}var ti=window.atlas.people,jm=[[4271664,5076107,3160912,"cap",12153171,"\u5929\u4EAE\u624D\u7761\u3002\u559C\u6B22\u628A\u67DA\u76AE\u667E\u5728\u7A97\u8FB9\uFF0C\u591C\u73ED\u56DE\u6765\u6B63\u597D\u95FB\u5230\u3002"],[5516841,14777154,2709618,"beret",16170376,"\u7231\u7528\u5370\u5237\u8FB9\u89D2\u7EB8\u6298\u5C0F\u8239\u3002\u7A97\u8FB9\u4E24\u53EA\u676F\u5B50\uFF0C\u4E00\u53EA\u7559\u7ED9\u665A\u5F52\u7684\u5BB6\u4EBA\u3002"],[3417651,11551552,4604247,"bun",14980964,"\u5B69\u5B50\u7231\u5403\u644A\u4E0A\u7684\u6700\u540E\u4E00\u4E2A\u6A58\u5B50\u3002\u60F3\u5728\u5E02\u573A\u9644\u8FD1\u627E\u5230\u80FD\u8D1F\u62C5\u7684\u623F\u95F4\u3002"],[3484457,3496048,3422804,"specs",15839104,"\u56DE\u5BB6\u5148\u7ED9\u9633\u53F0\u7684\u9999\u8349\u6D47\u6C34\u3002\u9694\u7740\u6CB3\u80FD\u770B\u89C1\u81EA\u5DF1\u52A0\u73ED\u7684\u529E\u516C\u5BA4\u3002"],[6699301,3838340,7422778,"apron",15113061,"\u7B2C\u4E00\u58F6\u5496\u5561\u603B\u7559\u7ED9\u8D76\u65E9\u73ED\u7684\u4EBA\u3002\u4F34\u4FA3\u5E2E\u5FD9\u7F1D\u4E86\u56F4\u88D9\u4E0A\u7684\u53F6\u5B50\u3002"],[3681323,10310755,3887725,"bob",15974285,"\u6BCF\u5468\u6311\u4E00\u5929\u5E26\u5168\u5BB6\u8D70\u4E00\u6761\u6CA1\u8D70\u8FC7\u7684\u8DEF\uFF0C\u518D\u8BF7\u5B66\u751F\u753B\u4E0B\u5B83\u3002"],[6372406,12030790,4547680,"specs",13732709,"\u559C\u6B22\u6536\u65E7\u5730\u56FE\u3002\u548C\u5BB6\u91CC\u8001\u4EBA\u4E00\u8D77\u8BB0\u4E0B\u642C\u8D70\u7684\u5E97\u94FA\u3002"],[2630709,3902620,3492192,"bun",10968385,"\u7528\u5236\u670D\u5269\u4E0B\u7684\u5E03\u505A\u53D1\u5E26\u3002\u628A\u65E9\u73ED\u65F6\u95F4\u8BB0\u5728\u5408\u79DF\u5C4B\u95E8\u80CC\u540E\u3002"],[4206123,14983463,2378084,"cap",15178343,"\u5934\u76D4\u91CC\u85CF\u4E86\u4E00\u5F20\u624B\u753B\u7684\u8857\u5DF7\u56FE\u3002\u6BCF\u6B21\u9001\u4EF6\u90FD\u4F1A\u770B\u4E00\u773C\u5DF7\u53E3\u7684\u732B\u3002"],[13939873,7833175,6307920,"specs",14985342,"\u66FF\u8001\u4F34\u517B\u4E86\u4E00\u76C6\u8584\u8377\uFF0C\u53BB\u6CB3\u6E7E\u590D\u8BCA\u524D\u4F1A\u5148\u5230\u957F\u6905\u4E0A\u6B47\u4F1A\u513F\u3002"]];function Xr(i,e,t=!1){Mt=!0;let n=O(i),s=O(n),r=O(s,0,.818,0),o=[],a=[],l=[],[c,h,u,f,d]=jm[e],g=16773841;t&&p.coat&&(h=[h,re,rt,ln][p.coat]);let _=(I,C,z,N,X,j,Y,ue)=>E(I,C,z,N,X,j,Y,ue,At(j,Y,ue)*.36,"felt");B(r,d,0,0,0,.652,.622,.606),B(r,c,0,.082,-.086,.711,.637,.618),B(r,c,0,.205,.038,.696,.362,.617);for(let I=-2;I<=2;I++){let C=I/2;B(r,c,.133*I,.221-.068*C*C,.231-.1*C*C,.197,.154+.044*k(I*4+e),.164).rotation.z=C*.6+.29}if((f==="bob"||f==="apron")&&B(r,c,0,-.058,-.139,.73,.61,.521),(f==="bun"||f==="apron")&&(B(r,h,.1,.327,-.18,.29,.207,.229),B(r,c,.106,.399,-.211,.308,.29,.31)),["cap","beret"].includes(f)){let I=O(r,0,.292,-.035);I.rotation.z=f==="cap"?0:-.112;let C=f==="cap"?h:2715502;B(I,C,0,0,0,.779,.31,.724,"felt"),B(I,Yt(C,.79),0,-.055,.02,.76,.141,.733,"felt"),f==="cap"&&B(I,C,0,-.06,.302,.616,.078,.42),B(I,Re,0,.171,0,.087,.071,.085),B(I,Me,.158,.035,.314,.121,.115,.06),B(I,8961637,.191,.094,.294,.097,.048,.055).rotation.z=.45}for(let I of[-1,1]){B(r,d,.308*I,-.026,-.008,.104,.153,.1),B(r,c,.304*I,.078,.068,.082,.218,.142);let C=O(r,.116*I,-.019,.282);C.rotation.y=I*.297,B(C,3677988,0,0,0,.064,.093,.043),B(C,16774605,.009,.021,.019,.019),l.push(C),B(r,15040099,I*.179,-.081,.238,.103,.052,.026).rotation.y=I*.54,B(r,c,I*.123,.072,.274,.084,.022,.022).rotation.z=I*.124,f==="specs"&&Kt(r,Ne,I*.121,-.019,.303,.091,.0115)}f==="specs"&&E(r,Ne,0,-.009,.31,.062,.018,.016,0),B(r,15832680,0,-.069,.303,.043,.038,.039);let m=ut(r,bl("smile",()=>new Cr(.046,.008,5,12,ye*.74)),8599857,0,-.097,.291,1,.77,1);m.rotation.z=ye*1.13,B(s,h,0,.247,0,.518,.54,.374,"felt"),W(s,h,0,.188,0,.5,.292,.94,"felt").scale.z=.361,B(s,Yt(h,.87),0,.055,0,.505,.115,.37,"felt");for(let I of[-1,1])B(s,g,I*.071,.442,.109,.175,.084,.149,"felt").rotation.z=.42*I,B(r,c,.251*I,.155,.163,.148,.264,.16).rotation.z=I*.39,e%3===0&&B(r,c,.281*I,.005,-.107,.189,.34,.237);if(B(s,g,0,.463,.019,.355,.099,.331),W(s,d,0,.521,.013,.174,.152),_(s,u,0,.019,0,.408,.161,.306),["apron","bun"].includes(f)){_(s,it,0,.205,.171,.331,.419,.053),_(s,de,0,.128,.205,.226,.138,.044);for(let I of[-1,1])_(s,$,I*.151,.391,.136,.049,.205,.068)}else{for(let I=0;I<3;I++)B(s,$,0,.341-I*.11,.173,.034);e===3&&_(s,_n,0,.31,.191,.053,.253,.03)}if(t||e===8){let I=e===8?ln:11228206;_(s,I,0,.255,-.206,.413,.432,.241),_(s,Re,0,.164,-.339,.346,.182,.097),_(s,16503428,0,.355,-.326,.354,.09,.057);for(let C of[-1,1])_(s,I,C*.18,.322,.149,.056,.297,.075),_(s,it,C*.18,.261,.189,.058,.078,.034);B(s,Me,0,.164,-.394,.074)}for(let I of[-1,1]){let C=O(s,I*.265,.371,0),z=O(C,0,-.218,0);B(C,h,0,-.073,0,.217,.345,.229,"felt"),B(C,h,0,-.184,0,.185,.184,.21,"felt"),B(z,d,-I*.057,-.135,.074,.078,.099,.092),W(z,it,0,-.097,0,.178,.044,1,"felt"),_(z,Yt(h,.82),0,-.041,0,.16,.149,.18),B(z,d,0,-.149,.018,.164,.18,.167),o.push([C,z,I]);let N=O(s,I*.116,0,0),X=O(N,0,-.219,0);_(N,u,0,-.083,0,.202,.299,.246),_(X,u,0,-.078,0,.179,.231,.192),_(X,$,0,-.168,0,.176,.079,.198),_(X,t?Wm:Ne,0,-.212,.057,.209,.143,.336),_(X,it,0,-.266,.058,.222,.054,.337),B(X,$,0,-.168,.134,.13,.027,.074),a.push([N,X,I])}for(let I of[-1,1])_(s,g,I*.084,.45,.166,.15,.094,.074).rotation.z=-I*.5,_(s,Re,I*.092,.156,.182,.076,.047,.046);let x=O(s,0,.473,.02);B(x,e%2?_n:Me,0,0,0,.555,.138,.467,"felt"),_(x,Ye,.123,-.114,.195,.133,.28,.067);let v=O(s,0,.27,.39),S=O(v),M=O(v),R=O(v),A=O(v),y=O(v);for(let I of[-1,1])_(S,re,.14*I,0,0,.285,.353,.061).rotation.y=I*-.21,_(S,$,.14*I,.012,-.039,.249,.33,.04).rotation.y=I*-.21;_(R,pe,.135,.04,0,.177,.274,.068),_(M,Re,0,-.086,.021,.651,.37,.389),_(M,wt,0,-.086,.216,.086,.37,.019),W(A,$,.13,.1,0,.17,.215,1.08),W(A,Ne,.13,.205,0,.15,.025),Ke(y,Ne,[.19,.25,0],[.42,-.63,.31],.044),_(y,Me,.42,-.69,.31,.345,.208,.17);let b=e*11,U=0,L=Xn(n,0,0,1.16,.832,.023);return n.act=(I,C,z,N="idle")=>{let X=N==="bike",j=N==="sit",Y=N==="wave",ue=N==="talk",te=N==="work",le=N==="shop";U=bn(U,wn(C/Pt(.001,z)*.8,0,1),At(z*13,1)),b+=C*(X?2.59:5.74),s.position.y=X?.938:j?.589:.514+.051*U*se(k(b))+.008*k(I*3+e),s.rotation.x=X?.254:te?.16+.084*k(I*4):U*.088,s.rotation.z=.045*ke(b)*U,s.position.x=.022*U*k(b),r.rotation.z=Y?.115:ue?.089*k(I*3):.036*k(I*1.1+e),m.scale.y=Y?1.12:ue?.72+.3*k(I*16):.72,r.rotation.y=.226*k(I*1.37+e)*(1-U),r.rotation.x=X?-.37:ue?.119*k(I*7):te?.166:-.074+.045*k(I*2.1+e);for(let me of l)me.scale.y=(I+e*.744)%4.04<.092?.088:Y?.55:ue?1.14:1;for(let[me,Ve,Q]of a){let ve=ke(b)*Q;me.rotation.x=j?-1.54:X?-1.2+.562*ve:-.649*U*ve,Ve.rotation.x=j?1.55:X?1.12+k(b)*Q*.588:.85*U*Pt(0,-Q*k(b))}for(let[me,Ve,Q]of o)me.rotation.z=Q*(Y&&Q===-1?2.16+.249*k(I*9):.114),me.rotation.x=X?-1.16:j?-.47:te?-.83+.24*Q*k(I*4):le?-1.07:ue?-.41+.28*k(I*5+Q):.61*U*Q*ke(b),Ve.rotation.x=X?-.189:te?-.79:-.093-U*.36;let K={read:S,carry:M,sweep:y,phone:R,sip:A}[N];for(let me of[S,M,y,R,A])me.scale.setScalar(me===K?1:0);if(x.scale.setScalar(Rd.value===3||t&&p.ribbon?1:0),K){for(let[me,Ve,Q]of o)me.rotation.x=N==="sweep"?-.79+k(I*4)*.27:-1.28,Ve.rotation.x=-.39;r.rotation.x=.28+.057*k(I*3),v.position.y=.285+(N==="sip"?.13+.09*k(I*3):.018*k(I*3)),v.rotation.z=N==="sweep"?.42*k(I*4):0}L.visible=N!=="jump"},Mt=!1,n.act(e,0,.016),n}function qr(i){let e=O(i),t=[];for(let n of[-1,1]){let s=O(e,0,.343,n*.557);s.rotation.y=ye/2,Kt(s,pe,0,0,0,.307,.043),Kt(s,$,0,0,0,.273,.011);for(let r=0;r<6;r++){let o=ye*r/6;Ke(s,13876626,[.27*ke(o),.27*k(o),0],[-.27*ke(o),-.27*k(o),0],.013)}t.push(s)}for(let[n,s]of[[[0,.343,-.557],[0,.871,-.143]],[[0,.343,-.557],[0,.331,0]],[[0,.331,0],[0,.871,-.143]],[[0,.331,0],[0,.746,.394]],[[0,.343,.557],[0,1.111,.373]],[[0,.687,-.108],[0,.751,.411]]])Ke(e,Ye,n,s,.067);B(e,Ne,0,.872,-.091,.297,.139,.33),Ke(e,Ne,[-.34,1.116,.361],[.34,1.116,.361],.064),E(e,Re,0,.948,.642,.483,.289,.339,.06,"wood");for(let n=0;n<3;n++)E(e,it,0,.882+n*.088,.642,.495,.035,.36,.016);return Xn(e,0,0,.798,1.94,.02),e.spin=n=>t.forEach(s=>s.rotateZ(-n/.35)),e}function Qm(i){Mt=!0;let e=O(i);B(e,Re,0,.275,0,.441,.409,.759),B(e,$,0,.356,.201,.36,.367,.427),B(e,Re,0,.539,.295,.529,.44,.411);for(let n of[-1,1]){W(e,Re,n*.169,.759,.285,.183,.198,.05,"clay",5),B(e,pe,n*.104,.564,.48,.039,.056,.032),B(e,$,n*.08,.496,.476,.159,.116,.074);for(let s of[-1,1])B(e,wt,n*.146,.136,s*.227,.145,.207,.181)}B(e,rt,0,.52,.529,.044);let t=O(e,0,.31,-.299);for(let n=0;n<7;n++)B(t,n<5?Re:$,.071*k(n*.71),.072*n,-n*.047,.147);return e.tick=n=>t.rotation.z=k(n*3)*.61,Mt=!1,Xn(e,0,0,.976,1.51,.02),e}var wl=[],Nd=[];function u3(){let i=O($i);E(i,de,0,-.183,0,4.24,.39,5.43,.118,"wood");for(let t=0;t<16;t++)E(i,Yt(Re,.94+fn(.131)),0,.009,-2.388+t*.319,3.962,.073,.311,.026,"wood");for(let t of[-1,1])for(let n of[0,1]){let s=O($i,n?1.99*t:0,0,n?0:2.575*t,n?-t*ye/2:t===1?ye:0),r=n?5.3:4.14;wl.push({o:s,x:n?t:0,z:n?0:t}),E(s,t===-1&&!n?10602669:16769714,0,1.54,0,r,3.16,.174,.067,"plaster");for(let o of[.19,2.993])E(s,de,0,o,.096,r,.181,.148,.042,"wood");if(!n&&t===-1){uu(s,-.499,1.974,.158,1.786,1.49,re,2),E(s,de,-.5,2.789,.302,2.43,.071,.07,.032);for(let o of[-1,1]){let a=O(s,-.5+o*.903,2.754,.348);for(let l=0;l<5;l++)E(a,l%2?$:it,l*.096-.186,-.779,l%2*.061,.136,1.529,.074,.032,"felt");Nd.push(a)}Tn(s,-.814,1.15,.504,.318)}else if(!n)fu(s,0,.148,re,"16");else for(let o of[-1,0,1])E(s,de,o*.847,2.041,.128,.694,.791,.113),E(s,$,o*.847,2.041,.197,.61,.713,.042,.02),B(s,[re,Ye,Me][o+1],o*.847,2.079,.233,.339,.329,.035),B(s,Ht,o*.847+.111,2.254,.241,.189,.093,.032).rotation.z=.774}E(i,re,-.106,.063,.659,1.664,.037,1.998,.018,"felt");for(let t of[-1,1])for(let n=0;n<3;n++)E(i,it,-.106,.086,.659+t*(.84-n*.065),1.65,.011,.027,0);E(i,de,1.171,.256,-1.149,1.301,.43,2.341,.107,"wood"),E(i,Re,1.171,.673,-2.286,1.382,.94,.11,.049),E(i,$,1.171,.576,-1.149,1.305,.308,2.262,.149,"felt"),E(i,wt,1.171,.801,-1.927,1.04,.21,.594,.101,"felt"),E(i,14907218,1.171,.712,-.777,1.347,.294,1.568,.141,"felt");for(let t=0;t<5;t++)E(i,t%2?rt:it,1.171,.846,-1.34+.251*t,1.214,.039,.095,.017,"felt");vt(1.171,-1.149,1.37,2.433,!0),E(i,Re,-1.376,.811,-.783,.896,.108,1.831,.05,"wood");for(let t of[-1,1])E(i,de,-1.376,.431,-.783+t*.783,.859,.747,.128,.05);vt(-1.376,-.783,.932,1.821,!0);for(let t=0;t<6;t++)E(i,t%2?wt:it,-1.358,.872+.019*t,-.594,.54,.021,.541,.01).rotation.y=fn(.126);B(i,Ye,-1.358,.992,-.594,.266,.012,.28),W(i,re,-1.462,.986,-.136,.18,.232),Kt(i,re,-1.352,.99,-.136,.06,.021);for(let t=0;t<8;t++)E(i,[re,Ye,it,nn][t%4],-1.622,1.061,-1.472+.065*t,.28,.368+fn(.141),.057,.019);let e=O(i,-.772,0,-.421);W(e,re,0,.29,0,.181,.531),W(e,de,0,.552,0,.557,.113),vt(-.767,-.427,.539,.526,!0),E(i,Re,1.564,.646,1.424,.583,1.152,1.689,.081,"wood"),vt(1.56,1.42,.633,1.688,!0);for(let t=0;t<4;t++)E(i,de,1.27,.307+t*.239,1.424,.048,.206,1.544,.02),B(i,Me,1.228,.307+t*.239,1.424,.079);Tn(i,1.533,1.234,1.908,.507);for(let t=0;t<4;t++)E(i,[re,Ye,nn,$][t],1.585,1.248+t*.094,1.036,.421,.093,.528,.025);Tn(i,-1.51,.056,1.941,.718),vt(-1.51,1.941,.58,.58,!0),W(i,Ne,-.088,2.733,-1.342,.042,.624),W(i,re,-.088,2.372,-1.342,.669,.338,.382),On(i,-.088,2.167,-1.342,.239),Xn(i,1.075,-1.183,2.049,3.228,.053),Xn(i,-1.285,-.833,1.812,2.762,.052),Qh(i)}var dl=new Map,xm=new vs,Oh=new ss,f3=new qt;function du(i){i.userData.pieces=[],i.traverse(e=>{if(!e.isMesh||!e.material.userData.style)return;let t=e.material.userData.style,n=e.geometry.uuid+t;if(!dl.has(n)){let s=new _o(e.geometry,Oo(t),t==="felt"?150:512);s.instanceMatrix.setUsage(Rf),s.frustumCulled=!1,s.receiveShadow=!0,En.add(s),dl.set(n,s)}i.userData.pieces.push([e,dl.get(n)]),e.visible=!1})}function d3(){An.updateMatrixWorld(),xm.setFromProjectionMatrix(f3.multiplyMatrices(An.projectionMatrix,An.matrixWorldInverse));for(let i of dl.values())i.count=0;for(let i of[wi,vi,...Zi,...ji.map(e=>e.o)])if(!(!i?.visible||p.inRoom&&i!==wi&&i!==vi)&&(Oh.center.copy(i.position),Oh.center.y+=.92,Oh.radius=1.21,!!xm.intersectsSphere(Oh))){i.updateWorldMatrix(!0,!0);for(let[e,t]of i.userData.pieces){if(t.count>=t.instanceMatrix.count)continue;let n=e,s=!1;for(;n&&n!==i;){if(!n.scale.x){s=!0;break}n=n.parent}if(s)continue;let r=t.count++;t.setMatrixAt(r,e.matrixWorld),t.setColorAt(r,e.material.color)}}for(let i of dl.values())(i.visible=i.count>0)&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}function e1(i){let e=i.matrixWorld.clone().invert(),t=new Map;i.traverse(n=>{if(!n.isMesh||n.isInstancedMesh||!n.material.userData.style)return;let s=n.material.userData.style;t.has(s)||t.set(s,[]),t.get(s).push(n)});for(let[n,s]of t){if(s.length<3)continue;let r=[],o=[],a=[],l=[];for(let d of s){let g=d.geometry,_=new qt().multiplyMatrices(e,d.matrixWorld);if(_.determinant()===0){d.removeFromParent();continue}let m=new mt().getNormalMatrix(_),x=new Cs,v=r.length/3;for(let S=0;S<g.attributes.position.count;S++){x.fromBufferAttribute(g.attributes.position,S).applyMatrix4(_),r.push(x.x,x.y,x.z),x.fromBufferAttribute(g.attributes.normal,S).applyNormalMatrix(m),o.push(x.x,x.y,x.z);let M=d.material.color;a.push(M.r,M.g,M.b)}if(g.index)for(let S of g.index.array)l.push(v+S);else for(let S=0;S<g.attributes.position.count;S++)l.push(v+S);d.removeFromParent()}let c=new ri;for(let[d,g]of Object.entries({position:r,normal:o,color:a}))c.setAttribute(d,new Qt(g,3));c.setIndex(l);let h=Oo(n),u=h.clone();u.onBeforeCompile=h.onBeforeCompile,u.customProgramCacheKey=h.customProgramCacheKey,u.vertexColors=!0;let f=new Yn(c,u);f.castShadow=!0,f.receiveShadow=!0,i.add(f)}}var Dd=new Yn(new Ms(2,2),new Wi({depthWrite:!1,depthTest:!1,uniforms:{base:{value:En.background}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.9999,1.);}",fragmentShader:`varying vec2 v;uniform vec3 base;
 void main(){
 vec2 a=v-vec2(.51,.56);
 float k=1.1-dot(a,a)*.64+(v.y-.6)*.11;
 float tooth=fract(sin(dot(gl_FragCoord.xy,vec2(31.151,12.1414)))*14465.);
 gl_FragColor=vec4(base*k+vec3(.016,.009,.0)*(tooth-.41),1.);
 #include <colorspace_fragment>
 }`}));Dd.frustumCulled=!1;Dd.renderOrder=-500;En.add(Dd);var Ud=ut(En,hu,new Di({transparent:!0,depthWrite:!1,map:Cd(256,256,(i,e,t)=>{i.fillStyle="#27494db5",i.filter="blur(9px)",i.fillRect(33,33,190,190)})}),.76,-2.05,-.25,53.9,53.9,1);Ud.rotation.x=-ye/2;Ud.visible=!1;En.fog=new Sa(16574402,.01);function Gi(i,e=0){let t=k(i*78.233+e*13.761)*43758.5453;return t-Math.floor(t)}var t1={value:9.5};function tu(i,e,t,n,s=!1){let r=Gi(e,t),o=s?5:Math.floor(r*5),a=O(i,e,.06,t,r*6),l=[5279826,3635302,10005833,6914880,8166492,3312496][o],c=[10402117,7512919,15320909,13146441,14851721,7780970][o],h=[1,1.28,.76,1,.95,1][o];a.scale.setScalar(n/5),W(a,12160354,0,.008,0,1.37,.045,1.05,"wood",10);for(let u=0;u<6;u++){let f=O(a,0,0,0,u*2.37);Ke(f,Ne,[0,.39,0],[.61,.025,0],.184,.27,"wood"),ut(f,Ji,u%2?c:Ht,.57,.13,.19,.4,.06,.16,"canopy").rotation.z=.48}Ke(a,7361093,[0,0,0],[.16,1.26,.04],o===1?.54:.39,.79,"wood"),Ke(a,9003846,[.16,1.23,.04],[-.07,s?4.24:3.29,.18],.32,.61,"wood");for(let u=0;u<(s?11:9);u++){let f=O(a,0,0,0,u*2.398),d=Gi(e+u,t+.3);if(s){let x=O(f,0,4.12,.08);x.rotation.z=.12+.44*d-.34*(u%3);for(let v=0;v<4;v++){let S=v*.52;ut(x,Ji,v<2?l:c,S+.19,.54*S-.33*S*S,0,.88,.13,.68-v*.087,"canopy").rotation.z=.39-.67*S}continue}let g=1.21*h*(1-u*.063)*(.74+.44*d),_=2.42+u*.183+d*.41+(o===2?.23:0);Ke(f,de,[.03,1.26+u*.104,0],[g*.54,_-.64,0],.18,.65,"wood"),Ke(f,Ne,[g*.54,_-.64,0],[g,_,0],.13,.46,"wood"),o===1&&u<5&&Ke(f,Ne,[g,_,0],[g*.89,.25+d,0],.043,.4);let m=(1.49-.035*u)*h;ut(f,qn,Yt(l,.76+u*.047),g,_,0,m,m*(o===2?1.23:.75),m,"canopy");for(let x=0;x<4;x++){let v=x*2.4,S=_+m*(.17+.18*k(x*4+u)),M=g+m*.31*ke(v),R=m*.32*k(v);ut(f,Ki,Yt(x%4===1?c:l,.86+d*.42),M,S,R,m*.6,m*.38,m*.54,"canopy");for(let A of[1])ut(f,Ji,Yt(c,.96+.25*d),M+.15*A,S+m*.16,R,.49,.079,.252,"canopy").rotation.set(.19,v,.27*A)}if(o===0)for(let x of[-1,1])ut(f,Ki,Me,g+m*.44,_-.18,x*.17,.245,.24,.25)}}function p3(i){let{o:e,w:t,h:n,n:s,d:r,num:o,id:a,glass:l,plant:c}=i;if(i.k==="deck"||i.k==="site")return;let h=r/2,u=Gi(o),f=[2318430,8141879,3692665,11953468,5993049][Math.floor(u*5)],d=O(e,0,0,h);for(let g of[-1,1]){let _=g*(t/2-.24);if(D(d,f,_,n*.5,.12,.24,n,.21),D(d,$,_-g*.16,n*.5,.14,.075,n,.13),!l&&s>1)for(let m=0;m<s;m++)D(d,it,_,m*3.23+.78,.195,.35,.23,.24);D(e,c?pe:Yt(f,.82),g*t*.5,.29,0,.164,.55,r)}if(D(e,f,0,.28,-h,t,.42,.18),!l&&!c){let g=u>.5?1:-1;if(D(d,f,0,n-.31,.18,t+.29,.133,.56),!["US","DE","NL","UK","JP","villa"].includes(a)){let _=O(e,g*t*.24,n+.29,-r*.21);if(o%3){for(let m of[-1,1])for(let x of[-1,1])D(_,Ne,m*1.45,.8,x*.98,.117,1.6,.12);for(let m=-3;m<=3;m++)D(_,m%2?de:f,m*.5,1.66,0,.27,.125,2.48);for(let m=-1;m<=1;m++)ut(_,qn,Ht,m,.41,0,1.25,.89,1.49,"canopy")}else{for(let m=-1;m<=1;m++)D(_,f,m*.94,.44,0,.88,.92,1.42);D(_,$,0,1,0,3.24,.165,1.83).rotation.x=.17}}}else if(l){for(let g=1;g<s;g+=3)D(d,f,0,g*3.23+.13,.35,t+.17,.17,1.05);for(let g of[-1,1])D(e,4285031,g*t*.41,n+.74,0,.7,1.76,r*.91)}else for(let g=-t*.42;g<t*.45;g+=4.7)D(d,f,g,2.34,.16,.26,4.71,.33),D(d,it,g,.45,.32,.34,.85,.26)}function pu(i,e,t,n,s){let r=O(i,e,t,n);for(let o=0;o<5;o++){let a=O(r);a.rotation.z=o*Wr/5,ut(a,Ki,s,.055,0,0,.113,.078,.069)}ut(r,Ki,Me,0,0,.046,.073,.073,.05)}function m3(i){let{trim:e,w:t,d:n,num:s,id:r,title:o,glass:a,plant:l}=i;if(i.k==="deck")return;let c=O(e,0,.07,n/2),h=Gi(s)>.5?1:-1,u=h*At(t*.396,3.78);s===16&&(u=-3.86);let f=[2185555,11750716,3692150,14850892][s%4],d=O(c,u,0,.51);if(s%3!==0||s===16){D(d,de,0,.18,0,1.18,.33,.53,"wood");for(let g of[-1,1])D(d,$,0,.19,g*.276,1.23,.08,.054);for(let g=0;g<7;g++){let _=Gi(g,s);ut(d,Ji,g%2?Ht:on,(g-3)*.17,.54,.055,.67,.24,.25,"canopy").rotation.z=1.1+g*.19,pu(d,(g-3)*.16,.56+_*.24,.185,g%2?$:rt)}}else for(let g=0;g<(l?3:2);g++){let _=O(d,g*.07,.26+g*.47,0,g*.15);D(_,g%2?Re:12354905,0,0,0,.79,.46,.67,"wood"),D(_,it,-.12,0,.34,.09,.47,.025),D(_,wt,.16,.08,.35,.29,.16,.024)}if(o||s%4===0){let g=O(c,-u,2.62,.18,1.571);D(g,pe,-.52,.41,0,1.21,.071,.071);for(let _ of[-1,1])Ke(g,Ne,[-.66+.25*_,.39,0],[-.66+.25*_,.21,0],.03);E(g,f,-.67,-.12,0,.83,.78,.157,.095);for(let _ of[-1,1])W(g,Me,-.67,.07,_*.11,.19,.081),B(g,16760136,-.67,-.131,_*.102,.403,.411,.085),ut(g,Ji,nn,-.54,.084,_*.14,.23,.078,.06).rotation.z=.46}if(!a){let g=O(c,t*.42,0,.3);for(let _=0;_<9;_++){let m=_*.313;ut(g,Ji,_%3?on:Ht,.115*ke(_*3),.26+m,.016,.44,.219,.168,"canopy").rotation.z=.78*k(_*4)}Ke(g,on,[0,.04,0],[0,2.85,0],.039)}if(s===16||s===40||r==="bazaar"){let g=O(c,-1.01,1.41,.375);D(g,Ne,0,0,0,.52,.69,.11,"wood");for(let _ of[-1,1]){let m=O(g,.063*_,.112*_,.069+_*.004);m.rotation.z=_*.112,D(m,_===1?wt:it,0,0,0,.32,.39,.016);for(let x=0;x<4;x++)D(m,x?pe:Ye,0,.096-.049*x,.017,.21-x*.021,.015,.01)}}}function g3(i){let{trim:e,w:t,d:n,num:s,id:r,glass:o,plant:a}=i;if(i.k==="deck"||i.k==="site")return;let l=Gi(s,25)>.5?1:-1,c=O(e,l*t*.24,.085,-n*.5-.075,ye),h=T1[s%13];if(D(c,h,-1.37,1.48,0,.104,2.96,.135),a||o||s%4===1){D(c,o?pe:de,0,.28,.26,2.19,.54,.61,"wood");for(let u of[-1,1])D(c,o?re:Re,u*.49,.39,.58,.88,.22,.046),D(c,$,u*.49,.39,.607,.33,.11,.016);for(let u=0;u<4;u++)ut(c,qn,Ht,(u-1.5)*.53,.76,.23,.71,.56+.21*k(u),.62,"canopy")}else if(["villa","UK","US","DE","NL"].includes(r)||s%4===2){for(let u of[-1,1])W(c,de,u*.97,1.39,.18,.087,2.76);for(let u=0;u<5;u++){D(c,Re,0,.57+u*.46,.15,2,.067,.065);for(let f=0;f<4;f++)ut(c,Ji,f%2?on:Ht,.56*f-.85,.57+u*.46+.17*k(f+u),.23,.53,.29,.204,"canopy").rotation.z=ke(u+f),(f+u)%3===0&&pu(c,.56*f-.85,.55+u*.46,.32,rt)}}else if(s%4===3){zo(c,0,2.54,.24,2.61);for(let u of[-1,1])Ke(c,de,[u*1.42,.1,.26],[u*1.42,2.68,.26],.069)}else{E(c,re,0,1.56,.064,1.59,1.04,.166,.067);for(let u=-1;u<=1;u++){let f=O(c,u*.447,1.55,.157);f.rotation.z=k(u+s)*.12,D(f,u?$:Me,0,0,0,.377,.654,.041);for(let d=0;d<5;d++)D(f,d?Ne:Ye,0,.216-d*.091,.025,.232,d?.022:.061,.013)}}}function x3(){for(let[i,e]of[[-187,26],[-182,155],[-168,151],[-179,48],[-127,-98],[-186,35]]){let t=O(Je(i,e),i,.088,e,.17);for(let n=0;n<4;n++){for(let s=-2;s<=2;s++)D(t,n%2?Re:de,s*.254,.146+n*.153,.86,.22,.08,1.35,"wood");for(let s of[-1,1])D(t,Ne,0,.071+n*.153,.86+s*.43,1.26,.077,.114)}for(let n of[0,1]){let s=O(t,1.37+n*.54,0,.53-1.24*n);for(let r of[.093,1.13])W(s,Re,0,r,0,1.22,.13);W(s,pe,0,.61,0,.926,1);for(let r=0;r<9;r++)Kt(s,n?5723474:_n,0,.22+.099*r,0,.46,.047,!0)}vt(i+1,e,3.93,2.54)}for(let[i,e]of[[-64,-145],[51,-118],[-144,145],[16,57],[6,-60],[115,119]]){let t=O(Je(i,e),i,.079,e,.15);for(let n=0;n<7;n++)for(let s of n===2||n===5?[-.39,.39]:[0]){let r=O(t,s,0,.79*n);for(let o of[-1,1])D(r,$,o*.36,0,0,.047,.014,.76),D(r,$,0,0,o*.36,.76,.014,.042);Kt(r,n%2?re:rt,0,.012,0,.153,.024,!0)}for(let n of[-1,1])Tn(t,n*1.27,0,.3,.85)}for(let[i,e]of[[-60,-149],[17,62],[-29,57],[172,-181],[116,-135],[166,12],[49,115],[-174,-151],[146,-81]]){if(se(e+82)<5)continue;let t=O(Je(i,e),i,.08,e,.19);for(let n=-1;n<=1;n++){let s=O(t,2.2*n,0,.36*k(n),n*.3);E(s,de,0,.21,0,2.14,.38,1.39,.145,"wood"),D(s,Ne,0,.43,0,2.03,.077,1.21);for(let r=-2;r<=2;r++)ut(s,qn,r%2?on:Ht,r*.391,.55,.19,.63,.54,.69,"canopy"),pu(s,r*.37,.82,.34,n?Me:rt)}tu(t,0,-.21,5.8),vt(i,e,5.94,1.67)}for(let i=0;i<17;i++){let e=163+1.65*i,t=-184+2.21*k(i*.57);i%4===1?tu(Je(e,t),e,t,5+k(i)):ut(Je(e,t),qn,Ht,e,.37,t,2.84,1.34,2.26,"canopy")}}function Yi(i,e,t){return wn((i-e)/(t-e),0,1)}function In(i,e){let t=Yi(-i,74,93);return 2.28*Yi(-e,72,91)+t*(1.26*Yi(-e,36,44)+3.12*Yi(-e,143,161))+1.78*Yi(e,130,148)+.72*Pt(0,1-se(i-82)/12)*Yi(e,20,35)*Yi(62-e,0,15)}function _3(i,e){let t=At(se(se(i)-82),se(i+10),se(i-(e===1?42:19)));return Yi(t,7,19)*(2.5+1.9*k(i*.078+e)+.57*k(i*.29))}function n1(i){return 4.2*Yi(12-se(i),0,6.5)}function Is(i,e){return In(i,e)+(se(e-83)<15&&se(se(i)-82)<6?.49*ke((e-83)*ye/30):0)}function Vr(i,e){return Is(i,e)+(p.upper&&se(e+148)<2.12?n1(i):0)+(typeof ym=="function"?ym(i,e):0)}function Fd(i){i.updateWorldMatrix(!0,!0);for(let e of[...i.children]){if(e.userData.absolute)continue;let{x:t,z:n}=e.position;if(e.userData.street){Fd(e);continue}let s=e.getWorldPosition(new Cs),r=In(s.x,s.z);if(e.isMesh&&e.scale.y<.13&&e.position.y<.3&&(e.scale.x>1||e.scale.z>1)&&e.material.userData.style){let o=e.scale.x,a=e.scale.z,l=e.position.y+e.scale.y/2,c=e.localToWorld(new Cs(-.5,0,-.5)),h=e.localToWorld(new Cs(.5,0,.5));if(At(c.z,h.z)<-34||Pt(c.z,h.z)>129||Pt(c.x,h.x)>69&&At(c.x,h.x)<95){let u=function(S,M,R){return[0,...R.map(A=>(A-S)/(M-S)).filter(A=>A>0&&A<1).sort((A,y)=>A-y),1]},f=u(c.x,h.x,[-93,-74,70,82,94,...i.userData.avenue?Array.from({length:96},(S,M)=>M*4-191):[]]),d=u(c.z,h.z,[-161,-143,-91,-72,-44,-36,20,35,47,62,130,148]),g=se(e.matrixWorld.elements[0])<.01,_=g?d:f,m=g?f:d,x=new Ms(1,1,_.length-1,m.length-1).rotateX(-ye/2),v=x.attributes.position;for(let S=0;S<v.count;S++){v.setXYZ(S,_[S%_.length]-.5,0,m[Math.floor(S/_.length)]-.5);let M=new Cs().fromBufferAttribute(v,S).applyMatrix4(e.matrixWorld);if(i.userData.avenue){let R=Od(M.x,i.userData.avenue);v.setZ(S,v.getZ(S)+R/a),M.z+=R}v.setY(S,In(M.x,M.z))}x.computeVertexNormals(),e.scale.y=1,e.position.y=l,e.geometry=x;continue}}e.position.y+=r}}function Od(i,e){return(e===140?1.86:1.48)*k(i*.078)*k(i*ye/82)**2}function y3(i){for(let[e,t]of[[-62,260],[133,70]])D(i,15191977,0,-.03,e,384,.078,t,"paving");D(i,4233117,0,-.68,83,3900,.58,3900,"water");for(let e of[-1,1])for(let t=-192;t<192;t++){let n=e>0?98:68,s=_3(t+.5,e),r=n-e*s;D(i,12033664,t+.5,-.42,n-e*(s/2-.08),1.04,.87,s+.44,"brick"),s>1.1?(D(i,9547110,t+.5,.034,r+e*s*.5,1.04,.027,s,"grass"),Dn()<.55&&ut(i,qn,xn([Ht,on,11450967]),t,.12,r,1.7,.53+Dn(),1.38,"canopy"),Dn()<.38&&ut(i,Ki,13088148,t,-.36,r-e*.75,1.3,.63,1.5)):t%5===0&&W(i,Ne,t,.02,n,.32,.88)}}function v3(){let i=O(et);for(let e of[-1,1])for(let t of[-1,1]){let n=new Ms(334,336,94,88).rotateX(-ye/2),s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r)+t*167,a=s.getZ(r)+(e>0?266:-100),l=Pt(se(o)-192,a-168,-192-a),c=.8*k(o*.063+a*.046)+.53*ke(a*.147-o*.07)+.29*k(o*.21-a*.13),h=l-30-15*c-14*k(a*.04),u=In(o,a)-.19;l<0?u-=.041:u+=Yi(l,1,21)*(2.2+2.5*c+Pt(0,-a-137)*.11+Pt(0,o-195)*.08)-Pt(0,h)*.74,s.setXYZ(r,o,u,a)}n.computeVertexNormals(),ut(i,n,10007914,0,0,0,1,1,1,"grass")}for(let e=0;e<2500;e++){let t=fn(233),n=fn(220)-11,s=Pt(se(t)-192,n-168,-192-n);if(s<3||s>30||se(n-83)<21||se(se(t)-82)<7||At(se(n),se(n+82),se(n-140),se(n-42))<7)continue;let r=In(t,n),o=Dn()*6;ut(i,qn,xn([7379038,9746276,6459753,11912818]),t,r-.8,n,7+o,7+Dn()*14,6+o,"canopy")}dn(i)}function M3(){let i=O(et,0,In(0,-148),-148);for(let e of[-1,1]){for(let n=0;n<24;n++){let s=12-(n+.5)*6.5/24,r=(n+1)*.175;D(i,n%3?13677460:it,s*e,r/2,0,.276,r,3.82,"paving");for(let o of[-1,1])D(i,$,s*e,r+.13,o*1.9,.28,.32,.2)}for(let n of[-1,1]){Ke(i,re,[12*e,1,n*1.86],[5.5*e,5.2,n*1.86],.11);for(let s of[6,8,10,11.9])W(i,re,s*e,n1(s)+.52,n*1.86,.09,1.09);D(i,Re,4.89*e,2,n*1.44,.46,4,.53,"wood")}let t=O(i,e*6,0,-3.12);E(t,re,0,2.72,0,2.34,5.44,2.34,.22);for(let n of[0,4.2])E(t,re,0,5.75,0,2.34,1,2.34),D(t,_t,0,n+1.04,1.18,1.57,2,.12,"glass"),W(t,$,0,n+1.04,1.26,.055,2);E(t,$,0,6.34,0,2.59,.24,2.6),vt(6*e,-151.12,2.35,2.32),$t(4*e,-151,"\u4E58\u5347\u964D\u68AF\u4E0A\u6652\u53F0",()=>Bd(!0,e),1.73),vt(8.8*e,-148,6.45,3.77)}E(i,$,0,4.01,0,11.16,.4,4,.09);for(let e of[-1,1]){for(let t=-5;t<=5;t++)W(i,re,t,4.7,1.86*e,.089,1);E(i,re,0,5.19,e*1.86,11,.122,.15);for(let t=-4;t<=4;t+=2)Tn(i,t,4.2,1.51*e,1.16)}for(let e of[-3.4,3.4])W(i,de,e,5.73,-1.71,.12,3.2);Ke(i,Ne,[-3.4,7.25,-1.71],[3.4,7.25,-1.71],.04);for(let e=-3;e<=3;e++)D(i,[re,ln,it,nn][(e+4)%4],e,6.66,-1.71,.86,1.14,.055,"felt");dn(i),i1=i}var i1;function Bd(i,e){Ei(),Bn=!1,p.upper=i,ps(e*4,i?-148:-151),fe(i?"\u6652\u84DD\u5ECA \xB7 \u6CBF\u4E1C\u897F\u4E24\u7AEF\u4E0B\u9636":"\u56DE\u5230\u677E\u5EAD\u5317\u8857"),an()}function s1(i,e,t){return p.inRoom||p.layer||Dt||Bn?!1:p.upper?se(e+148)<1.69&&se(i)<12.6:se(e+148)<1.6&&se(i)>11.45&&se(i)<12.6&&se(p.x)>=11.45}var Ti=window.atlas,S3=[],qo=[et,...[-5.6,-11.15,-3.6,-4.68].map(i=>O(En,0,i,0))],fs=[0,-5.6,-11.15,-3.6,-4.68],r1=["\u8DEF\u9762","M1 \xB7 \u6F6E\u95E8\u7AD9\u5385","M1 \xB7 \u7AD9\u53F0","B1 \xB7 \u5355\u8F66\u5E93","\u84C4\u6C34\u5ECA"],Hh=O(En),rn=!1,Xe=null,pl=-1,zd,o1=0,a1=0,Bo=new Map,Qs=[],Yo=new Map;function Je(i,e){let t=Math.floor(i/32),n=Math.floor(e/32),s=t+","+n;return Bo.has(s)||Bo.set(s,{x:t*32+16,z:n*32+16,p:O(et)}),Bo.get(s).p}function dn(i){i.updateWorldMatrix(!0,!0),e1(i),i.traverse(e=>{e.isMesh&&(e.frustumCulled=!0)})}function b3(i){i.removeFromParent(),i.traverse(e=>{if(e.isMesh){if(e.material.vertexColors)e.geometry.dispose(),e.material.dispose();else if(e.material.map&&e.material!==$m)e.material.map.dispose(),e.material.dispose();else if(!e.material.userData.style){let t=eu.indexOf(e.material);t>=0&&eu.splice(t,1),e.material.dispose()}}})}function w3(i,e){return p.layer?fs[p.layer]:Is(i,e)}var D=(i,e,t,n,s,r,o,a,l="clay")=>E(i,e,t,n,s,r,o,a,0,l);function l1(i,e,t,n,s,r,o,a,l="",c=0,h="",u){let f=O(et,t,In(t,n),n,c),d={id:i,k:e,x:t,z:n,w:s,d:r,n:o,num:a,title:l,rot:c,key:h,paint:u,o:f,h:["mill","shed","hall"].includes(e)?7.3:3.23*o,dx:t+(r/2+1.08)*k(c),dz:n+(r/2+1.08)*ke(c)};h&&Yo.set(h,d),Qs.push(d),e==="deck"?vt(t,n,s*.25,r*.8):e!=="site"&&vt(t,n,se(k(c))>.71?r:s,se(k(c))>.71?s:r),A3(d),C3(d),p3(d),dn(f)}function c1(i,e,t,n,s){let r=An.position,o=r.x-i,a=r.z-e,l=xt||rn||Vn&&r.y>92,c=[],h=(u,f)=>dt(u-i,f-e);for(let u of Bo.values())u.p.visible=l||h(u.x,u.z)<(s||Vn?148:85);for(let u of Qs){let f=Pt(se(u.x-i)-u.w/2,se(u.z-e)-u.d/2),d=!!l||f<(s||Vn?168:92);if(d&&!s&&!l&&!Vn&&!p.inRoom&&!p.layer&&f<50)for(let _=.035;_<=1;_+=.03){let m=i+_*o-u.x,x=e+_*a-u.z;if(se(m*ke(u.rot)-x*k(u.rot))<u.w/2+.2&&se(m*k(u.rot)+x*ke(u.rot))<u.d/2+.55&&t+n*_<u.o.position.y+u.h+1.9){d=!1;break}}u.k==="site"&&!(p.mask&4)&&(d=!1),d!==u.o.visible&&(u.o.visible=d,f<35&&(di=!0)),!l&&!p.inRoom&&!p.layer&&f<[14,23,35][p.quality]&&!u.trim&&c.push([f,u]),u.trim&&(u.trim.visible=d&&!l,f>48&&!l&&!p.inRoom&&(b3(u.trim),u.trim=null,a1++))}if(c.length){let u=c.sort((d,g)=>d[0]-g[0])[0][1],f=js;js=103+u.num*317,u.trim=O(et,u.x,In(u.x,u.z),u.z,u.rot),E3(u),I3(u),m3(u),g3(u),dn(u.trim),u.trim.visible=u.o.visible,o1++,js=f,di=!0}}var T3={CN:[$,it],US:[9682871],JP:[$,11909292,15516566],FR:[16770751],UK:[12543570,14056276,11754051],NL:[12145976,15907948,4947849,12544336,9347975],SG:[10144962,16762498,$],ES:[15901816,it,15381350],DE:[Re,16177041,9155990],works:[9547442,13996640],lane:[it,12830109,14061161,9746611,16764815],mill:[12281936,13336920],court:[14402182,12760480,15309170],commons:[nn,it,$],heights:[$,12114131],bazaar:[rt,16761201,10076066,15111264],bank:[9749960,9810622],west:[11913402,13269840],villa:[wt,it],east:[13022110,15578498],yards:[13399123,9878202],strand:[8894123,15836255,15042153],clinic:[$,nn]};function _m(i,e,t,n,s,r){let o=O(i,e,t,n);o.rotation.x=.24,E(o,$,0,0,0,s,.17,r,.06),D(o,ln,0,.102,0,s-.17,.044,r-.17);for(let a=1;a<s;a++)D(o,nn,a-s/2,.14,0,.035,.02,r-.2);for(let a=1;a<r;a++)D(o,nn,0,.14,a-r/2,s-.2,.02,.03)}function A3(i){let{id:e,k:t,w:n,d:s,n:r,num:o,h:a,o:l}=i,c=s/2,h=i.c=i.paint??xn(T3[e]),u=i.accent=xn([re,Wm,Ye,on,ln,de]),f=i.plant=["mill","shed","hall"].includes(t),d=i.glass=["glass","tower","library","office","clinic"].includes(t),g=["mill","UK","NL","west","yards"].includes(e)?"brick":["DE","US","JP"].includes(e)?"wood":"plaster";if(t==="site"){i.empty=O(et,i.x,0,i.z);let m=i.empty;for(let x=-2;x<=2;x++)for(let v of[-7,7])D(m,11966581,x*7,2,v,.6,4,.6);D(m,Re,0,4,0,30,.35,16),D(m,re,0,1,11,34,2,.2),tn(m,"\u4E07\u8BED\u8857  /  \u4F4F\u5B85\u66F4\u65B0\u5DE5\u5730",0,1.2,11.2,6,.75);for(let x of[0,2,4,6,8,10,12,14])E(m,Me,10,x+1,0,1,2.04,1),D(m,pe,10,x,0,1.2,.14,1.2);E(m,Me,1,16,0,29,.65,1.34),Ke(m,pe,[-12,16,0],[-12,8,0],.1),dn(m)}In(i.x,i.z)&&D(l,10190953,0,-.48,0,n,1.08,s,"brick");let _=t==="deck"?3.12:0;if(E(l,h,0,(a+_)/2,0,n,a-_,s,d?.67:.145,g),_){for(let m=-n/2+.8;m<n/2;m+=4)for(let x of[-1,1])E(l,$,m,1.6,x*(c-.8),.55,3.2,.55,.12);E(l,re,0,1.6,0,n*.25,3.2,s*.8)}if(E(l,$,0,a,0,n+.59,.36,s+.61,.156),E(l,d?_t:10319451,0,a+.22,0,n+.24,.19,s+.3,.072),f){let m=Math.ceil(n/8),x=n/m;for(let v=0;v<m;v++){let S=(v+.5)*x-n/2;E(l,e==="mill"?_n:_t,S,a+1,0,x+.1,.36,s+.6,.1).rotation.z=.26,D(l,re,S+x*.46,a+.74,0,.23,1.43,s,"glass");for(let M of[-1,1])D(l,$,S-x/2,a*.5,M*c,.34,a,.39)}for(let v of[-1,1]){let S=O(l,v*n*.28,0,c);D(S,pe,0,2.1,0,4.6,4.2,.24);for(let M=0;M<11;M++)D(S,v>0?re:de,0,.22+M*.37,.19,4.38,.34,.1);E(S,Re,0,4.36,.59,5.4,.21,1.8)}}else if(["US","JP","UK","DE","villa"].includes(e)){let m=e==="UK"?1.46:e==="villa"?1.8:2.21;if(Gr(l,0,a+.15,0,n,s,m,h,e==="JP"?pe:e==="UK"?ln:e==="villa"?12088153:_n),gm(l,-n*.31,a+m+.37,-c*.59),["DE","US"].includes(e)){let x=O(l,n*.22,a+m*.67+1,0,-ye/2);_m(x,0,0,0,s*.66,n*.37)}e==="US"&&Gr(l,-n*.18,a+.28,c-.83,n*.49,3.14,1.64,h,ln)}else if(e==="NL"){Gr(l,0,a,0,n,s,2.97,h,_n);for(let m of[-1,1])for(let x=0;x<4;x++){let v=n*(1-x*.208);D(l,h,0,a+.47+.83*x,m*(c+.47),v,.92,.23,"brick"),E(l,$,0,a+.92+.83*x,m*(c+.47),v+.27,.18,.43)}}else if(e==="FR"){E(l,ln,0,a+1.26,0,n,2.45,s,.46),E(l,pe,0,a+2.4,0,n-.69,.25,s-.63);for(let m=-n/2+1.6;m<n/2-1;m+=3.1)E(l,$,m,a+1.17,c,1.49,1.96,.71,.21),D(l,re,m,a+1.21,c+.36,1.13,1.57,.11,"glass"),E(l,pe,m,a+2.1,c,1.76,.25,1.02);for(let m of[-1,1])gm(l,m*n*.38,a+3,-c*.64)}else if(E(l,d?_t:it,-n*.21,a+.95,-c*.31,n*.34,1.73,s*.46,.32),d){for(let m of[-1,1])E(l,$,m*n*.447,a*.52,0,n*.064,a*1.04,s+.41,.6);t==="glass"&&W(l,pe,0,a+2.7,0,.46,6,.29)}else o%3===0||t==="coop"?_m(l,n*.18,a+1.12,1,n*.43,s*.39):(W(l,_t,n*.3,a+1,0,1.78,1.52),W(l,$,n*.3,a+1.8,0,1.93,.15));for(let m=0;m<4;m++){let x=O(l,0,0,0,m*ye/2),v=m%2?s:n,S=(m%2?n:s)/2,M=Math.max(2,Math.round(v/(d?3.7:3.04))),R=v/M;for(let A=_?1:0;A<r;A++){let y=f?5.61:A*3.23+1.65;if(d){if(E(x,o%2?5605273:4814976,0,y,S,v-.33,2.6,.18,.08,"glass"),D(x,A%4?$:Re,0,y-1.4,S,v+.23,.26,.66),!A)for(let b=1;b<M;b++)D(x,$,b*R-v/2,a/2,S+.13,.18,a,.29);continue}if(A&&["SG","lane","east","FR","ES","CN","US"].includes(e)&&D(x,e==="US"?wt:$,0,y-1.38,S,v+.14,.19,.33),!(!m&&!A&&!f&&v<11)){if(!m&&!A&&!f&&v>=11){for(let b of[-1,1])for(let U=4;U<v/2-1;U+=3)D(x,$,U*b,1.52,S,2.36,2.42,.23),D(x,_t,U*b,1.51,S+.16,2.12,2.14,.083,"glass");continue}for(let b=0;b<M;b++){let U=(b+.5)*R-v/2,L=R*(f?.82:e==="FR"?.49:.59),I=e==="FR"?2.21:1.46+.44*Gi(o,m),C=(o*31+b*7+A*19+m*5)%11;if(!f&&C<4){D(x,[it,10471083,13402469,8886194][C],U,y+.13,S+.22,L*.91,I*.76,.08,"felt");for(let N of[-1,1])D(x,$,U+N*L*.34,y+.13,S+.27,.058,I*.71,.035)}let z=e==="UK"&&!m?.44:0;if(D(x,$,U,y,S,L+.21,I+.27,.19+z*2),D(x,xn([4285814,6460309,4289668,5801368]),U,y,S+.134+z,L,I,.105,"glass"),!f&&(!m||m===2)&&C%3!==0&&(D(x,C%2?Ne:wt,U,y-I*.5-.098,S+.213+z,L+.38,.123,.41),C===6||C===4))for(let N of[-1,1])D(x,u,U+N*L*.49,y,S+.22+z,.17,I,.09);if(D(x,$,U,y,S+.207+z,.084,I,.08),(b+A+o)%3===0&&!f&&D(x,u,U,y+I*.334,S+z+.24,L,.35,.09),!m&&!f&&["SG","CN","ES","FR","east","west","lane","bazaar","court","commons","strand","villa"].includes(e)&&(e==="FR"||(b+A+o)%3)){D(x,$,U,y-1.07,S+.39,R-.17,.2,1.14),D(x,u,U,y-.32,S+.89,R-.19,.12,.14);for(let N=-2;N<=2;N++)D(x,u,U+N*R*.21,y-.71,S+.89,.072,.76,.08);(b+A)%3===0&&D(x,xn([$,rt,_t,Me]),U+.19,y-.44,S+1,.84,.87,.1,"felt")}else if(e==="ES")for(let N of[-1,1])D(x,re,U+N*L*.61,y,S+.13,.34,I,.14,"wood")}}}}if(n<11&&!f&&!_&&!d)for(let m of[-1,1])D(l,re,m*n*.31,1.5,c,.34*n,1.7,.15,"glass");if(t==="clinic"){let m=O(l,-n*.34,a+.6,c+.49);E(m,re,0,.28,0,3.31,3.31,.32,.28);for(let x=0;x<2;x++)E(m,$,0,.28,.21,x?.69:2.34,x?2.34:.69,.16,.067)}if(t==="school"){let m=O(l,0,a+.57,c);E(m,Ye,0,0,0,3.72,2.39,.51,.16),W(m,$,0,.26,.36,2.11,.19).rotation.x=ye/2,Ke(m,Ne,[0,.26,.54],[-.52,.72,.54],.11),Ke(m,Ne,[0,.26,.54],[0,1.02,.54],.084)}if(i.id==="heights"&&o%2===0)for(let m of[-1,1])for(let x=1;x<r;x+=2)E(l,$,m*n*.38,3.23*x,c+.43,4.81,.39,1.5,.18);if(t==="coop"||t==="library")for(let m=0;m<7;m++)ut(l,qn,m%2?Ht:on,n*(m/9-.29),a+.71,-c*.72,2.94,1.39,2.01,"canopy");(i.title||i.key)&&E(l,u,0,2.93,c+.48,At(n-.24,7),.24,1.48,.11)}function E3(i){let{id:e,k:t,n,w:s,d:r,title:o,num:a,plant:l,glass:c,accent:h}=i,u=i.trim,f=t==="deck"?r*.4:r/2,d=O(u,0,0,f),g=o&&!["lane","SG","US","JP","villa","north","east","court","commons","west","strand","studio","CN","guest","floral","music"].includes(i.key);if(fu(d,0,.12,h,i.key==="lane"?"16":String(a+1)),(o||{JP:"\u3053\u3082\u308C\u3073",US:"Cedar Lane",floral:"12 \u53F7\u82B1\u623F"}[i.key]||i.key)&&tn(d,(o||{JP:"\u3053\u3082\u308C\u3073",US:"Cedar Lane",floral:"12 \u53F7\u82B1\u623F"}[i.key]||i.key)+"  "+(i.key&&Vt.some(_=>_[1]===i.dx)?"\u25C6":""),0,3.39,.77,At(6.7,s-.45),.81,["#2c6659","#894339","#315968","#996431"][a%4]),t!=="deck"){g&&e!=="NL"&&e!=="FR"&&Qo(d,0,2.87,.6,At(6.4,s-.59),a%2?Ye:re),(e==="FR"||e==="NL")&&(E(d,e==="NL"?re:on,0,2.73,.67,At(s-.28,6.8),.15,1.37,.06).rotation.x=.17,D(d,$,0,2.54,1.32,At(s-.28,6.8),.091,.12)),!o&&!g&&!l&&!c&&!i.key&&e!=="US"&&e!=="villa"&&Gr(d,0,2.69,.68,2.09,1,.66,$,h);for(let _ of[-1,1]){if(Tn(d,_*1.69,.07,.67,.55+Dn()*.37),!l&&s>5.1){let m=_*s*.32;if(uu(d,m,1.56,.14,At(3.5,s*.33),1.76,h,g?2:3),e==="JP"||e==="DE")for(let x=0;x<6;x++)D(d,de,m-.64+x*.25,1.53,.38,.069,1.91,.09,"wood");if(g){E(d,Re,m,.49,.51,1.94,.75,.71,.053,"wood");for(let x=-3;x<=3;x++)for(let v=0;v<2;v++)B(d,xn([rt,Ye,Me,Ht,it]),m+x*.241,.99+v*.141,.72-v*.208,.267,.243,.269)}else(e==="UK"||e==="NL")&&cd(d,m,3.94,.81,1.64)}if(!l&&!c){D(d,$,_*(s*.5-.22),i.h/2,.21,.109,i.h,.137);for(let m=1;m<At(4,n);m++)(m+_+a)%2===0?cd(d,_*s*.26,m*3.23+.89,1,1.56):(e==="lane"||e==="CN")&&(E(d,$,_*s*.35,m*3.23+.5,.42,.87,.64,.53,.077),W(d,pe,_*s*.35,m*3.23+.5,.701,.47,.071).rotation.x=ye/2)}}if(e==="US"||e==="villa"){E(d,Re,0,.12,1.22,s*.72,.28,2.65,.092,"wood");for(let _ of[-1,1])W(d,$,_*s*.3,1.51,2.2,.21,2.96);E(d,_t,0,2.97,1.22,s*.73,.26,2.75,.11)}}}var Bi=!1;function R3(i,e,t,n){D(i,10978141,0,.67,0,e-.16,.14,2.28,"wood");for(let s of[-1,1]){E(i,$,0,2.73,1.16*s,e-.21,.36,.125),E(i,t,0,1,1.16*s,e,.72,.126),Ke(i,Re,[-e*.41,2.61,.53*s],[e*.41,2.61,.53*s],.067);for(let r=-Math.floor(e/2)+1;r<=Math.floor(e/2)-1;r++)if(r&&(D(i,$,r,1.97,1.17*s,.109,1.55,.144),Kt(i,Me,r,2.43,s*.53,.112,.024),!(se(r)<2||se(r)>e/2-.65)&&(E(i,t,r,1.04,s*.84,.95,.26,.6,.086),E(i,3302773,r,1.42,s*1.07,.95,.92,.16,.082),(r+s*3)%3===1||r===-2&&s===1))){let o=Xr(i,(r+11)%10);ct(o,r,.73,s*.82),o.rotation.y=s>0?ye:0,o.scale.setScalar(.91),o.act(2,0,.02,"sit")}for(let r of[-1,1])W(i,Me,r*1.31,1.66,.57*s,.068,1.92);D(i,$,(e/2-.12)*s,1.76,0,.15,2.12,2.31)}D(i,it,0,2.76,0,e-.18,.12,2.19);for(let s of[-1,1])D(i,wt,0,2.68,.52*s,e*.81,.05,.21)}function C3(i){let{o:e,w:t,d:n,h:s,n:r,id:o,k:a,accent:l,num:c,glass:h,plant:u}=i,f=n/2;if(u){for(let d of[-1,1]){let g=O(e,d*t*.35,0,f+.51);for(let _=0;_<3;_++)D(g,_===1?Me:pe,0,.3+_*.46,0,.2,.47,.2);D(g,re,0,3.37,0,3.45,.2,1.51)}for(let d=-t/2+2;d<t/2;d+=5)D(e,8406584,d,s*.46,-f,.36,s,.47)}else if(h)if(o==="bank")for(let d=-t/2+2;d<t/2;d+=4.1)D(e,14007694,d,s*.51,f+.45,.34,s*1.02,.92);else for(let d=3;d<r;d+=4){D(e,$,0,d*3.23,f,t+1,.41,2.9);for(let g=-t/2+1;g<t/2;g+=3.5)ut(e,qn,Ht,g,d*3.23+.52,f+.87,3.6,1.28,1.22,"canopy")}else{for(let d of[1,-1]){let g=O(e,0,0,0,d===1?0:ye),_=t*.5-.32;D(g,6903364,-_,s*.5,f+.19,.146,s,.18),D(g,l,0,s-.22,f+.25,t+.25,.15,.21);for(let m=1;m<r;m++){let x=m*3.23;if((c+m)%3===1&&o!=="FR"){let v=(c%2?1:-1)*t*.22;D(g,l,v,x+2.64,f+.41,2.6,.12,1.02).rotation.x=.16;for(let S=-1;S<=1;S++)D(g,$,v+.63*S,x+2.72,f+.41,.22,.029,1).rotation.x=.16}if(d<0&&(m+c)%2===0&&["west","east","lane","court","strand","CN","commons"].includes(o)){D(g,Ne,0,x+2.27,f+.64,4.13,.066,.07);for(let v=-2;v<=2;v++)D(g,[rt,it,_t,nn,$][(v+c+2)%5],v*.78,x+1.86,f+.64,.61,.84,.06,"felt");for(let v of[-2,2])D(g,Ne,v,x+2.27,f+.32,.05,.07,.68)}}}if(["east","west","SG","lane","commons","court","strand","clinic","bazaar"].includes(o)){let d=O(e,-t*.21,s+1.92,-n*.155);for(let g=0;g<4;g++)D(d,de,0,.11+g*.15,0,t*.33,.075,n*.42,"wood");for(let g=0;g<5;g++)D(d,re,t*.07*(g-2),.37,n*.211,.067,1,.1);if(c%2){for(let g=0;g<4;g++)D(e,Ne,(g%2?1:-1)*t*.32,s+1,(g<2?.25:.41)*n,.11,1.61,.11);D(e,$,0,s+1.8,n*.33,t*.7,.16,n*.24);for(let g=-3;g<=3;g++)ut(e,qn,g%2?on:Ht,g*t*.085,s+.74,.38*n,t*.114,.91,1.31,"canopy")}}}}function bi(i,e,t,n,s,r=0){let o=O(i,e,t,n);D(o,Ne,0,.058,0,1,.11,.68);for(let a of[-1,1]){for(let l=0;l<2;l++)D(o,Re,0,.11+.15*l,a*.325,1,.115,.06,"wood");D(o,de,a*.48,.19,0,.075,.31,.65)}for(let a=-1;a<=1;a++)for(let l=-1;l<=1;l++){let c=.33+Dn()*.1;r?D(o,xn([it,rt,nn,_t]),.29*a,c,.19*l,.251,.27+Dn()*.4,.127,"felt").rotation.z=.12*a:ut(o,Ki,Yt(s,.8+Dn()*.32),.29*a,c,.19*l,.32,.29,.26)}}function zo(i,e,t,n,s){let r=O(i,e,t,n);Ke(r,de,[-1.56,0,0],[1.56,0,0],.04);for(let o=0;o<5;o++){let a=(o-2)*.583;D(r,[it,ln,wt,nn,rt][(o+s)%5],a,-.34,.03,.48,.72,.036,"felt").rotation.z=.036*(o-2);for(let l of[-1,1])D(r,Re,a+l*.14,-.03,.052,.038,.135,.036)}}function I3(i){let{id:e,num:t,trim:n,w:s,d:r,n:o,h:a,accent:l}=i,c=O(n,0,0,r/2),h=s*.39;if(!i.plant&&!i.glass&&(E(c,t%2?re:Ye,.98,1.19,.28,.36,.43,.23,.07),D(c,pe,.98,1.28,.41,.27,.04,.034),B(c,Me,.31,1,.26,.115),(t%2||e==="lane")&&On(c,-1,2.05,.42,.23)),e==="lane"){if(t===16){Qo(c,0,2.72,.29,5.68,re),zo(c,2.35,4.69,1.14,1);for(let u of[-1,1]){let f=u===1;E(c,de,2.76*u,.37,.53,1.26,.71,.67,.051,"wood"),bi(c,2.76*u,.72,.53,rt,f),On(c,2.61*u,2.13,.7,.47)}for(let u=0;u<4;u++)D(c,[Ye,re,Me,nn][u],-1.3+u*.31,1.64,.34,.23,.33,.03)}else if(t%3){let u=(t%2?1:-1)*h;bi(c,u,.065,.47,xn([Me,rt,Ht])),o>1&&zo(c,0,5.18,1.14,t),E(c,$,-u,.61,.53,.83,1.13,.84,.11),W(c,_t,-u,.62,.99,.62,.071).rotation.x=ye/2,D(c,re,-u,1.035,.98,.53,.145,.06)}}if(e==="UK"){let u=O(c,1.79,0,2.48);for(let f=-4;f<=4;f++)W(u,pe,f*.247,.48,0,.047,.95);D(u,pe,0,.9,0,2.11,.075,.08);for(let f of[-1,1])E(u,_n,f*1.09,.54,0,.32,1.05,.34,.035,"brick");for(let f=0;f<3;f++)Tn(u,(f-1)*.59,.06,-.57,.44+Dn()*.19,t%2?_t:Re);E(c,$,0,2.57,.48,2.2,.18,1)}if(e==="NL"){D(n,Ne,0,a+1.15,-r/2-.68,.17,.19,1.57),Ke(n,Ne,[0,a+1.16,-r/2-1.33],[0,a+.32,-r/2-1.33],.05),Kt(n,pe,0,a+.26,-r/2-1.33,.14,.034);for(let u of[-1,1])D(c,$,u*s*.4,1.58,.21,.16,3.16,.23)}if(e==="FR"){for(let u=1;u<o;u++){D(c,pe,0,u*3.23+.96,.92,s-.15,.093,.13);for(let f of[-1,1])for(let d=0;d<3;d++){let g=(3+d*1.23)*f;Kt(c,pe,g,u*3.23+.66,.947,.244,.026),D(c,pe,g,u*3.23+.67,.93,.054,.57,.093)}}for(let u=1;u<o;u++)for(let f=-3;f<=3;f++)Kt(c,pe,f*.42,u*3.23+.84,1,.17,.025)}if(i.plant||e==="yards"){for(let u=0;u<5;u++)D(c,Re,-h,.14+u*.146,.87,2,.09,1.22,"wood"),D(c,de,-h,.21+u*.146,.87,1.53,.07,.98);for(let u of[-1,1])D(c,pe,h+u*.36,2.68,.38,.082,5.36,.12);for(let u=0;u<14;u++)D(c,re,h,.28+u*.37,.38,.8,.065,.12)}else if(["east","west","court","CN","strand","commons","bazaar"].includes(e)){for(let u=0;u<3;u++)for(let f=0;f<4;f++){let d=h-.54+f*.36;D(c,u%2?re:$,d,.76+.31*u,.41,.33,.289,.46),D(c,Ne,d,.79+.31*u,.65,.18,.036,.035)}o>1&&zo(c,0,4.9,1.12,t)}}function Oi(i,e,t=5,n=!1){tu(Je(i,e),i,e,t,n),vt(i,e,.36,.36)}function Si(i,e,t,n,s=6){let r=Je(i,e);E(r,11782254,i,.027,e,t,.087,n,.04,"grass");for(let o=0;o<s;o++){let a=i+fn(t*.46),l=e+fn(n*.46);ut(r,qn,xn([Ht,9614662,7840340]),a,.196,l,1.2,.59,.81,"canopy");for(let c=0;c<3;c++)B(r,xn([$,rt,Me]),a+fn(.42),.46+fn(.07),l+fn(.22),.18)}}function fd(i,e,t=Ye){let n=Je(i,e);E(n,t,i,1.13,e,1.45,2.2,.68,.13),D(n,$,i,1.59,e+.35,1.23,.96,.1);for(let s=-2;s<=2;s++)for(let r of[0,1])W(n,xn([re,Ye,Me]),i+s*.221,1.42+r*.38,e+.419,.14,.28);D(n,pe,i,.42,e+.35,1,.33,.07),vt(i,e,1.45,.71)}function ko(i,e,t,n,s=re,r=6,o=22){let a=Je(i,e),l=O(a,i,0,e);for(let c of[-1,1])W(l,de,c*1.45,1.39,0,.115,2.67);E(l,Re,0,.54,0,3,1.04,1,.09,"wood"),Qo(l,0,2.88,-.68,3.56,s),tn(l,t,0,1,.57,2.29,.53);for(let c=-4;c<=4;c++)for(let h=0;h<3;h++)B(l,[rt,Me,Ht][(c+6)%3],c*.302,1.24+h*.06,.29-h*.29,.34);vt(i,e,3,1.08),$t(i,e+1,t,()=>Tl(t,r,o,...n),2.07)}function Wh(i,e){let t=Je(i,e);W(t,Ye,i,.72,e,.61,1.34),B(t,Ye,i,1.39,e,.7,.35,.7),D(t,$,i,1.17,e+.28,.46,.24,.085),D(t,pe,i,1.17,e+.33,.36,.082,.028),$t(i,e,"\u5BC4\u660E\u4FE1\u7247",_M,1.79)}function P3(){let i=110;function e(n,s,r,o,a,l,c="",h=0,u="",f="home"){l1(n,f,s,r,o,a,l,i++,c,h,u)}e("CN",-17.5,-21,18.8,10.8,7,"\u68A7\u6850\u91CC",0,"CN");let t=Je(-18,-9);for(let n of[-26,-10])Si(n,-11,3.5,6),Vh(t,n,-11,5.1,1);for(let n of[-20,-15])E(t,_n,n,1.37,-8,1,2.74,1,.11,"brick");E(t,de,-17.5,2.84,-8,7,.28,1.52),tn(t,"\u68A7\u6850\u91CC  \xB7  \u90BB\u91CC\u98DF\u5802",-17.5,2.72,-7.21,4,.62),fd(-13,-13,Me),ko(-22.5,-12,"\u5F04\u5802\u65E9\u996D",[["\u8471\u6CB9\u997C",4],["\u6C64\u9762",8]],Ye,5,14),e("US",19,15.3,10.2,10,2,"",-ye/2,"US"),Si(10.1,16.5,5.4,16,3),Si(26,17,3.6,20),hd(Je(16,27),9,27,18),t=Je(22,23),E(t,nn,21,1.58,23.44,6,3.14,5.47),Gr(t,21,3.11,23.44,6,5.6,1.32,nn,ln),vt(21,23.44,6,5.47);for(let n=0;n<8;n++)D(t,$,17.97,.22+n*.32,23.44,.13,.29,4);Ld(t,14,23.3),W(t,pe,9,25*.064,25,.13,3.2),E(t,wt,9,3.07,25,1.5,1,.12),Kt(t,Ye,9,2.71,24.6,.39,.052,!0),Wh(8.1,12.1),Oi(11,10);for(let n=0;n<3;n++)e("JP",-16.5,10.45+n*6.26,5.35,11,n===0?2:3,["\u5C0F\u753A\u4FBF\u5F53","","\u7EB8\u4F1E\u5C4B"][n],ye/2,n===1?"JP":"");for(let n of[9,24])W(Je(-8,n),Ne,-8,3.5,n,.2,7);for(let n of[0,1,2])for(let s=0;s<10;s++){let r=o=>[-8+n*.21,6.42-.61*k(ye*o/10),9+o*1.5];Ke(Je(-8,12),pe,r(s),r(s+1),.029)}fd(-9.62,20.5),$t(-9.62,21.5,"\u81EA\u8CA9\u6A5F",()=>Yd("\u67DA\u5B50",3,0,24)),e("FR",17.7,-15.4,19.6,11.6,5,"Fleurs  \xB7  \u82B1\u820D",0,"blooms"),e("FR",13,-24.35,9.94,6.21,5,"Pain",ye/2),ud(Je(22,-7),23,-7.34),Vh(Je(10,-7),10,-7.1,4.7);for(let n=0;n<6;n++){let s=-68.5+n*6.28;e("UK",s,-17,6.02,11.6,n===5?3:2,n===0?"The Reed \xB7 \u9EA6\u7A57":"",0,n===0?"pub":""),Si(s-1.93,-9.3,1.96,3.3,2),n%2&&Oi(s-2,-9,3.55)}for(let n=0;n<6;n++)for(let s of[-1,1]){let r=(35+n*6.5)*s;e("NL",r,59.46,5.92,8.6,3+n%3,n===2?"Koffie":"",ye,n===2?"quay"+s:""),Si(r-1.2,65.7,1.6,1.37,2),n%2&&Oi(r+1,66,3.99)}for(let n of[-55,-22]){e("SG",n,-53,28,12,8,"\u8857\u574A\u5BA2\u5385",0,n===-22?"SG":"floral","deck"),e("SG",n,-68,26,8,6,"",0,"","deck");for(let s of[-11,-6,8])Oi(n+s,-44,5.88,!0)}for(let n=0;n<9;n++)W(Je(-38,-61),wt,-68+7*n,1.4,-61,.24,2.8);E(Je(-38,-61),_t,-40,2.87,-61,58,.3,2.7),ko(-45,-46,"Kopi \xB7 \u98DF\u9601",[["\u5357\u98CE\u5496\u5561",12],["\u6C64\u9762",8]],Ye),e("ES",51,-67,35,9,5,"Patio");for(let n of[-1,1])e("ES",51+n*16.3,-50,22,8,5,"",-n*ye/2);e("ES",44,-37,9,7.4,5,"Pan y Sal",0,"tapas"),e("ES",58,-37,9,7.4,5,"Flor");for(let n of[-1,1])e("ES",51+n*13.57,-38.5,7.14,6.86,5,"",n*ye/4);Si(51,-52,16,11,14),Oi(48,-52,6),Oi(55,-55,4),ud(Je(53,-44),53,-44);for(let n of[-63,-41]){e("DE",n,15,15,11,3,"Sonne",ye);for(let s=-1;s<=1;s++)Si(n+3*s,28,2.27,6.4,8),D(Je(n,28),de,n+3*s,.21,31.2,2.49,.37,.14);Vh(Je(n,22),n,22,4.5,1)}Si(-52,22,5,16),Xo(Je(-49,26),-49,26),$t(-41,31.2,"\u5171\u8015\u56ED \xB7 \u9886\u82B1\u79CD",()=>{pn("\u82B1\u79CD"),fe("\u5E26\u56DE\u4E95\u5DF7\u7684\u82B1\u5E8A\u3002")})}var vl=52,Ml=20.5,dd=52,pd=-20;function ym(i,e){return i>=32.5&&i<=38.7&&e>=23.9&&e<=29.7?2.2:i>38.6&&i<=45.3&&e>=25.3&&e<=28.7?2.2*wn((45.2-i)/(45.2-38.6),0,1):0}var Go=[["caicaibei","\u8E29\u8E29\u80CC","\u4E9A\u6D32\u8C61","\u5357\u56ED\u897F\u8349\u539F","\u7231\u6247\u5927\u8033\u6735\u3001\u5E2E\u8857\u574A\u8F7B\u8E29\u677E\u80A9\uFF0C\u96E8\u5929\u8EB2\u5728\u6728\u68DA\u4E0B\u7529\u6C34\u73E0\u3002"],["gaogao","\u9AD8\u9AD8","\u957F\u9888\u9E7F","\u5357\u56ED\u9AD8\u67B6\u89C2\u666F\u53F0","\u8D70\u4E0A 2.2 \u7C73\u6728\u6808\u53F0\u6B63\u597D\u4E0E\u5B83\u5E73\u89C6\uFF0C\u4F4E\u5934\u5403\u5AE9\u53F6\u65F6\u4F1A\u8F7B\u8E6D\u624B\u5FC3\u3002"],["zhupi","\u732A\u76AE","\u5C0F\u732A","\u5357\u56ED\u4E2D\u592E / \u508D\u665A\u53BB 16 \u53F7","\u548C\u6A58\u732B\u67DA\u76AE\u9F50\u540D\u7684\u81EA\u7531\u5C0F\u732A\uFF0C\u5582\u5B8C\u96F6\u98DF\u4F1A\u98A0\u98A0\u5730\u8DDF\u4F60\u6563\u6B65\uFF0C\u96E8\u5929\u6234\u5C0F\u8377\u53F6\u5E3D\u3002"],["maoqiu","\u6BDB\u7403","\u5B89\u7B2C\u65AF\u7F8A\u9A7C","\u5357\u56ED\u9633\u5149\u8349\u576A","\u5706\u6EDA\u6EDA\u5976\u6CB9\u5377\u6BDB\uFF0C\u68B3\u6BDB\u5F00\u5FC3\u65F6\u4F1A\u8FDE\u8E66\u4E09\u4E0B\u3001\u8C03\u76AE\u5410\u51FA\u4E00\u4E32\u4EAE\u6676\u6676\u6CE1\u6CE1\u3002"],["rabbits","\u4E09\u53EA\u5782\u8033\u5154","\u5782\u8033\u5154","\u5357\u56ED\u5154\u5154\u8349\u4E18","\u4F4F\u5728\u5C0F\u6728\u6D1E\u8349\u4E18\u8FB9\uFF0C\u542C\u89C1\u80E1\u841D\u535C\u8106\u54CD\u4F1A\u4E09\u53EA\u4E00\u8D77\u8E66\u8DF3\u56F4\u62E2\u8FC7\u6765\u3002"],["youdun","\u67DA\u58A9\u58A9\u4E0E\u5C0F\u6A58","\u5357\u7F8E\u6C34\u8C5A\u4E00\u5BB6","\u5357\u56ED\u6E29\u6CC9\u77F3\u6C60","\u5927\u6C34\u8C5A\u9876\u5927\u67DA\u5B50\u3001\u5C0F\u6C34\u8C5A\u9876\u5C0F\u6A58\u5B50\uFF0C\u6CE1\u5728\u5192\u70ED\u6C14\u7684\u77F3\u6C60\u91CC\u7A33\u5982\u6CF0\u5C71\u3002"],["qiaoqiao","\u6572\u6572","\u6D77\u736D","\u5357\u56ED\u8377\u5858\u6808\u6865","\u6700\u7231\u5728\u6728\u6869\u65C1\u4EF0\u6CF3\u62CD\u809A\u76AE\uFF0C\u9012\u7ED9\u5B83\u4E00\u679A\u8D1D\u58F3\u5C31\u4F1A\u53EE\u53EE\u5F53\u5F53\u6572\u8D77\u6765\u3002"],["ducks","\u8377\u5858\u5C0F\u9E2D","\u6C34\u9E2D","\u5357\u56ED\u8377\u82B1\u5858","\u4E00\u9EC4\u4E00\u7EFF\u4E24\u53EA\u5706\u6EDA\u6EDA\u5C0F\u9E2D\uFF0C\u987A\u7740\u6808\u6865\u5728\u7761\u83B2\u95F4\u6162\u60A0\u60A0\u753B\u5708\u3002"],["flamingos","\u7C89\u7EA2\u706B\u70C8\u9E1F","\u70ED\u5E26\u706B\u70C8\u9E1F","\u5357\u56ED\u4E1C\u6D45\u6EE9","\u4E09\u53EA\u4F18\u96C5\u5355\u811A\u7AD9\u7ACB\u7684\u7C89\u7EA2\u706B\u70C8\u9E1F\uFF0C\u6295\u5582\u5C0F\u867E\u540E\u4F1A\u540C\u6B65\u5C55\u7FC5\u8F7B\u821E\u3002"],["pingping","\u5E73\u5E73","\u6FB3\u6D32\u9E2D\u5634\u517D","\u5357\u56ED\u9E45\u5375\u77F3\u6EAA\u6E7E","\u6765\u81EA\u5357\u534A\u7403\u7684\u73CD\u7A00\u840C\u5BA0\uFF0C\u5BBD\u6241\u9E2D\u5634\u52A0\u6241\u5C3E\u5DF4\uFF0C\u8F7B\u70B9\u6C34\u9762\u5C31\u7FFB\u8EAB\u4EF0\u6CF3\u3002"],["penguins","\u6447\u6447\u4E0E\u6643\u6643","\u51B0\u5CA9\u4F01\u9E45","\u5357\u56ED\u4E1C\u5357\u51B0\u5CA9\u6C60","\u91D1\u7709\u8DF3\u5CA9\u4F01\u9E45\u4E0E\u6BDB\u7ED2\u5E7C\u5D3D\uFF0C\u629B\u4E00\u6761\u5C0F\u94F6\u9C7C\u5C31\u4F1A\u62CD\u7FC5\u51B2\u8FC7\u6765\u5E76\u6ED1\u4E0B\u51B0\u5CA9\u3002"],["tuantuan","\u56E2\u56E2","\u4E2D\u56FD\u5927\u718A\u732B","\u5317\u56ED\u9752\u7AF9\u6797","\u56DB\u5DDD\u7AF9\u6797\u91CC\u7684\u9ED1\u767D\u6EDA\u6EDA\uFF0C\u9012\u4E00\u6839\u9C9C\u7AF9\u7B0B\u5C31\u4F1A\u62B1\u5728\u6000\u91CC\u5E78\u798F\u6253\u6EDA\u3002"],["hongdou","\u7EA2\u8C46","\u5C0F\u718A\u732B","\u5317\u56ED\u9AD8\u6728\u6816\u67B6","\u84EC\u677E\u6761\u7EB9\u5927\u5C3E\u5DF4\uFF0C\u4E3E\u8D77\u751C\u82F9\u679C\u5C31\u4F1A\u6CBF\u7740\u659C\u6728\u6865\u6E9C\u4E0B\u6765\u53CC\u722A\u7AD9\u7ACB\u8BA8\u98DF\u3002"],["tiaotiao","\u6761\u6761","\u9A6C\u8FBE\u52A0\u65AF\u52A0\u73AF\u5C3E\u72D0\u7334","\u5317\u56ED\u7334\u9762\u5305\u6811\u77F3\u53F0","\u9AD8\u7FD8\u9ED1\u767D\u73AF\u7EB9\u957F\u5C3E\uFF0C\u6700\u7ECF\u5178\u7684\u540D\u573A\u9762\u662F\u5F20\u5F00\u53CC\u81C2\u76D8\u817F\u9762\u671D\u592A\u9633\u6253\u5750\uFF01"],["taitai","\u82D4\u82D4\u4E0E\u5C0F\u9E7F","\u4E1C\u4E9A\u6885\u82B1\u9E7F","\u5317\u56ED\u79CB\u67AB\u5761","\u4E00\u5927\u4E00\u5C0F\u4E24\u53EA\u80CC\u5E26\u5976\u6CB9\u6591\u70B9\u7684\u6885\u82B1\u9E7F\uFF0C\u5582\u98DF\u540E\u4F1A\u50CF\u5948\u826F\u9E7F\u4E00\u6837\u97A0\u8EAC\u70B9\u5934\u3002"],["kiwi","\u6BDB\u7315\u7334","\u65B0\u897F\u5170\u5947\u5F02\u9E1F","\u5317\u56ED\u8568\u7C7B\u82D4\u85D3\u6797","\u7F55\u89C1\u5706\u7ED2\u6BDB\u65E0\u7FC5\u957F\u5634\u840C\u9E1F\uFF0C\u6492\u4E00\u5C0F\u64AE\u82D4\u85D3\u866B\u5E72\u5C31\u4F1A\u55D2\u55D2\u5544\u98DF\u5439\u8D77\u6E05\u8106\u54E8\u97F3\u3002"],["gugu","\u5495\u5495","\u6811\u5C4B\u732B\u5934\u9E70","\u5317\u56ED\u6811\u6D1E\u706F\u5854","\u767D\u5929\u772F\u773C\u6253\u76F9\uFF0C\u5929\u9ED1\u6811\u5C4B\u4EAE\u706F\u540E\u7741\u5927\u91D1\u9EC4\u5706\u773C\uFF0C\u7231\u5206\u4EAB\u57CE\u91CC\u4ECA\u665A\u7684\u5C0F\u9053\u6D88\u606F\u3002"],["youpi","\u67DA\u76AE","\u6A58\u732B","\u4E95\u5DF7 16 \u53F7\u95E8\u524D","\u6700\u7231\u772F\u773C\u6253\u547C\u565C\uFF0C\u508D\u665A\u5E38\u5E38\u7B49\u732A\u76AE\u8FC7\u6765\u9762\u5BF9\u9762\u8D34\u8D34\u3002"]],en=null;function L3(i){Mt=!0;let e=O(i),t=8296875,n=11124684,s=15251365,r=16774620,o=O(e,0,1.12,0);B(o,t,0,.08,-.05,1.48,1.32,1.88),B(o,n,0,-.18,.02,1.16,.88,1.46),E(o,Ye,0,.68,-.04,1.18,.12,1.05,.05,"felt"),E(o,Me,0,.72,-.04,1.22,.07,.34,.03,"felt"),E(o,re,0,.71,-.34,1.21,.06,.14,.02,"felt"),E(o,re,0,.71,.26,1.21,.06,.14,.02,"felt");let a=O(o,.18,.84,-.1);B(a,Me,0,.08,0,.22,.19,.27),B(a,Ye,0,.1,.14,.07,.05,.09);for(let _ of[-1,1])B(a,pe,_*.06,.12,.09,.03);let l=O(o,0,.36,.92);B(l,t,0,.06,.04,1.06,.98,.98);for(let _ of[-1,1]){B(l,pe,_*.29,.15,.44,.085,.1,.06),B(l,wt,_*.31,.18,.47,.03),B(l,s,_*.34,.02,.42,.12,.07,.04);let m=O(l,_*.24,-.18,.44);m.rotation.x=.52,m.rotation.z=-_*.18,W(m,r,0,-.14,0,.11,.32,.35)}let c=[-1,1].map(_=>{let m=O(l,_*.46,.08,-.05);return B(m,t,_*.36,-.02,-.04,.72,.92,.18),B(m,s,_*.34,-.04,.03,.5,.68,.1),[m,_]}),h=[],u=O(l,0,-.1,.48);for(let _=0;_<4;_++){let m=O(u,0,_?-.24:0,_?.04:0),x=.28-_*.045;B(m,t,0,-.12,.03,x,.31,x),h.push(m),u=m}let f=O(o,0,.02,-.92);Ke(f,t,[0,0,0],[0,-.45,-.18],.07),B(f,pe,0,-.48,-.2,.14,.16,.14);let d=[[-.42,.5,1],[.42,.5,-1],[-.42,-.52,-1],[.42,-.52,1]].map(([_,m,x])=>{let v=O(e,_,.62,m);W(v,t,0,-.26,0,.36,.64,.9);for(let S=-1;S<=1;S++)B(v,r,S*.09,-.55,.15,.075);return[v,x,m>0]}),g=[];for(let _=0;_<8;_++){let m=B(e,_%2?10281712:$,0,1.5,1.5,1);m.visible=!1,g.push(m)}return Mt=!1,Xn(e,0,0,2.6,3.1,.03),e.happyUntil=0,e.massageUntil=0,e.sprayStart=-99,e.tick=(_,m,x,v)=>{let S=_<e.massageUntil,M=_<e.happyUntil||S,R=v&&!M&&!m;o.position.y=R?.84+.025*k(_*1.4):1.12+(S?.07*se(k(_*7)):.025*k(_*2.1)),l.rotation.x=R?.25:M?-.16+.1*k(_*6):.04*k(_*1.6),l.rotation.y=R?0:.18*k(_*.9),a.position.y=.84+(M?.1*se(k(_*8)):.02*k(_*3));for(let[b,U]of c){let L=M?.42*k(_*7.5):R?.04*k(_*1.2):.16*k(_*2.1);b.rotation.y=U*(-.28+L)}for(let b=0;b<h.length;b++)h[b].rotation.x=M?-.34-.18*k(_*7+b*.5):x?-.15+.16*k(_*4.5+b*.4):R?.22+.05*k(_*1.4+b):.08+.11*k(_*1.8+b*.6);f.rotation.z=.24*k(_*(M?6:2.5));for(let[b,U,L]of d)if(R)b.rotation.x=L?-.55:.55,b.position.y=.42;else if(S&&L){let I=Pt(0,k(_*7.5+(U>0?0:ye)));b.rotation.x=-.68*I,b.position.y=.62+.22*I}else b.rotation.x=m?.34*k(_*4.2+U):0,b.position.y=.62;let A=_-e.sprayStart,y=A>=0&&A<2.2;for(let b=0;b<g.length;b++){let U=g[b];if(!y){U.visible=!1;continue}let L=(A*1.15+b*.12)%1;U.visible=!0,U.position.set((b-3.5)*.18*L,1.55+L*.95-L*L*1.15,1.45+L*.95),U.scale.setScalar(.11*Pt(.25,1.1-L*.8))}},e}function N3(i){Mt=!0;let e=O(i),t=15910509,n=10377260,s=O(e,0,1.75,0);B(s,t,0,0,0,.82,.72,1.38);for(let[a,l,c]of[[-.36,.12,-.25],[.36,.08,.15],[-.34,-.05,.3],[.32,.18,-.35],[0,.34,.1]])B(s,n,a,l,c,.18,.14,.22);let r=O(s,0,.25,.56);W(r,t,0,.96,.18,.27,1.98,.78);for(let a=0;a<4;a++)B(r,n,(a%2?1:-1)*.12,.35+a*.42,.2+a*.02,.12,.14,.12);let o=O(r,0,1.96,.28);B(o,t,0,.04,.16,.38,.34,.62),B(o,n,0,.02,.46,.16,.13,.12);for(let a of[-1,1])B(o,pe,a*.17,.11,.24,.055),Ke(o,n,[a*.09,.18,.02],[a*.11,.42,0],.036),B(o,n,a*.11,.44,0,.08),B(o,t,a*.24,.12,-.04,.18,.09,.09);for(let[a,l]of[[-.25,.45],[.25,.45],[-.25,-.45],[.25,-.45]])W(e,t,a,.88,l,.14,1.76,.85),W(e,n,a,.08,l,.15,.16);return Mt=!1,Xn(e,0,0,1.4,2,.02),e.happyUntil=0,e.tick=a=>{let l=a<e.happyUntil;r.rotation.x=l?.42+.08*k(a*5):.06+.07*k(a*1.1),o.rotation.y=l?.22*k(a*4):.28*k(a*.7),o.rotation.x=l?-.25:.06*k(a*1.5)},e}function D3(i){Mt=!0;let e=O(i),t=16102317,n=15238786,s=7753802,r=O(e,0,.34,0);B(r,t,0,.04,0,.56,.5,.78),Kt(r,re,0,.06,.28,.23,.055,!1),E(r,re,0,-.07,.34,.16,.16,.08,.03,"felt");let o=O(r,0,.16,.36);B(o,t,0,.02,.04,.5,.45,.46),W(o,n,0,-.02,.27,.21,.11,1,"clay",12).rotation.x=ye/2;for(let h of[-1,1]){B(o,s,h*.045,-.02,.325,.032,.042,.02),B(o,pe,h*.13,.09,.23,.042,.05,.03),B(o,n,h*.17,.01,.21,.065,.04,.02);let u=O(o,h*.16,.22,.02);u.rotation.z=-h*.45,u.rotation.x=.25,E(u,t,0,.06,0,.14,.16,.06,.03)}let a=O(o,0,.25,.02);W(a,6070627,0,.02,0,.44,.04,.75,"canopy",12),Ke(a,4554059,[0,.02,0],[.05,.12,-.04],.022),a.visible=!1;let l=O(r,0,.08,-.39);Kt(l,n,0,.02,-.04,.075,.026,!1);let c=[[-.16,.2,1],[.16,.2,-1],[-.16,-.2,-1],[.16,-.2,1]].map(([h,u,f])=>{let d=O(e,h,.2,u);return W(d,t,0,-.07,0,.11,.18),W(d,s,0,-.17,0,.1,.06),[d,f]});return Mt=!1,Xn(e,0,0,.9,1.15,.02),e.happyUntil=0,e.followUntil=0,e.tick=(h,u,f,d)=>{let g=h<e.happyUntil;a.visible=!!f,r.position.y=d?.24+.014*k(h*2):.34+(g?.12*se(k(h*11)):u?.035*se(k(h*12)):.015*k(h*3.2)),o.rotation.x=d?.28:g?-.18+.15*k(h*10):u?.08:.14*k(h*2.2),o.rotation.z=g?.16*k(h*9):.05*k(h*2),l.rotation.z=k(h*(g?15:6))*.55;for(let[_,m]of c)_.rotation.x=d?-.6:u||g?.55*k(h*13+m):0},e}function U3(i){Mt=!0;let e=O(i),t=16774626,n=15915458,s=O(e,0,.78,0);B(s,t,0,.02,0,.66,.58,.96),B(s,t,0,.22,-.2,.52,.35,.65);let r=O(s,0,.24,.36);W(r,t,0,.32,0,.26,.68);let o=O(r,0,.64,.06);B(o,t,0,.08,-.02,.36,.34,.36),B(o,n,0,-.02,.16,.22,.2,.24);for(let l of[-1,1])B(o,pe,l*.11,.04,.22,.038),B(o,t,l*.11,.25,-.02,.08,.2,.08);let a=[0,1,2,3].map(()=>{let l=B(e,12119799,0,1.3,.6,1);return l.visible=!1,l});for(let[l,c]of[[-.18,.28],[.18,.28],[-.18,-.28],[.18,-.28]])W(e,t,l,.38,c,.13,.76);return Mt=!1,Xn(e,0,0,1,1.3,.02),e.happyUntil=0,e.bubbleStart=-99,e.tick=l=>{let c=l<e.happyUntil;e.position.y=.09+(c?.22*se(k(l*9)):0),r.rotation.z=c?.12*k(l*7):.04*k(l*1.7),o.rotation.y=.24*k(l*1.1);let h=l-e.bubbleStart;for(let u=0;u<a.length;u++){let f=a[u];if(h<0||h>2){f.visible=!1;continue}let d=(h*1.1+u*.18)%1;f.visible=!0,f.position.set((u-1.5)*.12*d,1.45+d*.5,.65+d*.85),f.scale.setScalar(.08+.05*k(d*ye))}},e}function Jf(i,e=16775407){Mt=!0;let t=O(i);B(t,e,0,.18,0,.28,.26,.36),B(t,e,0,.32,.16,.24,.23,.24),B(t,wt,0,.18,-.2,.11),B(t,rt,0,.31,.28,.04);for(let n of[-1,1]){B(t,pe,n*.08,.35,.24,.028);let s=O(t,n*.09,.42,.12);s.rotation.z=n*.45,B(s,e,0,-.06,0,.07,.22,.06)}return Mt=!1,t}function vm(i,e=1,t=Me){Mt=!0;let n=O(i),s=9331783,r=6045484;B(n,s,0,.25,0,.58,.48,.92);let o=O(n,0,.44,.42);E(o,s,0,0,.08,.34,.32,.48,.12),B(o,r,0,-.02,.31,.14,.09,.08);for(let l of[-1,1])E(o,pe,l*.16,.06,.09,.02,.03,.11,.01),B(o,r,l*.14,.18,-.08,.09,.08,.06);let a=O(o,0,.23,.04);return B(a,t,0,.06,0,.19,.17,.19),B(a,Ht,.06,.16,0,.09,.04,.06),n.scale.setScalar(e),Mt=!1,n.happyUntil=0,n.tick=l=>{let c=l<n.happyUntil;o.rotation.x=c?-.14+.12*k(l*7):.05*k(l*1.4),a.rotation.y=l*(c?2.5:.4)},n}function F3(i){Mt=!0;let e=O(i),t=8148796,n=15257520,s=O(e,0,.18,0);B(s,t,0,0,0,.32,.24,.72),B(s,n,0,-.04,.12,.24,.16,.4),B(s,t,0,.06,.36,.28,.24,.26),B(s,n,0,.02,.46,.16,.12,.1),B(s,pe,0,.06,.51,.05);for(let a of[-1,1])B(s,pe,a*.09,.11,.46,.028);let r=[-1,1].map(a=>B(s,t,a*.14,.04,.22,.08,.07,.12)),o=B(s,16770244,0,.14,.2,.12,.06,.11);return Ke(s,t,[0,0,-.34],[0,-.02,-.68],.09),Mt=!1,e.happyUntil=0,e.tick=a=>{let l=a<e.happyUntil;s.rotation.z=l?ye:.06*k(a*2.4),s.position.y=l?.24+.03*k(a*7):.18+.02*k(a*2),o.visible=l;for(let c=0;c<2;c++)r[c].position.y=l?.14+.04*se(k(a*14+c*ye)):-.04},e}function Kf(i){Mt=!0;let e=O(i),t=16022422,n=2764344,s=O(e,0,.85,0);B(s,t,0,0,0,.32,.28,.48);let r=[-1,1].map(o=>{let a=O(s,o*.15,.04,-.02);return B(a,16226734,o*.04,0,0,.07,.22,.42),[a,o]});return Ke(s,t,[0,.08,.2],[0,.56,.28],.075),B(s,t,0,.62,.32,.17,.16,.2),E(s,n,0,.57,.44,.06,.12,.12,.02),W(e,15232130,0,.42,0,.04,.84),Mt=!1,e.happyUntil=0,e.tick=(o,a)=>{let l=o<e.happyUntil;s.rotation.y=l?.3*k(o*5+a):.15*k(o*.9+a);for(let[c,h]of r)c.rotation.z=h*(l?.95+.35*k(o*10+a):.06)},e}function O3(i){Mt=!0;let e=O(i),t=5915447,n=4147026,s=O(e,0,.14,0);B(s,t,0,0,0,.38,.22,.68),E(s,n,0,-.02,.44,.24,.07,.28,.03),E(s,t,0,-.02,-.5,.26,.06,.36,.03);for(let r of[-1,1])B(s,pe,r*.11,.08,.26,.03),E(s,n,r*.22,-.06,.12,.14,.03,.16,.01);return Mt=!1,e.happyUntil=0,e.tick=r=>{let o=r<e.happyUntil;s.rotation.z=o?ye*.95:.05*k(r*3),s.position.y=.15+(o?.05*k(r*9):.018*k(r*2.5))},e}function Mm(i,e=!1){Mt=!0;let t=O(i),n=e?7044234:2437693,s=16775920,r=O(t,0,.36,0);B(r,n,0,0,0,.36,.56,.34),B(r,s,0,-.02,.09,.27,.44,.22),B(r,n,0,.34,.02,.28,.26,.27),E(r,Me,0,.32,.19,.09,.06,.14,.02);for(let o of[-1,1]){B(r,pe,o*.09,.37,.13,.03),e||E(r,Me,o*.11,.43,.1,.1,.03,.04,.01);let a=O(r,o*.2,.06,0);a.rotation.z=o*.25,E(a,n,0,-.1,0,.06,.28,.12,.02)}for(let o of[-1,1])E(t,Me,o*.09,.04,.06,.11,.04,.16,.01);return e&&t.scale.setScalar(.76),Mt=!1,t.happyUntil=0,t.tick=(o,a)=>{let l=o<t.happyUntil;r.rotation.z=k(o*(l?11:3.2)+a)*(l?.24:.1),r.position.y=.36+(l?.12*se(k(o*9+a)):0)},t}function B3(i){Mt=!0;let e=O(i),t=16775922,n=2369838,s=O(e,0,.56,0);B(s,t,0,0,0,.86,.88,.82),E(s,n,0,.24,0,.9,.22,.78,.09);let r=O(s,0,.58,.14);B(r,t,0,0,0,.66,.6,.6);for(let a of[-1,1])B(r,n,a*.26,.28,-.02,.2,.2,.14),B(r,n,a*.16,.04,.26,.16,.13,.08),B(r,wt,a*.16,.06,.3,.036),B(s,n,a*.36,-.34,.28,.26,.22,.34),B(s,n,a*.38,.12,.26,.22,.24,.34);B(r,n,0,-.06,.32,.09,.06,.06);let o=W(s,6793301,.12,.05,.44,.075,.75);return o.rotation.z=.35,Mt=!1,Xn(e,0,0,1.35,1.35,.02),e.happyUntil=0,e.tick=a=>{let l=a<e.happyUntil;s.rotation.z=l?k(a*7)*.42:k(a*1.4)*.06,r.rotation.x=l?-.1+.12*k(a*9):.06*k(a*2.5),o.rotation.z=.35+.12*k(a*(l?10:3))},e}function z3(i){Mt=!0;let e=O(i),t=12999219,n=3876381,s=16774110,r=O(e,0,.28,0);B(r,t,0,0,0,.34,.3,.56),B(r,t,0,.14,.3,.32,.28,.3),B(r,s,0,.09,.42,.18,.13,.12),B(r,n,0,.11,.48,.05);for(let a of[-1,1])B(r,pe,a*.09,.18,.42,.032),B(r,s,a*.13,.28,.26,.11,.12,.06),W(r,n,a*.11,-.18,.16,.08,.2),W(r,n,a*.11,-.18,-.16,.08,.2);let o=O(r,0,.02,-.28);for(let a=0;a<6;a++)B(o,a%2?t:s,0,.02*a,-.09*a,.16-a*.01);return Mt=!1,e.happyUntil=0,e.tick=a=>{let l=a<e.happyUntil;r.rotation.x=l?-.68:.04*k(a*2.2),r.position.y=l?.44+.05*k(a*10):.28,o.rotation.y=k(a*(l?9:3))*.35},e}function k3(i){Mt=!0;let e=O(i),t=10133670,n=16775922,s=2435374,r=O(e,0,.34,0);B(r,t,0,.04,0,.3,.42,.28),B(r,n,0,.02,.08,.22,.32,.18);let o=O(r,0,.32,.04);B(o,n,0,0,0,.24,.22,.26),B(o,s,0,-.02,.14,.08,.06,.09);for(let c of[-1,1])B(o,s,c*.08,.04,.1,.08,.07,.04),B(o,Me,c*.08,.04,.125,.036),B(o,n,c*.11,.11,-.02,.09,.09,.05);let a=[-1,1].map(c=>{let h=O(r,c*.16,.14,.04);return W(h,t,c*.06,-.1,0,.06,.24),[h,c]}),l=O(r,0,-.08,-.14);for(let c=0;c<9;c++){let h=c/8;B(l,c%2?s:n,0,h*.72,-.18*k(h*ye*.85)-h*.1,.085)}return Mt=!1,Xn(e,0,0,.65,.65,.02),e.sunUntil=0,e.tick=c=>{let h=c<e.sunUntil;for(let[u,f]of a)u.rotation.z=f*(h?1.25:.22+.08*k(c*2));r.position.y=h?.28:.34+.02*k(c*2.5),l.rotation.z=k(c*(h?2:4))*.22,o.rotation.x=h?-.25:.05*k(c*1.6)},e}function Sm(i,e=1){Mt=!0;let t=O(i),n=13208149,s=16773842,r=O(t,0,.8,0);B(r,n,0,0,0,.48,.46,.96);for(let[c,h]of[[-.14,-.15],[.14,-.08],[-.12,.12],[.15,.16],[0,-.26],[.02,.02]])B(r,s,c,.21,h,.08,.04,.08);B(r,s,0,.08,-.49,.13,.14,.12);let o=O(r,0,.22,.38);W(o,n,0,.22,.05,.18,.46);let a=O(o,0,.44,.12);B(a,n,0,0,.08,.28,.26,.42),B(a,pe,0,-.02,.29,.06);for(let c of[-1,1]){B(a,pe,c*.12,.04,.14,.036);let h=O(a,c*.14,.12,-.04);h.rotation.z=-c*.55,B(h,n,0,.07,0,.09,.18,.06),e>.85&&(Ke(a,Ne,[c*.07,.12,-.02],[c*.15,.34,-.06],.028),Ke(a,Ne,[c*.11,.23,-.04],[c*.18,.28,.04],.022))}let l=[[-.15,.3,1],[.15,.3,-1],[-.15,-.3,-1],[.15,-.3,1]].map(([c,h,u])=>{let f=O(t,c,.65,h);return W(f,n,0,-.32,0,.085,.65,.78),[f,u]});return t.scale.setScalar(e),Mt=!1,Xn(t,0,0,.9,1.3,.02),t.happyUntil=0,t.tick=(c,h)=>{let u=c<t.happyUntil;o.rotation.x=u?.55+.18*k(c*7):0,r.position.y=.8+(u?.04*se(k(c*7)):.02*k(c*2.4)),a.rotation.y=u?0:.28*k(c*1.1);for(let[f,d]of l)f.rotation.x=h?.42*k(c*6.5+d):0},t}function G3(i){Mt=!0;let e=O(i),t=8872776,n=15255446,s=O(e,0,.24,0);B(s,t,0,.04,-.04,.36,.34,.44),B(s,t,0,.15,.18,.22,.21,.22),Ke(s,n,[0,.13,.27],[0,.02,.56],.028);for(let r of[-1,1])B(s,pe,r*.08,.19,.25,.028),W(e,n,r*.08,.1,0,.04,.18);return Mt=!1,Xn(e,0,0,.52,.62,.02),e.happyUntil=0,e.tick=(r,o)=>{let a=r<e.happyUntil;s.rotation.x=a?.38*se(k(r*14)):o?.1*k(r*8):.05*k(r*2),s.position.y=.24+(a?.06*se(k(r*10)):0)},e}function V3(i){Mt=!0;let e=O(i),t=8019788,n=15917508;B(e,t,0,.28,0,.34,.44,.32),B(e,n,0,.24,.1,.24,.3,.16);let s=O(e,0,.52,.02);B(s,t,0,0,0,.32,.28,.28),E(s,Me,0,-.04,.16,.06,.08,.08,.01);let r=[-1,1].map(o=>{B(s,Me,o*.09,.03,.13,.09,.09,.04);let a=B(s,pe,o*.09,.03,.15,.045,.045,.03);return E(s,t,o*.13,.14,0,.07,.11,.05,.02),a});return Mt=!1,e.happyUntil=0,e.tick=(o,a)=>{let l=a||o<e.happyUntil;s.rotation.y=l?.55*k(o*1.4):.05*k(o*.8);for(let c of r)c.scale.y=l?1:.18},e}function bm(i,e){Mt=!0;let t=O(i);B(t,e?$:Me,0,.12,0,.26,.2,.38),B(t,e?re:Me,0,.28,.16,.2,.19,.2),E(t,Ye,0,.26,.28,.11,.05,.13,.02);for(let n of[-1,1])B(t,pe,n*.075,.31,.22,.026);return Mt=!1,t}function Hn(i){p.fauna||(p.fauna={});let e=!p.fauna[i];p.fauna[i]=(p.fauna[i]||0)+1;let t=Go.filter(([n])=>p.fauna[n]>0).length;return t>=8&&!p.item.\u840C\u5BA0\u77E5\u97F3\u5FBD\u7AE0&&pn("\u840C\u5BA0\u77E5\u97F3\u5FBD\u7AE0"),t>=Go.length&&!p.item.\u5168\u751F\u6001\u63A2\u9669\u5BB6&&pn("\u5168\u751F\u6001\u63A2\u9669\u5BB6"),an(),e}function Ys(i){return en?{caicaibei:[en.elephant.position.x,en.elephant.position.z],gaogao:[39.5,27],zhupi:[en.pig.position.x,en.pig.position.z],maoqiu:[en.alpaca.position.x,en.alpaca.position.z],rabbits:[54.6,27.8],youdun:[61.5,15.2],qiaoqiao:[62.5,22],ducks:[66,22.2],flamingos:[68.8,16.2],pingping:[61,28.4],penguins:[67.8,32.4],tuantuan:[37.5,-16.5],hongdou:[44.2,-21.2],tiaotiao:[52.5,-19.2],taitai:[en.deer.position.x,en.deer.position.z],kiwi:[en.kiwi.position.x,en.kiwi.position.z],gugu:[65.2,-24.2],youpi:[-147,-19.89]}[i]||[vl,Ml]:[vl,Ml]}function Zr(){let i=p.fauna||{},e=Go.filter(([n])=>i[n]>0).length,t=Go.map(([n,s,r,o,a])=>{let l=i[n]||0;return[`${l?"\u2605":"\u2606"} ${s}\uFF08${r}\uFF09\xB7 ${o}`,()=>{let[c,h]=Ys(n);Lt(`${s} \xB7 ${r}`,`<p><strong>\u751F\u6001\u533A\u57DF\uFF1A</strong>${o}</p><p>${a}</p><p>${l?`\u5DF2\u7ECF\u4E00\u8D77\u4E92\u52A8\u8FC7 ${l} \u6B21\u3002`:"\u9760\u8FD1\u6253\u4E2A\u62DB\u547C\u5C31\u80FD\u70B9\u4EAE\u8FD9\u4E00\u9875\u624B\u8D26\uFF01"}</p>`,[["\u5E26\u8DEF\u53BB\u627E\u5B83",()=>{Wn(),Hr(s,c,h,!0)}],["\u8FD4\u56DE\u751F\u7269\u624B\u8D26",Zr]])}]});Lt(`\u67DA\u706F\u751F\u7269\u624B\u8D26 \xB7 ${e} / ${Go.length}`,"\u6DB5\u76D6\u5357\u5317\u53CC\u56ED 6 \u5927\u5730\u57DF\u5FAE\u751F\u6001\u4E0E\u4E95\u5DF7\u840C\u5BA0\u3002\u96C6\u9F50 8 \u79CD\u83B7\u300C\u840C\u5BA0\u77E5\u97F3\u5FBD\u7AE0\u300D\uFF0C\u96C6\u9F50\u5168\u90E8\u83B7\u300C\u5168\u751F\u6001\u63A2\u9669\u5BB6\u300D\uFF01",t)}function H3(){let i=Je(vl,Ml);Si(vl,Ml,42,27.6,0),D(i,15259059,52,.082,20.6,4.4,.03,27.2,"paving"),D(i,15259059,52,.082,31.8,38,.03,3,"paving"),D(i,15259059,41.8,.082,16.6,5.4,.03,3.8,"paving");for(let[C,z,N,X]of[[31,34.4,18,0],[55,34.4,18,0],[31,6.8,18,0],[55,6.8,18,0],[31,34.4,27.6,ye/2],[73,34.4,27.6,ye/2]])hd(i,C,z,N,X);for(let[C,z,N]of[[32.6,8.4,5.6],[71.4,8.4,5.4],[32.6,32.8,5.1],[71.4,32.8,4.8],[45.8,8.2,4.7],[58.2,8.2,4.9]])Oi(C,z,N);for(let[C,z]of[[47.8,31.4],[56.2,31.4],[47.8,19],[56.2,19],[47.8,10.2],[56.2,10.2]])W(i,Ne,C,.6,z,.11,1.2),On(i,C,1.28,z,.24);for(let[C,z]of[[33.4,18.8],[45.6,12.2],[57.2,17.5],[70.8,11.4],[46.5,29.8],[58,24.4]])ut(i,qn,xn([Ht,9614662,7840340]),C,.2,z,1.1,.54,.78,"canopy"),B(i,xn([$,rt,Me]),C+.14,.44,z+.06,.15);for(let C of[-1,1])W(i,de,52+C*2.8,1.95,34.4,.25,3.9),Tn(i,52+C*3.8,0,34.2,.56,_n),On(i,52+C*2.3,3.32,34.6,.35);E(i,Re,52,3.82,34.4,6.4,.38,.52,.06,"wood"),tn(i,"\u67DA\u706F\u7ACB\u4F53\u52A8\u7269\u56ED \xB7 \u8E29\u8E29\u80CC\u4E0E\u732A\u76AE",52,3.82,34.72,5.1,.64,"#245f59","#fff7d9"),ko(45.2,31.6,"\u840C\u5BA0\u96F6\u98DF\u8F66",[["\u80E1\u841D\u535C\u6761",2],["\u751C\u82F9\u679C",3],["\u9C9C\u7AF9\u7B0B",3],["\u5C0F\u94F6\u9C7C",3],["\u82D4\u85D3\u866B\u5E72",2]],Me,0,24),W(i,de,57.6,.72,32.5,.12,1.44),tn(i,"\u751F\u7269\u624B\u8D26 18",57.6,1.24,32.62,1.62,.54,"#8e4d2e","#fff7df"),$t(57.6,32.8,"\u67E5\u770B\u67DA\u706F\u751F\u7269\u624B\u8D26",Zr,2.3);let e=O(i,52,0,9.2);for(let C of[-4.2,0,4.2])for(let z of[-1.2,1.2])W(e,de,C,1.45,z,.15,2.9);E(e,Re,0,2.96,0,9.4,.24,3.2,.05,"wood"),On(e,-2.1,2.65,.9,.3),On(e,2.1,2.65,.9,.3),Xo(i,49.8,9.4),Xo(i,54.2,9.4),$t(52,10.6,"\u957F\u5ECA\u6B47\u811A\u770B\u52A8\u7269",()=>{Ct("sit",5),fe("\u5750\u5728\u957F\u5ECA\u4E0B\u770B\u5927\u8C61\u8E29\u8E29\u80CC\u548C\u5C0F\u732A\u732A\u76AE\uFF0C\u5FAE\u98CE\u5F88\u8F7B\u3002")},2.1);let t=O(i,35.2,0,10.6);for(let C of[-2.4,2.4])for(let z of[-1.8,1.8])W(t,Ne,C,1.75,z,.18,3.5);E(t,Re,0,3.54,0,5.6,.28,4.2,.06,"wood"),On(t,0,3.22,1.4,.35),E(i,15255943,41.8,.11,16.6,2.8,.06,1.9,.03,"felt"),E(i,Ye,41.8,.145,16.6,2.4,.025,.25,.01),Oi(33.2,20.4,6.2);for(let C of[33.2,38.2])for(let z of[24.6,29.2])W(i,Ne,C,1.1,z,.24,2.2);E(i,Re,35.7,2.12,26.9,6,.18,5.6,.05,"wood");for(let C of[24.15,29.65]){E(i,de,35.7,3.06,C,6,.1,.12,.02,"wood"),E(i,it,35.7,2.62,C,6,.07,.08,.02,"wood");for(let z=32.8;z<=38.65;z+=.96)W(i,de,z,2.64,C,.08,.88)}E(i,de,32.75,3.06,26.9,.12,.1,5.6,.02,"wood"),E(i,it,32.75,2.62,26.9,.08,.07,5.6,.02,"wood");for(let C=24.4;C<=29.5;C+=.95)W(i,de,32.75,2.64,C,.08,.88);vt(35.7,24,6,.25),vt(35.7,29.8,6,.25),vt(32.6,26.9,.25,5.6),tn(i,"\u957F\u9888\u9E7F\u9AD8\u53F0",35.7,2.95,24.02,1.85,.44,"#9c5626","#fff8dc"),On(i,33.4,3.05,24.4,.26),On(i,38,3.05,24.4,.26);for(let C=0;C<14;C++){let z=C/13,N=bn(45.1,38.7,z),X=bn(.08,2.12,z);E(i,C%2?Re:it,N,X,27,.56,.14,2.8,.03,"wood"),C%3===0&&(W(i,Ne,N,X/2,25.65,.12,Pt(.2,X)),W(i,Ne,N,X/2,28.35,.12,Pt(.2,X)))}Ke(i,de,[45.2,.85,25.55],[38.6,3,25.55],.07),Ke(i,de,[45.2,.85,28.45],[38.6,3,28.45],.07),vt(41.9,25.35,6.6,.25),vt(41.9,28.65,6.6,.25);let n=O(i,48.2,0,13.5);E(n,$,0,.56,0,1.8,1.1,1.5,.06,"wood"),Gr(n,0,1.12,0,2,1.7,.65,$,Ye),E(n,pe,0,.42,.74,.72,.78,.08,.03),vt(48.2,13.5,1.85,1.55),D(i,14267266,51,.086,14.5,2.7,.04,2.1),B(i,9026145,55.6,.08,27.6,3.2,1.1,2.6,"grass"),W(i,Ne,54.4,.35,28.3,.48,.52),vt(55.6,27.6,2.2,1.8),E(i,12432289,61.5,.18,12.6,5.2,.36,3.8,.14),E(i,6473150,61.5,.26,12.6,4.5,.22,3.1,.06,"water"),vt(61.5,12.6,5,3.6);let s=[0,1,2].map(C=>{let z=B(et,16777215,61.5+(C-1)*.75,.65+C*.2,12.6,1);return z.scale.setScalar(.13),z});E(i,11056270,65.8,.1,19.2,8.6,.2,5.2,.12),E(i,6009543,65.8,.16,19.2,7.8,.12,4.4,.05,"water"),vt(65.8,18.6,7.8,3.2);for(let[C,z]of[[63.8,18.1],[66.6,19.8],[67.8,18.4],[64.9,20.1]])W(i,5938779,C,.23,z,.56,.03,1,"canopy",10),B(i,rt,C+.08,.28,z,.15,.11,.15);E(i,Re,65.8,.24,21.3,8.2,.08,1.35,.03,"wood"),W(i,Ne,62.5,.22,19.6,.68,.34),E(i,12088916,61,.12,26.2,4.6,.24,3.2,.14),E(i,5022904,61,.18,26.2,3.9,.14,2.5,.05,"water"),vt(61,26.2,4.2,2.8);for(let[C,z]of[[59.2,25.1],[62.8,27.2],[60,27.4]])B(i,10195077,C,.26,z,.42,.24,.36);E(i,13363442,68.2,.14,29,6.6,.28,5.4,.15),E(i,6471641,68.2,.22,29,5.8,.16,4.6,.05,"water"),E(i,15267836,69.8,.72,27.6,2.4,1.15,2,.18);let r=E(i,14217722,68.1,.62,28,1.8,.18,.9,.05);r.rotation.z=.42,vt(68.2,29,6.2,5);let o=Je(dd,pd);Si(dd,pd,42,19,0),D(o,14865594,52,.082,-19.8,4,.03,18.2,"paving"),D(o,14865594,52,.082,-13.6,36,.03,2.8,"paving");for(let[C,z,N,X]of[[31,-10.6,18,0],[55,-10.6,18,0],[31,-29.4,42,0],[31,-10.6,18.8,ye/2],[73,-10.6,18.8,ye/2]])hd(o,C,z,N,X);for(let C of[-1,1])W(o,de,52+C*2.8,1.85,-10.6,.24,3.7),On(o,52+C*2.2,3.18,-10.4,.32);E(o,Re,52,3.65,-10.6,6.2,.34,.48,.06,"wood"),tn(o,"\u67DA\u706F\u52A8\u7269\u56ED \xB7 \u5317\u56ED\u7AF9\u6797\u4E0E\u5947\u73CD",52,3.65,-10.32,4.8,.6,"#2c5f4e","#fff7d9");for(let[C,z,N]of[[32.6,-27.5,5.2],[34.2,-28,4.8],[36,-27.2,5.5],[38.8,-27.8,5],[41.2,-27.5,4.6],[32.8,-24,4.9],[33,-20.5,5.3],[32.8,-16.8,4.7],[40.6,-24.2,4.4],[46.5,-27.4,5.1],[35.5,-24.8,4.5],[38.2,-25,5.2]])W(o,6069324,C,N/2,z,.14,N),B(o,7123031,C,N-.3,z,1.15,.72,1.15,"canopy");E(o,13222578,37.5,.14,-19.2,3.4,.26,2.8,.12);for(let C of[-1.2,1.2])W(o,Ne,44.2+C,.72,-23.4,.16,1.44);E(o,Re,44.2,1.46,-23.4,3,.16,1.4,.04,"wood");let a=E(o,Re,46.2,.74,-22.2,2.4,.12,.7,.03,"wood");a.rotation.z=-.52,vt(44.2,-23.4,2.8,1.4),E(o,15254664,52.5,.08,-21.8,5.6,.16,4.4,.08),E(o,14201207,52.5,.24,-22.2,2.6,.18,2,.07),W(o,9399123,52.5,1.75,-25.2,1.25,3.5,.62),B(o,7579221,52.5,3.7,-25.2,4.6,1.25,3.8,"canopy"),vt(52.5,-25.2,1.4,1.4);for(let[C,z]of[[59.2,-25.5],[63.5,-20.8]])W(o,Ne,C,1.9,z,.26,3.8),B(o,14247491,C,4.1,z,3.2,2.2,3,"canopy"),vt(C,z,.4,.4);let l=W(o,7164219,68.4,.28,-21.2,.56,3.4);l.rotation.z=ye/2;for(let[C,z]of[[66.4,-22.4],[69.6,-22.2],[70.4,-19.2],[66.6,-18.2]])ut(o,qn,4556109,C,.26,z,1.35,.72,1.05,"canopy");W(o,Ne,65.2,1.2,-26.4,.32,2.4),E(o,de,65.2,2.45,-26.4,1.65,.2,1.55,.04,"wood"),Gr(o,65.2,3.28,-26.4,1.9,1.8,.65,$,re),On(o,65.2,2.95,-25.55,.28),vt(65.2,-26.4,1.4,1.4);let c=L3(et);ct(c,38.2,.09,14.8),c.rotation.y=.7;let h=N3(et);ct(h,35.6,.09,21.8),h.rotation.y=.05;let u=D3(et);ct(u,51.2,.09,18.5);let f=U3(et);ct(f,50.2,.09,23.8);let d=[[Jf(et,16775407),54.4,26.8,0],[Jf(et,15255456),56.5,26.6,2.1],[Jf(et,13617086),55.6,29.2,4.2]];d.forEach(([C,z,N])=>ct(C,z,.09,N));let g=vm(et,1,Me);ct(g,60.8,.14,12.6),g.rotation.y=-.35;let _=vm(et,.62,15895861);ct(_,62.3,.18,12.8),_.rotation.y=-.65;let m=F3(et);ct(m,62.5,.34,19.6),m.rotation.y=.25;let x=[bm(et,!1),bm(et,!0)],v=[[Kf(et),68.6,15.2,0],[Kf(et),69.8,16,1.7],[Kf(et),68.9,16.9,3.4]];v.forEach(([C,z,N])=>ct(C,z,.14,N));let S=O3(et);ct(S,61,.2,26.2);let M=[[Mm(et,!1),69.5,1.32,27.6,0],[Mm(et,!0),66.8,.22,29.5,1.6]];M.forEach(([C,z,N,X])=>ct(C,z,N,X));let R=B3(et);ct(R,37.5,.26,-19.2),R.rotation.y=.25;let A=z3(et);ct(A,44.2,1.54,-23.4),A.rotation.y=.1;let y=k3(et);ct(y,52.5,.34,-22.2),y.rotation.y=0;let b=Sm(et,1);ct(b,61.2,.09,-16.8);let U=Sm(et,.66);ct(U,62.4,.09,-17.6);let L=G3(et);ct(L,68,.09,-19.2);let I=V3(et);ct(I,65.2,2.55,-26.4),$t(35.6,24.4,"\u5582\u957F\u9888\u9E7F \xB7 \u9AD8\u9AD8",()=>{h.happyUntil=Ge+4;let C=Vr(p.x,p.z)>1.5;Ct("wave",2),Wt("card");let z=Hn("gaogao");fe(C?z?"\u7AD9\u5728\u89C2\u666F\u9AD8\u53F0\u4E0E\u957F\u9888\u9E7F\u300C\u9AD8\u9AD8\u300D\u5E73\u89C6\uFF01\u5B83\u4F4E\u5934\u8F7B\u8E6D\u4E86\u4F60\u7684\u624B\u5FC3\u3002":"\u9AD8\u9AD8\u4ECE\u9AD8\u53F0\u8FB9\u4F38\u8FC7\u957F\u8116\u5B50\uFF0C\u6E29\u67D4\u5730\u5403\u6389\u4E86\u5AE9\u6811\u53F6\uFF01":"\u9AD8\u9AD8\u4FEF\u4E0B\u957F\u8116\u5B50\u55C5\u4E86\u55C5\u4F60\u2014\u2014\u8D70\u4E0A\u65C1\u8FB9 2.2 \u7C73\u6728\u6808\u53F0\u80FD\u548C\u5B83\u9762\u5BF9\u9762\u5E73\u89C6\u54E6\uFF01")},4.4),$t(55.4,28,"\u5582\u4E09\u53EA\u5782\u8033\u5154",()=>{en.rabbitHappy=Ge+3.6,Ct("wave",1.8),Wt("bell");let C=Hn("rabbits");fe(C?"\u7ED3\u8BC6\u4E86\u8349\u4E18\u4E0A\u7684\u4E09\u53EA\u5782\u8033\u5154\uFF01\u5B83\u4EEC\u9F50\u5237\u5237\u7AD6\u8D77\u8033\u6735\u8E66\u8FC7\u6765\u3002":"\u4E09\u53EA\u5C0F\u5154\u5B50\u5543\u7740\u80E1\u841D\u535C\uFF0C\u5C0F\u5C3E\u5DF4\u4E00\u6296\u4E00\u6296\u7684\u3002")},3),$t(61.5,15.2,"\u6478\u6478\u6C34\u8C5A\u4E00\u5BB6",()=>{g.happyUntil=_.happyUntil=Ge+3.4,Ct("wave",1.8),Wt("card");let C=Hn("youdun");fe(C?"\u7ED3\u8BC6\u6C34\u8C5A\u4E00\u5BB6\u300C\u67DA\u58A9\u58A9\u4E0E\u5C0F\u6A58\u300D\uFF01\u5927\u9876\u67DA\u5B50\u3001\u5C0F\u9876\u6A58\u5B50\u7A33\u5982\u6CF0\u5C71\u3002":"\u4E00\u5927\u4E00\u5C0F\u4E24\u53EA\u6C34\u8C5A\u772F\u773C\u70B9\u5934\uFF0C\u5934\u9876\u7684\u67DA\u5B50\u548C\u6A58\u5B50\u7EB9\u4E1D\u4E0D\u52A8\u3002")},2.6),$t(62.5,21.8,"\u9012\u8D1D\u58F3\u7ED9\u6C34\u736D\u6572\u6572",()=>{m.happyUntil=Ge+4.2,Ct("wave",1.8),Wt("bell");let C=Hn("qiaoqiao");fe(C?"\u7ED3\u8BC6\u6D77\u736D\u300C\u6572\u6572\u300D\uFF01\u5B83\u7FFB\u8EAB\u4EF0\u8EBA\uFF0C\u628A\u8D1D\u58F3\u653E\u5728\u809A\u76AE\u4E0A\u53EE\u5F53\u6572\u54CD\uFF01":"\u6572\u6572\u4EF0\u6CF3\u62CD\u7740\u809A\u76AE\uFF0C\u6572\u51FA\u4E00\u4E32\u6E05\u8106\u7684\u5C0F\u8282\u62CD\u3002")},2.7),$t(66.2,21.8,"\u5582\u8377\u5858\u5C0F\u9E2D",()=>{Ct("wave",1.8),Wt("bell");let C=Hn("ducks");fe(C?"\u7ED3\u8BC6\u4E86\u8377\u5858\u5C0F\u9E2D\uFF01\u4E24\u53EA\u9E2D\u5B50\u6E38\u5230\u6728\u6808\u6865\u4E0B\u753B\u4E86\u4E2A\u5708\u3002":"\u560E\u560E\u4E24\u58F0\uFF0C\u5C0F\u9E2D\u5728\u7761\u83B2\u8FB9\u6E85\u8D77\u4E00\u4E32\u6C34\u82B1\u3002")},2.6),$t(68.8,16.2,"\u5582\u706B\u70C8\u9E1F\u770B\u8D77\u821E",()=>{v.forEach(([z])=>z.happyUntil=Ge+4),Ct("wave",2),Wt("card");let C=Hn("flamingos");fe(C?"\u7ED3\u8BC6\u7C89\u7EA2\u706B\u70C8\u9E1F\uFF01\u4E09\u53EA\u706B\u70C8\u9E1F\u540C\u6B65\u5C55\u5F00\u7C89\u8272\u53CC\u7FFC\u7FE9\u7FE9\u8D77\u821E\u3002":"\u4E09\u53EA\u706B\u70C8\u9E1F\u9F50\u5237\u5237\u6296\u5F00\u7C89\u8272\u7FBD\u6BDB\uFF0C\u50CF\u4E00\u6735\u76DB\u5F00\u7684\u4E91\u3002")},3.1),$t(61,28.4,"\u8F7B\u70B9\u6C34\u9762\u627E\u9E2D\u5634\u517D\u5E73\u5E73",()=>{S.happyUntil=Ge+4,Ct("wave",1.8),Wt("bell");let C=Hn("pingping");fe(C?"\u7ED3\u8BC6\u6FB3\u6D32\u73CD\u7A00\u52A8\u7269\u9E2D\u5634\u517D\u300C\u5E73\u5E73\u300D\uFF01\u5B83\u7FFB\u8EAB\u4EF0\u6CF3\u62CD\u6241\u5C3E\u5DF4\u6E85\u8D77\u6C34\u82B1\u3002":"\u5E73\u5E73\u6643\u7740\u5BBD\u6241\u7684\u9E2D\u5634\uFF0C\u5728\u6C34\u9762\u60A0\u95F2\u5730\u8F6C\u4E86\u4E2A\u5708\u3002")},2.6),$t(67.8,32.4,"\u629B\u5C0F\u94F6\u9C7C\u7ED9\u51B0\u5CA9\u4F01\u9E45",()=>{M.forEach(([z])=>z.happyUntil=Ge+4.2),en.penguinSlide=Ge,Ct("wave",2),Wt("card");let C=Hn("penguins");fe(C?"\u7ED3\u8BC6\u4F01\u9E45\u300C\u6447\u6447\u4E0E\u6643\u6643\u300D\uFF01\u6447\u6447\u62CD\u7740\u7FC5\u8180\u4ECE\u51B0\u5CA9\u6ED1\u68AF\u54E7\u6E9C\u6ED1\u8FDB\u4E86\u6C34\u91CC\uFF01":"\u4E24\u53EA\u4F01\u9E45\u6447\u6447\u6446\u6446\u63A5\u4F4F\u5C0F\u94F6\u9C7C\uFF0C\u5F00\u5FC3\u5F97\u8FDE\u62CD\u5C0F\u7FC5\u8180\u3002")},3),$t(37.5,-16.8,"\u9012\u9C9C\u7AF9\u7B0B\u7ED9\u5927\u718A\u732B\u56E2\u56E2",()=>{R.happyUntil=Ge+4.2,Ct("wave",2),Wt("card");let C=Hn("tuantuan");fe(C?"\u7ED3\u8BC6\u4E2D\u56FD\u5927\u718A\u732B\u300C\u56E2\u56E2\u300D\uFF01\u5B83\u62B1\u7740\u9C9C\u7AF9\u7B0B\u5DE6\u53F3\u6447\u6643\u5E78\u798F\u6253\u6EDA\uFF01":"\u56E2\u56E2\u5494\u5693\u5494\u5693\u5543\u7740\u7AF9\u7B0B\uFF0C\u5706\u8033\u6735\u8DDF\u7740\u4E00\u6296\u4E00\u6296\u3002")},3.2),$t(44.2,-21.2,"\u4E3E\u82F9\u679C\u5438\u5F15\u5C0F\u718A\u732B\u7EA2\u8C46",()=>{A.happyUntil=Ge+4,Ct("wave",2),Wt("bell");let C=Hn("hongdou");fe(C?"\u7ED3\u8BC6\u5C0F\u718A\u732B\u300C\u7EA2\u8C46\u300D\uFF01\u5B83\u5728\u6816\u67B6\u4E0A\u76F4\u7ACB\u8D77\u8EAB\uFF0C\u4E3E\u8D77\u53CC\u722A\u5356\u840C\u8BA8\u82F9\u679C\uFF01":"\u7EA2\u8C46\u7529\u7740\u84EC\u677E\u7684\u6761\u7EB9\u5927\u5C3E\u5DF4\uFF0C\u597D\u5947\u5730\u51D1\u8FD1\u95FB\u4E86\u95FB\u82F9\u679C\u9999\u3002")},3.2),$t(52.5,-19.2,"\u966A\u73AF\u5C3E\u72D0\u7334\u6761\u6761\u6652\u592A\u9633",()=>{y.sunUntil=Ge+5.5,Ct("sit",3.5),Ci(.25),Wt("card");let C=Hn("tiaotiao");fe(C?"\u7ED3\u8BC6\u9A6C\u8FBE\u52A0\u65AF\u52A0\u73AF\u5C3E\u72D0\u7334\u300C\u6761\u6761\u300D\uFF01\u5B83\u7ACB\u523B\u76D8\u817F\u5F20\u5F00\u53CC\u81C2\u9762\u671D\u592A\u9633\u6253\u5750\u6652\u809A\u76AE\uFF01":"\u6761\u6761\u5F20\u5F00\u53CC\u81C2\u6652\u7740\u592A\u9633\uFF0C\u9ED1\u767D\u73AF\u7EB9\u957F\u5C3E\u5DF4\u60A0\u54C9\u5730\u6447\u6765\u6447\u53BB\u3002")},3),$t(65.2,-24.2,"\u542C\u6811\u5C4B\u732B\u5934\u9E70\u5495\u5495\u8BB2\u8DA3\u4E8B",()=>{I.happyUntil=Ge+4.5,Wt("bell");let C=Hn("gugu"),z=p.fauna||{},N=(p.sprites||[]).length,X=p.wish&&p.wishDay===p.day?`\u5495\u5495\u8F7B\u58F0\u8BF4\uFF1A\u6211\u770B\u89C1\u4F60\u521A\u624D\u5BF9\u6D41\u661F\u8BB8\u4E86\u300C${p.wish}\u300D\uFF0C\u660E\u65E9\u522B\u5FD8\u4E86\u770B\u56DE\u97F3\uFF01`:z.caicaibei&&!z.zhupi?"\u5495\u5495\u7728\u7728\u773C\uFF1A\u542C\u8BF4\u4F60\u521A\u627E\u8E29\u8E29\u80CC\u677E\u8FC7\u80A9\uFF1F\u5357\u56ED\u8349\u576A\u4E0A\u5C0F\u732A\u732A\u76AE\u4E5F\u5728\u7B49\u4F60\u4E00\u8D77\u6563\u6B65\u5462\uFF01":N>0&&N<12?`\u5495\u5495\u538B\u4F4E\u58F0\u97F3\uFF1A\u4F60\u5DF2\u7ECF\u5076\u9047 ${N} \u53EA\u5C0F\u67DA\u5B50\u7CBE\u7075\u5566\uFF0C\u5168\u57CE\u4E00\u5171\u85CF\u7740 12 \u53EA\u54E6\uFF01`:p.time>=16.5&&p.time<20.5?"\u5495\u5495\u6084\u6084\u8BF4\uFF1A\u508D\u665A\u5C0F\u732A\u732A\u76AE\u6B63\u5728 16 \u53F7\u966A\u67DA\u76AE\u8D34\u8D34\uFF0C\u767D\u6C99\u6E21\u53E3\u8FD8\u6709\u8857\u5934\u5409\u4ED6\u624B\u5F39\u5531\uFF01":p.day%7===0?"\u5495\u5495\u5174\u594B\u6251\u68F1\u7FC5\u8180\uFF1A\u4ECA\u5929\u662F\u5468\u65E5\uFF01\u4E0A\u5348\u8E29\u8E29\u80CC\u4F1A\u8D70\u51FA\u5927\u95E8\u6CBF\u7535\u8F66\u5927\u9053\u5DE1\u6E38\uFF01":"\u5495\u5495\u538B\u4F4E\u58F0\u97F3\uFF1A\u6674\u6717\u591C\u665A\u7AD9\u4E0A 2.2 \u7C73\u957F\u9888\u9E7F\u9AD8\u53F0\uFF0C\u80FD\u770B\u5230\u6D41\u661F\u5212\u8FC7\u767D\u6C99\u6CB3\u54E6\uFF01";fe((C?"\u7ED3\u8BC6\u732B\u5934\u9E70\u300C\u5495\u5495\u300D\uFF01":"")+X)},3),en={elephant:c,giraffe:h,pig:u,alpaca:f,rabbits:d,capy:g,capyBaby:_,otter:m,ducks:x,flamingos:v,platypus:S,penguins:M,panda:R,redPanda:A,lemur:y,deer:b,fawn:U,kiwi:L,owl:I,steam:s,rabbitHappy:0,penguinSlide:-99}}function W3(){let i=en.elephant,t=["\u751C\u82F9\u679C","\u80E1\u841D\u535C\u6761","\u67DA\u5B50","\u8C46\u4E73\u9762\u5305"].filter(n=>(p.item[n]||0)>0)[0];Lt("\u4E9A\u6D32\u8C61 \xB7 \u8E29\u8E29\u80CC","\u7070\u84DD\u8272\u7684\u5927\u8C61\u8E29\u8E29\u80CC\u6B63\u6162\u60A0\u60A0\u6247\u7740\u8033\u6735\u3002\u65C1\u8FB9\u94FA\u7740\u4E00\u5757\u6696\u6696\u7684\u8349\u7F16\u6309\u6469\u57AB\u3002",[["\u8BF7\u8E29\u8E29\u80CC\u677E\u677E\u80A9\uFF0815 \u5206\u949F\uFF09",()=>{i.massageUntil=Ge+4.5,i.sprayStart=Ge,Ct("sit",3.2),Ci(.25),Wt("card");let n=Hn("caicaibei");p.item.\u8E29\u8E29\u80CC\u7EAA\u5FF5\u7AE0||pn("\u8E29\u8E29\u80CC\u7EAA\u5FF5\u7AE0"),fe(n?"\u8E29\u8E29\u80CC\u8F7B\u624B\u8F7B\u811A\u5730\u5E2E\u4F60\u677E\u4E86\u677E\u80A9\uFF0C\u8FD8\u9001\u4E86\u4F60\u4E00\u679A\u300C\u8E29\u8E29\u80CC\u7EAA\u5FF5\u7AE0\u300D\uFF01":"\u8E29\u8E29\u80CC\u8F7B\u624B\u8F7B\u811A\u5730\u5E2E\u4F60\u677E\u4E86\u677E\u80A9\uFF0C\u6D51\u8EAB\u8F7B\u677E\u591A\u4E86\uFF01"),Wn()}],[t?`\u5582\u5B83\u5403 ${t}\uFF08\u4F59 ${p.item[t]}\uFF09`:"\u6478\u6478\u957F\u9F3B\u5B50\uFF08\u95E8\u53E3\u96F6\u98DF\u8F66\u53EF\u4E70\u82F9\u679C/\u80E1\u841D\u535C\uFF09",()=>{t&&p.item[t]--,i.happyUntil=Ge+4,i.sprayStart=Ge,Ct("wave",2),Wt("bell"),Hn("caicaibei"),fe(t?`\u8E29\u8E29\u80CC\u5377\u8D77\u957F\u9F3B\u5B50\u63A5\u8FC7${t}\uFF0C\u5F00\u5FC3\u5730\u55B7\u51FA\u4E00\u4E32\u6676\u83B9\u5C0F\u6C34\u82B1\uFF01`:"\u8E29\u8E29\u80CC\u7528\u957F\u9F3B\u5B50\u8F7B\u8F7B\u78B0\u4E86\u78B0\u4F60\u7684\u624B\u5FC3\u3002"),Wn()}],["\u67E5\u770B\u751F\u7269\u624B\u8D26",Zr]])}function X3(){let i=en.pig,t=["\u8C46\u4E73\u9762\u5305","\u751C\u82F9\u679C","\u80E1\u841D\u535C\u6761","\u67DA\u5B50"].filter(s=>(p.item[s]||0)>0)[0],n=p.time>=16.5&&p.time<20.5&&i.position.x<-100;Lt("\u81EA\u7531\u5C0F\u732A \xB7 \u732A\u76AE",n?"\u508D\u665A\u732A\u76AE\u53C8\u6E9C\u8FBE\u5230 16 \u53F7\u95E8\u524D\uFF0C\u6B63\u548C\u6A58\u732B\u300C\u67DA\u76AE\u300D\u9762\u5BF9\u9762\u8D34\u8D34\uFF01":"\u7C89\u6251\u6251\u7684\u5C0F\u732A\u732A\u76AE\u7CFB\u7740\u9752\u7EFF\u9886\u5DFE\uFF0C\u6447\u7740\u87BA\u65CB\u5C0F\u5C3E\u5DF4\u4EF0\u5934\u770B\u4F60\u3002",[["\u6478\u6478\u732A\u76AE\u5E76\u558A\u5B83\u5F53\u6563\u6B65\u642D\u5B50",()=>{i.happyUntil=Ge+3.2,i.followUntil=Ge+180,Ct("wave",1.8),Wt("cat");let s=Hn("zhupi");fe(s?"\u7ED3\u8BC6\u81EA\u7531\u5C0F\u732A\u300C\u732A\u76AE\u300D\uFF01\u5B83\u4F1A\u5F53\u4F60\u7684\u6563\u6B65\u642D\u5B50\u4E00\u8DEF\u8DDF\u7740\u4F60\uFF01":"\u732A\u76AE\u54FC\u5527\u4E24\u58F0\u539F\u5730\u8F6C\u5708\uFF0C\u5F00\u5FC3\u5730\u5F53\u8D77\u4F60\u7684\u6563\u6B65\u642D\u5B50\uFF01"),Wn()}],...Ge<i.followUntil?[["\u8BA9\u732A\u76AE\u5148\u81EA\u5DF1\u53BB\u73A9\u4E00\u4F1A\u513F",()=>{i.followUntil=0,fe("\u732A\u76AE\u6447\u6447\u5C3E\u5DF4\uFF0C\u6162\u60A0\u60A0\u56DE\u8349\u576A\u73A9\u53BB\u4E86\u3002"),Wn()}]]:[],[t?`\u5582\u5B83\u4E00\u5757 ${t}\uFF08\u4F59 ${p.item[t]}\uFF09`:"\u7ED9\u5B83\u6320\u6320\u5C0F\u809A\u76AE",()=>{t&&p.item[t]--,i.happyUntil=Ge+4,i.followUntil=Ge+75,Ct("wave",2),Wt("card"),Hn("zhupi"),fe(t?`\u732A\u76AE\u5927\u53E3\u5403\u6389${t}\uFF0C\u5F00\u5FC3\u5F97\u4E00\u8DEF\u5C0F\u8DD1\u8DDF\u7740\u4F60\uFF01`:"\u732A\u76AE\u8212\u670D\u5730\u54FC\u54FC\u4E24\u58F0\uFF0C\u5C0F\u5377\u5C3E\u7529\u6210\u4E86\u98CE\u8F66\u3002"),Wn()}],["\u67E5\u770B\u751F\u7269\u624B\u8D26",Zr]])}function q3(){let i=en.alpaca;i.happyUntil=Ge+3.5,i.bubbleStart=Ge,Ct("wave",1.8),Wt("bell");let e=Hn("maoqiu");fe(e?"\u7ED3\u8BC6\u5B89\u7B2C\u65AF\u7F8A\u9A7C\u300C\u6BDB\u7403\u300D\uFF01\u5B83\u5F00\u5FC3\u8FDE\u8E66\uFF0C\u8FD8\u8C03\u76AE\u5410\u51FA\u4E00\u4E32\u4EAE\u6676\u6676\u5C0F\u6CE1\u6CE1\uFF01":"\u6BDB\u7403\u84EC\u677E\u7684\u5377\u6BDB\u8F6F\u4E4E\u4E4E\u7684\uFF0C\u51B2\u4F60\u5410\u51FA\u51E0\u4E2A\u5F69\u8679\u5C0F\u6CE1\u6CE1\u3002")}function Y3(){en.deer.happyUntil=en.fawn.happyUntil=Ge+3.5,Ct("wave",1.8),Wt("card");let i=Hn("taitai");fe(i?"\u7ED3\u8BC6\u6885\u82B1\u9E7F\u5BB6\u65CF\u300C\u82D4\u82D4\u4E0E\u5C0F\u9E7F\u300D\uFF01\u5B83\u4EEC\u671D\u4F60\u793C\u8C8C\u5730\u97A0\u8EAC\u70B9\u5934\u3002":"\u5927\u9E7F\u548C\u5C0F\u9E7F\u4E00\u8D77\u70B9\u4E86\u70B9\u5934\uFF0C\u9001\u6765\u4E00\u7247\u79CB\u67AB\u7684\u6E05\u9999\u3002")}function Z3(){en.kiwi.happyUntil=Ge+3.6,Ct("wave",1.8),Wt("bell");let i=Hn("kiwi");fe(i?"\u7ED3\u8BC6\u65B0\u897F\u5170\u5947\u5F02\u9E1F\u300C\u6BDB\u7315\u7334\u300D\uFF01\u5706\u6EDA\u6EDA\u7684\u5B83\u6643\u7740\u957F\u5634\u55D2\u55D2\u5544\u98DF\u8FD8\u5439\u4E86\u58F0\u53E3\u54E8\uFF01":"\u6BDB\u7315\u7334\u6447\u7740\u7315\u7334\u6843\u4F3C\u7684\u5706\u8EAB\u5B50\uFF0C\u7528\u957F\u5634\u6B22\u5FEB\u5730\u5544\u7740\u82D4\u85D3\u866B\u5E72\u3002")}function $3(){if(!en||p.inRoom||p.layer||Xe)return[];let i=[],{elephant:e,pig:t,alpaca:n,deer:s,kiwi:r}=en;return Cn(e.position)<4.8&&i.push({x:e.position.x,z:e.position.z,name:"\u8DDF\u5927\u8C61\u8E29\u8E29\u80CC\u73A9",fn:W3}),Cn(t.position)<2.3&&i.push({x:t.position.x,z:t.position.z,name:"\u6478\u6478\u5C0F\u732A\u732A\u76AE",fn:X3}),Cn(n.position)<2.5&&i.push({x:n.position.x,z:n.position.z,name:"\u7ED9\u7F8A\u9A7C\u6BDB\u7403\u68B3\u6BDB",fn:q3}),Cn(s.position)<2.6&&i.push({x:s.position.x,z:s.position.z,name:"\u5582\u6885\u82B1\u9E7F\u4E00\u5BB6",fn:Y3}),Cn(r.position)<2.4&&i.push({x:r.position.x,z:r.position.z,name:"\u5582\u5947\u5F02\u9E1F\u6BDB\u7315\u7334",fn:Z3}),i}function qs(i,e,t,n,s){let r=e-i.position.x,o=t-i.position.z,a=dt(r,o);if(a>18)return i.position.x=e,i.position.z=t,!1;if(a<.12)return!1;let l=At(a,n*s);i.position.x+=r/a*l,i.position.z+=o/a*l;let c=Rn(r,o),h=c-i.rotation.y;return i.rotation.y+=Rn(k(h),ke(h))*At(1,s*8),!0}function J3(i){if(!en)return;let e=Ge,t=p.weather===1,n=p.time>=21||p.time<6,{elephant:s,giraffe:r,pig:o,alpaca:a,rabbits:l,capy:c,capyBaby:h,otter:u,ducks:f,flamingos:d,platypus:g,penguins:_,panda:m,redPanda:x,lemur:v,deer:S,fawn:M,kiwi:R,owl:A,steam:y}=en,b=p.day%7===0&&p.time>=9&&p.time<11.5&&!t,U=38.2+k(e*.24)*1.9,L=14.8+ke(e*.19)*1.5;if(e<s.massageUntil)U=39,L=16.4;else if(b){let K=e*.14;U=52+k(K)*26,L=4.2}else t?(U=35.2,L=11):n&&e>=s.happyUntil&&(U=35.6,L=11.4);let I=qs(s,U,L,1.35,i);if(e<s.massageUntil){let K=Rn(41.8-s.position.x,16.6-s.position.z);s.rotation.y+=Rn(k(K-s.rotation.y),ke(K-s.rotation.y))*At(1,i*6)}s.tick(e,I,t,n),r.tick(e);let C=!1,z=!1;if(e<o.followUntil&&!p.inRoom&&!p.layer&&!Xe){let K=p.x-o.position.x,me=p.z-o.position.z,Ve=dt(K,me);if(Ve>28)o.followUntil=0;else if(Ve>1.75)C=qs(o,p.x-K/Ve*1.4,p.z-me/Ve*1.4,Ve>4?3.8:2.35,i);else{let Q=Rn(K,me);o.rotation.y+=Rn(k(Q-o.rotation.y),ke(Q-o.rotation.y))*At(1,i*6)}}else p.time>=16.5&&p.time<20.5?(C=qs(o,-145.9+k(e*.6)*.35,-19.25+ke(e*.5)*.25,1.8,i),C||(o.rotation.y=-1.2)):n?(C=qs(o,49.8,14.6,1.5,i),z=!C):C=qs(o,51.2+k(e*.45)*2.8,18.6+ke(e*.36)*2.2,1.6,i);o.tick(e,C,t,z),qs(a,50.2+k(e*.22)*1.8,23.8+ke(e*.18)*1.5,.9,i),a.tick(e);let X=e<en.rabbitHappy;for(let K=0;K<l.length;K++){let[me,Ve,Q,ve]=l[K],We=se(k(e*(X?9:3.2)+ve));ct(me,Ve+k(e*.5+ve)*.45,.09+We*(X?.28:.08),Q+ke(e*.45+ve)*.4),me.rotation.y=Rn(ke(e*.5+ve),-k(e*.45+ve))}c.tick(e),h.tick(e+.7);for(let K=0;K<y.length;K++){let me=(e*.42+K*.33)%1;y[K].position.y=.52+me*.85,y[K].scale.setScalar(.11+.08*k(me*ye))}u.tick(e);for(let K=0;K<f.length;K++){let me=e*(.45+K*.14)+K*ye,Ve=66.2+ke(me)*(2.2-K*.65),Q=19+k(me)*(1.2-K*.25);ct(f[K],Ve,.21+.015*k(e*4+K),Q),f[K].rotation.y=Rn(-k(me)*2.2,ke(me)*1.2)}d.forEach(([K,,,me])=>K.tick(e,me));let j=e*.55;ct(g,61+ke(j)*1.05,.2,26.2+k(j)*.65),g.rotation.y=Rn(-k(j)*1.05,ke(j)*.65);let Y=e-en.penguinSlide;if(Y>=0&&Y<2.2){let K=At(1,Y/1.1);ct(_[0][0],bn(69.4,67.2,K),bn(1.32,.26,K),bn(27.6,28.4,K)),_[0][0].rotation.y=-1.3}else ct(_[0][0],69.5,1.32,27.6),_[0][0].rotation.y=-.8;_.forEach(([K,,,,me])=>K.tick(e,me)),m.tick(e),x.tick(e),v.tick(e);let ue=qs(S,61.2+k(e*.26)*2.4,-16.8+ke(e*.2)*1.8,1.1,i);S.tick(e,ue);let te=qs(M,S.position.x+1.2,S.position.z-.8,1.05,i);M.tick(e,te);let le=qs(R,68+k(e*.42)*1.8,-19.2+ke(e*.35)*1.3,1.2,i);R.tick(e,le),A.tick(e,n)}var Qi=[[-158,30.9,"\u8FC7\u78C5\u53F0","\u4EA4\u73ED\u524D\u8981\u4E00\u8D77\u5FF5\u51FA\u7BB1\u53F7\uFF0C\u96E8\u91CC\u5199\u7684\u7C89\u7B14\u5B57\u53C8\u6DE1\u4E86\u3002","scales",5,12],[-149,-46.7,"\u8865\u4F1E\u53F0","\u82B1\u5E8A\u7684\u6C34\u6F0F\u8FDB\u4E86\u4F1E\u6876\uFF0C\u5148\u628A\u6652\u67B6\u632A\u4E00\u6B65\u5427\u3002","mend",8,18],[-117,-125,"\u6652\u7248\u67B6","\u5E03\u6837\u8981\u80CC\u7740\u98CE\u6652\uFF0C\u8001\u7EC7\u673A\u90A3\u95F4\u5382\u623F\u6B63\u597D\u6321\u98CE\u3002","art",12,19],[-43,-111,"\u653E\u5B66\u89D2","\u7559\u4E0B\u534A\u8FB9\u957F\u51F3\u7ED9\u6765\u63A5\u5B69\u5B50\u7684\u5BB6\u957F\u3002","chalk",15,18],[35,-115,"\u6362\u4E66\u4EAD","\u4E66\u91CC\u5939\u7684\u65E7\u8F66\u7968\uFF0C\u80FD\u6362\u6765\u4E00\u4E2A\u6545\u4E8B\u3002","book",10,19],[138,-128,"\u5348\u95F4\u5531\u7247\u644A","\u4E0B\u697C\u53EA\u591F\u542C\u4E00\u9996\u6B4C\uFF0C\u56DE\u6765\u8FD8\u5F97\u53BB\u5F00\u4F1A\u3002","music",12,14],[133,-41,"\u9999\u6599\u94FA","\u4E0A\u9762\u7684\u623F\u79DF\u53C8\u6DA8\u4E86\uFF0C\u5148\u8DDF\u9694\u58C1\u5408\u79DF\u95E8\u524D\u8FD9\u534A\u5F20\u684C\u5B50\u3002","spice",16,23],[143,36,"\u591C\u73ED\u70ED\u8336","\u95E8\u7981\u8FC7\u4E86\u5341\u70B9\u624D\u653E\u6E05\u6D01\u63A8\u8F66\u8FDB\u6765\u3002","tea",19,24],[-130,109,"\u4FEE\u978B\u51F3","\u7801\u5934\u7684\u4EBA\u628A\u4E24\u53CC\u978B\u4EA4\u66FF\u7A7F\uFF0C\u4E00\u53CC\u603B\u5728\u4FEE\u3002","mend",6,13],[5,108,"\u542C\u96E8\u53F0","\u82B1\u56ED\u5F88\u5B89\u9759\uFF0C\u6765\u8C03\u7434\u7684\u5E08\u5085\u5F97\u5750\u4E24\u8D9F\u8F66\u3002","music",14,18],[127,105,"\u516C\u7528\u667E\u67B6","\u8C01\u90FD\u4E0D\u7528\u591A\u4ED8\u4E00\u4EFD\u70D8\u5E72\u94B1\uFF0C\u96E8\u5929\u5C31\u9EBB\u70E6\u4E9B\u3002","dry",8,16],[-149,147,"\u6652\u7F51\u573A","\u4E00\u6761\u6761\u637B\u7D27\uFF0C\u4E0B\u4E00\u573A\u98CE\u6765\u4E4B\u524D\u5F97\u8865\u5B8C\u3002","nets",6,15],[24,148,"\u6E05\u6668\u83DC\u644A","\u5148\u628A\u5E26\u9732\u6C34\u7684\u83DC\u7559\u7ED9\u65E9\u73ED\u4E0B\u5DE5\u7684\u4EBA\u3002","spice",5,11],[147,148,"\u4E49\u8BCA\u5019\u8BCA\u89D2","\u5750\u4E00\u4F1A\u513F\uFF0C\u53BB\u8BCA\u6240\u524D\u5148\u91CF\u91CF\u8EAB\u9AD8\u3002","chalk",9,16],[-25,-8.8,"\u5F04\u53E3\u62A5\u680F","\u65E9\u996D\u644A\u7684\u84B8\u6C7D\u906E\u4F4F\u4E86\u8F6C\u89D2\u955C\uFF0C\u64E6\u4E00\u64E6\u518D\u9A91\u8F66\u3002","mirror",5,10],[10,18.6,"\u8F66\u5E93\u4EA4\u6362\u65E5","\u628A\u591A\u4F59\u7684\u8349\u76AE\u6362\u6210\u5C0F\u77F3\u5B50\uFF0C\u518D\u628A\u65E7\u70E4\u7089\u7ED9\u90BB\u5C45\u3002","grill",14,19],[-9,14,"\u5DF7\u53E3\u501F\u4F1E","\u56DE\u6536\u7684\u74F6\u5B50\u6D17\u51C0\uFF0C\u96E8\u5929\u62FF\u6765\u63D2\u4E00\u679D\u8584\u8377\u3002","pots",7,12],[14,-6.2,"\u8857\u89D2\u996E\u6C34","\u63A5\u5B69\u5B50\u524D\u5148\u704C\u6EE1\u6C34\u74F6\u3002\u957F\u6905\u4E0B\u7761\u7740\u4E00\u53EA\u732B\u3002","water",15,19],[-53,-7.7,"\u8857\u8FB9\u82B1\u56ED","\u95E8\u53E3\u7684\u4E24\u6237\u4EBA\u5BB6\u8F6E\u6D41\u7ED9\u8FD9\u6392\u82B1\u6D47\u6C34\u3002","garden",9,15],[-30,64.9,"\u7801\u5934\u7EF3\u7ED3","\u5CB8\u5899\u68C0\u4FEE\u6682\u505C\u9760\u8239\uFF0C\u9A91\u8F66\u7684\u4EBA\u6539\u4ECE\u8857\u540E\u7ECF\u8FC7\u3002","nets",7,17],[-34,-49,"\u96E8\u68DA\u68CB\u5C40","\u9635\u96E8\u518D\u5927\uFF0C\u697C\u4E0B\u7684\u68CB\u4E5F\u4E0D\u4F1A\u505C\u3002","chess",13,20],[54,-45,"\u6A59\u6811\u5C0F\u5E7F\u573A","\u4E2D\u5348\u628A\u6905\u5B50\u653E\u56DE\u6811\u5F71\u91CC\uFF0C\u665A\u4E0A\u518D\u6446\u51FA\u6765\u5403\u996D\u3002","orange",17,22],[-56,23,"\u5171\u7528\u5DE5\u5177\u7BB1","\u5B69\u5B50\u628A\u65E7\u96E8\u9774\u5F53\u80B2\u82D7\u676F\uFF0C\u7B49\u660E\u5929\u6765\u8BA4\u9886\u3002","grow",7,12]],h1=[ln,re,_n,nn,on,ln,Ye,re,_t,$,Re,ln,on,nn,Ye,re,_t,on,_n,ln,Me,rt,Ht];function kd(i){let e=Qi[i];return p.time>=e[5]&&p.time<e[6]}function K3(i){let[e,t,n,s,r,o,a]=Qi[i],l=kd(i),c=p.visitedStalls[i]===p.day;Lt(n,(l?s:"\u6728\u724C\u7FFB\u5230\u4E86\u80CC\u9762\u3002")+"<p>"+o+" \u2013 "+a+" \u65F6\u3000"+(p.rain?"\u96E8\u4E2D\u7684\u8857\u574A":"\u4ECA\u5929\u7684\u8857\u574A")+"</p>",[[l?c?"\u518D\u804A\u51E0\u53E5":"\u4E00\u8D77\u642D\u628A\u624B":"\u5728\u624B\u8D26\u4E0A\u8BB0\u4E0B\u65F6\u95F4",()=>{l&&!c?(p.visitedStalls[i]=p.day,pn("\u8857\u574A\u5370\u8BB0"),Ct("work",3),Ci(.25),fe("\u7559\u4E0B\u4E00\u4E2A\u8857\u574A\u5370\u8BB0 \xB7 "+s,6)):fe(l?s:"\u4E0B\u6B21 "+o+" \u70B9\u8DEF\u8FC7\u8FD9\u91CC\u3002",5)}],...i===2||i===4||i===1?[["\u8857\u574A\u7684\u6765\u4FE1",()=>P1(i===2?1:i===4?0:2)]]:[]])}function j3(i){let[e,t,n,s,r]=Qi[i],o=h1[i],a=O(Je(e,t),e,.065,t-1.44);$t(e,t,n,()=>K3(i),1.52),vt(e,t-1.44,2.31,.85),Xn(a,0,0,4.08,2.35,.016);let l=["garden","grow","orange","water","chess","grill"].includes(r);if(D(a,l?13080423:11770243,0,-.013,0,3.84,.042,1.84,"paving"),!l&&!["dry","nets","art","mirror","chalk"].includes(r)){for(let c of[-1,1])W(a,de,c*1.31,1.31,-.24,.088,2.62);Qo(a,0,2.76,-.53,3.14,o),E(a,o,0,.44,0,2.45,.85,.87,.064,"wood"),E(a,$,0,.9,0,2.61,.115,1,.054)}if(r==="art"||r==="dry"||r==="nets"){for(let c of[-1,1])W(a,Re,c*1.54,1.2,0,.127,2.45);if(r==="nets"){for(let c=-7;c<=7;c++)for(let h of[-1,1])Ke(a,it,[c*.17,2.3,0],[c*.17+h*.45,.6,0],.02);Ke(a,Ne,[-1.55,2.31,0],[1.55,2.31,0],.067);for(let c=0;c<4;c++)Kt(a,Re,.86,.12+c*.09,.34,.4,.054,!0)}else zo(a,0,2.2,0,i);bi(a,-.82,.07,.22,_t,1)}else if(r==="mirror"||r==="chalk"){for(let c of[-1,1])W(a,de,c*1.1,1,0,.096,2);E(a,Ne,0,1.44,0,2.51,1.38,.18),D(a,re,0,1.44,.11,2.39,1.27,.064);for(let c=0;c<6;c++)D(a,[wt,Me,rt][c%3],c*.35-.86,1.46+fn(.19),.16,.31,.52,.031).rotation.z=fn(.19);r==="mirror"&&(W(a,Ye,.97,1.36,0,.126,2.76),B(a,_t,.97,2.55,0,.82,.82,.22),Kt(a,Ye,.97,2.55,.09,.41,.056))}else if(r==="garden"||r==="grow"||r==="pots"){for(let c=-2;c<=2;c++)Tn(a,.58*c,l?.1:.97,0,.46+Dn()*.35,c%2?Re:o);if(r==="grow"){for(let c of[-1,1])Ke(a,Re,[c,0,0],[c,2.1,0],.072);for(let c=0;c<4;c++)D(a,de,0,.99+c*.26,0,2.48,.12,.09);for(let c=-2;c<=2;c++)D(a,re,c*.38,1.42,.11,.067,.94,.08),D(a,$,c*.38,1,.14,.3,.24,.07)}}else if(r==="water"){W(a,on,0,.72,0,.48,1.44),W(a,re,0,.78,.39,.59,.35,1.4),W(a,_t,0,.951,.39,.75,.02),Ke(a,$,[0,1.31,0],[0,1.31,.38],.09);for(let c of[-1,1])Tn(a,c*1.33,0,0,.79)}else if(r==="chess"||r==="orange"){if(W(a,de,0,.35,0,.37,.72),D(a,it,0,.76,0,1.34,.09,1.12),r==="chess")for(let c=0;c<8;c++)for(let h=0;h<8;h++)(c+h)%2&&D(a,Ne,c*.13-.45,.81,h*.13-.45,.13,.02,.13),(h===0||h===7)&&W(a,h?Ye:wt,c*.13-.45,.87,h*.13-.45,.09,.12);else{bi(a,0,.83,0,Me),W(a,de,1.53,1.4,0,.21,2.8),ut(a,qn,on,1.53,2.93,0,3.25,2.4,3.15,"canopy");for(let c=0;c<17;c++)B(a,Me,1.53+1.44*k(c*2.4),2.56+fn(.52),1.44*ke(c*2.4),.27)}for(let c of[-1,1])W(a,o,c,.26,0,.64,.52)}else if(r==="grill"){for(let c of[-1,1])Ke(a,pe,[c*.36,0,0],[0,.95,0],.074);B(a,Ye,0,.97,0,1.32,.98,1.24),W(a,pe,0,.99,0,1.34,.085),E(a,Ne,0,1.47,0,.34,.11,.12);for(let c=0;c<8;c++)ut(a,Ki,12624766,fn(1.74),.05,.62+fn(.21),.47,.23,.38);Tn(a,-1.21,0,0,.67)}else if(r==="music"){E(a,de,0,1.21,0,1.14,.46,.73);for(let c of[-1,1])Kt(a,pe,c*.29,1.2,.37,.16,.052);bi(a,-.91,.98,0,o,1)}else if(r==="mend"){Kt(a,pe,-.54,1.39,0,.45,.066);for(let c=0;c<10;c++)Ke(a,$,[-.54,1.39,0],[-.54+.44*ke(c*.65),1.39+.44*k(c*.65),0],.017);bi(a,.65,.97,0,o,1)}else{for(let c of[-1,1])bi(a,c*.61,.98,0,c<0?Me:Ye,r!=="spice");if(r==="tea")for(let c=-1;c<=1;c++)W(a,$,c*.31,1.49,.18,.2,.32)}}function Q3(){Qi.forEach((i,e)=>j3(e));for(let[i,e,t,n,s]of[[-185,-39,-95,-40,2.7],[-181,-120,-106,-120,1.9],[97,-45,179,-40,3.1],[11,-115,72,-112,2.8],[-70,133,71,133,2.1],[97,-132,187,-128,4.7],[-14,-14,-7,-20,1.7],[-72,49,-24,49,1.35],[32,-27,70,-27,1.26],[-70,25,-38,25,1.4]]){let r=Math.ceil(dt(i-t,e-n)/2);for(let o=0;o<r;o++){let a=o/r,l=bn(i,t,a),c=bn(e,n,a)+s*k(a*6.28),h=Je(l,c);if(ut(h,Ki,13021849,l,.03,c,5,.065,3.36,"paving"),o%3===0){for(let u of[-1,1])if(!(o%6===0&&u<0))for(let f=0;f<6;f++)ut(h,Ki,f%2?11056471:Ht,l+fn(1.18),.16,c+u*2+fn(.48),.97,.57,.76,"canopy")}}}for(let[i,e,t]of[[-139,-21,4.42],[-163,-21,4.7],[112,-40,13],[155,-39,12]]){let n=Je(i,e);for(let s of[-1,1])W(n,de,i,1.95,e+s*t/2,.094,3.9);for(let s=0;s<10;s++){let r=o=>[i,3.87-.68*k(ye*o/10),e+t*(o/10-.5)];if(Ke(n,pe,r(s),r(s+1),.043),s%2){let[o,a,l]=r(s);B(n,s%3?rt:Me,o,a-.23,l,.32,.49,.32)}}}for(let i=0;i<17;i++){let e=-10.39+Dn()*.51,t=8+Dn()*16;se(t-16.7)>1.2&&Tn(Je(e,t),e,.04,t,.29+Dn()*.26,i%2?de:_t)}for(let i of[-1,1])for(let e=0;e<5;e++){let t=-64+i*1.33,n=25+e*1.27,s=Je(t,n);D(s,de,t,.255,n,.128,.42,1.3,"wood"),i===1&&D(s,Ne,t-1.33,.17,n,2.61,.18,1.21),W(s,Re,t,.94,n,.065,1.82),Ke(s,on,[t,.4,n],[t+.18*i,1.72,n+.09],.04);for(let r=0;r<6;r++){let o=r*.2;ut(s,Ji,r%2?Ht:on,t+fn(.16),.56+o,n,.43,.17,.42,"canopy"),B(s,r%2?Ye:Me,t+.15,.57+o,n+.14,.162)}}for(let i=0;i<10;i++){let e=-76+i*1.52,t=64.85,n=Je(e,t);i%2===0&&qr(O(n,e,.09,t,.62)),W(n,re,e,.64,66.29,.134,1.24),i<9&&Ke(n,de,[e,1.11,66.29],[e+1.53,1.11,66.29],.13)}for(let i=0;i<28;i++)D(Je(-8,17),pe,-8.56,.071,7+i*.69,.26,.035,.46)}var u1=[],eM=[],f1=[],d1=[];function Uo(i,e,t,n){let s=O(et,i,Is(i,e)+.073,e);n(s),dn(s),u1.push({x:i,z:e,test:t,o:s})}function kr(i,e,t,n,s){let r=O(i,e,t,n);D(r,Ne,0,.072,0,.86,.14,.57,"wood");for(let o of[-1,1])for(let a of[.12,.26])D(r,Re,0,a,.28*o,.87,.108,.038,"wood"),D(r,de,.425*o,a,0,.053,.115,.55,"wood");for(let o=0;o<8;o++)if(s===0){let a=O(r,(o-3.5)*.095,.32,0,.06);D(a,[re,Ye,ln,$][o%4],0,0,0,.087,.36+.08*k(o),.34),D(a,it,0,.085,.176,.057,.038,.01)}else ut(r,Ki,[Me,12271913,Ht][s%3],(o%4-1.5)*.195,.291,.21*(Math.floor(o/4)-.5),.233,.262,.23)}function wm(i,e,t,n,s){let r=O(i,e,t,n);W(r,pe,0,.296,0,.037,.5),W(r,s,0,-.16,0,.412,.492,1,"felt",12);for(let o of[-1,1])W(r,Ne,0,-.16+o*.261,0,.32,.069);On(r,0,-.18,.116,.267),Ke(r,Me,[0,-.39,0],[0,-.69,0],.047)}function tM(){let i=js;js=82123;for(let[t,n]of[[-113,-127.6],[-153,-39.9],[17,105],[110,-37],[141,32],[-39,-141],[67,18],[-124,142]]){let s=Je(t,n);Xo(s,t,n),eM.push([t,n]),$t(t,n+.93,"\u5750\u4E0B\u770B\u8857\u666F",()=>{Js={x:p.x,z:p.z,outdoor:!0},Bn=!1,oi=!0,p.x=t-.29,p.z=n+.12,p.facing=0,fe("E \u8D77\u8EAB \xB7 Y \u770B\u8857\u574A\u8FD1\u51B5")},1.31),D(s,$,t+.67,.604,n,.51,.027,.36).rotation.y=.16;for(let r=0;r<4;r++)D(s,pe,t+.69,.62,n+.054*r-.096,.34,.01,.015)}Uo(-111,-129.92,(t,n)=>t>=9&&t<21&&n!==1,t=>{for(let n=-1;n<=1;n++)kr(t,n,.08,.08,0);tn(t,"\u4E00\u672C\u6362\u4E00\u672C",0,.74,.06,1.44,.4,"#913d31"),Ke(t,de,[0,.05,0],[0,.94,0],.07)});for(let t=0;t<4;t++)Uo(113,-33.8,(n,s)=>s!==1&&n>7&&n<22&&(p.season||0)===t,n=>{let s=[re,rt,_n,ln][t];D(n,Re,0,.46,0,1.97,.88,.87,"wood");for(let r=-1;r<=1;r++)t===1?Tn(n,r*.59,.91,0,.54):t===3?(W(n,$,r*.54,1.03,0,.34,.27),W(n,s,r*.54,1.17,0,.36,.06)):ut(n,qn,t?v1:Ht,r*.54,1.08,0,.57,.41,.54);tn(n,["\u51B0\u897F\u74DC","\u6625\u82D7","\u5357\u74DC","\u70ED\u8C46\u6D46"][t],0,.59,.454,1.27,.455)});for(let[t,n]of[[123,37],[23,37]]){let s=Je(t,n);for(let r of[-1,1])D(s,pe,t+r*1.88,1.38,n-1.21,.112,2.8,.117,"steel");E(s,re,t,2.86,n-.78,4.45,.23,1.56,.098),D(s,it,t,2.71,n-.08,4.43,.075,.068),D(s,ln,t,1.32,n-1.19,3.79,.11,.1),tn(s,"B2   \u6CB3\u6E7E\u73AF\u884C",t,2.03,n-1.17,2.33,.55)}let e=O(Je(-15,-151),-15,0,-151);for(let t of[-1,1])D(e,re,.65*t,3.5,0,.19,7,.3);E(e,$,0,6.64,0,2.12,2.52,.74,.19);for(let t=0;t<12;t++)D(e,_n,.68*k(t*ye/6),6.6+.68*ke(t*ye/6),.397,.066,.137,.056).rotation.z=-t*ye/6;Ke(e,pe,[0,6.6,.42],[-.31,6.93,.42],.089),Ke(e,pe,[0,6.6,.42],[.54,6.69,.42],.072),W(e,re,0,8.21,0,3.32,.91,.16,"steel",4).rotation.y=.786;for(let t=-1;t<2;t++)wm(e,t*.47,5.36,.15,t?Ye:Me);for(let t=102;t<165;t+=9){let n=Je(t,-33);for(let s=0;s<7;s++){Ke(n,pe,[t+(s-3)*1.15,4.05+(s-3)**2*.058,-32.84],[t+(s-2)*1.15,4.05+(s-2)**2*.058,-32.84],.044);let r=s-3;wm(n,t+r*1.15,3.54+r*r*.058,-32.84,[_n,Me,re][s%3])}Uo(t,-31.93,(s,r)=>s>16&&s<23.5&&r!==1,s=>{for(let r=-1;r<=1;r++)kr(s,r,.08,0,1+(t+r)%3);for(let r of[-1,1])W(s,pe,r*1.28,1.25,-.27,.071,2.5),On(s,r*1.28,2.14,-.1,.33);Qo(s,0,2.61,-.42,3.06,t%2?re:Ye)})}for(let[t,[n,s,,,r,o,a]]of Qi.entries())Uo(n,s-1.14,(l,c)=>l>=o&&l<a&&c!==1,l=>{let c=O(l,t%2?-1.28:1.28,0,0,.17);[4,1,5,14,18].includes(t)?kr(c,0,.02,0,0):[3,10,17,20,13,21,8].includes(t)?(W(c,de,0,.34,0,.23,.66),W(c,$,0,.664,0,.77,.085),W(c,re,0,.812,0,.216,.22,1.12,"glaze"),Kt(c,re,.12,.81,0,.074,.021)):[12,6,16,22,15].includes(t)?kr(c,0,0,0,t%3+1):(D(c,h1[t],0,.26,0,.61,.49,.48),D(c,wt,0,.26,.25,.19,.48,.015))}),Uo(n,s-1,(l,c)=>c===1||c===2,l=>{let c=t%2?-1.34:1.34;W(l,Ne,c,1.04,0,.048,2.08),W(l,t%2?re:rt,c,2.09,0,1.77,.39,.074,"felt",12)});for(let t=0;t<7;t++){let n=O(et),s=[4815472,15839058,9351867,9518634,$][t%5];E(n,s,0,.61,0,3.32,.88,1.62,.32),E(n,pe,-.18,1.14,0,2.27,.88,1.52,.27,"glass"),E(n,s,-.18,1.62,0,2.27,.18,1.52,.078),t%3===0&&(E(n,$,-.65,1.46,0,2.09,1.74,1.67,.15),D(n,re,-.62,1.25,.84,2.09,.21,.03));for(let r of[-1,1]){D(n,s,.03,1.29,.742*r,.12,.58,.096),E(n,wt,1.62,.76,.48*r,.122,.181,.32,.06),E(n,Ye,-1.62,.76,.48*r,.122,.181,.32,.06);for(let o of[-1,1]){let a=O(n,o*1.12,.36,r*.77);a.rotation.x=1.571,W(a,pe,0,0,0,.668,.23),W(a,$,0,r*.127,0,.369,.052)}}dn(n),Xn(n,0,0,4.11,2.33,.052),f1.push(n)}for(let t=0;t<13;t++){let n=O(et);for(let s of[-1,1])ut(n,Ji,s===1?Me:$,s*.072,0,0,.189,.084,.156).rotation.z=s*.41;d1.push(n)}js=i}function nM(){let i=p.time,e=p.weather,t=Xe||p;for(let n of u1)n.o.visible=!p.inRoom&&!p.layer&&dt(n.x-t.x,n.z-t.z)<62&&n.test(i,e);for(let[n,s]of f1.entries()){let r=n%2?1:-1,o=(Ge*(n===6?4.3:5.3)+n*56)%406-203,a=r*o,l=(n<4?-82:140)+r*2.04+Od(a,n<4?-82:140);s.visible=!p.inRoom&&!p.layer&&(n%3===0||i>6&&i<22)&&dt(a-t.x,l-t.z)<94&&dt(a-p.x,l-p.z)>2.23,s.visible&&(ct(s,a,In(a,l)+.046,l),s.rotation.y=r===1?0:ye)}for(let[n,s]of d1.entries()){let[r,o]=Qi[n*7%23],a=Ge*1.55+n;s.visible=e!==1&&i>6&&i<18&&p.season!==3&&dt(t.x-r,t.z-o)<34,s.visible&&(ct(s,r+k(a)*2,In(r,o)+1.18+.26*k(a*2),o+ke(a*.73)),s.rotation.y=a,s.rotation.x=k(a*12))}}var ml=O(et),Xh=O(et),qh=O(et);function iM(){let i=O(et);y3(i),v3(),M3();for(let[e,t,n,s]of Ti.roads){let r=n-e,o=t-s,a=dt(r,o),l=O(i,e,0,-t,-Rn(o,r));l.userData.street=!0,r&&(t===82||t===-140)&&(l.userData.avenue=-t);for(let[c,h,u]of[[12.8,.016,14402462],[8.7,.026,16113347],[8.2,.034,9801095]])D(l,u,a/2,h+(r?.003:0),0,a,.015,c,c===8.2?"road":"paving");for(let c=3;c<a;c+=6){let h=e+r*c/a,u=-t+o*c/a;se(u-83)<16||se(se(h)-82)<6&&r||!r&&At(se(u),se(u+82),se(u-42),se(u-140))<6||(t!==0&&D(l,$,c,.048,0,2,.01,.119),l.userData.avenue&&(u+=Od(h,-t)),c%24===3&&h3(Je(h,u),h+(r?0:5.76),u+(r?5.82:0)))}}for(let e of[-82,82,0])for(let t of[-82,0,42,140])if(!(!e&&t>42))for(let n=-3;n<=3;n++)for(let s of[-1,1])D(i,wt,e+s*6,.055,t+n,2,.012,.49);for(let e of[-82,82])for(let t=0;t<30;t++){let n=.49*k((t+.5)*ye/30);D(i,10062726,e,n-.064,68.5+t,12,.237,1.01).rotation.x=-.051*ke(t*ye/30);for(let s of[-1,1]){let r=e+s*5.9;D(i,$,r,n+.34,68.5+t,.21,.7,1.01),D(i,re,r,n+.81,68.5+t,.32,.21,1.06)}}for(let e of[-.71,.71])D(i,pe,0,.061,e,384,.03,.084);for(let e=-190;e<192;e+=20)W(i,re,e,2.81,-3.19,.142,5.6),D(i,re,e,5.58,-1.45,.13,.16,3.8);D(i,Ne,0,5.53,0,384,.033,.048),Fd(i);for(let e=-186;e<190;e+=19)for(let t of[66,100])se(se(e)-82)>8&&se(e)>73&&Oi(e,t,4+Dn()*3);dn(i)}function sM(){let i={1:"cargo",7:"shop",16:"lane",17:"guest",32:"north",37:"print",43:"court",50:"library",52:"commons",61:"cafe",62:"supper",70:"studio",71:"office",82:"west",88:"villa",89:"music",95:"strand",101:"east",104:"clinic"},e={0:"\u51B7\u94FE\u4ED3",2:"\u7EF4\u4FEE\u5E93",3:"\u6CB3\u8FD0\u8F6C\u4ED3",5:"\u591C\u73ED\u98DF\u5802",6:"\u4E91\u541E\u94FA",9:"\u5C0F\u96EA\u7406\u53D1",11:"\u7CD6\u6C34",13:"\u4FEE\u4F1E",14:"\u65E7\u5F71\u7247",15:"\u5357\u98CE\u5496\u5561",16:"\u67DA\u706F\u91CC 16",17:"27 \u53F7",89:"\u542C\u6F6E\u5385",19:"\u7D20\u9762",21:"\u4FEE\u8F66",22:"\u9488\u7EC7\u4F5C\u574A",23:"\u8C46\u82B1",29:"\u663C\u591C\u6D17\u8863",36:"\u8001\u7EC7\u673A",38:"\u7EC7\u7269\u5C55",39:"\u8D64\u571F\u9676\u574A",40:"\u72EC\u7ACB\u4E66\u5C4B",41:"\u952F\u6728\u95F4",42:"\u6253\u7248",44:"\u793E\u533A\u8D85\u5E02",48:"\u5317\u82D1\u6258\u80B2",49:"\u677E\u5EAD\u5C0F\u5B66",54:"\u4E91\u53F0\u53CC\u5854",55:"\u4E91\u53F0\u4E1C\u5EA7",57:"\u521B\u4E1A\u5DE5\u573A",58:"\u4E91\u4EAB\u9910\u5385",59:"Chai \u8336",60:"\u9999\u6599\u884C",63:"Roti",64:"\u5C0F\u98DF\u5802",65:"\u5357\u6D0B\u767E\u8D27",66:"Re:Use",67:"\u7C73\u7C89",68:"\u4FEE\u8868",69:"Bakery",72:"\u6F6E\u95E8\u5927\u9152\u5E97",73:"\u79D1\u6280\u9986",74:"\u6E2F\u6E7E\u5348\u9910",75:"\u8BBE\u8BA1\u4E8B\u52A1\u6240",77:"\u9020\u8239\u574A",79:"\u4FEE\u7406",81:"\u7535\u673A\u793E",83:"\u5E06\u5E03\u884C",85:"\u78E8\u574A",92:"\u6587\u5177",93:"\u65E9\u9910",94:"\u6742\u5FD7",96:"\u6258\u7BA1",97:"\u6C64\u5C4B",98:"\u836F\u5C40",99:"\u852C\u679C",100:"\u5496\u5561",105:"\u6CB3\u6E7E\u9605\u89C8\u5BA4"};Ti.blocks.forEach(({id:n,k:s,x:r,y:o,w:a,d:l,n:c,a:h},u)=>{[36,39,41,42,57,77,79,83,85,97,99,28,25,33,11].includes(u)&&(h+=(u%2?-1:1)*(u>35?4.3:7.7)),u>=59&&u<66&&(o+=1.46*k(u*1.2)),[21,24,26,30,34,13,10].includes(u)&&(o+=.98);let f=Yh.get(u)?.id||i[u],d=u>=5&&u<=12||u>=59&&u<=65||["clinic","yards","strand"].includes(n)||u===74||u===75;l1(n,s,r,-o,a,l,s==="site"?6:c,u,Yh.get(u)?.name||e[u]||cl.find(g=>g.id===f)?.name||"",(d?ye:0)+h*ye/180,f)});for(let n of Qs){if(Yh.has(n.num)||!n.title||n.key&&cl.some(o=>o.id===n.key)||["guest","floral","music"].includes(n.key))continue;let s=/书|影片|阅览|杂志/.test(n.title)?[["\u9ED1\u80F6\u5531\u7247",24],["\u65E7\u753B\u62A5",7]]:/咖啡|Koffie|Kopi/.test(n.title)?[["\u5357\u98CE\u5496\u5561",12]]:/花舍|超市|蔬果|百货/.test(n.title)?[["\u6842\u82B1",5],["\u82B1\u79CD",2],["\u67DA\u5B50",3]]:/食|汤|茶|早餐|面|午餐|Pain|Chai|Pan|Roti|Bakery|麦穗|便当|豆花|米粉/.test(n.title)?[["\u6C64\u9762",8],["\u8C46\u4E73\u9762\u5305",5]]:null,r=Ti.places.find(o=>o.id===n.id);$t(n.dx,n.dz,n.title,()=>s?Tl(n.title,6,22,...s):Lt(n.title,r.use+"<p>"+j1[Ti.places.indexOf(r)]+"</p>",[["\u67E5\u770B\u8857\u533A",()=>jo(Ti.places.indexOf(r))]]))}for(let n of[-62.5,-37.5,-12.5,12.5,37.5,62.5]){let s=Je(n,108);Si(n,107,22,10,4),E(s,$,n,.099,106,10.6,.2,5.6,.1),E(s,5618873,n,.198,106,10,.13,5,.05,"water"),ud(s,n+7.53,107),Oi(n-8,106,5.7),vt(n,106,10,5);for(let r of[-1,1])vt(n+r*11,116,1.08,25.9);for(let r of[-1,1])E(s,Ht,n+r*11,.63,116,1.1,1.26,26,.36,"grass")}for(let[n,s,r,o]of[[-52,-117,35,8],[-35,-147,27,8],[24,-123,25,20],[134,-185,30,7],[135,-130,13,12],[98,-169,10,32],[111,-45,28,9],[-146,-51,9,14],[-102,37,14,6],[-45,48,41,6],[111,103,30,6],[-149,103,39,6],[164,102,29,6],[109,64,29,5],[-158,-149,58,7],[17,-53,13,31]]){Si(n,s,r,o,Math.ceil(r*o/12));for(let a=-r/2+2;a<r/2;a+=7)Oi(n+a,s+fn(o*.28),4+Dn()*3.7);Xo(Je(n,s),n,s+o*.5+.18)}for(let n of[98,106,114,123,131,139,148,156,164,174,182]){ko(n,-33,xn(["\u665A\u5E02 \xB7 \u67D1\u6A58","Makan","\u8336\u70B9","Mesa","\u9EBA\u5C4B"]),[["\u67DA\u5B50",3],["\u6C64\u9762",8]],xn([re,Ye,Re]),7,24);let s=Je(n,-33);for(let r=-2;r<=2;r++)On(s,n+r*1.8,3.66+.11*r*r,-33,.42);Ke(s,Ne,[n-4.5,4.42,-33],[n+4.5,4.42,-33],.055)}for(let n of[40,48,56,64])ko(n,-7.4,"\u82B1\u5E02",[["\u6842\u82B1",5],["\u82B1\u79CD",2]],on);for(let n of[-171,-122,-104])Ld(Je(n,33),n,33);for(let n of[-180,-168,-147,-135,-114,-101]){let s=Je(n,45);for(let r=0;r<(n%2?2:1);r++){let o=xn([Ye,re,Re,ln]);E(s,o,n,1.37+r*2.63,45,8.81,2.61,3.02);for(let a=-4;a<=4;a+=.48)D(s,Yt(o,.74),n+a,1.37+r*2.63,46.57,.17,2.37,.16)}vt(n,45,8.8,3)}for(let[n,s]of[[-188,-133],[-151,-105],[-189,157],[-91,157]]){let r=Je(n,s);W(r,_n,n,9,s,3.53,18,.58,"brick");for(let o of[0,1,2])W(r,$,n,17-o*1.1,s,2.38,.41)}for(let n=-187;n<-92;n+=2)D(Je(n,-155),de,n,.076,-155,.41,.086,3);for(let n of[-156,-154])D(Je(-140,n),pe,-140,.137,n,98,.14,.122);for(let n=0;n<5;n++){let s=-177+n*6,r=Je(s,-121);W(r,n%2?re:_n,s,1,-121,1.3,2,.51),Kt(r,Re,s,2.6,-121,1.24,.22)}let t=Je(131,23);E(t,_t,131,22,21,18,3.46,5,.55,"glass");for(let n of[20.3,23.7])E(t,$,131,n,21,18,.39,5.51);for(let n of[100,130,162,180])Si(n,36,12,3),Oi(n,36,4.1);for(let n of[13,37,66,-63,-35]){let s=n>0?-113:-111;fd(n,s,_t)}for(let[n,s]of[[23,-125],[-55,-118],[45,15]]){let r=Je(n,s);for(let o of[-1,1])for(let a of[-1,1])Ke(r,Ye,[n+o*1.8,.06,s+a],[n+o*1.8,3,s],.16);E(r,Me,n,3,s,4,.2,.2);for(let o of[-1,1]){for(let a of[-1,1])Ke(r,Ne,[n+o+.34*a,3,s],[n+o+.34*a,.67,s],.044);E(r,re,n+o,.65,s,.91,.12,.51)}}for(let[n,s]of[[-145,-55],[-151,-51],[-163,-22],[-126,-22],[-149,-90],[156,-40],[50,30]])Vh(Je(n,s),n,s,4.89);Wh(-141.4,-22.37),Wh(40,-29),Wh(45,146),ko(-146,37,"\u8239\u5DE5\u7076",[["\u8239\u575E\u5957\u9910",13]],Ye),E(ml,de,-139,1.5,-39,5,3,.36),tn(ml,"\u4F4F\u6237\u901A\u9053 \xB7 \u5F85\u8BAE",-139,2,-38.77,3,.62),E(qh,_t,-139,3,-39,5,.23,4);for(let n of[-1,1])W(qh,de,-139+n*2.32,1.52,-39,.23,3);D(Xh,de,-10,-.08,83,4,.29,31,"wood");for(let n of[-1,1]){D(Xh,re,-10+n*1.94,.96,83,.16,.16,30);for(let s=68;s<99;s+=2)W(Xh,$,-10+n*1.94,.49,s,.13,.99)}for(let[n,s]of[[-55,71],[-41,72],[61,71],[151,95],[-141,94]]){let r=Je(n,s);B(r,Ye,n,-.16,s,4.81,1.18,1.87),B(r,it,n,.27,s,4.08,.52,1.46),W(r,de,n,1.64,s,.103,3.2),E(r,wt,n+.65,2.5,s,1.25,1.13,.087)}rM(),Q3(),tM(),x3();for(let n of Bo.values())Fd(n.p),dn(n.p);ml.position.y=qh.position.y=In(-139,-39)}function rM(){for(let[i,e]of Ti.places.entries())for(let[t,n,s,r]of e.box){let o=[11840660,14004117,12557184,13287059,14864038,14076336,14066042,11254962,13348746,10535805,14334615,11906201,14596496,15124122][i]||[13286044,11782009,12627872][i%3],a=Je((t+s)/2,-(n+r)/2);D(a,o,(t+s)/2,.018,-(n+r)/2,s-t-.2,.007,r-n-.2,"paving")}for(let i of Qs){let{x:e,z:t,k:n,id:s,w:r,d:o,num:a,dx:l,dz:c,rot:h,h:u}=i;if(n==="site")continue;let f=Je(e,t),d=O(f,e,0,t,h);if(D(d,11440759,0,.024,0,r+.96,.003,o+.95,"paving"),s!=="lane"){if(s==="villa")for(let g of[-1,1]){E(d,$,g*r*.28,3.42,-o/2-.81,r*.43,.22,1.95);for(let _=0;_<=8;_++)D(d,re,g*r*.28+r*.047*(_-4),3.96,-o/2-1.65,.07,1.08,.07);E(d,re,g*r*.28,4.53,-o/2-1.65,r*.43,.16,.16)}if(r>13&&s!=="NL")for(let g of[-1,1]){let _=g*r*.36,m=o*.5+1.18;E(d,$,_,.29,m,r*.18,.45,1.07,.12);for(let x=-2;x<=2;x++)ut(d,qn,x%2?Ht:on,_+x*r*.032,.74+fn(.11),m,r*.059,.92,.89,"canopy")}}}for(let[i,e,t]of[[-184,131,10],[91,130,10],[-73,145,15],[-182,-89,9],[94,-89,9],[94,145,10],[88,-4.9,10],[-71,-29,4],[-68,38,5],[8,4.9,6],[-68,-77,5],[98,6,7],[-185,6.1,8]])for(let n=0;n<t;n++){let s=i+9.4*n;se(se(s)-82)<5||se(s)<5||(Oi(s,e,3.72+fn(1)),n%2===1&&Si(s,e,4.35,1.67,4))}for(let[i,e]of[[-101,-119],[-39,-146],[124,-137],[100,-119],[-66,51],[176,35],[-42,102],[92,105],[57,134],[167,131],[-117,132],[60,-26]])Ld(Je(i,e),i,e);for(let i of[-65,-20,31,101,145])for(let e of[-79,137]){let t=Je(i,e);for(let n=0;n<3;n++)D(t,$,i+5*n,.054,e,.099,.013,1.9)}for(let i of[102,128,162,-41,-114])for(let e of[-80,138]){let t=O(Je(i,e),i,0,e);E(t,xn([Ye,_t,nn,it]),0,.61,0,4.24,.88,1.9,.29),E(t,pe,.18,1.17,0,2.65,.86,1.72,.33,"glass"),E(t,wt,.21,1.62,0,2.21,.14,1.67,.068);for(let n of[-1,1])for(let s of[-1,1])B(t,pe,1.29*n,.46,s*.89,.82,.82,.38),B(t,it,1.29*n,.46,s*1.03,.46,.46,.09);vt(i,e,4.23,1.87)}for(let i of[-187,-176,-159,-142,-116,-94]){let e=Je(i,-42);for(let t of[-38,-42])D(e,$,i,.043,t,3.91,.009,.087)}for(let i of[-173,-107,-134]){let e=Je(i,38);E(e,Me,i,.67,38,2.4,1.11,1.5,.21);for(let t of[-1,1]){for(let n of[-1,1])B(e,pe,i+.77*n,.4,38+t*.67,.73,.8,.39);D(e,pe,i+1.26,1.36,38+t*.49,.12,2.66,.14),D(e,pe,i+2,.22,38+t*.49,1.5,.11,.17)}E(e,re,i-.3,2.54,38,2.18,.13,1.5),vt(i,38,2.48,1.5)}for(let[i,e]of[[-31,-15],[36,15],[66,54],[165,-43],[174,102],[-161,-85],[-172,130],[-65,-113],[31,-111]]){let t=O(Je(i,e),i,.09,e);qr(t);let n=qr(t);ct(n,1,0,0)}for(let[i,e,t,n]of[[-145,-21,98,2],[-144,-42,96,3],[138,-30,96,3],[141,-37,97,3],[-42,51,60,2],[45,51,60,2],[-142,32,96,4],[51,-29,46,4],[137,130,97,3],[42,1,3,1]]){let s=Je(i,e);D(s,15057815,i,.036,e,t,.009,n,"paving");for(let r=-t/2+2;r<t/2;r+=2)D(s,11901562,i+r,.043,e,.026,.004,n)}for(let[i,e]of[[40,38],[-45,-93],[-66,-156],[138,-114]]){let t=Je(i,e);W(t,$,i,.24,e,5.1,.52),W(t,5743004,i,.52,e,4.67,.15,1,"water"),W(t,$,i,1.21,e,.57,1.52),W(t,it,i,1.59,e,1.41,.51,1.58),B(t,re,i,2.21,e,.67,.85,.67),vt(i,e,4.11,4.11)}for(let[i,e]of[[-161,-47],[-124,-36],[-108,-59],[-173,-58],[-153,-19.95]]){let t=Je(i,e);for(let n=0;n<3;n++)Tn(t,i+n*.58,0,e,.52+n*.16)}for(let i of Qs)if(i.id==="lane"||i.id==="east"||i.id==="west"){let e=O(Je(i.x,i.z),i.x,0,i.z,i.rot);for(let t of[-1,1])D(e,de,t*(i.w/2-.21),i.h/2,-i.d/2-.19,.13,i.h,.21);for(let t=1;t<i.n;t+=2){let n=(t%4-1.8)*1.4;E(e,_t,n,t*3.23+.74,-i.d*.5-.42,2.37,.27,.81,.088);for(let s=-2;s<=2;s++)B(e,Ht,n+.42*s,t*3.23+.99,-i.d*.5-.61,.51,.37,.41)}}}function p1(i,e,t,n){let s=i===3||i===8?10073716:i===2||i===5?12031609:14203539;E(e,de,0,-.42,0,t*2+3.25,.53,n*2+3.25,.22,"wood"),E(e,s,0,-.219,0,t*2+3.21,.21,n*2+3.21,.1,"paving");for(let r of[-1,1]){E(e,$,r*(t+.94),.13,0,.96,.42,2*n+2.22,.17);for(let o=-n;o<=n;o+=.53)ut(e,qn,r===1?on:Ht,r*(t+.94),.49,o,.78,.67,.84,"canopy"),B(e,i%2?rt:Me,r*(t+.91),.79,o,.206);Tn(e,r*(t-.31),-.08,n+.81,.92)}for(let r=-1;r<=1;r++)D(e,Re,0,-.069,n+.51+r*.3,1.94,.12,.28,"wood")}var zi=[],ea=[];var m1=[[-143,-20.04],[-148,5],[-7,20],[26,30],[46,66],[-54,33],[122,-29],[40,97],[-140,-86],[112,36],[-52,-5]];function Es(i,e,t,n,s,r=i,o=e){ea.push({x:i,z:e,i:t,j:n,label:s,X:r,Z:o});let a=O(qo[t],i,0,e-1.06);E(a,re,0,1.42,0,2.7,2.84,1.47,.22);for(let l of[-1,1])E(a,nn,l*.47,1.27,.76,.91,2.31,.18,.076,"glass");tn(a,s,0,2.68,.89,2.89,.66),dn(a)}function oM(){Es(26.5,32,0,1,"M1  \u6F6E\u95E8  Quay",26.5,34),Es(26.5,34,1,0,"\u2191 \u516C\u56ED",26.5,32),Es(-24,32,0,1,"M1  \u897F\u53E3",-24,34),Es(-24,34,1,0,"\u2191 \u897F\u53E3",-24,32),Es(4,42,1,2,"\u2193 M1 \u7AD9\u53F0",4,42),Es(4,42,2,1,"\u2191 \u7AD9\u5385"),Es(-51,32,0,3,"B1  \u5355\u8F66\u5E93"),Es(-51,32,3,0,"\u2191 \u5171\u8015\u56ED"),Es(44,29,0,4,"\u96E8\u6C34\u89C2\u5BDF\u5ECA"),Es(44,29,4,0,"\u2191 \u516C\u56ED");for(let[e,t,n,s,r]of[[1,0,42,64,21.4],[2,0,42,64,7.82],[3,-51,26,27,19],[4,44,26,16,12]]){let o=O(qo[e]);E(o,14992019,t,-.23,n,s,.52,r,.09,"paving");for(let a of[-1,1])D(o,4611431,t+a*s/2,1.29,n,.25,2.56,r);D(o,7511446,t,1.57,n-r/2,s,3.12,.25);for(let a=0;a<s-1;a+=2.05)D(o,$,t-s*.5+a,.039,n,.039,.012,r);for(let a of[-1,1]){D(o,Me,t,.055,n+a*(r*.5-.57),s,.028,.26);for(let l=t-s/2+2;l<t+s/2;l+=7){if(e===2&&a>0)continue;let c=n+a*(r*.5-2);W(o,re,l,1.87,c,.42,3.8),W(o,it,l,3.41,c,1.41,.35),D(o,$,l,3.68,c,6.98,.22,.68),On(o,l,3.15,c,.51)}}if(e===2){for(let a=-31;a<=31;a++){D(o,a%3?2778724:9750455,a,.69,38.28,.965,1.25,.09);for(let l of[-1,1])D(o,$,a+l*.24,.091,45.28,.25,.036,.107);a%4||D(o,Me,a,.113,44.99,.67,.035,.049)}for(let a of[-1,1])for(let l=1;l<5;l++){let c=O(o,7*l*a,3.16,41.9);D(c,pe,0,0,0,4.1,.69,.19);for(let h of[-1,1])Ke(c,pe,[h*1.52,.22,0],[h*1.52,.62,-2],.061);tn(c,l%2?"\u4E1C\u90CA  \u2192   \u7AD9\u53F0 2":"\u2191 \u51FA\u53E3    \u6F6E\u95E8",0,.02,.12,3.85,.51,"#183c4d")}}if(e===1||e===2){for(let a=-28;a<=28;a+=7){tn(o,a%2?"\u770B\u4E00\u573A\u5C55  /  \u65E7\u7EBA\u7EC7\u573A":"\u6F6E\u95E8  QUAY    M1  \u203A",a,2.19,n-r*.5+.24,4.89,1,a%2?"#9a4430":"#236977");for(let l=0;l<3;l++)E(o,a%2?Ye:re,a+l*.82,.53,n-1,.77,.26,.79,.099),E(o,Re,a+l*.82,.91,n-1.36,.73,.91,.19,.089)}if(e===1){for(let a=-3;a<=3;a++)E(o,_t,a*1.32,1,38,.53,1.4,1.97,.16);for(let a of[-17,-15,15,17])E(o,Ye,a,1.08,35,1.4,2.15,.69,.17),D(o,pe,a,1.47,35.36,.96,.56,.1),tn(o,"\u7968  TICKETS",a,2.36,35.3,1.68,.48);E(o,de,15,.63,47,7,1.23,1),Qo(o,15,3,46.7,7.2,Ye),tn(o,"\u5730\u4E0B\u4E66\u644A",15,1.19,47.7,2.7,.65);for(let a=0;a<20;a++)E(o,xn([nn,rt,Me]),12+a*.31,1.56,47,.26,.64,.38)}}else if(e===3){for(let a=-61;a<-40;a+=3.5){D(o,$,a,.052,22,.14,.01,6);let l=O(o,a+1.68,0,22,ye/2);E(l,xn([ln,Me,Ye,_t]),0,.7,0,4.2,.98,1.87,.41),E(l,_t,-.23,1.29,0,2.69,1.06,1.72,.39,"glass");for(let c of[-1,1])for(let h of[-1,1])B(l,pe,h*1.25,.42,c*.9,.72,.79,.35)}for(let a=-60;a<-55;a++){let l=qr(o);ct(l,a,.08,30)}tn(o,"B1  /  \u81EA\u884C\u8F66  \xB7  \u5171\u4EAB\u8F66",-52,2.33,16.8,6,.73)}else{E(o,re,44,.24,24,8.38,.52,6.16),D(o,5615281,44,.51,24,8,.1,5.8,"water");for(let a=0;a<5;a++)Ke(o,a%2?Ye:re,[38+a*2,2.9,21],[38+a*2,.31,24],.37);tn(o,"\u8C03\u84C4\u6C60  8 \xD7 5.8 m",44,2.34,21,5,.94)}dn(o)}let i=O(qo[2]);D(i,it,230,-.24,42,51,.55,7.81,"paving"),D(i,Me,230,.06,45.59,51,.035,.28),D(i,re,230,1.6,38.42,51,3.21,.33);for(let e=208;e<=252;e+=7)tn(i,"\u4E1C\u90CA  /  M1  \u2190  \u6F6E\u95E8",e,2.19,38.69,4.82,.87),E(i,Re,e,.53,39.5,3,.56,.88),On(i,e,3.15,39,.46);for(let e of[36.52,47.48]){D(i,pe,0,-1.28,e,512,.22,4);for(let t=-248;t<249;t+=1.24)D(i,Ne,t,-1.07,e,.27,.21,2.58);for(let t of[-1,1])D(i,_t,0,-.94,e+t*.72,506,.18,.14);for(let t=-252;t<252;t+=4)se(t)>32&&se(t-230)>26&&(D(i,pe,t,.39,e-2,4,4,.33),Ke(i,_t,[t,-1,e-1.75],[t,2.4,e-1.75],.29),t%12===0&&D(i,Me,t,1.6,e-1.71,2,.24,.2))}dn(i);for(let[e,t]of[ln,Ye,re,Me].entries()){let n=[-.81,-1.68,-2.41,-3.14][e];Ke(Hh,t,[-192,n,39+e],[192,n,39+e],.42),Ke(Hh,t,[37+e,n,-165],[37+e,n,68],.34)}dn(Hh);for(let[e,t]of m1){let n=O(et,e,In(e,t),t);for(let s=-1;s<2;s++)E(n,re,s*.75,.38,0,.11,.78,.28);if(e!==-143){let s=qr(n);ct(s,0,.09,0)}dn(n)}}function aM(i,e,t){let n=p.layer;return ea.some(s=>s.i===n&&se(i-s.x)<1.38+t&&e>s.z-1.78-t&&e<s.z-.29-t)?!1:n===1?se(i)<31.7-t&&se(e-42)<10.31-t&&!(se(i)<4.3&&se(e-38)<1.1&&se(i%1.32)<.48)&&!(se(i-15)<3.68&&se(e-47)<.73):n===2?(se(i)<31.7-t||se(i-230)<25-t)&&se(e-42)<3.64-t:n===3?se(i+51)<13-t&&se(e-26)<9-t&&e>24.6:se(i-44)<7.51-t&&se(e-26)<5.75-t&&!(se(i-44)<4.4&&e<27.28)}function Bh(i,e,t,n,s,r,o){let a=O(qo[n]),l=i==="M1",c=i==="F1",h=l?13.4:c?6.2:9.3,u=[],f=[];for(let g of l?[-1,0,1]:[0]){let _=O(a,g*13.7,0,0),m=O(_);c&&(B(m,$,0,.03,0,9,1.23,3.8),E(m,de,0,.49,0,7.4,.32,3.1,.19)),R3(m,h,t,c),E(m,t,0,2.96,0,h+.03,.26,2.54,.16);for(let x of[-1,1]){E(m,pe,x*(h/2-.071),2,0,.2,1.21,2.02,.096,"glass");for(let S of[-1,1])B(m,Me,x*h/2,1,S*.82,.19,.28,.28);let v=O(m,0,0,0,x<0?ye:0);tn(v,i+"  "+e,0,2.92,1.28,3,.51);for(let S of[-1,1]){let M=O(_,S*.43,0,1.26*x);if(E(M,_t,0,1.56,0,.85,2.21,.14),D(M,pe,0,1.93,x*.081,.73,1.14,.066,"glass"),u.push([M,S]),!c){let R=O(_,S*h*.31,.47,x*1.14);W(R,pe,0,0,0,.94,.29).rotation.x=ye/2,E(R,it,0,0,.16*x,.51,.14,.09),f.push(R)}}}dn(m)}let d={root:a,code:i,name:e,layer:n,hours:s,v:r,stops:o,doors:u,wheels:f,index:0,wait:7,x:o[0][0],z:o[0][1],open:!0};zi.push(d);for(let[g,_,m,x]of o){if(!m||l)continue;let v=O(qo[n],g,0,x);c&&D(v,Re,0,-.09,0,6,.31,3.1,"wood");for(let S of[-1,1])W(v,re,S*2.1,1.54,0,.17,3.1);E(v,t,0,3.18,0,5.2,.29,2.19,.14);for(let S of[0,ye])tn(O(v,0,0,0,S),i+"  "+m,0,2.76,.19,3.88,.66);dn(v)}return d}function lM(){zd=Bh("T1","\u67DA\u706F\u7EBF",re,0,[5,24],10,[[-148,0,"\u4E95\u5DF7",3.4],[-52,0,"\u8054\u6392",3.4],[19,0,"\u82B1\u5E02",3.4],[123,0,"\u6F6E\u95E8",3.4],[170,0,"\u4E07\u8BED",3.4],[123,0],[19,0],[-52,0]]).root,Bh("B2","\u6E2F\u6E7E",Ye,0,[5,23],8,[[123,40,"\u6F6E\u95E8",37.5],[23,40,"\u516C\u56ED",37.5],[11,42],[23,44,"\u897F\u7801\u5934",46.7],[123,44,"\u5348\u5E02",46.7],[174,44,"\u4E1C\u57E0",46.7],[184,42],[174,40,"\u4E1C\u57E0",37.5]]),Bh("F1","\u767D\u6C99\u6E21",ln,0,[6,22],4,[[19,70.1,"\u5317\u7801\u5934",67.4],[42,95.9,"\u5357\u5824",98.5]]),Bh("M1","Quay",13998143,2,[5,24],16,[[0,47.48,"\u6F6E\u95E8",45],[230,47.48,"\u4E1C\u90CA\u6298\u8FD4\u7AD9",45]])}function cM(i){for(let e of zi){let{root:t,stops:n,index:s}=e,r=n[s],o=n[(s+1)%n.length];if(e.code==="T1"&&s>=5&&(r=n[8-s]),e.open=Xe===e||p.time>=e.hours[0]&&p.time<e.hours[1],t.visible=e.open,!!e.open){if(e.wait=Pt(0,e.wait-i),!e.wait){let a=dt(o[0]-e.x,o[1]-e.z),l=At(1,e.v*i/Pt(a,.001));e.x=bn(e.x,o[0],l),e.z=bn(e.z,o[1],l),l===1&&(e.index=(s+1)%n.length,Xe===e&&nu(e,e.index)[2]&&(fe(e.code+" \xB7 "+nu(e,e.index)[2]+" \u5230\u7AD9",4),un(660,.22,.071),un(495,.35,.063,2,"sine",.23)),e.wait=o[2]||e.code==="T1"?6:0);for(let c of e.wheels)c.rotation.z-=i*e.v*2}ct(t,e.x,e.code==="M1"?-1.21:e.code==="F1"?.05*k(Ge*2):.045+In(e.x,e.z),e.z),e.code==="F1"&&(t.rotation.y=-.839),e.code==="B2"&&!e.wait&&(t.rotation.y=-Rn(o[1]-r[1],o[0]-r[0]));for(let[a,l]of e.doors)a.position.x=bn(a.position.x,l*(e.wait>.48?1.16:.43),At(1,i*7))}}pl=zi[0].wait?zi[0].index:-1}function nu(i,e){return i.code==="T1"&&e>=5?i.stops[8-e]:i.stops[e]}function hM(){if(!(p.inRoom||Dt)){for(let i of zi)if(i.layer===p.layer){let e=nu(i,i.index),t=i.wait>.42&&e[2];if(Xe===i)return{kind:"vehicle",name:t?"\u5728 "+e[2]+" \u4E0B\u8F66":i.code==="M1"&&se(i.x)>190?"\u5E02\u754C\u5916 \xB7 \u4E1C\u90CA\u6298\u8FD4\u6BB5":i.code+" "+i.name+" \xB7 \u884C\u9A76\u4E2D",fn:()=>{if(!t)return fe("\u8BF7\u7B49\u8F66\u8F86\u505C\u7A33");F1(),ps(e[0],e[3]),an(),Wt("bell")}};if(Xe)continue;for(let n of i.stops)if(n[2]&&dt(p.x-n[0],p.z-n[3])<3){let s=i.open&&t&&e===n;return{kind:"station",name:i.code+" "+n[2]+(s?" \xB7 \u4E0A\u8F66":i.open?" \xB7 \u5019\u8F66":" \xB7 \u505C\u8FD0"),fn:()=>{if(!s)return fe(i.name+" \xB7 "+i.hours.join("\u2014")+" \u65F6  /  "+i.stops.filter(r=>r[2]).map(r=>r[2]).join(" \u2192 "));Bn=!1,Xe=i,Bi=!1,fe("\u6309 V \u770B\u8F66\u53A2 \xB7 \u62D6\u52A8\u65CB\u8F6C\u89C6\u7EBF"),Wt("bell"),pn(i.code),$o={mode:0,yaw:p.yaw,tilt:.51,zoom:10},Ei()}}}}for(let i of ea)if(i.i===p.layer&&dt(i.x-p.x,i.z-p.z)<1.95)return{kind:"lift",name:i.label,fn:()=>{Bn=!1,Ei(),p.layer=i.j,ps(i.X,i.Z+.69),yr(),Wt("door"),an(),fe(r1[i.j])}};return p.layer===1&&Cn({x:15,z:48})<3?{kind:"facility",name:"\u5730\u4E0B\u4E66\u644A",fn:()=>Tl("\u5730\u4E0B\u4E66\u644A",6,22,["\u65E7\u753B\u62A5",7])}:null}}var g1=[];function uM(){for(let i=0;i<7;i++){let e=O(et),t=[];ut(e,Ki,wt,0,0,0,.25,.21,.61);for(let n of[-1,1]){let s=O(e);t.push(s),ut(s,Ji,$,n*.31,0,0,.79,.09,.33),ut(s,Ji,pe,n*.67,0,.04,.32,.068,.26)}g1.push({p:e,w:t})}for(let i of[-1,1])for(let e=0;e<9;e++){let t=-176+43*e+8*i;if(se(t-19)<10||se(t-42)<10||se(se(t)-82)<8||se(t+10)<6)continue;let n=O(et,t,.03,83+i*12.8);for(let s of[-1,1])W(n,Ne,s*1.84,-.75,0,.26,2.06);for(let s=0;s<13;s++)D(n,de,(s-6)*.326,0,0,.305,.13,1.63,"wood");for(let s=0;s<7;s++)Kt(n,Re,1.14,.11+s*.049,0,.39,.036,!0);Kt(n,Ye,-1,.49,0,.44,.085),Ke(n,it,[-1.84,.28,0],[1.84,.28,0],.047),dn(n)}}function fM(){for(let[i,{p:e,w:t}]of g1.entries()){let n=Ge*.18+i*3.15;e.position.set(119*k(n*.32)+i,6+k(n)+i*.47,82+7*ke(n*.64)+i*.72),e.rotation.y=1.57+2.93*Yi(-ke(n*.32),-.1,.1),t[0].rotation.z=.36*k(n*21),t[1].rotation.z=-t[0].rotation.z}}function Gd(i){return'<svg viewBox="0 0 120 76" aria-hidden="true" class="ink">'+['<path d="M9 69Q66 16 113 18" stroke="#764b37" fill="none" stroke-width="4"/><g fill="#347965"><ellipse cx="76" cy="22" rx="22" ry="8" transform="rotate(17 76 22)"/><ellipse cx="30" cy="34" rx="8" ry="20" transform="rotate(-25 30 34)"/></g><g fill="#ffa823"><circle cx="56" cy="49" r="16"/><circle cx="91" cy="41" r="13"/></g><path d="M47 47l4 -6M83 41l3 -5" stroke="#fff7d2" stroke-width="4"/>','<path d="M10 68h100M69 13L56 6 45 13" fill="none" stroke="#37556b" stroke-width="3"/><rect x="14" y="14" width="92" height="48" rx="12" fill="#277a91"/><path d="M18 37h84" stroke="#f6a12a" stroke-width="5"/><path d="M23 27h76" stroke="#ffecce" stroke-dasharray="11 5" stroke-width="11"/><g fill="#364057"><circle cx="33" cy="62" r="6"/><circle cx="87" cy="62" r="6"/></g><circle cx="65" cy="49" r="6" fill="#f6c143"/>','<circle cx="79" cy="29" r="18" fill="#ef794f"/><path d="M0 54Q53 25 120 53V77H0" fill="#68a6a1"/><path d="M0 58Q60 3 120 56" fill="none" stroke="#8b513d" stroke-width="7"/><path d="M16 64h25M54 55h38M62 68h18" stroke="#ffdda6" stroke-width="3"/>'][i]+"</svg>"}var dM=["\u591C\u73ED\u603B\u6709\u4EBA\u56F0\u5F97\u76F4\u70B9\u5934\uFF0C\u5265\u5F00\u679C\u76AE\u7684\u9999\u5473\u80FD\u8BA9\u5168\u8F66\u4EBA\u9192\u8FC7\u6765\u3002","\u60F3\u627E\u5F20\u65E7\u5E7F\u544A\u8BD5\u7740\u91CD\u5957\u4E00\u5C42\u84DD\u3002","\u5C0F\u670B\u53CB\u8BF4\u6211\u71AC\u7684\u9171\u4E0D\u5982\u5916\u5A46\u9178\u3002\u4ECA\u5929\u518D\u8BD5\u4E00\u6B21\u3002","\u5531\u5934\u4FEE\u597D\u4E86\uFF0C\u60F3\u627E\u70B9\u8001\u58F0\u97F3\u8BD5\u8BD5\u3002","\u660E\u5929\u7ED9\u7B2C\u4E00\u676F\u62FF\u94C1\u6492\u4E00\u70B9\u82B1\u9999\u3002","\u7F8E\u672F\u8BFE\u8981\u62FC\u8D34\u4E00\u6761\u5927\u5BB6\u653E\u5B66\u56DE\u5BB6\u7684\u8DEF\u3002","\u6211\u5728\u627E\u5DE5\u5382\u6539\u9020\u4E4B\u524D\u7684\u8857\u666F\u3002","\u4EA4\u73ED\u7684\u65F6\u5019\u8FD8\u6CA1\u6709\u94FA\u5B50\u5F00\u95E8\u3002","\u63A5\u5355\u592A\u65E9\uFF0C\u9519\u8FC7\u4E86\u65E9\u9910\u3002","\u7ED9\u8001\u4F34\u7559\u4E00\u7F50\u79CB\u5929\u7684\u5473\u9053\u3002"];function pM(){let i=(p.day+1)%3,e=Sl[i]+"\u660E\u4FE1\u7247";if(p.time<8||p.time>=20)return fe("\u5C55\u5BA4 8 \u81F3 20 \u70B9\u5F00\u95E8");Lt("\u65E7\u5382\u5C55\u5BA4 \xB7 \u4ECA\u65E5\u5F81\u5370",Gd(i)+"<b>"+e+"\u3000\xB7\u3000\u7A3F\u916C 16 C</b><p>\u4ECE 16 \u53F7\u5370\u4E00\u5F20\u5E26\u6765\u3002\u6BCF\u5929\u6536\u4E00\u5F20\uFF0C\u7559\u7ED9\u660E\u5929\u901B\u5C55\u7684\u8857\u574A\u3002</p>",[[p.contributed===p.day?"\u4ECA\u65E5\u5DF2\u6536\u5F55":"\u7559\u4E0B\u6211\u7684\u7248\u753B",()=>{if(p.contributed===p.day)return fe("\u660E\u5929\u518D\u6765\u770B\u770B");if(!p.item[e])return fe("\u9700\u8981\u4E00\u5F20"+e);pn(e,-1),p.contributed=p.day,p.wallet[p.id]+=16,pn("\u5C55\u5BA4\u6536\u5F55"),Wt("card"),fe("\u5DF2\u6536\u5165\u8857\u574A\u5C0F\u5C55 \xB7 +16 C")}]])}var er=[["\u9752\u5E74 \xB7 \u6162\u70ED","\u5317\u7AD9\u5408\u79DF\u5C4B","\u591C\u666F\u6444\u5F71","\u67DA\u5B50","\u5F3A\u5149","\u5C0F\u6797\u66FF\u6211\u7559\u8FC7\u6700\u65E9\u4E00\u73ED\u8F66\u3002","\u6211\u628A\u5206\u62E3\u6761\u7801\u8D34\u5728\u76F8\u518C\u80CC\u9762\u3002","\u7B2C\u4E00\u5F20\u591C\u666F\u662F\u706F\u6CE1\u574F\u4E86\u90A3\u5929\uFF0C\u6708\u5149\u628A\u5DF7\u5B50\u7167\u5F97\u50CF\u767D\u5929\u3002"],["\u9752\u5E74 \xB7 \u7231\u52A8\u624B","\u67DA\u706F\u91CC 16 \u53F7","\u5957\u8272\u5370\u5237","\u65E7\u753B\u62A5","\u6D6A\u8D39\u7EB8\u5F20","\u548C\u9648\u8DEF\u4EA4\u6362\u65E7\u4E66\u3002","\u7EB8\u8FB9\u4E5F\u591F\u5370\u4E00\u5C0F\u679A\u6708\u4EAE\u3002","\u6211\u7238\u7684\u65E7\u5B57\u6A21\uFF0C\u8FD8\u7559\u5728\u5382\u91CC\u7B2C\u4E8C\u4E2A\u62BD\u5C49\u3002"],["\u58EE\u5E74 \xB7 \u723D\u5FEB","\u5E02\u96C6\u4E1C\u697C","\u505A\u679C\u9171","\u67DA\u5B50","\u98DF\u7269\u6D6A\u8D39","\u5B89\u5B81\u6559\u6211\u5BB6\u5B69\u5B50\u753B\u753B\u3002","\u4F60\u6311\u5927\u7684\uFF0C\u78D5\u4F24\u7684\u5C0F\u679C\u6211\u7559\u7740\u71AC\u9171\u3002","\u644A\u79DF\u6DA8\u4E86\uFF0C\u9694\u58C1\u628A\u534A\u5F20\u684C\u5B50\u501F\u7ED9\u6211\u653E\u9505\u3002"],["\u58EE\u5E74 \xB7 \u514B\u5236","\u767D\u6C99\u5CB8 8 \u53F7","\u542C\u5531\u7247","\u9ED1\u80F6\u5531\u7247","\u55A7\u54D7","\u966A\u97E9\u6885\u5750\u8F66\u53BB\u8FC7\u95E8\u8BCA\u3002","\u8FD9\u91CC\u542C\u5F97\u89C1\u7535\u8F66\u7684\u7B2C\u4E8C\u58F0\u94C3\u3002","\u6709\u4E86\u4E34\u6C34\u7684\u5BA2\u5385\uFF0C\u624D\u53D1\u73B0\u6700\u60F3\u5FF5\u7684\u662F\u5408\u79DF\u65F6\u5927\u5BB6\u6324\u5728\u6C99\u53D1\u4E0A\u542C\u6B4C\u3002"],["\u9752\u5E74 \xB7 \u7EC6\u5FC3","\u5357\u8857\u516C\u5BD3","\u70D8\u7119","\u6842\u82B1","\u7126\u5473","\u8DDF\u9646\u5C9A\u4E00\u8D77\u8BD5\u8FC7\u67DA\u76AE\u7CD6\u3002","\u4ECA\u5929\u7684\u8C46\u5B50\u5E26\u70B9\u674F\u5E72\u5473\u3002","\u7B2C\u4E00\u95F4\u5C0F\u5E97\u53EA\u6709\u4E00\u53F0\u624B\u78E8\u673A\uFF0C\u4F34\u4FA3\u8E29\u7740\u5355\u8F66\u66FF\u6211\u9001\u4E86\u6574\u4E2A\u51AC\u5929\u3002"],["\u58EE\u5E74 \xB7 \u597D\u5947","\u5B66\u6821\u9662\u843D","\u6C34\u5F69","\u65E7\u753B\u62A5","\u50AC\u4FC3","\u9648\u8DEF\u4E3A\u73ED\u91CC\u7559\u7740\u9760\u7A97\u7684\u684C\u5B50\u3002","\u770B\u89C1\u6CA1\uFF1F\u8DEF\u706F\u6295\u4E0B\u7684\u5F71\u5B50\u662F\u7D2B\u7684\u3002","\u642C\u5BB6\u90A3\u5929\uFF0C\u5B69\u5B50\u4EEC\u9001\u4E86\u6211\u4E00\u5F20\u753B\u6EE1\u8FD1\u8DEF\u7684\u5730\u56FE\u3002"],["\u58EE\u5E74 \xB7 \u5BE1\u8A00","\u5171\u5C45\u9662","\u5730\u56FE","\u65E7\u753B\u62A5","\u6298\u4E66\u89D2","\u540C\u97E9\u6885\u4E00\u8D77\u6536\u96C6\u8001\u5730\u540D\u3002","\u8FD9\u9875\u7528\u4E00\u7247\u53F6\u5B50\u5939\u7740\u5C31\u597D\u3002","\u8001\u5382\u7684\u5730\u540D\u5DEE\u70B9\u6D88\u5931\u3002\u6211\u628A\u5B83\u5199\u8FDB\u6BCF\u4E00\u672C\u501F\u9605\u5361\u3002"],["\u4E2D\u5E74 \xB7 \u5229\u843D","\u897F\u5DF7\u5355\u8EAB\u697C","\u7EC7\u8865","\u8C46\u4E73\u9762\u5305","\u79EF\u6C34","\u95FB\u9752\u603B\u5728\u6211\u4EA4\u73ED\u524D\u56DE\u6765\u3002","\u65E9\u73ED\u7684\u4EBA\u90FD\u8BA4\u5F97\u8FD9\u6761\u8DEF\u3002","\u6700\u521D\u63A5\u73ED\u65F6\u6211\u7ED9\u6BCF\u4E00\u628A\u626B\u5E1A\u7CFB\u4E86\u4E0D\u540C\u989C\u8272\u7684\u7EBF\u3002"],["\u9752\u5E74 \xB7 \u70ED\u5FC3","\u4E95\u5DF7 27 \u53F7","\u4FEE\u8F66","\u8C46\u4E73\u9762\u5305","\u7206\u80CE","\u8DDF\u95FB\u9752\u4EA4\u6362\u591C\u5BB5\u3002","\u8F66\u94C3\u54CD\u4E00\u4E0B\u662F\u501F\u8FC7\uFF0C\u4E24\u4E0B\u662F\u65E9\u5B89\u3002","\u623F\u4E1C\u4E0D\u8BA9\u628A\u8F66\u63A8\u4E0A\u697C\uFF0C\u697C\u4E0B\u4FEE\u8F66\u5E08\u5085\u817E\u4E86\u4E2A\u89D2\u843D\u7ED9\u6211\u3002"],["\u9000\u4F11 \xB7 \u5065\u8C08","\u67DA\u706F\u91CC 12 \u53F7","\u517B\u82B1","\u6842\u82B1","\u95F7\u70ED","\u5E38\u548C\u6C99\u66FC\u4EA4\u6362\u8584\u8377\u679D\u3002","\u5148\u5728\u9634\u51C9\u5904\u517B\u4E0A\u4E24\u5929\uFF0C\u518D\u6652\u592A\u9633\u3002","\u90A3\u682A\u8584\u8377\u4ECE\u8001\u5BB6\u4E00\u8DEF\u642D\u706B\u8F66\u8FC7\u6765\uFF0C\u6BD4\u5B59\u5B50\u8FD8\u5927\u4E24\u5C81\u3002"]],Sl=["\u67DA\u679D","\u84DD\u7535\u8F66","\u66AE\u8272\u6865"],ta=Ti.places.map(i=>i.name);function Ri(i=p.x,e=p.z){let t=1/0,n=0;return Ti.places.forEach((s,r)=>{for(let[o,a,l,c]of s.box){let h=Pt(o-i,i-l,0)**2+Pt(a+e,-e-c,0)**2;h<t&&(t=h,n=r)}}),n}function mM(){return{day:1,visitedStalls:{},plots4:{},roomId:0,weather:0,mail:[],plots:[0,0,0],watered:0,harvest:0,visits:[],decor:0,curtain:!1,light:!0,volume:[45,18,55],mute:!1,memories:ti.map(()=>({days:[],sent:[],gifts:[],done:!1,asked:!1,last:"",visits:0})),photos:[]}}var Un=i=>ti[i].name;function Lt(i,e,t=[]){ia(i,'<div class="prose">'+e+'</div><div class="tiles">'+t.map(([n],s)=>'<button data-option="'+s+'">'+n+"</button>").join("")+"</div>"),Fn.querySelectorAll("[data-option]").forEach((n,s)=>n.onclick=()=>{Wn(),t[s][1](),an()}),Fn.scrollTop=0}function gM(){p.day++,p.holdSeason||(p.season=[0,2,3,1][Math.floor((p.day-1)/7)%4]),OM(),WM(),p.mail.forEach(i=>{!i.reply&&i.due<=p.day&&(i.reply=!0,p.memories[i.i].sent.push(i.card),fe(Un(i.i)+" \u56DE\u4FE1\u4E86 \xB7 B \u67E5\u770B",6))}),p.plots=p.plots.map(i=>i>0&&(p.watered||p.weather===1)?At(3,i+1):i),p.watered=0,an()}function Ci(i){for(p.time+=i;p.time>=24;)p.time-=24,gM()}var Or=["\u67DA\u5B50","\u65E7\u753B\u62A5","\u67DA\u5B50","\u9ED1\u80F6\u5531\u7247","\u6842\u82B1","\u65E7\u753B\u62A5","\u65E7\u753B\u62A5","\u8C46\u4E73\u9762\u5305","\u8C46\u4E73\u9762\u5305","\u6842\u82B1"];function xM(i){Wt("chat");let e=i.id,t=er[e],n=p.memories[e],s=n.days.includes(p.day);i.until=Ge+6,s||n.days.push(p.day);let r=n.days.length===1&&!n.last?jm[e][5]:n.done?"\u4E0A\u56DE\u4F60\u634E\u6765\u7684"+Or[e]+"\uFF0C\u5E2E\u4E86\u6211\u5927\u5FD9\u3002"+t[6]:n.sent.length?"\u4F60\u5BC4\u7684\u300C"+n.sent.at(-1)+"\u300D\u8FD8\u5728\u684C\u4E0A\u3002"+t[7]:n.gifts.length?"\u8FD8\u8BB0\u5F97\u4F60\u9001\u7684"+n.gifts.at(-1)+"\u3002"+t[6]:n.days.length>1?t[7]:p.weather===1?"\u5C4B\u6A90\u4E0B\u8FD8\u6709\u4F4D\u7F6E\u3002"+t[6]:p.time>18?"\u8FD9\u4E48\u665A\u4E86\uFF0C\u6162\u6162\u8D70\u554A\u3002"+t[6]:t[6];n.last&&n.days.length===1&&!n.done&&!n.gifts.length&&s&&n.ties&&(r=t[5]),e===4&&n.visits>=2&&(r="\u8FD8\u662F\u5357\u98CE\u5496\u5561\uFF1F\u6211\u8BB0\u5F97\u4F60\u7684\u676F\u5B50\u3002"+r),n.news&&(r=n.news+"\u3000"+r),n.proposal&&(r=n.proposal+"\u3000"+r),n.last=xu();let o=[["\u804A\u804A\u8FD1\u51B5",()=>{n.ties=!0,Lt(Un(e),"\u300C"+t[5]+"\u300D<br>"+["\u5DF7\u5C3E\u7684\u5899\u62C6\u4E86\uFF0C\u56DE\u5BB6\u8FD1\u4E86\u4E9B\u3002\u53EF\u6E05\u65E9\u7684\u624B\u63A8\u8F66\u58F0\u4E5F\u8FD1\u4E86\u3002","\u5370\u5237\u95F4\u79DF\u7EA6\u8981\u5230\u671F\u4E86\u3002\u6211\u4EEC\u5728\u5546\u91CF\u80FD\u4E0D\u80FD\u51E0\u5BB6\u4E00\u8D77\u7EED\u3002","\u5B69\u5B50\u653E\u5B66\u7684\u65F6\u5019\uFF0C\u6B63\u662F\u644A\u5B50\u4E0A\u6700\u5FD9\u7684\u65F6\u5019\u3002","\u642C\u8FDB\u6CB3\u8FB9\u4EE5\u540E\uFF0C\u8FD8\u662F\u8981\u8D70\u5230\u6865\u5934\u53BB\u5750\u8F66\u3002","\u770B\u89C1\u6CB3\u90A3\u8FB9\u7684\u5C0F\u5C4B\u4E86\u5417\uFF1F\u4ECE\u5BB6\u91CC\u7ED5\u8FC7\u6765\u5F97\u8FC7\u4E24\u6761\u8857\u3002","\u5B66\u6821\u79BB\u5F97\u8FD1\uFF0C\u53BB\u770B\u533B\u751F\u5C31\u8981\u8FC7\u6865\u4E86\u3002","\u9605\u8BFB\u4F1A\u6700\u8FD1\u6539\u5728\u5348\u540E\uFF0C\u9519\u5F00\u4E86\u9662\u91CC\u7EC3\u7434\u7684\u65F6\u95F4\u3002","\u540C\u4E00\u4E2A\u7AD9\u53F0\uFF0C\u6709\u4EBA\u7B49\u8F66\u4E0A\u73ED\uFF0C\u6709\u4EBA\u6536\u5DE5\u56DE\u5BB6\u3002","\u53D6\u5B8C\u8D27\u8FD8\u8981\u9001\u3002\u6700\u6015\u9047\u4E0A\u6CA1\u5199\u95E8\u724C\u7684\u5C0F\u8DEF\u3002","\u8D70\u5230\u95E8\u8BCA\u65F6\u6211\u603B\u6B47\u4E24\u6B21\uFF0C\u5E78\u597D\u6CBF\u6CB3\u7684\u51F3\u5B50\u591A\u3002"][e])}],["\u9001\u4E2A\u5C0F\u793C\u7269",()=>Zo(e)]];n.done||(n.asked?p.item[Or[e]]?o.push(["\u634E\u6765"+Or[e],()=>{pn(Or[e],-1),n.done=!0,p.wallet[p.id]+=18,pn("\u8857\u574A\u5370\u8BB0"),Ct("wave"),Lt("\u4E00\u679A\u624B\u523B\u5370\u8BB0","\u300C\u8C22\u8C22\uFF0C\u8DD1\u817F\u7684 18 C \u6536\u597D\u3002"+t[7]+"\u300D")}]):r+=" \u8FD8\u60F3\u6258\u4F60\u5E26\u4E00\u4EFD"+Or[e]+"\u3002":o.push(["\u542C\u542C\u6709\u4EC0\u4E48\u80FD\u5E2E\u5FD9\u7684",()=>{n.asked=!0,Lt(Un(e),"\u300C"+dM[e]+"\u8DEF\u4E0A\u8981\u662F\u89C1\u5230"+Or[e]+"\uFF0C\u80FD\u5E2E\u6211\u5E26\u4E00\u4EFD\u5417\uFF1F\u4E0D\u6025\u3002\u300D<br>\u5DF2\u8BB0\u5728 J \u624B\u8D26\u91CC\u3002")}])),Lt(Un(e)+" \xB7 "+ti[e].job,"\u300C"+r+"\u300D",o)}function x1(i=p.id){let e=ti[i],t=e.versions[p.mask],n=er[i],s=p.memories[i],r=ji.find(o=>o.id===i).o.position;Lt("\u8857\u574A\u624B\u8D26 \xB7 "+e.name,"<b>"+e.job+"\u3000"+n[0]+"</b><br>"+(cl.find(o=>o.id===t.home)?.name||n[1])+" \xB7 "+e.family+" \xB7 "+t.area+" \u33A1 \xB7 \u6708\u79DF "+t.rent+" C<br>\u6B64\u523B \xB7 "+window.journey(i,p.mask,p.time*60).label+" \xB7 "+e.routine+"<br>\u7231\u597D"+n[2]+"\uFF0C\u559C\u6B22"+n[3]+"\uFF0C\u4E0D\u559C\u6B22"+n[4]+"\u3002<br>"+(s.ties?n[5]:"\u804A\u804A\u8FD1\u51B5\uFF0C\u542C\u542C\u8857\u574A\u7684\u6545\u4E8B\u3002")+"<br>"+(i===p.id?"\u4F60\u5728\u8FD9\u91CC":ta[Ri(r.x,r.z)]+" \xB7 "+(s.last?"\u4E0A\u6B21\u76F8\u89C1 "+s.last:"\u8FD8\u6CA1\u6253\u8FC7\u62DB\u547C"))+(s.asked?"<br>"+(s.done?"\u5DF2\u5E2E\u5FD9\u634E\u6765":"\u60F3\u8BF7\u4F60\u5E26\u6765")+" \xB7 "+Or[i]:"")+(s.gifts.length?"<br>\u6536\u8FC7 "+s.gifts.join("\u3001"):"")+(s.sent.length?"<br>\u5DF2\u56DE\u4FE1 "+s.sent.length+" \u6B21":"")+(s.done||s.sent.length||s.days.length>1?"<p>"+n[7]+"</p>":""),[...ti.map((o,a)=>[o.name+" \xB7 "+o.job,()=>x1(a)]),["\u968F\u8EAB\u888B\u4E0E\u56DE\u4FE1",()=>Zo()],["\u6807\u8BB0\u5F53\u524D\u4F4D\u7F6E \xB7 "+window.journey(i,p.mask,p.time*60).label,()=>Hr(e.name,r.x,r.z)],...i===p.id?[]:[["\u6362\u6210"+e.name+"\u6F2B\u6E38",()=>qd(i)]]])}function _M(){let i=Sl.filter(e=>p.item[e+"\u660E\u4FE1\u7247"]);Lt("\u5DF7\u53E3\u90AE\u7B52",i.length?"\u6311\u4E00\u5F20\u5361\u7247\uFF0C\u518D\u9009\u6536\u4EF6\u4EBA\u3002":"\u53BB 16 \u53F7\u5DE6\u8FB9\u7684\u5370\u5237\u684C\u505A\u4E00\u5F20\u5361\u7247\u3002",i.map(e=>[e,()=>Lt("\u5BC4\u51FA\u300C"+e+"\u300D","\u660E\u5929\u65E9\u6668\u6253\u5F00\u968F\u8EAB\u888B\u770B\u56DE\u4FE1\u3002",ti.flatMap((t,n)=>n===p.id?[]:[[t.name,()=>{pn(e+"\u660E\u4FE1\u7247",-1),p.mail.push({i:n,card:e,due:p.day+1}),Ct("wave"),fe("\u5BC4\u7ED9\u4E86"+t.name+" \xB7 \u660E\u5929\u89C1")}]]))]))}function _1(){Lt("\u7A97\u8FB9\u5C0F\u5370\u574A","\u628A\u4ECA\u5929\u5370\u5728\u7EB8\u4E0A\u3002",Sl.map((i,e)=>[Gd(e)+i,()=>{Wt("card"),pn(i+"\u660E\u4FE1\u7247"),Ct("work"),fe("\u5370\u597D\u4E86 \xB7 \u5E26\u53BB\u95E8\u4E1C\u8FB9\u7684\u7EA2\u90AE\u7B52")}]))}var zh=["\u8C46\u4E73\u9762\u5305","\u5357\u98CE\u5496\u5561","\u6842\u82B1","\u67DA\u5B50","\u65E7\u753B\u62A5","\u9ED1\u80F6\u5531\u7247","\u6C64\u9762","\u82B1\u79CD","\u8239\u575E\u5957\u9910","\u8471\u6CB9\u997C","\u624B\u51B2\u5496\u5561","\u9999\u6A59\u996D\u76D2","\u67DA\u5B50\u8336","\u9999\u7682\u888B","\u6728\u68B3","\u7682\u7247","\u4E24\u5CB8\u4E4B\u95F4"];function Zo(i=-1){let e=zh.filter(t=>p.item[t]).map(t=>[t+" \xD7 "+p.item[t],()=>{i>=0?(pn(t,-1),p.memories[i].gifts.push(t),Ct("wave"),fe(Un(i)+(er[i][3]===t?" \u7B11\u4E86\u8D77\u6765\uFF0C\u6B63\u662F\u6700\u559C\u6B22\u7684"+t:" \u6536\u4E0B\u4E86"+t))):[0,1,3,6,8,9,10,11,12].includes(zh.indexOf(t))?(pn(t,-1),pn("\u597D\u5473\u9053"),p.hearts[p.id].food=0,Ct("sip",3),fe("\u6162\u6162\u4EAB\u7528\u4E86\u4E00\u4EFD"+t)):t==="\u82B1\u79CD"?fe("\u5230\u679C\u56ED\u82B1\u5E8A\u64AD\u79CD"):zh.indexOf(t)>12?fe(t==="\u4E24\u5CB8\u4E4B\u95F4"?"\u56DE\u5BB6\u6309 I \u9605\u8BFB\u3002":"\u53EF\u4EE5\u628A\u5B83\u4F5C\u4E3A\u4E00\u4EF6\u5C0F\u793C\u7269\u3002"):!p.inRoom||p.roomId?fe("\u56DE 16 \u53F7\u53EF\u4EE5\u9648\u5217\u8FD9\u4EF6\u7269\u54C1"):(p.decor=zh.indexOf(t),fe("\u6362\u597D\u4E86\u684C\u9762\u9648\u5217"))}]);Lt(i<0?"\u968F\u8EAB\u888B \xB7 \u7B2C "+p.day+" \u5929":"\u8D60\u7ED9"+Un(i),i>=0?"\u9009\u4E00\u4EFD\u793C\u7269\u9001\u51FA\u53BB\u3002":(Object.entries(p.item).filter(([t,n])=>n).map(([t,n])=>t+" \xD7 "+n).join("\u3000")||"\u53E3\u888B\u8F7B\u8F7B\u7684\u3002")+"<p>\u70B9\u5546\u54C1\u4EAB\u7528\uFF0C\u6216\u5728\u81EA\u5DF1\u5BB6\u4E2D\u9648\u5217\u3002\u5DF2\u62CD\u7167 "+p.photos.length+" \u6B21\u3002</p>"+Object.entries(p.plots4).map(([t,n])=>'<p class="stamp">'+gu[t][0]+" \xB7 "+(n.reply||"\u660E\u5929\u518D\u6765\u770B")+"</p>").join("")+"<b>\u90AE\u518C</b>"+p.mail.slice().reverse().map(t=>'<p class="stamp">'+Gd(Sl.indexOf(t.card))+t.card+" \xB7 "+Un(t.i)+"<br>"+(t.reply?["\u7EB8\u4E0A\u7684\u53F6\u5B50\uFF0C\u6211\u62FF\u6765\u505A\u4E86\u4E66\u7B7E\u3002","\u8FD9\u8F86\u5C0F\u8F66\u8BA9\u6211\u60F3\u8D77\u6BCF\u5929\u8D76\u7684\u65E9\u73ED\u3002","\u90A3\u5929\u6865\u4E0A\u7684\u5149\uFF0C\u771F\u7684\u548C\u4F60\u5370\u7684\u4E00\u6837\u3002"][Sl.indexOf(t.card)]+er[t.i][7]:"\u6295\u9012\u4E2D \xB7 \u7B2C "+t.due+" \u5929\u56DE\u4FE1")+"</p>").join(""),e)}var yM=["\u8FDB\u95E8\u662F\u8BB8\u6E14\u7684\u5957\u8272\u5370\u5237\u684C\u3002\u8FD9\u91CC\u80FD\u7761\u5230\u660E\u5929\uFF0C\u6574\u7406\u6765\u4FE1\uFF0C\u6309 I \u5E03\u7F6E\u623F\u95F4\u3002","\u97E9\u6885\u628A\u82B1\u76C6\u632A\u5230\u7A97\u65C1\uFF0C\u7ED9\u5230\u5BB6\u590D\u8BCA\u7684\u4EBA\u7559\u4E86\u8FC7\u9053\u3002","\u5C0F\u6797\u7684\u4E0A\u94FA\u4E34\u7740\u9001\u8D27\u8DEF\u7EBF\u56FE\uFF0C\u8FDB\u95E8\u8BB0\u5F97\u653E\u8F7B\u811A\u6B65\u3002","\u5468\u5C91\u628A\u4E24\u628A\u6905\u5B50\u671D\u5411\u540C\u4E00\u5F20\u5531\u7247\uFF0C\u7A97\u5916\u5C31\u662F\u6C34\u3002","\u6E05\u65E9\u9001\u6765\u7684\u8C46\u4E73\u9762\u5305\uFF0C\u53E6\u6709\u82B1\u79CD\u3001\u65E7\u753B\u62A5\u3002\u8FD9\u91CC\u4E5F\u6536\u897F\u57E0\u7684\u5305\u88F9\u3002","\u95FB\u9752\u4E0B\u591C\u73ED\u540E\u62C9\u8D77\u5E18\u5B50\uFF0C\u7167\u7247\u53EA\u80FD\u7B49\u508D\u665A\u518D\u6652\u3002","\u9646\u5C9A\u628A\u679C\u9171\u74F6\u548C\u5B69\u5B50\u7684\u753B\u6536\u5728\u540C\u4E00\u5F20\u684C\u4E0A\u3002","\u4F4F\u6237\u7B49\u5230\u66F4\u65B0\u653F\u7B56\u751F\u6548\u624D\u62FF\u5230\u8FD9\u91CC\u7684\u95E8\u5361\u3002","\u79C1\u5BB6\u5EAD\u56ED\u91CC\u7684\u7B2C\u4E8C\u95F4\u8D77\u5C45\u5BA4\uFF0C\u9002\u5408\u542C\u4E00\u6574\u9762\u5531\u7247\u3002","\u7530\u79BE\u628A\u8BD5\u505A\u70D8\u7119\u7528\u7684\u5668\u76BF\u5E26\u56DE\u4E86\u5357\u5CB8\u3002","\u5B89\u5B81\u4E00\u5BB6\u5171\u7528\u996D\u684C\uFF0C\u5403\u5B8C\u996D\u624D\u8F6E\u5230\u5C0F\u753B\u5BB6\u3002","\u9648\u8DEF\u7684\u8BFB\u7269\u6709\u51E0\u672C\u662F\u4ECE\u65E7\u4E66\u5C4B\u6362\u6765\u7684\u3002","\u6C99\u66FC\u7761\u4E0B\u94FA\uFF0C\u79BB\u660E\u65E9\u4EA4\u63A5\u7684\u8D27\u7BB1\u8FD1\u3002","\u96E8\u5929\u7EA6\u5728\u6709\u9876\u7684\u95E8\u5385\u78B0\u5934\uFF0C\u4E0D\u5FC5\u6253\u4F1E\u3002","\u9662\u91CC\u6536\u4EF6\u540E\u53EF\u4EE5\u5728\u95E8\u5385\u7B49\u90BB\u5C45\u4E00\u8D77\u4E0A\u697C\u3002","\u8349\u576A\u540E\u9762\u7684\u95E8\u5ECA\uFF0C\u662F\u5DE5\u5177\u548C\u5BA2\u4EBA\u8FDB\u5C4B\u524D\u7684\u7B2C\u4E00\u7AD9\u3002","\u7384\u5173\u5C0F\uFF0C\u9001\u6765\u7684\u7BB1\u5B50\u8981\u9760\u8FB9\u645E\u3002","\u6A71\u7A97\u91CC\u7684\u9762\u5305\u6309\u7089\u6B21\u8865\u8D27\uFF0C\u6CBF\u8857\u80FD\u671B\u89C1\u8FC7\u8DEF\u7684\u7535\u8F66\u3002","\u644A\u4E3B\u5C06\u5907\u6599\u7559\u5728\u5C4B\u91CC\uFF0C\u5916\u9762\u7684\u706F\u4E32\u5165\u591C\u624D\u597D\u770B\u3002","\u95EE\u8BCA\u53F0\u53EF\u4EE5\u9886\u53D6\u6025\u6551\u7528\u54C1\u3002","\u9986\u5185\u501F\u9605\u300A\u4E24\u5CB8\u4E4B\u95F4\u300B\uFF0C\u8FD8\u53EF\u4EE5\u5728\u5BB6\u8BFB\u3002","\u5148\u9886\u4E00\u4EF6\u5305\u88F9\uFF0C\u518D\u9001\u5230\u65E9\u5B89\u4FBF\u5229\u5E97\u3002","\u5728\u5171\u4EAB\u5DE5\u4F4D\u63A5\u534A\u5C0F\u65F6\u7684\u4E34\u5DE5\uFF0C\u7559\u610F\u65F6\u95F4\u3002","\u65E7\u7EC7\u673A\u65C1\u7684\u5DE5\u4F5C\u5BA4\u5F00\u653E\u5F81\u5370\u548C\u660E\u4FE1\u7247\u5236\u4F5C\u3002","\u65E7\u753B\u62A5\u3001\u9ED1\u80F6\u548C\u7EED\u7EA6\u7684\u6D88\u606F\u90FD\u5728\u67DC\u53F0\uFF0C\u95E8\u524D\u6709\u6362\u4E66\u7BB1\u3002","\u751F\u9C9C\u67B6\u6311\u67DA\u5B50\uFF0C\u65C1\u8FB9\u8FD8\u5907\u6709\u82B1\u79CD\u3002","\u540E\u7A97\u5C31\u662F\u4F4F\u5BB6\uFF0C\u665A\u4E9B\u65F6\u5019\u4F1A\u6536\u8D77\u673A\u5668\u3002","\u82B1\u820D\u7684\u74F6\u82B1\u548C\u79CD\u5B50\u90FD\u80FD\u5E26\u56DE\u5BB6\u3002","\u95E8\u5E18\u540E\u662F\u5355\u4EBA\u4F4D\uFF0C\u8D76\u65F6\u95F4\u5C31\u5E26\u4E00\u5757\u8471\u6CB9\u997C\u3002","\u5C0F\u96EA\u7ED9\u591C\u73ED\u5BA2\u7559\u4E86\u9760\u7A97\u7684\u8F6C\u6905\uFF0C\u6362\u9886\u5DFE\u8981\u4E00\u523B\u949F\u3002","\u96E8\u5929\u628A\u5916\u8863\u9001\u8FDB\u6EDA\u7B52\uFF0C\u7B49\u534A\u5C0F\u65F6\u518D\u53D6\u3002"];function Vd(i,e,t){return i.code+" "+e+(i.code==="B2"&&e==="\u4E1C\u57E0"?t<40?" \xB7 \u5F80\u6F6E\u95E8":" \xB7 \u5F80\u6298\u8FD4\u70B9":"")}function vM(i,e,t){let n=Vt.findIndex(a=>a[0]===i),s=Qi.find(a=>a[2]===i),r=$r[n];if(n>=0)return yM[n]+(r?.open!=null?"\u3000\u8425\u4E1A "+r.open+"\u2013"+r.end+" \u65F6":"");if(s)return s[3]+"\u3000\u5230\u8BBF "+s[5]+"\u2013"+s[6]+" \u65F6";let o=ti.findIndex((a,l)=>Un(l)===i);if(o>=0)return er[o][1]+" \xB7 "+er[o][2]+"\u3002\u6B63\u5728"+p.hearts[o].what+"\uFF0C\u53EA\u6807\u8BB0\u6B64\u523B\u7684\u4F4D\u7F6E\u3002";for(let a of zi)for(let[l,c]of a.stops.entries())if(c[2]&&i===Vd(a,c[2],c[3])){if(a.code==="T1")return"\u67DA\u706F\u7EBF \xB7 "+c[2]+"\u3002"+(l===0?"\u5411\u4E1C\u53D1\u5F80\u8054\u6392\u3002":l===4?"\u6298\u8FD4\u6F6E\u95E8\u3002":"\u4E1C\u897F\u53CC\u5411\u505C\u9760\uFF0C\u5F80\u4E1C\u662F"+a.stops[l+1][2]+"\uFF0C\u5F80\u897F\u662F"+a.stops[l-1][2]+"\u3002");let h=a.stops.slice(l+1).concat(a.stops.slice(0,l)).find(u=>u[2]);return a.name+" \xB7 "+c[2]+"\uFF0C\u4E0B\u4E00\u7AD9"+h[2]+"\u3002\u5728\u7AD9\u70B9\u6309 E \u5019\u4E58\u3002"}return i.startsWith("M1")?(e<0?"\u897F\u53E3\u901A\u5411\u7AD9\u5385\u897F\u4FA7\u3002":"\u516C\u56ED\u5165\u53E3\u901A\u5411\u7AD9\u5385\u4E1C\u4FA7\u3002")+"\u5230\u7AD9\u5385\u4E2D\u90E8\u518D\u4E0B\u7AD9\u53F0\uFF0C\u4E1C\u90CA\u968F\u8F66\u6298\u8FD4\u3002":{\u6652\u84DD\u5ECA\u897F\u9636:"\u6CBF\u5761\u5411\u4E1C\u4E0A\u5230\u6652\u5E03\u67B6\uFF0C\u53EF\u6B65\u884C\u8FC7\u8857\u3002",\u6652\u84DD\u5ECA\u4E1C\u68AF:"\u4ECE\u5C0F\u5DF7\u8FD9\u4E00\u7AEF\u4E0A\u5ECA\uFF0C\u671D\u897F\u770B\u949F\u3002",\u65E7\u8F68\u9AD8\u53F0:"\u9760\u8FD1\u65E7\u4ED3\u5E93\u7684\u94C1\u8DEF\u9057\u8FF9\uFF0C\u9002\u5408\u4FEF\u77B0\u5382\u533A\u3002",\u4E95\u5DF7\u82B1\u5E8A:"\u4ECE\u5E97\u91CC\u5E26\u79CD\u5B50\u6765\uFF0C\u79CD\u4E0B\u540E\u8BB0\u5F97\u6D47\u6C34\u3002",\u7EA2\u90AE\u7B52:"\u628A\u5370\u597D\u7684\u7247\u5B50\u5BC4\u51FA\uFF0C\u9694\u65E5\u7FFB\u5F00\u968F\u8EAB\u888B\u3002",\u67DA\u5B50\u6811:"\u679D\u5934\u7684\u679C\u5B50\u6BCF\u5929\u53EA\u6458\u4E00\u9897\u3002",\u8857\u8FB9\u82B1\u644A:"\u82B1\u79CD\u5C31\u5728\u8DEF\u65C1\u7684\u5C0F\u644A\u3002",\u591C\u5E02:"\u706F\u4E0B\u8BAE\u4E8B\u7C3F Y \u8BB0\u5F55\u644A\u8D29\u548C\u697C\u4E0A\u5C45\u6C11\u7684\u5546\u91CF\u3002",\u6478\u6478\u67DA\u76AE:"\u5DF7\u53E3\u7684\u732B\u613F\u610F\u8BA9\u719F\u4EBA\u6478\u6478\u5934\u3002",\u5750\u5728\u6811\u4E0B:"\u6811\u836B\u91CC\u6709\u80FD\u6B47\u811A\u770B\u6CB3\u7684\u957F\u6905\u3002","\u897F\u57E0 \xB7 \u8239\u5DE5\u7076":"\u8FC7\u78C5\u540E\u5728\u7076\u8FB9\u542C\u6362\u73ED\u7684\u6D88\u606F\u3002"}[i]||i+"\u5165\u53E3\uFF0C\u6309 E \u524D\u5F80"+(e<0?"\u5730\u4E0B\u5355\u8F66\u5E93\u3002":"\u84C4\u6C34\u5ECA\u3002")}var y1=[[40,"pages","\u534A\u9875\u65E7\u4E66\u5C4B",9,8,9,21,de,"\u65E7\u753B\u62A5",7,"\u8001\u4E66\u5E97\u8981\u7EED\u79DF\uFF0C\u697C\u4E0A\u4E0D\u65B9\u4FBF\u518D\u5F00\u591C\u8BFB\u3002\u4E66\u9875\u91CC\u7684\u5370\u7AE0\uFF0C\u90FD\u662F\u90BB\u5C45\u523B\u7684\u3002"],[44,"grocer","\u5317\u82D1\u751F\u9C9C\u8D85\u5E02",12,10,6,22,on,"\u67DA\u5B50",3,"\u665A\u73ED\u6253\u6298\u524D\u5148\u628A\u78B0\u4F24\u7684\u67DA\u5B50\u6311\u51FA\u6765\uFF0C\u7559\u4F5C\u679C\u9171\u3002"],[15,"roast","\u5357\u98CE\u5496\u5561",8,8,7,20,re,"\u5357\u98CE\u5496\u5561",12,"\u540E\u7A97\u5BF9\u7740\u4E8C\u697C\u7684\u4F4F\u6237\uFF0C\u508D\u665A\u53EA\u7528\u624B\u6447\u78E8\u8C46\u673A\u3002"],[115,"blooms","\u82B1\u820D",9,8,9,18,rt,"\u6842\u82B1",5,"\u9000\u4E0B\u6765\u7684\u73BB\u7483\u7F50\u6D17\u5E72\u51C0\uFF0C\u63D2\u679D\u6BD4\u82B1\u74F6\u7A33\u3002"],[19,"noodle","\u4E24\u5206\u9762\u94FA",8,7.5,5,15,_n,"\u6C64\u9762",8,"\u65E9\u5E02\u6536\u644A\u524D\u591A\u716E\u4E00\u9505\u6C64\uFF0C\u7ED9\u591C\u73ED\u5DE5\u4EBA\u7559\u7740\u3002"]];y1.push([9,"barber","\u5C0F\u96EA\u7406\u53D1",8,7,8,20,rt,"\u6728\u68B3",4,"\u8F6C\u6905\u4E0B\u9762\u6709\u4E00\u9053\u78E8\u767D\u7684\u5706\uFF0C\u662F\u5C0F\u96EA\u7684\u5E08\u5085\u7559\u4E0B\u7684\u3002"],[29,"wash","\u663C\u591C\u6D17\u8863",8,7,0,24,re,"\u7682\u7247",2,"\u6700\u540E\u4E00\u9505\u7559\u7ED9\u7801\u5934\u4E0B\u73ED\u7684\u4EBA\uFF0C\u8BA4\u51C6\u84DD\u8272\u7684\u7BEE\u5B50\u3002"]);var Yh=new Map(y1.map(([i,e,t,n,s,r,o,a,l,c,h])=>[i,{id:e,name:t,w:n,d:s,open:r,end:o,accent:a,goods:l,cost:c,text:h,type:"shop"}])),Hd=[];function MM(i,e,t,n,s,r){E(i,s,e,.58,t,n,1.12,.92,.08,"wood"),r(e,t,n,.96),E(i,it,e,1.16,t,n+.14,.14,1,.055),E(i,pe,e-.53,1.42,t,.69,.44,.26,.084),D(i,nn,e-.53,1.44,t+.137,.53,.26,.025);for(let o of[-1,1])W(i,$,e+.36+o*.14,1.37,t,.21,.34,.94)}function jf(i,e,t,n,s){W(i,Ne,e,.49,t,.15,.91),W(i,$,e,.94,t,1.16,.095),s(e,t,1.18,1.18);for(let r of[-1,1]){let o=e+r*.96;E(i,n,o,.47,t,.64,.15,.64,.062);for(let a of[-1,1])W(i,de,o,.26,t+.22*a,.09,.47);E(i,n,o+r*.28,.73,t,.11,.67,.64),W(i,n,e+r*.25,1.12,t,.24,.24),s(o,t,.64,.65)}}function SM(i,e,t,n,s,r){let{id:o,accent:a}=e,l=o==="grocer"?3:o==="pages"?-1.5:0,c=-n+1.96;if(MM(i,l,c,3.32,a,s),tn(i,e.name,l,.78,c+.5,2.25,.48),o==="barber"||o==="wash"){let h=o==="barber";for(let u of[-1,1]){let f=O(i,u*3.26,.075,.02,-u*ye/2);for(let d of[-1,1]){let g=d*1.24;if(h){E(f,de,g,1.93,-.44,1.55,1.86,.15,.06,"wood"),E(f,_t,g,1.93,-.32,1.38,1.67,.09,.041,"glass"),D(f,Re,g,1.08,-.11,1.76,.12,.71);for(let _=0;_<3;_++)W(f,[rt,re,wt][_],g-.54+_*.26,1.28,.07,.19,.29,.78);W(f,pe,g,.14,1.24,.82,.22),W(f,de,g,.41,1.24,.21,.52),E(f,a,g,.62,1.24,.94,.28,.92,.126,"felt"),E(f,a,g,.99,1.61,.94,.86,.31,.131,"felt");for(let _ of[-1,1])E(f,Ne,g+_*.47,.81,1.23,.14,.27,.86,.057);s(u*2.02,d*1.24,1.22,1.1)}else for(let _ of[0,1]){let m=.68+1.34*_;E(f,wt,g,m,0,1.7,1.32,1.11,.114),E(f,re,g+.4,m+.48,.57,.59,.17,.06),B(f,pe,g,m-.07,.58,.9,.9,.17,"glass"),Kt(f,_t,g,m-.07,.62,.45,.074);for(let x of[-1,1])B(f,x>0?rt:ln,g+.12*x,m-.2,.669,.38,.24,.06)}s(3.25*u,d*1.24,1.23,1.74)}if(!h){E(f,Re,0,.57,1.29,2.28,1.08,1.04,.11,"wood"),s(u*1.96,0,1.18,2.34);for(let d=0;d<4;d++)E(f,d%2?nn:wt,.43,1.19+d*.15,1.32,.92,.15,.76,.07,"felt");bi(f,-.51,1.11,1.31,re)}}}else if(o==="pages"){tn(i,"\u7EED\u79DF\u5546\u8BAE\u4E2D",-1.87,1.57,c+.39,1.12,.49),tn(i,"\u591C\u8BFB\u6539\u671F",-3.42,2.4,-n+.37,1.06,.6);for(let h=0;h<3;h++)r(t-1,-n+.69+h*2.5,!0),xd(i,-t+1,-.66+h*1.75,s);bi(i,-2,.15,1,a,1),D(i,12089161,.92,.103,1.6,2.77,.024,2.1,"felt"),E(i,re,1.82,.53,1.62,1.57,.83,.89,.184),E(i,re,1.82,1.07,1.24,1.57,.9,.3,.126),s(1.82,1.63,1.6,1.1)}else if(o==="grocer"){for(let h=0;h<4;h++)r(-4.93+1.88*h,-n+.49,!1);for(let h of[-4.55,-2.1,2.07,4.56]){E(i,de,h,.51,1,1.49,.81,4.44,.09);for(let u=0;u<5;u++)bi(i,h,.91,-.61+.81*u,[Ye,Me,nn,rt,Ht][u]);s(h,1,1.49,4.44)}for(let h of[-4,-2])E(i,_t,h,1.43,-n+1.8,1.81,2.7,.86,.13,"glass"),s(h,-n+1.8,1.81,.86)}else if(o==="blooms"){for(let h of[-1,1])for(let u=0;u<3;u++){let f=h*(t-.97),d=-2.1+1.89*u;W(i,de,f,.39,d,1.5,.69),s(f,d,1.6,1.6);for(let g=0;g<3;g++)Tn(i,f+.46*k(g*2.1),.735,d+.46*ke(g*2.1),.69,[Re,re,rt][g])}for(let h=-2;h<=2;h++)On(i,h*1.46,2.89,.6,.32);bi(i,-1.85,.08,2.52,Ht)}else if(o==="roast"){for(let h of[-1,1])jf(i,h*2.02,.33,a,s);jf(i,-1.81,2.65,v1,s);for(let h of[-1,1]){E(i,Ne,h*2.86,1,-3.12,1.61,1.83,.91,.13),s(h*2.86,-3.12,1.61,.91);for(let u of[-1,1])W(i,Re,h*2.86+u*.35,2.26,-3.12,.53,.77,1.15)}Kt(i,$,2.78,2.2,1.12,.71,.045,!0);for(let h of[-1,1])Ke(i,de,[2.78+h*.69,2.2,1.12],[2.78+h*.69,3.18,1.12],.04)}else{E(i,Re,-2.19,.92,.29,.68,1.74,4.36,.08,"wood"),s(-2.19,.29,.68,4.36);for(let h=-1;h<=1;h++){let u=.36+1.43*h;W(i,_n,-1.31,.44,u,.61,.81),s(-1.31,u,.59,.59),W(i,wt,-2.19,2,u,.37,.29,1.53),W(i,13859625,-2.19,2.15,u,.49,.02);for(let f of[-1,1])Ke(i,de,[-2.2,.01+2,u],[-2+.066*f,2.62,u],.031)}jf(i,1.98,1.86,a,s);for(let h=0;h<4;h++)D(i,h%2?$:a,1.09+h*.54,2.73,-.91,.51,.84,.07,"felt")}return[l,c-.97]}var v1=13333815;function Tm(i,e,t,n,s){let r=Xr(i,(t+3)%10),o=Xr(i,(t+1)%10);ct(r,n,.09,s),ct(o,n+.74,.09,s+1.96),o.rotation.y=ye,Hd.push({k:t,s:e,host:r,client:o})}function bM(i,e){let{item:t}=p,n=p.time>=(e.open??0)&&p.time<(e.end??24),s=[];if(n&&["barber","wash"].includes(e.id)){let r=e.id==="wash",o=r?3:8;s.push([(r?"\u6D17\u6652\u5916\u8863 \xB7 \u534A\u5C0F\u65F6":"\u6362\u9886\u5DFE \xB7 \u4E00\u523B\u949F")+" \xB7 "+o+" C",()=>{if(p.wallet[p.id]<o)return fe("\u96F6\u94B1\u4E0D\u591F\u4E86\u3002");p.wallet[p.id]-=o,Ci(r?.5:.25),r?(p.washDay=p.day,p.hearts[p.id].rest=.1,pn("\u9999\u7682\u888B")):p.ribbon=!p.ribbon,fe(r?"\u6D17\u597D\u4E86\uFF0C\u8863\u888B\u91CC\u8FD8\u7559\u7740\u4E00\u679A\u9999\u7682\u888B\u3002":"\u4ECA\u5929\u6362\u4E2A\u6837\u5B50\u3002"),Wt("shop")}])}return e.goods&&n&&s.push(["\u8DDF\u5E97\u4E3B\u804A\u804A",()=>{p.memories[(i+3)%10].visits++,Ct("talk"),fe(e.text,7)}],["\u6D4F\u89C8\u5F53\u65E5\u8D27\u67B6",()=>Tl(e.name,e.open,e.end,[e.goods,e.cost],...{grocer:[["\u82B1\u79CD",2],["\u8C46\u4E73\u9762\u5305",5]],pages:[["\u9ED1\u80F6\u5531\u7247",24]],blooms:[["\u82B1\u79CD",2]],noodle:[["\u8471\u6CB9\u997C",4]],roast:[["\u8C46\u4E73\u9762\u5305",5]]}[e.id]||[["\u67DA\u5B50",3]])]),["pages","print","shop"].includes(e.id)&&s.push(["\u95EE\u95EE\u8857\u574A\u8FD1\u51B5",()=>P1({pages:0,print:1,shop:2}[e.id])]),["pages","roast","noodle"].includes(e.id)&&s.push(["\u5750\u4E0B\u6765\u6B47\u4E00\u4F1A\u513F",()=>{tS(i)}]),s}function wM(i,e,t,n){let r={north:1,east:1,studio:2,west:1,villa:3,commons:4,court:2,strand:4,SG:4,CN:4,US:3,JP:1}[e];if(!r||mu[Vt.findIndex((a,l)=>$r[l]?.id===e)]>=0)return;let o=O(i,t-.19,1.98,-.32,-ye/2);for(let a=0;a<r;a++){let l=O(o,(a-(r-1)/2)*.71,a%2*.12,0);D(l,de,0,0,0,.66,.83,.09),D(l,it,0,0,.06,.58,.74,.05),D(l,[re,ln,Ye,Ht][a],0,-.11,.097,.48,.39,.018),B(l,Me,.1,.16,.103,.18,.18,.023)}r===1&&zo(O(i,-t+.28,0,0,ye/2),0,2.78,0,2)}var Vt=[["\u8BB8\u6E14 \xB7 16 \u53F7\u5370\u5237\u95F4",1.6,-1,1.9,2.42],["\u97E9\u6885 \xB7 12 \u53F7\u82B1\u623F",11.46,-4,3,3],["\u5C0F\u6797 \xB7 27 \u53F7\u5408\u79DF\u95F4",-33,-1.37,2.22,2.56],["\u5468\u5C91 \xB7 8 \u53F7\u542C\u6F6E\u5385",12,29.4,4.72,3.79]],Ai=[],md=[],M1=[],gd=new $a(16760689,6,7);function TM(){let i=O($i);for(let n of $i.children.slice())n!==i&&i.add(n);Ai.push({o:i,blocks:Jm.slice(),walls:wl.slice()});for(let n=1;n<=3;n++){let[s,r,o,a,l]=Vt[n],c=O($i),h=O(c),u=[],f=[],d=(_,m,x,v)=>f.push([_-x/2,m-v/2,_+x/2,m+v/2]),g=[0,7970678,4422532,9130310][n];E(h,Ne,0,-.105,0,2*a+.4,.22,2*l+.4,.06);for(let _=0;_<18;_++)E(h,Yt(n===3?12749926:Re,.93+fn(.09)),0,.01,l*((_+.5)/9-1),2*a,.083,l/9-.008,0,"wood");for(let _ of[-1,1])for(let m of[0,1]){let x=O(c,m?_*(a+.08):0,0,m?0:_*(l+.08),m?-_*ye/2:_===1?ye:0),v=m?l:a;u.push({o:x,x:m?_:0,z:m?0:_}),E(x,m?$:n===2?11849419:16176800,0,1.65,0,v*2+.29,3.28,.158,.065,"plaster");for(let S of[.16,3.19])E(x,Ne,0,S,.1,v*2+.26,.14,.105,.02,"wood");if(!m&&_===1)fu(x,0,0,g,["","12","27","8"][n]);else if(!m||_<0){uu(x,0,1.94,.091,v*1.18,1.89,g,2);for(let S of[-1,1])for(let M=0;M<5;M++)E(x,M%2?it:g,S*(.63*v+M*.091),1.877,.32+M%2*.05,.148,2.29,.08,.04,"felt")}else for(let S of[-1,0,1])E(x,Ne,S,2,.14,.86,.96,.1,.05),E(x,wt,S,2,.2,.78,.88,.06),E(x,_t,S,2,.24,.66,.68,.03),B(x,Me,S+.09,2.1,.27,.23,.23,.04),B(x,on,S,1.81,.27,.67,.27,.048);Qh(x)}E(h,g,0,.064,.226,a*1.07,.036,l*1.181,.07,"felt");for(let _ of[-1,1])for(let m=0;m<3;m++)E(h,it,0,.09,.226+_*(l*.51-m*.104),a,.016,.043,0);if(n===1){for(let _=0;_<6;_++)Tn(h,-2.48+_*.968,.65,-l+.6,.66,[_n,_t,wt][_%3]),E(h,de,-2.48+_*.968,.36,-l+.6,.94,.58,.8,.043,"wood");d(0,-l+.6,5.85,.88);for(let _ of[-1,1])E(h,Re,_*1.8,.4,.74,1.14,.69,1.46,.1,"wood"),E(h,on,_*1.8,.778,.74,1.117,.18,1.36,.082,"felt"),E(h,g,_*2.23,1.03,.74,.3,1.06,1.41,.12,"felt"),d(_*1.8,.74,1.23,1.48);W(h,de,0,.37,.39,1.22,.63,1,"wood"),d(0,.39,1.2,1.2);for(let _ of[-.33,0,.33])W(h,wt,_,.8,.39,.21,.214,.95);B(h,re,.1,.847,.048,.413,.36,.416),Kt(h,re,.294,.87,.079,.118,.024)}else if(n===2){for(let m of[0,1]){let x=.56+1.31*m;E(h,Ne,-1.51,x,-.68,1.236,.166,2.76,.04,"wood"),E(h,m?_t:_n,-1.51,x+.159,-.46,1.18,.21,2.18,.082,"felt"),E(h,wt,-1.51,x+.187,-1.69,1,.232,.55,.09,"felt");for(let v of[-1,1])E(h,Re,-1.51+v*.6,1.19,-.68+(m?1:-1)*1.34,.1,2.4,.1,.021)}d(-1.5,-.68,1.34,2.84);let _=qr(h);ct(_,1.636,.089,.5),d(1.63,.5,.83,2.11);for(let m=0;m<3;m++)E(h,m===2?Me:Re,1.52,m*.47+.307,-1.744,1,.46,.81,.04),E(h,wt,1.52,m*.47+.307,-1.31,.59,.19,.05);d(1.52,-1.74,1.01,.862),Kt(h,pe,0,2.36,-l+.4,.402,.047)}else{for(let _ of[-1,0,1])E(h,12617046,_*1.43,.434,1.49,1.45,.736,1.374,.146,"felt"),E(h,it,_*1.43,1,2,1.43,1.04,.448,.167,"felt"),E(h,g,_*1.43,.97,1.61,.71,.65,.26,.12,"felt").rotation.z=_*.34;d(0,1.5,4.48,1.51);for(let _ of[-1,1]){E(h,pe,_*2,1,-l+.65,.87,1.9,.84,.062);for(let m of[.65,1.38])W(h,Ne,_*2,m,-l+1.083,.56,.09).rotation.x=ye/2,B(h,pe,_*2,m,-l+1.15,.33,.33,.077)}E(h,de,0,.546,-l+.684,3.22,1.06,.85,.074,"wood"),d(0,-l+.684,5,.94),W(h,pe,0,1.108,-l+.684,.743,.052),W(h,Me,0,1.145,-l+.684,.22,.036);for(let _=0;_<17;_++)E(h,xn([rt,$,nn,ln]),-1.41+.049*_,1.41,-l+.564,.044,.67,.55,0);for(let _ of[-1,1])Tn(h,_*3.56,.09,-2,1.38)}Qh(h),Ai.push({o:c,blocks:f,walls:u}),$t(r,o,"\u62DC\u8BBF "+s,()=>Ko(!0,n),2.08)}$i.add(gd),ct(gd,0,2.58,-.5);let e=O(i,1.58,1.268,1.482);for(let n of[2,4,5]){let s=O(e);if(md.push([n,s]),n===2)Tn(s,0,0,0,.357);else if(n===4)for(let r=0;r<4;r++)E(s,r%2?rt:$,0,r*.049,0,.35,.046,.386);else W(s,pe,0,.045,0,.379,.07),W(s,Ye,0,.086,0,.113,.026)}for(let n=0;n<5;n++){let s=O(i,-1.54+n*.49,1.018,-2.211);E(s,wt,0,0,0,.414,.289,.02),B(s,[re,rt,Re][n%3],0,0,.022,.193,.19,.024),md.push([-n-1,s])}let t=O(et,-145,.099+In(-145,-50),-50);E(t,de,0,.1,0,3.08,.18,1.16,.061,"wood"),E(t,Ne,0,.188,0,2.93,.06,1.042,.025),vt(-145,-50,3.08,1.16);for(let n of[-1,0,1]){let s=O(t,n,.2,0);M1.push(s);for(let r=0;r<5;r++){let o=fn(.32),a=fn(.31);W(s,Ht,o,.27,a,.04,.55);for(let l=0;l<6;l++)B(s,n===0?rt:Me,o+.11*ke(l*ye/3),.54+.11*k(l*ye/3),a,.181,.16,.11);B(s,wt,o,.54,a+.05,.134)}}$t(-145,-50,"\u7167\u6599\u82B1\u5E8A",EM,2.11),$t(-145,-55,"\u6458\u4E00\u679A\u67DA\u5B50",()=>{if(p.harvest===p.day)return fe("\u4ECA\u5929\u7559\u4E9B\u7ED9\u522B\u4EBA\u5427");p.harvest=p.day,pn("\u67DA\u5B50"),Ct("work"),fe("\u4E00\u679A\u67DA\u5B50 \xB7 \u53EF\u4EE5\u9001\u7ED9\u9646\u5C9A")},1.37)}function AM(){Ai[p.roomId]||DM(p.roomId),Ai.forEach((i,e)=>i&&(i.o.visible=e===p.roomId)),wl=Ai[p.roomId].walls,p.inRoom&&Vo(p.roomId)}function EM(){let i=p.plots.filter(Boolean).length;Lt("\u679C\u56ED \xB7 \u82B1\u5E8A",i+" / 3 \u5DF2\u79CD\u4E0B \xB7 "+(p.watered?"\u6D47\u8FC7\u6C34\u4E86":"\u6D47\u6C34\u6216\u4E0B\u96E8\u540E\uFF0C\u9694\u5929\u957F\u9AD8\u3002\u4E24\u665A\u540E\u53EF\u6536\u83B7\u3002"),[["\u79CD\u4E00\u682A",()=>{if(i===3||!p.item.\u82B1\u79CD)return fe("\u9700\u8981\u7A7A\u4F4D\u4E0E\u82B1\u79CD \xB7 \u53BB\u4FBF\u5229\u5E97\u770B\u770B");p.plots[p.plots.indexOf(0)]=1,pn("\u82B1\u79CD",-1),Ct("work")}],["\u6D47\u6C34",()=>{p.watered=1,Ct("work"),fe("\u571F\u58E4\u6E7F\u6DA6\u4E86")}],["\u6458\u6842\u82B1",()=>{let e=p.plots.indexOf(3);if(e<0)return fe("\u518D\u7B49\u51E0\u5929");pn("\u6842\u82B1"),p.plots[e]=0,fe("\u6536\u83B7\u4E86\u6842\u82B1")}]])}function RM(){let i=p.roomId;if(!p.inRoom){M1.forEach((e,t)=>{e.visible=!!p.plots[t],e.scale.setScalar(p.plots[t]/3)});return}for(let e of Hd)e.k===i&&(e.host.visible=!e.s.goods||p.time>=e.s.open&&p.time<e.s.end,e.client.visible=e.host.visible&&Cn(e.client.position)>1.05,e.host.act(Ge,0,.033,k(Ge)>0?"work":"talk"),e.client.act(Ge,0,.033,k(Ge)>0?"talk":"shop"));md.forEach(([e,t])=>t.visible=e<0?p.mail.filter(n=>n.reply).length>=-e:p.decor===e),Nd.forEach((e,t)=>{e.scale.x=p.curtain?2.39:1,e.position.x=-.5+(t?1:-1)*(p.curtain?.53:.903)}),gd.intensity=p.light?5:0}function S1(){if(p.roomId>=4)return UM(p.roomId);let i=p.roomId;Lt(Vt[i][0],["\u4E24\u53EA\u676F\u5B50\uFF0C\u7559\u7ED9\u4E0D\u540C\u7684\u4E0B\u73ED\u65F6\u95F4\u3002","\u8584\u8377\u679D\u4E0B\u538B\u7740\u590D\u8BCA\u8F66\u7968\uFF0C\u8336\u76CF\u8FD8\u6E29\u7740\u3002","\u4E0A\u94FA\u7684\u591C\u73ED\u8868\u65C1\u8D34\u7740\u4E00\u5F20\u624B\u7ED8\u7684\u9001\u4EF6\u5730\u56FE\u3002","\u9ED1\u80F6\u5531\u7247\u80CC\u540E\u5199\u7740\u7B2C\u4E00\u6B21\u5728\u5408\u79DF\u5C4B\u542C\u6B4C\u7684\u65E5\u671F\u3002"][i],[[p.light?"\u5173\u706F":"\u5F00\u706F",()=>{p.light=!p.light}],...i?[]:[[p.curtain?"\u62C9\u5F00\u7A97\u5E18":"\u5408\u4E0A\u7A97\u5E18",()=>{p.curtain=!p.curtain}],["\u6574\u7406\u9648\u5217",()=>Zo()],["\u6536\u8D77\u9648\u5217",()=>p.decor=0],["\u7761\u5230\u660E\u65E9",b1],["\u6362\u4E00\u4EF6\u5916\u5957",()=>{p.coat=((p.coat||0)+1)%4,qd(p.id)}]],["\u89C2\u5BDF\u65E7\u7269",()=>Lt("\u7269\u4EF6\u80CC\u9762",er[[1,9,8,3][i]][7])]])}function b1(){Ci(31-p.time),di=!0,fe("\u7B2C "+p.day+" \u5929 \xB7 \u65E9\u5B89\uFF01\u6309 B \u67E5\u4FE1")}function Tl(i,e,t,...n){if(p.time<e||p.time>=t)return fe(i+" \xB7 "+e+" \u81F3 "+t+" \u70B9\u8425\u4E1A");Lt(i,e+" \u2014 "+t+" \u65F6\u8425\u4E1A \xB7 \u4F59\u989D "+p.wallet[p.id]+" C",n.map(([s,r])=>[s+" \xB7 "+r+" C",()=>Yd(s,r,e,t)]))}var mu=[1,9,8,3,-1,0,2,-1,3,4,5,6,7],Wd=["\u67DA\u6728\u77EE\u51F3","\u6761\u7EB9\u706F\u51E0","\u8584\u8377\u76C6\u67B6","\u4FE1\u7B3A\u5C0F\u67DC"],w1=["\u5957\u8272\u8BD5\u6837","\u590D\u8BCA \xB7 \u5468\u4E09","\u9001\u8D27\u987A\u5E8F","\u6D77\u8FB9\u5F55\u97F3","","\u591C\u73ED\u6697\u623F","\u67DA\u5B50\u9171\u914D\u65B9","\u65B0\u5BB6\u94A5\u5319","\u6F6E\u6C50\u624B\u8BB0","\u7B2C\u4E00\u7089","\u4ECA\u5929\u8F6E\u6211\u6D17\u7897","\u56FE\u4E66\u5F52\u8FD8\u65E5","\u4EA4\u63A5\u672C"],T1=[re,rt,on,ln,_n,6518931,14652228,nn,5727833,10708808,14785392,5473666,4284797];function Xd(i){return p.flat5[i]??={wall:0,floor:0,stuff:[null,null,null,null]}}function CM(i,e){let t=[_n,Me,on,ln][e];for(let n of[-1,1])for(let s of[-1,1])W(i,de,.206*n,.197,.168*s,.072,.39,.87);if(E(i,Re,0,.394,0,.575,.102,.484,.047,"wood"),!e)E(i,_n,0,.471,0,.557,.086,.451,.04,"felt"),E(i,de,0,.653,-.217,.52,.36,.068,.033,"wood");else if(e===1)W(i,re,0,.55,0,.23,.22,.59),W(i,de,0,.745,0,.054,.29),W(i,Me,0,.896,0,.487,.33,.64,"felt"),Kt(i,$,0,.78,0,.215,.023,!0);else if(e===2)Tn(i,0,.45,0,.49);else{E(i,t,0,.648,0,.55,.45,.421,.044);for(let n of[-1,1])D(i,wt,0,.65+n*.105,.21,.47,.17,.04),B(i,de,0,.65+n*.105,.244,.07,.07,.056);D(i,$,.04,.89,.05,.26,.027,.18).rotation.y=.31}}function Vo(i){if(mu[i]==null||i===4)return;let e=Ai[i],t=Xd(i),{o:n,walls:s}=e,[,,,r,o]=Vt[i],a=T1[i];if(!e.props5){e.panel5=[],e.rugs5=[];let l=O(n),c=i===0?.92:At(1.4,r*.56);for(let f=-3;f<=3;f++){let d=D(l,f%2?a:$,f*c*.193,.108,o*.41,.18*c,.011,.043);d.rotation.y=f%2?.4:-.4}let h=s.find(f=>f.x===1).o,u=O(h,i<4?-o*.64:0,1.86,.221);E(u,Ne,0,0,0,1.04,1.25,.077,.033,"wood"),E(u,Re,0,0,.046,.96,1.16,.046,.02),tn(u,w1[i],0,.404,.101,.92,.236);for(let f of[-1,1]){let d=O(u,f*.204,-.08,.104);d.rotation.z=f*(.056+i*.013),D(d,wt,0,0,0,.36,.51,.03),D(d,f===1?a:_t,0,.037,.021,.29,.33,.021),B(d,Me,f*.054,.09,.039,.112,.098,.017),B(d,_n,0,.222,.046,.052,.052,.043)}if(dn(u),i>=5){if(i===5||i===12){let d=O(l,-r+1.72,0,-o+1.56);for(let g=-1;g<=1;g++)D(d,i===5?re:_n,0,1.12,g*.68,.091,1.76,.674,"felt"),D(d,$,.051,1.84,g*.68,.013,.088,.675);D(d,de,0,2.11,0,.123,.126,2.28),Ai[i].blocks.push([-r+1.62,-o+.46,-r+1.83,-o+2.66])}if([6,8,9,10,11].includes(i)){let d=O(l,-r+.75,0,o-.97,-.13);if(i===6||i===9)for(let g=0;g<3;g++)kr(d,.41,.09+g*.48,-.82,1+g%2);else if(i===10){for(let g of[-1,1])Ke(d,de,[.42+g*.64,.09,-.94],[.42,2.55,-1.24],.11);E(d,$,.42,1.54,-.97,1.44,1.46,.087);for(let g=-1;g<=1;g++)B(d,g?on:rt,.42+g*.37,1.38+.21*g,-.902,.43,.57,.056);B(d,Me,.09,1.89,-.894,.259,.259,.061)}else if(i===11){for(let g=0;g<4;g++)E(d,g%2?Re:re,.47,.3+.54*g,-.79,1.31,.5,.82,.076);for(let g=0;g<4;g++)D(d,wt,.47,.3+.54*g,-.36,.29,.11,.05)}else W(d,de,.51,.79,-.77,.12,1.51),W(d,$,.51,.157,-.77,.59,.15),W(d,Me,.51,1.81,-.77,1.01,.73,.42,"felt");Ai[i].blocks.push([-r+.6,o-2.39,-r+2.13,o-1.19])}let f=O(l,r-.8,.821,0);if([6,9,12].includes(i))for(let d=-1;d<=1;d++)W(f,[rt,$,re][d+1],d*.252,.19,0,.224,.38),W(f,Re,d*.252,.39,0,.24,.068);else if([8,11].includes(i))for(let d=0;d<5;d++)E(f,d%2?$:a,0,.043+d*.086,0,.57,.08,.39,.019).rotation.y=.087*d;else if(i===10)for(let d=-2;d<=2;d++)W(f,[_t,rt,Re,Me,re][d+2],d*.122,.142,0,.085,.285);else E(f,pe,0,.17,0,.57,.35,.22,.049),Kt(f,$,0,.187,.144,.128,.021),W(f,rt,.146,.363,0,.078,.037)}dn(l);for(let f of s){if(f.z===1)continue;let d=f.x?o:r;for(let[g,_]of[a,12744028,5867395,13608537].entries()){let m=O(f.o);D(m,_,0,.59,.106,d*2,.793,.022,"wood"),D(m,de,0,1,.137,d*2,.066,.069,"wood");for(let x=-d+.29;x<d;x+=.55)D(m,_,x,.599,.145,.045,.754,.047);dn(m),e.panel5.push([m,g])}}for(let f of[9459267,13482893,7965824]){let d=O(n);for(let g=0;g<16;g++)D(d,Yt(f,g%2?.97:1),0,.069,((g+.5)/8-1)*o,r*2,.014,o/8-.011,"wood");dn(d),e.rugs5.push(d)}e.props5=Wd.map((f,d)=>{let g=O(n);return CM(g,d),dn(g),g})}for(let[l,c]of e.panel5)l.visible=t.wall===c;e.rugs5.forEach((l,c)=>l.visible=t.floor===c+1),e.props5.forEach((l,c)=>{let h=t.stuff[c];l.visible=!!h,h&&(ct(l,h.x,.085,h.z),l.rotation.y=h.r*ye/2)})}function A1(i,e,t,n,s=-1){let r=p.flat5[i];return r?r.stuff.some((o,a)=>a!==s&&o&&se(e-o.x)<.303+n&&se(t-o.z)<.303+n)||!!(r.guest&&dt(e-r.guest.x,t-r.guest.z)<n+.26):!1}function E1(i,e){let[,,,t,n]=Vt[i],s=[];for(let r=-Math.floor(n/.4);r<=Math.floor(n/.4);r++)for(let o=-Math.floor(t/.4);o<=Math.floor(t/.4);o++){let a=o*.4,l=r*.4;se(a)>t-.4||se(l)>n-.4||se(a)<.72&&l>n-1.66||dt(p.x-a,p.z-l)<.82||A1(i,a,l,.36,e)||Ai[i].blocks.some(([c,h,u,f])=>a>c-.34&&a<u+.34&&l>h-.34&&l<f+.34)||s.push({x:a,z:l,r:0})}return s}function IM(i){let e=p.roomId,t=Xd(e),[,,,n,s]=Vt[e],r=t.stuff[i],o=E1(e,i),a='<svg style="display:block;width:100%;height:38vh" viewBox="'+[-n,-s,n*2,s*2].join(" ")+'"><rect x="'+-n+'" y="'+-s+'" width="'+2*n+'" height="'+2*s+'" fill="#ddbb8d"/>';for(let[l,c,h,u]of Ai[e].blocks)a+='<rect fill="#926556" x="'+l+'" y="'+c+'" width="'+(h-l)+'" height="'+(u-c)+'"/>';for(let[l,c]of t.stuff.entries())c&&(a+='<circle cx="'+c.x+'" cy="'+c.z+'" r=".29" fill="'+(i===l?"#b65232":"#446857")+'"/>');a+='<circle cx="'+p.x+'" cy="'+p.z+'" r=".23" fill="#ffe393"/>',o.forEach(({x:l,z:c},h)=>a+='<circle data-spot="'+h+'" style="cursor:pointer" fill="#fffae2" cx="'+l+'" cy="'+c+'" r=".156"/>'),Lt(Wd[i],"\u4E0B\u65B9\u662F\u95E8\u3002\u9EC4\u8272\u662F\u4F60\uFF0C\u767D\u70B9\u53EF\u653E\u7F6E\uFF0C\u7EA2\u8272\u4E3A\u5F53\u524D\u7269\u4EF6\u3002"+a+"</svg>",[...r?[["\u65CB\u8F6C 90\xB0",()=>{r.r=(r.r+1)%4,Vo(e)}],["\u6536\u8FDB\u67DC\u5B50",()=>{t.stuff[i]=null,Vo(e)}]]:[],["\u5176\u4ED6\u7269\u4EF6",R1]]),Fn.querySelectorAll("[data-spot]").forEach(l=>l.onclick=()=>{t.stuff[i]={...o[l.dataset.spot],r:r?.r||0},Vo(e),Wn(),an()})}var vi;function PM(){let i=p.inRoom&&p.flat5[p.roomId]?.guest;if(vi&&(vi.visible=!1),!!i){if(i.day!==p.day||i.until<p.time){delete p.flat5[p.roomId].guest;return}(!vi||vi.person!==i.id)&&(vi?.removeFromParent(),vi=Xr($i,i.id),du(vi),vi.person=i.id),vi.visible=!0,ct(vi,i.x,.081,i.z),vi.rotation.y=Rn(p.x-i.x,p.z-i.z),vi.act(Ge,0,.033,"talk")}}function R1(){let i=p.roomId;if(!p.inRoom||mu[i]==null||i===4)return fe("\u5230\u4F4F\u5B85\u91CC\u518D\u6309 I\u3002");if(!Y1())return Lt(Vt[i][0],w1[i]+" \xB7 \u62DC\u8BBF\u65F6\u8BF7\u4FDD\u7559\u539F\u6837\u3002");oi&&Zd();let e=Xd(i);Lt("\u5B89\u987F\u4E0B\u6765","\u6BCF\u4E00\u4EF6\u90FD\u53EF\u4EE5\u632A\u52A8\u3001\u8F6C\u5411\u6216\u6536\u8D77\u3002\u66F4\u6362\u5899\u88D9\u65F6\u4FDD\u7559\u539F\u6709\u7A97\u6846\u3002",[...Wd.map((t,n)=>[(e.stuff[n]?"\u632A\u52A8 ":"\u6446\u653E ")+t,()=>IM(n)]),["\u66F4\u6362\u5899\u88D9",()=>{e.wall=(e.wall+1)%4,Vo(i)}],["\u66F4\u6362\u5730\u677F",()=>{e.floor=(e.floor+1)%4,Vo(i)}],["\u716E\u67DA\u5B50\u8336",()=>{if(!p.item.\u67DA\u5B50)return fe("\u9700\u8981\u4E00\u9897\u67DA\u5B50\u3002");pn("\u67DA\u5B50",-1),pn("\u67DA\u5B50\u8336"),Ci(.25),Ct("sip"),fe("\u7559\u4E86\u4E00\u676F\u8336\u3002")}],["\u8BFB\u4E00\u4F1A\u513F",()=>{let t=["\u65E7\u753B\u62A5","\u4E24\u5CB8\u4E4B\u95F4"].find(n=>p.item[n]);if(!t)return fe("\u5E26\u4E00\u672C\u9986\u85CF\u6216\u65E7\u753B\u62A5\u56DE\u6765\u5427\u3002");Ci(.25),Ct("read",8),fe(t+" \xB7 "+er[p.id][7],7)}],[e.guest?"\u9001\u5BA2":"\u8BF7\u670B\u53CB\u559D\u8336",()=>{if(e.guest){delete e.guest;return}let t=p.memories.flatMap((n,s)=>s!==p.id&&n.days.length?[[Un(s),()=>{let r=E1(i,-1).sort((o,a)=>dt(o.x,o.z)-dt(a.x,a.z))[0];if(!r)return fe("\u7ED9\u670B\u53CB\u7559\u70B9\u7A7A\u4F4D\u3002");e.guest={...r,id:s,day:p.day,until:p.time+1},n.visits++,fe(Un(s)+" \xB7 "+er[s][6],6)}]]:[]);Lt("\u6765\u5750\u4E00\u5C0F\u65F6",t.length?"\u670B\u53CB\u6765\u5750\u4E00\u5C0F\u65F6\uFF0C\u6700\u665A\u5230\u5348\u591C\u3002":"\u5148\u51FA\u95E8\u804A\u804A\uFF0C\u8BA4\u8BC6\u4E00\u4F4D\u90BB\u5C45\u3002",t)}]])}function LM(){if(!an())return;let i=[],e=[];for(let t of[1,2]){let n=gl+"."+t,s,r;try{s=localStorage.getItem(n),s!==null&&(r=Zh(s))}catch{e.push("\u7B2C "+t+" \u69FD\u635F\u574F\u6216\u4E0D\u53EF\u8BFB\uFF0C\u5DF2\u8DF3\u8FC7\u3002")}i.push(["\u53E6\u5B58 "+t+(s!==null?" \xB7 \u8986\u76D6\u65E7\u8BB0\u5F55":""),()=>{function o(){try{let a=localStorage.getItem(gl);Zh(a),localStorage.setItem(n,a),fe("\u5DF2\u4FDD\u5B58\u5230 "+t)}catch{fe("\u672A\u80FD\u4FDD\u5B58\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u5B58\u50A8\u3002")}}s!==null?Lt("\u8986\u76D6\u7B2C "+t+" \u4EFD\u8BB0\u5F55\uFF1F","\u6B64\u64CD\u4F5C\u65E0\u6CD5\u64A4\u9500\u3002",[["\u786E\u8BA4\u8986\u76D6",o]]):o()}]),r&&i.push(["\u8BFB\u53D6 "+t+" \xB7 "+Un(r.id)+" \u7B2C"+r.day+"\u5929",()=>Lt("\u56DE\u5230\u8FD9\u4E00\u5929\uFF1F","\u4F1A\u66FF\u6362\u5F53\u524D\u7684\u81EA\u52A8\u8FDB\u5EA6\u3002",[["\u786E\u8BA4\u56DE\u8BFB",()=>{try{let o=localStorage.getItem(n);if(o!==s)return fe("\u5B58\u6863\u5DF2\u53D8\u52A8\uFF0C\u8BF7\u91CD\u65B0\u6253\u5F00\u5B58\u6863\u62BD\u5C49\u3002");localStorage.setItem(gl,JSON.stringify(Zh(o))),z1=!0,location.reload()}catch{fe("\u7B2C "+t+" \u69FD\u65E0\u6CD5\u8BFB\u53D6\uFF0C\u5DF2\u4FDD\u7559\u81EA\u52A8\u8FDB\u5EA6\u3002")}}]])])}Lt("\u5B58\u6863\u62BD\u5C49","\u6B64\u6D4F\u89C8\u5668\u4E0E\u5730\u5740\u4E0B\u6709\u4E00\u4E2A\u81EA\u52A8\u8FDB\u5EA6\u3001\u4E24\u4EFD\u624B\u52A8\u8BB0\u5F55\u3002"+e.join(" "),i)}var $r=[null,null,null,null];function NM(){for(let[i,e]of["lane","floral","guest","music"].entries()){let t=Yo.get(e);Vt[i][1]=t.dx,Vt[i][2]=t.dz}u3(),TM(),Ai.forEach(({o:i},e)=>{let t=O(i);p1(e,t,Vt[e][3],Vt[e][4]),dn(t)});for(let i of[...cl.slice(1),...Yh.values()]){let e=Yo.get(i.id),t=Vt.length;Vt.push([i.name,e.dx,e.dz,i.w/2,i.d/2]),$r.push(i),Ai.push(null),$t(e.dx,e.dz,"\u8FDB\u5165 "+i.name,()=>Ko(!0,t),2.21)}$t(-145,-22.26,"\u8D70\u8FDB 16 \u53F7",()=>Ko(!0),1.91)}function DM(i){let e=$r[i],[t,,,n,s]=Vt[i],r=O($i),o=O(r),a=[],l=[],c=e.accent||[_t,Ye,on,ln,Re][i%5];function h(d,g,_,m){a.push([d-_/2,g-m/2,d+_/2,g+m/2])}let u=e.type!=="flat"&&e.type!=="salon";E(o,de,0,-.14,0,n*2+.41,.34,s*2+.41,.12);for(let d=0;d<18;d++)D(o,u?it:e.tatami?13745528:Re,0,.046,(d+.5)*s/9-s,n*2,.043,s/9-.018,u?"paving":"wood");for(let d=0;d<4;d++){let g=d*ye/2,_=d%2?n:s,m=d%2?s:n,x=O(r,-k(g)*(_+.09),0,-ke(g)*(_+.09),g);l.push({o:x,x:-k(g),z:-ke(g)}),E(x,d===0?Yt(c,.96):$,0,1.68,0,2*m+.27,3.38,.187,.078,"plaster");for(let v of[.21,3.22])D(x,de,0,v,.13,m*2,.18,.16,"wood");d===2?fu(x,0,.14,c,"\u51FA"):d!==3?uu(x,0,1.97,.22,m*1.19,1.77,c,2):i>12&&tn(x,e.name,0,2.26,.27,m*1.51,.76),dn(x)}function f(d,g,_){E(o,Ne,d,1.21,g,1.71,2.34,.58,.063,"wood"),h(d,g,1.75,.7);for(let m=0;m<4;m++){let x=.29+m*.55;D(o,Re,d,x,g+.15,1.72,.084,.57,"wood");for(let v=-3;v<=3;v++){let S=xn([rt,$,re,nn,Me]);_?D(o,S,d+v*.219,x+.19,g+.23,.184,.3+Dn()*.16,.36):W(o,S,d+v*.22,x+.23,g+.23,.187,.39,.74)}}}if(i>=24){let[d,g]=SM(o,e,n,s,h,f);Tm(r,e,i,d,g),h(d,g,.55,.51)}else if(u){let d=e.id==="cargo",g=e.goods,_=e.id==="office",m=e.id==="library";E(o,c,0,.62,-1.21,n*1.26,1.13,1.05,.12,"wood"),h(0,-1.21,n*1.28,1.11),E(o,$,0,1.21,-1.21,n*1.31,.13,1.11),tn(o,e.name,0,.75,-.63,n*1.14,.54);for(let x of[-1,1]){if(d){for(let v=0;v<3;v++)E(o,Re,x*(n-1),.57+v,0,1.32,.94,1.63),D(o,$,x*(n-1),.57+v,.81,.18,.94,.062);h(x*(n-1),0,1.32,1.63)}else f(x*(n-1.03),-s+.61,m||_||e.id==="print");if(g)for(let v=1;v<=5;v++)B(o,v%2?Re:it,v*x*.31,1.45,-1.13,.34,.31,.48);else _||e.id==="print"?(E(o,pe,x*1.34,1.72,-1.36,1.25,.87,.173),D(o,_t,x*1.34,1.75,-1.27,1.18,.69,.03)):e.id==="clinic"&&(E(o,$,x*2.91,.66,.72,1.11,1.17,2.65,.13),E(o,nn,x*2.91,1.23,.84,1.11,.16,1.71),h(x*2.91,.72,1.11,2.65))}(m||g)&&(W(o,de,n-1.12,.5,1.34,1.46,.86),h(n-1.12,1.34,1.47,1.47)),Tm(r,e,i,0,-2.18),h(0,-2.18,.5,.5)}else{let d=e.double?2.02:1.34,g=-n+d/2+.28,_=-s+1.83;if(e.type==="salon"||e.id==="US")E(o,c,g,.48,_,1.36,.88,2.81,.28,"felt"),E(o,c,g-.51,.94,_,.48,1.02,2.72,.19),h(g,_,1.47,2.81);else{for(let x=0;x<=(e.bunk?1:0);x++){let v=(e.tatami?.18:.43)+x*1.34;E(o,Ne,g,v,_,d,.21,2.63,.088,"wood"),E(o,c,g,v+.21,_+.12,d,.29,2.23,.14,"felt"),E(o,wt,g,v+.23,_-.92,d*.83,.22,.59,.11)}if(e.bunk)for(let x of[-1,1])for(let v of[-1,1])W(o,de,g+x*d*.49,1,_+v*1.27,.11,2.1);h(g,_,d,2.66)}n>2.4&&f(n-1.16,-s+.61,e.books||e.id==="court");let m=e.tatami?.34:.74;E(o,de,n-.79,m,.01,1.22,.143,1.84,.086,"wood"),h(n-.79,0,1.22,1.84);for(let x of[-1,1])D(o,de,n-.79,m/2,x*.74,.91,m,.11),W(o,wt,n-.77,m+.21,x*.41,.26,.25);D(o,c,0,.08,s*.42,1.53,.02,1.12,"felt"),e.id==="strand"&&W(o,re,n-.56,m+.42,0,.42,.72,.79)}Tn(o,-n+.55,.09,s-.66,.87),i<24&&VM(o,e,n,s,c,h),wM(o,e.id,n,s),p1(i,o,n,s),On(o,0,2.91,-.68,.51),dn(o),Ai[i]={o:r,walls:l,blocks:a}}function UM(i){let e=$r[i],t=[];e.goods&&t.push(["\u4E70 "+e.goods+" \xB7 "+e.cost+" C",()=>Yd(e.goods,e.cost,e.open,e.end)]),e.id==="shop"&&(t.push(["\u5E97\u91CC\u7684\u5176\u4ED6\u4E1C\u897F",()=>Tl("\u65E9\u5B89\u4FBF\u5229\u5E97",5,23,["\u82B1\u79CD",2],["\u65E7\u753B\u62A5",7])]),p.item.\u5305\u88F9&&t.push(["\u4EA4\u5305\u88F9 +18 C",()=>{p.wallet[p.id]+=18,pn("\u5305\u88F9",-1),fe("\u5DF2\u7B7E\u6536 \xB7 18 C")}])),e.action&&t.push([e.action,()=>{if(e.id==="cargo"){p.item.\u5305\u88F9=1;let r=Yo.get("shop");Hr("\u65E9\u5B89\u4FBF\u5229\u5E97",r.dx,r.dz)}e.id==="office"&&(Ci(.5),p.wallet[p.id]+=14);let s={library:"\u4E24\u5CB8\u4E4B\u95F4",clinic:"\u968F\u8EAB\u6025\u6551\u5305",print:"\u5CB8\u7EBF\u660E\u4FE1\u7247"}[e.id];s&&pn(s),fe(s||e.action),Ct("work")}]),e.id==="print"&&t.push(["\u53C2\u52A0\u5F81\u5370",pM],["\u5370\u660E\u4FE1\u7247",_1]),t.length||t.push(["\u5750\u4E0B\u6765\u6B47\u4E00\u4F1A\u513F",()=>{Ct("sit",3),Ci(.25)}]);let n=e.goods&&(p.time<e.open||p.time>=e.end);Lt(e.name,(e.goods?(n?"\u5DF2\u6253\u70CA \xB7 ":"\u8425\u4E1A\u4E2D \xB7 ")+e.open+"\u2013"+e.end+" \u65F6<p>":"")+e.text.replace("\u6309 P","\u6309 U"),(n?[]:t).concat(bM(i,e)))}var Qf="",C1=new _i(320,192),FM=new Di({map:C1.texture});function I1(){if(!p.inRoom){Qf="";return}let i=p.roomId,e=[i,Math.floor(p.time),p.weather].join("/");if(e===Qf)return;Qf=e;let[,t,n,s]=Vt[i],r=Qs.find(l=>l.dx===t&&l.dz===n);if(!r)return;let o=wl.find(l=>l.z<-.9).o;if(!o.userData.pane){let l=i===0?1.61:1.16*s-.14;ut(o,hu,FM,i===0?-.499:0,i===0?1.97:1.95,i===0?.367:i<4?.305:.43,l,i===0?1.32:1.68,1);for(let c of[-1,1])D(o,$,(i===0?-.499:0)+l*.25*c,1.95,i===0?.385:i<4?.322:.45,.05,1.48,.04);o.userData.pane=!0}let a=new ii(67,5/3,.12,106);ct(a,t,In(t,n)+2.1,n),a.lookAt(t+k(r.rot)*6,In(t,n)+1.68,n+ke(r.rot)*6),et.visible=!0,$i.visible=!1,c1(t,n,2,0,!0),fi.setRenderTarget(C1),fi.render(En,a),fi.setRenderTarget(null),$i.visible=!0,et.visible=!1,di=!0}var gu=[["\u534A\u9875\u706F\u706B",6,"\u9694\u58C1\u8981\u65E9\u7761\uFF0C\u591C\u8BFB\u7684\u4EBA\u5374\u53EA\u6709\u4E0B\u73ED\u540E\u624D\u6709\u7A7A\u3002\u65E7\u4E66\u5C4B\u6700\u540E\u8FD9\u4EFD\u79DF\u7EA6\uFF0C\u600E\u4E48\u7EED\uFF1F",["\u5408\u5F00\u65E9\u8BFB\u684C","\u79FB\u5230\u5DF7\u53E3\u81EA\u53D6"],["\u65E9\u4E0A\u516D\u65F6\u6211\u6765\u5F00\u95E8\u3002\u4E66\u684C\u591A\u4E86\u4E00\u5F20\uFF0C\u591C\u91CC\u5012\u80FD\u65E9\u70B9\u628A\u706F\u5173\u4E86\u3002","\u81EA\u53D6\u7BEE\u9489\u597D\u4E86\u3002\u98CE\u5927\u7684\u591C\u91CC\uFF0C\u9EBB\u70E6\u6700\u540E\u4E00\u4E2A\u8BFB\u8005\u76D6\u597D\u76D6\u5B50\u3002"],"\u6728\u523B\u4E66\u7B7E"],["\u65E7\u8F68\u6700\u540E\u4E00\u73ED",0,"\u5E08\u5085\u7684\u7EC7\u673A\u4E0D\u518D\u63A5\u5355\u4E86\uFF0C\u5F92\u5F1F\u60F3\u628A\u58F0\u97F3\u7559\u4E0B\u6765\u3002\u6709\u4EBA\u8BF4\uFF0C\u8FD8\u4E0D\u5982\u628A\u4F4D\u7F6E\u8BA9\u7ED9\u5B69\u5B50\u3002",["\u4FDD\u7559\u4E00\u67B6\u7EC7\u673A","\u529E\u4E00\u56DE\u5C0F\u753B\u5C55"],["\u5E08\u5085\u628A\u65E7\u98DE\u8F6E\u64E6\u4EAE\u4E86\uFF0C\u661F\u671F\u65E5\u4F1A\u7ED9\u5B69\u5B50\u4EEC\u6F14\u793A\u3002","\u6211\u4EEC\u628A\u7A7A\u753B\u5939\u6302\u4E0A\u4E86\uFF0C\u7B2C\u4E00\u5F20\u662F\u5C0F\u5B69\u753B\u7684\u5317\u5761\u3002"],"\u65E7\u7EB1\u952D"],["\u6A90\u4E0B\u90A3\u6EF4\u96E8",8,"\u8865\u4F1E\u53F0\u7684\u7BF7\u5E03\u6F0F\u4E86\u3002\u4FEE\u597D\u80FD\u7559\u7ED9\u9001\u8D27\u7684\u4EBA\u7B49\u96E8\uFF0C\u4E5F\u53EF\u4EE5\u66FF\u5171\u7528\u82B1\u5E8A\u5B58\u6C34\u3002\u5730\u65B9\u53EA\u591F\u4E00\u79CD\u3002",["\u642D\u4E00\u628A\u516C\u7528\u4F1E","\u63A5\u96E8\u6C34\u7ED9\u82B1\u5E8A"],["\u6211\u56DE\u6765\u518D\u665A\u4E5F\u6709\u4E2A\u5730\u65B9\u5750\u7740\u628A\u978B\u64E6\u5E72\u4E86\u3002","\u63A5\u6C34\u6876\u5DF2\u7ECF\u6EE1\u4E86\u3002\u65E9\u4E0A\u6211\u4F1A\u987A\u624B\u6D47\u82B1\uFF0C\u4E0D\u7528\u7279\u610F\u8D77\u65E9\u5566\u3002"],"\u84DD\u5E03\u5FBD\u7AE0"]];function P1(i){let[e,t,n,s,r,o]=gu[i],a=p.plots4[i];if(!a)return Lt(e,Un(t)+" \xB7 "+n,s.map((l,c)=>[l,()=>{p.plots4[i]={k:c,day:p.day,by:p.id},p.memories[t].proposal=l,fe("\u660E\u65E5\u6765\u770B \xB7 "+l)}]));if(!a.reply)return Lt(e,"\u5DF2\u7ECF\u7EA6\u597D\u300C"+s[a.k]+"\u300D\u3002\u7B49\u5929\u4EAE\u518D\u6765\u5427\u3002");if(!a.thanks)return Lt(e,Un(t)+" \u7559\u7684\u5B57\u6761 \xB7 "+r[a.k],[["\u628A\u8FD9\u5929\u8BB0\u4E0B\u6765",()=>{pn(o),a.thanks=!0,p.memories[t].visits++,fe("\u6536\u5230 "+o)}]]);Lt(e,r[a.k]+"<p>\u7B2C "+a.day+" \u5929\uFF0C\u548C"+Un(a.by)+"\u4E00\u8D77\u51B3\u5B9A\u3002</p>")}function OM(){gu.forEach(([i,e,t,n,s],r)=>{let o=p.plots4[r];o&&o.day<p.day&&!o.reply&&(o.reply=s[o.k],p.memories[e].proposal=o.reply,r===2&&o.k===1&&(p.watered=1))}),p.plots4[2]?.reply&&p.plots4[2].k===1&&(p.watered=1)}var L1=[];function BM(){for(let[i,e]of[40,37,16].entries())for(let t of[0,1]){let n=Qs.find(a=>a.num===e),[s,r]=i===2?[-147,-50]:[n.dx+(i===0?4:6),n.dz+.41],o=O(et,s,In(s,r),r);if(i===0)if(t)bi(o,0,.04,0,re,1),bi(o,1.16,.04,0,Ye,1);else{E(o,de,0,.76,0,2.16,.17,.96);for(let a of[-1,1])W(o,Ne,a*.79,.39,0,.17,.8);bi(o,0,.88,0,$,1)}else if(i===1)if(t)for(let a=-1;a<=1;a++)W(o,Ne,a*1.19,.71,0,.14,1.44),D(o,$,a*1.19,1.46,0,1.11,1.27,.1),B(o,[Me,re,rt][a+1],a*1.19,1.46,.084,.83,.83,.08);else{Kt(o,re,0,1.01,0,.95,.111);for(let a=0;a<8;a++)Ke(o,de,[0,1,0],[.95*k(a*.79),1+.95*ke(a*.79),0],.09);E(o,de,0,.18,0,2.31,.34,.83)}else t?(W(o,ln,0,.57,0,.86,1.17),W(o,_t,0,1.17,0,.8,.09,1,"water")):(W(o,de,0,1.23,0,.11,2.54),W(o,Ye,0,2.44,0,3.2,.66,.08,"felt",10));dn(o),o.visible=!1,L1.push({a:o,i,k:t})}}function zM(){for(let{a:i,i:e,k:t}of L1){let n=p.plots4[e];i.visible=!!n?.reply&&n.k===t}}var kM=[[12,-117,-124,"work"],[18,-117,-124,"talk"],[18,134,-40,"shop"],[13,143,35,"idle"],[12,-118,-124,"talk"],[16,-43,-110,"wave"],[10,35,-114,"talk"],[18,133,-40,"talk"],[16,-42,-110,"talk"],[10,36,-114,"idle"]];function GM(i,e){let[t,n,s,r]=kM[i];return e<t||e>t+.62?null:{x:n,y:-s+(p.rain?1.44:0),custom:r}}function VM(i,e,t,n,s,r){let o=O(i,0,0,-n+.54),a=e.id;function l(u,f,d,g){for(let _=0;_<4;_++)E(u,[nn,$,rt,it][_],f,d+.034*_,g,.59,.029,.48,.012).rotation.y=_*.083}function c(u,f,d,g){W(u,$,f,d+.13,g,.2,.23),Kt(u,de,f+.108,d+.14,g,.067,.019),W(u,Ne,f,d+.249,g,.158,.01)}function h(u,f,d=.51){W(i,de,u,d/2,f,.36,d,.69),W(i,s,u,d,f,.76,.16,1,"felt"),r(u,f,.68,.68)}if(["court","commons","SG","CN","US","villa","studio"].includes(a)){let u=.08,f=-n+1;E(i,Re,u,.75,f,1.88,.13,.94,.08,"wood");for(let d of[-1,1])D(i,de,u+d*.71,.41,f,.13,.74,.68);if(r(u,f,1.86,.94),h(u-.22,f+.93),a==="SG"||a==="CN")Tn(i,u+.47,.84,f,.54),c(i,u-.4,.84,f);else if(a==="US"||a==="villa"){E(i,pe,.16,1.29,f,1.18,.78,.15,.075),D(i,_t,.16,1.29,f+.09,1.05,.62,.035,"glass"),c(i,-.63,.84,f);for(let d=-1;d<2;d++)E(i,[rt,it,$][d+1],-t+1.08,.99,-n+1.94+d*.71,.76,.21,.59,.098,"felt")}else l(i,u-.29,.84,f),c(i,u+.56,.84,f);for(let d=-1;d<=1;d++)D(i,[$,_t,rt][d+1],t-.79,1.07+.06*d,.04+.28*d,.42,.58,.061)}if(e.bunk){for(let u=0;u<4;u++)D(i,de,-t+1.64,.43+.34*u,-n+2.67,.083,.074,.73);for(let u=0;u<3;u++)E(i,[_t,Ye,$][u],-t+.26,1.57,.64+u*.39,.149,.64,.33,.064,"felt");E(i,Re,-t+.22,2.17,1,.26,.14,1.33)}if(a==="JP"){for(let u=0;u<4;u++)D(i,15322763,-.86+u*.57,.088,1,.54,.059,2.32,"felt");for(let u of[-1,1])E(i,re,u*.54,.19,1.51,.76,.16,.61,.075,"felt")}if(a==="strand"&&(h(t-1.97,.24),Tn(o,-.13,.079,.28,.83),l(i,t-.75,.85,.64)),["library","shop","supper","cafe"].includes(a)){let u=t-1.12,f=1.34;if(a==="library"){l(i,u,.99,f);for(let d of[-1,1])xd(i,-t+.44,d*1.29,r)}else c(i,u,.99,f),B(i,Re,u+.34,1.11,f,.33,.22,.28);if(h(u-.91,f+.51),a==="shop"&&xd(i,-t+.39,1.32,r),a==="supper")for(let d of[-1,1])W(i,re,d*1.82,1.57,-1.03,.69,.54,1.12),W(i,de,d*1.82,1.88,-1.03,.82,.11)}if(a==="print"){E(i,de,-t+1.43,.62,1,2,1.08,1.52,.092,"wood"),r(-t+1.43,1,2,1.52);for(let u of[-1,1])W(i,pe,-t+1.43,1.51,1+u*.32,.39,1.74).rotation.z=ye/2;Kt(i,re,-t+1.42,1.54,1.89,.67,.075),l(i,-t+1.38,1.21,1.22)}if(a==="clinic")for(let u of[-1,1]){let f=u*3.63;W(i,_t,f,1.14,1.91,.085,2.21),E(i,wt,f,2.14,1.91,.33,.48,.19),D(i,Ye,f,2.12,2.02,.23,.13,.019)}if(a==="office"){for(let u=0;u<3;u++)h(-2+u*2,.18);Tn(i,3.62,.08,1.33,1.45)}if(a==="cargo")for(let u=0;u<4;u++)D(i,Me,-3.54,.089,-1+u*1.14,.15,.016,.76)}function xd(i,e,t,n){E(i,Ne,e,1.12,t,.71,2.12,1.82,.061,"wood"),n(e,t,.76,1.82);for(let s=0;s<4;s++)for(let r=0;r<6;r++)D(i,[re,rt,it,Ye,nn][(r+s)%5],e+.22,.33+s*.47,t-.69+r*.27,.49,.38,.21)}var Al=[["\u665A\u5E02\u6536\u644A\u4EE5\u540E",125,-31,2,"\u5B69\u5B50\u7A97\u4E0B\u53EA\u5269\u6536\u644A\u58F0\uFF0C\u6C64\u9762\u644A\u5374\u9760\u591C\u73ED\u5BA2\u7EF4\u6301\u751F\u610F\u3002","\u6536\u6389\u4E24\u5F20\u5916\u684C","\u4FDD\u7559\u591C\u5BB5\uFF0C\u6DFB\u9694\u5C4F","\u7559\u4E86\u4E00\u6761\u5B89\u9759\u7684\u56DE\u5BB6\u8DEF\uFF0C\u9646\u5C9A\u5C11\u5356\u4E86\u51E0\u7897\u9762\u3002","\u6DFB\u4E86\u6728\u9694\u5C4F\uFF0C\u591C\u73ED\u4EBA\u8FD8\u6709\u5730\u65B9\u5403\u996D\u3002",-8,6],["\u6CB3\u8FB9\u7684\u94A5\u5319",5,108,3,"\u5824\u5CB8\u4E1A\u4E3B\u5728\u8BA8\u8BBA\u95E8\u524D\u7684\u7A7A\u5730\u3002\u9662\u91CC\u60F3\u6E05\u9759\uFF0C\u6563\u6B65\u7684\u4EBA\u60F3\u770B\u6C34\u3002","\u5171\u7528\u4F11\u61A9\u89D2","\u7559\u4E0B\u79C1\u5BB6\u5EAD\u9662","\u5468\u5C91\u5206\u62C5\u4E86\u9760\u6905\u548C\u517B\u62A4\u8D39\u7528\u3002","\u5EAD\u9662\u591A\u4E86\u4E00\u6392\u76C6\u683D\uFF0C\u5CB8\u8FB9\u4ECD\u6CA1\u6709\u4F11\u606F\u7684\u5730\u65B9\u3002",-16,0],["\u65E7\u5382\u7684\u661F\u671F\u5929",-117,-125,1,"\u7248\u753B\u5E08\u60F3\u5408\u79DF\u4E00\u4E2A\u644A\u4F4D\uFF0C\u5382\u91CC\u6253\u7B97\u6309\u6574\u5929\u6536\u8D39\u3002","\u5408\u6446\u5370\u5237\u684C","\u7ED9\u65E7\u673A\u5668\u8BA9\u8DEF","\u591A\u4E86\u5370\u5237\u684C\uFF0C\u8BB8\u6E14\u6536\u5230\u7B2C\u4E00\u7B14\u644A\u4F4D\u5206\u6210\u3002","\u7559\u51FA\u68C0\u4FEE\u9053\uFF0C\u82B1\u4E86\u70B9\u94B1\u6362\u96F6\u4EF6\u3002",12,-5]];function HM(i){let[e,t,n,s,r,o,a,l,c]=Al[i],h=p.forum[i];Lt(e,h?h.settled?(h.choice?c:l)+"\u3000"+Un(s)+" \u7684\u968F\u8EAB\u94B1\u53D8\u5316 "+h.amount+" C":"\u660E\u65E9\u518D\u6765\uFF0C\u5927\u5BB6\u8FD8\u5728\u5546\u91CF\u3002":r,h?[["\u8BFB\u4E00\u904D\u65E7\u8BAE\u9898",()=>fe(r,6)]]:[o,a,"\u7559\u7ED9\u90BB\u5C45\u51B3\u5B9A"].map((u,f)=>[u,()=>{p.forum[i]={choice:f,day:p.day,by:p.id},fe("\u7B49\u660E\u5929\u8857\u574A\u56DE\u8BDD\u3002")}]))}function WM(){Al.forEach(([i,e,t,n,s,r,o,a,l,c,h],u)=>{let f=p.forum[u];if(!f&&p.day>=u+3&&(f=p.forum[u]={choice:2,day:p.day-1,by:-1}),!f||f.settled||f.day>=p.day)return;f.choice===2&&(f.delegated=!0,f.choice=+(Gi(n,p.day)>.46));let d=f.choice?h:c;f.amount=Pt(d,-p.wallet[n]),p.wallet[n]+=f.amount,f.settled=p.day,p.memories[n].news=f.choice?l:a})}function XM(){for(let[i,[,e,t]]of Al.entries())for(let n=0;n<2;n++)Uo(e+2.66,t-1.56,()=>{let s=p.forum[i];return s?.settled&&s.choice===n},s=>{if(i===0&&n)for(let r=-2;r<=2;r++)D(s,r%2?re:nn,r*.42,.87,0,.4,1.73,.14,"wood");else if(i===1&&n||i===0&&!n)for(let r=-1;r<=1;r++)Tn(s,r,.03,0,.74);else if(i===2&&n)Kt(s,pe,0,.62,0,.56,.12),kr(s,1,0,0,0);else{D(s,de,0,.46,0,2.31,.19,.67,"wood");for(let r of[-1,1])D(s,re,r*.81,.2,0,.17,.47,.57);i===2&&kr(s,0,.56,0,0)}})}var qM=[8,6,5,4,7,2,1,4,0,6],_d=[0,2,6,7,12,3,4,8,1,20];function YM(){let i=p.time,e=p.day*96+Math.floor(i*4),t=p.weather;if(e===p.thoughtAt&&t===p.lastSky)return;p.lastSky=t;let n=e!==p.thoughtAt;p.thoughtAt=e;for(let s=0;s<10;s++){let r=p.hearts[s],o=window.diary.days[s],a=o[0]<o[1]?i*60>=o[0]&&i*60<o[1]:i*60>=o[0]||i*60<o[1];n&&(r.food=At(1,r.food+.071),r.company=At(1,r.company+.048),r.rest=At(1,r.rest+(a?.066:.032)));let l=Gi(s,2),c=p.wallet[s]>12,h=qM[s],u=[["\u5403\u996D",r.food+(c?.08:-.27)],["\u6B47\u811A",r.rest+(t===1?.17:0)],["\u627E"+Un(h),r.company+l*.15],["\u901B\u8857",.35+Gi(e,s)*.24]];u.sort((d,g)=>g[1]-d[1]);let f=a?"\u5F53\u73ED":i<5.5||i>22.5?"\u7761\u89C9":t===1&&l<.54?"\u907F\u96E8":u[0][0];r.mood=r.rest>.84?"\u56F0\u5026":f==="\u907F\u96E8"?"\u60E6\u8BB0\u5929\u6C14":r.company>.78?"\u60F3\u89C1\u670B\u53CB":"\u81EA\u5728",r.what=f,r.place=_d[s],f.startsWith("\u627E")&&(r.place=_d[h]),n&&(f==="\u5403\u996D"&&(r.food=.08),(f==="\u6B47\u811A"||f==="\u7761\u89C9")&&(r.rest=.11),f.startsWith("\u627E")&&(r.company=.09,r.met=p.day,r.bond++,r.last="\u7B2C"+p.day+"\u5929\u60F3\u53BB\u627E"+Un(h)),r.recent.push([e,f]),r.recent.length>12&&r.recent.shift())}}function ZM(i,e){let t=p.hearts[i];if(!t||["\u5F53\u73ED","\u7761\u89C9"].includes(t.what)||e%1>.34)return;let[n,s]=Qi[t.place];return{x:n+(i%2?.95:-.92),y:-s-(t.what==="\u907F\u96E8"?.24:1.19),custom:t.what==="\u5403\u996D"?"sip":t.what==="\u6B47\u811A"?"read":t.what==="\u901B\u8857"?"shop":"talk"}}function $M(){let[i,e]=p.inRoom?Vt[p.roomId].slice(1):[p.x,p.z],t=[];for(let[s,[r,o,a]]of Al.entries()){let l=dt(o-i,a-e),c=p.forum[s];t.push([r+" \xB7 "+(c?.settled?"\u5DF2\u56DE\u4FE1":c?"\u5546\u8BAE\u4E2D":Math.round(l)+" m"),()=>{c||l<6?HM(s):p.inRoom||p.layer||Xe?fe("\u5148\u56DE\u8857\u4E0A\uFF0C\u518D\u8DDF\u8D70\u5230\u73B0\u573A\u3002"):Hr(r,o,a,!0)}])}let n=p.hearts.map((s,r)=>Un(r)+"\u3000"+s.what+" \xB7 "+s.mood+(p.memories[r].news?"\u3000"+p.memories[r].news:"")).join("<br>");Lt("\u706F\u4E0B\u8BAE\u4E8B\u7C3F","\u5230\u73B0\u573A\u516D\u7C73\u5185\u518D\u51B3\u5B9A\u3002\u4E0D\u53C2\u52A0\u7684\u8BAE\u9898\u4ECE\u7B2C\u4E09\u5929\u5F00\u59CB\u9010\u4E2A\u4EA4\u7ED9\u90BB\u5C45\u3002<p>"+n+"</p>",t)}iM();P3();sM();H3();NM();oM();lM();BM();XM();uM();var gl="Cozy.World.5",_r=new Set,ei=nt("stage"),Ho=nt("hud"),Fn=nt("paper"),N1=()=>({...mM(),forum:{},flat5:{},hearts:ti.map((i,e)=>({what:"\u51FA\u95E8",mood:"\u81EA\u5728",place:_d[e],company:Gi(e),food:Gi(9,e),rest:.27,bond:0,recent:[]})),id:1,time:9.35,layer:0,mask:0,seen:[],goal:null,x:-145,z:-20.99,yaw:-.32,tilt:.55,zoom:10,mode:0,camLock:!1,camOutdoor:null,camIndoor:null,miniMap:!matchMedia("(pointer:coarse)").matches&&!navigator.maxTouchPoints,miniZoom:!0,comfort:!1,fauna:{},sprites:[],wish:"",wishDay:0,lastNoteDay:0,rain:!1,item:{},wallet:ti.map(i=>i.versions[0].balance),quality:1,eco:!!(matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints),bike:null,facing:2.68,inRoom:!1}),p=N1(),Bn=!1,xl=[],us=i=>!!i&&typeof i=="object"&&!Array.isArray(i),hl=i=>us(i)&&Number.isFinite(i.x)&&Number.isFinite(i.z),cs=(i,e)=>Number.isInteger(e)&&e>=0&&e<i.length;function yd(i,e){return{mode:[0,1,2,3].includes(i?.mode)?i.mode:e.mode,yaw:Number.isFinite(i?.yaw)?i.yaw:e.yaw,tilt:Number.isFinite(i?.tilt)&&i.tilt>=-.82&&i.tilt<=1.28?i.tilt:e.tilt,zoom:Number.isFinite(i?.zoom)&&i.zoom>=7.4&&i.zoom<=23.8?i.zoom:e.zoom}}function Zh(i){let e=JSON.parse(i),t=N1(),n=(r,o)=>Array.isArray(r)&&r.length===ti.length&&r.every(o);if(!us(e)||!cs(ti,e.id)||!cs(Vt,e.roomId)||!cs(fs,e.layer)||typeof e.inRoom!="boolean"||e.inRoom&&e.layer||!Number.isInteger(e.mask)||e.mask<0||e.mask>7||!Number.isSafeInteger(e.day)||e.day<1||!Number.isFinite(e.time)||e.time<0||e.time>=24||!hl(e)||se(e.x)>=(e.layer===2?257:194)||se(e.z)>=194||![0,1,2].includes(e.quality)||!n(e.wallet,Number.isFinite)||!n(e.memories,r=>us(r)&&[r.days,r.sent,r.gifts].every(Array.isArray))||!Array.isArray(e.visits))throw Error("\u65E0\u6548\u7684\u5C45\u6C11\u6216\u573A\u666F\u8BB0\u5F55");let s={...t,...e,...yd(e,t)};for(let r of["vehicleCamera","rideYaw","joy","aboard","onboard"])delete s[r];if(![s.item,s.forum,s.plots4,s.flat5,s.visitedStalls].every(us)||![s.seen,s.mail,s.photos,s.plots,s.volume].every(Array.isArray)||s.volume.length!==3||!s.volume.every(Number.isFinite)||s.plots.length!==3||!s.plots.every(Number.isFinite)||!Object.values(s.item).every(Number.isFinite)||!Object.entries(s.plots4).every(([r,o])=>cs(gu,+r)&&us(o)&&cs(ti,o.by)&&[0,1].includes(o.k))||!Object.entries(s.forum).every(([r,o])=>cs(Al,+r)&&us(o)&&(o.by===-1||cs(ti,o.by))&&[0,1,2].includes(o.choice))||!s.mail.every(r=>us(r)&&cs(ti,r.i))||!n(s.hearts,r=>us(r)&&Array.isArray(r.recent)&&cs(Qi,r.place)&&[r.food,r.company,r.rest,r.bond].every(Number.isFinite))||!Object.entries(s.flat5).every(([r,o])=>cs(Vt,+r)&&us(o)&&Array.isArray(o.stuff)&&o.stuff.length===4&&o.stuff.every(a=>a===null||hl(a)&&Number.isInteger(a.r))&&(!o.guest||hl(o.guest)&&cs(ti,o.guest.id))))throw Error("\u65E0\u6548\u7684\u751F\u6D3B\u8BB0\u5F55");for(let r of["camLock","miniMap","miniZoom","comfort"])typeof s[r]!="boolean"&&(s[r]=t[r]);s.fauna=us(e.fauna)?Object.fromEntries(Object.entries(e.fauna).filter(([r,o])=>typeof r=="string"&&Number.isSafeInteger(o)&&o>=0)):{},s.sprites=Array.isArray(e.sprites)?e.sprites.filter(r=>Number.isInteger(r)&&r>=0&&r<24):[],s.wish=typeof e.wish=="string"?e.wish.slice(0,60):"",s.wishDay=Number.isSafeInteger(e.wishDay)&&e.wishDay>=0?e.wishDay:0,s.lastNoteDay=Number.isSafeInteger(e.lastNoteDay)&&e.lastNoteDay>=0?e.lastNoteDay:0;for(let r of["camOutdoor","camIndoor"])s[r]=us(e[r])?yd(e[r],s):null;return Number.isFinite(s.facing)||(s.facing=t.facing),Number.isFinite(s.orbit)||delete s.orbit,hl(s.bike)||(s.bike=null),(!hl(s.goal)||typeof s.goal.name!="string"||/[<>]/.test(s.goal.name))&&(s.goal=null),s}try{let i=localStorage.getItem(gl);i!==null&&(p=Zh(i))}catch{}var ds={x:0,y:0,run:!1,active:!1},JM,KM,$o=null,Wo=0,$h=null,El=()=>$o||p;function D1(){!p.camLock&&!$o&&(p[p.inRoom?"camIndoor":"camOutdoor"]=yd(p,p))}function U1(i){let e=i?p.camIndoor:p.camOutdoor;!p.camLock&&e&&Object.assign(p,e),Ei()}function Ei(){$h=null,na()}function jM(){ds.x=ds.y=0,ds.active=ds.run=!1}function na(){_r.clear(),jM(),JM?.()}function F1(){Xe=$o=null,Bi=!1,Ei()}var wi,Dt=!1,oi=!1,$s=0;var O1="",Jo=0,B1=0,Ge=0,iu=!1,di=!0,xt=!1,vd=1;var Jh=0,Br=0,Am=0,Vn=null,Md=0,ji=[],QM={x:-143,z:-20.04},ed=qr(et),Ks=Qm(et),Sd=Qm(et),z1=!1;function an(){if(!z1)try{return localStorage.setItem(gl,JSON.stringify({...p,bike:Dt?{x:p.x,z:p.z}:p.bike})),!0}catch{return fe("\u65E0\u6CD5\u5199\u5165\u5B58\u6863\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u672C\u5730\u5B58\u50A8\u3002"),!1}}function fe(i,e=3.3){nt("toast").textContent=i,nt("toast").hidden=!1,B1=Ge+e}function Ct(i,e=1.71){O1=i,Jo=Ge+e}function qd(i){Ei(),wi&&wi.removeFromParent(),p.id=i,wi=Xr(En,i,!0),wi.traverse(e=>e.castShadow=!1),du(wi)}function yr(){qo.forEach((i,e)=>i.visible=!p.inRoom&&(rn||p.layer===e)),Hh.visible=rn,fi.clippingPlanes=rn?[new Li(new Cs(0,0,-1),48)]:[],$i.visible=p.inRoom,AM(),di=!0}function eS(i,e,t,n,s="idle",r=0){let o=Xr(Xm,i);o.rotation.y=n,ct(o,e,.079,t),o.traverse(l=>l.castShadow=!1),du(o);let a={id:i,o,x:e,z:t,mode:s,route:r,until:-1};ji.push(a)}for(let i=0;i<10;i++)eS(i,0,0,0);qd(p.id);yr();function ki(i,e,t=.277,n=!1){if(!n&&s1(i,e,t))return!0;if(!n&&p.upper&&se(p.x)<12)return!1;if(!n&&!p.inRoom&&p.layer)return aM(i,e,t);if(p.inRoom&&!n){if(A1(p.roomId,i,e,t)||se(i)>Vt[p.roomId][3]-t||se(e)>Vt[p.roomId][4]-t)return!1}else if(se(i)>191.8-t||e<-191.8+t||e>167.8-t||e>67.96-t&&e<98.04+t&&se(se(i)-82)>5.69-t&&(!(p.mask&2)||se(i+10)>1.85-t)||!(p.mask&1)&&se(i+139)<2.5+t&&se(e+39)<.21+t||se(i-164)<17+t&&se(e+58)<11.5+t||ea.some(s=>!s.i&&se(i-s.x)<1.4+t&&se(e-s.z+1)<.69+t))return!1;for(let[s,r,o,a]of p.inRoom&&!n?Ai[p.roomId].blocks:Id)if(i>s-t&&i<o+t&&e>r-t&&e<a+t)return!1;return!0}function ps(i,e){if(ki(i,e)){p.x=i,p.z=e;return}for(let t=.21;t<6;t+=.174)for(let n=0;n<Wr;n+=.33)if(ki(i+t*ke(n),e+t*k(n)))return ps(i+t*ke(n),e+t*k(n));p.x=0,p.z=0}ps(p.x,p.z);var Cn=(i,e=p)=>dt(i.x-e.x,i.z-e.z);function Ko(i,e=0){Bn=!1,oi=!1,p.upper=!1,Jo=0,Wt("door");let t=Vt[i?e:p.roomId];p.roomId=e,i&&!p.visits.includes(e)&&p.visits.push(e),D1(),p.inRoom=i,U1(i),yr(),p.facing=i?ye:0,ps(i?0:t[1],i?t[4]-.69:t[2]),fe(i?t[0]+" \xB7 R \u770B\u770B\u5C4B\u91CC":"\u56DE\u5230"+ta[Ri()]),an()}function pn(i,e=1){p.item[i]=(p.item[i]||0)+e}function Yd(i,e,t,n){if(p.time<t||p.time>=n)return fe("\u5E97\u4F11 \xB7 "+t+" \u70B9\u81F3 "+n+" \u70B9\u8425\u4E1A\uFF0C\u6309 T \u8C03\u6574\u65F6\u95F4");if(p.wallet[p.id]<e)return fe("\u968F\u8EAB\u7684\u94B1\u4E0D\u591F\u4E86");p.wallet[p.id]-=e,Wt("shop"),pn(i),i==="\u5357\u98CE\u5496\u5561"&&p.memories[4].visits++,Ct("shop"),fe(i+" \xD7 "+p.item[i]+"\u3000\u2212"+e+" C"),an()}$t(0,2.21,"\u56DE\u5230\u8857\u4E0A",()=>Ko(!1),1.287,!0);$t(-1.32,-.79,"\u5370\u660E\u4FE1\u7247",_1,1.51,!0);$t(1.28,-1.15,"\u4F11\u606F",()=>Lt("\u4F11\u606F","\u660E\u65E9\u4F1A\u6536\u5230\u6765\u4FE1\u3002",[["\u7761\u5230\u660E\u65E9",b1],["\u5348\u7761\u4E00\u5C0F\u65F6",()=>Ci(1)]]),1.32,!0);$t(-147,-19.89,"\u6478\u6478\u67DA\u76AE",()=>{Ct("wave"),Ks.happy=Ge+3,pn("\u6478\u732B"),Hn("youpi"),Wt("cat"),fe("\u67DA\u76AE\u772F\u8D77\u773C\uFF0C\u5495\u565C\u5495\u565C\u3002")});Xo(Je(58.5,35.8),58.5,35.8);$t(58.5,35.8,"\u5750\u5728\u6811\u4E0B",()=>{oi=!0,p.x=58.5,p.z=35.75,p.facing=0,Ct("sit",1e4)});function k1(){return[...m1.map(([e,t])=>({x:e,z:t})),...p.bike?[p.bike]:[]].sort((e,t)=>Cn(e)-Cn(t))[0]}function G1(){return!p.inRoom&&p.layer===0&&!p.upper&&!Xe&&!Dt&&!oi&&Cn(k1())<2.322}function V1(){if(p.upper)return[{k:"E",name:"\u5347\u964D\u68AF\u4E0B\u8857",fn:()=>Bd(!1,Math.sign(p.x)||1)}];if(Dt)return[{k:"F",name:"\u505C\u8F66",fn:Em}];if(oi)return[{k:"E",name:"\u8D77\u8EAB",fn:Zd}];if(p.inRoom&&p.roomId)return[{k:"E",name:p.z>Vt[p.roomId][4]-1.32?"\u56DE\u5230\u8857\u4E0A":"\u770B\u770B\u5C4B\u91CC",fn:p.z>Vt[p.roomId][4]-1.32?()=>Ko(!1):S1}];let i=hM();if(Xe||p.layer!==0)return i?[{...i,k:"E"}]:[];let e=i||[...Pd.filter(n=>(p.mask&4||!n.name.includes("\u66F4\u65B0\u4F4F\u5B85"))&&n.room===p.inRoom&&Cn(n)<=n.reach),...$3(),...typeof Fm=="function"?Fm():[]].sort((n,s)=>Cn(n)-Cn(s))[0],t=e?[{...e,k:"E"}]:[];if(!p.inRoom){let n=ji.filter(s=>s.o.visible&&Cn(s.o.position)<1.86).sort((s,r)=>Cn(s.o.position)-Cn(r.o.position))[0];n&&t.push({k:e?"Q":"E",name:"\u8DDF"+Un(n.id)+"\u6253\u62DB\u547C",fn:()=>xM(n)})}return G1()&&t.push({k:"F",name:"\u9A91\u4E0A\u5355\u8F66",fn:Em}),t}var Js;function tS(i){Js={x:p.x,z:p.z};let[e,t]={24:[1.82,1.66],26:[-1.06,.33],28:[1.02,1.86]}[i]||[p.x,p.z];oi=!0,p.x=e,p.z=t,p.facing=i===24?0:i===28?ye/2:-ye/2,Ct("sit",1e4),Ci(.25),fe("\u6B47\u4E86\u5341\u4E94\u5206\u949F \xB7 E \u8D77\u8EAB")}function Zd(){oi=!1,Jo=0,p.inRoom&&Js?ps(Js.x,Js.z):Js?.outdoor?(ps(Js.x,Js.z),Js=null):ps(49,26.87)}function Em(){if(!Dt){if(!G1())return;let i=k1(),e=!1;for(let t of[.72,.48,.93,1.1,1.29,1.55,.25,0]){let n=i.x,s=i.z-t;if(ki(n,s,.435)&&Cn({x:n,z:s})<2.58){p.x=n,p.z=s,e=!0;break}}if(!e)for(let t=0;t<12;t++){let n=t*ye/6,s=p.x+.57*ke(n),r=p.z+.57*k(n);if(ki(s,r,.44)){p.x=s,p.z=r,e=!0;break}}if(!e)return fe("\u9760\u8FD1\u8F66\u9053\u4E00\u4FA7\u518D\u8BD5")}if(Bn=!1,Dt=!Dt,$s=0,p.bike={x:p.x,z:p.z},Dt&&(Wo=p.yaw),p.facing=ye+Wo,Ei(),Dt)fe("W \u52A0\u901F\u3000S \u5239\u8F66\u6216\u5012\u8F66\u3000A / D \u8F6C\u5411\u3000F \u505C\u8F66");else{let i=p.x,e=p.z;for(let t=0;t<10;t++){let n=p.facing+ye/2+(t%2?-1:1)*Math.floor(t/2)*.72;if(ki(i+k(n)*.78,e+ke(n)*.78)){ps(i+k(n)*.78,e+ke(n)*.78);break}}}an()}function nS(i){let e=M=>Number(_r.has(M)),t=e("KeyD")||e("KeyA")||e("KeyW")||e("KeyS"),n=t?e("KeyD")-e("KeyA"):ds.x,s=t?e("KeyW")-e("KeyS"):Dt&&se(ds.y)<.14?0:ds.y,r=El();if(r.yaw+=i*1.76*(e("ArrowLeft")-e("ArrowRight")),r.tilt=wn(r.tilt+i*(e("ArrowDown")-e("ArrowUp")),-.82,1.28),Xe)return;let o=t?e("ShiftLeft")||e("ShiftRight"):ds.run,a=i*(o?4.64:2.25)/(t?Pt(dt(n,s),1):1);if(Dt){let M=n*i*(1.74-.082*se($s));Wo-=M,p.camLock||(p.yaw-=M),$s=wn($s+i*(4.43*s-(s?0:Math.sign($s)*At(3.41,se($s)/i))),-2.4,7.76)}let l=Dt?i*$s:s*a,c=Dt?0:n*a,h=Dt?Wo:p.yaw,u=c*ke(h)-l*k(h),f=-c*k(h)-l*ke(h);if(oi&&(u=f=0),Bn)if(n||s||Dt||oi||p.layer||p.inRoom)Bn=!1;else if(xl.length){let[M,R]=xl[0],A=dt(M-p.x,R-p.z),y=At(1,i*4.3/Pt(A,.01));u=(M-p.x)*y,f=(R-p.z)*y,y===1&&xl.shift()}else Bn=!1;if(!p.inRoom&&!p.layer&&dt(u,f)>.001){let M=(Vr(p.x+u,p.z+f)-Vr(p.x,p.z))/dt(u,f),R=1/(1+Pt(0,M)*(Dt?2.5:1.32));Bn||(u*=R,f*=R)}let d=Pt(1,Math.ceil(dt(u,f)/.071)),g=p.x,_=p.z,m=Dt?.371:.272;for(let M=0;M<d;M++){let R=p.x+u/d;ki(R,p.z,m)&&(!p.inRoom&&!p.layer&&!Dt&&!Bn&&(s1(R,p.z,m)&&se(R)<12&&(p.upper=!0),se(R)>=12&&(p.upper=!1)),p.x=R),ki(p.x,p.z+f/d,m)&&(p.z+=f/d)}let x=dt(p.x-g,p.z-_);if(Bn&&x<.001&&dt(u,f)>.01&&(Bn=!1,fe("\u8DEF\u8FB9\u6709\u969C\u788D\uFF0C\u8BD5\u8BD5\u7ED5\u4E00\u6B65\u3002")),nd+=x,nd>(Dt?1.1:.82)&&!Br&&(nd=0,un(Dt?82:p.inRoom||p.z>12.8?235:146,Dt?.13:.089,Dt?.09:.172,2,"triangle",0,55)),Dt)p.facing=Wo+ye,x===0&&($s*=.65);else if(x>1e-4){let M=Rn(u,f)-p.facing;p.facing+=Rn(k(M),ke(M))*At(1,i*16),Jo=0}Br=Pt(0,Br+i*Jh),Jh=Br?Jh-i*12:0;let v=Dt?"bike":oi?"sit":Br?"jump":Ge<Jo?O1:"idle",S=p.inRoom?.072:(p.layer?fs[p.layer]:Vr(p.x,p.z))+.081+0;if(ct(wi,p.x,S+Br,p.z),wi.rotation.y=p.facing,wi.act(Ge,x,i,v),!p.inRoom){let M=Dt?p:p.bike||QM;ct(ed,M.x,Dt?S:.08+w3(M.x,M.z),M.z),Dt&&(ed.rotation.y=p.facing,ed.spin(x))}}function iS(i){cM(i),zM(),nM(),fM(),RM(),PM();let e=Ge;YM(),rS(i),dS(),aS(),hS(),(!p.item.\u6478\u732B||p.item.\u6478\u732B<2)&&ct(Ks,-147,.08,-19.89),Ks.tick(e*(Ks.happy>e?3:1)),Ks.rotation.y=2,ct(Sd,40+.8*k(e),.09,103),Sd.tick(e),J3(i),typeof Om=="function"&&Om(i),ml.visible=!(p.mask&1),qh.visible=!ml.visible,Xh.visible=!!(p.mask&2);let t=Yo.get("studio");if(t.empty.visible=!(p.mask&4),!p.inRoom&&!p.layer&&!Xe&&!xt){let n=Ri(),s=Ti.places[n];!p.seen.includes(n)&&s.box.some(([r,o,a,l])=>r<=p.x&&a>=p.x&&o<=-p.z&&l>=-p.z)&&(p.seen.push(n),fe("\u521D\u8BBF \xB7 "+s.name+"   "+p.seen.length+"/23")),p.goal&&Cn(p.goal)<2.48&&(fe("\u62B5\u8FBE \xB7 "+p.goal.name),p.goal=null,Wt("card"))}for(let[n,s]of Nd.entries())s.rotation.x=.074*k(e*1.77+n)}var bd=[];function sS(i){let e=O(Xm);W(e,Ne,.251,1.376,0,.033,1.33),W(e,[rt,re,Me][i%3],0,2.073,0,1.54,.34,.11,"felt",10);for(let t=0;t<10;t++)B(e,[rt,re,Me][i%3],.651*ke(t*Wr/10),1.91,.651*k(t*Wr/10),.48,.161,.476);return Qh(e),e}for(let i of ji)bd[i.id]=sS(i.id);var $d=new ri,Zs=new Float32Array(760*6);$d.setAttribute("position",new Ni(Zs,3));var su=new Ca($d,new yo({color:14218239,transparent:!0,opacity:.48,depthWrite:!1}));su.frustumCulled=!1;et.add(su);function rS(i){let e=Ge,t=p.time,n=p.weather===1;if(n&&(p.watered=1),su.visible=n&&!xt,su.visible){for(let r=0;r<Zs.length;r+=6){let o=In(p.x,p.z)+13-(r*3.77+e*12)%13;Zs[r]=Zs[r+3]=(Xe?Xe.x:p.x)+k(r*31.223)*12,Zs[r+1]=o,Zs[r+4]=o+.36,Zs[r+2]=(Xe?Xe.z:p.z)+k(r*8.159)*12+.14*o,Zs[r+5]=Zs[r+2]+.062}$d.attributes.position.needsUpdate=!0}for(let r of ji){let o=r.id,a=r.o;if(Ge>(r.refresh||0)&&r.until<Ge){let u=GM(o,t)||ZM(o,t)||window.journey(o,p.mask,t*60);r.refresh=Ge+(Cn(a.position)<32?.17:1.2);let f=u.x,d=-u.y;if(!ki(f,d,.16,!0)){e:for(let g=.4;g<12;g+=.46)for(let _=0;_<Wr;_+=.57)if(ki(f+g*ke(_),d+g*k(_),.16,!0)){f+=g*ke(_),d+=g*k(_);break e}}r.x=f,r.z=d,r.mode=u.custom?u.custom:u.moving?"idle":u.service===0?"work":u.service===2?"shop":"idle"}let l=dt(a.position.x-r.x,a.position.z-r.z),c=At(1,l>5?1:i*7);if(l>.04){let u=Rn(r.x-a.position.x,r.z-a.position.z)-a.rotation.y;a.rotation.y+=Rn(k(u),ke(u))*At(1,i*9)}ct(a,bn(a.position.x,r.x,c),.081+Is(bn(a.position.x,r.x,c),bn(a.position.z,r.z,c)),bn(a.position.z,r.z,c));let h=Cn(a.position,Xe||p);h<2.1&&(a.rotation.y=Rn(p.x-a.position.x,p.z-a.position.z)),a.visible=!p.layer&&!p.inRoom&&!xt&&o!==p.id&&h<43,a.visible&&a.act(e,l*c,i,r.until>e?"wave":r.mode),bd[o].visible=n&&a.visible,bd[o].position.copy(a.position)}cS(i);let s=Ks.position;if(Ks.position.y||ct(Ks,-147,.08,-19.89),!p.inRoom&&p.item.\u6478\u732B>=2&&Cn(s)<4.6&&!Dt){let r=Cn(s),o=Rn(p.x-s.x,p.z-s.z),a=s.x+k(o)*i,l=s.z+ke(o)*i;r>1&&ki(a,l,.14)&&(s.x=a,s.z=l),Ks.rotation.y=o;let c=Pd.find(h=>h.name==="\u6478\u6478\u67DA\u76AE");c.x=s.x,c.z=s.z}Sd.visible=t>6&&t<20&&!n}var Mn,ru=[],Kh,td,Rm=0,Cm=0,Im=-1,nd=0,id=0;function oS(){if(Mn){Mn.state==="suspended"&&Mn.resume();return}Mn=new AudioContext,Kh=Mn.createGain(),td=Mn.createAnalyser(),Kh.connect(td),td.connect(Mn.destination),ru=p.volume.map(()=>{let s=Mn.createGain();return s.connect(Kh),s});let i=Mn.createBuffer(1,Mn.sampleRate*3,Mn.sampleRate),e=i.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;let t=Mn.createBufferSource(),n=Mn.createBiquadFilter();t.buffer=i,t.loop=!0,t.connect(n),n.connect(ru[0]),t.start(),Mn.wind=n,ou()}function ou(){Mn&&(Kh.gain.value=p.mute||document.hidden?0:.45,ru.forEach((i,e)=>i.gain.value=p.volume[e]/100))}function un(i,e=.17,t=.18,n=2,s="sine",r=0,o=i){if(!Mn||p.mute||!p.volume[n])return;let a=Mn.createOscillator(),l=Mn.createGain(),c=Mn.currentTime+r;a.type=s,a.frequency.value=i,a.frequency.exponentialRampToValueAtTime(o,c+e),l.gain.setValueAtTime(1e-4,c),l.gain.exponentialRampToValueAtTime(t,c+.009),l.gain.exponentialRampToValueAtTime(1e-4,c+e),a.connect(l),l.connect(ru[n]),a.start(c),a.stop(c+e+.02)}function Wt(i){if(i==="cat"){un(650,.33,.21,2,"triangle",0,411);return}let e={door:189,bell:1221,shop:784,chat:447,card:533}[i]||654;un(e,.192,.26,2,"triangle"),un(1.5*e,.32,.17,2,"sine",.09)}function aS(){if(!Mn)return;let i=Mn.currentTime,e=p.inRoom?99:dt(p.x-zd.position.x,p.z),t=1/(1+e*.086);if(Mn.wind.frequency.setTargetAtTime(p.inRoom?79:p.weather===1?2944:p.z>65&&p.z<102?978:Xe?620:260+k(i)*54,i,.25),Im!==pl&&(Im=pl,pl>=0&&e<29&&(un(885,.512,.52*t,0),un(660,.73,.4*t,0,"sine",.24))),i>Rm){if(Rm=i+1.82+Math.random()*2.7,Xe||p.layer||[0,2,11].includes(Ri()))un(Xe?.code==="M1"?49:85,.93,.11,0,"triangle",0,64),un(132,.15,.07,0,"triangle",.36,82);else if(!p.inRoom&&!Xe)if([1,6,12].includes(Ri()))for(let n=0;n<4;n++)un(206+n*41,.191,.051,0,"triangle",n*.141,166);else for(let n=0;n<3;n++)un(p.time>19?3370:1750,.12,.052,0,"sine",n*.161,p.time>19?3120:2410)}if(i>Cm){let n=p.time,s=n>=5&&n<9?0:n>=9&&n<17?1:n>=17&&n<20?2:3,r=[[0,4,7,12,14,16,12,7,4,7,9,12,7,4,2,0],[0,7,12,14,16,7,4,2,0,4,11,7,-3,2,4,7],[0,3,7,10,12,10,7,5,3,7,10,14,10,7,3,0],[12,7,4,0,7,11,12,16,14,11,7,4,2,7,11,12]],o=[220,196,174.61,164.81],a=r[s][id++%16],l=typeof mr<"u"&&mr||Xe&&Bi;Cm=i+(id%4===0?l?2.8:2.3:l?1.05:.84),un(o[s]*2**(a/12),s===3?2.3:1.88,s===3?.28:.34,1,s===3?"sine":"triangle"),id%4===1&&un(o[s]*.5,2.5,.25,1,"triangle")}}for(let i of["pointerdown","keydown"])addEventListener(i,oS,{capture:!0});document.addEventListener("visibilitychange",ou);function Jd(){ia("\u58F0\u97F3\u4E0E\u8DDD\u79BB",["\u5DF7\u5B50\u91CC\u7684\u98CE\u548C\u96E8","\u97F3\u4E50","\u811A\u6B65\u4E0E\u52A8\u4F5C"].map((i,e)=>"<p>"+i+' <input aria-label="'+i+'" data-v="'+e+'" type="range" value="'+p.volume[e]+'"></p>').join("")+'<button id="mute">'+(p.mute?"\u6062\u590D\u58F0\u97F3":"\u5168\u90E8\u9759\u97F3")+"</button>"),Fn.querySelectorAll("[data-v]").forEach(i=>i.oninput=()=>{p.volume[+i.dataset.v]=+i.value,ou(),an()}),nt("mute").onclick=()=>{p.mute=!p.mute,ou(),Jd()}}var lS=[[-149,-21],[-157,-21],[-145,-48],[-142,32],[-162,-92],[-25,-9],[21,-7],[-53,-9],[-21,-44],[48,-45],[-50,25],[42,13],[46,50],[22,63],[-52,52],[42,-91],[61,-115],[-51,-112],[122,-88],[123,-30],[125,-28],[129,-31],[112,-36],[136,-31],[110,34],[120,35],[150,36],[119,47],[131,146],[-140,146],[-130,131],[105,130],[20,102],[21,146],[15,41,1],[9,43,2],[-2,44,2],[-5,36,1],[-9,43,2],[13,16],[-11,18]],Zi=Array.from({length:13},(i,e)=>{let t=Xr(En,(e*7+1)%10);return du(t),t});function cS(i){let e=0,t=Xe||p;if(!p.inRoom&&!p.layer&&!xt){for(let[n,[s,r]]of Qi.entries())if(!(!kd(n)||dt(s-t.x,r-t.z)>25||e>Zi.length-2))for(let o of[-1,1]){let a=Zi[e++],l=s+.83*o,c=r+.49+(p.rain?-.68:.13*k(Ge));if(!ki(l,c,.15,!0)){a.visible=!1;continue}a.visible=!0,ct(a,l,.09+Is(l,c),c),a.rotation.y=-o*1.57,a.act(Ge,0,i,o*k(Ge*1.5)>0?"talk":n%3?"work":"wave")}}e=pS(i,e),e=fS(i,e);for(let[n,s,r=0]of lS){if((p.time<5||p.time>22.6)&&n%4!==0||r!==p.layer||p.inRoom||xt||dt(n-t.x,s-t.z)>30||e>=Zi.length)continue;let o=Zi[e++],a=Ge*.63+n;ct(o,n+k(a)*1.6,fs[r]+.09+(r?0:In(n+k(a)*1.6,s)),s),o.rotation.y=ke(a)>0?1.44:-1.46,o.visible=(r!==0||ki(o.position.x,s,.18,!0))&&dt(p.x-o.position.x,p.z-s)>.72,o.act(Ge,se(ke(a))*i,i,e%2?"talk":"idle")}for(;e<Zi.length;e++)Zi[e].visible=!1}var Pm=0;function hS(){if(!Mn||Ge<Pm)return;Pm=Ge+1.48;let i=Xe||p;if(p.inRoom){[17,18,20,21,22,23].includes(p.roomId)&&un(360,.16,.05,0,"triangle",.17,210);return}for(let n of zi)if(n.layer===p.layer&&n.open){let s=dt(i.x-n.x,i.z-n.z);if(s<36){let r={M1:55,B2:77,T1:123,F1:98}[n.code];un(n.wait?2*r:r,1.42,.11/(1+s*.25),0,"triangle",0,n.wait?r:r*1.2)}}let e=Ri(i.x,i.z);if(!p.layer&&i.x>=28&&i.x<=76&&i.z>=-32&&i.z<=38)if(p.time>=5&&p.time<20){let n=1950+Math.floor(Ge*7)%5*210;un(n,.09,.036,0,"sine",0,n*1.18),un(n*1.12,.11,.028,0,"sine",.13,n*.96)}else un(440,.24,.032,0,"sine",0,392);if(typeof Rs<"u"&&Rs&&!p.layer){let n=dt(i.x-Rs[0],i.z-Rs[1]);if(n<18){let s=.065*(1-n/18);[261.6,329.6,392,493.9].forEach((o,a)=>un(o,.55,s,1,"triangle",a*.16))}}if(e>=14&&p.time>6&&p.time<21){let n=[311,392,740,587,220,165,466,523,659][e-14];un(n,.16,.028,0,e%2?"sine":"triangle",.07,n*.94),kd(e)&&un(n*1.5,.24,.026,0,"sine",.31)}let t=[0,2,11].includes(e)?112:[6,12,20,17].includes(e)?298:e===7?523:se(i.z-83)<30?175:0;if(t&&p.time<22)for(let n=0;n<3;n++)un(t*(1+.04*n),.21,.039,0,"sine",n*.22,t*.76)}var uS=[[-153,-21,10,0,6,21,"carry"],[-112,-128,8,0,8,21,"read"],[114,-30,12,0,6,23,"sip"],[120,-29,11,0,17,24,"carry"],[131,35,12,0,7,21,"phone"],[-132,-91,12,0,6,20,"carry"],[-10,-144,18,0,6,20,"wave"],[-124,111,6,0,4,24,"sweep"],[19,66,5,0,6,22,"phone"],[23,37,5,0,6,22,"phone"],[1,44,-9,0,5,24,"read",2],[10,44,7,0,6,23,"phone",2],[-144,-38,0,8,6,20,"sweep"],[3,105,8,0,6,22,"sip"],[123,37,6,0,6,23,"phone"],...[[123,36],[23,36],[19,4],[123,4],[-52,4],[3,44,2]].flatMap(([i,e,t])=>[7,17].flatMap(n=>[-1,1].map(s=>[i+1.9*s,e,1.37*s,0,n,n+2.45,s<0?"phone":"read",t]))),...Qi.map(([i,e,t,n,s,r,o],a)=>[i-2,e+.82,4,0,r,o,["shop","wave","read","sweep","sip","phone","carry"][a%7]])],wd=0,Lm=0;function fS(i,e){if(wd=0,p.inRoom||xt)return e;let t=Xe||p;for(let[n,[s,r,o,a,l,c,h,u=0]]of uS.entries()){if(u!==p.layer||p.time<l||p.time>=c||dt(t.x-s,t.z-r)>28||e>=Zi.length)continue;let f=(Ge*(.83+.38*Gi(n))+n*2.86)%28,d=wn(f/9,0,1)-wn((f-14)/9,0,1),g=f<9||f>14&&f<23,_=s+o*d,m=r+a*d+(p.weather===1&&!u?-.48:0);if(!u&&!ki(_,m,.23,!0)||dt(p.x-_,p.z-m)<.69)continue;let x=Zi[e++];ct(x,_,.08+(u?fs[u]:Is(_,m)),m),x.rotation.y=Rn(o,a)+(f<11.5?0:ye),x.visible=!0,x.act(Ge+n,g?i*dt(o,a)/9:0,i,g?"idle":h),wd++}return e}function dS(){if(!Mn||Ge<Lm)return;Lm=Ge+4.6+1.76*k(Ge*.4);let i=(Xe||p).x,e=(Xe||p).z,t=p.time;if(p.inRoom){[17,18,26,28].includes(p.roomId)&&t>6&&t<20&&(un(1191,.23,.023,0),un(1685,.16,.012,0,"sine",.13));return}if(!p.layer)for(let[n,s,r,o]of[[125,-31,336,.03],[-130,-88,131,.034],[23,69,190,.022],[-49,24,2210,.015]]){let a=Pt(0,1-dt(i-n,e-s)/34)*o;a&&t>5&&t<22&&(un(r,.21,a,0,"sine",0,r*1.21),un(r*1.33,.27,a*.72,0,"triangle",.27,r*.9))}}function pS(i,e){if(p.inRoom||xt||Xe)return e;let t=p.time,n=t>=7&&t<9.5||t>=17&&t<19.5;for(let s of zi){if(!s.open||s.layer!==p.layer||!s.wait||s.code==="F1"||dt(s.x-p.x,s.z-p.z)>23)continue;let r=nu(s,s.index);if(r[2])for(let o=0;o<(n?4:2)&&e<Zi.length;o++){let a=o%2,l=(6-s.wait-.66*Math.floor(o/2)-2.21*a)/1.86;if(l<0||l>1)continue;let c=a?1-l:l,h=Math.sign(r[3]-r[1]),u=s.x+(o<2?1:-1)*c*1.53,f=s.z+h*(1.31+c*1.83);if(dt(u-p.x,f-p.z)<.63)continue;let d=Zi[e++];ct(d,u,fs[s.layer]+(s.layer?.08:In(u,f)+.081+.65*(1-c)**5),f),d.rotation.y=Rn(o<2?1.53:-1.53,h*1.83)+ye*a,d.visible=!0,d.act(Ge+o,1.28*i,i,"idle")}}return e}var mr=!1,Td=0,sd=0,Rs=null,Nm=!1,au=null,zr=[[-137.8,-24,"\u4E95\u5DF7\u4E1C\u82B1\u575B\u540E\u7684\u5B89\u9759\u89D2\u843D"],[33.8,12,"\u5357\u56ED\u5927\u8C61\u6728\u68DA\u540E\u7684\u8349\u89D2"],[69.8,22.8,"\u5357\u56ED\u8377\u5858\u4E1C\u4FA7\u82A6\u82C7\u8FB9"],[34.2,-26.2,"\u5317\u56ED\u9752\u7AF9\u6797\u6DF1\u5904"],[70.2,-16.2,"\u5317\u56ED\u5947\u5F02\u9E1F\u8568\u7C7B\u4E1B\u65C1"],[18.2,66.8,"\u767D\u6C99\u6E21\u53E3\u77F3\u9636\u65C1"],[129,-35.8,"\u4E07\u8BED\u591C\u5E02\u4E1C\u5934\u706F\u67B6\u4E0B"],[58.5,-119.5,"\u677E\u5EAD\u56FE\u4E66\u9986\u7A97\u53F0\u4E0B"],[-136.5,-91.2,"\u65E7\u7EBA\u7EC7\u573A\u7EA2\u7816\u5899\u89D2"],[117.2,145.5,"\u6CB3\u6E7E\u8BCA\u6240\u82B1\u575B\u8FB9"],[-51,29.8,"\u5F17\u8D56\u5821\u5171\u8015\u56ED\u6728\u680F\u65C1"],[-17.2,-9.2,"\u68A7\u6850\u91CC\u77F3\u95E8\u65C1"]],Dm=["\u542C\u8BF4\u5C0F\u732A\u300C\u732A\u76AE\u300D\u6628\u665A\u53C8\u5077\u5077\u6E9C\u53BB 16 \u53F7\u95E8\u524D\uFF0C\u966A\u6A58\u732B\u67DA\u76AE\u4E00\u8D77\u6652\u6708\u4EAE\u3002","\u4ECA\u5929\u5FAE\u98CE\u6B63\u597D\uFF0C\u508D\u665A 16:30 \u540E\u767D\u6C99\u6E21\u53E3\u8FB9\u6709\u8857\u5934\u5409\u4ED6\u624B\u5728\u5F39\u5531\u3002","\u5317\u56ED\u7684\u73AF\u5C3E\u72D0\u7334\u300C\u6761\u6761\u300D\u4E00\u65E9\u5C31\u5728\u7334\u9762\u5305\u6811\u4E0B\u6446\u597D\u4E86\u76D8\u817F\u6652\u592A\u9633\u7684\u59FF\u52BF\u3002","\u6BCF\u5468\u65E5\uFF08\u6BCF\u7B2C 7 \u5929\uFF09\u4E0A\u5348\uFF0C\u5927\u8C61\u300C\u8E29\u8E29\u80CC\u300D\u4F1A\u80CC\u7740\u5C0F\u9EC4\u9E1F\u6CBF\u4E3B\u8857\u6563\u6B65\u5DE1\u6E38\uFF01","\u8BD5\u7740\u5728\u957F\u6905\u4E0A\u9759\u9759\u5750\u6EE1 8 \u79D2\uFF0C\u4F1A\u8FDB\u5165\u6162\u60A0\u60A0\u770B\u4E91\u770B\u65E5\u843D\u7684\u300C\u53D1\u5446\u6A21\u5F0F\u300D\u3002","\u6674\u6717\u591C\u665A\u7AD9\u4E0A 2.2 \u7C73\u957F\u9888\u9E7F\u89C2\u666F\u53F0\u62AC\u5934\u770B\u5929\uFF0C\u8BF4\u4E0D\u5B9A\u80FD\u649E\u89C1\u6D41\u661F\u8BB8\u4E2A\u613F\u3002","\u5168\u57CE\u5B89\u9759\u89D2\u843D\u85CF\u7740 12 \u53EA\u5C0F\u5C0F\u67DA\u5B50\u7CBE\u7075\uFF0C\u4E0D\u8D76\u65F6\u95F4\uFF0C\u5076\u9047\u5C31\u884C\u3002"];function mS(i){Mt=!0;let e=O(i);B(e,Me,0,.24,0,.34,.3,.34);for(let n of[-1,1]){B(e,pe,n*.08,.27,.15,.032),B(e,rt,n*.12,.22,.14,.042,.026,.02);let s=O(e,n*.08,.4,0);s.rotation.z=-n*.55,B(s,Ht,0,.06,0,.08,.15,.04)}let t=B(e,Ye,0,.44,.04,.09);return t.visible=!1,e.flower=t,Mt=!1,e}function gS(i){Mt=!0;let e=O(i);W(e,3889259,0,.58,0,.36,.72,.85),B(e,16173477,0,1.18,0,.44),W(e,10179636,0,1.42,0,.52,.11),B(e,10179636,0,1.48,0,.32,.18,.32);for(let n of[-1,1])B(e,pe,n*.1,1.2,.2,.035);let t=O(e,.06,.68,.25);return t.rotation.z=.45,E(t,Re,0,0,0,.32,.44,.12,.06,"wood"),W(t,pe,0,.02,.065,.11,.02).rotation.x=ye/2,Ke(t,Ne,[0,.2,0],[0,.65,0],.055),e.guitar=t,Mt=!1,Xn(e,0,0,.9,.9,.02),e}function xS(){if(Nm)return;Nm=!0;let i=[];for(let l=0;l<36;l++){let c=B(et,Me,0,-20,0,1);c.visible=!1,i.push({mesh:c,seed:l*1.73,rx:(Dn()-.5)*32,rz:(Dn()-.5)*32,h:.8+Dn()*5.2})}let e=O(et,0,2,118),t=[15895417,16171891,15917962,9228708,8700646];for(let l=0;l<t.length;l++){let c=new Yn(new Cr(68-l*1.7,.85,8,40,ye),new Di({color:t[l],transparent:!0,opacity:.42,fog:!1}));e.add(c)}e.visible=!1;let n=O(et,0,0,0),s=[];for(let l=0;l<28;l++){let c=l/28*Wr+.2,h=120+l%5*28,u=new Yn(new Ss(.45,6,6),new Di({color:16775384,fog:!1}));u.position.set(ke(c)*h,58+l%4*14,k(c)*h),n.add(u),s.push(u)}let r=new Yn(new rs(.32,.32,8.5),new Di({color:16774589,fog:!1}));r.visible=!1,n.add(r),n.visible=!1;let o=zr.map(([l,c],h)=>{let u=mS(et);return ct(u,l,Is(l,c)+.04,c),u.flower.visible=(p.sprites||[]).includes(h),u}),a=gS(et);ct(a,21,Is(21,64)+.08,64),a.rotation.y=.2,a.visible=!1,au={particles:i,rainbow:e,skyGroup:n,stars:s,meteor:r,spriteNodes:o,busker:a,noteShown:!1,lastPigPraise:0}}function Um(i,e){if(innerWidth<700||document.body.classList.contains("touchLane"))return;let t=nt("postcard");t||(t=document.createElement("div"),t.id="postcard",t.onclick=()=>t.hidden=!0,Ho.append(t)),t.innerHTML=`<strong>${i}</strong>${e}<small>\u70B9\u51FB\u6536\u8D77 \xB7 \u4ECA\u65E5\u5C0F\u8BB0</small>`,t.hidden=!1,clearTimeout(t._t),t._t=setTimeout(()=>t.hidden=!0,7500)}function _S(){Lt("\u2728 \u661F\u7A7A\u9AD8\u53F0 \xB7 \u5BF9\u6D41\u661F\u8BB8\u613F","\u6674\u6717\u7684\u591C\u7A7A\u4E0B\uFF0C\u4E00\u9897\u6D41\u661F\u6B63\u6084\u6084\u5212\u8FC7\u767D\u6C99\u6CB3\u3002\u8BB8\u4E0B\u4E00\u4E2A\u613F\u671B\u5427\uFF0C\u660E\u5929\u4E00\u65E9\u4F1A\u6536\u5230\u6E29\u67D4\u56DE\u97F3\u3002",[["\u5E0C\u671B\u660E\u5929\u662F\u4E2A\u6696\u6D0B\u6D0B\u7684\u5927\u6674\u5929",()=>rd("\u5E0C\u671B\u660E\u5929\u662F\u4E2A\u6696\u6D0B\u6D0B\u7684\u5927\u6674\u5929")],["\u5E0C\u671B\u8E29\u8E29\u80CC\u548C\u732A\u76AE\u6C38\u8FDC\u5F00\u5FC3",()=>rd("\u5E0C\u671B\u8E29\u8E29\u80CC\u548C\u732A\u76AE\u6C38\u8FDC\u5F00\u5FC3")],["\u5E0C\u671B\u67DA\u706F\u91CC\u7684\u8857\u574A\u4EEC\u5E73\u5E73\u5B89\u5B89",()=>rd("\u5E0C\u671B\u67DA\u706F\u91CC\u7684\u8857\u574A\u4EEC\u5E73\u5E73\u5B89\u5B89")]])}function rd(i){p.wish=i,p.wishDay=p.day,Wt("card"),an(),fe("\u2728 \u613F\u671B\u5DF2\u6084\u6084\u5BC4\u7ED9\u591C\u7A7A\uFF0C\u660E\u65E9\u7761\u9192\u770B\u770B\u56DE\u97F3\u5427\u3002"),Wn()}function Fm(){if(!au||p.inRoom||p.layer||Xe)return[];let i=[];for(let t=0;t<zr.length;t++){let[n,s,r]=zr[t];if(dt(p.x-n,p.z-s)<2.2){let o=(p.sprites||[]).includes(t);i.push({x:n,z:s,name:o?"\u6478\u6478\u5C0F\u67DA\u5B50\u7CBE\u7075":"\u53D1\u73B0\u9690\u85CF\u5C0F\u67DA\u5B50\u7CBE\u7075\uFF01",fn:()=>{Ct("wave",1.8),Wt("bell"),o?fe(`\u5C0F\u67DA\u5B50\u7CBE\u7075\u6643\u7740\u5934\u9876\u5C0F\u7EA2\u82B1\u51B2\u4F60\u7B11\u4E86\u7B11\uFF08\u5DF2\u5076\u9047 ${p.sprites.length} / ${zr.length}\uFF09`):(p.sprites=[...p.sprites||[],t],au.spriteNodes[t].flower.visible=!0,p.sprites.length>=zr.length&&!p.item.\u79D8\u5BC6\u5B88\u671B\u8005&&pn("\u79D8\u5BC6\u5B88\u671B\u8005"),an(),fe(`\u2728 \u5728${r}\u5076\u9047\u4E86\u5C0F\u67DA\u5B50\u7CBE\u7075\uFF01\uFF08${p.sprites.length} / ${zr.length}\uFF09`))}})}}Rs&&dt(p.x-Rs[0],p.z-Rs[1])<3&&i.push({x:Rs[0],z:Rs[1],name:"\u9A7B\u8DB3\u542C\u8857\u5934\u5409\u4ED6\uFF0815 \u5206\u949F\uFF09",fn:()=>{Ct("sit",4.5),Ci(.25),Wt("card"),fe("\u7AD9\u5728\u6CB3\u98CE\u91CC\u542C\u5B8C\u4E00\u66F2\u6E29\u67D4\u7684\u6728\u5409\u4ED6\uFF0C\u70E6\u607C\u597D\u50CF\u98D8\u8D70\u4E86\u3002")}});let e=p.time;return(e>=20||e<5)&&p.weather!==1&&Vr(p.x,p.z)>1.5&&i.push({x:p.x,z:p.z,name:"\u2728 \u5BF9\u661F\u7A7A\u6D41\u661F\u8BB8\u613F",fn:_S}),i}function Om(i){xS();let e=au,t=Ge,n=p.time,s=p.weather===1,r=_r.size>0||ds.active||Fn.open||xt||rn||Xe||p.inRoom;oi&&!r?(sd+=i,sd>8&&(mr||(mr=!0,fe("\u8FDB\u5165\u53D1\u5446\u6A21\u5F0F \xB7 \u9759\u9759\u770B\u4E91\u4E0E\u706F\u706B\uFF08\u6309 E \u8D77\u8EAB\uFF09")),Td+=i*.075,iu||Ci(i*5/60))):(sd=0,mr&&(mr=!1,Td=0)),!e.noteShown&&Ge>3.5&&!Fn.open&&!p.inRoom&&p.lastNoteDay!==p.day&&(e.noteShown=!0,p.lastNoteDay=p.day,p.wish&&p.day>p.wishDay?(Um("\u2728 \u6D41\u661F\u7684\u6E29\u67D4\u56DE\u97F3",`\u6628\u665A\u4F60\u8BB8\u4E0B\u7684\u300C${p.wish}\u300D\uFF0C\u4ECA\u5929\u6B63\u6084\u6084\u6CBF\u7740\u767D\u6C99\u6CB3\u5B9E\u73B0\u5462\u3002`),p.wish=""):Um("\u{1F4EE} \u67DA\u706F\u91CC \xB7 \u4ECA\u65E5\u5C0F\u8BB0",Dm[(p.day-1)%Dm.length]),an());let o=p.season||0,a=!p.inRoom&&!p.layer&&!xt&&!rn&&!s&&(o!==0||n>=19.5||n<5),l=[16770938,16762580,15239234,16777215][o],c=Xe||p;for(let f=0;f<e.particles.length;f++){let d=e.particles[f],g=d.mesh;if(!a){g.visible=!1;continue}g.visible=!0,g.material.color.getHex()!==l&&g.material.color.setHex(l);let _=c.x+((d.rx+(o===0?k(t*.6+d.seed)*2.5:t*.6))%28+42)%28-14,m=c.z+((d.rz+ke(t*.5+d.seed)*2)%28+42)%28-14,x=Is(_,m),v=o===0?x+.7+se(k(t*1.1+d.seed))*2.4:x+((d.h-t*(o===3?.9:.65))%6+6)%6+.3;g.position.set(_,v,m);let S=o===0?.065+.035*k(t*4.5+d.seed):o===3?.065:.095;g.scale.set(S,o===0||o===3?S:S*.35,S)}e.rainbow.visible=p.weather===2&&n>=6.5&&n<=18.5&&!p.inRoom&&!p.layer;let h=!s&&(n>=20||n<5)&&!p.inRoom&&!p.layer;if(e.skyGroup.visible=h,h){let f=t%16;if(f<1.6){let d=f/1.6;e.meteor.visible=!0,e.meteor.position.set(bn(-90,110,d),bn(95,58,d),bn(-130,-40,d)),e.meteor.lookAt(110,58,-40)}else e.meteor.visible=!1}for(let f=0;f<e.spriteNodes.length;f++){let d=e.spriteNodes[f],[g,_]=zr[f],m=(p.sprites||[]).includes(f);d.position.y=Is(g,_)+.04+(m?.1*se(k(t*4+f)):.03*k(t*2.2+f)),d.rotation.y=k(t*1.1+f)*.6}let u=n>=16.5&&n<20.5&&!s&&!p.inRoom&&!p.layer;if(e.busker.visible=u,Rs=u?[21,64]:null,u&&(e.busker.guitar.rotation.z=.45+.06*k(t*5),e.busker.rotation.y=.2+.12*k(t*1.3)),en&&t<en.pig.followUntil&&t-e.lastPigPraise>18&&!p.inRoom&&!p.layer){for(let f of ji)if(f.o.visible&&dt(f.o.position.x-en.pig.position.x,f.o.position.z-en.pig.position.z)<4.2){e.lastPigPraise=t,fe(`${Un(f.id)}\u7B11\u7740\u6325\u624B\uFF1A\u201C\u5440\uFF0C\u5C0F\u732A\u732A\u76AE\u4ECA\u5929\u4E5F\u5728\u966A\u4F60\u901B\u8857\u5462\uFF01\u201D`);break}}}var Bm=-999,kh=-1;function Kd(){let i=innerWidth,e=innerHeight;if(i<1||e<1)return;kh=p.quality,fi.setPixelRatio(At(devicePixelRatio,[.84,1.05,1.45][kh],[1024,1480,2112][kh]/i)),fi.setSize(i,e,!1),An.aspect=i/e,An.updateProjectionMatrix();let t=[1024,2048,2048][kh];Sn.shadow.mapSize.x!==t&&(Sn.shadow.mapSize.set(t,t),Sn.shadow.map?.dispose(),Sn.shadow.map=null),di=!0}function H1(){t1.value=p.time;let i=p.time,e=(i-6)*ye/12,t=wn((k(e)+.19)*3.04,0,1),n=wn(1-se(k(e))/.569,0,1),s=p.rain,r=p.inRoom;Sn.color.set(16772557).lerp(Yt(16750944),n).lerp(Yt(8427489),1-t),Fr.color.set(13295103).lerp(Yt(16768437),n*.46).lerp(Yt(7900371),1-t),Fr.groundColor.set(15314835).lerp(Yt(8937892),1-t),Sn.intensity=r?p.curtain?.42:1.25:(s?.81:2.36)*(.4+.6*t),Fr.intensity=r?p.light?1.94:.81:1.53+t*.179,Ed.intensity=r?.42:.26+t*.21,ld.value=1-t+t*n*.52,Zm.value=s?1:0,En.fog.density=rn?.0021:r?.022:xt||Vn?.eye[1]>20?55e-5:El().mode===1?.006:.012,Ud.visible=!1;for(let o of S3)o.material.opacity=ld.value*.86;for(let o of eu)o.color.set(t<.65?16764251:16772272);if(En.background.set(r?15980464:s?11783120:12245718).lerp(Yt(16234389),n*.61).lerp(Yt(2835052),1-t),(p.layer||rn)&&(En.background.set(3492185),Fr.intensity=1.89,Sn.intensity=rn?1.72:.91),!r&&!p.layer&&!rn){let o=p.weather===3?.37:p.weather===4?.54:p.weather===1?.24:0;En.background.lerp(Yt(11648452),o),Sn.intensity*=1-o,Fr.intensity*=.97+o*.17,p.weather===4&&(En.fog.density*=2.3);let a=wn(1-se(i-5.42)/.94,0,1);En.background.lerp(Yt(7374772),a*.83),Fr.color.lerp(Yt(9019367),a*.64)}if(En.fog.color.copy(En.background),!r&&!xt&&dt(Sn.target.position.x-(Xe||p).x,Sn.target.position.z-(Xe||p).z)>12&&(di=!0),di||se(Bm-i)>.1){Bm=i,Sn.position.set(r?3:-32*ke(e),r?7:18+32*Pt(k(e),0),r?4:23);let o=r||xt?0:(Xe||p).x,a=r||xt?0:(Xe||p).z;Sn.position.x+=o,Sn.position.z+=a,Sn.target.position.set(o,r?0:p.layer?fs[p.layer]:In(o,a),a);let l=r?6.4:36;Object.assign(Sn.shadow.camera,{left:-l,right:l,top:l,bottom:-l}),Sn.shadow.camera.updateProjectionMatrix(),Sn.shadow.normalBias=r?.008:.026,fi.shadowMap.needsUpdate=!0,di=!1}}var pr=new Cs,jd=p.yaw;function zm(i,e,t,n){let s=k(t),r=ke(t);for(let o of Qs){let a=i-o.x,l=e-o.z;if(se(a)>22+o.w/2||se(l)>22+o.d/2||a*s+l*r>=0||o.k==="site"&&!(p.mask&4))continue;let c=ke(o.rot),h=k(o.rot),u=Pt(se(a*c-l*h)-o.w/2,se(a*h+l*c)-o.d/2);if(u>=3.5)continue;let f=Yi(3.5-u,0,3.25);n.distance=At(n.distance,12-4*f),n.tilt=Pt(n.tilt,.47+.38*f)}}function W1(i=0){let e=p.inRoom,t=El(),n=t.mode,s=n===3&&!xt;wi.visible=!s&&!Xe;let r=t.yaw,o=wn(t.tilt,.18,1.25),a=t.zoom,l=34,c=.86;n===1&&(l=13,a*=2.6,o=Pt(.65,o)),n===2&&(a=3.33*t.zoom/10,l=55,o=wn(o*.45,.147,.619),c=1.21),e&&!s&&(o=Pt(.496,o),a=n===1?26.9*t.zoom/10:n===2?3.24*t.zoom/10:Pt(6.65,t.zoom*.634),l=n===1?13:44),e||(c+=p.layer?fs[p.layer]:Vr(p.x,p.z)),Dt&&!s&&(a*=1.19);let h=!Vn&&!xt&&!rn&&An.aspect<1?wn((1-An.aspect)/.54,0,1):0;!s&&!Xe&&(l+=h*(e?[5,3,6][n]:[18,7,10][n]),a*=1+h*(e?.035:[.09,.04,.12][n])),xt&&(a=Pt(646,826/An.aspect),l=34,r=p.orbit??.21,o=.821,c=1);let u=xt?0:p.x,f=xt?0:p.z;e&&!s&&n!==2&&(a*=Vt[p.roomId][3]**.68/1.9**.68,u*=.18,f*=.132,c=1.11),s&&(c=(e?.072:(p.layer?fs[p.layer]:Vr(p.x,p.z))+.081)+(Dt?1.69:1.397),a=.003,o=t.tilt,l=p.comfort?58+h*(e?5:7):67+h*(e?6:9)),Xe&&!xt&&(u=Xe.x,f=Xe.z,c=fs[p.layer]+1.6+(p.layer?0:In(u,f)),a=1.9*t.zoom,o=wn(t.tilt,.24,1.19),s=!1,l=(p.comfort?38:44)+h*7),Xe&&Bi&&(s=!0,a=.002,o=wn(t.tilt-.22,-.45,.54),c=fs[p.layer]+Xe.root.position.y+1.98,r=t.yaw+Xe.root.rotation.y,l=p.comfort?58:68),rn&&(u=0,f=42,c=-4,r=.14,o=.145,a=106,l=37),typeof mr<"u"&&mr&&oi&&!s&&!xt&&!rn&&!Vn&&(r+=Td,o=bn(o,.42,.35),a=Pt(a,10.5));let d=!s&&!Xe&&!Vn&&!xt&&!rn,g=i>0&&d&&$h?.mode===n?$h:null,_={distance:a,tilt:-1/0},m=d&&!e&&!p.layer&&n===0;if(m&&zm(u,f,r,_),g){let y=p.comfort?11:16,b=1-Math.exp(-i*y);u=bn(g.x,u,b),f=bn(g.z,f,b),c=bn(g.h,c,b);let U=r-g.a;r=g.a+Rn(k(U),ke(U))*b,o=bn(g.b,o,b),m&&zm(u,f,r,_);let L=p.comfort?1-Math.exp(-i*12):1,I=1-Math.exp(-i*6);a=_.distance<g.d?bn(g.d,_.distance,L):bn(g.d,_.distance,I)}else a=_.distance;o=Pt(o,_.tilt),$h=d?{mode:n,x:u,z:f,h:c,a:r,b:o,d:a}:null;let x=nt("cabinFrame");if(x){let y=!!(Xe&&Bi&&!xt&&!Vn);x.hidden===y&&(x.hidden=!y)}let v=nt("vignette");if(v){let b=p.comfort&&!xt&&!rn&&!Vn&&(Dt&&se($s)>2.5||(_r.has("ShiftLeft")||_r.has("ShiftRight")||ds.run)&&(_r.size>0||ds.active)||Xe&&Bi)?"0.34":"0";v.style.opacity!==b&&(v.style.opacity=b)}let S=a*k(o);ct(An,u+k(r)*a*ke(o),c+S,f+ke(r)*a*ke(o)),pr.set(u,c,f),s&&pr.set(u-k(r)*ke(o)*4,c-4*k(o),f-ke(r)*ke(o)*4),Vn&&(An.position.fromArray(Vn.eye),pr.fromArray(Vn.look),l=Vn.fov,wi.visible=Vn.hero!==!1),An.fov!==l&&(An.fov=l,An.updateProjectionMatrix()),jd=r,An.lookAt(pr),Vn&&(u=pr.x,f=pr.z,c=pr.y);let M=An.position.x-u,R=An.position.z-f;S=An.position.y-c,qm.value.set(u,c,f,s||p.inRoom||xt||rn||Vn||Xe||p.layer?0:1),Rd.value=p.season||0,c1(u,f,c,S,s);let A=Yo.get("studio");p.mask&4||(A.o.visible=!1,A.trim&&(A.trim.visible=!1)),i1.visible=!0;for(let y of Km){let b=wn(((y.x-u)*M+(y.z-f)*R)/(M*M+R*R+.01),.01,1),U=!s&&!e&&!Vn&&!xt&&dt(u+b*M-y.x,f+b*R-y.z)<y.h*.41&&c+S*b>y.a.position.y+y.h*.29&&c+S*b<y.a.position.y+y.h*1.13;dt(y.x-u,y.z-f)>77&&!xt&&!Vn&&(U=!0),y.a.visible===U&&(y.a.visible=!U,di=!0)}for(let y of wl){let b=s||An.position.x*y.x+An.position.z*y.z<1.88;!xt&&!e&&dt(y.x-u,y.z-f)>73&&(b=!1),b!==y.o.visible&&(y.o.visible=b,di=!0)}}window.addEventListener("resize",Kd);Kd();var od=0,km=0,Gm=0;function X1(i){if(requestAnimationFrame(X1),Fn.open||document.hidden)return;let e=p.eco?1e3/30:1e3/60;if(i-od<e-1.8)return;od=i-wn(i-od-e,-1,e*.66);let t=At(.08,Pt(.001,(i-km)/1e3));km=i,Ge+=t,Ym.value=Ge,iu||Ci(t*vd/60),!xt&&!rn&&nS(t),iS(t),W1(t),Jr(),I1(),H1(),d3(),Ge-Gm>.139&&(Gm=Ge,Yr()),Ge-Am>12&&(an(),Am=Ge),fi.render(En,An),Md++,_l&&bS(),Md===2&&(nt("splash").hidden=!0)}function yS(){if(p.inRoom||p.layer||p.upper)return;let i=p;try{p={...i,inRoom:!0,roomId:0,x:0,z:1.62,mode:0,tilt:.72},yr(),W1(0),I1(),H1(),fi.render(En,An)}finally{p=i,Ei(),yr(),di=!0}}var q1=["\u659C\u4FEF\u8DDF\u968F","\u8FDC\u7126\u4FEF\u89C6","\u8FD1\u8EAB\u8DDF\u968F","\u7B2C\u4E00\u4EBA\u79F0"];function xu(){let i=Math.floor(p.time*60);return"\u7B2C"+p.day+"\u5929  "+[Math.floor(i/60),i%60].map(e=>String(e).padStart(2,"0")).join(":")}function Y1(){return p.inRoom&&(p.roomId===0||p.roomId!==4&&mu[p.roomId]===p.id)}function vS(i,e){let t=String(p.camLock);i.getAttribute("aria-pressed")!==t&&i.setAttribute("aria-pressed",t);let n=p.camLock?"\u5DF2\u9501\u5B9A":"\u9501\u89C6\u89D2";e.textContent!==n&&(e.textContent=n)}var Z1=[...nt("dock").querySelectorAll("[data-shortcut]")];function MS(i){for(let e of["keydown","keyup"])window.dispatchEvent(new KeyboardEvent(e,{code:i,bubbles:!0,cancelable:!0}))}for(let i of Z1)i.onclick=()=>MS("Key"+i.dataset.shortcut);function SS(){for(let i of Z1){let e=i.dataset.shortcut,t=Xe?e==="V"||e==="E":rn?e==="P":e==="I"?Y1():e==="R"?p.inRoom:e!=="E";if(i.hidden===t&&(i.hidden=!t),e==="V"){let n=Xe?"\u8F66\u7A97":"\u89C6\u89D2";i.firstElementChild.textContent!==n&&(i.firstElementChild.textContent=n)}e==="K"&&vS(i,i.firstElementChild)}}function Yr(){nt("who").textContent=(p.inRoom?Vt[p.roomId][0]:rn?"\u8054\u5408\u5256\u9762":p.layer?r1[p.layer]:xt?"\u5168\u57CE\u603B\u89C8":ta[Ri()])+" \xB7 "+ti[p.id].name,nt("clock").textContent=(p.weather===1?"\u2602":p.time<6||p.time>18?"\u263E":"\u2600")+"\u3000"+xu(),nt("purse").innerHTML="<i>C</i> "+p.wallet[p.id],nt("energy").textContent=p.eco?"\u8282\u80FD 30":"\u6D41\u7545 60",SS(),KM?.(),Jr(),nt("toast").hidden=Ge>B1;let i=nt("prompt");if(i.innerHTML=xt?"<kbd>M</kbd>\u56DE\u5230\u8857\u4E0A\u3000\xB7\u3000\u62D6\u52A8\u7ED5\u884C":V1().map(e=>"<kbd>"+e.k+"</kbd>"+e.name).join("\u3000"),rn&&(i.innerHTML="X  \u56DE\u5230\u8857\u9053 \xB7 \u8DEF\u9762 / \u7BA1\u7EBF / \u7AD9\u5385 \u22125.6 m / \u7AD9\u53F0 \u221211.15 m"),!i.innerHTML&&p.layer===1&&(i.innerHTML="M1 \xB7 \u7AD9\u5385\u4E2D\u90E8\u4E0B\u7AD9\u53F0\u3000\u4E24\u7AEF\u5317\u4FA7\u56DE\u5730\u9762"),!i.innerHTML&&p.layer===2&&(i.innerHTML=p.x>190?"\u4E1C\u90CA\u6298\u8FD4\u7AD9 \xB7 \u4E2D\u592E\u9EC4\u7EBF\u5019\u8F66":"\u4E2D\u592E\u9EC4\u7EBF\u4E58\u8F66 \xB7 \u4E1C\u4FA7\u7535\u68AF\u56DE\u7AD9\u5385"),p.layer===0&&!i.innerHTML&&p.goal&&!p.inRoom){let e=p.goal,t=Rn(e.x-p.x,p.z-e.z)+jd;i.innerHTML='<span style="display:inline-block;transform:rotate('+t+'rad)">\u2191</span>\u3000'+e.name+" \xB7 "+Math.round(Cn(e))+" m"}i.hidden=!i.innerHTML}function Vm(){let i=p.inRoom;i&&D1(),F1(),oi=Dt=!1,Jo=0,p.bike=null,p.roomId=0,p.inRoom=!1,i&&U1(!1),p.facing=2.66,rn=xt=Bn=!1,p.goal=null,p.upper=!1,p.layer=0,ps(-145,-20.99),yr(),an(),fe("\u56DE\u5230 16 \u53F7\u95E8\u524D")}function Wn(){Fn.close(),na(),an(),Yr()}function ia(i,e){na(),an(),Fn.innerHTML='<button id="done">\u56DE\u53BB\u3000\xD7</button><small>\u4EBA\u95F4\u70DF\u706B\u3000/\u3000YUZU LANE V</small><h2>'+i+"</h2>"+e,Fn.open||Fn.showModal(),nt("done").onclick=Wn}function gr(i,e,t,n=-1){return'<div class="row">'+i.map((s,r)=>'<button class="'+(n===r?"on":"")+'" data-set="'+e+'" data-id="'+r+'">'+s+"</button>").join("")+"</div>"}function xr(i,e){Fn.querySelectorAll('[data-set="'+i+'"]').forEach(t=>t.onclick=()=>e(Number(t.dataset.id)))}function $1(){ia("\u8FD9\u4E00\u523B\u7684\u5149","<p>\u8857\u4E0A\u7684\u949F\u73B0\u5728\u662F "+xu()+"\u3002\u9009\u53D6\u65F6\u523B\u4F1A\u7559\u5728\u539F\u5730\uFF0C\u5546\u5E97\u8DDF\u968F\u8425\u4E1A\u65F6\u95F4\u3002</p>"+gr(["\u6E05\u6668 06:30","\u4E0A\u5348 09:20","\u65E5\u95F4 14:00","\u9EC4\u660F 17:55","\u84DD\u591C 20:15"],"hr")+"<h3>\u5B63\u8282 \xB7 \u9ED8\u8BA4\u6BCF\u4E03\u5929\u6362\u5B63</h3>"+gr(["\u76DB\u590F","\u6625\u82B1","\u79CB\u8272","\u51AC\u9752","\u968F\u65E5\u5386"],"season",null,p.holdSeason?p.season:4)+"<h3>\u5929\u6C14\u548C\u65F6\u95F4</h3>"+gr(["\u6674\u6717","\u5C0F\u96E8","\u96E8\u540E","\u591A\u4E91","\u8584\u96FE"],"rain",null,p.weather)+"<br>"+gr(["\u6682\u505C\u65F6\u95F4","\u5E38\u901F","\u5341\u500D\u901F","\u516D\u5341\u500D\u901F"],"rate",null,[0,1,10,60].indexOf(iu?0:vd))),xr("hr",i=>{p.time=[6.5,9.3334,14,17.917,20.25][i],di=!0,Wn()}),xr("season",i=>{p.holdSeason=i!==4,p.season=p.holdSeason?i:[0,2,3,1][Math.floor((p.day-1)/7)%4],di=!0,Wn()}),xr("rain",i=>{p.weather=i,p.rain=i===1||i===2,Wn()}),xr("rate",i=>{iu=i===0,vd=[1,1,10,60][i],Wn()})}function J1(i){Ei(),p.mode=i,p.tilt=[.55,.686,.39,.075][i],xt=!1,fe(q1[i]),Wn()}function Fo(){ia("\u6B47\u4E00\u4F1A\u513F","<p>WASD \u8D70\u8DEF\uFF0CShift \u8DD1\uFF0C\u7A7A\u683C\u8DF3\u3002\u62D6\u52A8\u753B\u9762\u6216\u7528\u65B9\u5411\u952E\u8F6C\u52A8\uFF0C\u6EDA\u8F6E\u7F29\u653E\u3002K \u9501\u89C6\u89D2\uFF0CV \u6362\u89C6\u89D2\u3002Y \u706F\u4E0B\u8BAE\u4E8B\uFF0CI \u5C4B\u5185\u5E03\u7F6E\uFF0C\u6309 E \u4E92\u52A8\uFF0CF \u501F\u8FD8\u8F66\uFF0C\u9A91\u8F66\u65F6 W \u52A0\u901F\u3001S \u5239\u8F66\u3001A D \u8F6C\u5411\u3002</p>"+(Xe?"":gr(q1,"view",null,p.mode)+'<div class="row" style="margin-top:8px"><button id="lockCam" class="'+(p.camLock?"on":"")+'">'+(p.camLock?"\u5DF2\u9501\u5B9A\u89C6\u89D2 \xB7 \u70B9\u51FB\u89E3\u9501 (K)":"\u9501\u5B9A\u5F53\u524D\u89C6\u89D2 (K)")+'</button><button id="comfortBtn" class="'+(p.comfort?"on":"")+'">'+(p.comfort?"\u9632\u6655\u8212\u9002\u6A21\u5F0F\uFF1A\u5DF2\u5F00\u542F":"\u9632\u6655\u8212\u9002\u6A21\u5F0F\uFF1A\u5173\u95ED")+"</button></div>")+"<h3>\u753B\u8D28</h3>"+gr(["\u4F4E","\u4E2D","\u9AD8"],"q",null,p.quality)+"<br>"+gr(["\u8282\u80FD 30 FPS","\u6D41\u7545 60 FPS"],"fps",null,p.eco?0:1)+"<h3>\u4ECE\u54EA\u513F\u5F00\u59CB</h3><p>\u5DF2\u7ED3\u8BC6\u52A8\u7269 "+Object.values(p.fauna||{}).filter(i=>i>0).length+" / "+Go.length+" \xB7 \u5076\u9047\u5C0F\u67DA\u5B50\u7CBE\u7075 "+(p.sprites||[]).length+' / 12\u3002\u53BB\u4E2D\u592E\u52A8\u7269\u56ED\u627E\u8E29\u8E29\u80CC\u548C\u732A\u76AE\u73A9\uFF0C\u5750\u957F\u6905\u9759\u9ED8 8 \u79D2\u8FDB\u5165\u53D1\u5446\u6A21\u5F0F\uFF01</p><div class="row"><button id="slots5">\u4FDD\u5B58\u4E0E\u56DE\u8BFB</button><button id="nav">N \u6563\u6B65\u5730\u56FE</button><button id="fauna">\u{1F43E} \u751F\u7269\u624B\u8D26</button><button id="audio">L \u58F0\u97F3</button><button id="return">\u56DE\u5BB6</button><button id="again">\u56DE\u5230\u5DF7\u53E3</button><button id="research">U \u57CE\u5E02\u7814\u7A76</button></div><p>\u5728\u7AD9\u724C\u65C1\u6309 E \u4E0A\u4E0B\u8F66\u3002X \u5256\u9762\uFF0CN \u6807\u8BB0\u6CBF\u9014\u76EE\u6807\u3002\u25C6 \u4E3A\u53EF\u8FDB\u5165\u5BA4\u5185\u3002</p>'),nt("slots5").onclick=LM,nt("nav").onclick=cu,nt("fauna").onclick=Zr,nt("research").onclick=()=>jo(Ri()),nt("audio").onclick=Jd,nt("return").onclick=()=>{Wn(),Vm(),Ko(!0)},xr("view",J1),nt("lockCam")&&(nt("lockCam").onclick=()=>{p.camLock=!p.camLock,fe(p.camLock?"\u5DF2\u9501\u5B9A\u89C6\u89D2 \xB7 \u65B9\u5411\u952E\u5FAE\u8C03":"\u5DF2\u89E3\u9501\u89C6\u89D2"),an(),Yr(),Fo()}),nt("comfortBtn")&&(nt("comfortBtn").onclick=()=>{p.comfort=!p.comfort,p.comfort&&p.mode===3&&(p.mode=0,p.tilt=.55),Ei(),fe(p.comfort?"\u5DF2\u5F00\u542F\u9632\u6655\u8212\u9002\u6A21\u5F0F\uFF08\u67D4\u548C\u8F6C\u5411 \xB7 \u6536\u7A84\u89C6\u91CE \xB7 \u79FB\u52A8\u5FAE\u6697\u89D2\uFF09":"\u5DF2\u5173\u95ED\u9632\u6655\u8212\u9002\u6A21\u5F0F"),an(),Yr(),Fo()}),xr("q",i=>{p.quality=i,Kd(),Fo()}),xr("fps",i=>{p.eco=!i,Fo()}),nt("again").onclick=()=>{xt=!1,Vm(),Wn()}}function K1(){x1()}function Ad(){if(rn||p.layer)return fe("\u5148\u56DE\u5230\u5730\u9762");if(Xe)return fe("\u5148\u4E0B\u8F66\u518D\u770B\u5730\u56FE");if(p.inRoom)return fe("\u5148\u8D70\u51FA\u5BA4\u5185\uFF0C\u518D\u770B\u5168\u666F");xt=!xt,Ei(),di=!0,Yr()}nt("menu").onclick=Fo;nt("book").onclick=()=>K1();nt("purse").onclick=()=>Zo();nt("clock").onclick=$1;nt("map").onclick=Ad;nt("energy").onclick=()=>{p.eco=!p.eco,an(),Yr()};Fn.addEventListener("cancel",i=>{i.preventDefault(),Wn()});Fn.addEventListener("click",i=>{i.target===Fn&&Wn()});nt("hudRestore")&&(nt("hudRestore").onclick=()=>{Ho.hidden=!1,nt("hudRestore").hidden=!0,Jr()});addEventListener("keydown",i=>{if(Fn.open){["KeyY","KeyI","KeyU","KeyJ","KeyT","KeyB","KeyL","KeyN","KeyR"].includes(i.code)&&Wn();return}if(!i.repeat){if(i.code==="KeyI")return R1();if(i.code==="KeyY")return $M();if(i.code==="Escape"){i.preventDefault(),rn?(Ei(),rn=!1,yr()):xt?Ad():Fo();return}if(i.code==="KeyU")return jo(p.inRoom?Ri(Vt[p.roomId][1],Vt[p.roomId][2]):Ri((Xe||p).x,(Xe||p).z));if(i.code==="KeyX"&&!p.inRoom&&!Xe&&!xt){rn=!rn,Ei(),yr();return}if(i.code==="KeyH"){Ho.hidden=!Ho.hidden,nt("hudRestore")&&(nt("hudRestore").hidden=!Ho.hidden),Jr();return}if(rn){i.code==="KeyP"&&(_l=!0);return}if(i.code==="KeyK"&&!Xe){p.camLock=!p.camLock,fe(p.camLock?"\u5DF2\u9501\u5B9A\u89C6\u89D2 \xB7 \u65B9\u5411\u952E\u5FAE\u8C03":"\u5DF2\u89E3\u9501\u89C6\u89D2"),an(),Yr();return}i.code==="KeyM"&&Ad(),i.code==="KeyT"&&$1(),i.code==="KeyJ"&&K1(),Xe&&i.code==="KeyV"&&(Bi=!Bi,$o.yaw=Bi?2.03:p.yaw,$o.tilt=Bi?.28:.51,Ei(),Bi&&fe("\u8F66\u7A97\u6162\u6E38\u6A21\u5F0F \xB7 \u9759\u9759\u770B\u6CBF\u9014\u98CE\u666F\uFF08H \u51C0\u5C4F \xB7 E \u5230\u7AD9\u4E0B\u8F66\uFF09")),!Xe&&i.code==="KeyV"&&J1((p.mode+1)%4),i.code==="KeyP"&&xt&&(_l=!0),xt&&i.code==="KeyN"&&cu(),xt&&i.code==="KeyB"&&Zo(),!(xt||Fn.open)&&(i.code==="KeyR"&&p.inRoom&&(oi&&Zd(),S1()),i.code==="KeyB"&&Zo(),i.code==="KeyG"&&(Dt?Wt("bell"):Ct("wave",2.35)),i.code==="KeyP"&&(_l=!0),i.code==="KeyN"&&cu(),i.code==="KeyL"&&Jd(),!oi&&!Dt&&i.code==="Space"&&!Br&&(Jh=3.84,i.preventDefault()),["KeyE","KeyF","KeyQ"].includes(i.code)&&V1().find(e=>e.k===i.code.slice(3))?.fn(),/^(Key[WASD]|ShiftLeft|ShiftRight|Arrow(Left|Right|Up|Down))$/.test(i.code)&&_r.add(i.code))}});addEventListener("keyup",i=>_r.delete(i.code));addEventListener("blur",()=>{na(),an()});document.addEventListener("visibilitychange",na);addEventListener("pagehide",()=>{na(),an()});ei.onpointerdown=i=>{ei.setPointerCapture(i.pointerId),document.activeElement?.blur()};ei.onpointermove=i=>{if(!ei.hasPointerCapture(i.pointerId)||!i.buttons)return;if(xt){p.orbit=(p.orbit??.434)-i.movementX*.007;return}let e=El(),t=e.mode===3||Bi,n=p.comfort?.6:1,s=p.comfort?wn(i.movementX,-42,42):i.movementX,r=p.comfort?wn(i.movementY,-42,42):i.movementY;(!p.camLock||t)&&(e.yaw-=s*.006*n),r&&(e.tilt=wn(e.tilt+r*(t?.004:-.004)*n,t?-.82:.2,1.235))};ei.onwheel=i=>{let e=El();e.zoom=wn(e.zoom+i.deltaY*.015,7.4,23.8),i.preventDefault()};window.lane={get state(){return{...structuredClone(p),onboard:Bi,altitude:wi.position.y,audio:Mn?.state,aboard:Xe?.code||!1,loads:o1,dropsLOD:a1,near:Qs.filter(i=>i.trim).length,stops:zi.map(i=>[i.code,i.index,i.wait,i.x,i.z]),auto:Bn,halt:pl,trainX:zd.position.x,people:ji.map(i=>[i.id,i.o.position.x,i.o.position.z,i.mode]),actors5:Number(wi.visible)+(p.inRoom?+!!vi?.visible+Hd.filter(i=>i.k===p.roomId).reduce((i,e)=>i+Number(e.host.visible)+Number(e.client.visible),0):Zi.filter(i=>i.visible).length+ji.filter(i=>i.o.visible).length),pass5:wd,tiles5:[...Bo.values()].filter(i=>i.p.visible).length,steps:Md,ride:Dt,rideYaw:Wo,seat:oi,vista:xt,elapsed:Ge,tri:fi.info.render.triangles,calls:fi.info.render.calls,geometry:fi.info.memory.geometries,textures:fi.info.memory.textures,draw:[ei.width,ei.height],eye:An.position.toArray(),look:pr.toArray(),fov:An.fov}}};yS();requestAnimationFrame(X1);var _l=!1;function bS(){_l=!1;let i=p.inRoom?Vt[p.roomId][0]:ta[Ri((Xe||p).x,(Xe||p).z)],e=i+"-"+p.day+"-"+Date.now(),t=document.createElement("canvas"),n=Math.round(ei.width*.042),s=Math.round(ei.height*.13);t.width=ei.width+n*2,t.height=ei.height+n+s;let r=t.getContext("2d");r.fillStyle="#fffaf0",r.fillRect(0,0,t.width,t.height),r.drawImage(ei,n,n),r.fillStyle="rgba(255, 241, 210, 0.08)",r.fillRect(n,n,ei.width,ei.height),r.strokeStyle="#eadbc0",r.lineWidth=Math.max(2,n*.08),r.strokeRect(n,n,ei.width,ei.height),r.fillStyle="#36564b",r.font=`600 ${Math.max(16,Math.round(s*.34))}px "Songti SC", "PingFang SC", serif`,r.fillText(`\u67DA\u706F\u91CC \xB7 ${i}`,n+4,ei.height+n+Math.round(s*.62)),r.fillStyle="#8a6d4b",r.textAlign="right",r.font=`500 ${Math.max(13,Math.round(s*.26))}px system-ui, sans-serif`,r.fillText(xu(),t.width-n-4,ei.height+n+Math.round(s*.62)),t.toBlob(o=>{if(!o)return fe("\u6682\u672A\u80FD\u4FDD\u5B58");let a=document.createElement("a");a.href=URL.createObjectURL(o),a.download="\u67DA\u706F\u91CC-\u62CD\u7ACB\u5F97-"+e+".png",a.click(),setTimeout(()=>URL.revokeObjectURL(a.href),5e3),p.photos.push(e),an(),fe("\u62CD\u7ACB\u5F97\u7167\u7247\u5DF2\u4FDD\u5B58\uFF01")})}var j1=["\u957F\u8DE8\u5E93\u623F\u548C\u77ED\u9A73\u8F66\u5171\u4EAB\u4E00\u5757\u786C\u5730\u3002\u591C\u73ED\u4ECE\u5DF7\u91CC\u8FC7\u6765\uFF0C\u5728\u5206\u62E3\u4ED3\u9886\u4E00\u5355\uFF0C\u9001\u5230\u65E9\u5B89\u4FBF\u5229\u5E97\u3002","\u5DF7\u53E3\u7684\u65E9\u9910\u548C\u591C\u73ED\u5728\u516D\u70B9\u76F8\u9047\u3002\u95E8\u724C\u4E0A\u697C\u662F\u79DF\u5C4B\uFF0C\u80CC\u540E\u7684\u5C0F\u56ED\u7531\u6574\u6761\u8857\u5171\u7528\u3002\u5317\u95E8\u80FD\u4E0D\u80FD\u5E38\u5F00\uFF1F","\u8001\u94C1\u8DEF\u65C1\u4FDD\u7559\u4E86\u7EC7\u673A\u3001\u952F\u6728\u95F4\u548C\u9676\u7A91\u3002\u5E26\u4E00\u5F20\u81EA\u5370\u7684\u660E\u4FE1\u7247\u53BB\u7248\u753B\u5BA4\uFF0C\u770B\u770B\u4ECA\u5929\u5F81\u4EC0\u4E48\u7A3F\u3002","\u677F\u697C\u4E4B\u95F4\u7559\u4E0B\u63A5\u9001\u5B69\u5B50\u7684\u7A7A\u573A\u3002\u4E24\u5C45\u5BA4\u91CC\uFF0C\u5907\u8BFE\u684C\u5230\u4E86\u665A\u996D\u65F6\u95F4\u8FD8\u8981\u817E\u7ED9\u5B69\u5B50\u3002","\u5171\u7528\u5EAD\u9662\u628A\u5C0F\u5B66\u3001\u4F4F\u5B85\u548C\u56FE\u4E66\u9986\u63A5\u5728\u4E00\u8D77\u3002\u8FD1\u5904\u5C31\u6709\u4E66\uFF0C\u590D\u8BCA\u5374\u8981\u8FC7\u6CB3\u3002","\u659C\u6392\u5854\u697C\u628A\u9633\u5149\u8BA9\u7ED9\u4E2D\u592E\u7EFF\u5730\u3002\u5927\u5802\u3001\u5171\u4EAB\u5DE5\u4F4D\u4E0E\u9910\u5385\u5728\u4E0A\u73ED\u65F6\u95F4\u6700\u5FD9\u3002","\u98DF\u7269\u3001\u65E7\u7269\u3001\u4E0D\u540C\u8BED\u8A00\u7684\u62DB\u724C\u5728\u68DA\u4E0B\u76F8\u9047\u3002\u66F4\u65B0\u540E\u9646\u5C9A\u80FD\u4F4F\u56DE\u644A\u4F4D\u65C1\u8FB9\uFF0C\u4EE3\u4EF7\u662F\u66F4\u9AD8\u7684\u623F\u79DF\u3002","\u5929\u6865\u8FDE\u7740\u4E24\u5EA7\u5854\u697C\uFF0C\u5730\u9762\u6709\u9152\u5E97\u548C\u77ED\u73ED\u3002\u6E05\u6668\u5230\u5C97\u7684\u4FDD\u6D01\u73ED\u957F\u8981\u4ECE\u8239\u5DE5\u91CC\u51FA\u53D1\u3002","\u5DE5\u88C5\u6309\u73ED\u6B21\u6536\u597D\uFF0C\u4E24\u5F20\u5E8A\u53EA\u9694\u4E00\u628A\u6905\u5B50\u3002\u6CBF\u5824\u8D70\uFF0C\u9694\u58C1\u662F\u5E26\u6CF3\u6C60\u7684\u72EC\u95E8\u4F4F\u5B85\u3002","\u516D\u4E2A\u6CF3\u6C60\u548C\u4E00\u6392\u72EC\u4EAB\u6C34\u9762\u7684\u5EAD\u9662\u3002\u6253\u5F00\u6B65\u6865\uFF0C\u770B\u770B\u54EA\u4E9B\u4F4F\u6237\u7684\u901A\u52E4\u8FD8\u9700\u8981\u7ED5\u884C\u3002","\u5C42\u5C42\u667E\u6652\u7684\u51FA\u79DF\u623F\u4E0E\u5BF9\u5CB8\u7684\u529E\u516C\u697C\u9694\u6C34\u76F8\u671B\u3002\u4F4F\u5F97\u8FD1\u4E0D\u4EE3\u8868\u8D70\u5F97\u8FD1\u3002","\u4FEE\u7406\u94FA\u548C\u5E06\u5E03\u884C\u63A5\u7740\u7801\u5934\u7684\u8BA2\u5355\u3002\u5357\u5CB8\u4E0D\u662F\u4E00\u6761\u7EAF\u7CB9\u7684\u4F11\u95F2\u5E26\u3002","\u5E97\u94FA\u697C\u4E0A\u8FD8\u6709\u65E9\u73ED\u4EBA\u7684\u5BB6\u3002\u8BD5\u7740\u5728\u5F00\u8239\u4EE5\u524D\u4ECE\u7530\u79BE\u5BB6\u53BB\u5317\u5CB8\u3002","\u516C\u5171\u8BCA\u6240\u4E0E\u9605\u89C8\u5BA4\u76F8\u90BB\uFF0C\u5317\u90E8\u5C45\u6C11\u590D\u8BCA\u65F6\u5374\u9700\u8981\u8DE8\u6CB3\u3002","\u65E9\u996D\u644A\u5728\u95E8\u5C97\u5916\uFF0C\u9001\u9910\u3001\u53D6\u4EF6\u548C\u667E\u6652\u5171\u7528\u540C\u4E00\u7247\u9662\u843D\u3002","\u524D\u5ECA\u3001\u5145\u7535\u8F66\u9053\u4E0E\u8349\u576A\u5360\u636E\u8857\u89D2\uFF0C\u5C4B\u540E\u7684\u5149\u4F0F\u548C\u8F66\u5E93\u670D\u52A1\u540C\u4E00\u6237\u4EBA\u5BB6\u3002","\u76C6\u683D\u3001\u7384\u5173\u4E0E\u552E\u8D27\u673A\u6324\u5728\u7535\u7EBF\u6746\u65C1\u7684\u7A84\u7F1D\u91CC\u3002\u5367\u5BA4\u6CBF\u8FDB\u6DF1\u5C55\u5F00\u3002","\u6298\u9876\u4E0E\u9AD8\u7A97\u4E0B\uFF0C\u82B1\u5E97\u548C\u9732\u53F0\u628A\u5BB6\u95E8\u53E3\u53D8\u6210\u4E86\u8DEF\u4EBA\u7684\u505C\u7559\u5904\u3002","\u70DF\u56F1\u548C\u51F8\u7A97\u7EF4\u6301\u8FDE\u7EED\u7684\u8857\u5899\uFF0C\u524D\u9662\u548C\u4E0D\u540C\u989C\u8272\u7684\u95E8\u628A\u6BCF\u5BB6\u5206\u5F00\u3002","\u7A84\u5C71\u5899\u671D\u5411\u6162\u884C\u9053\uFF0C\u80CC\u9762\u7D27\u9760\u62A4\u5CB8\u3002\u4ECE\u53F0\u9636\u53BB\u770B\u6E21\u8239\u3002","\u697C\u4E0B\u53EF\u7A7F\u884C\u7684\u67F1\u5ECA\u662F\u90BB\u5C45\u7684\u5BA2\u5385\uFF0C\u98DF\u9601\u548C\u82B1\u623F\u4E0D\u6015\u9635\u96E8\u3002","\u5207\u89D2\u8BA9\u51FA\u6B65\u884C\u8F6C\u89D2\uFF0C\u5916\u5708\u7684\u767E\u53F6\u7A97\u548C\u5185\u9662\u7684\u906E\u9634\u6811\u5404\u81EA\u7F13\u548C\u65E5\u6652\u3002","\u6728\u677F\u3001\u5C4B\u9762\u5149\u4F0F\u3001\u5171\u8015\u7566\u548C\u5730\u5E93\u5355\u8F66\u628A\u65E5\u5E38\u51FA\u884C\u4E0E\u79CD\u690D\u653E\u5728\u4E00\u8D77\u3002"],Hm=[["\u4E5D\u79CD\u95E8\u524D",[14,15,16,17,18,19,20,21,22]],["\u79DF\u5C4B\u5230\u91D1\u878D\u6E2F",[10,6,7]],["\u7801\u5934\u4E0E\u5EAD\u9662",[0,8,9,19]],["\u5DE5\u5382\u518D\u751F",[11,0,2]],["\u706F\u706B\u4E0E\u591C\u73ED",[1,6,12]],["\u516C\u5171\u751F\u6D3B",[3,4,13]],["\u9AD8\u5904\u4E0E\u4F4E\u5904",[5,1,8,9]]];function wS(i){let e=385,t=e*361,n=new Int32Array(t).fill(-1),s=new Int32Array(t),r=0,o=1,a=(_,m)=>Math.round(_)+192+e*(Math.round(m)+192),l=_=>_%e-192,c=_=>Math.floor(_/e)-192,h=a(p.x,p.z),u=h,f=1/0;s[0]=h,n[h]=h;let d=TS();for(;r<o;){let _=s[r++],m=l(_),x=c(_),v=dt(i.x-m,i.z-x);if(v<f&&(u=_,f=v,v<.81))break;for(let S of[1,-1,e,-e]){let M=_+S;n[M]===-1&&!d[M]&&(n[M]=_,s[o++]=M)}}let g=[];for(;u!==h;)g.push([l(u),c(u)]),u=n[u];return g.reverse()}var ad;function TS(){if(ad?.mask===p.mask)return ad;let i=new Uint8Array(385*361),e=([t,n,s,r],o=.36)=>{for(let a=Pt(-192,Math.ceil(n-o));a<=At(168,r+o);a++)i.fill(1,(a+192)*385+192+Pt(-192,Math.ceil(t-o)),(a+192)*385+193+At(192,Math.floor(s+o)))};for(let t of Id)e(t);for(let t of ea)t.i||e([t.x-1.4,t.z-1.76,t.x+1.4,t.z-.3]);for(let t of[[-192,-192,-192,168],[192,-192,192,168],[-192,-192,192,-192],[-192,168,192,168],[147,-69.5,181,-46.5],[-192,68,-87.6,98],[87.6,68,192,98],[-76.4,68,p.mask&2?-11.8:76.4,98]])e(t);return p.mask&2&&e([-8.2,68,76.4,98]),p.mask&1||e([-141.5,-39.21,-136.5,-38.79]),i.mask=p.mask,ad=i}function Hr(i,e,t,n=!1){p.upper&&Bd(!1,Math.sign(p.x)||1),p.goal={name:i,x:e,z:t},Bn=n&&!p.layer&&!p.inRoom&&!Dt&&!Xe&&!rn&&!xt,xl=Bn?wS(p.goal):[],fe(Bn?"\u8DDF\u8D70\u4E2D \xB7 WASD \u53EF\u63A5\u624B":"\u5DF2\u6807\u8BB0 "+i)}var Q1=Ti.places.flatMap((i,e)=>i.box.map(([t,n,s,r])=>({place:i,i:e,x:t,z:-r,w:s-t,h:r-n}))),eg='<rect x="-192" y="-192" width="384" height="360" rx="13" fill="#ffebc7"/><path d="M-192 83H192" stroke="#74bbca" stroke-width="30"/>'+Ti.roads.map(([i,e,t,n])=>`<path stroke="#beb6a3" stroke-width="7" d="M${i} ${-e}L${t} ${-n}"/>`).join("");function tg(i){return Q1.map(({place:e,i:t,x:n,z:s,w:r,h:o})=>{let a=`<rect x="${n}" y="${s}" width="${r}" height="${o}" rx="3" fill="#${e.color}" opacity="${i&&p.seen.includes(t)?.89:.56}"/>`;return i?`<g data-go="${i(e.name,e.entry[0],-e.entry[1])}">${a}<text x="${n+r/2}" y="${s+o/2+2}">${r<25?e.id:e.name}</text></g>`:a}).join("")}function ng(i,e){return i.stops.filter(([t,,n])=>n&&se(t)<=192).map(([t,,n,s])=>`<circle ${e?`data-go="${i.layer?e("M1  \u6F6E\u95E8  Quay",26.5,32):e(Vd(i,n,s),t,s)}"`:""} cx="${t}" cy="${s}" r="${e?2.8:5}" fill="white" stroke="#244e48" stroke-width="${e?1:2}"/>`).join("")}function ig(){let i=p.goal;i&&!(p.mask&4)&&Vt.some(([e,t,n],s)=>$r[s]?.policyC&&(i.name===e||i.x===t&&i.z===n))&&(p.goal=null,xl=[],Bn=!1)}ig();var lu=nt("minimap"),yl=nt("miniOpen"),jh=nt("miniToggle"),fl=nt("miniZoom"),Gh=nt("miniInfo"),AS=zi.map((i,e)=>`<path fill="none" stroke="${["#228476","#e78443","#436284","#913a66"][e]}" stroke-width="2.6" stroke-opacity=".75" stroke-dasharray="${e===3?"5 3":""}" d="${["M-148 0H170","M174 40H23V44H174","M19 70L42 96","M-32 48H32"][e]}"/>`).join(""),ES=Q1.map(({place:i,x:e,z:t,w:n,h:s})=>{let r=i.name.length>5?i.name.slice(0,4):i.name;return`<text class="mm-zone" x="${(e+n/2).toFixed(1)}" y="${(t+s/2+3).toFixed(1)}">${r}</text>`}).join("")+'<text class="mm-river" x="-118" y="86">\u767D\u6C99\u6CB3</text><text class="mm-river" x="118" y="86">\u767D\u6C99\u6CB3</text>';function Do(i){let e=Vt.find(([t])=>t.includes(i));return e?[e[1],e[2]]:null}var RS=[["\u52A8\u7269\u56ED\xB7\u5357",vl,Ml,"#3e9b5c"],["\u52A8\u7269\u56ED\xB7\u5317",dd,pd,"#2f8254"],["16\u53F7",-145,-22,"#d85d3f"],["\u591C\u5E02",...Do("\u4E07\u8BED\u665A\u5E02")||[137,-26],"#df8630"],["\u65E7\u4E66\u5C4B",...Do("\u65E7\u4E66\u5C4B")||[-130,-108],"#8d5837"],["\u56FE\u4E66\u9986",...Do("\u56FE\u4E66\u9986")||[61,-118],"#40718a"],["\u8BCA\u6240",...Do("\u8BCA\u6240")||[119,149],"#c64c5d"],["\u7248\u753B\u5BA4",...Do("\u7248\u753B\u5BA4")||[-139,-94],"#7e5194"],["\u5496\u5561",...Do("\u5357\u98CE\u5496\u5561")||[-130,-25],"#2f7872"],["M1\u5730\u94C1",26.5,32,"#913a66"],["\u767D\u6C99\u6E21",19,70,"#3a6ea5"]],CS=RS.map(([i,e,t,n])=>`<g transform="translate(${e} ${t})"><circle r="4.6" fill="${n}" stroke="#fff" stroke-width="1.6"/><text class="mm-lm" y="-7.5">${i}</text></g>`).join("");yl.innerHTML=`<svg id="miniSvg" viewBox="-196 -196 392 368" aria-hidden="true">
  <g id="miniBase">${eg}${tg()}<rect x="31" y="6.8" width="42" height="27.6" rx="4" fill="#90c772" stroke="#538d47" stroke-width="1.4"/><rect x="31" y="-29.5" width="42" height="19" rx="4" fill="#82bd6a" stroke="#457d42" stroke-width="1.4"/></g>
  <g id="miniRoutes">${AS}</g>
  <g id="miniPolicy" stroke-linecap="round">
    <path id="miniGate" d="M-146 -39h14" stroke-width="7"/>
    <path id="miniBridge" d="M-10 67v32" stroke="#fff7cd" stroke-width="7"/>
  </g>
  <g id="miniStops">${zi.map(i=>ng(i)).join("")}</g>
  <g id="miniHomes" fill="#ffca43" stroke="#815120" stroke-width="1.5">
    ${Vt.map(([,i,e],t)=>`<circle data-home="${t}" cx="${i}" cy="${e}" r="3.4"/>`).join("")}
  </g>
  <g id="miniLabels">${ES}</g>
  <g id="miniLandmarks">${CS}</g>
  <g id="miniPeople" fill="#245e58" stroke="#ffffec" stroke-width="1.6">
    ${ji.map(i=>`<circle r="4.2"><title>${Un(i.id)}</title></circle>`).join("")}
  </g>
  <g id="miniGoal" fill="#a33566" stroke="white" stroke-width="2.4">
    <circle r="8.5" fill="none" stroke="#a33566" stroke-width="4"/>
    <path d="M0 -11L8.5 7.5L0 4L-8.5 7.5Z"/>
  </g>
  <g id="miniPlayer">
    <path d="M0 0L-21 -32Q0 -44 21 -32Z" fill="#d4432f" fill-opacity=".42" stroke="#fff4dc" stroke-width="1.8"/>
    <circle r="6.8" fill="#d4432f" stroke="#fff" stroke-width="3"/>
  </g>
</svg>`;var IS=nt("miniSvg"),PS=[...nt("miniPeople").children],ul=-1;function hs(i,e,t){i.getAttribute(e)!==String(t)&&i.setAttribute(e,t)}function Jr(){let i=p.inRoom||!!p.layer||xt||rn||Ho.hidden||!!Vn;if(lu.hidden!==i&&(lu.hidden=i),i)return;yl.hidden===p.miniMap&&(yl.hidden=!p.miniMap),fl.hidden===p.miniMap&&(fl.hidden=!p.miniMap),Gh.hidden===p.miniMap&&(Gh.hidden=!p.miniMap),hs(jh,"aria-expanded",p.miniMap);let e=p.miniMap?"\u6536\u8D77":"\u5C0F\u5730\u56FE";jh.textContent!==e&&(jh.textContent=e);let t=p.miniZoom?"\u5168\u57CE":"\u653E\u5927";if(fl.textContent!==t&&(fl.textContent=t),yl.classList.toggle("full",!p.miniZoom),!p.miniMap)return;ul!==p.mask&&(ul=p.mask,hs(nt("miniGate"),"stroke",ul&1?"#268868":"#aa4832"),hs(nt("miniBridge"),"display",ul&2?"inline":"none"),hs(nt("miniHomes").children[7],"display",ul&4?"inline":"none"));let n=(A,y)=>`translate(${A.toFixed(2)} ${y.toFixed(2)})`;for(let A of ji){let{x:y,z:b}=A.o.position;hs(PS[A.id],"transform",n(y,b))}let{x:s,z:r}=Xe||p,o=-196,a=-196,l=392,c=368;p.miniZoom&&(l=c=152,o=wn(s-76,-196,196-l),a=wn(r-76,-196,172-c)),hs(IS,"viewBox",`${o.toFixed(1)} ${a.toFixed(1)} ${l} ${c}`),hs(nt("miniPlayer"),"transform",n(s,r)+` rotate(${-jd*180/ye})`);let h=p.goal,u=s>=29&&s<=75&&r>=5&&r<=37,f=s>=29&&s<=75&&r>=-31&&r<=-9,d=(u?"\u67DA\u706F\u52A8\u7269\u56ED \xB7 \u5357\u56ED":f?"\u67DA\u706F\u52A8\u7269\u56ED \xB7 \u5317\u56ED":ta[Ri(s,r)])+(h?` \u2192 ${h.name} ${Math.round(dt(h.x-s,h.z-r))}m`:"");Gh.textContent!==d&&(Gh.textContent=d);let g=nt("miniGoal");if(hs(g,"display",h?"inline":"none"),!h)return;let _=p.miniZoom?10:12,m=o+_,x=o+l-_,v=a+_,S=a+c-_,M=h.x<m||h.x>x||h.z<v||h.z>S;hs(g.firstElementChild,"display",M?"none":"inline"),hs(g.lastElementChild,"display",M?"inline":"none");let R=Rn(h.x-s,r-h.z)*180/ye;hs(g,"transform",M?n(wn(h.x,m,x),wn(h.z,v,S))+` rotate(${R})`:n(h.x,h.z))}for(let i of["pointerdown","pointerup","click"])lu.addEventListener(i,e=>e.stopPropagation());lu.addEventListener("keydown",i=>{(i.code==="Space"||i.code==="Enter")&&i.stopPropagation()});yl.onclick=cu;jh.onclick=()=>{p.miniMap=!p.miniMap,Jr(),an()};fl.onclick=()=>{p.miniZoom=!p.miniZoom,Jr(),an()};function cu(){let i=Xe?.x??(p.inRoom?Vt[p.roomId][1]:p.x),e=Xe?.z??(p.inRoom?Vt[p.roomId][2]:p.z),t=[],n=p.goal,s=(l,c,h)=>(t.push([l,c,h]),t.length-1),r=(l,c,h)=>'<button data-go="'+s(l,c,h)+'">'+l+"</button>",o='<svg viewBox="-196 -196 392 368" class="atlas">'+eg+tg(s);for(let[l,c]of zi.entries())o+='<path fill="none" stroke="'+["#228476","#e78443","#436284","#913a66"][l]+'" stroke-width="2.3" d="'+["M-148 0H170","M174 40H23V44H174","M19 70L42 96","M-32 48H32"][l]+'"/>',o+=ng(c,s);let a=Vt.map(([l,c,h],u)=>$r[u]?.policyC&&!(p.mask&4)?"":(o+='<circle data-go="'+s(l,c,h)+'" cx="'+c+'" cy="'+h+'" r="2.3" fill="#ffce53" stroke="#61473c"/>',r(l,c,h))).join("");n&&(o+='<circle cx="'+n.x+'" cy="'+n.z+'" r="6" fill="none" stroke="#af3134" stroke-width="2"/>'),o+='<circle cx="'+i+'" cy="'+e+'" r="4" fill="#e44c37" stroke="white" stroke-width="1.8"/></svg>',ia("\u4EBA\u95F4\u70DF\u706B\u3000"+p.seen.length+" / 23","<p>"+ta[Ri(i,e)]+"\u3000\xB7\u3000\u7EA2\u70B9\u662F\u4F60\uFF0C\u767D\u70B9\u662F\u8F66\u7AD9\uFF0C\u91D1\u70B9\u53EF\u5165\u5185\u3002\u9009\u5730\u70B9\u540E\u53EF\u8DDF\u8D70\u3002"+(n?"\u76EE\u6807\u3000"+n.name:"")+"</p>"+o+'<h3>\u{1F43E} \u67DA\u706F\u7ACB\u4F53\u52A8\u7269\u56ED\uFF08\u5357\u5317\u53CC\u56ED \xB7 18 \u4F19\u4F34\uFF09</h3><div class="tiles">'+r("\u{1F333} \u5357\u56ED\u4E3B\u95E8 \xB7 \u8349\u539F\u4E0E\u6C34\u6CFD",52,35.4)+r("\u{1F38B} \u5317\u56ED\u4E3B\u95E8 \xB7 \u7AF9\u6797\u4E0E\u5947\u73CD",52,-9.8)+r("\u{1F418} \u8E29\u8E29\u80CC\uFF08\u4E9A\u6D32\u8C61\uFF09",...Ys("caicaibei"))+r("\u{1F992} \u9AD8\u9AD8\uFF08\u957F\u9888\u9E7F\u9AD8\u53F0\uFF09",...Ys("gaogao"))+r("\u{1F437} \u732A\u76AE\uFF08\u81EA\u7531\u5C0F\u732A\uFF09",...Ys("zhupi"))+r("\u{1F43C} \u56E2\u56E2\uFF08\u4E2D\u56FD\u5927\u718A\u732B\uFF09",...Ys("tuantuan"))+r("\u{1F1F2}\u{1F1EC} \u6761\u6761\uFF08\u73AF\u5C3E\u72D0\u7334\uFF09",...Ys("tiaotiao"))+r("\u{1F1F3}\u{1F1FF} \u6BDB\u7315\u7334\uFF08\u5947\u5F02\u9E1F\uFF09",...Ys("kiwi"))+r("\u{1F1E6}\u{1F1FA} \u5E73\u5E73\uFF08\u9E2D\u5634\u517D\uFF09",...Ys("pingping"))+r("\u{1F1E6}\u{1F1F6} \u6447\u6447\u6643\u6643\uFF08\u51B0\u5CA9\u4F01\u9E45\uFF09",...Ys("penguins"))+'<button id="openFauna">\u{1F4D6} \u6253\u5F00\u5168\u90E8 18 \u79CD\u751F\u7269\u624B\u8D26</button></div><details><summary>\u8857\u574A\u5C0F\u4E8B \xB7 '+Object.keys(p.visitedStalls).length+' / 23</summary><div class="tiles">'+Qi.map(([l,c,h])=>r(h,l,c)).join("")+'</div></details><h3>\u9AD8\u4F4E\u8857</h3><div class="tiles">'+r("\u6652\u84DD\u5ECA\u897F\u9636",-13,-148)+r("\u6652\u84DD\u5ECA\u4E1C\u68AF",4,-151)+r("\u65E7\u8F68\u9AD8\u53F0",-160,-155)+'</div><h3>\u7535\u8F66 \xB7 \u5DF4\u58EB \xB7 \u6E21\u8239 \xB7 \u5730\u4E0B</h3><div class="tiles">'+zi.map(l=>l.layer?"":l.stops.filter(c=>c[2]).map(c=>r(Vd(l,c[2],c[3]),c[0],c[3])).join("")).join("")+ea.filter(l=>!l.i).map(l=>r(l.label,l.x,l.z)).join("")+'</div><h3>\u95E8\u724C\u548C\u65E5\u5E38</h3><div class="tiles">'+a+r("\u4E95\u5DF7\u82B1\u5E8A",-145,-49)+r("\u7EA2\u90AE\u7B52",-141,-22)+r("\u67DA\u5B50\u6811",-145,-54)+r("\u8857\u8FB9\u82B1\u644A",40,-10)+r("\u591C\u5E02",125,-31)+r("\u6478\u6478\u67DA\u76AE",-147,-20)+r("\u5750\u5728\u6811\u4E0B",58.5,35.8)+r("\u897F\u57E0 \xB7 \u8239\u5DE5\u7076",-146,38)+'</div><h3>\u6563\u6B65\u7B7E</h3><div class="tiles">'+Hm.map(([l],c)=>'<button data-tour="'+c+'">'+l+"</button>").join("")+'</div><h3>\u5341\u6237\u5C45\u6C11 \xB7 \u6B64\u523B</h3><div class="tiles">'+ji.map(l=>r(Un(l.id),l.o.position.x,l.o.position.z)).join("")+"</div>"),Fn.scrollTop=0,nt("openFauna")&&(nt("openFauna").onclick=Zr),Fn.querySelectorAll("[data-tour]").forEach(l=>l.onclick=()=>{let[c,h]=Hm[+l.dataset.tour];Lt(c,"\u6309\u987A\u5E8F\u9009\u4E00\u7AD9\uFF0C\u6216\u6311\u559C\u6B22\u7684\u5730\u65B9\u5F00\u59CB\u3002",h.map(u=>{let f=Ti.places[u];return[(p.seen.includes(u)?"\u2713 ":"")+f.name,()=>Hr(f.name,f.entry[0],-f.entry[1],!0)]}))}),Fn.querySelectorAll("[data-go]").forEach(l=>l.onclick=()=>{let c=t[+l.dataset.go];Lt(c[0],vM(...c)+"<p>\u76F4\u7EBF "+Math.round(dt(c[1]-i,c[2]-e))+" \u7C73\u3002\u5730\u9762\u6B65\u884C\u53EF\u81EA\u52A8\u8DDF\u8D70\uFF0C\u6309\u65B9\u5411\u952E\u8F6C\u52A8\u955C\u5934\u3002</p>",[["\u6807\u8BB0\u65B9\u5411",()=>Hr(...c)],["\u8DDF\u8D70\u81F3\u9644\u8FD1",()=>Hr(...c,!0)],["\u8857\u533A\u6863\u6848",()=>jo(Ri(c[1],c[2]))]])})}function jo(i){let e=Ti.places[i],t=e.routes[p.mask],n=[["A \u4E95\u5DF7\u5F00\u95E8","\u6DF1\u591C\u7A7F\u884C\u7F29\u77ED\u8DEF\u7A0B\uFF0C\u4E5F\u4F1A\u5E26\u6765\u566A\u58F0\u3002"],["B \u767D\u6C99\u6B65\u6865","\u7A7F\u8D8A\u539F\u672C\u79C1\u7528\u7684\u5CB8\u7EBF\uFF0C\u6539\u53D8\u4E24\u5CB8\u53EF\u8FBE\u6027\u3002"],["C \u4E07\u8BED\u66F4\u65B0","\u9646\u5C9A\u642C\u5165\u5E02\u573A\u65C1\uFF0C\u6708\u652F\u51FA\u589E\u52A0 130 C\u3002"]];ia(e.name+"  /  \u57CE\u5E02\u672D\u8BB0","<p>"+j1[i]+"</p><p>\u865A\u6784\u5B9E\u9A8C \xB7 \u539F\u89C4\u5212\u53F0\u8D26\uFF0C\u5E74\u4EE3 "+e.year+"\u3002\u5730\u5757 "+e.land+" \u33A1\u3000\u697C\u9762 "+e.gfa+" \u33A1\u3000\u8986\u76D6 "+e.bcr+"%\u3000\u5BB9\u79EF\u7387 "+e.far+"\u3000\u4F4F\u5B85 "+e.units+"\u3000\u5C97\u4F4D "+(e.jobs??"\u672A\u8BA1")+"\u3000\u8DDD\u897F\u57E0\u88C5\u5378\u53E3\uFF08\u76F4\u7EBF m\uFF09 "+e.truck+"</p><p>\u7AD9\u53E3 "+t.metro+" m\u3000\u8BCA\u6240 "+t.clinic+" m\u3000\u516C\u56ED "+t.park+" m</p><h3>\u653F\u7B56\u5B9E\u9A8C \xB7 \u53EF\u7EC4\u5408</h3>"+gr(n.map(([s],r)=>(p.mask&1<<r?"\u2713 ":"")+s),"policy")+"<p>"+n.map(([,s])=>s).join(" ")+"</p><h3>\u5341\u6237\u6708\u8D26 \xB7 C</h3><table><tr><th>\u6237</th><th>\u33A1</th><th>\u6536\u5165</th><th>\u79DF\u91D1</th><th>\u7ED3\u4F59</th><th>\u901A\u52E4 min</th></tr>"+ti.map(s=>{let r=s.versions[p.mask];return"<tr>"+[s.name,r.area,s.wage,r.rent,r.balance,r.minutes].map(o=>"<td>"+o+"</td>").join("")+"</tr>"}).join("")+'</table><p>\u7ED3\u4F59\u6263\u9664\u79DF\u91D1\u3001\u5FC5\u8981\u652F\u51FA\u548C\u4EA4\u901A\u3002\u5B9E\u9A8C\u4F1A\u6309\u5DEE\u989D\u8C03\u6574\u94B1\u5305\uFF0C\u4FDD\u7559\u4E2A\u4EBA\u6D88\u8D39\u3002</p><h3>1935 \u2192 1985 \u2192 2026</h3><p>\u6C34\u8FD0\u548C\u7EBA\u7EC7\u50AC\u751F\u5DE5\u4EBA\u8857\u5DF7\uFF0C\u5317\u4FA7\u677F\u697C\u548C\u5B66\u6821\u968F\u4EBA\u53E3\u589E\u957F\u3002\u6E2F\u53E3\u9010\u6B65\u8F6C\u5411\u5546\u52A1\uFF0C\u4ED3\u5E93\u548C\u4F4E\u79DF\u5DE5\u4F4D\u9762\u4E34\u66F4\u65B0\u3002X \u67E5\u770B\u5730\u4E0A\u5730\u4E0B\u5256\u9762\u3002</p><div class="tiles">'+Ti.places.map((s,r)=>'<button data-place="'+r+'">'+s.name+"</button>").join("")+"</div>"),xr("policy",s=>{if(Xe||p.inRoom||Dt||p.layer||se(p.z-83)<16||Cn({x:-139,z:-39})<4)return Lt("\u8BF7\u5148\u8D70\u5230\u5730\u9762\u5B89\u5168\u5904","\u8FC7\u6865\u3001\u4E58\u8F66\u3001\u5165\u5BA4\u548C\u95E8\u4E0B\u4E0D\u80FD\u5207\u6362\u3002");let r=p.mask;p.mask^=1<<s,ig(),Jr(),ti.forEach((o,a)=>p.wallet[a]+=o.versions[p.mask].balance-o.versions[r].balance),Bn=!1,di=!0,an(),jo(i)}),Fn.querySelectorAll("[data-place]").forEach(s=>s.onclick=()=>jo(+s.dataset.place)),Fn.scrollTop=0,nt("openFauna")&&(nt("openFauna").onclick=Zr)}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
