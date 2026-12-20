(()=>{var n0=0,Mu=1,i0=2;var pr=1,s0=2,io=3,js=0,ai=1,ls=2,mr=0,so=1,Su=2,bu=3,wu=4,r0=5;var gr=100,o0=101,a0=102,l0=103,c0=104,h0=200,u0=201,f0=202,d0=203,Tu=204,Eu=205,p0=206,m0=207,g0=208,x0=209,_0=210,y0=211,v0=212,M0=213,S0=214,Tl=0,El=1,Al=2,Vr=3,Rl=4,Cl=5,Il=6,Pl=7,hc=0,b0=1,w0=2,cs=0,Au=1,Ru=2,Cu=3,Iu=4,Pu=5,Lu=6,Du=7;var Nu=300,xr=301,ro=302,uc=303,fc=304,Ll=1e3,es=1001,Dl=1002,On=1003,T0=1004;var ba=1005;var si=1006,dc=1007;var Cs=1008;var hi=1009,Uu=1010,Fu=1011,oo=1012,pc=1013,Xi=1014,Ci=1015,qi=1016,mc=1017,gc=1018,_r=1020,Ou=35902,Bu=35899,zu=1021,ku=1022,Yi=1023,ws=1026,Is=1027,xc=1028,_c=1029,$s=1030,yc=1031;var vc=1033,wa=33776,Ta=33777,Ea=33778,Aa=33779,Mc=35840,Sc=35841,bc=35842,wc=35843,Tc=36196,Ec=37492,Ac=37496,Rc=37488,Cc=37489,Ra=37490,Ic=37491,Pc=37808,Lc=37809,Dc=37810,Nc=37811,Uc=37812,Fc=37813,Oc=37814,Bc=37815,zc=37816,kc=37817,Gc=37818,Vc=37819,Hc=37820,Wc=37821,Xc=36492,qc=36494,Yc=36495,Zc=36283,Jc=36284,Ca=36285,Kc=36286;var Vo=2300,Nl=2301,bl=2302,cu=2303,hu=2400,uu=2401,fu=2402;var E0=3200;var jc=0,A0=1,Ps="",ii="srgb",Ho="srgb-linear",Wo="linear",Ht="srgb";var wl=7680;var R0=519,C0=512,I0=513,P0=514,Gu=515,L0=516,D0=517,Vu=518,Hu=519,N0=35044,Wu=35048;var Xu="300 es",Ai=2e3,Hr=2001;function $m(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Qm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function U0(){let i=Xo("canvas");return i.style.display="block",i}var Md={},Wr=null;function qu(...i){let e="THREE."+i.shift();Wr?Wr("log",e,...i):console.log(e,...i)}function F0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function st(...i){i=F0(i);let e="THREE."+i.shift();if(Wr)Wr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ct(...i){i=F0(i);let e="THREE."+i.shift();if(Wr)Wr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function zo(...i){let e=i.join(" ");e in Md||(Md[e]=!0,st(...i))}function O0(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var B0={[Tl]:Tl,[Al]:Il,[Rl]:Rl,[Vr]:Cl,[El]:El,[Il]:Al,[Pl]:Pl,[Cl]:Vr},ts=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Oh=Math.PI/180,Ul=180/Math.PI;function ao(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]+"-"+Jn[e&255]+Jn[e>>8&255]+"-"+Jn[e>>16&15|64]+Jn[e>>24&255]+"-"+Jn[t&63|128]+Jn[t>>8&255]+"-"+Jn[t>>16&255]+Jn[t>>24&255]+Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]).toLowerCase()}function Et(i,e,t){return Math.max(e,Math.min(t,i))}function e1(i,e){return(i%e+e)%e}function Bh(i,e,t){return(1-t)*i+t*e}function z0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function t1(i,e){if(e.constructor===Float32Array)return i;let t=Yu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function n1(i,e){if(e.constructor===Float32Array)return i;let t=Yu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ae=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ns=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],p=r[o+2],_=r[o+3];if(u!==_||c!==f||l!==d||h!==p){let m=c*f+l*d+h*p+u*_;m<0&&(f=-f,d=-d,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),M=Math.sin(y);g=Math.sin(g*y)/M,a=Math.sin(a*y)/M,c=c*g+f*a,l=l*g+d*a,h=h*g+p*a,u=u*g+_*a}else{c=c*g+f*a,l=l*g+d*a,h=h*g+p*a,u=u*g+_*a;let y=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=y,l*=y,h*=y,u*=y}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return e[t]=a*p+h*u+c*d-l*f,e[t+1]=c*p+h*f+l*u-a*d,e[t+2]=l*p+h*d+a*f-c*u,e[t+3]=h*p-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u+f*d*p;break;case"YZX":this._x=f*h*u+l*d*p,this._y=l*d*u+f*h*p,this._z=l*h*p-f*d*u,this._w=l*h*u-f*d*p;break;case"XZY":this._x=f*h*u-l*d*p,this._y=l*d*u-f*h*p,this._z=l*h*p+f*d*u,this._w=l*h*u+f*d*p;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-t;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zh.copy(this).projectOnVector(e),this.sub(zh)}reflect(e){return this.sub(zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zh=new z,Sd=new ns,ht=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],_=s[0],m=s[3],g=s[6],y=s[1],M=s[4],S=s[7],A=s[2],E=s[5],v=s[8];return r[0]=o*_+a*y+c*A,r[3]=o*m+a*M+c*E,r[6]=o*g+a*S+c*v,r[1]=l*_+h*y+u*A,r[4]=l*m+h*M+u*E,r[7]=l*g+h*S+u*v,r[2]=f*_+d*y+p*A,r[5]=f*m+d*M+p*E,r[8]=f*g+d*S+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,p=t*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=u*_,e[1]=(s*l-h*n)*_,e[2]=(a*n-s*o)*_,e[3]=f*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=d*_,e[7]=(n*c-l*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return zo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kh.makeScale(e,t)),this}rotate(e){return zo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kh.makeRotation(-e)),this}translate(e,t){return zo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},kh=new ht,bd=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wd=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i1(){let i={enabled:!0,workingColorSpace:Ho,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ht&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ht&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ps?Wo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ho]:{primaries:e,whitePoint:n,transfer:Wo,toXYZ:bd,fromXYZ:wd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ii},outputColorSpaceConfig:{drawingBufferColorSpace:ii}},[ii]:{primaries:e,whitePoint:n,transfer:Ht,toXYZ:bd,fromXYZ:wd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ii}}}),i}var Pt=i1();function bs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ar,Fl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ar===void 0&&(Ar=Xo("canvas")),Ar.width=e.width,Ar.height=e.height;let s=Ar.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ar}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=bs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(bs(t[n]/255)*255):t[n]=bs(t[n]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},s1=0,Xr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=ao(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gh(s[o].image)):r.push(Gh(s[o]))}else r=Gh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Gh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}var r1=0,Vh=new z,ri=class i extends ts{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=es,s=es,r=si,o=Cs,a=Yi,c=hi,l=i.DEFAULT_ANISOTROPY,h=Ps){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r1++}),this.uuid=ao(),this.name="",this.source=new Xr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vh).x}get height(){return this.source.getSize(Vh).y}get depth(){return this.source.getSize(Vh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Nu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ll:e.x=e.x-Math.floor(e.x);break;case es:e.x=e.x<0?0:1;break;case Dl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ll:e.y=e.y-Math.floor(e.y);break;case es:e.y=e.y<0?0:1;break;case Dl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ri.DEFAULT_IMAGE=null;ri.DEFAULT_MAPPING=Nu;ri.DEFAULT_ANISOTROPY=1;var on=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],p=c[9],_=c[2],m=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(l+1)/2,S=(d+1)/2,A=(g+1)/2,E=(h+f)/4,v=(u+_)/4,T=(p+m)/4;return M>S&&M>A?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=v/n):S>A?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=E/s,r=T/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=v/r,s=T/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Et(this.x,e.x,t.x),this.y=Et(this.y,e.y,t.y),this.z=Et(this.z,e.z,t.z),this.w=Et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Et(this.x,e,t),this.y=Et(this.y,e,t),this.z=Et(this.z,e,t),this.w=Et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ol=class extends ts{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new on(0,0,e,t),this.scissorTest=!1,this.viewport=new on(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ri({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends Ol{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},qo=class extends ri{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bl=class extends ri{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=On,this.minFilter=On,this.wrapR=es,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ut=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,c,l,h,u,f,d,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,h,u,f,d,p,_,m)}set(e,t,n,s,r,o,a,c,l,h,u,f,d,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Rr.setFromMatrixColumn(e,0).length(),r=1/Rr.setFromMatrixColumn(e,1).length(),o=1/Rr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,d=o*u,p=a*h,_=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+p*l,t[5]=f-_*l,t[9]=-a*c,t[2]=_-f*l,t[6]=p+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,p=l*h,_=l*u;t[0]=f+_*a,t[4]=p*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-p,t[6]=_+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,p=l*h,_=l*u;t[0]=f-_*a,t[4]=-o*u,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,p=a*h,_=a*u;t[0]=c*h,t[4]=p*l-d,t[8]=f*l+_,t[1]=c*u,t[5]=_*l+f,t[9]=d*l-p,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*h,t[4]=_-f*u,t[8]=p*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+p,t[10]=f-_*u}else if(e.order==="XZY"){let f=o*c,d=o*l,p=a*c,_=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+_,t[5]=o*h,t[9]=d*u-p,t[2]=p*u-d,t[6]=a*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(o1,e,a1)}lookAt(e,t,n){let s=this.elements;return gi.subVectors(e,t),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),Vs.crossVectors(n,gi),Vs.lengthSq()===0&&(Math.abs(n.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),Vs.crossVectors(n,gi)),Vs.normalize(),$a.crossVectors(gi,Vs),s[0]=Vs.x,s[4]=$a.x,s[8]=gi.x,s[1]=Vs.y,s[5]=$a.y,s[9]=gi.y,s[2]=Vs.z,s[6]=$a.z,s[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],_=n[6],m=n[10],g=n[14],y=n[3],M=n[7],S=n[11],A=n[15],E=s[0],v=s[4],T=s[8],U=s[12],P=s[1],R=s[5],O=s[9],X=s[13],D=s[2],k=s[6],K=s[10],W=s[14],he=s[3],j=s[7],re=s[11],le=s[15];return r[0]=o*E+a*P+c*D+l*he,r[4]=o*v+a*R+c*k+l*j,r[8]=o*T+a*O+c*K+l*re,r[12]=o*U+a*X+c*W+l*le,r[1]=h*E+u*P+f*D+d*he,r[5]=h*v+u*R+f*k+d*j,r[9]=h*T+u*O+f*K+d*re,r[13]=h*U+u*X+f*W+d*le,r[2]=p*E+_*P+m*D+g*he,r[6]=p*v+_*R+m*k+g*j,r[10]=p*T+_*O+m*K+g*re,r[14]=p*U+_*X+m*W+g*le,r[3]=y*E+M*P+S*D+A*he,r[7]=y*v+M*R+S*k+A*j,r[11]=y*T+M*O+S*K+A*re,r[15]=y*U+M*X+S*W+A*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],p=e[3],_=e[7],m=e[11],g=e[15],y=c*d-l*f,M=a*d-l*u,S=a*f-c*u,A=o*d-l*h,E=o*f-c*h,v=o*u-a*h;return t*(_*y-m*M+g*S)-n*(p*y-m*A+g*E)+s*(p*M-_*A+g*v)-r*(p*S-_*E+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],c=e[2],l=e[6],h=e[10];return t*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],p=e[12],_=e[13],m=e[14],g=e[15],y=t*a-n*o,M=t*c-s*o,S=t*l-r*o,A=n*c-s*a,E=n*l-r*a,v=s*l-r*c,T=h*_-u*p,U=h*m-f*p,P=h*g-d*p,R=u*m-f*_,O=u*g-d*_,X=f*g-d*m,D=y*X-M*O+S*R+A*P-E*U+v*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/D;return e[0]=(a*X-c*O+l*R)*k,e[1]=(s*O-n*X-r*R)*k,e[2]=(_*v-m*E+g*A)*k,e[3]=(f*E-u*v-d*A)*k,e[4]=(c*P-o*X-l*U)*k,e[5]=(t*X-s*P+r*U)*k,e[6]=(m*S-p*v-g*M)*k,e[7]=(h*v-f*S+d*M)*k,e[8]=(o*O-a*P+l*T)*k,e[9]=(n*P-t*O-r*T)*k,e[10]=(p*E-_*S+g*y)*k,e[11]=(u*S-h*E-d*y)*k,e[12]=(a*U-o*R-c*T)*k,e[13]=(t*R-n*U+s*T)*k,e[14]=(_*M-p*A-m*y)*k,e[15]=(h*A-u*M+f*y)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,p=r*u,_=o*h,m=o*u,g=a*u,y=c*l,M=c*h,S=c*u,A=n.x,E=n.y,v=n.z;return s[0]=(1-(_+g))*A,s[1]=(d+S)*A,s[2]=(p-M)*A,s[3]=0,s[4]=(d-S)*E,s[5]=(1-(f+g))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(p+M)*v,s[9]=(m-y)*v,s[10]=(1-(f+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Rr.set(s[0],s[1],s[2]).length(),a=Rr.set(s[4],s[5],s[6]).length(),c=Rr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Gi.copy(this);let l=1/o,h=1/a,u=1/c;return Gi.elements[0]*=l,Gi.elements[1]*=l,Gi.elements[2]*=l,Gi.elements[4]*=h,Gi.elements[5]*=h,Gi.elements[6]*=h,Gi.elements[8]*=u,Gi.elements[9]*=u,Gi.elements[10]*=u,t.setFromRotationMatrix(Gi),n.x=o,n.y=a,n.z=c,this}makePerspective(e,t,n,s,r,o,a=Ai,c=!1){let l=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),p,_;if(c)p=r/(o-r),_=o*r/(o-r);else if(a===Ai)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Hr)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Ai,c=!1){let l=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),p,_;if(c)p=1/(o-r),_=o/(o-r);else if(a===Ai)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Hr)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Rr=new z,Gi=new Ut,o1=new z(0,0,0),a1=new z(1,1,1),Vs=new z,$a=new z,gi=new z,Td=new Ut,Ed=new ns,Ts=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Et(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Td,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ed.setFromEuler(this),this.setFromQuaternion(Ed,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ts.DEFAULT_ORDER="XYZ";var Yo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},l1=0,Ad=new z,Cr=new ns,xs=new Ut,Qa=new z,Po=new z,c1=new z,h1=new ns,Rd=new z(1,0,0),Cd=new z(0,1,0),Id=new z(0,0,1),Pd={type:"added"},u1={type:"removed"},Ir={type:"childadded",child:null},Hh={type:"childremoved",child:null},Hn=class i extends ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=ao(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new z,t=new Ts,n=new ns,s=new z(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ut},normalMatrix:{value:new ht}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.multiply(Cr),this}rotateOnWorldAxis(e,t){return Cr.setFromAxisAngle(e,t),this.quaternion.premultiply(Cr),this}rotateX(e){return this.rotateOnAxis(Rd,e)}rotateY(e){return this.rotateOnAxis(Cd,e)}rotateZ(e){return this.rotateOnAxis(Id,e)}translateOnAxis(e,t){return Ad.copy(e).applyQuaternion(this.quaternion),this.position.add(Ad.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Rd,e)}translateY(e){return this.translateOnAxis(Cd,e)}translateZ(e){return this.translateOnAxis(Id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Qa.copy(e):Qa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Po.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xs.lookAt(Po,Qa,this.up):xs.lookAt(Qa,Po,this.up),this.quaternion.setFromRotationMatrix(xs),s&&(xs.extractRotation(s.matrixWorld),Cr.setFromRotationMatrix(xs),this.quaternion.premultiply(Cr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pd),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null):ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(u1),Hh.child=e,this.dispatchEvent(Hh),Hh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xs.multiply(e.parent.matrixWorld)),e.applyMatrix4(xs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pd),Ir.child=e,this.dispatchEvent(Ir),Ir.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,e,c1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Po,h1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Hn.DEFAULT_UP=new z(0,1,0);Hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ss=class extends Hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},f1={type:"move"},qr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ss,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ss,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ss,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(l,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;l.inputState.pinching&&f>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(f1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ss;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},k0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hs={h:0,s:0,l:0},el={h:0,s:0,l:0};function Wh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var mt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ii){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Pt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Pt.workingColorSpace){if(e=e1(e,1),t=Et(t,0,1),n=Et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Wh(o,r,e+1/3),this.g=Wh(o,r,e),this.b=Wh(o,r,e-1/3)}return Pt.colorSpaceToWorking(this,s),this}setStyle(e,t=ii){function n(r){r!==void 0&&parseFloat(r)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ii){let n=k0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}copyLinearToSRGB(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ii){return Pt.workingToColorSpace(Kn.copy(this),e),Math.round(Et(Kn.r*255,0,255))*65536+Math.round(Et(Kn.g*255,0,255))*256+Math.round(Et(Kn.b*255,0,255))}getHexString(e=ii){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(Kn.copy(this),t);let n=Kn.r,s=Kn.g,r=Kn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(Kn.copy(this),t),e.r=Kn.r,e.g=Kn.g,e.b=Kn.b,e}getStyle(e=ii){Pt.workingToColorSpace(Kn.copy(this),e);let t=Kn.r,n=Kn.g,s=Kn.b;return e!==ii?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Hs),this.setHSL(Hs.h+e,Hs.s+t,Hs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Hs),e.getHSL(el);let n=Bh(Hs.h,el.h,t),s=Bh(Hs.s,el.s,t),r=Bh(Hs.l,el.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kn=new mt;mt.NAMES=k0;var Zo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new mt(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Jo=class extends Hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ts,this.environmentIntensity=1,this.environmentRotation=new Ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vi=new z,_s=new z,Xh=new z,ys=new z,Pr=new z,Lr=new z,Ld=new z,qh=new z,Yh=new z,Zh=new z,Jh=new on,Kh=new on,jh=new on,Ys=class i{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Vi.subVectors(e,t),s.cross(Vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Vi.subVectors(s,t),_s.subVectors(n,t),Xh.subVectors(e,t);let o=Vi.dot(Vi),a=Vi.dot(_s),c=Vi.dot(Xh),l=_s.dot(_s),h=_s.dot(Xh),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,p=(o*h-a*c)*f;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ys)===null?!1:ys.x>=0&&ys.y>=0&&ys.x+ys.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,ys)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ys.x),c.addScaledVector(o,ys.y),c.addScaledVector(a,ys.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Jh.setScalar(0),Kh.setScalar(0),jh.setScalar(0),Jh.fromBufferAttribute(e,t),Kh.fromBufferAttribute(e,n),jh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Jh,r.x),o.addScaledVector(Kh,r.y),o.addScaledVector(jh,r.z),o}static isFrontFacing(e,t,n,s){return Vi.subVectors(n,t),_s.subVectors(e,t),Vi.cross(_s).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vi.subVectors(this.c,this.b),_s.subVectors(this.a,this.b),Vi.cross(_s).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Pr.subVectors(s,n),Lr.subVectors(r,n),qh.subVectors(e,n);let c=Pr.dot(qh),l=Lr.dot(qh);if(c<=0&&l<=0)return t.copy(n);Yh.subVectors(e,s);let h=Pr.dot(Yh),u=Lr.dot(Yh);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),t.copy(n).addScaledVector(Pr,o);Zh.subVectors(e,r);let d=Pr.dot(Zh),p=Lr.dot(Zh);if(p>=0&&d<=p)return t.copy(r);let _=d*l-c*p;if(_<=0&&l>=0&&p<=0)return a=l/(l-p),t.copy(n).addScaledVector(Lr,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Ld.subVectors(r,s),a=(u-h)/(u-h+(d-p)),t.copy(s).addScaledVector(Ld,a);let g=1/(m+_+f);return o=_*g,a=f*g,t.copy(n).addScaledVector(Pr,o).addScaledVector(Lr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},is=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Hi):Hi.fromBufferAttribute(r,o),Hi.applyMatrix4(e.matrixWorld),this.expandByPoint(Hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),tl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),tl.copy(n.boundingBox)),tl.applyMatrix4(e.matrixWorld),this.union(tl)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Hi),Hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Lo),nl.subVectors(this.max,Lo),Dr.subVectors(e.a,Lo),Nr.subVectors(e.b,Lo),Ur.subVectors(e.c,Lo),Ws.subVectors(Nr,Dr),Xs.subVectors(Ur,Nr),lr.subVectors(Dr,Ur);let t=[0,-Ws.z,Ws.y,0,-Xs.z,Xs.y,0,-lr.z,lr.y,Ws.z,0,-Ws.x,Xs.z,0,-Xs.x,lr.z,0,-lr.x,-Ws.y,Ws.x,0,-Xs.y,Xs.x,0,-lr.y,lr.x,0];return!$h(t,Dr,Nr,Ur,nl)||(t=[1,0,0,0,1,0,0,0,1],!$h(t,Dr,Nr,Ur,nl))?!1:(il.crossVectors(Ws,Xs),t=[il.x,il.y,il.z],$h(t,Dr,Nr,Ur,nl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},vs=[new z,new z,new z,new z,new z,new z,new z,new z],Hi=new z,tl=new is,Dr=new z,Nr=new z,Ur=new z,Ws=new z,Xs=new z,lr=new z,Lo=new z,nl=new z,il=new z,cr=new z;function $h(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){cr.fromArray(i,r);let a=s.x*Math.abs(cr.x)+s.y*Math.abs(cr.y)+s.z*Math.abs(cr.z),c=e.dot(cr),l=t.dot(cr),h=n.dot(cr);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var En=new z,sl=new Ae,d1=0,yi=class extends ts{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=N0,this.updateRanges=[],this.gpuType=Ci,this.version=0,this._normalizationScale=e!==void 0?Yu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sl.fromBufferAttribute(this,t),sl.applyMatrix3(e),this.setXY(t,sl.x,sl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix3(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):t1(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):n1(e,this.array)}};var Ko=class extends yi{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var jo=class extends yi{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Wt=class extends yi{constructor(e,t,n){super(new Float32Array(e),t,n)}},p1=new is,Do=new z,Qh=new z,Wi=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):p1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Do.subVectors(e,this.center);let t=Do.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Do,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Do.copy(e.center).add(Qh)),this.expandByPoint(Do.copy(e.center).sub(Qh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},m1=0,Ei=new Ut,eu=new Hn,Fr=new z,xi=new is,No=new is,Fn=new z,Wn=class i extends ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=ao(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($m(e)?jo:Ko)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ei.makeRotationFromQuaternion(e),this.applyMatrix4(Ei),this}rotateX(e){return Ei.makeRotationX(e),this.applyMatrix4(Ei),this}rotateY(e){return Ei.makeRotationY(e),this.applyMatrix4(Ei),this}rotateZ(e){return Ei.makeRotationZ(e),this.applyMatrix4(Ei),this}translate(e,t,n){return Ei.makeTranslation(e,t,n),this.applyMatrix4(Ei),this}scale(e,t,n){return Ei.makeScale(e,t,n),this.applyMatrix4(Ei),this}lookAt(e){return eu.lookAt(e),eu.updateMatrix(),this.applyMatrix4(eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fr).negate(),this.translate(Fr.x,Fr.y,Fr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];xi.setFromBufferAttribute(r),this.morphTargetsRelative?(Fn.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(Fn),Fn.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(Fn)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(e){let n=this.boundingSphere.center;if(xi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];No.setFromBufferAttribute(a),this.morphTargetsRelative?(Fn.addVectors(xi.min,No.min),xi.expandByPoint(Fn),Fn.addVectors(xi.max,No.max),xi.expandByPoint(Fn)):(xi.expandByPoint(No.min),xi.expandByPoint(No.max))}xi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Fn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Fn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Fn.fromBufferAttribute(a,l),c&&(Fr.fromBufferAttribute(e,l),Fn.add(Fr)),s=Math.max(s,n.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new yi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let U=0;U<n.count;U++)a[U]=new z,c[U]=new z;let h=new z,u=new z,f=new z,d=new Ae,p=new Ae,_=new Ae,m=new z,g=new z;function y(U,P,R){l[U]=l[P]=l[R]=1,h.fromBufferAttribute(n,U),u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,R),d.fromBufferAttribute(r,U),p.fromBufferAttribute(r,P),_.fromBufferAttribute(r,R),u.sub(h),f.sub(h),p.sub(d),_.sub(d);let O=1/(p.x*_.y-_.x*p.y);isFinite(O)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(O),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(O),a[U].add(m),a[P].add(m),a[R].add(m),c[U].add(g),c[P].add(g),c[R].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let U=0,P=M.length;U<P;++U){let R=M[U],O=R.start,X=R.count;for(let D=O,k=O+X;D<k;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let S=new z,A=new z,E=new z,v=new z;function T(U){E.fromBufferAttribute(s,U),v.copy(E);let P=a[U];S.copy(P),S.sub(E.multiplyScalar(E.dot(P))).normalize(),A.crossVectors(v,P);let O=A.dot(c[U])<0?-1:1;o.setXYZW(U,S.x,S.y,S.z,O)}for(let U=0,P=n.count;U<P;++U)l[U]&&T(U);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new yi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new z,r=new z,o=new z,a=new z,c=new z,l=new z,h=new z,u=new z;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Fn.fromBufferAttribute(e,t),Fn.normalize(),e.setXYZ(t,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,p=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?d=c[_]*a.data.stride+a.offset:d=c[_]*h;for(let g=0;g<h;g++)f[p++]=l[d++]}return new yi(f,h,u)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var tu=new z,g1=new z,x1=new ht,_i=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=tu.subVectors(n,t).cross(g1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(tu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||x1.getNormalMatrix(e),s=this.coplanarPoint(tu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_1=0,Es=class extends ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=ao(),this.name="",this.type="Material",this.blending=so,this.side=js,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tu,this.blendDst=Eu,this.blendEquation=gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=R0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wl,this.stencilZFail=wl,this.stencilZPass=wl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){st(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new _i().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ms=new z,nu=new z,rl=new z,ol=new z,$o=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ms)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ms.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ms.copy(this.origin).addScaledVector(this.direction,t),Ms.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){nu.copy(e).add(t).multiplyScalar(.5),rl.copy(t).sub(e).normalize(),ol.copy(this.origin).sub(nu);let r=e.distanceTo(t)*.5,o=-this.direction.dot(rl),a=ol.dot(this.direction),c=-ol.dot(rl),l=ol.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*c-a,f=o*a-c,p=r*h,u>=0)if(f>=-p)if(f<=p){let _=1/h;u*=_,f*=_,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=p?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nu).addScaledVector(rl,f),d}intersectSphere(e,t){if(e.radius<0)return null;Ms.subVectors(e.center,this.origin);let n=Ms.dot(this.direction),s=Ms.dot(Ms)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ms)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=n.x-o.x,y=n.y-o.y,M=n.z-o.z,S=Math.abs(c),A=Math.abs(l),E=Math.abs(h),v,T,U,P,R,O,X,D,k,K,W,he;if(S>=A&&S>=E?(U=c,O=u,k=p,he=g,c>=0?(v=l,T=h,P=f,R=d,X=_,D=m,K=y,W=M):(v=h,T=l,P=d,R=f,X=m,D=_,K=M,W=y)):A>=E?(U=l,O=f,k=_,he=y,l>=0?(v=h,T=c,P=d,R=u,X=m,D=p,K=M,W=g):(v=c,T=h,P=u,R=d,X=p,D=m,K=g,W=M)):(U=h,O=d,k=m,he=M,h>=0?(v=c,T=l,P=u,R=f,X=p,D=_,K=g,W=y):(v=l,T=c,P=f,R=u,X=_,D=p,K=y,W=g)),U===0)return null;let j=v/U,re=T/U,le=1/U,Ie=P-j*O,Ye=R-re*O,$=X-j*k,Ee=D-re*k,Ge=K-j*he,tt=W-re*he,Pe=Ge*Ee-tt*$,nt=Ie*tt-Ye*Ge,ln=$*Ye-Ee*Ie;if(s){if(Pe<0||nt<0||ln<0)return null}else if((Pe<0||nt<0||ln<0)&&(Pe>0||nt>0||ln>0))return null;let rt=Pe+nt+ln;if(rt===0)return null;let Mt=le*(Pe*O+nt*k+ln*he);return(rt>0?Mt<0:Mt>0)?null:this.at(Mt/rt,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ss=class extends Es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ts,this.combine=hc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Dd=new Ut,hr=new $o,al=new Wi,Nd=new z,ll=new z,cl=new z,hl=new z,iu=new z,ul=new z,Ud=new z,fl=new z,jn=class extends Hn{constructor(e=new Wn,t=new ss){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ul.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(iu.fromBufferAttribute(u,e),o?ul.addScaledVector(iu,h):ul.addScaledVector(iu.sub(t),h))}t.add(ul)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(r),hr.copy(e.ray).recast(e.near),!(al.containsPoint(hr.origin)===!1&&(hr.intersectSphere(al,Nd)===null||hr.origin.distanceToSquared(Nd)>(e.far-e.near)**2))&&(Dd.copy(r).invert(),hr.copy(e.ray).applyMatrix4(Dd),!(n.boundingBox!==null&&hr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hr)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,A=M;S<A;S+=3){let E=a.getX(S),v=a.getX(S+1),T=a.getX(S+2);s=dl(this,g,e,n,l,h,u,E,v,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let y=a.getX(m),M=a.getX(m+1),S=a.getX(m+2);s=dl(this,o,e,n,l,h,u,y,M,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),M=Math.min(c.count,Math.min(m.start+m.count,d.start+d.count));for(let S=y,A=M;S<A;S+=3){let E=S,v=S+1,T=S+2;s=dl(this,g,e,n,l,h,u,E,v,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let m=p,g=_;m<g;m+=3){let y=m,M=m+1,S=m+2;s=dl(this,o,e,n,l,h,u,y,M,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function y1(i,e,t,n,s,r,o,a){let c;if(e.side===ai?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===js,a),c===null)return null;fl.copy(a),fl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(fl);return l<t.near||l>t.far?null:{distance:l,point:fl.clone(),object:i}}function dl(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,ll),i.getVertexPosition(c,cl),i.getVertexPosition(l,hl);let h=y1(i,e,t,n,ll,cl,hl,Ud);if(h){let u=new z;Ys.getBarycoord(Ud,ll,cl,hl,u),s&&(h.uv=Ys.getInterpolatedAttribute(s,a,c,l,u,new Ae)),r&&(h.uv1=Ys.getInterpolatedAttribute(r,a,c,l,u,new Ae)),o&&(h.normal=Ys.getInterpolatedAttribute(o,a,c,l,u,new z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new z,materialIndex:0};Ys.getNormal(ll,cl,hl,f.normal),h.face=f,h.barycoord=u}return h}var Qo=class extends ri{constructor(e=null,t=1,n=1,s,r,o,a,c,l=On,h=On,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ea=class extends yi{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Or=new Ut,Fd=new Ut,pl=[],Od=new is,v1=new Ut,Uo=new jn,Fo=new Wi,Yr=class extends jn{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ea(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,v1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new is),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Or),Od.copy(e.boundingBox).applyMatrix4(Or),this.boundingBox.union(Od)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Or),Fo.copy(e.boundingSphere).applyMatrix4(Or),this.boundingSphere.union(Fo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Uo.geometry=this.geometry,Uo.material=this.material,Uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fo.copy(this.boundingSphere),Fo.applyMatrix4(n),e.ray.intersectsSphere(Fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Or),Fd.multiplyMatrices(n,Or),Uo.matrixWorld=Fd,Uo.raycast(e,pl);for(let o=0,a=pl.length;o<a;o++){let c=pl[o];c.instanceId=r,c.object=this,t.push(c)}pl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ea(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Qo(new Float32Array(s*this.count),s,this.count,xc,Ci));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ur=new Wi,M1=new Ae(.5,.5),ml=new z,rs=class{constructor(e=new _i,t=new _i,n=new _i,s=new _i,r=new _i,o=new _i){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ai,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],_=r[9],m=r[10],g=r[11],y=r[12],M=r[13],S=r[14],A=r[15];if(s[0].setComponents(l-o,d-h,g-p,A-y).normalize(),s[1].setComponents(l+o,d+h,g+p,A+y).normalize(),s[2].setComponents(l+a,d+u,g+_,A+M).normalize(),s[3].setComponents(l-a,d-u,g-_,A-M).normalize(),n)s[4].setComponents(c,f,m,S).normalize(),s[5].setComponents(l-c,d-f,g-m,A-S).normalize();else if(s[4].setComponents(l-c,d-f,g-m,A-S).normalize(),t===Ai)s[5].setComponents(l+c,d+f,g+m,A+S).normalize();else if(t===Hr)s[5].setComponents(c,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){ur.center.set(0,0,0);let t=M1.distanceTo(e.center);return ur.radius=.7071067811865476+t,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ml.x=s.normal.x>0?e.max.x:e.min.x,ml.y=s.normal.y>0?e.max.y:e.min.y,ml.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ml)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bd=new Ut,zl=class i{constructor(){this.coordinateSystem=Ai,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Bd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new rs),n[s].setFromProjectionMatrix(Bd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new rs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Zr=class extends Es{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},kl=new z,Gl=new z,zd=new Ut,Oo=new $o,gl=new Wi,su=new z,kd=new z,Vl=class extends Hn{constructor(e=new Wn,t=new Zr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)kl.fromBufferAttribute(t,s-1),Gl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=kl.distanceTo(Gl);e.setAttribute("lineDistance",new Wt(n,1))}else st("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gl.copy(n.boundingSphere),gl.applyMatrix4(s),gl.radius+=r,e.ray.intersectsSphere(gl)===!1)return;zd.copy(s).invert(),Oo.copy(e.ray).applyMatrix4(zd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=l){let g=h.getX(_),y=h.getX(_+1),M=xl(this,e,Oo,c,g,y,_);M&&t.push(M)}if(this.isLineLoop){let _=h.getX(p-1),m=h.getX(d),g=xl(this,e,Oo,c,_,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=d,m=p-1;_<m;_+=l){let g=xl(this,e,Oo,c,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=xl(this,e,Oo,c,p-1,d,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xl(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(kl.fromBufferAttribute(a,s),Gl.fromBufferAttribute(a,r),t.distanceSqToSegment(kl,Gl,su,kd)>n)return;su.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(su);if(!(l<e.near||l>e.far))return{distance:l,point:kd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Gd=new z,Vd=new z,ta=class extends Vl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Gd.fromBufferAttribute(t,s),Vd.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Gd.distanceTo(Vd);e.setAttribute("lineDistance",new Wt(n,1))}else st("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var na=class extends ri{constructor(e=[],t=xr,n,s,r,o,a,c,l,h){super(e,t,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ia=class extends ri{constructor(e,t,n,s,r,o,a,c,l){super(e,t,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var As=class extends ri{constructor(e,t,n=Xi,s,r,o,a=On,c=On,l,h=ws,u=1){if(h!==ws&&h!==Is)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sa=class extends As{constructor(e,t=Xi,n=xr,s,r,o=On,a=On,c,l=ws){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ra=class extends ri{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},os=class i extends Wn{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2));function p(_,m,g,y,M,S,A,E,v,T,U){let P=S/v,R=A/T,O=S/2,X=A/2,D=E/2,k=v+1,K=T+1,W=0,he=0,j=new z;for(let re=0;re<K;re++){let le=re*R-X;for(let Ie=0;Ie<k;Ie++){let Ye=Ie*P-O;j[_]=Ye*y,j[m]=le*M,j[g]=D,l.push(j.x,j.y,j.z),j[_]=0,j[m]=0,j[g]=E>0?1:-1,h.push(j.x,j.y,j.z),u.push(Ie/v),u.push(1-re/T),W+=1}}for(let re=0;re<T;re++)for(let le=0;le<v;le++){let Ie=f+le+k*re,Ye=f+le+k*(re+1),$=f+(le+1)+k*(re+1),Ee=f+(le+1)+k*re;c.push(Ie,Ye,Ee),c.push(Ye,$,Ee),he+=6}a.addGroup(d,he,U),d+=he,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Jr=class i extends Wn{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,_=[],m=n/2,g=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Wt(u,3)),this.setAttribute("normal",new Wt(f,3)),this.setAttribute("uv",new Wt(d,2));function y(){let S=new z,A=new z,E=0,v=(t-e)/n;for(let T=0;T<=r;T++){let U=[],P=T/r,R=P*(t-e)+e;for(let O=0;O<=s;O++){let X=O/s,D=X*c+a,k=Math.sin(D),K=Math.cos(D);A.x=R*k,A.y=-P*n+m,A.z=R*K,u.push(A.x,A.y,A.z),S.set(k,v,K).normalize(),f.push(S.x,S.y,S.z),d.push(X,1-P),U.push(p++)}_.push(U)}for(let T=0;T<s;T++)for(let U=0;U<r;U++){let P=_[U][T],R=_[U+1][T],O=_[U+1][T+1],X=_[U][T+1];(e>0||U!==0)&&(h.push(P,R,X),E+=3),(t>0||U!==r-1)&&(h.push(R,O,X),E+=3)}l.addGroup(g,E,0),g+=E}function M(S){let A=p,E=new Ae,v=new z,T=0,U=S===!0?e:t,P=S===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*P,0),f.push(0,P,0),d.push(.5,.5),p++;let R=p;for(let O=0;O<=s;O++){let D=O/s*c+a,k=Math.cos(D),K=Math.sin(D);v.x=U*K,v.y=m*P,v.z=U*k,u.push(v.x,v.y,v.z),f.push(0,P,0),E.x=k*.5+.5,E.y=K*.5*P+.5,d.push(E.x,E.y),p++}for(let O=0;O<s;O++){let X=A+O,D=R+O;S===!0?h.push(D,D+1,X):h.push(D+1,D,X),T+=3}l.addGroup(g,T,S===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Hl=class i extends Wn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let M=new z,S=new z,A=new z;for(let E=0;E<t.length;E+=3)d(t[E+0],M),d(t[E+1],S),d(t[E+2],A),c(M,S,A,y)}function c(y,M,S,A){let E=A+1,v=[];for(let T=0;T<=E;T++){v[T]=[];let U=y.clone().lerp(S,T/E),P=M.clone().lerp(S,T/E),R=E-T;for(let O=0;O<=R;O++)O===0&&T===E?v[T][O]=U:v[T][O]=U.clone().lerp(P,O/R)}for(let T=0;T<E;T++)for(let U=0;U<2*(E-T)-1;U++){let P=Math.floor(U/2);U%2===0?(f(v[T][P+1]),f(v[T+1][P]),f(v[T][P])):(f(v[T][P+1]),f(v[T+1][P+1]),f(v[T+1][P]))}}function l(y){let M=new z;for(let S=0;S<r.length;S+=3)M.x=r[S+0],M.y=r[S+1],M.z=r[S+2],M.normalize().multiplyScalar(y),r[S+0]=M.x,r[S+1]=M.y,r[S+2]=M.z}function h(){let y=new z;for(let M=0;M<r.length;M+=3){y.x=r[M+0],y.y=r[M+1],y.z=r[M+2];let S=m(y)/2/Math.PI+.5,A=g(y)/Math.PI+.5;o.push(S,1-A)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let M=o[y+0],S=o[y+2],A=o[y+4],E=Math.max(M,S,A),v=Math.min(M,S,A);E>.9&&v<.1&&(M<.2&&(o[y+0]+=1),S<.2&&(o[y+2]+=1),A<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function d(y,M){let S=y*3;M.x=e[S+0],M.y=e[S+1],M.z=e[S+2]}function p(){let y=new z,M=new z,S=new z,A=new z,E=new Ae,v=new Ae,T=new Ae;for(let U=0,P=0;U<r.length;U+=9,P+=6){y.set(r[U+0],r[U+1],r[U+2]),M.set(r[U+3],r[U+4],r[U+5]),S.set(r[U+6],r[U+7],r[U+8]),E.set(o[P+0],o[P+1]),v.set(o[P+2],o[P+3]),T.set(o[P+4],o[P+5]),A.copy(y).add(M).add(S).divideScalar(3);let R=m(A);_(E,P+0,y,R),_(v,P+2,M,R),_(T,P+4,S,R)}}function _(y,M,S,A){A<0&&y.x===1&&(o[M]=y.x-1),S.x===0&&S.z===0&&(o[M]=A/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){st("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=t||(o.isVector2?new Ae:new z);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,s=[],r=[],o=[],a=new z,c=new Ut;for(let d=0;d<=e;d++){let p=d/e;s[d]=this.getTangentAt(p,new z)}r[0]=new z,o[0]=new z;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Et(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Et(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Kr=class extends vi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wl=class extends Kr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Zu(){let i=0,e=0,t=0,n=0;function s(r,o,a,c){i=r,e=a,t=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Hd=new z,Wd=new z,ru=new Zu,ou=new Zu,au=new Zu,Xl=class extends vi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new z){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Wd.subVectors(s[0],s[1]).add(s[0]),l=Wd);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Hd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),ru.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,p,_,m),ou.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,p,_,m),au.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(ru.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),ou.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),au.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(ru.calc(c),ou.calc(c),au.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new z().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Xd(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,c=i*a;return(2*t-2*n+r+o)*c+(-3*t+3*n-2*r-o)*a+r*i+t}function S1(i,e){let t=1-i;return t*t*e}function b1(i,e){return 2*(1-i)*i*e}function w1(i,e){return i*i*e}function ko(i,e,t,n){return S1(i,e)+b1(i,t)+w1(i,n)}function T1(i,e){let t=1-i;return t*t*t*e}function E1(i,e){let t=1-i;return 3*t*t*i*e}function A1(i,e){return 3*(1-i)*i*i*e}function R1(i,e){return i*i*i*e}function Go(i,e,t,n,s){return T1(i,e)+E1(i,t)+A1(i,n)+R1(i,s)}var oa=class extends vi{constructor(e=new Ae,t=new Ae,n=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Go(e,s.x,r.x,o.x,a.x),Go(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ql=class extends vi{constructor(e=new z,t=new z,n=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Go(e,s.x,r.x,o.x,a.x),Go(e,s.y,r.y,o.y,a.y),Go(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},aa=class extends vi{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yl=class extends vi{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},la=class extends vi{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ko(e,s.x,r.x,o.x),ko(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zl=class extends vi{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ko(e,s.x,r.x,o.x),ko(e,s.y,r.y,o.y),ko(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ca=class extends vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Xd(a,c.x,l.x,h.x,u.x),Xd(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}},du=Object.freeze({__proto__:null,ArcCurve:Wl,CatmullRomCurve3:Xl,CubicBezierCurve:oa,CubicBezierCurve3:ql,EllipseCurve:Kr,LineCurve:aa,LineCurve3:Yl,QuadraticBezierCurve:la,QuadraticBezierCurve3:Zl,SplineCurve:ca}),Jl=class extends vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new du[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new du[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ha=class extends Jl{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new aa(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new la(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new oa(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s),new Ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ca(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,s,r,o,a,c),this}absellipse(e,t,n,s,r,o,a,c){let l=new Kr(e,t,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},jr=class extends ha{constructor(e){super(e),this.uuid=ao(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ha().fromJSON(s))}return this}};function C1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=G0(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=N1(i,e,r,t)),i.length>80*t){a=i[0],c=i[1];let h=a,u=c;for(let f=t;f<s;f+=t){let d=i[f],p=i[f+1];d<a&&(a=d),p<c&&(c=p),d>h&&(h=d),p>u&&(u=p)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ua(r,o,t,a,c,l,0),o}function G0(i,e,t,n,s){let r;if(s===X1(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=qd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=qd(o/n|0,i[o],i[o+1],r);return r&&$r(r,r.next)&&(da(r),r=r.next),r}function dr(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&($r(t,t.next)||_n(t.prev,t,t.next)===0)){if(da(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ua(i,e,t,n,s,r,o){if(!i)return;!o&&r&&z1(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?P1(i,n,s,r):I1(i)){e.push(c.i,i.i,l.i),da(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=L1(dr(i),e),ua(i,e,t,n,s,r,2)):o===2&&D1(i,e,t,n,s,r):ua(dr(i),e,t,n,s,r,1);break}}}function I1(i){let e=i.prev,t=i,n=i.next;if(_n(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Bo(s,a,r,c,o,l,p.x,p.y)&&_n(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function P1(i,e,t,n){let s=i.prev,r=i,o=i.next;if(_n(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),p=Math.min(h,u,f),_=Math.max(a,c,l),m=Math.max(h,u,f),g=pu(d,p,e,t,n),y=pu(_,m,e,t,n),M=i.prevZ,S=i.nextZ;for(;M&&M.z>=g&&S&&S.z<=y;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Bo(a,h,c,u,l,f,M.x,M.y)&&_n(M.prev,M,M.next)>=0||(M=M.prevZ,S.x>=d&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&Bo(a,h,c,u,l,f,S.x,S.y)&&_n(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=_&&M.y>=p&&M.y<=m&&M!==s&&M!==o&&Bo(a,h,c,u,l,f,M.x,M.y)&&_n(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;S&&S.z<=y;){if(S.x>=d&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&Bo(a,h,c,u,l,f,S.x,S.y)&&_n(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function L1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!$r(n,s)&&H0(n,t,t.next,s)&&fa(n,s)&&fa(s,n)&&(e.push(n.i,t.i,s.i),da(t),da(t.next),t=i=s),t=t.next}while(t!==i);return dr(t)}function D1(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&V1(o,a)){let c=W0(o,a);o=dr(o,o.next),c=dr(c,c.next),ua(o,e,t,n,s,r,0),ua(c,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function N1(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,c=r<o-1?e[r+1]*n:i.length,l=G0(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push(G1(l))}s.sort(U1);for(let r=0;r<s.length;r++)t=F1(s[r],t);return t}function U1(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function F1(i,e){let t=O1(i,e);if(!t)return e;let n=W0(t,i);return dr(n,n.next),dr(t,t.next)}function O1(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if($r(i,t))return t;do{if($r(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=c&&n!==t.x&&V0(s<l?n:r,s,c,l,s<l?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);fa(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&B1(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function B1(i,e){return _n(i.prev,i,e.prev)<0&&_n(e.next,i,i.next)<0}function z1(i,e,t,n){let s=i;do s.z===0&&(s.z=pu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,k1(s)}function k1(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function pu(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function G1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function V0(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Bo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&V0(i,e,t,n,s,r,o,a)}function V1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!H1(i,e)&&(fa(i,e)&&fa(e,i)&&W1(i,e)&&(_n(i.prev,i,e.prev)||_n(i,e.prev,e))||$r(i,e)&&_n(i.prev,i,i.next)>0&&_n(e.prev,e,e.next)>0)}function _n(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function $r(i,e){return i.x===e.x&&i.y===e.y}function H0(i,e,t,n){let s=yl(_n(i,e,t)),r=yl(_n(i,e,n)),o=yl(_n(t,n,i)),a=yl(_n(t,n,e));return!!(s!==r&&o!==a||s===0&&_l(i,t,e)||r===0&&_l(i,n,e)||o===0&&_l(t,i,n)||a===0&&_l(t,e,n))}function _l(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function yl(i){return i>0?1:i<0?-1:0}function H1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&H0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function fa(i,e){return _n(i.prev,i,i.next)<0?_n(i,e,i.next)>=0&&_n(i,i.prev,e)>=0:_n(i,e,i.prev)<0||_n(i,i.next,e)<0}function W1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function W0(i,e){let t=mu(i.i,i.x,i.y),n=mu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function qd(i,e,t,n){let s=mu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function da(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function mu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function X1(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var gu=class{static triangulate(e,t,n=2){return C1(e,t,n)}},fr=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Yd(e),Zd(n,e);let o=e.length;t.forEach(Yd);for(let c=0;c<t.length;c++)s.push(o),o+=t[c].length,Zd(n,t[c]);let a=gu.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Yd(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Zd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var pa=class i extends Wn{constructor(e=new jr([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Wt(s,3)),this.setAttribute("uv",new Wt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:q1,M,S=!1,A,E,v,T;if(g){M=g.getSpacedPoints(h),S=!0,f=!1;let oe=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,oe),E=new z,v=new z,T=new z}f||(m=0,d=0,p=0,_=0);let U=a.extractPoints(l),P=U.shape,R=U.holes;if(!fr.isClockWise(P)){P=P.reverse();for(let oe=0,ye=R.length;oe<ye;oe++){let ge=R[oe];fr.isClockWise(ge)&&(R[oe]=ge.reverse())}}function X(oe){let ge=10000000000000001e-36,ze=oe[0];for(let Re=1;Re<=oe.length;Re++){let pt=Re%oe.length,Ze=oe[pt],Tt=Ze.x-ze.x,Rt=Ze.y-ze.y,zt=Tt*Tt+Rt*Rt,B=Math.max(Math.abs(Ze.x),Math.abs(Ze.y),Math.abs(ze.x),Math.abs(ze.y)),wn=ge*B*B;if(zt<=wn){oe.splice(pt,1),Re--;continue}ze=Ze}}X(P),R.forEach(X);let D=R.length,k=P;for(let oe=0;oe<D;oe++){let ye=R[oe];P=P.concat(ye)}function K(oe,ye,ge){return ye||ct("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(ye,ge)}let W=P.length;function he(oe,ye,ge){let ze,Re,pt,Ze=oe.x-ye.x,Tt=oe.y-ye.y,Rt=ge.x-oe.x,zt=ge.y-oe.y,B=Ze*Ze+Tt*Tt,wn=Ze*zt-Tt*Rt;if(Math.abs(wn)>Number.EPSILON){let bt=Math.sqrt(B),Qt=Math.sqrt(Rt*Rt+zt*zt),be=ye.x-Tt/bt,Mn=ye.y+Ze/bt,it=ge.x-zt/Qt,ut=ge.y+Rt/Qt,C=((it-be)*zt-(ut-Mn)*Rt)/(Ze*zt-Tt*Rt);ze=be+Ze*C-oe.x,Re=Mn+Tt*C-oe.y;let b=ze*ze+Re*Re;if(b<=2)return new Ae(ze,Re);pt=Math.sqrt(b/2)}else{let bt=!1;Ze>Number.EPSILON?Rt>Number.EPSILON&&(bt=!0):Ze<-Number.EPSILON?Rt<-Number.EPSILON&&(bt=!0):Math.sign(Tt)===Math.sign(zt)&&(bt=!0),bt?(ze=-Tt,Re=Ze,pt=Math.sqrt(B)):(ze=Ze,Re=Tt,pt=Math.sqrt(B/2))}return new Ae(ze/pt,Re/pt)}let j=[];for(let oe=0,ye=k.length,ge=ye-1,ze=oe+1;oe<ye;oe++,ge++,ze++)ge===ye&&(ge=0),ze===ye&&(ze=0),j[oe]=he(k[oe],k[ge],k[ze]);let re=[],le,Ie=j.concat();for(let oe=0,ye=D;oe<ye;oe++){let ge=R[oe];le=[];for(let ze=0,Re=ge.length,pt=Re-1,Ze=ze+1;ze<Re;ze++,pt++,Ze++)pt===Re&&(pt=0),Ze===Re&&(Ze=0),le[ze]=he(ge[ze],ge[pt],ge[Ze]);re.push(le),Ie=Ie.concat(le)}let Ye;if(m===0)Ye=fr.triangulateShape(k,R);else{let oe=[],ye=[];for(let ge=0;ge<m;ge++){let ze=ge/m,Re=d*Math.cos(ze*Math.PI/2),pt=p*Math.sin(ze*Math.PI/2)+_;for(let Ze=0,Tt=k.length;Ze<Tt;Ze++){let Rt=K(k[Ze],j[Ze],pt);nt(Rt.x,Rt.y,-Re),ze===0&&oe.push(Rt)}for(let Ze=0,Tt=D;Ze<Tt;Ze++){let Rt=R[Ze];le=re[Ze];let zt=[];for(let B=0,wn=Rt.length;B<wn;B++){let bt=K(Rt[B],le[B],pt);nt(bt.x,bt.y,-Re),ze===0&&zt.push(bt)}ze===0&&ye.push(zt)}}Ye=fr.triangulateShape(oe,ye)}let $=Ye.length,Ee=p+_;for(let oe=0;oe<W;oe++){let ye=f?K(P[oe],Ie[oe],Ee):P[oe];S?(v.copy(A.normals[0]).multiplyScalar(ye.x),E.copy(A.binormals[0]).multiplyScalar(ye.y),T.copy(M[0]).add(v).add(E),nt(T.x,T.y,T.z)):nt(ye.x,ye.y,0)}for(let oe=1;oe<=h;oe++)for(let ye=0;ye<W;ye++){let ge=f?K(P[ye],Ie[ye],Ee):P[ye];S?(v.copy(A.normals[oe]).multiplyScalar(ge.x),E.copy(A.binormals[oe]).multiplyScalar(ge.y),T.copy(M[oe]).add(v).add(E),nt(T.x,T.y,T.z)):nt(ge.x,ge.y,u/h*oe)}for(let oe=m-1;oe>=0;oe--){let ye=oe/m,ge=d*Math.cos(ye*Math.PI/2),ze=p*Math.sin(ye*Math.PI/2)+_;for(let Re=0,pt=k.length;Re<pt;Re++){let Ze=K(k[Re],j[Re],ze);nt(Ze.x,Ze.y,u+ge)}for(let Re=0,pt=R.length;Re<pt;Re++){let Ze=R[Re];le=re[Re];for(let Tt=0,Rt=Ze.length;Tt<Rt;Tt++){let zt=K(Ze[Tt],le[Tt],ze);S?nt(zt.x,zt.y+M[h-1].y,M[h-1].x+ge):nt(zt.x,zt.y,u+ge)}}}Ge(),tt();function Ge(){let oe=s.length/3;if(f){let ye=0,ge=W*ye;for(let ze=0;ze<$;ze++){let Re=Ye[ze];ln(Re[2]+ge,Re[1]+ge,Re[0]+ge)}ye=h+m*2,ge=W*ye;for(let ze=0;ze<$;ze++){let Re=Ye[ze];ln(Re[0]+ge,Re[1]+ge,Re[2]+ge)}}else{for(let ye=0;ye<$;ye++){let ge=Ye[ye];ln(ge[2],ge[1],ge[0])}for(let ye=0;ye<$;ye++){let ge=Ye[ye];ln(ge[0]+W*h,ge[1]+W*h,ge[2]+W*h)}}n.addGroup(oe,s.length/3-oe,0)}function tt(){let oe=s.length/3,ye=0;Pe(k,ye),ye+=k.length;for(let ge=0,ze=R.length;ge<ze;ge++){let Re=R[ge];Pe(Re,ye),ye+=Re.length}n.addGroup(oe,s.length/3-oe,1)}function Pe(oe,ye){let ge=oe.length;for(;--ge>=0;){let ze=ge,Re=ge-1;Re<0&&(Re=oe.length-1);for(let pt=0,Ze=h+m*2;pt<Ze;pt++){let Tt=W*pt,Rt=W*(pt+1),zt=ye+ze+Tt,B=ye+Re+Tt,wn=ye+Re+Rt,bt=ye+ze+Rt;rt(zt,B,wn,bt)}}}function nt(oe,ye,ge){c.push(oe),c.push(ye),c.push(ge)}function ln(oe,ye,ge){Mt(oe),Mt(ye),Mt(ge);let ze=s.length/3,Re=y.generateTopUV(n,s,ze-3,ze-2,ze-1);wt(Re[0]),wt(Re[1]),wt(Re[2])}function rt(oe,ye,ge,ze){Mt(oe),Mt(ye),Mt(ze),Mt(ye),Mt(ge),Mt(ze);let Re=s.length/3,pt=y.generateSideWallUV(n,s,Re-6,Re-3,Re-2,Re-1);wt(pt[0]),wt(pt[1]),wt(pt[3]),wt(pt[1]),wt(pt[2]),wt(pt[3])}function Mt(oe){s.push(c[oe*3+0]),s.push(c[oe*3+1]),s.push(c[oe*3+2])}function wt(oe){r.push(oe.x),r.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Y1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new du[s.type]().fromJSON(s)),new i(n,e.options)}},q1={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[s*3],h=e[s*3+1];return[new Ae(r,o),new Ae(a,c),new Ae(l,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],p=e[s*3+2],_=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Ae(o,1-c),new Ae(l,1-u),new Ae(f,1-p),new Ae(_,1-g)]:[new Ae(a,1-c),new Ae(h,1-u),new Ae(d,1-p),new Ae(m,1-g)]}};function Y1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ma=class i extends Hl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var as=class i extends Wn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=e/a,f=t/c,d=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let y=g*f-o;for(let M=0;M<l;M++){let S=M*u-r;p.push(S,-y,0),_.push(0,0,1),m.push(M/a),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let y=0;y<a;y++){let M=y+l*g,S=y+l*(g+1),A=y+1+l*(g+1),E=y+1+l*g;d.push(M,S,E),d.push(S,A,E)}this.setIndex(d),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Rs=class i extends Wn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new z,f=new z,d=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let y=[],M=g/n,S=o+M*a,A=e*Math.cos(S),E=Math.sqrt(e*e-A*A),v=0;g===0&&o===0?v=.5/t:g===n&&c===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){let U=T/t,P=s+U*r;u.x=-E*Math.cos(P),u.y=A,u.z=E*Math.sin(P),p.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(U+v,1-M),y.push(l++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let M=h[g][y+1],S=h[g][y],A=h[g+1][y],E=h[g+1][y+1];(g!==0||o>0)&&d.push(M,S,E),(g!==n-1||c<Math.PI)&&d.push(S,A,E)}this.setIndex(d),this.setAttribute("position",new Wt(p,3)),this.setAttribute("normal",new Wt(_,3)),this.setAttribute("uv",new Wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Qr=class i extends Wn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new z,d=new z,p=new z;for(let _=0;_<=n;_++){let m=o+_/n*a;for(let g=0;g<=s;g++){let y=g/s*r;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),l.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,M=(s+1)*(_-1)+m,S=(s+1)*_+m;c.push(g,y,S),c.push(y,M,S)}this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function yr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Jd(s))s.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Jd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function $n(i){let e={};for(let t=0;t<i.length;t++){let n=yr(i[t]);for(let s in n)e[s]=n[s]}return e}function Jd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Z1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ju(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}var X0={clone:yr,merge:$n},J1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,K1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ri=class extends Es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=J1,this.fragmentShader=K1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yr(e.uniforms),this.uniformsGroups=Z1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new mt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new z().fromArray(s.value);break;case"v4":this.uniforms[n].value=new on().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ut().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Kl=class extends Ri{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ga=class extends Es{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jc,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ts,this.combine=hc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},jl=class extends Es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=E0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$l=class extends Es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Br(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function vl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Zs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];e:{t:{let o;n:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break t}o=t.length;break n}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ql=class extends Zs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hu,endingEnd:hu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case uu:r=e,a=2*t-n;break;case fu:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case uu:o=e,c=2*n-t;break;case fu:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,g=-f*m+2*f*_-f*p,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,M=(-1-d)*m+(1.5+d)*_+.5*p,S=d*m-d*_;for(let A=0;A!==a;++A)r[A]=g*o[h+A]+y*o[l+A]+M*o[c+A]+S*o[u+A];return r}},ec=class extends Zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},tc=class extends Zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},nc=class extends Zs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),_=1-p;for(let m=0;m!==a;++m)r[m]=o[l+m]*_+o[c+m]*p;return r}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let _=o[l+p],m=o[c+p],g=d*f+p*2,y=u[g],M=u[g+1],S=e*f+p*2,A=h[S],E=h[S+1],v=$1(n,t,y,A,s);r[p]=q0(v,_,M,E,m)}return r}};function q0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function j1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function $1(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=q0(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let c=j1(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Mi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Br(t,this.TimeBufferType),this.values=Br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Br(e.times,Array),values:Br(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),vl(e.settings)&&(n.settings={inTangents:Br(e.settings.inTangents,Array),outTangents:Br(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ec(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new nc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Vo:t=this.InterpolantFactoryMethodDiscrete;break;case Nl:t=this.InterpolantFactoryMethodLinear;break;case bl:t=this.InterpolantFactoryMethodSmooth;break;case cu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return st("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vo;case this.InterpolantFactoryMethodLinear:return Nl;case this.InterpolantFactoryMethodSmooth:return bl;case this.InterpolantFactoryMethodBezier:return cu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;vl(this.settings)&&(Kd(this.settings.inTangents,e),Kd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;vl(this.settings)&&(jd(this.settings.inTangents,e),jd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ct("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){ct("KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){ct("KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Qm(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ct("KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bl,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let _=t[u+p];if(_!==t[f+p]||_!==t[d+p]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,vl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function jd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Mi.prototype.ValueTypeName="";Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=Nl;var Js=class extends Mi{constructor(e,t,n){super(e,t,n)}};Js.prototype.ValueTypeName="bool";Js.prototype.ValueBufferType=Array;Js.prototype.DefaultInterpolation=Vo;Js.prototype.InterpolantFactoryMethodLinear=void 0;Js.prototype.InterpolantFactoryMethodSmooth=void 0;var ic=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}};ic.prototype.ValueTypeName="color";var sc=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}};sc.prototype.ValueTypeName="number";var rc=class extends Zs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let h=l+a;l!==h;l+=4)ns.slerpFlat(r,0,o,l-a,o,l,c);return r}},xa=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new rc(this.times,this.values,this.getValueSize(),e)}};xa.prototype.ValueTypeName="quaternion";xa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends Mi{constructor(e,t,n){super(e,t,n)}};Ks.prototype.ValueTypeName="string";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=Vo;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var oc=class extends Mi{constructor(e,t,n,s){super(e,t,n,s)}};oc.prototype.ValueTypeName="vector";var ac=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],p=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Y0=new ac,lc=class{constructor(e){this.manager=e!==void 0?e:Y0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};lc.DEFAULT_MATERIAL_NAME="__DEFAULT";var eo=class extends Hn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},_a=class extends eo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},lu=new Ut,$d=new z,Qd=new z,ya=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=hi,this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$d.setFromMatrixPosition(e.matrixWorld),t.position.copy($d),Qd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Qd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){lu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(lu,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Hr||e.reversedDepth?t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),t.multiply(lu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ml=new z,Sl=new ns,Qi=new z,va=class extends Hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ml,Sl,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ml,Sl,Qi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ml,Sl,Qi),Qi.x===1&&Qi.y===1&&Qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ml,Sl,Qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},qs=new z,e0=new Ae,t0=new Ae,Vn=class extends va{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ul*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Oh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ul*2*Math.atan(Math.tan(Oh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qs.x,qs.y).multiplyScalar(-e/qs.z),qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qs.x,qs.y).multiplyScalar(-e/qs.z)}getViewSize(e,t){return this.getViewBounds(e,e0,t0),t.subVectors(t0,e0)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Oh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var xu=class extends ya{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0}},Ma=class extends eo{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new xu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Sa=class extends va{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_u=class extends ya{constructor(){super(new Sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},to=class extends eo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Hn.DEFAULT_UP),this.updateMatrix(),this.target=new Hn,this.shadow=new _u}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var zr=-90,kr=1,no=class extends Hn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Vn(zr,kr,e,t);s.layers=this.layers,this.add(s);let r=new Vn(zr,kr,e,t);r.layers=this.layers,this.add(r);let o=new Vn(zr,kr,e,t);o.layers=this.layers,this.add(o);let a=new Vn(zr,kr,e,t);a.layers=this.layers,this.add(a);let c=new Vn(zr,kr,e,t);c.layers=this.layers,this.add(c);let l=new Vn(zr,kr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},cc=class extends Vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ku="\\[\\]\\.:\\/",Q1=new RegExp("["+Ku+"]","g"),ju="[^"+Ku+"]",eg="[^"+Ku.replace("\\.","")+"]",tg=/((?:WC+[\/:])*)/.source.replace("WC",ju),ng=/(WCOD+)?/.source.replace("WCOD",eg),ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ju),sg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ju),rg=new RegExp("^"+tg+ng+ig+sg+"$"),og=["material","materials","bones","map"],yu=class{constructor(e,t,n){let s=n||cn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},cn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Q1,"")}static parseTrackName(e){let t=rg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);og.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){st("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;ct("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cn.Composite=yu;cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};cn.prototype.GetterByBindingType=[cn.prototype._getValue_direct,cn.prototype._getValue_array,cn.prototype._getValue_arrayElement,cn.prototype._getValue_toArray];cn.prototype.SetterByBindingTypeAndVersioning=[[cn.prototype._setValue_direct,cn.prototype._setValue_direct_setNeedsUpdate,cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_array,cn.prototype._setValue_array_setNeedsUpdate,cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_arrayElement,cn.prototype._setValue_arrayElement_setNeedsUpdate,cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_fromArray,cn.prototype._setValue_fromArray_setNeedsUpdate,cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var VM=new Float32Array(1);var vu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function $u(i,e,t,n){let s=ag(n);switch(t){case zu:return i*e;case xc:return i*e/s.components*s.byteLength;case _c:return i*e/s.components*s.byteLength;case $s:return i*e*2/s.components*s.byteLength;case yc:return i*e*2/s.components*s.byteLength;case ku:return i*e*3/s.components*s.byteLength;case Yi:return i*e*4/s.components*s.byteLength;case vc:return i*e*4/s.components*s.byteLength;case wa:case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ea:case Aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Sc:case wc:return Math.max(i,16)*Math.max(e,8)/4;case Mc:case bc:return Math.max(i,8)*Math.max(e,8)/2;case Tc:case Ec:case Rc:case Cc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ac:case Ra:case Ic:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Lc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Dc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Nc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Uc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Fc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Oc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Bc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case zc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case kc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Gc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Hc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Wc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Xc:case qc:case Yc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Zc:case Jc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ca:case Kc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ag(i){switch(i){case hi:case Uu:return{byteLength:1,components:1};case oo:case Fu:case qi:return{byteLength:2,components:1};case mc:case gc:return{byteLength:2,components:4};case Xi:case pc:case Ci:return{byteLength:4,components:1};case Ou:case Bu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function mp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function cg(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],_=u[d];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let _=u[d];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ug=`#ifdef USE_ALPHAHASH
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
#endif`,fg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gg=`#ifdef USE_AOMAP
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
#endif`,xg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_g=`#ifdef USE_BATCHING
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
#endif`,yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bg=`#ifdef USE_IRIDESCENCE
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
#endif`,wg=`#ifdef USE_BUMPMAP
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
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dg=`#define PI 3.141592653589793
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
} // validated`,Ng=`vec3 transformedNormal = objectNormal;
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
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zg="gl_FragColor = linearToOutputTexel( gl_FragColor );",kg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gg=`#ifdef USE_ENVMAP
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
#endif`,Vg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Wg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xg=`#ifdef USE_ENVMAP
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
#endif`,qg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kg=`#ifdef USE_GRADIENTMAP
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
}`,jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$g=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ex=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tx=`#ifdef USE_ENVMAP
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
#endif`,nx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ox=`PhysicalMaterial material;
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
#endif`,ax=`uniform sampler2D dfgLUT;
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
}`,lx=`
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
#endif`,cx=`#if defined( RE_IndirectDiffuse )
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
#endif`,hx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ux=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_x=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yx=`#if defined( USE_POINTS_UV )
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
#endif`,vx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bx=`#if defined( USE_MORPHCOLORS )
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
#endif`,wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ex=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ax=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Px=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lx=`#ifdef USE_NORMALMAP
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
#endif`,Dx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ux=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zx=`float getShadowMask() {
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
}`,Jx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kx=`#ifdef USE_SKINNING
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
#endif`,jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$x=`#ifdef USE_SKINNING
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
#endif`,Qx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,e_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,t_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i_=`#ifdef USE_TRANSMISSION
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
#endif`,s_=`#ifdef USE_TRANSMISSION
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
#endif`,r_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h_=`uniform sampler2D t2D;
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
}`,u_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f_=`uniform float backgroundBlurriness;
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
}`,d_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m_=`#include <common>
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
}`,g_=`#if DEPTH_PACKING == 3200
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
}`,x_=`#define DISTANCE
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
}`,__=`#define DISTANCE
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
}`,y_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,v_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M_=`uniform float scale;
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
}`,S_=`uniform vec3 diffuse;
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
}`,b_=`#include <common>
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
}`,w_=`uniform vec3 diffuse;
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
}`,T_=`#define LAMBERT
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
}`,E_=`#define LAMBERT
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
}`,R_=`#define MATCAP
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
}`,C_=`#define NORMAL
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
}`,I_=`#define NORMAL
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
}`,P_=`#define PHONG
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
}`,L_=`#define PHONG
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
}`,D_=`#define STANDARD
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
}`,U_=`#define TOON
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
}`,F_=`#define TOON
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
}`,O_=`uniform float size;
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
}`,B_=`uniform vec3 diffuse;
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
}`,z_=`#include <common>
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
}`,k_=`uniform vec3 color;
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
}`,G_=`uniform float rotation;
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
}`,V_=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:hg,alphahash_pars_fragment:ug,alphamap_fragment:fg,alphamap_pars_fragment:dg,alphatest_fragment:pg,alphatest_pars_fragment:mg,aomap_fragment:gg,aomap_pars_fragment:xg,batching_pars_vertex:_g,batching_vertex:yg,begin_vertex:vg,beginnormal_vertex:Mg,bsdfs:Sg,iridescence_fragment:bg,bumpmap_pars_fragment:wg,clipping_planes_fragment:Tg,clipping_planes_pars_fragment:Eg,clipping_planes_pars_vertex:Ag,clipping_planes_vertex:Rg,color_fragment:Cg,color_pars_fragment:Ig,color_pars_vertex:Pg,color_vertex:Lg,common:Dg,defaultnormal_vertex:Ng,displacementmap_pars_vertex:Ug,displacementmap_vertex:Fg,emissivemap_fragment:Og,emissivemap_pars_fragment:Bg,colorspace_fragment:zg,colorspace_pars_fragment:kg,envmap_fragment:Gg,envmap_common_pars_fragment:Vg,envmap_pars_fragment:Hg,envmap_pars_vertex:Wg,envmap_physical_pars_fragment:tx,envmap_vertex:Xg,fog_vertex:qg,fog_pars_vertex:Yg,fog_fragment:Zg,fog_pars_fragment:Jg,gradientmap_pars_fragment:Kg,lightmap_pars_fragment:jg,lights_lambert_fragment:$g,lights_lambert_pars_fragment:Qg,lights_pars_begin:ex,lights_toon_fragment:nx,lights_toon_pars_fragment:ix,lights_phong_fragment:sx,lights_phong_pars_fragment:rx,lights_physical_fragment:ox,lights_physical_pars_fragment:ax,lights_fragment_begin:lx,lights_fragment_maps:cx,lights_fragment_end:hx,lightprobes_pars_fragment:ux,logdepthbuf_fragment:fx,logdepthbuf_pars_fragment:dx,logdepthbuf_pars_vertex:px,logdepthbuf_vertex:mx,map_fragment:gx,map_pars_fragment:xx,map_particle_fragment:_x,map_particle_pars_fragment:yx,metalnessmap_fragment:vx,metalnessmap_pars_fragment:Mx,morphinstance_vertex:Sx,morphcolor_vertex:bx,morphnormal_vertex:wx,morphtarget_pars_vertex:Tx,morphtarget_vertex:Ex,normal_fragment_begin:Ax,normal_fragment_maps:Rx,normal_pars_fragment:Cx,normal_pars_vertex:Ix,normal_vertex:Px,normalmap_pars_fragment:Lx,clearcoat_normal_fragment_begin:Dx,clearcoat_normal_fragment_maps:Nx,clearcoat_pars_fragment:Ux,iridescence_pars_fragment:Fx,opaque_fragment:Ox,packing:Bx,premultiplied_alpha_fragment:zx,project_vertex:kx,dithering_fragment:Gx,dithering_pars_fragment:Vx,roughnessmap_fragment:Hx,roughnessmap_pars_fragment:Wx,shadowmap_pars_fragment:Xx,shadowmap_pars_vertex:qx,shadowmap_vertex:Yx,shadowmask_pars_fragment:Zx,skinbase_vertex:Jx,skinning_pars_vertex:Kx,skinning_vertex:jx,skinnormal_vertex:$x,specularmap_fragment:Qx,specularmap_pars_fragment:e_,tonemapping_fragment:t_,tonemapping_pars_fragment:n_,transmission_fragment:i_,transmission_pars_fragment:s_,uv_pars_fragment:r_,uv_pars_vertex:o_,uv_vertex:a_,worldpos_vertex:l_,background_vert:c_,background_frag:h_,backgroundCube_vert:u_,backgroundCube_frag:f_,cube_vert:d_,cube_frag:p_,depth_vert:m_,depth_frag:g_,distance_vert:x_,distance_frag:__,equirect_vert:y_,equirect_frag:v_,linedashed_vert:M_,linedashed_frag:S_,meshbasic_vert:b_,meshbasic_frag:w_,meshlambert_vert:T_,meshlambert_frag:E_,meshmatcap_vert:A_,meshmatcap_frag:R_,meshnormal_vert:C_,meshnormal_frag:I_,meshphong_vert:P_,meshphong_frag:L_,meshphysical_vert:D_,meshphysical_frag:N_,meshtoon_vert:U_,meshtoon_frag:F_,points_vert:O_,points_frag:B_,shadow_vert:z_,shadow_frag:k_,sprite_vert:G_,sprite_frag:V_},De={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},us={basic:{uniforms:$n([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:$n([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:$n([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:$n([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:$n([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new mt(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:$n([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:$n([De.points,De.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:$n([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:$n([De.common,De.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:$n([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:$n([De.sprite,De.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:$n([De.common,De.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:$n([De.lights,De.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};us.physical={uniforms:$n([us.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var $c={r:0,b:0,g:0},H_=new Ut,gp=new ht;gp.set(-1,0,0,0,1,0,0,0,1);function W_(i,e,t,n,s,r){let o=new mt(0),a=s===!0?0:1,c,l,h=null,u=0,f=null;function d(y){let M=y.isScene===!0?y.background:null;if(M&&M.isTexture){let S=y.backgroundBlurriness>0;M=e.get(M,S)}return M}function p(y){let M=!1,S=d(y);S===null?m(o,a):S&&S.isColor&&(m(S,1),M=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(y,M){let S=d(M);S&&S.isCubeTexture?(l===void 0&&(l=new jn(new os(1,1,1),new Ri({name:"BackgroundCubeMaterial",uniforms:yr(us.backgroundCube.uniforms),vertexShader:us.backgroundCube.vertexShader,fragmentShader:us.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(A,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=S,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(H_.makeRotationFromEuler(M.backgroundRotation)).transpose(),S.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(gp),l.material.toneMapped=Pt.getTransfer(S.colorSpace)!==Ht,(h!==S||u!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=S,u=S.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new jn(new as(2,2),new Ri({name:"BackgroundMaterial",uniforms:yr(us.background.uniforms),vertexShader:us.background.vertexShader,fragmentShader:us.background.fragmentShader,side:js,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Pt.getTransfer(S.colorSpace)!==Ht,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||u!==S.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=S,u=S.version,f=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,M){y.getRGB($c,Ju(i)),t.buffers.color.setClear($c.r,$c.g,$c.b,M,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:_,dispose:g}}function X_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(R,O,X,D,k){let K=!1,W=u(R,D,X,O);r!==W&&(r=W,l(r.object)),K=d(R,D,X,k),K&&p(R,D,X,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(K||o)&&(o=!1,S(R,O,X,D),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function l(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function u(R,O,X,D){let k=D.wireframe===!0,K=n[O.id];K===void 0&&(K={},n[O.id]=K);let W=R.isInstancedMesh===!0?R.id:0,he=K[W];he===void 0&&(he={},K[W]=he);let j=he[X.id];j===void 0&&(j={},he[X.id]=j);let re=j[k];return re===void 0&&(re=f(c()),j[k]=re),re}function f(R){let O=[],X=[],D=[];for(let k=0;k<t;k++)O[k]=0,X[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:X,attributeDivisors:D,object:R,attributes:{},index:null}}function d(R,O,X,D){let k=r.attributes,K=O.attributes,W=0,he=X.getAttributes();for(let j in he)if(he[j].location>=0){let le=k[j],Ie=K[j];if(Ie===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(Ie=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(Ie=R.instanceColor)),le===void 0||le.attribute!==Ie||Ie&&le.data!==Ie.data)return!0;W++}return r.attributesNum!==W||r.index!==D}function p(R,O,X,D){let k={},K=O.attributes,W=0,he=X.getAttributes();for(let j in he)if(he[j].location>=0){let le=K[j];le===void 0&&(j==="instanceMatrix"&&R.instanceMatrix&&(le=R.instanceMatrix),j==="instanceColor"&&R.instanceColor&&(le=R.instanceColor));let Ie={};Ie.attribute=le,le&&le.data&&(Ie.data=le.data),k[j]=Ie,W++}r.attributes=k,r.attributesNum=W,r.index=D}function _(){let R=r.newAttributes;for(let O=0,X=R.length;O<X;O++)R[O]=0}function m(R){g(R,0)}function g(R,O){let X=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;X[R]=1,D[R]===0&&(i.enableVertexAttribArray(R),D[R]=1),k[R]!==O&&(i.vertexAttribDivisor(R,O),k[R]=O)}function y(){let R=r.newAttributes,O=r.enabledAttributes;for(let X=0,D=O.length;X<D;X++)O[X]!==R[X]&&(i.disableVertexAttribArray(X),O[X]=0)}function M(R,O,X,D,k,K,W){W===!0?i.vertexAttribIPointer(R,O,X,k,K):i.vertexAttribPointer(R,O,X,D,k,K)}function S(R,O,X,D){_();let k=D.attributes,K=X.getAttributes(),W=O.defaultAttributeValues;for(let he in K){let j=K[he];if(j.location>=0){let re=k[he];if(re===void 0&&(he==="instanceMatrix"&&R.instanceMatrix&&(re=R.instanceMatrix),he==="instanceColor"&&R.instanceColor&&(re=R.instanceColor)),re!==void 0){let le=re.normalized,Ie=re.itemSize,Ye=e.get(re);if(Ye===void 0)continue;let $=Ye.buffer,Ee=Ye.type,Ge=Ye.bytesPerElement,tt=Ee===i.INT||Ee===i.UNSIGNED_INT||re.gpuType===pc;if(re.isInterleavedBufferAttribute){let Pe=re.data,nt=Pe.isInterleavedBuffer===!0?Pe.stride:Pe.itemSize,ln=re.offset;if(Pe.isInstancedInterleavedBuffer||Pe.isInstancedBufferAttribute){for(let rt=0;rt<j.locationSize;rt++)g(j.location+rt,Pe.meshPerAttribute);R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let rt=0;rt<j.locationSize;rt++)m(j.location+rt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let rt=0;rt<j.locationSize;rt++)M(j.location+rt,Ie/j.locationSize,Ee,le,nt*Ge,(ln+Ie/j.locationSize*rt)*Ge,tt)}else{if(re.isInstancedBufferAttribute){for(let Pe=0;Pe<j.locationSize;Pe++)g(j.location+Pe,re.meshPerAttribute);R.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Pe=0;Pe<j.locationSize;Pe++)m(j.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Pe=0;Pe<j.locationSize;Pe++)M(j.location+Pe,Ie/j.locationSize,Ee,le,Ie*Ge,Ie/j.locationSize*Pe*Ge,tt)}}else if(W!==void 0){let le=W[he];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(j.location,le);break;case 3:i.vertexAttrib3fv(j.location,le);break;case 4:i.vertexAttrib4fv(j.location,le);break;default:i.vertexAttrib1fv(j.location,le)}}}}y()}function A(){U();for(let R in n){let O=n[R];for(let X in O){let D=O[X];for(let k in D){let K=D[k];for(let W in K)h(K[W].object),delete K[W];delete D[k]}}delete n[R]}}function E(R){if(n[R.id]===void 0)return;let O=n[R.id];for(let X in O){let D=O[X];for(let k in D){let K=D[k];for(let W in K)h(K[W].object),delete K[W];delete D[k]}}delete n[R.id]}function v(R){for(let O in n){let X=n[O];for(let D in X){let k=X[D];if(k[R.id]===void 0)continue;let K=k[R.id];for(let W in K)h(K[W].object),delete K[W];delete k[R.id]}}}function T(R){for(let O in n){let X=n[O],D=R.isInstancedMesh===!0?R.id:0,k=X[D];if(k!==void 0){for(let K in k){let W=k[K];for(let he in W)h(W[he].object),delete W[he];delete k[K]}delete X[D],Object.keys(X).length===0&&delete n[O]}}}function U(){P(),o=!0,r!==s&&(r=s,l(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:U,resetDefaultState:P,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function q_(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function a(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Y_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Yi&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let T=v===qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==hi&&v!==Ci&&!T&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(st("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&st("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:S,maxSamples:A,samples:E}}function Z_(i){let e=this,t=null,n=0,s=!1,r=!1,o=new _i,a=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,M=y*4,S=g.clippingState||null;c.value=S,S=h(p,f,M,d);for(let A=0;A!==M;++A)S[A]=t[A];g.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,p){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,p!==!0||m===null){let g=d+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,S=d;M!==_;++M,S+=4)o.copy(u[M]).applyMatrix4(y,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var La=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new na(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new os(5,5,5),r=new Ri({name:"CubemapFromEquirect",uniforms:yr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ai,blending:mr});r.uniforms.tEquirect.value=t;let o=new jn(s,r),a=t.minFilter;return t.minFilter===Cs&&(t.minFilter=si),new no(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Z0=256,J_=3,K_=20,xp=256,_p=16,j_=3,$_=new z,Q_=new mt,eh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new no(1,10,null),this._boxMesh=new jn(new os(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=$_}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,p=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(Q_));let m=new no(n,s,h);return m.position.copy(a),m.update(c,e),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=j0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=K0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Z0,z0(e))}_fromTexture(e,t){e.mapping===xr||e.mapping===ro?this._setSize(e.image.length===0?Z0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=J0(e,!1,!1),n=Math.log2(e)-J_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=J0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===xr||e.mapping===ro?(this._cubemapMaterial===null&&(this._cubemapMaterial=j0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=K0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ey(),this._integrationMaterial=ty());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/_p);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-j_)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let c=a>0?Math.log2(t)+.5*Math.log2(6/(xp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ny());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function J0(i,e,t){return new La(i,{minFilter:Cs,generateMipmaps:e,type:qi,colorSpace:Ho,depthBuffer:t})}function Da(i,e,t){return new Ri({name:i,uniforms:e,vertexShader:vt.cube_vert,fragmentShader:t,side:ai,blending:mr,depthTest:!1,depthWrite:!1})}function ey(){return Da("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${xp}u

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
	`)}function ty(){return Da("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_p}},`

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
	`)}function ny(){return Da("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${K_}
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
	`)}function K0(){return Da("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function j0(){return Da("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function iy(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===uc||d===fc)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new La(p.height);return _.fromEquirectangularTexture(i,f),e.set(f,_),f.addEventListener("dispose",l),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===uc||d===fc,_=d===xr||d===ro;if(p||_){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new eh(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||_&&y&&c(y)?(n===null&&(n=new eh(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===uc?f.mapping=xr:d===fc&&(f.mapping=ro),f}function c(f){let d=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&d++;return d===p}function l(f){let d=f.target;d.removeEventListener("dispose",l);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function sy(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&zo("WebGLRenderer: "+n+" extension not supported."),s}}}function ry(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function u(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=_!==null?_.array.length:m.array.length/3-1,M=m.count>=65535?jo:Ko,S=new M(Math.ceil(y/3)*6,1),A=S.array;if(_!==null){let v=_.array;g=_.version;for(let T=0,U=0;T<y;T+=3){let P=v[T+0],R=v[T+1],O=v[T+2];A[U++]=P,A[U++]=R,A[U++]=R,A[U++]=O,A[U++]=O,A[U++]=P}}else{g=m.version;for(let v=0,T=0;v<y;v+=3){let U=v+0,P=v+1,R=v+2;A[T++]=U,A[T++]=P,A[T++]=P,A[T++]=R,A[T++]=R,A[T++]=U}}S.version=g;let E=r.get(p);E&&e.remove(E),r.set(p,S)}function f(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let _=s[p].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function oy(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),t.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];t.update(_,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function ay(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ct("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function ly(i,e,t){let n=new WeakMap,s=new on;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let U=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",U)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;d===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let S=a.attributes.position.count*M,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let E=new Float32Array(S*A*4*u),v=new qo(E,S,A,u);v.type=Ci,v.needsUpdate=!0;let T=M*4;for(let P=0;P<u;P++){let R=m[P],O=g[P],X=y[P],D=S*A*4*P;for(let k=0;k<R.count;k++){let K=k*T;d===!0&&(s.fromBufferAttribute(R,k),E[D+K+0]=s.x,E[D+K+1]=s.y,E[D+K+2]=s.z,E[D+K+3]=0),p===!0&&(s.fromBufferAttribute(O,k),E[D+K+4]=s.x,E[D+K+5]=s.y,E[D+K+6]=s.z,E[D+K+7]=0),_===!0&&(s.fromBufferAttribute(X,k),E[D+K+8]=s.x,E[D+K+9]=s.y,E[D+K+10]=s.z,E[D+K+11]=X.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new Ae(S,A)},n.set(a,f),a.addEventListener("dispose",U)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];let p=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function cy(i,e,t,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var hy={[Au]:"LINEAR_TONE_MAPPING",[Ru]:"REINHARD_TONE_MAPPING",[Cu]:"CINEON_TONE_MAPPING",[Iu]:"ACES_FILMIC_TONE_MAPPING",[Lu]:"AGX_TONE_MAPPING",[Du]:"NEUTRAL_TONE_MAPPING",[Pu]:"CUSTOM_TONE_MAPPING"};function uy(i,e,t,n,s,r){let o=new oi(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Wn;h.setAttribute("position",new Wt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Wt([0,2,0,0,2,0],2));let u=new Kl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new jn(h,u),d=new Sa(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,y=null,M=[],S=!1;this.setSize=function(A,E){o.setSize(A,E),a!==null&&a.setSize(A,E),c!==null&&c.setSize(A,E);for(let v=0;v<M.length;v++){let T=M[v];T.setSize&&T.setSize(A,E)}},this.setEffects=function(A){M=A,S=M.length>0&&M[0].isRenderPass===!0;let E=o.width,v=o.height;M.length>0&&a===null&&(a=new oi(E,v,{type:qi,depthBuffer:!1,stencilBuffer:!1}),c=new oi(E,v,{type:qi,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&M.some(U=>U.needsDepthTexture===!0);T!==(o.depthTexture!==null)&&(T===!0&&l===null&&(l=new As(E,v),r===!0&&(l.format=Is,l.type=_r)),o.dispose(),o.depthTexture=T?l:null,o.resolveDepthBuffer=T,o.storeMultisampledDepthBuffer=T);for(let U=0;U<M.length;U++){let P=M[U];P.setSize&&P.setSize(E,v),T&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(l)}},this.begin=function(A,E){if(m||A.toneMapping===cs&&M.length===0)return!1;if(y=E,E!==null){let v=E.width,T=E.height;(o.width!==v||o.height!==T)&&this.setSize(v,T)}return S===!1&&A.setRenderTarget(o),g=A.toneMapping,A.toneMapping=cs,!0},this.hasRenderPass=function(){return S},this.end=function(A,E){A.toneMapping=g,m=!0;let v=o,T=a;for(let U=0;U<M.length;U++){let P=M[U];P.enabled!==!1&&(P.render(A,T,v,E),P.needsSwap!==!1&&(v=T,T=T===a?c:a))}if(p!==A.outputColorSpace||_!==A.toneMapping){p=A.outputColorSpace,_=A.toneMapping,u.defines={},Pt.getTransfer(p)===Ht&&(u.defines.SRGB_TRANSFER="");let U=hy[_];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,A.setRenderTarget(y),A.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var yp=new ri,vp=new As(1,1),Mp=new sa(1),Sp=new qo,bp=new Bl,wp=new na,$0=[],Q0=[],ep=new Float32Array(16),tp=new Float32Array(9),np=new Float32Array(4);function co(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=$0[s];if(r===void 0&&(r=new Float32Array(s),$0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Cn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function In(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function nh(i,e){let t=Q0[e];t===void 0&&(t=new Int32Array(e),Q0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function fy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function dy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2fv(this.addr,e),In(t,e)}}function py(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Cn(t,e))return;i.uniform3fv(this.addr,e),In(t,e)}}function my(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4fv(this.addr,e),In(t,e)}}function gy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,n))return;np.set(n),i.uniformMatrix2fv(this.addr,!1,np),In(t,n)}}function xy(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,n))return;tp.set(n),i.uniformMatrix3fv(this.addr,!1,tp),In(t,n)}}function _y(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Cn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),In(t,e)}else{if(Cn(t,n))return;ep.set(n),i.uniformMatrix4fv(this.addr,!1,ep),In(t,n)}}function yy(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function vy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2iv(this.addr,e),In(t,e)}}function My(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;i.uniform3iv(this.addr,e),In(t,e)}}function Sy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4iv(this.addr,e),In(t,e)}}function by(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wy(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Cn(t,e))return;i.uniform2uiv(this.addr,e),In(t,e)}}function Ty(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Cn(t,e))return;i.uniform3uiv(this.addr,e),In(t,e)}}function Ey(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Cn(t,e))return;i.uniform4uiv(this.addr,e),In(t,e)}}function ih(i){return i.version===0&&(i.compareFunction=Hu,i.needsUpdate=!0),i}function Ay(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ih(vp):r=yp,t.setTexture2D(e||r,s)}function Ry(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||bp,s)}function Cy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ih(Mp):r=wp,t.setTextureCube(e||r,s)}function Iy(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Sp,s)}function Py(i){switch(i){case 5126:return fy;case 35664:return dy;case 35665:return py;case 35666:return my;case 35674:return gy;case 35675:return xy;case 35676:return _y;case 5124:case 35670:return yy;case 35667:case 35671:return vy;case 35668:case 35672:return My;case 35669:case 35673:return Sy;case 5125:return by;case 36294:return wy;case 36295:return Ty;case 36296:return Ey;case 35678:case 36198:case 36298:case 36306:case 35682:return Ay;case 35679:case 36299:case 36307:return Ry;case 35680:case 36300:case 36308:case 36293:return Cy;case 36289:case 36303:case 36311:case 36292:return Iy}}function Ly(i,e){i.uniform1fv(this.addr,e)}function Dy(i,e){let t=co(e,this.size,2);i.uniform2fv(this.addr,t)}function Ny(i,e){let t=co(e,this.size,3);i.uniform3fv(this.addr,t)}function Uy(i,e){let t=co(e,this.size,4);i.uniform4fv(this.addr,t)}function Fy(i,e){let t=co(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Oy(i,e){let t=co(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function By(i,e){let t=co(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function zy(i,e){i.uniform1iv(this.addr,e)}function ky(i,e){i.uniform2iv(this.addr,e)}function Gy(i,e){i.uniform3iv(this.addr,e)}function Vy(i,e){i.uniform4iv(this.addr,e)}function Hy(i,e){i.uniform1uiv(this.addr,e)}function Wy(i,e){i.uniform2uiv(this.addr,e)}function Xy(i,e){i.uniform3uiv(this.addr,e)}function qy(i,e){i.uniform4uiv(this.addr,e)}function Yy(i,e,t){let n=this.cache,s=e.length,r=nh(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ih(vp):o=yp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Zy(i,e,t){let n=this.cache,s=e.length,r=nh(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||bp,r[o])}function Jy(i,e,t){let n=this.cache,s=e.length,r=nh(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ih(Mp):o=wp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function Ky(i,e,t){let n=this.cache,s=e.length,r=nh(t,s);Cn(n,r)||(i.uniform1iv(this.addr,r),In(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Sp,r[o])}function jy(i){switch(i){case 5126:return Ly;case 35664:return Dy;case 35665:return Ny;case 35666:return Uy;case 35674:return Fy;case 35675:return Oy;case 35676:return By;case 5124:case 35670:return zy;case 35667:case 35671:return ky;case 35668:case 35672:return Gy;case 35669:case 35673:return Vy;case 5125:return Hy;case 36294:return Wy;case 36295:return Xy;case 36296:return qy;case 35678:case 36198:case 36298:case 36306:case 35682:return Yy;case 35679:case 36299:case 36307:return Zy;case 35680:case 36300:case 36308:case 36293:return Jy;case 36289:case 36303:case 36311:case 36292:return Ky}}var tf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Py(t.type)}},nf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jy(t.type)}},sf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Qu=/(\w+)(\])?(\[|\.)?/g;function ip(i,e){i.seq.push(e),i.map[e.id]=e}function $y(i,e,t){let n=i.name,s=n.length;for(Qu.lastIndex=0;;){let r=Qu.exec(n),o=Qu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ip(t,l===void 0?new tf(a,i,e):new nf(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new sf(a),ip(t,u)),t=u}}}var lo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),c=e.getUniformLocation(t,a.name);$y(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function sp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Qy=37297,e2=0;function t2(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var rp=new ht;function n2(i){Pt._getMatrix(rp,Pt.workingColorSpace,i);let e=`mat3( ${rp.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(i)){case Wo:return[e,"LinearTransferOETF"];case Ht:return[e,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function op(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+t2(i.getShaderSource(e),a)}else return r}function i2(i,e){let t=n2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var s2={[Au]:"Linear",[Ru]:"Reinhard",[Cu]:"Cineon",[Iu]:"ACESFilmic",[Lu]:"AgX",[Du]:"Neutral",[Pu]:"Custom"};function r2(i,e){let t=s2[e];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qc=new z;function o2(){Pt.getLuminanceCoefficients(Qc);let i=Qc.x.toFixed(4),e=Qc.y.toFixed(4),t=Qc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function l2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function c2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Pa(i){return i!==""}function ap(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var h2=/^[ \t]*#include +<([\w\d./]+)>/gm;function rf(i){return i.replace(h2,u2)}function u2(i,e){let t=vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return rf(t)}var f2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cp(i){return i.replace(f2,d2)}function d2(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var p2={[pr]:"SHADOWMAP_TYPE_PCF",[io]:"SHADOWMAP_TYPE_VSM"};function m2(i){return p2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var g2={[ro]:"ENVMAP_MODE_REFRACTION"};function x2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":g2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var _2={[hc]:"ENVMAP_BLENDING_MULTIPLY",[b0]:"ENVMAP_BLENDING_MIX",[w0]:"ENVMAP_BLENDING_ADD"};function y2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":_2[i.combine]||"ENVMAP_BLENDING_NONE"}function v2(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=m2(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=x2(t),u=y2(t),f=a2(t),d=l2(r),p=s.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Pa).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Pa).join(`
`),m.length>0&&(m+=`
`)):(_=[hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),m=[hp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==cs?"#define TONE_MAPPING":"",t.toneMapping!==cs?vt.tonemapping_pars_fragment:"",t.toneMapping!==cs?r2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,i2("linearToOutputTexel",t.outputColorSpace),o2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pa).join(`
`)),o=rf(o),o=ap(o,t),o=lp(o,t),a=rf(a),a=ap(a,t),a=lp(a,t),o=cp(o),a=cp(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Xu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Xu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+_+o,M=g+m+a,S=sp(s,s.VERTEX_SHADER,y),A=sp(s,s.FRAGMENT_SHADER,M);s.attachShader(p,S),s.attachShader(p,A),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function E(P){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(S)||"",X=s.getShaderInfoLog(A)||"",D=R.trim(),k=O.trim(),K=X.trim(),W=!0,he=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,A);else{let j=op(s,S,"vertex"),re=op(s,A,"fragment");ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+D+`
`+j+`
`+re)}else D!==""?st("WebGLProgram: Program Info Log:",D):(k===""||K==="")&&(he=!1);he&&(P.diagnostics={runnable:W,programLog:D,vertexShader:{log:k,prefix:_},fragmentShader:{log:K,prefix:m}})}s.deleteShader(S),s.deleteShader(A),v=new lo(s,p),T=c2(s,p)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(p,Qy)),U},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=e2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=A,this}var M2=0,of=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new af(e),t.set(e,n)),n}},af=class{constructor(e){this.id=M2++,this.code=e,this.usedTimes=0}};function S2(i){return i===$s||i===Ra||i===Ca}function b2(i,e,t,n,s,r){let o=new Yo,a=new of,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,T,U,P,R,O){let X=P.fog,D=R.geometry,k=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,K=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,W=e.get(v.envMap||k,K),he=f[v.type],j=n.precision;v.precision!==null&&(j=n.getMaxPrecision(v.precision),j!==v.precision&&st("WebGLProgram.getParameters:",v.precision,"not supported, using",j,"instead."));let re=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,le=re!==void 0?re.length:0,Ie=0;D.morphAttributes.position!==void 0&&(Ie=1),D.morphAttributes.normal!==void 0&&(Ie=2),D.morphAttributes.color!==void 0&&(Ie=3);let Ye,$,Ee,Ge;if(he){let Le=us[he];Ye=Le.vertexShader,$=Le.fragmentShader}else{Ye=v.vertexShader,$=v.fragmentShader;let Le=a.getVertexShaderStage(v),qt=a.getFragmentShaderStage(v);a.update(v,Le,qt),Ee=Le.id,Ge=qt.id}let tt=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),nt=R.isInstancedMesh===!0,ln=R.isBatchedMesh===!0,rt=!!v.map,Mt=!!v.matcap,wt=!!W,oe=wt&&W.isPMREMTexture===!0,ye=!!v.aoMap,ge=!!v.lightMap,ze=!!v.bumpMap&&v.wireframe===!1,Re=!!v.normalMap,pt=!!v.displacementMap,Ze=!!v.emissiveMap,Tt=!!v.metalnessMap,Rt=!!v.roughnessMap,zt=v.anisotropy>0,B=v.clearcoat>0,wn=v.diffuseRoughness>0,bt=v.dispersion>0,Qt=v.retroreflectivity>0,be=v.iridescence>0,Mn=v.sheen>0,it=v.transmission>0,ut=zt&&!!v.anisotropyMap,C=B&&!!v.clearcoatMap,b=B&&!!v.clearcoatNormalMap,V=B&&!!v.clearcoatRoughnessMap,fe=wn&&!!v.diffuseRoughnessMap,se=be&&!!v.iridescenceMap,xe=be&&!!v.iridescenceThicknessMap,we=Mn&&!!v.sheenColorMap,ee=Mn&&!!v.sheenRoughnessMap,te=!!v.specularMap,ve=!!v.specularColorMap,N=!!v.specularIntensityMap,ne=it&&!!v.transmissionMap,Q=it&&!!v.thicknessMap,Me=!!v.gradientMap,me=!!v.alphaMap,_e=v.alphaTest>0,Ke=!!v.alphaHash,yt=!!v.extensions,de=cs;v.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(de=i.toneMapping);let je=oe?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,_t={shaderID:he,shaderType:v.type,shaderName:v.name,vertexShader:Ye,fragmentShader:$,defines:v.defines,customVertexShaderID:Ee,customFragmentShaderID:Ge,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:j,batching:ln,batchingColor:ln&&R._colorsTexture!==null,instancing:nt,instancingColor:nt&&R.instanceColor!==null,instancingMorph:nt&&R.morphTexture!==null,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Pt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:rt,matcap:Mt,envMap:wt,envMapMode:wt&&W.mapping,envMapPMREM:oe,envMapMaxLod:oe?je.length-1:null,envMapSize:oe?je[0].width:null,aoMap:ye,lightMap:ge,bumpMap:ze,normalMap:Re,displacementMap:pt,emissiveMap:Ze,normalMapObjectSpace:Re&&v.normalMapType===A0,normalMapTangentSpace:Re&&v.normalMapType===jc,packedNormalMap:Re&&v.normalMapType===jc&&S2(v.normalMap.format),metalnessMap:Tt,roughnessMap:Rt,anisotropy:zt,anisotropyMap:ut,clearcoat:B,clearcoatMap:C,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:wn,diffuseRoughnessMap:fe,dispersion:bt,retroreflection:Qt,iridescence:be,iridescenceMap:se,iridescenceThicknessMap:xe,sheen:Mn,sheenColorMap:we,sheenRoughnessMap:ee,specularMap:te,specularColorMap:ve,specularIntensityMap:N,transmission:it,transmissionMap:ne,thicknessMap:Q,gradientMap:Me,opaque:v.transparent===!1&&v.blending===so&&v.alphaToCoverage===!1,alphaMap:me,alphaTest:_e,alphaHash:Ke,combine:v.combine,mapUv:rt&&d(v.map.channel),aoMapUv:ye&&d(v.aoMap.channel),lightMapUv:ge&&d(v.lightMap.channel),bumpMapUv:ze&&d(v.bumpMap.channel),normalMapUv:Re&&d(v.normalMap.channel),displacementMapUv:pt&&d(v.displacementMap.channel),emissiveMapUv:Ze&&d(v.emissiveMap.channel),metalnessMapUv:Tt&&d(v.metalnessMap.channel),roughnessMapUv:Rt&&d(v.roughnessMap.channel),anisotropyMapUv:ut&&d(v.anisotropyMap.channel),clearcoatMapUv:C&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:b&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:se&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:we&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:ee&&d(v.sheenRoughnessMap.channel),specularMapUv:te&&d(v.specularMap.channel),specularColorMapUv:ve&&d(v.specularColorMap.channel),specularIntensityMapUv:N&&d(v.specularIntensityMap.channel),transmissionMapUv:ne&&d(v.transmissionMap.channel),thicknessMapUv:Q&&d(v.thicknessMap.channel),alphaMapUv:me&&d(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Re||zt),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!D.attributes.uv&&(rt||me),fog:!!X,useFog:v.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&Re===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Pe,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Ie,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:O.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:rt&&v.map.isVideoTexture===!0&&Pt.getTransfer(v.map.colorSpace)===Ht,decodeVideoTextureEmissive:Ze&&v.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(v.emissiveMap.colorSpace)===Ht,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===ls,flipSided:v.side===ai,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:yt&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(yt&&v.extensions.multiDraw===!0||ln)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return _t.vertexUv1s=c.has(1),_t.vertexUv2s=c.has(2),_t.vertexUv3s=c.has(3),c.clear(),_t}function _(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let U in v.defines)T.push(U),T.push(v.defines[U]);return v.isRawShaderMaterial===!1&&(m(T,v),g(T,v),T.push(i.outputColorSpace)),T.push(v.customProgramCacheKey),T.join()}function m(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbes),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function g(v,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let T=f[v.type],U;if(T){let P=us[T];U=X0.clone(P.uniforms)}else U=v.uniforms;return U}function M(v,T){let U=h.get(T);return U!==void 0?++U.usedTimes:(U=new v2(i,T,v,s),l.push(U),h.set(T,U)),U}function S(v){if(--v.usedTimes===0){let T=l.indexOf(v);l[T]=l[l.length-1],l.pop(),h.delete(v.cacheKey),v.destroy()}}function A(v){a.remove(v)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:M,releaseProgram:S,releaseShaderCache:A,programs:l,dispose:E}}function w2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function T2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function up(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function fp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,_,m,g){let y=i[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},i[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=m,y.group=g),e++,y}function c(f,d,p,_,m,g,y){y.reversedDepth===!0&&(m=-m);let M=a(f,d,p,_,m,g);p.transmission>0?n.push(M):p.transparent===!0?s.push(M):t.push(M)}function l(f,d,p,_,m,g){let y=a(f,d,p,_,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(f,d){t.length>1&&t.sort(f||T2),n.length>1&&n.sort(d||up),s.length>1&&s.sort(d||up)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function E2(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new fp,i.set(n,[o])):s>=r.length?(o=new fp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function A2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new z,color:new mt};break;case"SpotLight":t={position:new z,direction:new z,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new z,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new z,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new z,halfWidth:new z,halfHeight:new z};break}return i[e.id]=t,t}}}function R2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var C2=0;function I2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function P2(i){let e=new A2,t=R2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);let s=new z,r=new Ut,o=new Ut;function a(l){let h=0,u=0,f=0;for(let O=0;O<9;O++)n.probe[O].set(0,0,0);let d=0,p=0,_=0,m=0,g=0,y=0,M=0,S=0,A=0,E=0,v=0,T=0,U=0,P=0;l.sort(I2);for(let O=0,X=l.length;O<X;O++){let D=l[O],k=D.color,K=D.intensity,W=D.distance,he=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===$s?he=D.shadow.map.texture:he=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=k.r*K,u+=k.g*K,f+=k.b*K;else if(D.isLightProbe){for(let j=0;j<9;j++)n.probe[j].addScaledVector(D.sh.coefficients[j],K);P++}else if(D.isSunLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let re=D.shadow,le=t.get(D);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize.copy(re.mapSize).multiply(re.getFrameExtents()),n.sunShadow[p]=le,n.sunShadowMap[p]=he;let Ie=re.getViewportCount();for(let Ye=0;Ye<Ie;Ye++)n.sunShadowMatrix[_+Ye]=re.getMatrix(Ye),n.sunShadowCascade[_+Ye]=re._cascadeData[Ye];_+=Ie,p++}n.sun[d]=j,d++}else if(D.isDirectionalLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let re=D.shadow,le=t.get(D);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,n.directionalShadow[m]=le,n.directionalShadowMap[m]=he,n.directionalShadowMatrix[m]=D.shadow.matrix,A++}n.directional[m]=j,m++}else if(D.isSpotLight){let j=e.get(D);j.position.setFromMatrixPosition(D.matrixWorld),j.color.copy(k).multiplyScalar(K),j.distance=W,j.coneCos=Math.cos(D.angle),j.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),j.decay=D.decay,n.spot[y]=j;let re=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,re.updateMatrices(D),D.castShadow&&U++),n.spotLightMatrix[y]=re.matrix,D.castShadow){let le=t.get(D);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,n.spotShadow[y]=le,n.spotShadowMap[y]=he,v++}y++}else if(D.isRectAreaLight){let j=e.get(D);j.color.copy(k).multiplyScalar(K),j.halfWidth.set(D.width*.5,0,0),j.halfHeight.set(0,D.height*.5,0),n.rectArea[M]=j,M++}else if(D.isPointLight){let j=e.get(D);if(j.color.copy(D.color).multiplyScalar(D.intensity),j.distance=D.distance,j.decay=D.decay,D.castShadow){let re=D.shadow,le=t.get(D);le.shadowIntensity=re.intensity,le.shadowBias=re.bias,le.shadowNormalBias=re.normalBias,le.shadowRadius=re.radius,le.shadowMapSize=re.mapSize,le.shadowCameraNear=re.camera.near,le.shadowCameraFar=re.camera.far,n.pointShadow[g]=le,n.pointShadowMap[g]=he,n.pointShadowMatrix[g]=D.shadow.matrix,E++}n.point[g]=j,g++}else if(D.isHemisphereLight){let j=e.get(D);j.skyColor.copy(D.color).multiplyScalar(K),j.groundColor.copy(D.groundColor).multiplyScalar(K),n.hemi[S]=j,S++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.sunLength!==d||R.directionalLength!==m||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==M||R.hemiLength!==S||R.numSunShadows!==p||R.numDirectionalShadows!==A||R.numPointShadows!==E||R.numSpotShadows!==v||R.numSpotMaps!==T||R.numLightProbes!==P)&&(n.sun.length=d,n.directional.length=m,n.spot.length=y,n.rectArea.length=M,n.point.length=g,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+T-U,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=U,n.numLightProbes=P,R.sunLength=d,R.directionalLength=m,R.pointLength=g,R.spotLength=y,R.rectAreaLength=M,R.hemiLength=S,R.numSunShadows=p,R.numDirectionalShadows=A,R.numPointShadows=E,R.numSpotShadows=v,R.numSpotMaps=T,R.numLightProbes=P,n.version=C2++)}function c(l,h){let u=0,f=0,d=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let y=0,M=l.length;y<M;y++){let S=l[y];if(S.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),u++}else if(S.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),f++}else if(S.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),_++}else if(S.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function dp(i){let e=new P2(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function c(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function L2(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new dp(i),e.set(s,[a])):r>=o.length?(a=new dp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var D2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N2=`uniform sampler2D shadow_pass;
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
}`,U2=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],F2=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],pp=new Ut,Ia=new z,ef=new z;function O2(i,e,t){let n=new rs,s=new Ae,r=new Ae,o=new on,a=new jl,c=new $l,l={},h=t.maxTextureSize,u={[js]:ai,[ai]:js,[ls]:ls},f=new Ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:D2,fragmentShader:N2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Wn;p.setAttribute("position",new yi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new jn(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=pr;let g=this.type;this.render=function(E,v,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===s0&&(st("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=pr);let U=i.getRenderTarget(),P=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),O=i.state;O.setBlending(mr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let X=g!==this.type;X&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(k=>k.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,k=E.length;D<k;D++){let K=E[D],W=K.shadow;if(W===void 0){st("WebGLShadowMap:",K,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let he=W.getFrameExtents();s.multiply(he),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/he.x),s.x=r.x*he.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/he.y),s.y=r.y*he.y,W.mapSize.y=r.y));let j=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=j,W.map===null||X===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===io){if(K.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new oi(s.x,s.y,{format:$s,type:qi,minFilter:si,magFilter:si,generateMipmaps:!1}),W.map.texture.name=K.name+".shadowMap",W.map.depthTexture=new As(s.x,s.y,Ci),W.map.depthTexture.name=K.name+".shadowMapDepth",W.map.depthTexture.format=ws,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=On,W.map.depthTexture.magFilter=On}else K.isPointLight?(W.map=new La(s.x),W.map.depthTexture=new sa(s.x,Xi)):(W.map=new oi(s.x,s.y),W.map.depthTexture=new As(s.x,s.y,Xi)),W.map.depthTexture.name=K.name+".shadowMap",W.map.depthTexture.format=ws,this.type===pr?(W.map.depthTexture.compareFunction=j?Vu:Gu,W.map.depthTexture.minFilter=si,W.map.depthTexture.magFilter=si):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=On,W.map.depthTexture.magFilter=On);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let re=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();K.isPointLight!==!0&&W.updateMatrices(K,T);let le=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:T.layers;for(let Ie=0;Ie<re;Ie++){let Ye=W.getCamera(Ie);if(K.isPointLight){let $=W.camera,Ee=W.matrix,Ge=K.distance||$.far;Ge!==$.far&&($.far=Ge,$.updateProjectionMatrix()),Ia.setFromMatrixPosition(K.matrixWorld),$.position.copy(Ia),ef.copy($.position),ef.add(U2[Ie]),$.up.copy(F2[Ie]),$.lookAt(ef),$.updateMatrixWorld(),Ee.makeTranslation(-Ia.x,-Ia.y,-Ia.z),pp.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),W._frustum.setFromProjectionMatrix(pp,$.coordinateSystem,$.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Ie),i.clear();else{Ie===0&&(i.setRenderTarget(W.map),i.clear());let $=W.getViewport(Ie);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),O.viewport(o)}n=W.getFrustum(Ie),S(v,T,Ye,K,le,this.type)}W.isPointLightShadow!==!0&&this.type===io&&y(W,T),W.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(U,P,R)};function y(E,v){let T=e.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new oi(s.x,s.y,{format:$s,type:qi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(v,null,T,f,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(v,null,T,d,_,null)}function M(E,v,T,U){let P=null,R=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)P=R;else if(P=T.isPointLight===!0?c:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=P.uuid,X=v.uuid,D=l[O];D===void 0&&(D={},l[O]=D);let k=D[X];k===void 0&&(k=P.clone(),D[X]=k,v.addEventListener("dispose",A)),P=k}if(P.visible=v.visible,P.wireframe=v.wireframe,U===io?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:u[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let O=i.properties.get(P);O.light=T}return P}function S(E,v,T,U,P,R){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===io)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let D=e.update(E),k=E.material;if(Array.isArray(k)){let K=D.groups;for(let W=0,he=K.length;W<he;W++){let j=K[W],re=k[j.materialIndex];if(re&&re.visible){let le=M(E,re,U,R);E.onBeforeShadow(i,E,v,T,D,le,j),i.renderBufferDirect(T,null,D,le,E,j),E.onAfterShadow(i,E,v,T,D,le,j)}}}else if(k.visible){let K=M(E,k,U,R);E.onBeforeShadow(i,E,v,T,D,K,null),i.renderBufferDirect(T,null,D,K,E,null),E.onAfterShadow(i,E,v,T,D,K,null)}}let X=E.children;for(let D=0,k=X.length;D<k;D++)S(X[D],v,T,U,P,R)}function A(E){E.target.removeEventListener("dispose",A);for(let T in l){let U=l[T],P=E.target.uuid;P in U&&(U[P].dispose(),delete U[P])}}}function B2(i,e){function t(){let N=!1,ne=new on,Q=null,Me=new on(0,0,0,0);return{setMask:function(me){Q!==me&&!N&&(i.colorMask(me,me,me,me),Q=me)},setLocked:function(me){N=me},setClear:function(me,_e,Ke,yt,de){de===!0&&(me*=yt,_e*=yt,Ke*=yt),ne.set(me,_e,Ke,yt),Me.equals(ne)===!1&&(i.clearColor(me,_e,Ke,yt),Me.copy(ne))},reset:function(){N=!1,Q=null,Me.set(-1,0,0,0)}}}function n(){let N=!1,ne=!1,Q=null,Me=null,me=null;return{setReversed:function(_e){if(ne!==_e){let Ke=e.get("EXT_clip_control");_e?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),ne=_e;let yt=me;me=null,this.setClear(yt)}},getReversed:function(){return ne},setTest:function(_e){_e?Pe(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(_e){Q!==_e&&!N&&(i.depthMask(_e),Q=_e)},setFunc:function(_e){if(ne&&(_e=B0[_e]),Me!==_e){switch(_e){case Tl:i.depthFunc(i.NEVER);break;case El:i.depthFunc(i.ALWAYS);break;case Al:i.depthFunc(i.LESS);break;case Vr:i.depthFunc(i.LEQUAL);break;case Rl:i.depthFunc(i.EQUAL);break;case Cl:i.depthFunc(i.GEQUAL);break;case Il:i.depthFunc(i.GREATER);break;case Pl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Me=_e}},setLocked:function(_e){N=_e},setClear:function(_e){me!==_e&&(me=_e,ne&&(_e=1-_e),i.clearDepth(_e))},reset:function(){N=!1,Q=null,Me=null,me=null,ne=!1}}}function s(){let N=!1,ne=null,Q=null,Me=null,me=null,_e=null,Ke=null,yt=null,de=null;return{setTest:function(je){N||(je?Pe(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(je){ne!==je&&!N&&(i.stencilMask(je),ne=je)},setFunc:function(je,_t,Le){(Q!==je||Me!==_t||me!==Le)&&(i.stencilFunc(je,_t,Le),Q=je,Me=_t,me=Le)},setOp:function(je,_t,Le){(_e!==je||Ke!==_t||yt!==Le)&&(i.stencilOp(je,_t,Le),_e=je,Ke=_t,yt=Le)},setLocked:function(je){N=je},setClear:function(je){de!==je&&(i.clearStencil(je),de=je)},reset:function(){N=!1,ne=null,Q=null,Me=null,me=null,_e=null,Ke=null,yt=null,de=null}}}let r=new t,o=new n,a=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],_=null,m=!1,g=null,y=null,M=null,S=null,A=null,E=null,v=null,T=new mt(0,0,0),U=0,P=!1,R=null,O=null,X=null,D=null,k=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,he=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(j)[1]),W=he>=1):j.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),W=he>=2);let re=null,le={},Ie=i.getParameter(i.SCISSOR_BOX),Ye=i.getParameter(i.VIEWPORT),$=new on().fromArray(Ie),Ee=new on().fromArray(Ye);function Ge(N,ne,Q,Me){let me=new Uint8Array(4),_e=i.createTexture();i.bindTexture(N,_e),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<Q;Ke++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,Me,0,i.RGBA,i.UNSIGNED_BYTE,me):i.texImage2D(ne+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,me);return _e}let tt={};tt[i.TEXTURE_2D]=Ge(i.TEXTURE_2D,i.TEXTURE_2D,1),tt[i.TEXTURE_CUBE_MAP]=Ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),tt[i.TEXTURE_2D_ARRAY]=Ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),tt[i.TEXTURE_3D]=Ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Pe(i.DEPTH_TEST),o.setFunc(Vr),ze(!1),Re(Mu),Pe(i.CULL_FACE),ye(mr);function Pe(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function nt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function ln(N,ne){return f[N]!==ne?(i.bindFramebuffer(N,ne),f[N]=ne,N===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ne),N===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ne),!0):!1}function rt(N,ne){let Q=p,Me=!1;if(N){Q=d.get(ne),Q===void 0&&(Q=[],d.set(ne,Q));let me=N.textures;if(Q.length!==me.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Ke=me.length;_e<Ke;_e++)Q[_e]=i.COLOR_ATTACHMENT0+_e;Q.length=me.length,Me=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,Me=!0);Me&&i.drawBuffers(Q)}function Mt(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let wt={[gr]:i.FUNC_ADD,[o0]:i.FUNC_SUBTRACT,[a0]:i.FUNC_REVERSE_SUBTRACT};wt[l0]=i.MIN,wt[c0]=i.MAX;let oe={[h0]:i.ZERO,[u0]:i.ONE,[f0]:i.SRC_COLOR,[Tu]:i.SRC_ALPHA,[_0]:i.SRC_ALPHA_SATURATE,[g0]:i.DST_COLOR,[p0]:i.DST_ALPHA,[d0]:i.ONE_MINUS_SRC_COLOR,[Eu]:i.ONE_MINUS_SRC_ALPHA,[x0]:i.ONE_MINUS_DST_COLOR,[m0]:i.ONE_MINUS_DST_ALPHA,[y0]:i.CONSTANT_COLOR,[v0]:i.ONE_MINUS_CONSTANT_COLOR,[M0]:i.CONSTANT_ALPHA,[S0]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(N,ne,Q,Me,me,_e,Ke,yt,de,je){if(N===mr){m===!0&&(nt(i.BLEND),m=!1);return}if(m===!1&&(Pe(i.BLEND),m=!0),N!==r0){if(N!==g||je!==P){if((y!==gr||A!==gr)&&(i.blendEquation(i.FUNC_ADD),y=gr,A=gr),je)switch(N){case so:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Su:i.blendFunc(i.ONE,i.ONE);break;case bu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ct("WebGLState: Invalid blending: ",N);break}else switch(N){case so:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Su:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bu:ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wu:ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ct("WebGLState: Invalid blending: ",N);break}M=null,S=null,E=null,v=null,T.set(0,0,0),U=0,g=N,P=je}return}me=me||ne,_e=_e||Q,Ke=Ke||Me,(ne!==y||me!==A)&&(i.blendEquationSeparate(wt[ne],wt[me]),y=ne,A=me),(Q!==M||Me!==S||_e!==E||Ke!==v)&&(i.blendFuncSeparate(oe[Q],oe[Me],oe[_e],oe[Ke]),M=Q,S=Me,E=_e,v=Ke),(yt.equals(T)===!1||de!==U)&&(i.blendColor(yt.r,yt.g,yt.b,de),T.copy(yt),U=de),g=N,P=!1}function ge(N,ne){N.side===ls?nt(i.CULL_FACE):Pe(i.CULL_FACE);let Q=N.side===ai;ne&&(Q=!Q),ze(Q),N.blending===so&&N.transparent===!1?ye(mr):ye(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let Me=N.stencilWrite;a.setTest(Me),Me&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ze(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Pe(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ze(N){R!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),R=N)}function Re(N){N!==n0?(Pe(i.CULL_FACE),N!==O&&(N===Mu?i.cullFace(i.BACK):N===i0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),O=N}function pt(N){N!==X&&(W&&i.lineWidth(N),X=N)}function Ze(N,ne,Q){N?(Pe(i.POLYGON_OFFSET_FILL),(D!==ne||k!==Q)&&(D=ne,k=Q,o.getReversed()&&(ne=-ne,Q=-Q),i.polygonOffset(ne,Q))):nt(i.POLYGON_OFFSET_FILL)}function Tt(N){N?Pe(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function Rt(N){N===void 0&&(N=i.TEXTURE0+K-1),re!==N&&(i.activeTexture(N),re=N)}function zt(N,ne,Q){Q===void 0&&(re===null?Q=i.TEXTURE0+K-1:Q=re);let Me=le[Q];Me===void 0&&(Me={type:void 0,texture:void 0},le[Q]=Me),(Me.type!==N||Me.texture!==ne)&&(re!==Q&&(i.activeTexture(Q),re=Q),i.bindTexture(N,ne||tt[N]),Me.type=N,Me.texture=ne)}function B(){let N=le[re];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function wn(){try{i.compressedTexImage2D(...arguments)}catch(N){ct("WebGLState:",N)}}function bt(){try{i.compressedTexImage3D(...arguments)}catch(N){ct("WebGLState:",N)}}function Qt(){try{i.texSubImage2D(...arguments)}catch(N){ct("WebGLState:",N)}}function be(){try{i.texSubImage3D(...arguments)}catch(N){ct("WebGLState:",N)}}function Mn(){try{i.compressedTexSubImage2D(...arguments)}catch(N){ct("WebGLState:",N)}}function it(){try{i.compressedTexSubImage3D(...arguments)}catch(N){ct("WebGLState:",N)}}function ut(){try{i.texStorage2D(...arguments)}catch(N){ct("WebGLState:",N)}}function C(){try{i.texStorage3D(...arguments)}catch(N){ct("WebGLState:",N)}}function b(){try{i.texImage2D(...arguments)}catch(N){ct("WebGLState:",N)}}function V(){try{i.texImage3D(...arguments)}catch(N){ct("WebGLState:",N)}}function fe(N){return u[N]!==void 0?u[N]:i.getParameter(N)}function se(N,ne){u[N]!==ne&&(i.pixelStorei(N,ne),u[N]=ne)}function xe(N){$.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),$.copy(N))}function we(N){Ee.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Ee.copy(N))}function ee(N,ne){let Q=l.get(ne);Q===void 0&&(Q=new WeakMap,l.set(ne,Q));let Me=Q.get(N);Me===void 0&&(Me=i.getUniformBlockIndex(ne,N.name),i.uniformBlockBinding(ne,Me,Me),Q.set(N,Me))}function te(N,ne,Q){let me=l.get(ne).get(N);c[me]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,me,Q),c[me]=Q)}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},re=null,le={},f={},c={},d=new WeakMap,p=[],_=null,m=!1,g=null,y=null,M=null,S=null,A=null,E=null,v=null,T=new mt(0,0,0),U=0,P=!1,R=null,O=null,X=null,D=null,k=null,$.set(0,0,i.canvas.width,i.canvas.height),Ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Pe,disable:nt,bindFramebuffer:ln,drawBuffers:rt,useProgram:Mt,setBlending:ye,setMaterial:ge,setFlipSided:ze,setCullFace:Re,setLineWidth:pt,setPolygonOffset:Ze,setScissorTest:Tt,activeTexture:Rt,bindTexture:zt,unbindTexture:B,compressedTexImage2D:wn,compressedTexImage3D:bt,texImage2D:b,texImage3D:V,pixelStorei:se,getParameter:fe,updateUBOMapping:ee,uniformBlockBinding:te,texStorage2D:ut,texStorage3D:C,texSubImage2D:Qt,texSubImage3D:be,compressedTexSubImage2D:Mn,compressedTexSubImage3D:it,scissor:xe,viewport:we,reset:ve}}function z2(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ae,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,_=new FinalizationRegistry(C=>p.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,b){return m?new OffscreenCanvas(C,b):Xo("canvas")}function y(C,b,V){let fe=1,se=ut(C);if((se.width>V||se.height>V)&&(fe=V/Math.max(se.width,se.height)),fe<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let xe=Math.floor(fe*se.width),we=Math.floor(fe*se.height);f===void 0&&(f=g(xe,we));let ee=b?g(xe,we):f;return ee.width=xe,ee.height=we,ee.getContext("2d").drawImage(C,0,0,xe,we),st("WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+xe+"x"+we+")."),ee}else return"data"in C&&st("WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),C;return C}function M(C){return C.generateMipmaps}function S(C){i.generateMipmap(C)}function A(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(C,b,V,fe,se,xe=!1){if(C!==null){if(i[C]!==void 0)return i[C];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let we;fe&&(we=e.get("EXT_texture_norm16"),we||st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=b;if(b===i.RED&&(V===i.FLOAT&&(ee=i.R32F),V===i.HALF_FLOAT&&(ee=i.R16F),V===i.UNSIGNED_BYTE&&(ee=i.R8),V===i.UNSIGNED_SHORT&&we&&(ee=we.R16_EXT),V===i.SHORT&&we&&(ee=we.R16_SNORM_EXT)),b===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ee=i.R8UI),V===i.UNSIGNED_SHORT&&(ee=i.R16UI),V===i.UNSIGNED_INT&&(ee=i.R32UI),V===i.BYTE&&(ee=i.R8I),V===i.SHORT&&(ee=i.R16I),V===i.INT&&(ee=i.R32I)),b===i.RG&&(V===i.FLOAT&&(ee=i.RG32F),V===i.HALF_FLOAT&&(ee=i.RG16F),V===i.UNSIGNED_BYTE&&(ee=i.RG8),V===i.UNSIGNED_SHORT&&we&&(ee=we.RG16_EXT),V===i.SHORT&&we&&(ee=we.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ee=i.RG8UI),V===i.UNSIGNED_SHORT&&(ee=i.RG16UI),V===i.UNSIGNED_INT&&(ee=i.RG32UI),V===i.BYTE&&(ee=i.RG8I),V===i.SHORT&&(ee=i.RG16I),V===i.INT&&(ee=i.RG32I)),b===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),V===i.UNSIGNED_INT&&(ee=i.RGB32UI),V===i.BYTE&&(ee=i.RGB8I),V===i.SHORT&&(ee=i.RGB16I),V===i.INT&&(ee=i.RGB32I)),b===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),V===i.UNSIGNED_INT&&(ee=i.RGBA32UI),V===i.BYTE&&(ee=i.RGBA8I),V===i.SHORT&&(ee=i.RGBA16I),V===i.INT&&(ee=i.RGBA32I)),b===i.RGB&&(V===i.UNSIGNED_SHORT&&we&&(ee=we.RGB16_EXT),V===i.SHORT&&we&&(ee=we.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),b===i.RGBA){let te=xe?Wo:Pt.getTransfer(se);V===i.FLOAT&&(ee=i.RGBA32F),V===i.HALF_FLOAT&&(ee=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ee=te===Ht?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&we&&(ee=we.RGBA16_EXT),V===i.SHORT&&we&&(ee=we.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function v(C,b){let V;return C?b===null||b===Xi||b===_r?V=i.DEPTH24_STENCIL8:b===Ci?V=i.DEPTH32F_STENCIL8:b===oo&&(V=i.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Xi||b===_r?V=i.DEPTH_COMPONENT24:b===Ci?V=i.DEPTH_COMPONENT32F:b===oo&&(V=i.DEPTH_COMPONENT16),V}function T(C,b){return M(C)===!0||C.isFramebufferTexture&&C.minFilter!==On&&C.minFilter!==si?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function U(C){let b=new WeakRef(C);n.get(C).__ref=b,p.add(b),_.register(C,b,b)}function P(C){let b=n.get(C).__ref;b!==void 0&&(p.delete(b),_.unregister(b))}function R(C){X(C.target)}function O(C){D(C.target)}function X(C){C.removeEventListener("dispose",R),P(C),K(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function D(C){C.removeEventListener("dispose",O),P(C),he(C)}function k(){for(let C of p){let b=C.deref();b!==void 0&&(b.isRenderTarget===!0?D(b):X(b))}p.clear(),u.clear()}function K(C){let b=n.get(C);if(b.__webglInit===void 0)return;let V=C.source,fe=d.get(V);if(fe){let se=fe[b.__cacheKey];se.usedTimes--,se.usedTimes===0&&W(C),Object.keys(fe).length===0&&d.delete(V)}n.remove(C)}function W(C){let b=n.get(C);i.deleteTexture(b.__webglTexture);let V=C.source,fe=d.get(V);delete fe[b.__cacheKey],o.memory.textures--}function he(C){let b=n.get(C);b.__depthDisposeCallback&&b.__depthDisposeCallback();let V=C.depthTexture;if(V&&V.renderTarget===C&&X(V),C.isWebGLCubeRenderTarget)for(let se=0;se<6;se++){if(Array.isArray(b.__webglFramebuffer[se]))for(let xe=0;xe<b.__webglFramebuffer[se].length;xe++)i.deleteFramebuffer(b.__webglFramebuffer[se][xe]);else i.deleteFramebuffer(b.__webglFramebuffer[se]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[se])}else{if(Array.isArray(b.__webglFramebuffer))for(let se=0;se<b.__webglFramebuffer.length;se++)i.deleteFramebuffer(b.__webglFramebuffer[se]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let se=0;se<b.__webglColorRenderbuffer.length;se++)b.__webglColorRenderbuffer[se]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[se]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let fe=C.textures;for(let se=0,xe=fe.length;se<xe;se++){let we=n.get(fe[se]);we.__webglTexture&&(i.deleteTexture(we.__webglTexture),o.memory.textures--),n.remove(fe[se])}n.remove(C)}let j=0;function re(){j=0}function le(){return j}function Ie(C){j=C}function Ye(){let C=j;return C>=s.maxTextures&&st("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),j+=1,C}function $(C){let b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.mipmapsAutoUpdate),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function Ee(C,b){let V=n.get(C);if(C.isVideoTexture&&Mn(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&V.__version!==C.version){let fe=C.image;if(fe===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(V,C,b);return}}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+b)}function Ge(C,b){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ge(V,C,b);return}else C.isExternalTexture&&(V.__webglTexture=C.sourceTexture?C.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+b)}function tt(C,b){let V=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&V.__version!==C.version){ge(V,C,b);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+b)}function Pe(C,b){let V=n.get(C);if(C.version>0&&V.__version!==C.version){ze(V,C,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+b)}let nt={[Ll]:i.REPEAT,[es]:i.CLAMP_TO_EDGE,[Dl]:i.MIRRORED_REPEAT},ln={[On]:i.NEAREST,[T0]:i.NEAREST_MIPMAP_NEAREST,[ba]:i.NEAREST_MIPMAP_LINEAR,[si]:i.LINEAR,[dc]:i.LINEAR_MIPMAP_NEAREST,[Cs]:i.LINEAR_MIPMAP_LINEAR},rt={[C0]:i.NEVER,[Hu]:i.ALWAYS,[I0]:i.LESS,[Gu]:i.LEQUAL,[P0]:i.EQUAL,[Vu]:i.GEQUAL,[L0]:i.GREATER,[D0]:i.NOTEQUAL};function Mt(C,b){if(b.type===Ci&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===si||b.magFilter===dc||b.magFilter===ba||b.magFilter===Cs||b.minFilter===si||b.minFilter===dc||b.minFilter===ba||b.minFilter===Cs)&&st("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,nt[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,nt[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,nt[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ln[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ln[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,rt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===On||b.minFilter!==ba&&b.minFilter!==Cs||b.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(C,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function wt(C,b){let V=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",R),U(b));let fe=b.source,se=d.get(fe);se===void 0&&(se={},d.set(fe,se));let xe=$(b);if(xe!==C.__cacheKey){se[xe]===void 0&&(se[xe]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,V=!0),se[xe].usedTimes++;let we=se[C.__cacheKey];we!==void 0&&(se[C.__cacheKey].usedTimes--,we.usedTimes===0&&W(b)),C.__cacheKey=xe,C.__webglTexture=se[xe].texture}return V}function oe(C,b,V){return Math.floor(Math.floor(C/V)/b)}function ye(C,b,V,fe){let xe=C.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,V,fe,b.data);else{xe.sort((N,ne)=>N.start-ne.start);let we=0;for(let N=1;N<xe.length;N++){let ne=xe[we],Q=xe[N],Me=ne.start+ne.count,me=oe(Q.start,b.width,4),_e=oe(ne.start,b.width,4);Q.start<=Me+1&&me===_e&&oe(Q.start+Q.count-1,b.width,4)===me?ne.count=Math.max(ne.count,Q.start+Q.count-ne.start):(++we,xe[we]=Q)}xe.length=we+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),ve=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let N=0,ne=xe.length;N<ne;N++){let Q=xe[N],Me=Math.floor(Q.start/4),me=Math.ceil(Q.count/4),_e=Me%b.width,Ke=Math.floor(Me/b.width),yt=me,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ke),t.texSubImage2D(i.TEXTURE_2D,0,_e,Ke,yt,de,V,fe,b.data)}C.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,ve)}}function ge(C,b,V){let fe=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(fe=i.TEXTURE_3D);let se=wt(C,b),xe=b.source;t.bindTexture(fe,C.__webglTexture,i.TEXTURE0+V);let we=n.get(xe);if(xe.version!==we.__version||se===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let de=Pt.getPrimaries(Pt.workingColorSpace),je=b.colorSpace===Ps?null:Pt.getPrimaries(b.colorSpace),_t=b.colorSpace===Ps||de===je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let te=y(b.image,!1,s.maxTextureSize);te=it(b,te);let ve=r.convert(b.format,b.colorSpace),N=r.convert(b.type),ne=E(b.internalFormat,ve,N,b.normalized,b.colorSpace,b.isVideoTexture);Mt(fe,b);let Q,Me=b.mipmaps,me=b.isVideoTexture!==!0,_e=we.__version===void 0||se===!0,Ke=xe.dataReady,yt=T(b,te);if(b.isDepthTexture)ne=v(b.format===Is,b.type),_e&&(me?t.texStorage2D(i.TEXTURE_2D,1,ne,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,ne,te.width,te.height,0,ve,N,null));else if(b.isDataTexture)if(Me.length>0){me&&_e&&t.texStorage2D(i.TEXTURE_2D,yt,ne,Me[0].width,Me[0].height);for(let de=0,je=Me.length;de<je;de++)Q=Me[de],me?Ke&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Q.width,Q.height,ve,N,Q.data):t.texImage2D(i.TEXTURE_2D,de,ne,Q.width,Q.height,0,ve,N,Q.data);b.generateMipmaps=!1}else me?(_e&&t.texStorage2D(i.TEXTURE_2D,yt,ne,te.width,te.height),Ke&&ye(b,te,ve,N)):t.texImage2D(i.TEXTURE_2D,0,ne,te.width,te.height,0,ve,N,te.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){me&&_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,yt,ne,Me[0].width,Me[0].height,te.depth);for(let de=0,je=Me.length;de<je;de++)if(Q=Me[de],b.format!==Yi)if(ve!==null)if(me){if(Ke)if(b.layerUpdates.size>0){let _t=$u(Q.width,Q.height,b.format,b.type);for(let Le of b.layerUpdates){let qt=Q.data.subarray(Le*_t/Q.data.BYTES_PER_ELEMENT,(Le+1)*_t/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Le,Q.width,Q.height,1,ve,qt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Q.width,Q.height,te.depth,ve,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,ne,Q.width,Q.height,te.depth,0,Q.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else me?Ke&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,Q.width,Q.height,te.depth,ve,N,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,ne,Q.width,Q.height,te.depth,0,ve,N,Q.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{me&&_e&&t.texStorage2D(i.TEXTURE_2D,yt,ne,Me[0].width,Me[0].height);for(let de=0,je=Me.length;de<je;de++)Q=Me[de],b.format!==Yi?ve!==null?me?Ke&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,Q.width,Q.height,ve,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,de,ne,Q.width,Q.height,0,Q.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):me?Ke&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Q.width,Q.height,ve,N,Q.data):t.texImage2D(i.TEXTURE_2D,de,ne,Q.width,Q.height,0,ve,N,Q.data)}else if(b.isDataArrayTexture)if(me){if(_e&&t.texStorage3D(i.TEXTURE_2D_ARRAY,yt,ne,te.width,te.height,te.depth),Ke)if(b.layerUpdates.size>0){let de=$u(te.width,te.height,b.format,b.type);for(let je of b.layerUpdates){let _t=te.data.subarray(je*de/te.data.BYTES_PER_ELEMENT,(je+1)*de/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,je,te.width,te.height,1,ve,N,_t)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,ve,N,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ne,te.width,te.height,te.depth,0,ve,N,te.data);else if(b.isData3DTexture)me?(_e&&t.texStorage3D(i.TEXTURE_3D,yt,ne,te.width,te.height,te.depth),Ke&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,ve,N,te.data)):t.texImage3D(i.TEXTURE_3D,0,ne,te.width,te.height,te.depth,0,ve,N,te.data);else if(b.isFramebufferTexture){if(_e)if(me)t.texStorage2D(i.TEXTURE_2D,yt,ne,te.width,te.height);else{let de=te.width,je=te.height;for(let _t=0;_t<yt;_t++)t.texImage2D(i.TEXTURE_2D,_t,ne,de,je,0,ve,N,null),de>>=1,je>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let de=i.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),te.parentNode!==de){de.appendChild(te),u.add(b),de.onpaint=je=>{let _t=je.changedElements;for(let Le of u)_t.includes(Le.image)&&(Le.needsUpdate=!0)},de.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,te);else{let _t=i.RGBA,Le=i.RGBA,qt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,_t,Le,qt,te)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Me.length>0){if(me&&_e){let de=ut(Me[0]);t.texStorage2D(i.TEXTURE_2D,yt,ne,de.width,de.height)}for(let de=0,je=Me.length;de<je;de++)Q=Me[de],me?Ke&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ve,N,Q):t.texImage2D(i.TEXTURE_2D,de,ne,ve,N,Q);b.generateMipmaps=!1}else if(me){if(_e){let de=ut(te);t.texStorage2D(i.TEXTURE_2D,yt,ne,de.width,de.height)}Ke&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ve,N,te)}else t.texImage2D(i.TEXTURE_2D,0,ne,ve,N,te);M(b)&&b.mipmapsAutoUpdate===!0&&S(fe),we.__version=xe.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ze(C,b,V){if(b.image.length!==6)return;let fe=wt(C,b),se=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+V);let xe=n.get(se);if(se.version!==xe.__version||fe===!0){t.activeTexture(i.TEXTURE0+V);let we=Pt.getPrimaries(Pt.workingColorSpace),ee=b.colorSpace===Ps?null:Pt.getPrimaries(b.colorSpace),te=b.colorSpace===Ps||we===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let ve=b.isCompressedTexture||b.image[0].isCompressedTexture,N=b.image[0]&&b.image[0].isDataTexture,ne=[];for(let Le=0;Le<6;Le++)!ve&&!N?ne[Le]=y(b.image[Le],!0,s.maxCubemapSize):ne[Le]=N?b.image[Le].image:b.image[Le],ne[Le]=it(b,ne[Le]);let Q=ne[0],Me=r.convert(b.format,b.colorSpace),me=r.convert(b.type),_e=E(b.internalFormat,Me,me,b.normalized,b.colorSpace),Ke=b.isVideoTexture!==!0,yt=xe.__version===void 0||fe===!0,de=se.dataReady,je=T(b,Q);Mt(i.TEXTURE_CUBE_MAP,b);let _t;if(b.isDepthTexture){if(_e=v(b.format===Is,b.type),yt)if(Ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,_e,Q.width,Q.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,_e,Q.width,Q.height,0,Me,me,null)}else if(ve){Ke&&yt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,je,_e,Q.width,Q.height);for(let Le=0;Le<6;Le++){_t=ne[Le].mipmaps;for(let qt=0;qt<_t.length;qt++){let Nn=_t[qt];b.format!==Yi?Me!==null?Ke?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,qt,0,0,Nn.width,Nn.height,Me,Nn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,qt,_e,Nn.width,Nn.height,0,Nn.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,qt,0,0,Nn.width,Nn.height,Me,me,Nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,qt,_e,Nn.width,Nn.height,0,Me,me,Nn.data)}}}else{if(_t=b.mipmaps,Ke&&yt){_t.length>0&&je++;let Le=ut(ne[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,je,_e,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(N){Ke?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,ne[Le].width,ne[Le].height,Me,me,ne[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,_e,ne[Le].width,ne[Le].height,0,Me,me,ne[Le].data);for(let qt=0;qt<_t.length;qt++){let ks=_t[qt].image[Le].image;Ke?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,qt+1,0,0,ks.width,ks.height,Me,me,ks.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,qt+1,_e,ks.width,ks.height,0,Me,me,ks.data)}}else{Ke?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Me,me,ne[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,_e,Me,me,ne[Le]);for(let qt=0;qt<_t.length;qt++){let Nn=_t[qt];Ke?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,qt+1,0,0,Me,me,Nn.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,qt+1,_e,Me,me,Nn.image[Le])}}}M(b)&&b.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),xe.__version=se.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function Re(C,b,V,fe,se,xe){let we=r.convert(V.format,V.colorSpace),ee=r.convert(V.type),te=E(V.internalFormat,we,ee,V.normalized,V.colorSpace),ve=n.get(b),N=n.get(V);if(N.__renderTarget=b,!ve.__hasExternalTextures){let ne=Math.max(1,b.width>>xe),Q=Math.max(1,b.height>>xe);se===i.TEXTURE_3D||se===i.TEXTURE_2D_ARRAY?t.texImage3D(se,xe,te,ne,Q,b.depth,0,we,ee,null):t.texImage2D(se,xe,te,ne,Q,0,we,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,C),be(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,se,N.__webglTexture,0,Qt(b)):(se===i.TEXTURE_2D||se>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,se,N.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(C,b,V){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){let fe=b.depthTexture,se=fe&&fe.isDepthTexture?fe.type:null,xe=v(b.stencilBuffer,se),we=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;be(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt(b),xe,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt(b),xe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,xe,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,we,i.RENDERBUFFER,C)}else{let fe=b.textures;for(let se=0;se<fe.length;se++){let xe=fe[se],we=r.convert(xe.format,xe.colorSpace),ee=r.convert(xe.type),te=E(xe.internalFormat,we,ee,xe.normalized,xe.colorSpace);be(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt(b),te,b.width,b.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt(b),te,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,te,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ze(C,b,V){let fe=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let se=n.get(b.depthTexture);se.__renderTarget=b;let xe=fe?b.depthTexture.image[0]:b.depthTexture.image;(!se.__webglTexture||xe.width!==b.width||xe.height!==b.height)&&(xe.width=b.width,xe.height=b.height,b.depthTexture.needsUpdate=!0),fe?Pe(b.depthTexture,0):Ee(b.depthTexture,0);let we=se.__webglTexture,ee=Qt(b),te=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,ve=b.depthTexture.format===Is?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===ws)be(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,te,we,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ve,te,we,0);else if(b.depthTexture.format===Is)be(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,te,we,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,ve,te,we,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tt(C){let b=n.get(C),V=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){let fe=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),fe){let se=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,fe.removeEventListener("dispose",se)};fe.addEventListener("dispose",se),b.__depthDisposeCallback=se}b.__boundDepthTexture=fe}if(C.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let fe=0;fe<6;fe++)Ze(b.__webglFramebuffer[fe],C,fe);else C.texture.mipmaps.length>0?Ze(b.__webglFramebuffer[0],C,0):Ze(b.__webglFramebuffer,C,0);else if(V){b.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[fe]),b.__webglDepthbuffer[fe]===void 0)b.__webglDepthbuffer[fe]=i.createRenderbuffer(),pt(b.__webglDepthbuffer[fe],C,!1);else{let se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,xe)}}else if(C.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),pt(b.__webglDepthbuffer,C,!1);else{let se=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Rt(C,b,V){let fe=n.get(C);b!==void 0&&Re(fe.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Tt(C)}function zt(C){let b=C.texture,V=n.get(C),fe=n.get(b);C.addEventListener("dispose",O),U(C);let se=C.textures,xe=C.isWebGLCubeRenderTarget===!0,we=se.length>1;if(we||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=b.version,o.memory.textures++),xe){V.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(b.mipmaps.length>0){V.__webglFramebuffer[ee]=[];for(let te=0;te<b.mipmaps.length;te++)V.__webglFramebuffer[ee][te]=i.createFramebuffer()}else V.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let ee=0;ee<b.mipmaps.length;ee++)V.__webglFramebuffer[ee]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(we)for(let ee=0,te=se.length;ee<te;ee++){let ve=n.get(se[ee]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&be(C)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ee=0;ee<se.length;ee++){let te=se[ee];V.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ee]);let ve=r.convert(te.format,te.colorSpace),N=r.convert(te.type),ne=E(te.internalFormat,ve,N,te.normalized,te.colorSpace,C.isXRRenderTarget===!0),Q=Qt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,ne,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,V.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),pt(V.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,b);for(let ee=0;ee<6;ee++)if(b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)Re(V.__webglFramebuffer[ee][te],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else Re(V.__webglFramebuffer[ee],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);M(b)?S(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(we){for(let ee=0,te=se.length;ee<te;ee++){let ve=se[ee],N=n.get(ve),ne=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ne=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,N.__webglTexture),Mt(ne,ve),Re(V.__webglFramebuffer,C,ve,i.COLOR_ATTACHMENT0+ee,ne,0),M(ve)&&S(ne)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ee=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,fe.__webglTexture),Mt(ee,b),b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)Re(V.__webglFramebuffer[te],C,b,i.COLOR_ATTACHMENT0,ee,te);else Re(V.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,ee,0);M(b)?S(ee):b.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}C.depthBuffer&&Tt(C)}function B(C){let b=C.textures;for(let V=0,fe=b.length;V<fe;V++){let se=b[V];if(M(se)&&se.mipmapsAutoUpdate===!0){let xe=A(C),we=n.get(se).__webglTexture;t.bindTexture(xe,we),S(xe),t.unbindTexture()}}}let wn=[];function bt(C){if(C.samples>0){if(be(C)===!1){let b=C.textures,V=C.width,fe=C.height,se=i.COLOR_BUFFER_BIT,xe=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=n.get(C),ee=b.length>1;if(ee)for(let ve=0;ve<b.length;ve++)t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,we.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglFramebuffer);for(let ve=0;ve<b.length;ve++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(se|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(se|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,we.__webglColorRenderbuffer[ve]);let N=n.get(b[ve]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,V,fe,0,0,V,fe,se,i.NEAREST),c===!0&&(wn.length=0,wn.push(i.COLOR_ATTACHMENT0+ve),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&wn.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,wn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let ve=0;ve<b.length;ve++){t.bindFramebuffer(i.FRAMEBUFFER,we.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.RENDERBUFFER,we.__webglColorRenderbuffer[ve]);let N=n.get(b[ve]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,we.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ve,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,we.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Qt(C){return Math.min(s.maxSamples,C.samples)}function be(C){let b=n.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Mn(C){let b=o.render.frame;h.get(C)!==b&&(h.set(C,b),C.update())}function it(C,b){let V=C.colorSpace,fe=C.format,se=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||V!==Ho&&V!==Ps&&(Pt.getTransfer(V)===Ht?(fe!==Yi||se!==hi)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ct("WebGLTextures: Unsupported texture color space:",V)),b}function ut(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=Ye,this.resetTextureUnits=re,this.getTextureUnits=le,this.setTextureUnits=Ie,this.setTexture2D=Ee,this.setTexture2DArray=Ge,this.setTexture3D=tt,this.setTextureCube=Pe,this.rebindTextures=Rt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=be,this.dispose=k}function k2(i,e){function t(n,s=Ps){let r,o=Pt.getTransfer(s);if(n===hi)return i.UNSIGNED_BYTE;if(n===mc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===gc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ou)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uu)return i.BYTE;if(n===Fu)return i.SHORT;if(n===oo)return i.UNSIGNED_SHORT;if(n===pc)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===Ci)return i.FLOAT;if(n===qi)return i.HALF_FLOAT;if(n===zu)return i.ALPHA;if(n===ku)return i.RGB;if(n===Yi)return i.RGBA;if(n===ws)return i.DEPTH_COMPONENT;if(n===Is)return i.DEPTH_STENCIL;if(n===xc)return i.RED;if(n===_c)return i.RED_INTEGER;if(n===$s)return i.RG;if(n===yc)return i.RG_INTEGER;if(n===vc)return i.RGBA_INTEGER;if(n===wa||n===Ta||n===Ea||n===Aa)if(o===Ht)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ea)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Mc||n===Sc||n===bc||n===wc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Mc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tc||n===Ec||n===Ac||n===Rc||n===Cc||n===Ra||n===Ic)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Tc||n===Ec)return o===Ht?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ac)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Rc)return r.COMPRESSED_R11_EAC;if(n===Cc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ra)return r.COMPRESSED_RG11_EAC;if(n===Ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Pc||n===Lc||n===Dc||n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===zc||n===kc||n===Gc||n===Vc||n===Hc||n===Wc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Pc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Oc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===zc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===kc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wc)return o===Ht?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xc||n===qc||n===Yc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Xc)return o===Ht?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===qc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zc||n===Jc||n===Ca||n===Kc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Jc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ca)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Kc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var G2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V2=`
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

}`,lf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ra(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ri({vertexShader:G2,fragmentShader:V2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new jn(new as(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cf=class extends ts{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,p=null,_=typeof XRWebGLBinding<"u",m=new lf,g={},y=t.getContextAttributes(),M=null,S=null,A=[],E=[],v=new Ae,T=null,U=null,P=new Vn;P.viewport=new on;let R=new Vn;R.viewport=new on;let O=[P,R],X=new cc,D=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let Ee=A[$];return Ee===void 0&&(Ee=new qr,A[$]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function($){let Ee=A[$];return Ee===void 0&&(Ee=new qr,A[$]=Ee),Ee.getGripSpace()},this.getHand=function($){let Ee=A[$];return Ee===void 0&&(Ee=new qr,A[$]=Ee),Ee.getHandSpace()};function K($){let Ee=E.indexOf($.inputSource);if(Ee===-1)return;let Ge=A[Ee];Ge!==void 0&&(Ge.update($.inputSource,$.frame,l||o),Ge.dispatchEvent({type:$.type,data:$.inputSource}))}function W(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",he);for(let $=0;$<A.length;$++){let Ee=E[$];Ee!==null&&(E[$]=null,A[$].disconnect(Ee))}D=null,k=null,m.reset();for(let $ in g)delete g[$];if(e.setRenderTarget(M),d=null,f=null,u=null,s=null,S=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(v.width,v.height,!1),U!==null){let $=U.camera;$.fov=U.fov,$.zoom=U.zoom,$.updateProjectionMatrix(),U=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",W),s.addEventListener("inputsourceschange",he),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ge=null,tt=null,Pe=null;y.depth&&(Pe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ge=y.stencil?Is:ws,tt=y.stencil?_r:Xi);let nt={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(nt),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new oi(f.textureWidth,f.textureHeight,{format:Yi,type:hi,depthTexture:new As(f.textureWidth,f.textureHeight,tt,void 0,void 0,void 0,void 0,void 0,void 0,Ge),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ge={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,Ge),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new oi(d.framebufferWidth,d.framebufferHeight,{format:Yi,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ye.setContext(s),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function he($){for(let Ee=0;Ee<$.removed.length;Ee++){let Ge=$.removed[Ee],tt=E.indexOf(Ge);tt>=0&&(E[tt]=null,A[tt].disconnect(Ge))}for(let Ee=0;Ee<$.added.length;Ee++){let Ge=$.added[Ee],tt=E.indexOf(Ge);if(tt===-1){for(let nt=0;nt<A.length;nt++)if(nt>=E.length){E.push(Ge),tt=nt;break}else if(E[nt]===null){E[nt]=Ge,tt=nt;break}if(tt===-1)break}let Pe=A[tt];Pe&&Pe.connect(Ge)}}function j($,Ee){Ee===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(Ee.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let Ee=$.near,Ge=$.far;m.texture!==null&&(m.depthNear>0&&(Ee=m.depthNear),m.depthFar>0&&(Ge=m.depthFar)),X.near=R.near=P.near=Ee,X.far=R.far=P.far=Ge,(D!==X.near||k!==X.far)&&(s.updateRenderState({depthNear:X.near,depthFar:X.far}),D=X.near,k=X.far),X.layers.mask=$.layers.mask|6,P.layers.mask=X.layers.mask&-5,R.layers.mask=X.layers.mask&-3;let tt=$.parent,Pe=X.cameras;j(X,tt);for(let nt=0;nt<Pe.length;nt++)j(Pe[nt],tt);X.projectionMatrix.copy(P.projectionMatrix),X.projectionMatrixInverse.copy(P.projectionMatrixInverse),U===null&&$.isPerspectiveCamera&&(U={camera:$,fov:$.fov,zoom:$.zoom}),re($,X,tt)};function re($,Ee,Ge){Ge===null?$.matrix.copy(Ee.matrixWorld):($.matrix.copy(Ge.matrixWorld),$.matrix.invert(),$.matrix.multiply(Ee.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(Ee.projectionMatrix),$.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ul*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return X},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(X)},this.getCameraTexture=function($){return g[$]};let le=null;function Ie($,Ee){if(h=Ee.getViewerPose(l||o),p=Ee,h!==null){let Ge=h.views;d!==null&&(e.setRenderTargetFramebuffer(S,d.framebuffer),e.setRenderTarget(S));let tt=!1;Ge.length!==X.cameras.length&&(X.cameras.length=0,tt=!0);for(let rt=0;rt<Ge.length;rt++){let Mt=Ge[rt],wt=null;if(d!==null)wt=d.getViewport(Mt);else{let ye=u.getViewSubImage(f,Mt);wt=ye.viewport,rt===0&&(e.setRenderTargetTextures(S,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(S))}let oe=O[rt];oe===void 0&&(oe=new Vn,oe.layers.enable(rt),oe.viewport=new on,O[rt]=oe),oe.matrix.fromArray(Mt.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Mt.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(wt.x,wt.y,wt.width,wt.height),rt===0&&(X.matrix.copy(oe.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale)),tt===!0&&X.cameras.push(oe)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let rt=u.getDepthInformation(Ge[0]);rt&&rt.isValid&&rt.texture&&m.init(rt,s.renderState)}if(Pe&&Pe.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let rt=0;rt<Ge.length;rt++){let Mt=Ge[rt].camera;if(Mt){let wt=g[Mt];wt||(wt=new ra,g[Mt]=wt);let oe=u.getCameraImage(Mt);wt.sourceTexture=oe}}}}for(let Ge=0;Ge<A.length;Ge++){let tt=E[Ge],Pe=A[Ge];tt!==null&&Pe!==void 0&&Pe.update(tt,Ee,l||o)}le&&le($,Ee),Ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ee}),p=null}let Ye=new mp;Ye.setAnimationLoop(Ie),this.setAnimationLoop=function($){le=$},this.dispose=function(){}}},H2=new Ut,Tp=new ht;Tp.set(-1,0,0,0,1,0,0,0,1);function W2(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ju(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,M,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?c(m,g,y,M):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ai&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ai&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),M=y.envMap,S=y.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(H2.makeRotationFromEuler(S)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Tp),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,y,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ai&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function X2(i,e,t,n){let s={},r={};function o(y,M){let S=M.program;n.uniformBlockBinding(y,S,s[y.id])}function a(y,M){let S=s[y.id];S===void 0&&(p(y),S=c(y),s[y.id]=S,y.addEventListener("dispose",m));let A=M.program;n.updateUBOMapping(y,A);let E=e.render.frame;r[y.id]!==E&&(l(y),r[y.id]=E)}function c(y){let M=i.createBuffer(),S=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(y){let M=s[y.id],S=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,v=S.length;E<v;E++){let T=S[E];if(Array.isArray(T))for(let U=0,P=T.length;U<P;U++)h(T[U],E,U,A);else h(T,E,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,M,S,A){if(f(y,M,S,A)===!0){let E=y.__offset,v=y.value;if(Array.isArray(v)){let T=0;for(let U=0;U<v.length;U++){let P=v[U],R=_(P,!0);u(P,y.__data,T),T+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,y.__data)}}function u(y,M,S){typeof y=="number"||typeof y=="boolean"?M[S]=y:y.isMatrix3?(M[S]=y.elements[0],M[S+1]=y.elements[1],M[S+2]=y.elements[2],M[S+3]=0,M[S+4]=y.elements[3],M[S+5]=y.elements[4],M[S+6]=y.elements[5],M[S+7]=0,M[S+8]=y.elements[6],M[S+9]=y.elements[7],M[S+10]=y.elements[8],M[S+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-S),S):y.toArray(M,S)}function f(y,M,S,A){let E=y.value,v=M+"_"+S;if(Array.isArray(E)){A[v]===void 0&&(A[v]=[]);let T=A[v],U=!1;for(let P=0;P<E.length;P++)d(E[P],T,P)===!0&&(U=!0);return U}return d(E,A,v)}function d(y,M,S){if(M[S]===void 0)return typeof y=="number"||typeof y=="boolean"?M[S]=y:ArrayBuffer.isView(y)?M[S]=y.slice():M[S]=y.clone(),!0;{let A=M[S];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return M[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function p(y){let M=y.uniforms,S=0,A=16;for(let v=0,T=M.length;v<T;v++){let U=Array.isArray(M[v])?M[v]:[M[v]];for(let P=0,R=U.length;P<R;P++){let O=U[P],X=Array.isArray(O.value)?O.value:[O.value],D=Array.isArray(M[v])||Array.isArray(O.value),k=S;for(let W=0,he=X.length;W<he;W++){let j=X[W],re=_(j,D),le=S%A,Ie=le%re.boundary,Ye=le+Ie;S+=Ie,Ye!==0&&A-Ye<re.storage&&(S+=A-Ye),W===0&&(k=S),S+=re.storage}let K=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new K((S-k)/Float32Array.BYTES_PER_ELEMENT),O.__offset=k}}let E=S%A;return E>0&&(S+=A-E),y.__size=S,y.__cache={},this}function _(y,M){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):st("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(y){let M=y.target;M.removeEventListener("dispose",m),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var q2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),hs=null;function Y2(){return hs===null&&(hs=new Qo(q2,16,16,$s,qi),hs.name="DFG_LUT",hs.minFilter=si,hs.magFilter=si,hs.wrapS=es,hs.wrapT=es,hs.generateMipmaps=!1,hs.needsUpdate=!0),hs}var th=class{constructor(e={}){let{canvas:t=U0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=hi}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=d,m=new Set([vc,yc,_c]),g=new Set([hi,Xi,oo,_r,mc,gc]),y=new Uint32Array(4),M=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},A=null,E=null,v=[],T=[],U=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,R=!1,O=null,X=null,D=null,k=null;this._outputColorSpace=ii;let K=0,W=0,he=null,j=-1,re=null,le=new on,Ie=new on,Ye=null,$=new mt(0),Ee=0,Ge=t.width,tt=t.height,Pe=1,nt=null,ln=null,rt=new on(0,0,Ge,tt),Mt=new on(0,0,Ge,tt),wt=!1,oe=new rs,ye=new zl,ge=!1,ze=!1,Re=new Ut,pt=new z,Ze=new on,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Rt=!1;function zt(){return he===null?Pe:1}let B=n;function wn(w,F){return t.getContext(w,F)}let bt,Qt,be,Mn,it,ut,C,b,V,fe,se,xe,we,ee,te,ve,N,ne,Q,Me,me,_e,Ke;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",je,!1),t.addEventListener("webglcontextrestored",_t,!1),t.addEventListener("webglcontextcreationerror",Le,!1),B===null){let F="webgl2";if(B=wn(F,w),B===null)throw wn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}yt()}catch(w){throw t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",_t,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),ct("WebGLRenderer: "+w.message),w}function yt(){bt=new sy(B),bt.init(),me=new k2(B,bt),Qt=new Y_(B,bt,e,me),be=new B2(B,bt),Qt.reversedDepthBuffer&&f&&be.buffers.depth.setReversed(!0),X=B.createFramebuffer(),D=B.createFramebuffer(),k=B.createFramebuffer(),Mn=new ay(B),it=new w2,ut=new z2(B,bt,be,it,Qt,me,Mn),C=new iy(P),b=new cg(B),_e=new X_(B,b),V=new ry(B,b,Mn,_e),fe=new cy(B,V,b,_e,Mn),ne=new ly(B,Qt,ut),te=new Z_(it),se=new b2(P,C,bt,Qt,_e,te),xe=new W2(P,it),we=new E2,ee=new L2(bt),N=new W_(P,C,be,fe,p,c),ve=new O2(P,fe,Qt),Ke=new X2(B,Mn,Qt,be),Q=new q_(B,bt,Mn),Me=new oy(B,bt,Mn),Mn.programs=se.programs,P.capabilities=Qt,P.extensions=bt,P.properties=it,P.renderLists=we,P.shadowMap=ve,P.state=be,P.info=Mn}_!==hi&&(U=new uy(_,t.width,t.height,a,s,r));let de=new cf(P,B);this.xr=de,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let w=bt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=bt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Pe},this.setPixelRatio=function(w){w!==void 0&&(Pe=w,this.setSize(Ge,tt,!1))},this.getSize=function(w){return w.set(Ge,tt)},this.setSize=function(w,F,J=!0){if(de.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}Ge=w,tt=F,t.width=Math.floor(w*Pe),t.height=Math.floor(F*Pe),J===!0&&(t.style.width=w+"px",t.style.height=F+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(Ge*Pe,tt*Pe).floor()},this.setDrawingBufferSize=function(w,F,J){Ge=w,tt=F,Pe=J,t.width=Math.floor(w*J),t.height=Math.floor(F*J),this.setViewport(0,0,w,F)},this.setEffects=function(w){if(_===hi){ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let F=0;F<w.length;F++)if(w[F].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(le)},this.getViewport=function(w){return w.copy(rt)},this.setViewport=function(w,F,J,G){w.isVector4?rt.set(w.x,w.y,w.z,w.w):rt.set(w,F,J,G),be.viewport(le.copy(rt).multiplyScalar(zt()).round())},this.getScissor=function(w){return w.copy(Mt)},this.setScissor=function(w,F,J,G){w.isVector4?Mt.set(w.x,w.y,w.z,w.w):Mt.set(w,F,J,G),be.scissor(Ie.copy(Mt).multiplyScalar(zt()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(w){be.setScissorTest(wt=w)},this.setOpaqueSort=function(w){nt=w},this.setTransparentSort=function(w){ln=w},this.getClearColor=function(w){return w.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(w=!0,F=!0,J=!0){let G=0;if(w){let H=!1;if(he!==null){let Te=he.texture.format;H=m.has(Te)}if(H){let Te=he.texture.type,Ve=g.has(Te),Se=N.getClearColor(),Ne=N.getClearAlpha(),qe=Se.r,dt=Se.g,Ct=Se.b;Ve?(y[0]=qe,y[1]=dt,y[2]=Ct,y[3]=Ne,B.clearBufferuiv(B.COLOR,0,y)):(M[0]=qe,M[1]=dt,M[2]=Ct,M[3]=Ne,B.clearBufferiv(B.COLOR,0,M))}else G|=B.COLOR_BUFFER_BIT}F&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),O=w},this.dispose=function(){t.removeEventListener("webglcontextlost",je,!1),t.removeEventListener("webglcontextrestored",_t,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),N.dispose(),we.dispose(),ee.dispose(),ut.dispose(),it.dispose(),C.dispose(),fe.dispose(),V.dispose(),_e.dispose(),Ke.dispose(),se.dispose(),de.dispose(),de.removeEventListener("sessionstart",ud),de.removeEventListener("sessionend",fd),rr.stop()};function je(w){w.preventDefault(),qu("WebGLRenderer: Context Lost."),R=!0}function _t(){qu("WebGLRenderer: Context Restored."),R=!1;let w=Mn.autoReset,F=ve.enabled,J=ve.autoUpdate,G=ve.needsUpdate,H=ve.type;yt(),Mn.autoReset=w,ve.enabled=F,ve.autoUpdate=J,ve.needsUpdate=G,ve.type=H}function Le(w){ct("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function qt(w){let F=w.target;F.removeEventListener("dispose",qt),Nn(F)}function Nn(w){ks(w),it.remove(w)}function ks(w){let F=it.get(w).programs;F!==void 0&&(F.forEach(function(J){se.releaseProgram(J)}),w.isShaderMaterial&&se.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,J,G,H,Te){F===null&&(F=Tt);let Ve=H.isMesh&&H.matrixWorld.determinantAffine()<0,Se=Jm(w,F,J,G,H);be.setMaterial(G,Ve);let Ne=J.index,qe=1;if(G.wireframe===!0){if(Ne=V.getWireframeAttribute(J),Ne===void 0)return;qe=2}let dt=J.drawRange,Ct=J.attributes.position,He=dt.start*qe,It=(dt.start+dt.count)*qe;Te!==null&&(He=Math.max(He,Te.start*qe),It=Math.min(It,(Te.start+Te.count)*qe)),Ne!==null?(He=Math.max(He,0),It=Math.min(It,Ne.count)):Ct!=null&&(He=Math.max(He,0),It=Math.min(It,Ct.count));let Tn=It-He;if(Tn<0||Tn===1/0)return;_e.setup(H,G,Se,J,Ne);let rn,en=Q;if(Ne!==null&&(rn=b.get(Ne),en=Me,en.setIndex(rn)),H.isMesh)G.wireframe===!0?(be.setLineWidth(G.wireframeLinewidth*zt()),en.setMode(B.LINES)):en.setMode(B.TRIANGLES);else if(H.isLine){let Yn=G.linewidth;Yn===void 0&&(Yn=1),be.setLineWidth(Yn*zt()),H.isLineSegments?en.setMode(B.LINES):H.isLineLoop?en.setMode(B.LINE_LOOP):en.setMode(B.LINE_STRIP)}else H.isPoints?en.setMode(B.POINTS):H.isSprite&&en.setMode(B.TRIANGLES);if(H.isBatchedMesh)if(bt.get("WEBGL_multi_draw"))en.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Yn=H._multiDrawStarts,We=H._multiDrawCounts,ni=H._multiDrawCount,Vt=Ne?b.get(Ne).bytesPerElement:1,or=it.get(G).currentProgram.getUniforms();for(let Zn=0;Zn<ni;Zn++)or.setValue(B,"_gl_DrawID",Zn),en.render(Yn[Zn]/Vt,We[Zn])}else if(H.isInstancedMesh)en.renderInstances(He,Tn,H.count);else if(J.isInstancedBufferGeometry){let Yn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,We=Math.min(J.instanceCount,Yn);en.renderInstances(He,Tn,We)}else en.render(He,Tn)};function hd(w,F,J,G){O!==null&&w.isNodeMaterial&&O.setObject(G,w),ge===!0&&te.setState(w,J,!1),w.transparent===!0&&w.side===ls&&w.forceSinglePass===!1?(w.side=ai,w.needsUpdate=!0,Io(w,F,G),w.side=js,w.needsUpdate=!0,Io(w,F,G),w.side=ls):Io(w,F,G)}this.compile=function(w,F,J=null){J===null&&(J=w),O!==null&&O.renderStart(w,F,J),E=ee.get(J),E.init(F),T.push(E),J.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),w!==J&&w.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(E.pushLight(H),H.castShadow&&E.pushShadow(H))}),E.setupLights(),O!==null&&O.updateLights(E.state.lightsArray),ze=this.localClippingEnabled,ge=te.init(this.clippingPlanes,ze),ge===!0&&te.setGlobalState(this.clippingPlanes,F),O!==null&&ve.render(E.state.shadowsArray,J,F);let G=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let Te=H.material;if(Te)if(Array.isArray(Te))for(let Ve=0;Ve<Te.length;Ve++){let Se=Te[Ve];hd(Se,J,F,H),G.add(Se)}else hd(Te,J,F,H),G.add(Te)}),E=T.pop(),O!==null&&O.renderEnd(),G},this.compileAsync=function(w,F,J=null){let G=this.compile(w,F,J);return new Promise(H=>{function Te(){if(G.forEach(function(Ve){let Ne=it.get(Ve).currentProgram;(Ne===void 0||Ne.isReady())&&G.delete(Ve)}),G.size===0){H(w);return}setTimeout(Te,10)}bt.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Uh=null;function Ym(w){Uh&&Uh(w)}function ud(){rr.stop()}function fd(){rr.start()}let rr=new mp;rr.setAnimationLoop(Ym),typeof self<"u"&&rr.setContext(self),this.setAnimationLoop=function(w){Uh=w,de.setAnimationLoop(w),w===null?rr.stop():rr.start()},de.addEventListener("sessionstart",ud),de.addEventListener("sessionend",fd),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;O!==null&&O.renderStart(w,F);let J=de.enabled===!0&&de.isPresenting===!0,G=U!==null&&(he===null||J)&&U.begin(P,he);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(F),F=de.getCamera()),w.isScene===!0&&w.onBeforeRender(P,w,F,he),E=ee.get(w,T.length),E.init(F),E.state.textureUnits=ut.getTextureUnits(),T.push(E),Re.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?ye.setFromArrayCamera(F):oe.setFromProjectionMatrix(Re,Ai,F.reversedDepth),ze=this.localClippingEnabled,ge=te.init(this.clippingPlanes,ze),A=we.get(w,v.length),A.init(),v.push(A),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Ve=P.xr.getDepthSensingMesh();Ve!==null&&Fh(Ve,F,-1/0,P.sortObjects)}Fh(w,F,0,P.sortObjects),A.finish(),O!==null&&O.updateLights(E.state.lightsArray),P.sortObjects===!0&&A.sort(nt,ln),Rt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Rt&&N.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),ge===!0&&te.beginShadows();let H=E.state.shadowsArray;if(ve.render(H,w,F),ge===!0&&te.endShadows(),(G&&U.hasRenderPass())===!1){let Ve=A.opaque,Se=A.transmissive;if(E.setupLights(),F.isArrayCamera){let Ne=F.cameras;if(Se.length>0)for(let qe=0,dt=Ne.length;qe<dt;qe++){let Ct=Ne[qe];pd(Ve,Se,w,Ct)}Rt&&N.render(w);for(let qe=0,dt=Ne.length;qe<dt;qe++){let Ct=Ne[qe];dd(A,w,Ct,Ct.viewport)}}else Se.length>0&&pd(Ve,Se,w,F),Rt&&N.render(w),dd(A,w,F)}he!==null&&W===0&&(ut.updateMultisampleRenderTarget(he),ut.updateRenderTargetMipmap(he)),G&&U.end(P),w.isScene===!0&&w.onAfterRender(P,w,F),_e.resetDefaultState(),j=-1,re=null,T.pop(),T.length>0?(E=T[T.length-1],ut.setTextureUnits(E.state.textureUnits),ge===!0&&te.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,O!==null&&O.renderEnd()};function Fh(w,F,J,G){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Ve=F.isArrayCamera?ye:oe;if(!w.frustumCulled||w.intersectsFrustum(Ve)){G&&Ze.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Re);let Se=fe.update(w),Ne=w.material;Ne.visible&&A.push(w,Se,Ne,J,Ze.z,null,F)}}else if(w.isMesh||w.isLine||w.isPoints){let Ve=F.isArrayCamera?ye:oe;if(!w.frustumCulled||w.intersectsFrustum(Ve)){let Se=fe.update(w),Ne=w.material;if(G&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ze.copy(w.boundingSphere.center)):(Se.boundingSphere===null&&Se.computeBoundingSphere(),Ze.copy(Se.boundingSphere.center)),Ze.applyMatrix4(w.matrixWorld).applyMatrix4(Re)),Array.isArray(Ne)){let qe=Se.groups;for(let dt=0,Ct=qe.length;dt<Ct;dt++){let He=qe[dt],It=Ne[He.materialIndex];It&&It.visible&&A.push(w,Se,It,J,Ze.z,He,F)}}else Ne.visible&&A.push(w,Se,Ne,J,Ze.z,null,F)}}}let Te=w.children;for(let Ve=0,Se=Te.length;Ve<Se;Ve++)Fh(Te[Ve],F,J,G)}function dd(w,F,J,G){let{opaque:H,transmissive:Te,transparent:Ve}=w;E.setupLightsView(J),ge===!0&&te.setGlobalState(P.clippingPlanes,J),G&&be.viewport(le.copy(G)),H.length>0&&Ka(H,F,J),Te.length>0&&Ka(Te,F,J),Ve.length>0&&Ka(Ve,F,J),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function pd(w,F,J,G){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[G.id]===void 0){let He=bt.has("EXT_color_buffer_half_float")||bt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[G.id]=new oi(1,1,{generateMipmaps:!0,type:He?qi:hi,minFilter:Cs,samples:Math.max(4,Qt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pt.workingColorSpace})}let Te=E.state.transmissionRenderTarget[G.id],Ve=G.viewport||le;Te.setSize(Ve.z*P.transmissionResolutionScale,Ve.w*P.transmissionResolutionScale);let Se=P.getRenderTarget(),Ne=P.getActiveCubeFace(),qe=P.getActiveMipmapLevel();P.setRenderTarget(Te),P.getClearColor($),Ee=P.getClearAlpha(),Ee<1&&P.setClearColor(16777215,.5),P.clear(),Rt&&N.render(J);let dt=P.toneMapping;P.toneMapping=cs;let Ct=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),E.setupLightsView(G),ge===!0&&te.setGlobalState(P.clippingPlanes,G),Ka(w,J,G),ut.updateMultisampleRenderTarget(Te),ut.updateRenderTargetMipmap(Te),bt.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let It=0,Tn=F.length;It<Tn;It++){let rn=F[It],{object:en,geometry:Yn,material:We,group:ni}=rn;if(We.side===ls&&en.layers.test(G.layers)){let Vt=We.side;We.side=ai,We.needsUpdate=!0,md(en,J,G,Yn,We,ni),We.side=Vt,We.needsUpdate=!0,He=!0}}He===!0&&(ut.updateMultisampleRenderTarget(Te),ut.updateRenderTargetMipmap(Te))}P.setRenderTarget(Se,Ne,qe),P.setClearColor($,Ee),Ct!==void 0&&(G.viewport=Ct),P.toneMapping=dt}function Ka(w,F,J){let G=F.isScene===!0?F.overrideMaterial:null;for(let H=0,Te=w.length;H<Te;H++){let Ve=w[H],{object:Se,geometry:Ne,group:qe}=Ve,dt=Ve.material;dt.allowOverride===!0&&G!==null&&(dt=G),Se.layers.test(J.layers)&&md(Se,F,J,Ne,dt,qe)}}function md(w,F,J,G,H,Te){O!==null&&H.isNodeMaterial&&O.setObject(w,H),w.onBeforeRender(P,F,J,G,H,Te),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(P,F,J,G,w,Te),H.transparent===!0&&H.side===ls&&H.forceSinglePass===!1?(H.side=ai,H.needsUpdate=!0,P.renderBufferDirect(J,F,G,H,w,Te),H.side=js,H.needsUpdate=!0,P.renderBufferDirect(J,F,G,H,w,Te),H.side=ls):P.renderBufferDirect(J,F,G,H,w,Te),w.onAfterRender(P,F,J,G,H,Te)}function gd(w){let F=0;for(let J of w)J.texture!==null&&F++;return F}function Io(w,F,J){F.isScene!==!0&&(F=Tt);let G=it.get(w),H=E.state.lights,Te=E.state.shadowsArray,Ve=H.state.version,Se=se.getParameters(w,H.state,Te,F,J,E.state.lightProbeGridArray),Ne=se.getProgramCacheKey(Se),qe=G.programs;G.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let dt=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;G.envMap=C.get(w.envMap||G.environment,dt),G.envMapRotation=G.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,qe===void 0&&(w.addEventListener("dispose",qt),qe=new Map,G.programs=qe,G.programVariants=new Map);let Ct=qe.get(Ne);if(Ct!==void 0){if(G.currentProgram===Ct&&G.lightsStateVersion===Ve)return _d(w,Se),Ct}else Se.uniforms=se.getUniforms(w),O!==null&&w.isNodeMaterial&&O.build(w,J,Se),w.onBeforeCompile(Se,P),Ct=se.acquireProgram(Se,Ne),qe.set(Ne,Ct),G.uniforms=Se.uniforms;let He=G.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(He.clippingPlanes=te.uniform),_d(w,Se),G.needsLights=jm(w),G.lightsStateVersion=Ve,G.needsLights&&(He.ambientLightColor.value=H.state.ambient,He.lightProbe.value=H.state.probe,He.sunLights.value=H.state.sun,He.sunLightShadows.value=H.state.sunShadow,He.directionalLights.value=H.state.directional,He.directionalLightShadows.value=H.state.directionalShadow,He.spotLights.value=H.state.spot,He.spotLightShadows.value=H.state.spotShadow,He.rectAreaLights.value=H.state.rectArea,He.ltc_1.value=H.state.rectAreaLTC1,He.ltc_2.value=H.state.rectAreaLTC2,He.pointLights.value=H.state.point,He.pointLightShadows.value=H.state.pointShadow,He.hemisphereLights.value=H.state.hemi,He.sunShadowMatrix.value=H.state.sunShadowMatrix,He.sunShadowCascade.value=H.state.sunShadowCascade,He.directionalShadowMatrix.value=H.state.directionalShadowMatrix,He.spotLightMatrix.value=H.state.spotLightMatrix,He.spotLightMap.value=H.state.spotLightMap,He.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=gd(E.state.lightProbeGridArray),G.currentProgram=Ct,G.uniformsList=null,Ct}function Zm(w,F,J,G,H){let Te=it.get(w),Ve=Te.currentProgram.id+","+G+","+H,Se=Te.programVariants.get(Ve);return Se===void 0?(Se=Io(w,F,J),Te.programVariants.set(Ve,Se)):(Te.currentProgram=Se,Te.uniformsList=null,Te.outputColorSpace=G,Te.toneMapping=H),Se}function xd(w){if(w.uniformsList===null){let F=w.currentProgram.getUniforms();w.uniformsList=lo.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function _d(w,F){let J=it.get(w);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function Jm(w,F,J,G,H){F.isScene!==!0&&(F=Tt),ut.resetTextureUnits();let Te=F.fog,Ve=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,Se=he===null?P.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Pt.workingColorSpace,Ne=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,qe=C.get(G.envMap||Ve,Ne),dt=G.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ct=!!J.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),He=!!J.morphAttributes.position,It=!!J.morphAttributes.normal,Tn=!!J.morphAttributes.color,rn=cs;G.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(rn=P.toneMapping);let en=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,Yn=en!==void 0?en.length:0,We=it.get(G),ni=E.state.lights;if(ge===!0&&(ze===!0||w!==re)){let xn=w===re&&G.id===j;te.setState(G,w,xn)}let Vt=!1,or=!1;G.version===We.__version?We.needsLights&&We.lightsStateVersion!==ni.state.version||H.isBatchedMesh&&We.batching===!1||!H.isBatchedMesh&&We.batching===!0||H.isBatchedMesh&&We.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&We.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&We.instancing===!1||!H.isInstancedMesh&&We.instancing===!0||H.isSkinnedMesh&&We.skinning===!1||!H.isSkinnedMesh&&We.skinning===!0||H.isInstancedMesh&&We.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&We.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&We.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&We.instancingMorph===!1&&H.morphTexture!==null||We.envMap!==qe||G.fog===!0&&We.fog!==Te||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==te.numPlanes||We.numIntersection!==te.numIntersection)||We.vertexAlphas!==dt||We.vertexTangents!==Ct||We.morphTargets!==He||We.morphNormals!==It||We.morphColors!==Tn||We.morphTargetsCount!==Yn||We.numLightProbeGrids!==gd(E.state.lightProbeGridArray)?Vt=!0:(We.outputColorSpace!==Se||We.toneMapping!==rn)&&(or=!0):(Vt=!0,We.__version=G.version);let Zn=We.currentProgram;(Vt===!0||or===!0)&&(Zn=or===!0?Zm(G,F,H,Se,rn):Io(G,F,H),O&&G.isNodeMaterial&&O.onUpdateProgram(G,Zn,We));let ja=!1,Gs=!1,ar=!1,Nt=Zn.getUniforms(),Gn=We.uniforms;if(be.useProgram(Zn.program)&&(ja=!0,Gs=!0,ar=!0),G.id!==j&&(j=G.id,Gs=!0),ja||re!==w){be.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Nt.setValue(B,"projectionMatrix",w.projectionMatrix),Nt.setValue(B,"viewMatrix",w.matrixWorldInverse);let Un=Nt.map.cameraPosition;Un!==void 0&&Un.setValue(B,pt.setFromMatrixPosition(w.matrixWorld)),Qt.logarithmicDepthBuffer&&Nt.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Nt.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),re!==w&&(re=w,Gs=!0,ar=!0)}if(We.needsLights&&(ni.state.sunShadowMap.length>0&&Nt.setValue(B,"sunShadowMap",ni.state.sunShadowMap,ut),ni.state.directionalShadowMap.length>0&&Nt.setValue(B,"directionalShadowMap",ni.state.directionalShadowMap,ut),ni.state.spotShadowMap.length>0&&Nt.setValue(B,"spotShadowMap",ni.state.spotShadowMap,ut),ni.state.pointShadowMap.length>0&&Nt.setValue(B,"pointShadowMap",ni.state.pointShadowMap,ut)),H.isSkinnedMesh){Nt.setOptional(B,H,"bindMatrix"),Nt.setOptional(B,H,"bindMatrixInverse");let xn=H.skeleton;xn&&(xn.boneTexture===null&&xn.computeBoneTexture(),Nt.setValue(B,"boneTexture",xn.boneTexture,ut))}H.isBatchedMesh&&(Nt.setOptional(B,H,"batchingTexture"),Nt.setValue(B,"batchingTexture",H._matricesTexture,ut),Nt.setOptional(B,H,"batchingIdTexture"),Nt.setValue(B,"batchingIdTexture",H._indirectTexture,ut),Nt.setOptional(B,H,"batchingColorTexture"),H._colorsTexture!==null&&Nt.setValue(B,"batchingColorTexture",H._colorsTexture,ut));let ki=J.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&ne.update(H,J,Zn),(Gs||We.receiveShadow!==H.receiveShadow)&&(We.receiveShadow=H.receiveShadow,Nt.setValue(B,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(Gn.envMapIntensity.value=F.environmentIntensity),Gn.dfgLUT!==void 0&&(Gn.dfgLUT.value=Y2()),Gs){if(Nt.setValue(B,"toneMappingExposure",P.toneMappingExposure),We.needsLights&&Km(Gn,ar),Te&&G.fog===!0&&xe.refreshFogUniforms(Gn,Te),xe.refreshMaterialUniforms(Gn,G,Pe,tt,E.state.transmissionRenderTarget[w.id]),We.needsLights&&We.numLightProbeGrids>0){let xn=S,Un=0;for(let gs of E.state.lightProbeGridArray)gs.texture!==null&&(xn.textures[Un]=gs.texture,xn.min[Un]=gs.boundingBox.min,xn.max[Un]=gs.boundingBox.max,xn.resolution[Un]=gs.resolution,Un++);for(let gs in xn)xn[gs].length=Un;Gn.probesSH.value=xn.textures,Gn.probesMin.value=xn.min,Gn.probesMax.value=xn.max,Gn.probesResolution.value=xn.resolution}lo.upload(B,xd(We),Gn,ut)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(lo.upload(B,xd(We),Gn,ut),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Nt.setValue(B,"center",H.center),Nt.setValue(B,"modelViewMatrix",H.modelViewMatrix),Nt.setValue(B,"normalMatrix",H.normalMatrix),Nt.setValue(B,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let xn=G.uniformsGroups;for(let Un=0,gs=xn.length;Un<gs;Un++){let vd=xn[Un];Ke.update(vd,Zn),Ke.bind(vd,Zn)}}return Zn}function Km(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.sunLights.needsUpdate=F,w.sunLightShadows.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function jm(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(w,F,J){let G=it.get(w);G.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),it.get(w.texture).__webglTexture=F,it.get(w.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:J,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,F){let J=it.get(w);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,J=0){he=w,K=F,W=J;let G=null,H=!1,Te=!1;if(w){let Se=it.get(w);if(Se.__useDefaultFramebuffer!==void 0){be.bindFramebuffer(B.FRAMEBUFFER,Se.__webglFramebuffer),le.copy(w.viewport),Ie.copy(w.scissor),Ye=w.scissorTest,be.viewport(le),be.scissor(Ie),be.setScissorTest(Ye),j=-1;return}else if(Se.__webglFramebuffer===void 0)ut.setupRenderTarget(w);else if(Se.__hasExternalTextures)ut.rebindTextures(w,it.get(w.texture).__webglTexture,it.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let dt=w.depthTexture;if(Se.__boundDepthTexture!==dt){if(dt!==null&&it.has(dt)&&(w.width!==dt.image.width||w.height!==dt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ut.setupDepthRenderbuffer(w)}}let Ne=w.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Te=!0);let qe=it.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qe[F])?G=qe[F][J]:G=qe[F],H=!0):w.samples>0&&ut.useMultisampledRTT(w)===!1?G=it.get(w).__webglMultisampledFramebuffer:Array.isArray(qe)?G=qe[J]:G=qe,le.copy(w.viewport),Ie.copy(w.scissor),Ye=w.scissorTest}else le.copy(rt).multiplyScalar(Pe).floor(),Ie.copy(Mt).multiplyScalar(Pe).floor(),Ye=wt;if(J!==0&&(G=X),be.bindFramebuffer(B.FRAMEBUFFER,G)&&be.drawBuffers(w,G),be.viewport(le),be.scissor(Ie),be.setScissorTest(Ye),H){let Se=it.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,Se.__webglTexture,J)}else if(Te){let Se=F;for(let Ne=0;Ne<w.textures.length;Ne++){let qe=it.get(w.textures[Ne]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ne,qe.__webglTexture,J,Se)}}else if(w!==null&&J!==0){let Se=it.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Se.__webglTexture,J)}j=-1};function yd(w){let F=it.get(w);return(F.__readFormat!==w.format||F.__readType!==w.type)&&(F.__readFormat=w.format,F.__readType=w.type,F.__formatReadable=Qt.textureFormatReadable(w.format),F.__typeReadable=Qt.textureTypeReadable(w.type)),F}this.readRenderTargetPixels=function(w,F,J,G,H,Te,Ve,Se=0){if(!(w&&w.isWebGLRenderTarget)){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=it.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ne=Ne[Ve],Array.isArray(Ne)&&(Ne=Ne[0])),Ne){be.bindFramebuffer(B.FRAMEBUFFER,Ne);try{let qe=w.textures[Se],dt=qe.format,Ct=qe.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Se);let He=yd(qe);if(He.__formatReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(He.__typeReadable===!1){ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-G&&J>=0&&J<=w.height-H&&B.readPixels(F,J,G,H,me.convert(dt),me.convert(Ct),Te)}finally{let qe=he!==null?it.get(he).__webglFramebuffer:null;be.bindFramebuffer(B.FRAMEBUFFER,qe)}}},this.readRenderTargetPixelsAsync=async function(w,F,J,G,H,Te,Ve,Se=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=it.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ve!==void 0&&(Ne=Ne[Ve],Array.isArray(Ne)&&(Ne=Ne[0])),Ne)if(F>=0&&F<=w.width-G&&J>=0&&J<=w.height-H){be.bindFramebuffer(B.FRAMEBUFFER,Ne);let qe=w.textures[Se],dt=qe.format,Ct=qe.type;w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Se);let He=yd(qe);if(He.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(He.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let It=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,It),B.bufferData(B.PIXEL_PACK_BUFFER,Te.byteLength,B.STREAM_READ),B.readPixels(F,J,G,H,me.convert(dt),me.convert(Ct),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Tn=he!==null?it.get(he).__webglFramebuffer:null;be.bindFramebuffer(B.FRAMEBUFFER,Tn);let rn=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await O0(B,rn,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,It),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Te),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(It),B.deleteSync(rn),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,F=null,J=0){let G=Math.pow(2,-J),H=Math.floor(w.image.width*G),Te=Math.floor(w.image.height*G),Ve=F!==null?F.x:0,Se=F!==null?F.y:0;ut.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,J,0,0,Ve,Se,H,Te),be.unbindTexture()},this.copyTextureToTexture=function(w,F,J=null,G=null,H=0,Te=0){let Ve,Se,Ne,qe,dt,Ct,He,It,Tn,rn=w.isCompressedTexture?w.mipmaps[Te]:w.image;if(J!==null)Ve=J.max.x-J.min.x,Se=J.max.y-J.min.y,Ne=J.isBox3?J.max.z-J.min.z:1,qe=J.min.x,dt=J.min.y,Ct=J.isBox3?J.min.z:0;else{let Nt=Math.pow(2,-H);Ve=Math.floor(rn.width*Nt),Se=Math.floor(rn.height*Nt),w.isDataArrayTexture?Ne=rn.depth:w.isData3DTexture?Ne=Math.floor(rn.depth*Nt):Ne=1,qe=0,dt=0,Ct=0}G!==null?(He=G.x,It=G.y,Tn=G.z):(He=0,It=0,Tn=0);let en=me.convert(F.format),Yn=me.convert(F.type),We;F.isData3DTexture?(ut.setTexture3D(F,0),We=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ut.setTexture2DArray(F,0),We=B.TEXTURE_2D_ARRAY):(ut.setTexture2D(F,0),We=B.TEXTURE_2D),be.activeTexture(B.TEXTURE0),be.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),be.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),be.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let ni=be.getParameter(B.UNPACK_ROW_LENGTH),Vt=be.getParameter(B.UNPACK_IMAGE_HEIGHT),or=be.getParameter(B.UNPACK_SKIP_PIXELS),Zn=be.getParameter(B.UNPACK_SKIP_ROWS),ja=be.getParameter(B.UNPACK_SKIP_IMAGES);be.pixelStorei(B.UNPACK_ROW_LENGTH,rn.width),be.pixelStorei(B.UNPACK_IMAGE_HEIGHT,rn.height),be.pixelStorei(B.UNPACK_SKIP_PIXELS,qe),be.pixelStorei(B.UNPACK_SKIP_ROWS,dt),be.pixelStorei(B.UNPACK_SKIP_IMAGES,Ct);let Gs=w.isDataArrayTexture||w.isData3DTexture,ar=F.isDataArrayTexture||F.isData3DTexture;if(w.isDepthTexture){let Nt=it.get(w),Gn=it.get(F),ki=it.get(Nt.__renderTarget),xn=it.get(Gn.__renderTarget);be.bindFramebuffer(B.READ_FRAMEBUFFER,ki.__webglFramebuffer),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,xn.__webglFramebuffer);for(let Un=0;Un<Ne;Un++)Gs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,it.get(w).__webglTexture,H,Ct+Un),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,it.get(F).__webglTexture,Te,Tn+Un)),B.blitFramebuffer(qe,dt,qe+Ve,dt+Se,He,It,He+Ve,It+Se,B.DEPTH_BUFFER_BIT,B.NEAREST);be.bindFramebuffer(B.READ_FRAMEBUFFER,null),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||it.has(w)){let Nt=it.get(w),Gn=it.get(F);be.bindFramebuffer(B.READ_FRAMEBUFFER,D),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,k);for(let ki=0;ki<Ne;ki++)Gs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Nt.__webglTexture,H,Ct+ki):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Nt.__webglTexture,H),ar?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Gn.__webglTexture,Te,Tn+ki):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Gn.__webglTexture,Te),H!==0?B.blitFramebuffer(qe,dt,qe+Ve,dt+Se,He,It,He+Ve,It+Se,B.COLOR_BUFFER_BIT,B.NEAREST):ar?B.copyTexSubImage3D(We,Te,He,It,Tn+ki,qe,dt,Ve,Se):B.copyTexSubImage2D(We,Te,He,It,qe,dt,Ve,Se);be.bindFramebuffer(B.READ_FRAMEBUFFER,null),be.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else ar?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(We,Te,He,It,Tn,Ve,Se,Ne,en,Yn,rn.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(We,Te,He,It,Tn,Ve,Se,Ne,en,rn.data):B.texSubImage3D(We,Te,He,It,Tn,Ve,Se,Ne,en,Yn,rn):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Te,He,It,Ve,Se,en,Yn,rn.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Te,He,It,rn.width,rn.height,en,rn.data):B.texSubImage2D(B.TEXTURE_2D,Te,He,It,Ve,Se,en,Yn,rn);be.pixelStorei(B.UNPACK_ROW_LENGTH,ni),be.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Vt),be.pixelStorei(B.UNPACK_SKIP_PIXELS,or),be.pixelStorei(B.UNPACK_SKIP_ROWS,Zn),be.pixelStorei(B.UNPACK_SKIP_IMAGES,ja),Te===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(We),be.unbindTexture()},this.initRenderTarget=function(w){it.get(w).__webglFramebuffer===void 0&&ut.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ut.setTextureCube(w,0):w.isData3DTexture?ut.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ut.setTexture2DArray(w,0):ut.setTexture2D(w,0),be.unbindTexture()},this.resetState=function(){K=0,W=0,he=null,be.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}};var Na=new z;function Ii(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Na.copy(e),Na[n]=0,Na.normalize();let l=.5*o/(o+a),h=1-Na.angleTo(i)/c;return Math.sign(Na[t])===1?h*l:a/(o+a)+l+l*(1-h)}var sh=class i extends os{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new z,l=new z,h=new z(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=u.length/6,_=new z,m=.5/o;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(c.fromArray(u,g),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[g+0]=h.x*Math.sign(c.x)+l.x*r,u[g+1]=h.y*Math.sign(c.y)+l.y*r,u[g+2]=h.z*Math.sign(c.z)+l.z*r,f[g+0]=l.x,f[g+1]=l.y,f[g+2]=l.z,Math.floor(g/p)){case 0:_.set(1,0,0),d[y+0]=Ii(_,l,"z","y",r,n),d[y+1]=1-Ii(_,l,"y","z",r,t);break;case 1:_.set(-1,0,0),d[y+0]=1-Ii(_,l,"z","y",r,n),d[y+1]=1-Ii(_,l,"y","z",r,t);break;case 2:_.set(0,1,0),d[y+0]=1-Ii(_,l,"x","z",r,e),d[y+1]=Ii(_,l,"z","x",r,n);break;case 3:_.set(0,-1,0),d[y+0]=1-Ii(_,l,"x","z",r,e),d[y+1]=1-Ii(_,l,"z","x",r,n);break;case 4:_.set(0,0,1),d[y+0]=1-Ii(_,l,"x","y",r,e),d[y+1]=1-Ii(_,l,"y","x",r,t);break;case 5:_.set(0,0,-1),d[y+0]=Ii(_,l,"x","y",r,e),d[y+1]=1-Ii(_,l,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Ua=[{id:"lane",name:"\u4E95\u5DF7 \xB7 16 \u53F7\u5355\u95F4",x:-143.4,y:22.7,ny:-1,type:"bed",model:"Bedsit",w:3.78,d:5,text:"18.9 \u33A1 \u6837\u95F4\u3002\u5E8A\u3001\u4E66\u684C\u4E0E\u7089\u53F0\u5171\u7528\u4E00\u6247\u7A97\uFF0C\u6574\u6237\u9762\u79EF\u53E6\u89C1\u751F\u6D3B\u624B\u8D26\u3002"},{id:"shop",name:"\u65E9\u5B89\u4FBF\u5229\u5E97",x:-156.4,y:19.33,ny:1,type:"shop",w:7,d:8,goods:"\u8C46\u4E73\u9762\u5305",cost:5,open:5,end:23,text:"\u65E9\u73ED\u521A\u5230\u7684\u65B0\u9C9C\u9762\u5305\u3002\u4E0A\u591C\u73ED\u7684\u4EBA\uFF0C\u4E5F\u80FD\u8D76\u4E0A\u7B2C\u4E00\u7089\u3002"},{id:"north",name:"\u5317\u5DF7 \xB7 \u591C\u73ED\u5BBF\u820D",x:-132,y:60.34,ny:-1,w:4.1,d:4.65,type:"flat",text:"\u95FB\u9752\u7684\u591C\u73ED\u7ED3\u675F\u540E\u8981\u62C9\u4E0A\u906E\u5149\u5E18\u3002\u4E66\u67B6\u4E0E\u9910\u684C\u90FD\u5728\u5E8A\u8FB9\u3002",bunk:!0},{id:"east",name:"\u4E1C\u5CB8 \xB7 \u51FA\u79DF\u5C4B",x:106,y:-126.64,ny:-1,w:5,d:7,type:"flat",text:"\u9646\u5C9A\u6BCF\u5929\u8FC7\u6CB3\u51FA\u644A\u3002\u6309 P \u8BD5\u8BD5\u5E02\u573A\u8FB9\u7684\u66F4\u65B0\u4F4F\u5B85\u3002",bunk:!0},{id:"studio",name:"\u4E07\u8BED\u8857 \xB7 \u66F4\u65B0\u4F4F\u5B85",x:164,y:45.67,ny:-1,w:6.25,d:8,type:"flat",text:"\u4ECE\u4E1C\u5CB8\u642C\u56DE\u644A\u4F4D\u65C1\uFF0C\u901A\u52E4\u7F29\u77ED\uFF0C\u4F46\u6BCF\u6708\u591A\u652F\u51FA 130 C\u3002",policyC:!0},{id:"villa",name:"\u767D\u6C99\u5CB8 \xB7 \u4E34\u6C34\u4F1A\u5BA2\u5385",x:-12.5,y:-132,ny:-1,w:7,d:6,type:"salon",text:"\u5468\u5C91\u5BB6\u7684\u4F1A\u5BA2\u5385\u3002\u4EC5\u8FD9\u95F4\u8D77\u5C45\u7A7A\u95F4\u5C31\u8D85\u8FC7\u4E95\u5DF7\u4E24\u95F4\u6837\u95F4\u7684\u9762\u79EF\u3002",model:"Salon"},{id:"strand",name:"\u5357\u5CB8 \xB7 \u5496\u5561\u5E08\u4E4B\u5BB6",x:-13,y:-148.75,ny:1,w:6,d:8,type:"flat",text:"\u7530\u79BE\u4E0A\u65E9\u73ED\u3002\u9910\u53F0\u4E0A\u603B\u6709\u4E00\u676F\u8BD5\u51B2\uFF0C\u684C\u8FB9\u8BB0\u7740\u7B2C\u4E00\u73ED\u6E21\u8239\u3002",accent:9979452},{id:"court",name:"\u5317\u82D1 \xB7 \u5BB6\u5EAD\u516C\u5BD3",x:-55,y:93.64,ny:-1,w:8,d:8.5,type:"flat",text:"\u5B89\u5B81\u628A\u9910\u684C\u7559\u4F5C\u5907\u8BFE\u684C\u3002\u5367\u5BA4\u4E0E\u516C\u5171\u8D77\u5C45\u5206\u5F00\uFF0C\u653E\u5B66\u540E\u53EF\u4EE5\u4E00\u8FB9\u505A\u996D\u4E00\u8FB9\u8F85\u5BFC\u529F\u8BFE\u3002",double:!0},{id:"commons",name:"\u677E\u5EAD \xB7 \u5408\u4F5C\u4F4F\u5B85",x:54,y:144.61,ny:-1,w:8,d:8,type:"flat",text:"\u9648\u8DEF\u628A\u9760\u7A97\u4E00\u89D2\u7559\u7ED9\u90BB\u91CC\u6362\u4E66\u3002\u697C\u5916\u7684\u5171\u4EAB\u5EAD\u9662\u5EF6\u7EED\u4E86\u5BA2\u5385\u3002",books:!0},{id:"west",name:"\u8239\u5DE5\u91CC \xB7 \u5408\u79DF\u623F",x:-120,y:-125.5,ny:-1,w:4.5,d:6,type:"flat",text:"\u6C99\u66FC\u628A\u4E0D\u540C\u73ED\u6B21\u7684\u5DE5\u670D\u5206\u5C42\u6536\u597D\u3002\u4E24\u5F20\u5E8A\u5171\u7528\u4E00\u4E2A\u6D17\u624B\u6C60\u3002",bunk:!0,accent:12149822},{id:"SG",name:"\u7EC4\u5C4B \xB7 \u67B6\u7A7A\u5C42\u95E8\u5385",x:-22,y:44.86,ny:-1,w:7.6,d:8,type:"flat",text:"\u97E9\u6885\u7684\u5BA2\u5385\u4E0E\u996D\u684C\u76F8\u8FDE\u3002\u697C\u4E0B\u67B6\u7A7A\u5C42\u7559\u7ED9\u90BB\u5C45\u906E\u9634\u3001\u804A\u5929\u3002",double:!0,accent:3374194},{id:"CN",name:"\u4E0A\u6D77 \xB7 \u5C0F\u533A\u95E8\u5385",x:-17.5,y:7.24,ny:-1,w:8,d:6.8,type:"flat",text:"\u95E8\u7981\u540E\u662F\u4E0A\u697C\u7684\u5165\u53E3\u3002\u9633\u53F0\u8FB9\u7684\u7EFF\u690D\u548C\u667E\u8863\u67B6\u6324\u5728\u4E00\u8D77\u3002",double:!0,accent:8602695},{id:"US",name:"\u5E15\u8428\u8FEA\u7EB3 \xB7 \u95E8\u5ECA",x:7.62,y:-12.62,ny:0,w:9,d:7,type:"flat",text:"\u4ECE\u8349\u576A\u7ECF\u8FC7\u524D\u5ECA\u62B5\u8FBE\u5BA2\u5385\u3002\u82B1\u56ED\u7559\u7ED9\u4E00\u6237\u4EBA\u5BB6\uFF0C\u5BA4\u5185\u53EF\u4EE5\u56F4\u7740\u6C99\u53D1\u8D70\u3002",nx:-1,books:!0,accent:4874621},{id:"JP",name:"\u4E1C\u4EAC \xB7 \u7384\u5173",x:-8.02,y:-16.51,ny:0,w:4,d:7,type:"flat",text:"\u7384\u5173\u5185\u53EA\u6709\u4E00\u6761\u7EB5\u5411\u901A\u9053\u3002\u4F4E\u5E8A\u4E0E\u77EE\u684C\u628A\u6709\u9650\u7684\u7A97\u524D\u7A7A\u95F4\u7559\u51FA\u6765\u3002",nx:1,tatami:!0},{id:"cafe",name:"\u6F6E\u6C50\u9762\u5305\u623F",x:125,y:26.52,ny:1,w:6.4,d:6.6,type:"cafe",text:"\u6BCF\u5929\u65E9\u4E0A\u4E03\u70B9\u5F00\u7089\u3002\u65E7\u6E2F\u6709\u4E86\u5199\u5B57\u697C\uFF0C\u5496\u5561\u7684\u9500\u91CF\u4E5F\u8DDF\u7740\u6DA8\u3002",model:"Bakery",goods:"\u624B\u51B2\u5496\u5561",cost:12,open:7,end:19,exitX:.58,useY:-.2},{id:"supper",name:"\u4E07\u8BED\u665A\u5E02",x:137,y:26.06,ny:1,w:8.3,d:8,type:"shop",text:"\u4ECE\u5357\u5CB8\u8D76\u6765\u7684\u644A\u4E3B\u5E26\u6765\u4E86\u9999\u6599\u548C\u9C9C\u6A59\u3002\u5165\u591C\u540E\u644A\u706F\u4F1A\u4E00\u76F4\u4EAE\u5230\u5341\u4E00\u70B9\u3002",goods:"\u9999\u6A59\u996D\u76D2",cost:9,open:17,end:23,hostAt:[-.89,2.23]},{id:"clinic",name:"\u6CB3\u6E7E\u793E\u533A\u8BCA\u6240",x:119,y:-148.64,ny:1,w:8.4,d:8,type:"service",text:"\u4ECE\u5DE5\u4F5C\u5730\u56DE\u5230\u6CB3\u6E7E\u590D\u8BCA\uFF0C\u8FC7\u6CB3\u7684\u65B9\u5F0F\u4E5F\u51B3\u5B9A\u4E86\u770B\u75C5\u7684\u8017\u65F6\u3002",hostAt:[.24,2.1],action:"\u9886\u53D6\u968F\u8EAB\u6025\u6551\u5305"},{id:"library",name:"\u677E\u5EAD\u56FE\u4E66\u9986",x:61,y:117.74,ny:-1,w:9,d:9,type:"service",text:"\u9760\u7A97\u7684\u5EA7\u4F4D\u5F88\u5B89\u9759\u3002\u4E00\u672C\u300A\u4E24\u5CB8\u4E4B\u95F4\u300B\u8BB0\u5F55\u4E86\u6E21\u53E3\u548C\u7801\u5934\u7684\u8FC7\u53BB\u3002",hostAt:[-.57,2.1],action:"\u501F\u9605\u300A\u4E24\u5CB8\u4E4B\u95F4\u300B"},{id:"cargo",name:"\u897F\u57E0 \xB7 \u5206\u62E3\u4ED3",x:-149.65,y:-31.29,ny:-1,w:11,d:9,type:"service",text:"\u628A\u5305\u88F9\u9001\u5230\u4E95\u5DF7\u4FBF\u5229\u5E97\u3002\u65E9\u73ED\u5F00\u59CB\u524D\uFF0C\u8FD9\u91CC\u6700\u5FD9\u3002",hostAt:[.55,2.12],action:"\u63A5\u5355 \xB7 \u9001\u5F80\u65E9\u5B89\u4FBF\u5229\u5E97"},{id:"office",name:"\u6F6E\u95E8 \xB7 \u8054\u5408\u529E\u516C",x:110,y:-32.42,ny:-1,w:10,d:8,type:"service",text:"\u529E\u516C\u5BA4\u77ED\u73ED\uFF0C\u6BCF\u6B21 30 \u5206\u949F\u3002\u65F6\u95F4\u4F1A\u63A8\u8FDB\uFF0C\u9519\u8FC7\u672B\u73ED\u8F66\u5C31\u53EA\u80FD\u8D70\u8DEF\u56DE\u5BB6\u4E86\u3002",hostAt:[.34,2.18],action:"\u6574\u7406\u8D26\u5355 \xB7 30 \u5206\u949F / 14 C"},{id:"print",name:"\u65E7\u7EBA\u7EC7\u573A \xB7 \u7248\u753B\u5BA4",x:-139,y:93.66,ny:-1,w:8,d:8,type:"service",text:"\u65E7\u8F66\u95F4\u4FDD\u7559\u4E86\u5DE5\u4F5C\u53F0\u3002\u4ECA\u5929\u53EF\u4EE5\u5370\u4E00\u5F20\u63CF\u7ED8\u6EE8\u6C34\u5CB8\u7EBF\u7684\u9650\u91CF\u660E\u4FE1\u7247\u3002",hostAt:[.48,2.13],action:"\u5370\u5236\u660E\u4FE1\u7247"}];var Yt=i=>document.getElementById(i),Be=Math.PI,xo=2*Be,{cos:Qe,sin:ce,abs:ae,min:Lt,max:Bt,hypot:gt,atan2:Si}=Math,ds=z,Xn=(i,e,t)=>Bt(e,Lt(i,t)),ps=(i,e,t)=>i+(e-i)*t,Us=516;function Pn(){return Us=Math.imul(Us,1664525)+1013904223>>>0,Us/4294967296}var pn=i=>i[Math.floor(Pn()*i.length)],tn=i=>(Pn()-.5)*i*2,dn=new Jo,bn=new Vn(34,1,.06,1600),ei=new th({canvas:Yt("stage"),antialias:!0,alpha:!1,powerPreference:"low-power",preserveDrawingBuffer:!1});ei.shadowMap.enabled=!0;ei.shadowMap.type=pr;ei.shadowMap.autoUpdate=!1;dn.background=new mt(12115674);var vr=new _a(16775151,15842477,1.82),un=new to(16772037,2.1),Of=new to(12839679,.48);un.castShadow=!0;un.shadow.mapSize.set(2048,2048);un.shadow.bias=-28e-5;un.shadow.normalBias=.025;un.shadow.radius=3.2;Object.assign(un.shadow.camera,{left:-27,right:27,top:27,bottom:-27,near:.8,far:115});Of.position.set(-15,8,-20);dn.add(vr,un,un.target,Of);var q=16772551,St=16775135,et=16438944,Je=13981501,fn=10765363,Wp=7749435,pe=11889728,Ue=14260309,ke=7620402,Xt=9486236,ie=2324088,Ce=2637387,ft=5410715,jt=4416132,Fe=16758058,Gt=6589507,Kt=2717528,lt=15764604,Ot=(i,e=1)=>new mt(i).multiplyScalar(e);function $t(i,e=0,t=0,n=0){return i.position.set(e,t,n),i}function Y(i,e,t,n,s=0){let r=new Ss;return i.add(r),r.rotation.y=s,$t(r,e,t,n)}var sn=Y(dn),Ni=Y(dn),Xp=Y(sn);Ni.visible=!1;var qp={value:new on},Bf={value:0},Yp={value:0},Mf={value:0},Zp={value:0},K2=new Rs(.5,9,7),_o=!1,hf=new Map,uf=new Map;function Xa(i,e){return hf.has(i)||hf.set(i,e()),hf.get(i)}function uo(i="clay"){if(uf.has(i))return uf.get(i);let e=new ga({color:16777215}),t={clay:"diffuseColor.rgb*=.966+.065*n;",glaze:"diffuseColor.rgb*=.89+.14*n;diffuseColor.rgb+=vec3(.16,.13,.11)*smoothstep(.86,.95,sin(q.x*12.+q.z*9.));",steel:"diffuseColor.rgb*=.89+.11*n+.18*sin(q.y*5.);diffuseColor.rgb+=.044;",road:"vec2 patch5=fract(q.xz*vec2(.22,.29));float a5=noise2(q.xz*.6);diffuseColor.rgb*=.68+.067*n+.21*a5+.06*smoothstep(.003,.018,min(patch5.x,patch5.y));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.32,.48,.54),wet*smoothstep(.46,.92,a5)*.51);",wood:"float j=sin((q.y*3.+q.z*.6+q.x*.11+n*.19)*35.);diffuseColor.rgb*=.90+.068*j+.105*n+.11*noise2(vec2(q.x*.84+q.z,q.y*9.));",plaster:"diffuseColor.rgb*=.84+.12*n+.105*noise2(q.xy*2.+q.z)+.022*sin(q.y*32.+n)+.07*smoothstep(0.,2.,q.y);",brick:"vec2 b=q.xy+vec2(q.z,0.);b*=vec2(2.35,4.9);b.x+=.5*mod(floor(b.y),2.);float f=min(fract(b.x)*2.,fract(b.y));diffuseColor.rgb=mix(diffuseColor.rgb*(.92+.18*hash(floor(b))+.05*n),vec3(.88,.65,.46),.29*(1.-smoothstep(.03,.115,f)));",felt:"diffuseColor.rgb*=.92+.078*n+.054*sin((q.x+q.z)*27.+sin(q.y*3.));",grass:"float gf=noise2(q.xz*.82);diffuseColor.rgb=mix(diffuseColor.rgb, vec3(.53,.34,.14),smoothstep(.71,.97,gf)*.73);diffuseColor.rgb*=.69+.36*gf+.16*noise2(q.xz*9.);",paving:"diffuseColor.rgb*=.89+.08*n+.13*noise2(q.xz*1.7);vec2 tile=fract(q.xz*vec2(.88,1.4));diffuseColor.rgb*=.92+.08*smoothstep(.005,.035,min(tile.x,tile.y));float puddle=smoothstep(.48,.8,noise2(q.xz*.91));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.37,.52,.58),(.19+.48*puddle)*wet);diffuseColor.rgb+=wet*puddle*.12*smoothstep(.4,.7,noise2(q.xz*vec2(.4,9.)));",glass:"float l=fract(q.y*.31);float g5=noise2(q.xz*.25+vec2(0.,q.y*.25));diffuseColor.rgb*=.49+.67*l+.38*g5;diffuseColor.rgb+=vec3(.075,.129,.159)*smoothstep(.32,.76,l)*(.6+g5);diffuseColor.rgb+=vec3(.115,.138,.14)*smoothstep(.79,.825,fract((q.x+q.z)*.72+q.y*.42));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(1.45,.68,.19),light5*.4);",canopy:"diffuseColor.rgb*=.49+.069*clamp(q.y,0.,6.)+.1*n+.29*noise2(q.xz*4.);if(season>0. && !(q.x<0.&&q.x> -76.&&q.z< -32.&&q.z> -76.)){float shift=noise2(q.xz*.21);diffuseColor.rgb=mix(diffuseColor.rgb,season<1.5?vec3(.91,.53,.53):season<2.5?vec3(.82,.27,.045):vec3(.33,.43,.39),smoothstep(.32,.81,shift)*.79);}",water:"vec2 u=q.xz*vec2(1.6,4.2);float a=noise2(u+tm*.62);float s=noise2(u*.84-vec2(.8,1.)*tm*.48);diffuseColor.rgb*=.82+.3*a+.22*s;diffuseColor.rgb+=vec3(.37,.45,.34)*smoothstep(1.48,1.73,a+s);"};return e.customProgramCacheKey=()=>i,e.onBeforeCompile=n=>{Object.assign(n.uniforms,{sight:qp,season:Bf,hours5:tm,tm:Yp,glow:Mf,wet:Zp}),n.vertexShader=`uniform float tm; varying vec3 vp;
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
 if(q.x>92.&&q.x<187.)pool+=.81*max(0.,1.-abs(q.z+33.)*.22);if(q.x< -89.)pool+=.67*max(0.,1.-abs(q.z+21.)*.41);totalEmissiveRadiance+=vec3(.66,.31,.065)*pool*pool*glow;`)),i==="glass"&&(n.fragmentShader=n.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance+=light5*(.34+.58*key5)*mix(vec3(1.,.37,.057),vec3(.59,.65,.71),step(.77,key5));"))},uf.set(i,e),e}var ff=new Map;function ot(i,e,t,n,s,r,o,a,c,l="clay"){let h=t?.isMaterial,u=h?"":l+":"+Ot(t).getHexString();if(!h&&!ff.has(u)){let d=uo(l).clone();d.customProgramCacheKey=uo(l).customProgramCacheKey,d.onBeforeCompile=uo(l).onBeforeCompile,d.color.copy(Ot(t)),d.userData.style=l,ff.set(u,d)}let f=new jn(e,h?t:ff.get(u));return i.add(f),f.scale.set(o,a,c),f.castShadow=!h&&l!=="water",f.receiveShadow=!h,$t(f,n,s,r)}var j2=new os,Ep=new Rs(.5,14,10),Bi=new Rs(.5,7,4),$2=new ma(.5,0);function I(i,e,t,n,s,r,o,a,c=.05,l="clay"){let h=j2;if(c>0&&(_o||c>=.04||l==="felt"||l==="paving")){let u=Lt(r,o,a),f=Lt(c,u*.49),d=[r,o,a,f].map(p=>p.toFixed(3)).join("/");h=Xa(d,()=>new sh(r,o,a,1,f).scale(1/r,1/o,1/a))}return ot(i,h,e,t,n,s,r,o,a,l)}function ue(i,e,t,n,s,r,o=r,a=r,c="clay"){return ot(i,_o?r>.27?Ep:K2:r>.48?Ep:r>.21?Bi:$2,e,t,n,s,r,o,a,c)}function Z(i,e,t,n,s,r,o,a=1,c="clay",l=16){let h=Xa("cy"+a+"/"+l,()=>new Jr(.5*a,.5,1,l));return ot(i,h,e,t,n,s,r,o,r,c)}function Jt(i,e,t,n,s,r,o,a=!1){let c=Xa("ring"+r+"/"+o,()=>new Qr(r,o,7,28)),l=ot(i,c,e,t,n,s,1,1,1);return a&&(l.rotation.x=Be/2),l}function at(i,e,t,n,s,r=1,o="clay"){let a=new ds(...t),c=new ds(...n),l=Z(i,e,0,0,0,s,a.distanceTo(c),r,o,10);return l.position.lerpVectors(a,c,.5),l.quaternion.setFromUnitVectors(new ds(0,1,0),c.sub(a).normalize()),l}function zf(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new ia(n);return s.colorSpace=ii,s.anisotropy=4,s}var Jp=new ss({transparent:!0,depthWrite:!1,map:zf(64,64,i=>{let e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#45232b88"),e.addColorStop(.47,"#56294042"),e.addColorStop(1,"#5b372000"),i.fillStyle=e,i.fillRect(0,0,64,64)})}),Rh=new as;function ji(i,e,t,n,s,r=.052){let o=ot(i,Rh,Jp,e,r,t,n,s,1);return o.rotation.x=-Be/2,o}function an(i,e,t,n,s,r,o,a="#276665",c="#fff6d4"){I(i,ke,t,n,s,r+.1,o+.1,.108,.05,"wood");let l=zf(384,Math.round(384*o/r),(h,u,f)=>{h.fillStyle=a,h.fillRect(0,0,u,f);let d=h.createLinearGradient(0,0,0,f);d.addColorStop(0,"#fff1bc30"),d.addColorStop(1,"#231e251c"),h.fillStyle=d,h.fillRect(0,0,u,f),h.lineWidth=3,h.strokeStyle=c,h.beginPath(),h.roundRect(9,9,u-18,f-18,16),h.stroke(),h.fillStyle=c,h.textAlign="center",h.textBaseline="middle",h.font="800 "+Lt(f*.66,326/e.length)+'px "PingFang SC",system-ui',h.fillText(e,u/2,f*.507,303);for(let p of[24,360])h.fillStyle="#ffcb65",h.beginPath(),h.arc(p,f*.51,6,0,xo),h.fill()});return ot(i,Rh,new ss({map:l}),t,n,s+.06,r,o,1)}function yh(i){i.updateWorldMatrix(!0,!0);let e=i.matrixWorld.clone().invert(),t=new Map;i.traverse(n=>{if(!n.isMesh||!n.material.userData.style||n.isInstancedMesh)return;let s=n.geometry.uuid+n.material.userData.style;t.has(s)||t.set(s,[]),t.get(s).push(n)});for(let n of t.values()){if(n.length<5)continue;let s=n[0],r=new Yr(s.geometry,uo(s.material.userData.style),n.length);r.castShadow=s.castShadow,r.receiveShadow=!0,n.forEach((o,a)=>{r.setMatrixAt(a,new Ut().multiplyMatrices(e,o.matrixWorld)),r.setColorAt(a,o.material.color),o.removeFromParent()}),i.add(r)}em(i)}var kf=[],Kp=[],Gf=[],vh=[];function Zt(i,e,t,n,s=!1){(s?Kp:kf).push([i-t/2,e-n/2,i+t/2,e+n/2])}function Bn(i,e,t,n,s=2.05,r=!1){Gf.push({x:i,z:e,name:t,fn:n,reach:s,room:r})}function zi(i,e,t,n,s=.35){let r=new ss({color:16767619});vh.push(r),ue(i,r,e,t,n,s,s*1.18,s),Z(i,Ce,e,t+s*.66,n,s*1.38,s*.52,.36)}function mn(i,e,t,n,s=.53,r=13924172,o=!0){let a=Y(i,e,t,n);if(Z(a,r,0,s*.37,0,s*.69,s*.74,1.31,"glaze",12),Z(a,r,0,s*.71,0,s,.154*s),Z(a,ke,0,s*.79,0,s*.86,.05*s),s>.38){for(let c=0;c<3;c++)Lh(a,(c-1)*s*.26,s*(1.32+.14*Qe(c*4+e)),s*.22,c%2?q:lt);Z(a,q,0,s*.57,0,s*.867,.034,1,"glaze",10)}for(let c=0;c<7;c++){let l=c*2.4,h=Y(a,0,s*.8,0,l);ue(h,pn([Gt,Kt,8695368]),s*.24,s*.24,0,s*.32,s*.72,s*.25).rotation.z=-.72,c%3===0&&o&&ue(h,pn([lt,q,Fe]),.31*s,s*.59,0,s*.34,s*.34,s*.32)}}function Sf(i,e,t,n,s){I(i,pe,e,t,n,s,.28,.4,.045,"wood");for(let r=0;r<s/.25;r++){let o=e-s*.5+.12+r*.24;ue(i,pn([Gt,Kt]),o,t+.19,n,.41,.29,.4),ue(i,pn([q,lt,Fe]),o,t+.32+tn(.07),n+.09,.16)}}function Ch(i,e,t,n,s,r,o,a=0){let c=Y(i,e,t,n);I(c,ke,0,0,0,s+.19,r+.16,.16,.072),I(c,q,0,0,.046,s+.15,r+.1,.17,.07),I(c,a===2?4288121:7120305,0,0,.137,s-.1,r-.13,.044,.02,"glass");for(let l of[-1,1])if(a===1){I(c,o,l*(s*.65+.15),0,0,s*.27,r,.14,.044,"wood");for(let h=-2;h<3;h++)I(c,Ot(o,1.17),l*(s*.65+.15),h*r*.153,.08,s*.21,.062,.062,.02)}else a!==2&&I(c,16762247,l*(s*.43-.05),.04,.166,s*.13,r*.79,.034,.015,"felt");I(c,q,0,0,.177,.073,r,.06,.02),I(c,q,0,r*.169,.18,s,.067,.058,.02),I(c,q,0,-r*.5-.072,.059,s+.34,.125,.37,.035),(a===1||a===3)&&Sf(c,0,-r*.5-.045,.32,s*.9)}function Ih(i,e,t,n,s){let r=Y(i,e,0,t);I(r,q,0,1.29,0,1.92,2.58,.27,.13),I(r,ke,0,1.216,.12,1.63,2.42,.17,.08),I(r,n,0,1.209,.213,1.46,2.285,.12,.052,"wood"),I(r,3694435,0,1.637,.286,1.117,1.024,.056,.027,"glass");for(let o of[-.2,.2])I(r,et,o,1.64,.324,.048,1.05,.049,.02);I(r,et,0,1.65,.326,1.12,.05,.034,.015),I(r,Ot(n,.77),0,.62,.276,1.07,.68,.09,.043),ue(r,Fe,.53,.98,.38,.18),I(r,13676424,0,.082,.413,2.01,.19,.84,.086,"paving"),zi(r,-1.17,2.09,.2,.3),s&&an(r,s,1.23,1.77,.108,.61,.45)}function To(i,e,t,n,s,r){let o=Y(i,e,t,n),a=Math.ceil(s/.437)|1;for(let c=0;c<a;c++){let l=c%2?q:r,h=s*((c+.5)/a-.5);I(o,l,h,-.196,.626,s/a+.015,.125,1.46,.047,"felt").rotation.x=.316,I(o,l,h,-.49,1.283,s/a+.014,.32,.118,.05,"felt"),ot(o,kn,l,h,-.623,1.277,s/a,.223,.122,"felt"),L(o,et,h,-.53,1.347,s/a,.037,.022),L(o,Ot(l,.77),h-s/a*.46,-.193,.62,.025,.14,1.42,"felt").rotation.x=.316}for(let c of[-1,1])at(o,pe,[s*.457*c,-.91,0],[s*.457*c,-.44,1.23],.07)}function Fa(i,e,t,n,s,r,o,a,c){let l=Y(i,e,t,n),h=new jr;h.moveTo(-s/2,0),h.lineTo(s/2,0),h.lineTo(0,o),h.closePath();let u=new pa(h,{depth:r,bevelThickness:.024,bevelSize:.015,bevelSegments:1});ot(l,u,a,0,0,-r/2,1,1,1,"plaster");let f=gt(o,s/2)+.52;for(let d of[-1,1]){let p=Y(l);p.rotation.z=-d*Si(o,s/2),p.position.y=o,I(p,q,d*f/2,.048,0,f,.251,r+.74,.084),I(p,Ot(c,.78),d*f/2,.195,0,f+.042,.165,r+.84,.058);let _=Math.ceil(f/.55),m=Math.ceil((r+.95)/.63);for(let g=0;g<_;g++){let y=(g+.51)*f/_;I(p,Ot(c,1+tn(.062)),d*y,.31,0,f/_+.073,.127,r+.89,.05);for(let M=0;M<m;M++){let S=(M+.5-m/2)*(r+.89)/m;I(p,Ot(c,1+tn(.125)),d*y,.365,S,f/_+.025,.089,(r+.89)/m-.018,.038).rotation.z=-d*.06}}for(let g of[-1,1])I(p,Ot(c,.84),d*f/2,.241,g*(r/2+.494),f+.13,.23,.143,.065)}I(l,Ot(c,.91),0,o+.377,0,.41,.324,r+1.21,.15)}function Ap(i,e,t,n){I(i,12019522,e,t,n,.74,1.94,.82,.085,"brick"),I(i,q,e,t+.78,n,.95,.179,.96,.078),I(i,fn,e,t+.99,n,.85,.253,.87,.076)}var jp=[],kn=new Rs(.5,10,6),Fi=new Rs(.5,6,4);for(let i of[kn,Fi]){let e=i.attributes.position;for(let t=0;t<e.count;t++){let n=e.getX(t),s=e.getY(t),r=e.getZ(t);if(i===kn){let o=1+.084*ce(n*17+r*6)*Qe(s*8-r*14)+.049*ce(r*17+n*6);e.setXYZ(t,n*o*(1-.27*s),s*o,r*o*(1-.27*s))}else e.setXYZ(t,n,s+1.24*n*n-.43*ae(r),r*(1-1.18*n))}i.computeVertexNormals()}function Oa(i,e,t,n,s=0){let r=Y(sn,0,gn(e,t),0);Mh(r,e,t,n),Zt(e,t,.45,.45),ji(i,e,t,n*.94,n*.77,.082),jp.push({a:r,x:e,z:t,h:n}),nn(r)}function Q2(i,e,t,n,s=0){let r=Y(i,e,0,t,s);for(let o=0;o<n;o+=.475)I(r,q,o,.478,0,.29,.96,.13,.062,"wood");for(let o of[.31,.71])I(r,et,n/2-.08,o,-.06,n,.11,.14,.046,"wood");Zt(e+Qe(s)*n/2,t-ce(s)*n/2,ae(Qe(s))*n+.14,ae(ce(s))*n+.14)}function ev(i,e,t){Z(i,Ce,e,1.29,t,.128,2.58,.8),Z(i,ie,e,.343,t,.328,.623,.599),zi(i,e,2.69,t,.448),ue(i,Fe,e,3.125,t,.139),Zt(e,t,.24,.24)}function Vf(i,e,t){for(let n=-1;n<2;n++)I(i,Ue,e,.516,t+.196*n,2.26,.129,.177,.04,"wood");for(let n=0;n<2;n++)I(i,Ue,e,.79+n*.211,t-.302,2.26,.189,.131,.04,"wood");for(let n of[-1,1])I(i,ie,e+n*.849,.304,t,.124,.537,.56,.044),I(i,ie,e+n*.849,.69,t-.332,.127,.861,.115,.044);ji(i,e,t,3,1.48,.096),Zt(e,t,2.24,.68)}function bf(i,e,t,n=!0){Z(i,ke,e,.48,t,.135,.941),Z(i,q,e,.952,t,1.32,.115,1,"wood",28);for(let s of[-1,1]){let r=e+s*1.139;Z(i,ie,r,.352,t,.412,.57),Z(i,Ue,r,.62,t,.682,.118),I(i,ie,r+s*.261,.908,t,.14,.662,.58,.066),Z(i,St,e+s*.367,1.09,t,.217,.18),Z(i,ke,e+s*.367,1.186,t,.17,.014)}if(n){Z(i,ke,e,1.55,t,.077,3.12);for(let s=0;s<12;s++){let r=s*Be/6,o=Y(i,e,2.86,t,r);ot(o,Xa("wedge",()=>new Jr(.036,1.596,.64,4,1,!1,-Be/12,Be/6)),s%2?q:Je,0,0,0,1,1,1,"felt"),ue(o,s%2?q:Je,0,-.31,1.485,.826,.273,.257)}ue(i,Fe,e,3.238,t,.206)}ji(i,e,t,3.27,2.11,.059),Zt(e,t,2.78,1.25)}function Hf(i,e,t){let n=Y(i,e,0,t);I(n,15112006,0,.777,0,4.08,.931,1.85,.31),I(n,q,-.34,1.43,0,3.37,1.23,1.89,.36),I(n,ie,1.262,1.54,0,.29,.725,1.65,.141,"glass");for(let s of[-1,1]){I(n,ie,.746,1.53,.915*s,.911,.681,.12,.057,"glass"),I(n,Xt,-.887,1.536,.916*s,1.827,.669,.101,.048);for(let r of[-1,1]){let o=Z(n,Ce,1.262*r,.45,s*.84,.817,.31);o.rotation.x=Be/2,ue(n,q,r*1.262,.452,s*1,.473,.473,.099)}ue(n,q,2,.842,s*.557,.188,.334,.362)}an(n,"\u65E9\u5B89\u914D\u9001",-.842,1.536,1.002,1.411,.487),I(n,ke,2.021,.485,0,.189,.17,1.694,.083),ji(i,e,t,5.9,2.93),Zt(e,t,4.17,2)}var mi=window.atlas.people,$p=[[4271664,5076107,3160912,"cap",12153171,"\u5929\u4EAE\u624D\u7761\u3002\u559C\u6B22\u628A\u67DA\u76AE\u667E\u5728\u7A97\u8FB9\uFF0C\u591C\u73ED\u56DE\u6765\u6B63\u597D\u95FB\u5230\u3002"],[5516841,14777154,2709618,"beret",16170376,"\u7231\u7528\u5370\u5237\u8FB9\u89D2\u7EB8\u6298\u5C0F\u8239\u3002\u7A97\u8FB9\u4E24\u53EA\u676F\u5B50\uFF0C\u4E00\u53EA\u7559\u7ED9\u665A\u5F52\u7684\u5BB6\u4EBA\u3002"],[3417651,11551552,4604247,"bun",14980964,"\u5B69\u5B50\u7231\u5403\u644A\u4E0A\u7684\u6700\u540E\u4E00\u4E2A\u6A58\u5B50\u3002\u60F3\u5728\u5E02\u573A\u9644\u8FD1\u627E\u5230\u80FD\u8D1F\u62C5\u7684\u623F\u95F4\u3002"],[3484457,3496048,3422804,"specs",15839104,"\u56DE\u5BB6\u5148\u7ED9\u9633\u53F0\u7684\u9999\u8349\u6D47\u6C34\u3002\u9694\u7740\u6CB3\u80FD\u770B\u89C1\u81EA\u5DF1\u52A0\u73ED\u7684\u529E\u516C\u5BA4\u3002"],[6699301,3838340,7422778,"apron",15113061,"\u7B2C\u4E00\u58F6\u5496\u5561\u603B\u7559\u7ED9\u8D76\u65E9\u73ED\u7684\u4EBA\u3002\u4F34\u4FA3\u5E2E\u5FD9\u7F1D\u4E86\u56F4\u88D9\u4E0A\u7684\u53F6\u5B50\u3002"],[3681323,10310755,3887725,"bob",15974285,"\u6BCF\u5468\u6311\u4E00\u5929\u5E26\u5168\u5BB6\u8D70\u4E00\u6761\u6CA1\u8D70\u8FC7\u7684\u8DEF\uFF0C\u518D\u8BF7\u5B66\u751F\u753B\u4E0B\u5B83\u3002"],[6372406,12030790,4547680,"specs",13732709,"\u559C\u6B22\u6536\u65E7\u5730\u56FE\u3002\u548C\u5BB6\u91CC\u8001\u4EBA\u4E00\u8D77\u8BB0\u4E0B\u642C\u8D70\u7684\u5E97\u94FA\u3002"],[2630709,3902620,3492192,"bun",10968385,"\u7528\u5236\u670D\u5269\u4E0B\u7684\u5E03\u505A\u53D1\u5E26\u3002\u628A\u65E9\u73ED\u65F6\u95F4\u8BB0\u5728\u5408\u79DF\u5C4B\u95E8\u80CC\u540E\u3002"],[4206123,14983463,2378084,"cap",15178343,"\u5934\u76D4\u91CC\u85CF\u4E86\u4E00\u5F20\u624B\u753B\u7684\u8857\u5DF7\u56FE\u3002\u6BCF\u6B21\u9001\u4EF6\u90FD\u4F1A\u770B\u4E00\u773C\u5DF7\u53E3\u7684\u732B\u3002"],[13939873,7833175,6307920,"specs",14985342,"\u66FF\u8001\u4F34\u517B\u4E86\u4E00\u76C6\u8584\u8377\uFF0C\u53BB\u6CB3\u6E7E\u590D\u8BCA\u524D\u4F1A\u5148\u5230\u957F\u6905\u4E0A\u6B47\u4F1A\u513F\u3002"]];function Tr(i,e,t=!1){_o=!0;let n=Y(i),s=Y(n),r=Y(s,0,.818,0),o=[],a=[],c=[],[l,h,u,f,d]=$p[e],p=16773841;t&&x.coat&&(h=[h,ie,lt,jt][x.coat]);let _=(R,O,X,D,k,K,W,he)=>I(R,O,X,D,k,K,W,he,Lt(K,W,he)*.36,"felt");ue(r,d,0,0,0,.652,.622,.606),ue(r,l,0,.082,-.086,.711,.637,.618),ue(r,l,0,.205,.038,.696,.362,.617);for(let R=-2;R<=2;R++){let O=R/2;ue(r,l,.133*R,.221-.068*O*O,.231-.1*O*O,.197,.154+.044*ce(R*4+e),.164).rotation.z=O*.6+.29}if((f==="bob"||f==="apron")&&ue(r,l,0,-.058,-.139,.73,.61,.521),(f==="bun"||f==="apron")&&(ue(r,h,.1,.327,-.18,.29,.207,.229),ue(r,l,.106,.399,-.211,.308,.29,.31)),["cap","beret"].includes(f)){let R=Y(r,0,.292,-.035);R.rotation.z=f==="cap"?0:-.112;let O=f==="cap"?h:2715502;ue(R,O,0,0,0,.779,.31,.724,"felt"),ue(R,Ot(O,.79),0,-.055,.02,.76,.141,.733,"felt"),f==="cap"&&ue(R,O,0,-.06,.302,.616,.078,.42),ue(R,Ue,0,.171,0,.087,.071,.085),ue(R,Fe,.158,.035,.314,.121,.115,.06),ue(R,8961637,.191,.094,.294,.097,.048,.055).rotation.z=.45}for(let R of[-1,1]){ue(r,d,.308*R,-.026,-.008,.104,.153,.1),ue(r,l,.304*R,.078,.068,.082,.218,.142);let O=Y(r,.116*R,-.019,.282);O.rotation.y=R*.297,ue(O,3677988,0,0,0,.064,.093,.043),ue(O,16774605,.009,.021,.019,.019),c.push(O),ue(r,15040099,R*.179,-.081,.238,.103,.052,.026).rotation.y=R*.54,ue(r,l,R*.123,.072,.274,.084,.022,.022).rotation.z=R*.124,f==="specs"&&Jt(r,ke,R*.121,-.019,.303,.091,.0115)}f==="specs"&&I(r,ke,0,-.009,.31,.062,.018,.016,0),ue(r,15832680,0,-.069,.303,.043,.038,.039);let m=ot(r,Xa("smile",()=>new Qr(.046,.008,5,12,Be*.74)),8599857,0,-.097,.291,1,.77,1);m.rotation.z=Be*1.13,ue(s,h,0,.247,0,.518,.54,.374,"felt"),Z(s,h,0,.188,0,.5,.292,.94,"felt").scale.z=.361,ue(s,Ot(h,.87),0,.055,0,.505,.115,.37,"felt");for(let R of[-1,1])ue(s,p,R*.071,.442,.109,.175,.084,.149,"felt").rotation.z=.42*R,ue(r,l,.251*R,.155,.163,.148,.264,.16).rotation.z=R*.39,e%3===0&&ue(r,l,.281*R,.005,-.107,.189,.34,.237);if(ue(s,p,0,.463,.019,.355,.099,.331),Z(s,d,0,.521,.013,.174,.152),_(s,u,0,.019,0,.408,.161,.306),["apron","bun"].includes(f)){_(s,et,0,.205,.171,.331,.419,.053),_(s,pe,0,.128,.205,.226,.138,.044);for(let R of[-1,1])_(s,q,R*.151,.391,.136,.049,.205,.068)}else{for(let R=0;R<3;R++)ue(s,q,0,.341-R*.11,.173,.034);e===3&&_(s,fn,0,.31,.191,.053,.253,.03)}if(t||e===8){let R=e===8?jt:11228206;_(s,R,0,.255,-.206,.413,.432,.241),_(s,Ue,0,.164,-.339,.346,.182,.097),_(s,16503428,0,.355,-.326,.354,.09,.057);for(let O of[-1,1])_(s,R,O*.18,.322,.149,.056,.297,.075),_(s,et,O*.18,.261,.189,.058,.078,.034);ue(s,Fe,0,.164,-.394,.074)}for(let R of[-1,1]){let O=Y(s,R*.265,.371,0),X=Y(O,0,-.218,0);ue(O,h,0,-.073,0,.217,.345,.229,"felt"),ue(O,h,0,-.184,0,.185,.184,.21,"felt"),ue(X,d,-R*.057,-.135,.074,.078,.099,.092),Z(X,et,0,-.097,0,.178,.044,1,"felt"),_(X,Ot(h,.82),0,-.041,0,.16,.149,.18),ue(X,d,0,-.149,.018,.164,.18,.167),o.push([O,X,R]);let D=Y(s,R*.116,0,0),k=Y(D,0,-.219,0);_(D,u,0,-.083,0,.202,.299,.246),_(k,u,0,-.078,0,.179,.231,.192),_(k,q,0,-.168,0,.176,.079,.198),_(k,t?Wp:ke,0,-.212,.057,.209,.143,.336),_(k,et,0,-.266,.058,.222,.054,.337),ue(k,q,0,-.168,.134,.13,.027,.074),a.push([D,k,R])}for(let R of[-1,1])_(s,p,R*.084,.45,.166,.15,.094,.074).rotation.z=-R*.5,_(s,Ue,R*.092,.156,.182,.076,.047,.046);let g=Y(s,0,.473,.02);ue(g,e%2?fn:Fe,0,0,0,.555,.138,.467,"felt"),_(g,Je,.123,-.114,.195,.133,.28,.067);let y=Y(s,0,.27,.39),M=Y(y),S=Y(y),A=Y(y),E=Y(y),v=Y(y);for(let R of[-1,1])_(M,ie,.14*R,0,0,.285,.353,.061).rotation.y=R*-.21,_(M,q,.14*R,.012,-.039,.249,.33,.04).rotation.y=R*-.21;_(A,Ce,.135,.04,0,.177,.274,.068),_(S,Ue,0,-.086,.021,.651,.37,.389),_(S,St,0,-.086,.216,.086,.37,.019),Z(E,q,.13,.1,0,.17,.215,1.08),Z(E,ke,.13,.205,0,.15,.025),at(v,ke,[.19,.25,0],[.42,-.63,.31],.044),_(v,Fe,.42,-.69,.31,.345,.208,.17);let T=e*11,U=0,P=ji(n,0,0,1.16,.832,.023);return n.act=(R,O,X,D="idle")=>{let k=D==="bike",K=D==="sit",W=D==="wave",he=D==="talk",j=D==="work",re=D==="shop";U=ps(U,Xn(O/Bt(.001,X)*.8,0,1),Lt(X*13,1)),T+=O*(k?2.59:5.74),s.position.y=k?.938:K?.589:.514+.051*U*ae(ce(T))+.008*ce(R*3+e),s.rotation.x=k?.254:j?.16+.084*ce(R*4):U*.088,s.rotation.z=.045*Qe(T)*U,s.position.x=.022*U*ce(T),r.rotation.z=W?.115:he?.089*ce(R*3):.036*ce(R*1.1+e),m.scale.y=W?1.12:he?.72+.3*ce(R*16):.72,r.rotation.y=.226*ce(R*1.37+e)*(1-U),r.rotation.x=k?-.37:he?.119*ce(R*7):j?.166:-.074+.045*ce(R*2.1+e);for(let Ie of c)Ie.scale.y=(R+e*.744)%4.04<.092?.088:W?.55:he?1.14:1;for(let[Ie,Ye,$]of a){let Ee=Qe(T)*$;Ie.rotation.x=K?-1.54:k?-1.2+.562*Ee:-.649*U*Ee,Ye.rotation.x=K?1.55:k?1.12+ce(T)*$*.588:.85*U*Bt(0,-$*ce(T))}for(let[Ie,Ye,$]of o)Ie.rotation.z=$*(W&&$===-1?2.16+.249*ce(R*9):.114),Ie.rotation.x=k?-1.16:K?-.47:j?-.83+.24*$*ce(R*4):re?-1.07:he?-.41+.28*ce(R*5+$):.61*U*$*Qe(T),Ye.rotation.x=k?-.189:j?-.79:-.093-U*.36;let le={read:M,carry:S,sweep:v,phone:A,sip:E}[D];for(let Ie of[M,S,v,A,E])Ie.scale.setScalar(Ie===le?1:0);if(g.scale.setScalar(Bf.value===3||t&&x.ribbon?1:0),le){for(let[Ie,Ye,$]of o)Ie.rotation.x=D==="sweep"?-.79+ce(R*4)*.27:-1.28,Ye.rotation.x=-.39;r.rotation.x=.28+.057*ce(R*3),y.position.y=.285+(D==="sip"?.13+.09*ce(R*3):.018*ce(R*3)),y.rotation.z=D==="sweep"?.42*ce(R*4):0}P.visible=D!=="jump"},_o=!1,n.act(e,0,.016),n}function Er(i){let e=Y(i),t=[];for(let n of[-1,1]){let s=Y(e,0,.343,n*.557);s.rotation.y=Be/2,Jt(s,Ce,0,0,0,.307,.043),Jt(s,q,0,0,0,.273,.011);for(let r=0;r<6;r++){let o=Be*r/6;at(s,13876626,[.27*Qe(o),.27*ce(o),0],[-.27*Qe(o),-.27*ce(o),0],.013)}t.push(s)}for(let[n,s]of[[[0,.343,-.557],[0,.871,-.143]],[[0,.343,-.557],[0,.331,0]],[[0,.331,0],[0,.871,-.143]],[[0,.331,0],[0,.746,.394]],[[0,.343,.557],[0,1.111,.373]],[[0,.687,-.108],[0,.751,.411]]])at(e,Je,n,s,.067);ue(e,ke,0,.872,-.091,.297,.139,.33),at(e,ke,[-.34,1.116,.361],[.34,1.116,.361],.064),I(e,Ue,0,.948,.642,.483,.289,.339,.06,"wood");for(let n=0;n<3;n++)I(e,et,0,.882+n*.088,.642,.495,.035,.36,.016);return ji(e,0,0,.798,1.94,.02),e.spin=n=>t.forEach(s=>s.rotateZ(-n/.35)),e}function Qp(i){_o=!0;let e=Y(i);ue(e,Ue,0,.275,0,.441,.409,.759),ue(e,q,0,.356,.201,.36,.367,.427),ue(e,Ue,0,.539,.295,.529,.44,.411);for(let n of[-1,1]){Z(e,Ue,n*.169,.759,.285,.183,.198,.05,"clay",5),ue(e,Ce,n*.104,.564,.48,.039,.056,.032),ue(e,q,n*.08,.496,.476,.159,.116,.074);for(let s of[-1,1])ue(e,St,n*.146,.136,s*.227,.145,.207,.181)}ue(e,lt,0,.52,.529,.044);let t=Y(e,0,.31,-.299);for(let n=0;n<7;n++)ue(t,n<5?Ue:q,.071*ce(n*.71),.072*n,-n*.047,.147);return e.tick=n=>t.rotation.z=ce(n*3)*.61,_o=!1,ji(e,0,0,.976,1.51,.02),e}var qa=[],Wf=[];function tv(){let i=Y(Ni);I(i,pe,0,-.183,0,4.24,.39,5.43,.118,"wood");for(let t=0;t<16;t++)I(i,Ot(Ue,.94+tn(.131)),0,.009,-2.388+t*.319,3.962,.073,.311,.026,"wood");for(let t of[-1,1])for(let n of[0,1]){let s=Y(Ni,n?1.99*t:0,0,n?0:2.575*t,n?-t*Be/2:t===1?Be:0),r=n?5.3:4.14;qa.push({o:s,x:n?t:0,z:n?0:t}),I(s,t===-1&&!n?10602669:16769714,0,1.54,0,r,3.16,.174,.067,"plaster");for(let o of[.19,2.993])I(s,pe,0,o,.096,r,.181,.148,.042,"wood");if(!n&&t===-1){Ch(s,-.499,1.974,.158,1.786,1.49,ie,2),I(s,pe,-.5,2.789,.302,2.43,.071,.07,.032);for(let o of[-1,1]){let a=Y(s,-.5+o*.903,2.754,.348);for(let c=0;c<5;c++)I(a,c%2?q:et,c*.096-.186,-.779,c%2*.061,.136,1.529,.074,.032,"felt");Wf.push(a)}mn(s,-.814,1.15,.504,.318)}else if(!n)Ih(s,0,.148,ie,"16");else for(let o of[-1,0,1])I(s,pe,o*.847,2.041,.128,.694,.791,.113),I(s,q,o*.847,2.041,.197,.61,.713,.042,.02),ue(s,[ie,Je,Fe][o+1],o*.847,2.079,.233,.339,.329,.035),ue(s,Gt,o*.847+.111,2.254,.241,.189,.093,.032).rotation.z=.774}I(i,ie,-.106,.063,.659,1.664,.037,1.998,.018,"felt");for(let t of[-1,1])for(let n=0;n<3;n++)I(i,et,-.106,.086,.659+t*(.84-n*.065),1.65,.011,.027,0);I(i,pe,1.171,.256,-1.149,1.301,.43,2.341,.107,"wood"),I(i,Ue,1.171,.673,-2.286,1.382,.94,.11,.049),I(i,q,1.171,.576,-1.149,1.305,.308,2.262,.149,"felt"),I(i,St,1.171,.801,-1.927,1.04,.21,.594,.101,"felt"),I(i,14907218,1.171,.712,-.777,1.347,.294,1.568,.141,"felt");for(let t=0;t<5;t++)I(i,t%2?lt:et,1.171,.846,-1.34+.251*t,1.214,.039,.095,.017,"felt");Zt(1.171,-1.149,1.37,2.433,!0),I(i,Ue,-1.376,.811,-.783,.896,.108,1.831,.05,"wood");for(let t of[-1,1])I(i,pe,-1.376,.431,-.783+t*.783,.859,.747,.128,.05);Zt(-1.376,-.783,.932,1.821,!0);for(let t=0;t<6;t++)I(i,t%2?St:et,-1.358,.872+.019*t,-.594,.54,.021,.541,.01).rotation.y=tn(.126);ue(i,Je,-1.358,.992,-.594,.266,.012,.28),Z(i,ie,-1.462,.986,-.136,.18,.232),Jt(i,ie,-1.352,.99,-.136,.06,.021);for(let t=0;t<8;t++)I(i,[ie,Je,et,Xt][t%4],-1.622,1.061,-1.472+.065*t,.28,.368+tn(.141),.057,.019);let e=Y(i,-.772,0,-.421);Z(e,ie,0,.29,0,.181,.531),Z(e,pe,0,.552,0,.557,.113),Zt(-.767,-.427,.539,.526,!0),I(i,Ue,1.564,.646,1.424,.583,1.152,1.689,.081,"wood"),Zt(1.56,1.42,.633,1.688,!0);for(let t=0;t<4;t++)I(i,pe,1.27,.307+t*.239,1.424,.048,.206,1.544,.02),ue(i,Fe,1.228,.307+t*.239,1.424,.079);mn(i,1.533,1.234,1.908,.507);for(let t=0;t<4;t++)I(i,[ie,Je,Xt,q][t],1.585,1.248+t*.094,1.036,.421,.093,.528,.025);mn(i,-1.51,.056,1.941,.718),Zt(-1.51,1.941,.58,.58,!0),Z(i,ke,-.088,2.733,-1.342,.042,.624),Z(i,ie,-.088,2.372,-1.342,.669,.338,.382),zi(i,-.088,2.167,-1.342,.239),ji(i,1.075,-1.183,2.049,3.228,.053),ji(i,-1.285,-.833,1.812,2.762,.052),yh(i)}var Ba=new Map,Rp=new rs,rh=new Wi,nv=new Ut;function Ph(i){i.userData.pieces=[],i.traverse(e=>{if(!e.isMesh||!e.material.userData.style)return;let t=e.material.userData.style,n=e.geometry.uuid+t;if(!Ba.has(n)){let s=new Yr(e.geometry,uo(t),t==="felt"?150:512);s.instanceMatrix.setUsage(Wu),s.frustumCulled=!1,s.receiveShadow=!0,dn.add(s),Ba.set(n,s)}i.userData.pieces.push([e,Ba.get(n)]),e.visible=!1})}function iv(){bn.updateMatrixWorld(),Rp.setFromProjectionMatrix(nv.multiplyMatrices(bn.projectionMatrix,bn.matrixWorldInverse));for(let i of Ba.values())i.count=0;for(let i of[Qn,li,...Di,...zs.map(e=>e.o)])if(!(!i?.visible||x.inRoom&&i!==Qn&&i!==li)&&(rh.center.copy(i.position),rh.center.y+=.92,rh.radius=1.21,!!Rp.intersectsSphere(rh))){i.updateWorldMatrix(!0,!0);for(let[e,t]of i.userData.pieces){if(t.count>=t.instanceMatrix.count)continue;let n=e,s=!1;for(;n&&n!==i;){if(!n.scale.x){s=!0;break}n=n.parent}if(s)continue;let r=t.count++;t.setMatrixAt(r,e.matrixWorld),t.setColorAt(r,e.material.color)}}for(let i of Ba.values())(i.visible=i.count>0)&&(i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0)}function em(i){let e=i.matrixWorld.clone().invert(),t=new Map;i.traverse(n=>{if(!n.isMesh||n.isInstancedMesh||!n.material.userData.style)return;let s=n.material.userData.style;t.has(s)||t.set(s,[]),t.get(s).push(n)});for(let[n,s]of t){if(s.length<3)continue;let r=[],o=[],a=[],c=[];for(let d of s){let p=d.geometry,_=new Ut().multiplyMatrices(e,d.matrixWorld);if(_.determinant()===0){d.removeFromParent();continue}let m=new ht().getNormalMatrix(_),g=new ds,y=r.length/3;for(let M=0;M<p.attributes.position.count;M++){g.fromBufferAttribute(p.attributes.position,M).applyMatrix4(_),r.push(g.x,g.y,g.z),g.fromBufferAttribute(p.attributes.normal,M).applyNormalMatrix(m),o.push(g.x,g.y,g.z);let S=d.material.color;a.push(S.r,S.g,S.b)}if(p.index)for(let M of p.index.array)c.push(y+M);else for(let M=0;M<p.attributes.position.count;M++)c.push(y+M);d.removeFromParent()}let l=new Wn;for(let[d,p]of Object.entries({position:r,normal:o,color:a}))l.setAttribute(d,new Wt(p,3));l.setIndex(c);let h=uo(n),u=h.clone();u.onBeforeCompile=h.onBeforeCompile,u.customProgramCacheKey=h.customProgramCacheKey,u.vertexColors=!0;let f=new jn(l,u);f.castShadow=!0,f.receiveShadow=!0,i.add(f)}}var Xf=new jn(new as(2,2),new Ri({depthWrite:!1,depthTest:!1,uniforms:{base:{value:dn.background}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,.9999,1.);}",fragmentShader:`varying vec2 v;uniform vec3 base;
 void main(){
 vec2 a=v-vec2(.51,.56);
 float k=1.1-dot(a,a)*.64+(v.y-.6)*.11;
 float tooth=fract(sin(dot(gl_FragCoord.xy,vec2(31.151,12.1414)))*14465.);
 gl_FragColor=vec4(base*k+vec3(.016,.009,.0)*(tooth-.41),1.);
 #include <colorspace_fragment>
 }`}));Xf.frustumCulled=!1;Xf.renderOrder=-500;dn.add(Xf);var qf=ot(dn,Rh,new ss({transparent:!0,depthWrite:!1,map:zf(256,256,(i,e,t)=>{i.fillStyle="#27494db5",i.filter="blur(9px)",i.fillRect(33,33,190,190)})}),.76,-2.05,-.25,53.9,53.9,1);qf.rotation.x=-Be/2;qf.visible=!1;dn.fog=new Zo(16574402,.01);function wi(i,e=0){let t=ce(i*78.233+e*13.761)*43758.5453;return t-Math.floor(t)}var tm={value:9.5};function Mh(i,e,t,n,s=!1){let r=wi(e,t),o=s?5:Math.floor(r*5),a=Y(i,e,.06,t,r*6),c=[5279826,3635302,10005833,6914880,8166492,3312496][o],l=[10402117,7512919,15320909,13146441,14851721,7780970][o],h=[1,1.28,.76,1,.95,1][o];a.scale.setScalar(n/5),Z(a,12160354,0,.008,0,1.37,.045,1.05,"wood",10);for(let u=0;u<6;u++){let f=Y(a,0,0,0,u*2.37);at(f,ke,[0,.39,0],[.61,.025,0],.184,.27,"wood"),ot(f,Fi,u%2?l:Gt,.57,.13,.19,.4,.06,.16,"canopy").rotation.z=.48}at(a,7361093,[0,0,0],[.16,1.26,.04],o===1?.54:.39,.79,"wood"),at(a,9003846,[.16,1.23,.04],[-.07,s?4.24:3.29,.18],.32,.61,"wood");for(let u=0;u<(s?11:9);u++){let f=Y(a,0,0,0,u*2.398),d=wi(e+u,t+.3);if(s){let g=Y(f,0,4.12,.08);g.rotation.z=.12+.44*d-.34*(u%3);for(let y=0;y<4;y++){let M=y*.52;ot(g,Fi,y<2?c:l,M+.19,.54*M-.33*M*M,0,.88,.13,.68-y*.087,"canopy").rotation.z=.39-.67*M}continue}let p=1.21*h*(1-u*.063)*(.74+.44*d),_=2.42+u*.183+d*.41+(o===2?.23:0);at(f,pe,[.03,1.26+u*.104,0],[p*.54,_-.64,0],.18,.65,"wood"),at(f,ke,[p*.54,_-.64,0],[p,_,0],.13,.46,"wood"),o===1&&u<5&&at(f,ke,[p,_,0],[p*.89,.25+d,0],.043,.4);let m=(1.49-.035*u)*h;ot(f,kn,Ot(c,.76+u*.047),p,_,0,m,m*(o===2?1.23:.75),m,"canopy");for(let g=0;g<4;g++){let y=g*2.4,M=_+m*(.17+.18*ce(g*4+u)),S=p+m*.31*Qe(y),A=m*.32*ce(y);ot(f,Bi,Ot(g%4===1?l:c,.86+d*.42),S,M,A,m*.6,m*.38,m*.54,"canopy");for(let E of[1])ot(f,Fi,Ot(l,.96+.25*d),S+.15*E,M+m*.16,A,.49,.079,.252,"canopy").rotation.set(.19,y,.27*E)}if(o===0)for(let g of[-1,1])ot(f,Bi,Fe,p+m*.44,_-.18,g*.17,.245,.24,.25)}}function sv(i){let{o:e,w:t,h:n,n:s,d:r,num:o,id:a,glass:c,plant:l}=i;if(i.k==="deck"||i.k==="site")return;let h=r/2,u=wi(o),f=[2318430,8141879,3692665,11953468,5993049][Math.floor(u*5)],d=Y(e,0,0,h);for(let p of[-1,1]){let _=p*(t/2-.24);if(L(d,f,_,n*.5,.12,.24,n,.21),L(d,q,_-p*.16,n*.5,.14,.075,n,.13),!c&&s>1)for(let m=0;m<s;m++)L(d,et,_,m*3.23+.78,.195,.35,.23,.24);L(e,l?Ce:Ot(f,.82),p*t*.5,.29,0,.164,.55,r)}if(L(e,f,0,.28,-h,t,.42,.18),!c&&!l){let p=u>.5?1:-1;if(L(d,f,0,n-.31,.18,t+.29,.133,.56),!["US","DE","NL","UK","JP","villa"].includes(a)){let _=Y(e,p*t*.24,n+.29,-r*.21);if(o%3){for(let m of[-1,1])for(let g of[-1,1])L(_,ke,m*1.45,.8,g*.98,.117,1.6,.12);for(let m=-3;m<=3;m++)L(_,m%2?pe:f,m*.5,1.66,0,.27,.125,2.48);for(let m=-1;m<=1;m++)ot(_,kn,Gt,m,.41,0,1.25,.89,1.49,"canopy")}else{for(let m=-1;m<=1;m++)L(_,f,m*.94,.44,0,.88,.92,1.42);L(_,q,0,1,0,3.24,.165,1.83).rotation.x=.17}}}else if(c){for(let p=1;p<s;p+=3)L(d,f,0,p*3.23+.13,.35,t+.17,.17,1.05);for(let p of[-1,1])L(e,4285031,p*t*.41,n+.74,0,.7,1.76,r*.91)}else for(let p=-t*.42;p<t*.45;p+=4.7)L(d,f,p,2.34,.16,.26,4.71,.33),L(d,et,p,.45,.32,.34,.85,.26)}function Lh(i,e,t,n,s){let r=Y(i,e,t,n);for(let o=0;o<5;o++){let a=Y(r);a.rotation.z=o*xo/5,ot(a,Bi,s,.055,0,0,.113,.078,.069)}ot(r,Bi,Fe,0,0,.046,.073,.073,.05)}function rv(i){let{trim:e,w:t,d:n,num:s,id:r,title:o,glass:a,plant:c}=i;if(i.k==="deck")return;let l=Y(e,0,.07,n/2),h=wi(s)>.5?1:-1,u=h*Lt(t*.396,3.78);s===16&&(u=-3.86);let f=[2185555,11750716,3692150,14850892][s%4],d=Y(l,u,0,.51);if(s%3!==0||s===16){L(d,pe,0,.18,0,1.18,.33,.53,"wood");for(let p of[-1,1])L(d,q,0,.19,p*.276,1.23,.08,.054);for(let p=0;p<7;p++){let _=wi(p,s);ot(d,Fi,p%2?Gt:Kt,(p-3)*.17,.54,.055,.67,.24,.25,"canopy").rotation.z=1.1+p*.19,Lh(d,(p-3)*.16,.56+_*.24,.185,p%2?q:lt)}}else for(let p=0;p<(c?3:2);p++){let _=Y(d,p*.07,.26+p*.47,0,p*.15);L(_,p%2?Ue:12354905,0,0,0,.79,.46,.67,"wood"),L(_,et,-.12,0,.34,.09,.47,.025),L(_,St,.16,.08,.35,.29,.16,.024)}if(o||s%4===0){let p=Y(l,-u,2.62,.18,1.571);L(p,Ce,-.52,.41,0,1.21,.071,.071);for(let _ of[-1,1])at(p,ke,[-.66+.25*_,.39,0],[-.66+.25*_,.21,0],.03);I(p,f,-.67,-.12,0,.83,.78,.157,.095);for(let _ of[-1,1])Z(p,Fe,-.67,.07,_*.11,.19,.081),ue(p,16760136,-.67,-.131,_*.102,.403,.411,.085),ot(p,Fi,Xt,-.54,.084,_*.14,.23,.078,.06).rotation.z=.46}if(!a){let p=Y(l,t*.42,0,.3);for(let _=0;_<9;_++){let m=_*.313;ot(p,Fi,_%3?Kt:Gt,.115*Qe(_*3),.26+m,.016,.44,.219,.168,"canopy").rotation.z=.78*ce(_*4)}at(p,Kt,[0,.04,0],[0,2.85,0],.039)}if(s===16||s===40||r==="bazaar"){let p=Y(l,-1.01,1.41,.375);L(p,ke,0,0,0,.52,.69,.11,"wood");for(let _ of[-1,1]){let m=Y(p,.063*_,.112*_,.069+_*.004);m.rotation.z=_*.112,L(m,_===1?St:et,0,0,0,.32,.39,.016);for(let g=0;g<4;g++)L(m,g?Ce:Je,0,.096-.049*g,.017,.21-g*.021,.015,.01)}}}function ov(i){let{trim:e,w:t,d:n,num:s,id:r,glass:o,plant:a}=i;if(i.k==="deck"||i.k==="site")return;let c=wi(s,25)>.5?1:-1,l=Y(e,c*t*.24,.085,-n*.5-.075,Be),h=Tm[s%13];if(L(l,h,-1.37,1.48,0,.104,2.96,.135),a||o||s%4===1){L(l,o?Ce:pe,0,.28,.26,2.19,.54,.61,"wood");for(let u of[-1,1])L(l,o?ie:Ue,u*.49,.39,.58,.88,.22,.046),L(l,q,u*.49,.39,.607,.33,.11,.016);for(let u=0;u<4;u++)ot(l,kn,Gt,(u-1.5)*.53,.76,.23,.71,.56+.21*ce(u),.62,"canopy")}else if(["villa","UK","US","DE","NL"].includes(r)||s%4===2){for(let u of[-1,1])Z(l,pe,u*.97,1.39,.18,.087,2.76);for(let u=0;u<5;u++){L(l,Ue,0,.57+u*.46,.15,2,.067,.065);for(let f=0;f<4;f++)ot(l,Fi,f%2?Kt:Gt,.56*f-.85,.57+u*.46+.17*ce(f+u),.23,.53,.29,.204,"canopy").rotation.z=Qe(u+f),(f+u)%3===0&&Lh(l,.56*f-.85,.55+u*.46,.32,lt)}}else if(s%4===3){po(l,0,2.54,.24,2.61);for(let u of[-1,1])at(l,pe,[u*1.42,.1,.26],[u*1.42,2.68,.26],.069)}else{I(l,ie,0,1.56,.064,1.59,1.04,.166,.067);for(let u=-1;u<=1;u++){let f=Y(l,u*.447,1.55,.157);f.rotation.z=ce(u+s)*.12,L(f,u?q:Fe,0,0,0,.377,.654,.041);for(let d=0;d<5;d++)L(f,d?ke:Je,0,.216-d*.091,.025,.232,d?.022:.061,.013)}}}function av(){for(let[i,e]of[[-187,26],[-182,155],[-168,151],[-179,48],[-127,-98],[-186,35]]){let t=Y(Xe(i,e),i,.088,e,.17);for(let n=0;n<4;n++){for(let s=-2;s<=2;s++)L(t,n%2?Ue:pe,s*.254,.146+n*.153,.86,.22,.08,1.35,"wood");for(let s of[-1,1])L(t,ke,0,.071+n*.153,.86+s*.43,1.26,.077,.114)}for(let n of[0,1]){let s=Y(t,1.37+n*.54,0,.53-1.24*n);for(let r of[.093,1.13])Z(s,Ue,0,r,0,1.22,.13);Z(s,Ce,0,.61,0,.926,1);for(let r=0;r<9;r++)Jt(s,n?5723474:fn,0,.22+.099*r,0,.46,.047,!0)}Zt(i+1,e,3.93,2.54)}for(let[i,e]of[[-64,-145],[51,-118],[-144,145],[16,57],[6,-60],[115,119]]){let t=Y(Xe(i,e),i,.079,e,.15);for(let n=0;n<7;n++)for(let s of n===2||n===5?[-.39,.39]:[0]){let r=Y(t,s,0,.79*n);for(let o of[-1,1])L(r,q,o*.36,0,0,.047,.014,.76),L(r,q,0,0,o*.36,.76,.014,.042);Jt(r,n%2?ie:lt,0,.012,0,.153,.024,!0)}for(let n of[-1,1])mn(t,n*1.27,0,.3,.85)}for(let[i,e]of[[-60,-149],[17,62],[-29,57],[172,-181],[116,-135],[166,12],[49,115],[-174,-151],[146,-81]]){if(ae(e+82)<5)continue;let t=Y(Xe(i,e),i,.08,e,.19);for(let n=-1;n<=1;n++){let s=Y(t,2.2*n,0,.36*ce(n),n*.3);I(s,pe,0,.21,0,2.14,.38,1.39,.145,"wood"),L(s,ke,0,.43,0,2.03,.077,1.21);for(let r=-2;r<=2;r++)ot(s,kn,r%2?Kt:Gt,r*.391,.55,.19,.63,.54,.69,"canopy"),Lh(s,r*.37,.82,.34,n?Fe:lt)}Mh(t,0,-.21,5.8),Zt(i,e,5.94,1.67)}for(let i=0;i<17;i++){let e=163+1.65*i,t=-184+2.21*ce(i*.57);i%4===1?Mh(Xe(e,t),e,t,5+ce(i)):ot(Xe(e,t),kn,Gt,e,.37,t,2.84,1.34,2.26,"canopy")}}function Li(i,e,t){return Xn((i-e)/(t-e),0,1)}function gn(i,e){let t=Li(-i,74,93);return 2.28*Li(-e,72,91)+t*(1.26*Li(-e,36,44)+3.12*Li(-e,143,161))+1.78*Li(e,130,148)+.72*Bt(0,1-ae(i-82)/12)*Li(e,20,35)*Li(62-e,0,15)}function lv(i,e){let t=Lt(ae(ae(i)-82),ae(i+10),ae(i-(e===1?42:19)));return Li(t,7,19)*(2.5+1.9*ce(i*.078+e)+.57*ce(i*.29))}function nm(i){return 4.2*Li(12-ae(i),0,6.5)}function Eo(i,e){return gn(i,e)+(ae(e-83)<15&&ae(ae(i)-82)<6?.49*Qe((e-83)*Be/30):0)}function hh(i,e){return Eo(i,e)+(x.upper&&ae(e+148)<2.12?nm(i):0)}function Yf(i){i.updateWorldMatrix(!0,!0);for(let e of[...i.children]){if(e.userData.absolute)continue;let{x:t,z:n}=e.position;if(e.userData.street){Yf(e);continue}let s=e.getWorldPosition(new ds),r=gn(s.x,s.z);if(e.isMesh&&e.scale.y<.13&&e.position.y<.3&&(e.scale.x>1||e.scale.z>1)&&e.material.userData.style){let o=e.scale.x,a=e.scale.z,c=e.position.y+e.scale.y/2,l=e.localToWorld(new ds(-.5,0,-.5)),h=e.localToWorld(new ds(.5,0,.5));if(Lt(l.z,h.z)<-34||Bt(l.z,h.z)>129||Bt(l.x,h.x)>69&&Lt(l.x,h.x)<95){let u=function(M,S,A){return[0,...A.map(E=>(E-M)/(S-M)).filter(E=>E>0&&E<1).sort((E,v)=>E-v),1]},f=u(l.x,h.x,[-93,-74,70,82,94,...i.userData.avenue?Array.from({length:96},(M,S)=>S*4-191):[]]),d=u(l.z,h.z,[-161,-143,-91,-72,-44,-36,20,35,47,62,130,148]),p=ae(e.matrixWorld.elements[0])<.01,_=p?d:f,m=p?f:d,g=new as(1,1,_.length-1,m.length-1).rotateX(-Be/2),y=g.attributes.position;for(let M=0;M<y.count;M++){y.setXYZ(M,_[M%_.length]-.5,0,m[Math.floor(M/_.length)]-.5);let S=new ds().fromBufferAttribute(y,M).applyMatrix4(e.matrixWorld);if(i.userData.avenue){let A=Zf(S.x,i.userData.avenue);y.setZ(M,y.getZ(M)+A/a),S.z+=A}y.setY(M,gn(S.x,S.z))}g.computeVertexNormals(),e.scale.y=1,e.position.y=c,e.geometry=g;continue}}e.position.y+=r}}function Zf(i,e){return(e===140?1.86:1.48)*ce(i*.078)*ce(i*Be/82)**2}function cv(i){for(let[e,t]of[[-62,260],[133,70]])L(i,15191977,0,-.03,e,384,.078,t,"paving");L(i,4233117,0,-.68,83,3900,.58,3900,"water");for(let e of[-1,1])for(let t=-192;t<192;t++){let n=e>0?98:68,s=lv(t+.5,e),r=n-e*s;L(i,12033664,t+.5,-.42,n-e*(s/2-.08),1.04,.87,s+.44,"brick"),s>1.1?(L(i,9547110,t+.5,.034,r+e*s*.5,1.04,.027,s,"grass"),Pn()<.55&&ot(i,kn,pn([Gt,Kt,11450967]),t,.12,r,1.7,.53+Pn(),1.38,"canopy"),Pn()<.38&&ot(i,Bi,13088148,t,-.36,r-e*.75,1.3,.63,1.5)):t%5===0&&Z(i,ke,t,.02,n,.32,.88)}}function hv(){let i=Y(sn);for(let e of[-1,1])for(let t of[-1,1]){let n=new as(334,336,94,88).rotateX(-Be/2),s=n.attributes.position;for(let r=0;r<s.count;r++){let o=s.getX(r)+t*167,a=s.getZ(r)+(e>0?266:-100),c=Bt(ae(o)-192,a-168,-192-a),l=.8*ce(o*.063+a*.046)+.53*Qe(a*.147-o*.07)+.29*ce(o*.21-a*.13),h=c-30-15*l-14*ce(a*.04),u=gn(o,a)-.19;c<0?u-=.041:u+=Li(c,1,21)*(2.2+2.5*l+Bt(0,-a-137)*.11+Bt(0,o-195)*.08)-Bt(0,h)*.74,s.setXYZ(r,o,u,a)}n.computeVertexNormals(),ot(i,n,10007914,0,0,0,1,1,1,"grass")}for(let e=0;e<2500;e++){let t=tn(233),n=tn(220)-11,s=Bt(ae(t)-192,n-168,-192-n);if(s<3||s>30||ae(n-83)<21||ae(ae(t)-82)<7||Lt(ae(n),ae(n+82),ae(n-140),ae(n-42))<7)continue;let r=gn(t,n),o=Pn()*6;ot(i,kn,pn([7379038,9746276,6459753,11912818]),t,r-.8,n,7+o,7+Pn()*14,6+o,"canopy")}nn(i)}function uv(){let i=Y(sn,0,gn(0,-148),-148);for(let e of[-1,1]){for(let n=0;n<24;n++){let s=12-(n+.5)*6.5/24,r=(n+1)*.175;L(i,n%3?13677460:et,s*e,r/2,0,.276,r,3.82,"paving");for(let o of[-1,1])L(i,q,s*e,r+.13,o*1.9,.28,.32,.2)}for(let n of[-1,1]){at(i,ie,[12*e,1,n*1.86],[5.5*e,5.2,n*1.86],.11);for(let s of[6,8,10,11.9])Z(i,ie,s*e,nm(s)+.52,n*1.86,.09,1.09);L(i,Ue,4.89*e,2,n*1.44,.46,4,.53,"wood")}let t=Y(i,e*6,0,-3.12);I(t,ie,0,2.72,0,2.34,5.44,2.34,.22);for(let n of[0,4.2])I(t,ie,0,5.75,0,2.34,1,2.34),L(t,ft,0,n+1.04,1.18,1.57,2,.12,"glass"),Z(t,q,0,n+1.04,1.26,.055,2);I(t,q,0,6.34,0,2.59,.24,2.6),Zt(6*e,-151.12,2.35,2.32),Bn(4*e,-151,"\u4E58\u5347\u964D\u68AF\u4E0A\u6652\u53F0",()=>Jf(!0,e),1.73),Zt(8.8*e,-148,6.45,3.77)}I(i,q,0,4.01,0,11.16,.4,4,.09);for(let e of[-1,1]){for(let t=-5;t<=5;t++)Z(i,ie,t,4.7,1.86*e,.089,1);I(i,ie,0,5.19,e*1.86,11,.122,.15);for(let t=-4;t<=4;t+=2)mn(i,t,4.2,1.51*e,1.16)}for(let e of[-3.4,3.4])Z(i,pe,e,5.73,-1.71,.12,3.2);at(i,ke,[-3.4,7.25,-1.71],[3.4,7.25,-1.71],.04);for(let e=-3;e<=3;e++)L(i,[ie,jt,et,Xt][(e+4)%4],e,6.66,-1.71,.86,1.14,.055,"felt");nn(i),im=i}var im;function Jf(i,e){An=!1,x.upper=i,Ki(e*4,i?-148:-151),Oe(i?"\u6652\u84DD\u5ECA \xB7 \u6CBF\u4E1C\u897F\u4E24\u7AEF\u4E0B\u9636":"\u56DE\u5230\u677E\u5EAD\u5317\u8857"),Rn()}function sm(i,e,t){return x.inRoom||x.layer||Ft||An?!1:x.upper?ae(e+148)<1.69&&ae(i)<12.6:ae(e+148)<1.6&&ae(i)>11.45&&ae(i)<12.6&&ae(x.x)>=11.45}var fi=window.atlas,fv=[],yo=[sn,...[-5.6,-11.15,-3.6,-4.68].map(i=>Y(dn,0,i,0))],Fs=[0,-5.6,-11.15,-3.6,-4.68],rm=["\u8DEF\u9762","M1 \xB7 \u6F6E\u95E8\u7AD9\u5385","M1 \xB7 \u7AD9\u53F0","B1 \xB7 \u5355\u8F66\u5E93","\u84C4\u6C34\u5ECA"],uh=Y(dn),Sn=!1,$e=null,za=-1,Kf,om=0,am=0,fo=new Map,Os=[],vo=new Map;function Xe(i,e){let t=Math.floor(i/32),n=Math.floor(e/32),s=t+","+n;return fo.has(s)||fo.set(s,{x:t*32+16,z:n*32+16,p:Y(sn)}),fo.get(s).p}function nn(i){i.updateWorldMatrix(!0,!0),em(i),i.traverse(e=>{e.isMesh&&(e.frustumCulled=!0)})}function dv(i){i.removeFromParent(),i.traverse(e=>{if(e.isMesh){if(e.material.vertexColors)e.geometry.dispose(),e.material.dispose();else if(e.material.map&&e.material!==Jp)e.material.map.dispose(),e.material.dispose();else if(!e.material.userData.style){let t=vh.indexOf(e.material);t>=0&&vh.splice(t,1),e.material.dispose()}}})}function pv(i,e){return x.layer?Fs[x.layer]:Eo(i,e)}var L=(i,e,t,n,s,r,o,a,c="clay")=>I(i,e,t,n,s,r,o,a,0,c);function lm(i,e,t,n,s,r,o,a,c="",l=0,h="",u){let f=Y(sn,t,gn(t,n),n,l),d={id:i,k:e,x:t,z:n,w:s,d:r,n:o,num:a,title:c,rot:l,key:h,paint:u,o:f,h:["mill","shed","hall"].includes(e)?7.3:3.23*o,dx:t+(r/2+1.08)*ce(l),dz:n+(r/2+1.08)*Qe(l)};h&&vo.set(h,d),Os.push(d),e==="deck"?Zt(t,n,s*.25,r*.8):e!=="site"&&Zt(t,n,ae(ce(l))>.71?r:s,ae(ce(l))>.71?s:r),gv(d),yv(d),sv(d),nn(f)}function cm(i,e,t,n,s){let r=bn.position,o=r.x-i,a=r.z-e,c=At||Sn||ci&&r.y>92,l=[],h=(u,f)=>gt(u-i,f-e);for(let u of fo.values())u.p.visible=c||h(u.x,u.z)<(s||ci?148:85);for(let u of Os){let f=Bt(ae(u.x-i)-u.w/2,ae(u.z-e)-u.d/2),d=!!c||f<(s||ci?168:92);if(d&&!s&&!c&&!ci&&!x.inRoom&&!x.layer&&f<50)for(let _=.035;_<=1;_+=.03){let m=i+_*o-u.x,g=e+_*a-u.z;if(ae(m*Qe(u.rot)-g*ce(u.rot))<u.w/2+.2&&ae(m*ce(u.rot)+g*Qe(u.rot))<u.d/2+.55&&t+n*_<u.o.position.y+u.h+1.9){d=!1;break}}u.k==="site"&&!(x.mask&4)&&(d=!1),d!==u.o.visible&&(u.o.visible=d,f<35&&(ti=!0)),!c&&!x.inRoom&&!x.layer&&f<[14,23,35][x.quality]&&!u.trim&&l.push([f,u]),u.trim&&(u.trim.visible=d&&!c,f>48&&!c&&!x.inRoom&&(dv(u.trim),u.trim=null,am++))}if(l.length){let u=l.sort((d,p)=>d[0]-p[0])[0][1],f=Us;Us=103+u.num*317,u.trim=Y(sn,u.x,gn(u.x,u.z),u.z,u.rot),xv(u),vv(u),rv(u),ov(u),nn(u.trim),u.trim.visible=u.o.visible,om++,Us=f,ti=!0}}var mv={CN:[q,et],US:[9682871],JP:[q,11909292,15516566],FR:[16770751],UK:[12543570,14056276,11754051],NL:[12145976,15907948,4947849,12544336,9347975],SG:[10144962,16762498,q],ES:[15901816,et,15381350],DE:[Ue,16177041,9155990],works:[9547442,13996640],lane:[et,12830109,14061161,9746611,16764815],mill:[12281936,13336920],court:[14402182,12760480,15309170],commons:[Xt,et,q],heights:[q,12114131],bazaar:[lt,16761201,10076066,15111264],bank:[9749960,9810622],west:[11913402,13269840],villa:[St,et],east:[13022110,15578498],yards:[13399123,9878202],strand:[8894123,15836255,15042153],clinic:[q,Xt]};function Cp(i,e,t,n,s,r){let o=Y(i,e,t,n);o.rotation.x=.24,I(o,q,0,0,0,s,.17,r,.06),L(o,jt,0,.102,0,s-.17,.044,r-.17);for(let a=1;a<s;a++)L(o,Xt,a-s/2,.14,0,.035,.02,r-.2);for(let a=1;a<r;a++)L(o,Xt,0,.14,a-r/2,s-.2,.02,.03)}function gv(i){let{id:e,k:t,w:n,d:s,n:r,num:o,h:a,o:c}=i,l=s/2,h=i.c=i.paint??pn(mv[e]),u=i.accent=pn([ie,Wp,Je,Kt,jt,pe]),f=i.plant=["mill","shed","hall"].includes(t),d=i.glass=["glass","tower","library","office","clinic"].includes(t),p=["mill","UK","NL","west","yards"].includes(e)?"brick":["DE","US","JP"].includes(e)?"wood":"plaster";if(t==="site"){i.empty=Y(sn,i.x,0,i.z);let m=i.empty;for(let g=-2;g<=2;g++)for(let y of[-7,7])L(m,11966581,g*7,2,y,.6,4,.6);L(m,Ue,0,4,0,30,.35,16),L(m,ie,0,1,11,34,2,.2),an(m,"\u4E07\u8BED\u8857  /  \u4F4F\u5B85\u66F4\u65B0\u5DE5\u5730",0,1.2,11.2,6,.75);for(let g of[0,2,4,6,8,10,12,14])I(m,Fe,10,g+1,0,1,2.04,1),L(m,Ce,10,g,0,1.2,.14,1.2);I(m,Fe,1,16,0,29,.65,1.34),at(m,Ce,[-12,16,0],[-12,8,0],.1),nn(m)}gn(i.x,i.z)&&L(c,10190953,0,-.48,0,n,1.08,s,"brick");let _=t==="deck"?3.12:0;if(I(c,h,0,(a+_)/2,0,n,a-_,s,d?.67:.145,p),_){for(let m=-n/2+.8;m<n/2;m+=4)for(let g of[-1,1])I(c,q,m,1.6,g*(l-.8),.55,3.2,.55,.12);I(c,ie,0,1.6,0,n*.25,3.2,s*.8)}if(I(c,q,0,a,0,n+.59,.36,s+.61,.156),I(c,d?ft:10319451,0,a+.22,0,n+.24,.19,s+.3,.072),f){let m=Math.ceil(n/8),g=n/m;for(let y=0;y<m;y++){let M=(y+.5)*g-n/2;I(c,e==="mill"?fn:ft,M,a+1,0,g+.1,.36,s+.6,.1).rotation.z=.26,L(c,ie,M+g*.46,a+.74,0,.23,1.43,s,"glass");for(let S of[-1,1])L(c,q,M-g/2,a*.5,S*l,.34,a,.39)}for(let y of[-1,1]){let M=Y(c,y*n*.28,0,l);L(M,Ce,0,2.1,0,4.6,4.2,.24);for(let S=0;S<11;S++)L(M,y>0?ie:pe,0,.22+S*.37,.19,4.38,.34,.1);I(M,Ue,0,4.36,.59,5.4,.21,1.8)}}else if(["US","JP","UK","DE","villa"].includes(e)){let m=e==="UK"?1.46:e==="villa"?1.8:2.21;if(Fa(c,0,a+.15,0,n,s,m,h,e==="JP"?Ce:e==="UK"?jt:e==="villa"?12088153:fn),Ap(c,-n*.31,a+m+.37,-l*.59),["DE","US"].includes(e)){let g=Y(c,n*.22,a+m*.67+1,0,-Be/2);Cp(g,0,0,0,s*.66,n*.37)}e==="US"&&Fa(c,-n*.18,a+.28,l-.83,n*.49,3.14,1.64,h,jt)}else if(e==="NL"){Fa(c,0,a,0,n,s,2.97,h,fn);for(let m of[-1,1])for(let g=0;g<4;g++){let y=n*(1-g*.208);L(c,h,0,a+.47+.83*g,m*(l+.47),y,.92,.23,"brick"),I(c,q,0,a+.92+.83*g,m*(l+.47),y+.27,.18,.43)}}else if(e==="FR"){I(c,jt,0,a+1.26,0,n,2.45,s,.46),I(c,Ce,0,a+2.4,0,n-.69,.25,s-.63);for(let m=-n/2+1.6;m<n/2-1;m+=3.1)I(c,q,m,a+1.17,l,1.49,1.96,.71,.21),L(c,ie,m,a+1.21,l+.36,1.13,1.57,.11,"glass"),I(c,Ce,m,a+2.1,l,1.76,.25,1.02);for(let m of[-1,1])Ap(c,m*n*.38,a+3,-l*.64)}else if(I(c,d?ft:et,-n*.21,a+.95,-l*.31,n*.34,1.73,s*.46,.32),d){for(let m of[-1,1])I(c,q,m*n*.447,a*.52,0,n*.064,a*1.04,s+.41,.6);t==="glass"&&Z(c,Ce,0,a+2.7,0,.46,6,.29)}else o%3===0||t==="coop"?Cp(c,n*.18,a+1.12,1,n*.43,s*.39):(Z(c,ft,n*.3,a+1,0,1.78,1.52),Z(c,q,n*.3,a+1.8,0,1.93,.15));for(let m=0;m<4;m++){let g=Y(c,0,0,0,m*Be/2),y=m%2?s:n,M=(m%2?n:s)/2,S=Math.max(2,Math.round(y/(d?3.7:3.04))),A=y/S;for(let E=_?1:0;E<r;E++){let v=f?5.61:E*3.23+1.65;if(d){if(I(g,o%2?5605273:4814976,0,v,M,y-.33,2.6,.18,.08,"glass"),L(g,E%4?q:Ue,0,v-1.4,M,y+.23,.26,.66),!E)for(let T=1;T<S;T++)L(g,q,T*A-y/2,a/2,M+.13,.18,a,.29);continue}if(E&&["SG","lane","east","FR","ES","CN","US"].includes(e)&&L(g,e==="US"?St:q,0,v-1.38,M,y+.14,.19,.33),!(!m&&!E&&!f&&y<11)){if(!m&&!E&&!f&&y>=11){for(let T of[-1,1])for(let U=4;U<y/2-1;U+=3)L(g,q,U*T,1.52,M,2.36,2.42,.23),L(g,ft,U*T,1.51,M+.16,2.12,2.14,.083,"glass");continue}for(let T=0;T<S;T++){let U=(T+.5)*A-y/2,P=A*(f?.82:e==="FR"?.49:.59),R=e==="FR"?2.21:1.46+.44*wi(o,m),O=(o*31+T*7+E*19+m*5)%11;if(!f&&O<4){L(g,[et,10471083,13402469,8886194][O],U,v+.13,M+.22,P*.91,R*.76,.08,"felt");for(let D of[-1,1])L(g,q,U+D*P*.34,v+.13,M+.27,.058,R*.71,.035)}let X=e==="UK"&&!m?.44:0;if(L(g,q,U,v,M,P+.21,R+.27,.19+X*2),L(g,pn([4285814,6460309,4289668,5801368]),U,v,M+.134+X,P,R,.105,"glass"),!f&&(!m||m===2)&&O%3!==0&&(L(g,O%2?ke:St,U,v-R*.5-.098,M+.213+X,P+.38,.123,.41),O===6||O===4))for(let D of[-1,1])L(g,u,U+D*P*.49,v,M+.22+X,.17,R,.09);if(L(g,q,U,v,M+.207+X,.084,R,.08),(T+E+o)%3===0&&!f&&L(g,u,U,v+R*.334,M+X+.24,P,.35,.09),!m&&!f&&["SG","CN","ES","FR","east","west","lane","bazaar","court","commons","strand","villa"].includes(e)&&(e==="FR"||(T+E+o)%3)){L(g,q,U,v-1.07,M+.39,A-.17,.2,1.14),L(g,u,U,v-.32,M+.89,A-.19,.12,.14);for(let D=-2;D<=2;D++)L(g,u,U+D*A*.21,v-.71,M+.89,.072,.76,.08);(T+E)%3===0&&L(g,pn([q,lt,ft,Fe]),U+.19,v-.44,M+1,.84,.87,.1,"felt")}else if(e==="ES")for(let D of[-1,1])L(g,ie,U+D*P*.61,v,M+.13,.34,R,.14,"wood")}}}}if(n<11&&!f&&!_&&!d)for(let m of[-1,1])L(c,ie,m*n*.31,1.5,l,.34*n,1.7,.15,"glass");if(t==="clinic"){let m=Y(c,-n*.34,a+.6,l+.49);I(m,ie,0,.28,0,3.31,3.31,.32,.28);for(let g=0;g<2;g++)I(m,q,0,.28,.21,g?.69:2.34,g?2.34:.69,.16,.067)}if(t==="school"){let m=Y(c,0,a+.57,l);I(m,Je,0,0,0,3.72,2.39,.51,.16),Z(m,q,0,.26,.36,2.11,.19).rotation.x=Be/2,at(m,ke,[0,.26,.54],[-.52,.72,.54],.11),at(m,ke,[0,.26,.54],[0,1.02,.54],.084)}if(i.id==="heights"&&o%2===0)for(let m of[-1,1])for(let g=1;g<r;g+=2)I(c,q,m*n*.38,3.23*g,l+.43,4.81,.39,1.5,.18);if(t==="coop"||t==="library")for(let m=0;m<7;m++)ot(c,kn,m%2?Gt:Kt,n*(m/9-.29),a+.71,-l*.72,2.94,1.39,2.01,"canopy");(i.title||i.key)&&I(c,u,0,2.93,l+.48,Lt(n-.24,7),.24,1.48,.11)}function xv(i){let{id:e,k:t,n,w:s,d:r,title:o,num:a,plant:c,glass:l,accent:h}=i,u=i.trim,f=t==="deck"?r*.4:r/2,d=Y(u,0,0,f),p=o&&!["lane","SG","US","JP","villa","north","east","court","commons","west","strand","studio","CN","guest","floral","music"].includes(i.key);if(Ih(d,0,.12,h,i.key==="lane"?"16":String(a+1)),(o||{JP:"\u3053\u3082\u308C\u3073",US:"Cedar Lane",floral:"12 \u53F7\u82B1\u623F"}[i.key]||i.key)&&an(d,(o||{JP:"\u3053\u3082\u308C\u3073",US:"Cedar Lane",floral:"12 \u53F7\u82B1\u623F"}[i.key]||i.key)+"  "+(i.key&&kt.some(_=>_[1]===i.dx)?"\u25C6":""),0,3.39,.77,Lt(6.7,s-.45),.81,["#2c6659","#894339","#315968","#996431"][a%4]),t!=="deck"){p&&e!=="NL"&&e!=="FR"&&To(d,0,2.87,.6,Lt(6.4,s-.59),a%2?Je:ie),(e==="FR"||e==="NL")&&(I(d,e==="NL"?ie:Kt,0,2.73,.67,Lt(s-.28,6.8),.15,1.37,.06).rotation.x=.17,L(d,q,0,2.54,1.32,Lt(s-.28,6.8),.091,.12)),!o&&!p&&!c&&!l&&!i.key&&e!=="US"&&e!=="villa"&&Fa(d,0,2.69,.68,2.09,1,.66,q,h);for(let _ of[-1,1]){if(mn(d,_*1.69,.07,.67,.55+Pn()*.37),!c&&s>5.1){let m=_*s*.32;if(Ch(d,m,1.56,.14,Lt(3.5,s*.33),1.76,h,p?2:3),e==="JP"||e==="DE")for(let g=0;g<6;g++)L(d,pe,m-.64+g*.25,1.53,.38,.069,1.91,.09,"wood");if(p){I(d,Ue,m,.49,.51,1.94,.75,.71,.053,"wood");for(let g=-3;g<=3;g++)for(let y=0;y<2;y++)ue(d,pn([lt,Je,Fe,Gt,et]),m+g*.241,.99+y*.141,.72-y*.208,.267,.243,.269)}else(e==="UK"||e==="NL")&&Sf(d,m,3.94,.81,1.64)}if(!c&&!l){L(d,q,_*(s*.5-.22),i.h/2,.21,.109,i.h,.137);for(let m=1;m<Lt(4,n);m++)(m+_+a)%2===0?Sf(d,_*s*.26,m*3.23+.89,1,1.56):(e==="lane"||e==="CN")&&(I(d,q,_*s*.35,m*3.23+.5,.42,.87,.64,.53,.077),Z(d,Ce,_*s*.35,m*3.23+.5,.701,.47,.071).rotation.x=Be/2)}}if(e==="US"||e==="villa"){I(d,Ue,0,.12,1.22,s*.72,.28,2.65,.092,"wood");for(let _ of[-1,1])Z(d,q,_*s*.3,1.51,2.2,.21,2.96);I(d,ft,0,2.97,1.22,s*.73,.26,2.75,.11)}}}var Mo=!1;function _v(i,e,t,n){L(i,10978141,0,.67,0,e-.16,.14,2.28,"wood");for(let s of[-1,1]){I(i,q,0,2.73,1.16*s,e-.21,.36,.125),I(i,t,0,1,1.16*s,e,.72,.126),at(i,Ue,[-e*.41,2.61,.53*s],[e*.41,2.61,.53*s],.067);for(let r=-Math.floor(e/2)+1;r<=Math.floor(e/2)-1;r++)if(r&&(L(i,q,r,1.97,1.17*s,.109,1.55,.144),Jt(i,Fe,r,2.43,s*.53,.112,.024),!(ae(r)<2||ae(r)>e/2-.65)&&(I(i,t,r,1.04,s*.84,.95,.26,.6,.086),I(i,3302773,r,1.42,s*1.07,.95,.92,.16,.082),(r+s*3)%3===1||r===-2&&s===1))){let o=Tr(i,(r+11)%10);$t(o,r,.73,s*.82),o.rotation.y=s>0?Be:0,o.scale.setScalar(.91),o.act(2,0,.02,"sit")}for(let r of[-1,1])Z(i,Fe,r*1.31,1.66,.57*s,.068,1.92);L(i,q,(e/2-.12)*s,1.76,0,.15,2.12,2.31)}L(i,et,0,2.76,0,e-.18,.12,2.19);for(let s of[-1,1])L(i,St,0,2.68,.52*s,e*.81,.05,.21)}function yv(i){let{o:e,w:t,d:n,h:s,n:r,id:o,k:a,accent:c,num:l,glass:h,plant:u}=i,f=n/2;if(u){for(let d of[-1,1]){let p=Y(e,d*t*.35,0,f+.51);for(let _=0;_<3;_++)L(p,_===1?Fe:Ce,0,.3+_*.46,0,.2,.47,.2);L(p,ie,0,3.37,0,3.45,.2,1.51)}for(let d=-t/2+2;d<t/2;d+=5)L(e,8406584,d,s*.46,-f,.36,s,.47)}else if(h)if(o==="bank")for(let d=-t/2+2;d<t/2;d+=4.1)L(e,14007694,d,s*.51,f+.45,.34,s*1.02,.92);else for(let d=3;d<r;d+=4){L(e,q,0,d*3.23,f,t+1,.41,2.9);for(let p=-t/2+1;p<t/2;p+=3.5)ot(e,kn,Gt,p,d*3.23+.52,f+.87,3.6,1.28,1.22,"canopy")}else{for(let d of[1,-1]){let p=Y(e,0,0,0,d===1?0:Be),_=t*.5-.32;L(p,6903364,-_,s*.5,f+.19,.146,s,.18),L(p,c,0,s-.22,f+.25,t+.25,.15,.21);for(let m=1;m<r;m++){let g=m*3.23;if((l+m)%3===1&&o!=="FR"){let y=(l%2?1:-1)*t*.22;L(p,c,y,g+2.64,f+.41,2.6,.12,1.02).rotation.x=.16;for(let M=-1;M<=1;M++)L(p,q,y+.63*M,g+2.72,f+.41,.22,.029,1).rotation.x=.16}if(d<0&&(m+l)%2===0&&["west","east","lane","court","strand","CN","commons"].includes(o)){L(p,ke,0,g+2.27,f+.64,4.13,.066,.07);for(let y=-2;y<=2;y++)L(p,[lt,et,ft,Xt,q][(y+l+2)%5],y*.78,g+1.86,f+.64,.61,.84,.06,"felt");for(let y of[-2,2])L(p,ke,y,g+2.27,f+.32,.05,.07,.68)}}}if(["east","west","SG","lane","commons","court","strand","clinic","bazaar"].includes(o)){let d=Y(e,-t*.21,s+1.92,-n*.155);for(let p=0;p<4;p++)L(d,pe,0,.11+p*.15,0,t*.33,.075,n*.42,"wood");for(let p=0;p<5;p++)L(d,ie,t*.07*(p-2),.37,n*.211,.067,1,.1);if(l%2){for(let p=0;p<4;p++)L(e,ke,(p%2?1:-1)*t*.32,s+1,(p<2?.25:.41)*n,.11,1.61,.11);L(e,q,0,s+1.8,n*.33,t*.7,.16,n*.24);for(let p=-3;p<=3;p++)ot(e,kn,p%2?Kt:Gt,p*t*.085,s+.74,.38*n,t*.114,.91,1.31,"canopy")}}}}function ui(i,e,t,n,s,r=0){let o=Y(i,e,t,n);L(o,ke,0,.058,0,1,.11,.68);for(let a of[-1,1]){for(let c=0;c<2;c++)L(o,Ue,0,.11+.15*c,a*.325,1,.115,.06,"wood");L(o,pe,a*.48,.19,0,.075,.31,.65)}for(let a=-1;a<=1;a++)for(let c=-1;c<=1;c++){let l=.33+Pn()*.1;r?L(o,pn([et,lt,Xt,ft]),.29*a,l,.19*c,.251,.27+Pn()*.4,.127,"felt").rotation.z=.12*a:ot(o,Bi,Ot(s,.8+Pn()*.32),.29*a,l,.19*c,.32,.29,.26)}}function po(i,e,t,n,s){let r=Y(i,e,t,n);at(r,pe,[-1.56,0,0],[1.56,0,0],.04);for(let o=0;o<5;o++){let a=(o-2)*.583;L(r,[et,jt,St,Xt,lt][(o+s)%5],a,-.34,.03,.48,.72,.036,"felt").rotation.z=.036*(o-2);for(let c of[-1,1])L(r,Ue,a+c*.14,-.03,.052,.038,.135,.036)}}function vv(i){let{id:e,num:t,trim:n,w:s,d:r,n:o,h:a,accent:c}=i,l=Y(n,0,0,r/2),h=s*.39;if(!i.plant&&!i.glass&&(I(l,t%2?ie:Je,.98,1.19,.28,.36,.43,.23,.07),L(l,Ce,.98,1.28,.41,.27,.04,.034),ue(l,Fe,.31,1,.26,.115),(t%2||e==="lane")&&zi(l,-1,2.05,.42,.23)),e==="lane"){if(t===16){To(l,0,2.72,.29,5.68,ie),po(l,2.35,4.69,1.14,1);for(let u of[-1,1]){let f=u===1;I(l,pe,2.76*u,.37,.53,1.26,.71,.67,.051,"wood"),ui(l,2.76*u,.72,.53,lt,f),zi(l,2.61*u,2.13,.7,.47)}for(let u=0;u<4;u++)L(l,[Je,ie,Fe,Xt][u],-1.3+u*.31,1.64,.34,.23,.33,.03)}else if(t%3){let u=(t%2?1:-1)*h;ui(l,u,.065,.47,pn([Fe,lt,Gt])),o>1&&po(l,0,5.18,1.14,t),I(l,q,-u,.61,.53,.83,1.13,.84,.11),Z(l,ft,-u,.62,.99,.62,.071).rotation.x=Be/2,L(l,ie,-u,1.035,.98,.53,.145,.06)}}if(e==="UK"){let u=Y(l,1.79,0,2.48);for(let f=-4;f<=4;f++)Z(u,Ce,f*.247,.48,0,.047,.95);L(u,Ce,0,.9,0,2.11,.075,.08);for(let f of[-1,1])I(u,fn,f*1.09,.54,0,.32,1.05,.34,.035,"brick");for(let f=0;f<3;f++)mn(u,(f-1)*.59,.06,-.57,.44+Pn()*.19,t%2?ft:Ue);I(l,q,0,2.57,.48,2.2,.18,1)}if(e==="NL"){L(n,ke,0,a+1.15,-r/2-.68,.17,.19,1.57),at(n,ke,[0,a+1.16,-r/2-1.33],[0,a+.32,-r/2-1.33],.05),Jt(n,Ce,0,a+.26,-r/2-1.33,.14,.034);for(let u of[-1,1])L(l,q,u*s*.4,1.58,.21,.16,3.16,.23)}if(e==="FR"){for(let u=1;u<o;u++){L(l,Ce,0,u*3.23+.96,.92,s-.15,.093,.13);for(let f of[-1,1])for(let d=0;d<3;d++){let p=(3+d*1.23)*f;Jt(l,Ce,p,u*3.23+.66,.947,.244,.026),L(l,Ce,p,u*3.23+.67,.93,.054,.57,.093)}}for(let u=1;u<o;u++)for(let f=-3;f<=3;f++)Jt(l,Ce,f*.42,u*3.23+.84,1,.17,.025)}if(i.plant||e==="yards"){for(let u=0;u<5;u++)L(l,Ue,-h,.14+u*.146,.87,2,.09,1.22,"wood"),L(l,pe,-h,.21+u*.146,.87,1.53,.07,.98);for(let u of[-1,1])L(l,Ce,h+u*.36,2.68,.38,.082,5.36,.12);for(let u=0;u<14;u++)L(l,ie,h,.28+u*.37,.38,.8,.065,.12)}else if(["east","west","court","CN","strand","commons","bazaar"].includes(e)){for(let u=0;u<3;u++)for(let f=0;f<4;f++){let d=h-.54+f*.36;L(l,u%2?ie:q,d,.76+.31*u,.41,.33,.289,.46),L(l,ke,d,.79+.31*u,.65,.18,.036,.035)}o>1&&po(l,0,4.9,1.12,t)}}function Zi(i,e,t=5,n=!1){Mh(Xe(i,e),i,e,t,n),Zt(i,e,.36,.36)}function Pi(i,e,t,n,s=6){let r=Xe(i,e);I(r,11782254,i,.027,e,t,.087,n,.04,"grass");for(let o=0;o<s;o++){let a=i+tn(t*.46),c=e+tn(n*.46);ot(r,kn,pn([Gt,9614662,7840340]),a,.196,c,1.2,.59,.81,"canopy");for(let l=0;l<3;l++)ue(r,pn([q,lt,Fe]),a+tn(.42),.46+tn(.07),c+tn(.22),.18)}}function wf(i,e,t=Je){let n=Xe(i,e);I(n,t,i,1.13,e,1.45,2.2,.68,.13),L(n,q,i,1.59,e+.35,1.23,.96,.1);for(let s=-2;s<=2;s++)for(let r of[0,1])Z(n,pn([ie,Je,Fe]),i+s*.221,1.42+r*.38,e+.419,.14,.28);L(n,Ce,i,.42,e+.35,1,.33,.07),Zt(i,e,1.45,.71)}function ka(i,e,t,n,s=ie,r=6,o=22){let a=Xe(i,e),c=Y(a,i,0,e);for(let l of[-1,1])Z(c,pe,l*1.45,1.39,0,.115,2.67);I(c,Ue,0,.54,0,3,1.04,1,.09,"wood"),To(c,0,2.88,-.68,3.56,s),an(c,t,0,1,.57,2.29,.53);for(let l=-4;l<=4;l++)for(let h=0;h<3;h++)ue(c,[lt,Fe,Gt][(l+6)%3],l*.302,1.24+h*.06,.29-h*.29,.34);Zt(i,e,3,1.08),Bn(i,e+1,t,()=>Ja(t,r,o,...n),2.07)}function fh(i,e){let t=Xe(i,e);Z(t,Je,i,.72,e,.61,1.34),ue(t,Je,i,1.39,e,.7,.35,.7),L(t,q,i,1.17,e+.28,.46,.24,.085),L(t,Ce,i,1.17,e+.33,.36,.082,.028),Bn(i,e,"\u5BC4\u660E\u4FE1\u7247",Hv,1.79)}function Mv(){let i=110;function e(n,s,r,o,a,c,l="",h=0,u="",f="home"){lm(n,f,s,r,o,a,c,i++,l,h,u)}e("CN",-17.5,-21,18.8,10.8,7,"\u68A7\u6850\u91CC",0,"CN");let t=Xe(-18,-9);for(let n of[-26,-10])Pi(n,-11,3.5,6),Oa(t,n,-11,5.1,1);for(let n of[-20,-15])I(t,fn,n,1.37,-8,1,2.74,1,.11,"brick");I(t,pe,-17.5,2.84,-8,7,.28,1.52),an(t,"\u68A7\u6850\u91CC  \xB7  \u90BB\u91CC\u98DF\u5802",-17.5,2.72,-7.21,4,.62),wf(-13,-13,Fe),ka(-22.5,-12,"\u5F04\u5802\u65E9\u996D",[["\u8471\u6CB9\u997C",4],["\u6C64\u9762",8]],Je,5,14),e("US",19,15.3,10.2,10,2,"",-Be/2,"US"),Pi(10.1,16.5,5.4,16,3),Pi(26,17,3.6,20),Q2(Xe(16,27),9,27,18),t=Xe(22,23),I(t,Xt,21,1.58,23.44,6,3.14,5.47),Fa(t,21,3.11,23.44,6,5.6,1.32,Xt,jt),Zt(21,23.44,6,5.47);for(let n=0;n<8;n++)L(t,q,17.97,.22+n*.32,23.44,.13,.29,4);Hf(t,14,23.3),Z(t,Ce,9,25*.064,25,.13,3.2),I(t,St,9,3.07,25,1.5,1,.12),Jt(t,Je,9,2.71,24.6,.39,.052,!0),fh(8.1,12.1),Zi(11,10);for(let n=0;n<3;n++)e("JP",-16.5,10.45+n*6.26,5.35,11,n===0?2:3,["\u5C0F\u753A\u4FBF\u5F53","","\u7EB8\u4F1E\u5C4B"][n],Be/2,n===1?"JP":"");for(let n of[9,24])Z(Xe(-8,n),ke,-8,3.5,n,.2,7);for(let n of[0,1,2])for(let s=0;s<10;s++){let r=o=>[-8+n*.21,6.42-.61*ce(Be*o/10),9+o*1.5];at(Xe(-8,12),Ce,r(s),r(s+1),.029)}wf(-9.62,20.5),Bn(-9.62,21.5,"\u81EA\u8CA9\u6A5F",()=>sd("\u67DA\u5B50",3,0,24)),e("FR",17.7,-15.4,19.6,11.6,5,"Fleurs  \xB7  \u82B1\u820D",0,"blooms"),e("FR",13,-24.35,9.94,6.21,5,"Pain",Be/2),bf(Xe(22,-7),23,-7.34),Oa(Xe(10,-7),10,-7.1,4.7);for(let n=0;n<6;n++){let s=-68.5+n*6.28;e("UK",s,-17,6.02,11.6,n===5?3:2,n===0?"The Reed \xB7 \u9EA6\u7A57":"",0,n===0?"pub":""),Pi(s-1.93,-9.3,1.96,3.3,2),n%2&&Zi(s-2,-9,3.55)}for(let n=0;n<6;n++)for(let s of[-1,1]){let r=(35+n*6.5)*s;e("NL",r,59.46,5.92,8.6,3+n%3,n===2?"Koffie":"",Be,n===2?"quay"+s:""),Pi(r-1.2,65.7,1.6,1.37,2),n%2&&Zi(r+1,66,3.99)}for(let n of[-55,-22]){e("SG",n,-53,28,12,8,"\u8857\u574A\u5BA2\u5385",0,n===-22?"SG":"floral","deck"),e("SG",n,-68,26,8,6,"",0,"","deck");for(let s of[-11,-6,8])Zi(n+s,-44,5.88,!0)}for(let n=0;n<9;n++)Z(Xe(-38,-61),St,-68+7*n,1.4,-61,.24,2.8);I(Xe(-38,-61),ft,-40,2.87,-61,58,.3,2.7),ka(-45,-46,"Kopi \xB7 \u98DF\u9601",[["\u5357\u98CE\u5496\u5561",12],["\u6C64\u9762",8]],Je),e("ES",51,-67,35,9,5,"Patio");for(let n of[-1,1])e("ES",51+n*16.3,-50,22,8,5,"",-n*Be/2);e("ES",44,-37,9,7.4,5,"Pan y Sal",0,"tapas"),e("ES",58,-37,9,7.4,5,"Flor");for(let n of[-1,1])e("ES",51+n*13.57,-38.5,7.14,6.86,5,"",n*Be/4);Pi(51,-52,16,11,14),Zi(48,-52,6),Zi(55,-55,4),bf(Xe(53,-44),53,-44);for(let n of[-63,-41]){e("DE",n,15,15,11,3,"Sonne",Be);for(let s=-1;s<=1;s++)Pi(n+3*s,28,2.27,6.4,8),L(Xe(n,28),pe,n+3*s,.21,31.2,2.49,.37,.14);Oa(Xe(n,22),n,22,4.5,1)}Pi(-52,22,5,16),Vf(Xe(-49,26),-49,26),Bn(-41,31.2,"\u5171\u8015\u56ED \xB7 \u9886\u82B1\u79CD",()=>{vn("\u82B1\u79CD"),Oe("\u5E26\u56DE\u4E95\u5DF7\u7684\u82B1\u5E8A\u3002")})}var $i=[[-158,30.9,"\u8FC7\u78C5\u53F0","\u4EA4\u73ED\u524D\u8981\u4E00\u8D77\u5FF5\u51FA\u7BB1\u53F7\uFF0C\u96E8\u91CC\u5199\u7684\u7C89\u7B14\u5B57\u53C8\u6DE1\u4E86\u3002","scales",5,12],[-149,-46.7,"\u8865\u4F1E\u53F0","\u82B1\u5E8A\u7684\u6C34\u6F0F\u8FDB\u4E86\u4F1E\u6876\uFF0C\u5148\u628A\u6652\u67B6\u632A\u4E00\u6B65\u5427\u3002","mend",8,18],[-117,-125,"\u6652\u7248\u67B6","\u5E03\u6837\u8981\u80CC\u7740\u98CE\u6652\uFF0C\u8001\u7EC7\u673A\u90A3\u95F4\u5382\u623F\u6B63\u597D\u6321\u98CE\u3002","art",12,19],[-43,-111,"\u653E\u5B66\u89D2","\u7559\u4E0B\u534A\u8FB9\u957F\u51F3\u7ED9\u6765\u63A5\u5B69\u5B50\u7684\u5BB6\u957F\u3002","chalk",15,18],[35,-115,"\u6362\u4E66\u4EAD","\u4E66\u91CC\u5939\u7684\u65E7\u8F66\u7968\uFF0C\u80FD\u6362\u6765\u4E00\u4E2A\u6545\u4E8B\u3002","book",10,19],[138,-128,"\u5348\u95F4\u5531\u7247\u644A","\u4E0B\u697C\u53EA\u591F\u542C\u4E00\u9996\u6B4C\uFF0C\u56DE\u6765\u8FD8\u5F97\u53BB\u5F00\u4F1A\u3002","music",12,14],[133,-41,"\u9999\u6599\u94FA","\u4E0A\u9762\u7684\u623F\u79DF\u53C8\u6DA8\u4E86\uFF0C\u5148\u8DDF\u9694\u58C1\u5408\u79DF\u95E8\u524D\u8FD9\u534A\u5F20\u684C\u5B50\u3002","spice",16,23],[143,36,"\u591C\u73ED\u70ED\u8336","\u95E8\u7981\u8FC7\u4E86\u5341\u70B9\u624D\u653E\u6E05\u6D01\u63A8\u8F66\u8FDB\u6765\u3002","tea",19,24],[-130,109,"\u4FEE\u978B\u51F3","\u7801\u5934\u7684\u4EBA\u628A\u4E24\u53CC\u978B\u4EA4\u66FF\u7A7F\uFF0C\u4E00\u53CC\u603B\u5728\u4FEE\u3002","mend",6,13],[5,108,"\u542C\u96E8\u53F0","\u82B1\u56ED\u5F88\u5B89\u9759\uFF0C\u6765\u8C03\u7434\u7684\u5E08\u5085\u5F97\u5750\u4E24\u8D9F\u8F66\u3002","music",14,18],[127,105,"\u516C\u7528\u667E\u67B6","\u8C01\u90FD\u4E0D\u7528\u591A\u4ED8\u4E00\u4EFD\u70D8\u5E72\u94B1\uFF0C\u96E8\u5929\u5C31\u9EBB\u70E6\u4E9B\u3002","dry",8,16],[-149,147,"\u6652\u7F51\u573A","\u4E00\u6761\u6761\u637B\u7D27\uFF0C\u4E0B\u4E00\u573A\u98CE\u6765\u4E4B\u524D\u5F97\u8865\u5B8C\u3002","nets",6,15],[24,148,"\u6E05\u6668\u83DC\u644A","\u5148\u628A\u5E26\u9732\u6C34\u7684\u83DC\u7559\u7ED9\u65E9\u73ED\u4E0B\u5DE5\u7684\u4EBA\u3002","spice",5,11],[147,148,"\u4E49\u8BCA\u5019\u8BCA\u89D2","\u5750\u4E00\u4F1A\u513F\uFF0C\u53BB\u8BCA\u6240\u524D\u5148\u91CF\u91CF\u8EAB\u9AD8\u3002","chalk",9,16],[-25,-8.8,"\u5F04\u53E3\u62A5\u680F","\u65E9\u996D\u644A\u7684\u84B8\u6C7D\u906E\u4F4F\u4E86\u8F6C\u89D2\u955C\uFF0C\u64E6\u4E00\u64E6\u518D\u9A91\u8F66\u3002","mirror",5,10],[10,18.6,"\u8F66\u5E93\u4EA4\u6362\u65E5","\u628A\u591A\u4F59\u7684\u8349\u76AE\u6362\u6210\u5C0F\u77F3\u5B50\uFF0C\u518D\u628A\u65E7\u70E4\u7089\u7ED9\u90BB\u5C45\u3002","grill",14,19],[-9,14,"\u5DF7\u53E3\u501F\u4F1E","\u56DE\u6536\u7684\u74F6\u5B50\u6D17\u51C0\uFF0C\u96E8\u5929\u62FF\u6765\u63D2\u4E00\u679D\u8584\u8377\u3002","pots",7,12],[14,-6.2,"\u8857\u89D2\u996E\u6C34","\u63A5\u5B69\u5B50\u524D\u5148\u704C\u6EE1\u6C34\u74F6\u3002\u957F\u6905\u4E0B\u7761\u7740\u4E00\u53EA\u732B\u3002","water",15,19],[-53,-7.7,"\u8857\u8FB9\u82B1\u56ED","\u95E8\u53E3\u7684\u4E24\u6237\u4EBA\u5BB6\u8F6E\u6D41\u7ED9\u8FD9\u6392\u82B1\u6D47\u6C34\u3002","garden",9,15],[-30,64.9,"\u7801\u5934\u7EF3\u7ED3","\u5CB8\u5899\u68C0\u4FEE\u6682\u505C\u9760\u8239\uFF0C\u9A91\u8F66\u7684\u4EBA\u6539\u4ECE\u8857\u540E\u7ECF\u8FC7\u3002","nets",7,17],[-34,-49,"\u96E8\u68DA\u68CB\u5C40","\u9635\u96E8\u518D\u5927\uFF0C\u697C\u4E0B\u7684\u68CB\u4E5F\u4E0D\u4F1A\u505C\u3002","chess",13,20],[54,-45,"\u6A59\u6811\u5C0F\u5E7F\u573A","\u4E2D\u5348\u628A\u6905\u5B50\u653E\u56DE\u6811\u5F71\u91CC\uFF0C\u665A\u4E0A\u518D\u6446\u51FA\u6765\u5403\u996D\u3002","orange",17,22],[-56,23,"\u5171\u7528\u5DE5\u5177\u7BB1","\u5B69\u5B50\u628A\u65E7\u96E8\u9774\u5F53\u80B2\u82D7\u676F\uFF0C\u7B49\u660E\u5929\u6765\u8BA4\u9886\u3002","grow",7,12]],hm=[jt,ie,fn,Xt,Kt,jt,Je,ie,ft,q,Ue,jt,Kt,Xt,Je,ie,ft,Kt,fn,jt,Fe,lt,Gt];function jf(i){let e=$i[i];return x.time>=e[5]&&x.time<e[6]}function Sv(i){let[e,t,n,s,r,o,a]=$i[i],c=jf(i),l=x.visitedStalls[i]===x.day;Dt(n,(c?s:"\u6728\u724C\u7FFB\u5230\u4E86\u80CC\u9762\u3002")+"<p>"+o+" \u2013 "+a+" \u65F6\u3000"+(x.rain?"\u96E8\u4E2D\u7684\u8857\u574A":"\u4ECA\u5929\u7684\u8857\u574A")+"</p>",[[c?l?"\u518D\u804A\u51E0\u53E5":"\u4E00\u8D77\u642D\u628A\u624B":"\u5728\u624B\u8D26\u4E0A\u8BB0\u4E0B\u65F6\u95F4",()=>{c&&!l?(x.visitedStalls[i]=x.day,vn("\u8857\u574A\u5370\u8BB0"),Dn("work",3),ms(.25),Oe("\u7559\u4E0B\u4E00\u4E2A\u8857\u574A\u5370\u8BB0 \xB7 "+s,6)):Oe(c?s:"\u4E0B\u6B21 "+o+" \u70B9\u8DEF\u8FC7\u8FD9\u91CC\u3002",5)}],...i===2||i===4||i===1?[["\u8857\u574A\u7684\u6765\u4FE1",()=>Pm(i===2?1:i===4?0:2)]]:[]])}function bv(i){let[e,t,n,s,r]=$i[i],o=hm[i],a=Y(Xe(e,t),e,.065,t-1.44);Bn(e,t,n,()=>Sv(i),1.52),Zt(e,t-1.44,2.31,.85),ji(a,0,0,4.08,2.35,.016);let c=["garden","grow","orange","water","chess","grill"].includes(r);if(L(a,c?13080423:11770243,0,-.013,0,3.84,.042,1.84,"paving"),!c&&!["dry","nets","art","mirror","chalk"].includes(r)){for(let l of[-1,1])Z(a,pe,l*1.31,1.31,-.24,.088,2.62);To(a,0,2.76,-.53,3.14,o),I(a,o,0,.44,0,2.45,.85,.87,.064,"wood"),I(a,q,0,.9,0,2.61,.115,1,.054)}if(r==="art"||r==="dry"||r==="nets"){for(let l of[-1,1])Z(a,Ue,l*1.54,1.2,0,.127,2.45);if(r==="nets"){for(let l=-7;l<=7;l++)for(let h of[-1,1])at(a,et,[l*.17,2.3,0],[l*.17+h*.45,.6,0],.02);at(a,ke,[-1.55,2.31,0],[1.55,2.31,0],.067);for(let l=0;l<4;l++)Jt(a,Ue,.86,.12+l*.09,.34,.4,.054,!0)}else po(a,0,2.2,0,i);ui(a,-.82,.07,.22,ft,1)}else if(r==="mirror"||r==="chalk"){for(let l of[-1,1])Z(a,pe,l*1.1,1,0,.096,2);I(a,ke,0,1.44,0,2.51,1.38,.18),L(a,ie,0,1.44,.11,2.39,1.27,.064);for(let l=0;l<6;l++)L(a,[St,Fe,lt][l%3],l*.35-.86,1.46+tn(.19),.16,.31,.52,.031).rotation.z=tn(.19);r==="mirror"&&(Z(a,Je,.97,1.36,0,.126,2.76),ue(a,ft,.97,2.55,0,.82,.82,.22),Jt(a,Je,.97,2.55,.09,.41,.056))}else if(r==="garden"||r==="grow"||r==="pots"){for(let l=-2;l<=2;l++)mn(a,.58*l,c?.1:.97,0,.46+Pn()*.35,l%2?Ue:o);if(r==="grow"){for(let l of[-1,1])at(a,Ue,[l,0,0],[l,2.1,0],.072);for(let l=0;l<4;l++)L(a,pe,0,.99+l*.26,0,2.48,.12,.09);for(let l=-2;l<=2;l++)L(a,ie,l*.38,1.42,.11,.067,.94,.08),L(a,q,l*.38,1,.14,.3,.24,.07)}}else if(r==="water"){Z(a,Kt,0,.72,0,.48,1.44),Z(a,ie,0,.78,.39,.59,.35,1.4),Z(a,ft,0,.951,.39,.75,.02),at(a,q,[0,1.31,0],[0,1.31,.38],.09);for(let l of[-1,1])mn(a,l*1.33,0,0,.79)}else if(r==="chess"||r==="orange"){if(Z(a,pe,0,.35,0,.37,.72),L(a,et,0,.76,0,1.34,.09,1.12),r==="chess")for(let l=0;l<8;l++)for(let h=0;h<8;h++)(l+h)%2&&L(a,ke,l*.13-.45,.81,h*.13-.45,.13,.02,.13),(h===0||h===7)&&Z(a,h?Je:St,l*.13-.45,.87,h*.13-.45,.09,.12);else{ui(a,0,.83,0,Fe),Z(a,pe,1.53,1.4,0,.21,2.8),ot(a,kn,Kt,1.53,2.93,0,3.25,2.4,3.15,"canopy");for(let l=0;l<17;l++)ue(a,Fe,1.53+1.44*ce(l*2.4),2.56+tn(.52),1.44*Qe(l*2.4),.27)}for(let l of[-1,1])Z(a,o,l,.26,0,.64,.52)}else if(r==="grill"){for(let l of[-1,1])at(a,Ce,[l*.36,0,0],[0,.95,0],.074);ue(a,Je,0,.97,0,1.32,.98,1.24),Z(a,Ce,0,.99,0,1.34,.085),I(a,ke,0,1.47,0,.34,.11,.12);for(let l=0;l<8;l++)ot(a,Bi,12624766,tn(1.74),.05,.62+tn(.21),.47,.23,.38);mn(a,-1.21,0,0,.67)}else if(r==="music"){I(a,pe,0,1.21,0,1.14,.46,.73);for(let l of[-1,1])Jt(a,Ce,l*.29,1.2,.37,.16,.052);ui(a,-.91,.98,0,o,1)}else if(r==="mend"){Jt(a,Ce,-.54,1.39,0,.45,.066);for(let l=0;l<10;l++)at(a,q,[-.54,1.39,0],[-.54+.44*Qe(l*.65),1.39+.44*ce(l*.65),0],.017);ui(a,.65,.97,0,o,1)}else{for(let l of[-1,1])ui(a,l*.61,.98,0,l<0?Fe:Je,r!=="spice");if(r==="tea")for(let l=-1;l<=1;l++)Z(a,q,l*.31,1.49,.18,.2,.32)}}function wv(){$i.forEach((i,e)=>bv(e));for(let[i,e,t,n,s]of[[-185,-39,-95,-40,2.7],[-181,-120,-106,-120,1.9],[97,-45,179,-40,3.1],[11,-115,72,-112,2.8],[-70,133,71,133,2.1],[97,-132,187,-128,4.7],[-14,-14,-7,-20,1.7],[-72,49,-24,49,1.35],[32,-27,70,-27,1.26],[-70,25,-38,25,1.4]]){let r=Math.ceil(gt(i-t,e-n)/2);for(let o=0;o<r;o++){let a=o/r,c=ps(i,t,a),l=ps(e,n,a)+s*ce(a*6.28),h=Xe(c,l);if(ot(h,Bi,13021849,c,.03,l,5,.065,3.36,"paving"),o%3===0){for(let u of[-1,1])if(!(o%6===0&&u<0))for(let f=0;f<6;f++)ot(h,Bi,f%2?11056471:Gt,c+tn(1.18),.16,l+u*2+tn(.48),.97,.57,.76,"canopy")}}}for(let[i,e,t]of[[-139,-21,4.42],[-163,-21,4.7],[112,-40,13],[155,-39,12]]){let n=Xe(i,e);for(let s of[-1,1])Z(n,pe,i,1.95,e+s*t/2,.094,3.9);for(let s=0;s<10;s++){let r=o=>[i,3.87-.68*ce(Be*o/10),e+t*(o/10-.5)];if(at(n,Ce,r(s),r(s+1),.043),s%2){let[o,a,c]=r(s);ue(n,s%3?lt:Fe,o,a-.23,c,.32,.49,.32)}}}for(let i=0;i<17;i++){let e=-10.39+Pn()*.51,t=8+Pn()*16;ae(t-16.7)>1.2&&mn(Xe(e,t),e,.04,t,.29+Pn()*.26,i%2?pe:ft)}for(let i of[-1,1])for(let e=0;e<5;e++){let t=-64+i*1.33,n=25+e*1.27,s=Xe(t,n);L(s,pe,t,.255,n,.128,.42,1.3,"wood"),i===1&&L(s,ke,t-1.33,.17,n,2.61,.18,1.21),Z(s,Ue,t,.94,n,.065,1.82),at(s,Kt,[t,.4,n],[t+.18*i,1.72,n+.09],.04);for(let r=0;r<6;r++){let o=r*.2;ot(s,Fi,r%2?Gt:Kt,t+tn(.16),.56+o,n,.43,.17,.42,"canopy"),ue(s,r%2?Je:Fe,t+.15,.57+o,n+.14,.162)}}for(let i=0;i<10;i++){let e=-76+i*1.52,t=64.85,n=Xe(e,t);i%2===0&&Er(Y(n,e,.09,t,.62)),Z(n,ie,e,.64,66.29,.134,1.24),i<9&&at(n,pe,[e,1.11,66.29],[e+1.53,1.11,66.29],.13)}for(let i=0;i<28;i++)L(Xe(-8,17),Ce,-8.56,.071,7+i*.69,.26,.035,.46)}var um=[],Tv=[],fm=[],dm=[];function ho(i,e,t,n){let s=Y(sn,i,Eo(i,e)+.073,e);n(s),nn(s),um.push({x:i,z:e,test:t,o:s})}function wr(i,e,t,n,s){let r=Y(i,e,t,n);L(r,ke,0,.072,0,.86,.14,.57,"wood");for(let o of[-1,1])for(let a of[.12,.26])L(r,Ue,0,a,.28*o,.87,.108,.038,"wood"),L(r,pe,.425*o,a,0,.053,.115,.55,"wood");for(let o=0;o<8;o++)if(s===0){let a=Y(r,(o-3.5)*.095,.32,0,.06);L(a,[ie,Je,jt,q][o%4],0,0,0,.087,.36+.08*ce(o),.34),L(a,et,0,.085,.176,.057,.038,.01)}else ot(r,Bi,[Fe,12271913,Gt][s%3],(o%4-1.5)*.195,.291,.21*(Math.floor(o/4)-.5),.233,.262,.23)}function Ip(i,e,t,n,s){let r=Y(i,e,t,n);Z(r,Ce,0,.296,0,.037,.5),Z(r,s,0,-.16,0,.412,.492,1,"felt",12);for(let o of[-1,1])Z(r,ke,0,-.16+o*.261,0,.32,.069);zi(r,0,-.18,.116,.267),at(r,Fe,[0,-.39,0],[0,-.69,0],.047)}function Ev(){let i=Us;Us=82123;for(let[t,n]of[[-113,-127.6],[-153,-39.9],[17,105],[110,-37],[141,32],[-39,-141],[67,18],[-124,142]]){let s=Xe(t,n);Vf(s,t,n),Tv.push([t,n]),Bn(t,n+.93,"\u5750\u4E0B\u770B\u8857\u666F",()=>{Ds={x:x.x,z:x.z,outdoor:!0},An=!1,pi=!0,x.x=t-.29,x.z=n+.12,x.facing=0,Oe("E \u8D77\u8EAB \xB7 Y \u770B\u8857\u574A\u8FD1\u51B5")},1.31),L(s,q,t+.67,.604,n,.51,.027,.36).rotation.y=.16;for(let r=0;r<4;r++)L(s,Ce,t+.69,.62,n+.054*r-.096,.34,.01,.015)}ho(-111,-129.92,(t,n)=>t>=9&&t<21&&n!==1,t=>{for(let n=-1;n<=1;n++)wr(t,n,.08,.08,0);an(t,"\u4E00\u672C\u6362\u4E00\u672C",0,.74,.06,1.44,.4,"#913d31"),at(t,pe,[0,.05,0],[0,.94,0],.07)});for(let t=0;t<4;t++)ho(113,-33.8,(n,s)=>s!==1&&n>7&&n<22&&(x.season||0)===t,n=>{let s=[ie,lt,fn,jt][t];L(n,Ue,0,.46,0,1.97,.88,.87,"wood");for(let r=-1;r<=1;r++)t===1?mn(n,r*.59,.91,0,.54):t===3?(Z(n,q,r*.54,1.03,0,.34,.27),Z(n,s,r*.54,1.17,0,.36,.06)):ot(n,kn,t?vm:Gt,r*.54,1.08,0,.57,.41,.54);an(n,["\u51B0\u897F\u74DC","\u6625\u82D7","\u5357\u74DC","\u70ED\u8C46\u6D46"][t],0,.59,.454,1.27,.455)});for(let[t,n]of[[123,37],[23,37]]){let s=Xe(t,n);for(let r of[-1,1])L(s,Ce,t+r*1.88,1.38,n-1.21,.112,2.8,.117,"steel");I(s,ie,t,2.86,n-.78,4.45,.23,1.56,.098),L(s,et,t,2.71,n-.08,4.43,.075,.068),L(s,jt,t,1.32,n-1.19,3.79,.11,.1),an(s,"B2   \u6CB3\u6E7E\u73AF\u884C",t,2.03,n-1.17,2.33,.55)}let e=Y(Xe(-15,-151),-15,0,-151);for(let t of[-1,1])L(e,ie,.65*t,3.5,0,.19,7,.3);I(e,q,0,6.64,0,2.12,2.52,.74,.19);for(let t=0;t<12;t++)L(e,fn,.68*ce(t*Be/6),6.6+.68*Qe(t*Be/6),.397,.066,.137,.056).rotation.z=-t*Be/6;at(e,Ce,[0,6.6,.42],[-.31,6.93,.42],.089),at(e,Ce,[0,6.6,.42],[.54,6.69,.42],.072),Z(e,ie,0,8.21,0,3.32,.91,.16,"steel",4).rotation.y=.786;for(let t=-1;t<2;t++)Ip(e,t*.47,5.36,.15,t?Je:Fe);for(let t=102;t<165;t+=9){let n=Xe(t,-33);for(let s=0;s<7;s++){at(n,Ce,[t+(s-3)*1.15,4.05+(s-3)**2*.058,-32.84],[t+(s-2)*1.15,4.05+(s-2)**2*.058,-32.84],.044);let r=s-3;Ip(n,t+r*1.15,3.54+r*r*.058,-32.84,[fn,Fe,ie][s%3])}ho(t,-31.93,(s,r)=>s>16&&s<23.5&&r!==1,s=>{for(let r=-1;r<=1;r++)wr(s,r,.08,0,1+(t+r)%3);for(let r of[-1,1])Z(s,Ce,r*1.28,1.25,-.27,.071,2.5),zi(s,r*1.28,2.14,-.1,.33);To(s,0,2.61,-.42,3.06,t%2?ie:Je)})}for(let[t,[n,s,,,r,o,a]]of $i.entries())ho(n,s-1.14,(c,l)=>c>=o&&c<a&&l!==1,c=>{let l=Y(c,t%2?-1.28:1.28,0,0,.17);[4,1,5,14,18].includes(t)?wr(l,0,.02,0,0):[3,10,17,20,13,21,8].includes(t)?(Z(l,pe,0,.34,0,.23,.66),Z(l,q,0,.664,0,.77,.085),Z(l,ie,0,.812,0,.216,.22,1.12,"glaze"),Jt(l,ie,.12,.81,0,.074,.021)):[12,6,16,22,15].includes(t)?wr(l,0,0,0,t%3+1):(L(l,hm[t],0,.26,0,.61,.49,.48),L(l,St,0,.26,.25,.19,.48,.015))}),ho(n,s-1,(c,l)=>l===1||l===2,c=>{let l=t%2?-1.34:1.34;Z(c,ke,l,1.04,0,.048,2.08),Z(c,t%2?ie:lt,l,2.09,0,1.77,.39,.074,"felt",12)});for(let t=0;t<7;t++){let n=Y(sn),s=[4815472,15839058,9351867,9518634,q][t%5];I(n,s,0,.61,0,3.32,.88,1.62,.32),I(n,Ce,-.18,1.14,0,2.27,.88,1.52,.27,"glass"),I(n,s,-.18,1.62,0,2.27,.18,1.52,.078),t%3===0&&(I(n,q,-.65,1.46,0,2.09,1.74,1.67,.15),L(n,ie,-.62,1.25,.84,2.09,.21,.03));for(let r of[-1,1]){L(n,s,.03,1.29,.742*r,.12,.58,.096),I(n,St,1.62,.76,.48*r,.122,.181,.32,.06),I(n,Je,-1.62,.76,.48*r,.122,.181,.32,.06);for(let o of[-1,1]){let a=Y(n,o*1.12,.36,r*.77);a.rotation.x=1.571,Z(a,Ce,0,0,0,.668,.23),Z(a,q,0,r*.127,0,.369,.052)}}nn(n),ji(n,0,0,4.11,2.33,.052),fm.push(n)}for(let t=0;t<13;t++){let n=Y(sn);for(let s of[-1,1])ot(n,Fi,s===1?Fe:q,s*.072,0,0,.189,.084,.156).rotation.z=s*.41;dm.push(n)}Us=i}function Av(){let i=x.time,e=x.weather,t=$e||x;for(let n of um)n.o.visible=!x.inRoom&&!x.layer&&gt(n.x-t.x,n.z-t.z)<62&&n.test(i,e);for(let[n,s]of fm.entries()){let r=n%2?1:-1,o=(xt*(n===6?4.3:5.3)+n*56)%406-203,a=r*o,c=(n<4?-82:140)+r*2.04+Zf(a,n<4?-82:140);s.visible=!x.inRoom&&!x.layer&&(n%3===0||i>6&&i<22)&&gt(a-t.x,c-t.z)<94&&gt(a-x.x,c-x.z)>2.23,s.visible&&($t(s,a,gn(a,c)+.046,c),s.rotation.y=r===1?0:Be)}for(let[n,s]of dm.entries()){let[r,o]=$i[n*7%23],a=xt*1.55+n;s.visible=e!==1&&i>6&&i<18&&x.season!==3&&gt(t.x-r,t.z-o)<34,s.visible&&($t(s,r+ce(a)*2,gn(r,o)+1.18+.26*ce(a*2),o+Qe(a*.73)),s.rotation.y=a,s.rotation.x=ce(a*12))}}var Ga=Y(sn),dh=Y(sn),ph=Y(sn);function Rv(){let i=Y(sn);cv(i),hv(),uv();for(let[e,t,n,s]of fi.roads){let r=n-e,o=t-s,a=gt(r,o),c=Y(i,e,0,-t,-Si(o,r));c.userData.street=!0,r&&(t===82||t===-140)&&(c.userData.avenue=-t);for(let[l,h,u]of[[12.8,.016,14402462],[8.7,.026,16113347],[8.2,.034,9801095]])L(c,u,a/2,h+(r?.003:0),0,a,.015,l,l===8.2?"road":"paving");for(let l=3;l<a;l+=6){let h=e+r*l/a,u=-t+o*l/a;ae(u-83)<16||ae(ae(h)-82)<6&&r||!r&&Lt(ae(u),ae(u+82),ae(u-42),ae(u-140))<6||(t!==0&&L(c,q,l,.048,0,2,.01,.119),c.userData.avenue&&(u+=Zf(h,-t)),l%24===3&&ev(Xe(h,u),h+(r?0:5.76),u+(r?5.82:0)))}}for(let e of[-82,82,0])for(let t of[-82,0,42,140])if(!(!e&&t>42))for(let n=-3;n<=3;n++)for(let s of[-1,1])L(i,St,e+s*6,.055,t+n,2,.012,.49);for(let e of[-82,82])for(let t=0;t<30;t++){let n=.49*ce((t+.5)*Be/30);L(i,10062726,e,n-.064,68.5+t,12,.237,1.01).rotation.x=-.051*Qe(t*Be/30);for(let s of[-1,1]){let r=e+s*5.9;L(i,q,r,n+.34,68.5+t,.21,.7,1.01),L(i,ie,r,n+.81,68.5+t,.32,.21,1.06)}}for(let e of[-.71,.71])L(i,Ce,0,.061,e,384,.03,.084);for(let e=-190;e<192;e+=20)Z(i,ie,e,2.81,-3.19,.142,5.6),L(i,ie,e,5.58,-1.45,.13,.16,3.8);L(i,ke,0,5.53,0,384,.033,.048),Yf(i);for(let e=-186;e<190;e+=19)for(let t of[66,100])ae(ae(e)-82)>8&&ae(e)>73&&Zi(e,t,4+Pn()*3);nn(i)}function Cv(){let i={1:"cargo",7:"shop",16:"lane",17:"guest",32:"north",37:"print",43:"court",50:"library",52:"commons",61:"cafe",62:"supper",70:"studio",71:"office",82:"west",88:"villa",89:"music",95:"strand",101:"east",104:"clinic"},e={0:"\u51B7\u94FE\u4ED3",2:"\u7EF4\u4FEE\u5E93",3:"\u6CB3\u8FD0\u8F6C\u4ED3",5:"\u591C\u73ED\u98DF\u5802",6:"\u4E91\u541E\u94FA",9:"\u5C0F\u96EA\u7406\u53D1",11:"\u7CD6\u6C34",13:"\u4FEE\u4F1E",14:"\u65E7\u5F71\u7247",15:"\u5357\u98CE\u5496\u5561",16:"\u67DA\u706F\u91CC 16",17:"27 \u53F7",89:"\u542C\u6F6E\u5385",19:"\u7D20\u9762",21:"\u4FEE\u8F66",22:"\u9488\u7EC7\u4F5C\u574A",23:"\u8C46\u82B1",29:"\u663C\u591C\u6D17\u8863",36:"\u8001\u7EC7\u673A",38:"\u7EC7\u7269\u5C55",39:"\u8D64\u571F\u9676\u574A",40:"\u72EC\u7ACB\u4E66\u5C4B",41:"\u952F\u6728\u95F4",42:"\u6253\u7248",44:"\u793E\u533A\u8D85\u5E02",48:"\u5317\u82D1\u6258\u80B2",49:"\u677E\u5EAD\u5C0F\u5B66",54:"\u4E91\u53F0\u53CC\u5854",55:"\u4E91\u53F0\u4E1C\u5EA7",57:"\u521B\u4E1A\u5DE5\u573A",58:"\u4E91\u4EAB\u9910\u5385",59:"Chai \u8336",60:"\u9999\u6599\u884C",63:"Roti",64:"\u5C0F\u98DF\u5802",65:"\u5357\u6D0B\u767E\u8D27",66:"Re:Use",67:"\u7C73\u7C89",68:"\u4FEE\u8868",69:"Bakery",72:"\u6F6E\u95E8\u5927\u9152\u5E97",73:"\u79D1\u6280\u9986",74:"\u6E2F\u6E7E\u5348\u9910",75:"\u8BBE\u8BA1\u4E8B\u52A1\u6240",77:"\u9020\u8239\u574A",79:"\u4FEE\u7406",81:"\u7535\u673A\u793E",83:"\u5E06\u5E03\u884C",85:"\u78E8\u574A",92:"\u6587\u5177",93:"\u65E9\u9910",94:"\u6742\u5FD7",96:"\u6258\u7BA1",97:"\u6C64\u5C4B",98:"\u836F\u5C40",99:"\u852C\u679C",100:"\u5496\u5561",105:"\u6CB3\u6E7E\u9605\u89C8\u5BA4"};fi.blocks.forEach(({id:n,k:s,x:r,y:o,w:a,d:c,n:l,a:h},u)=>{[36,39,41,42,57,77,79,83,85,97,99,28,25,33,11].includes(u)&&(h+=(u%2?-1:1)*(u>35?4.3:7.7)),u>=59&&u<66&&(o+=1.46*ce(u*1.2)),[21,24,26,30,34,13,10].includes(u)&&(o+=.98);let f=mh.get(u)?.id||i[u],d=u>=5&&u<=12||u>=59&&u<=65||["clinic","yards","strand"].includes(n)||u===74||u===75;lm(n,s,r,-o,a,c,s==="site"?6:l,u,mh.get(u)?.name||e[u]||Ua.find(p=>p.id===f)?.name||"",(d?Be:0)+h*Be/180,f)});for(let n of Os){if(mh.has(n.num)||!n.title||n.key&&Ua.some(o=>o.id===n.key)||["guest","floral","music"].includes(n.key))continue;let s=/书|影片|阅览|杂志/.test(n.title)?[["\u9ED1\u80F6\u5531\u7247",24],["\u65E7\u753B\u62A5",7]]:/咖啡|Koffie|Kopi/.test(n.title)?[["\u5357\u98CE\u5496\u5561",12]]:/花舍|超市|蔬果|百货/.test(n.title)?[["\u6842\u82B1",5],["\u82B1\u79CD",2],["\u67DA\u5B50",3]]:/食|汤|茶|早餐|面|午餐|Pain|Chai|Pan|Roti|Bakery|麦穗|便当|豆花|米粉/.test(n.title)?[["\u6C64\u9762",8],["\u8C46\u4E73\u9762\u5305",5]]:null,r=fi.places.find(o=>o.id===n.id);Bn(n.dx,n.dz,n.title,()=>s?Ja(n.title,6,22,...s):Dt(n.title,r.use+"<p>"+Xm[fi.places.indexOf(r)]+"</p>",[["\u67E5\u770B\u8857\u533A",()=>wo(fi.places.indexOf(r))]]))}for(let n of[-62.5,-37.5,-12.5,12.5,37.5,62.5]){let s=Xe(n,108);Pi(n,107,22,10,4),I(s,q,n,.099,106,10.6,.2,5.6,.1),I(s,5618873,n,.198,106,10,.13,5,.05,"water"),bf(s,n+7.53,107),Zi(n-8,106,5.7),Zt(n,106,10,5);for(let r of[-1,1])Zt(n+r*11,116,1.08,25.9);for(let r of[-1,1])I(s,Gt,n+r*11,.63,116,1.1,1.26,26,.36,"grass")}for(let[n,s,r,o]of[[-52,-117,35,8],[-35,-147,27,8],[24,-123,25,20],[134,-185,30,7],[135,-130,13,12],[98,-169,10,32],[111,-45,28,9],[-146,-51,9,14],[-102,37,14,6],[49,16,37,19],[51,-14,37,12],[-45,48,41,6],[111,103,30,6],[-149,103,39,6],[164,102,29,6],[109,64,29,5],[-158,-149,58,7],[17,-53,13,31]]){Pi(n,s,r,o,Math.ceil(r*o/12));for(let a=-r/2+2;a<r/2;a+=7)Zi(n+a,s+tn(o*.28),4+Pn()*3.7);Vf(Xe(n,s),n,s+o*.5+.18)}for(let n of[32,43,55,69])for(let s of[-20,24])Oa(Xe(n,s),n,s,4.9,1);for(let n of[98,106,114,123,131,139,148,156,164,174,182]){ka(n,-33,pn(["\u665A\u5E02 \xB7 \u67D1\u6A58","Makan","\u8336\u70B9","Mesa","\u9EBA\u5C4B"]),[["\u67DA\u5B50",3],["\u6C64\u9762",8]],pn([ie,Je,Ue]),7,24);let s=Xe(n,-33);for(let r=-2;r<=2;r++)zi(s,n+r*1.8,3.66+.11*r*r,-33,.42);at(s,ke,[n-4.5,4.42,-33],[n+4.5,4.42,-33],.055)}for(let n of[40,48,56,64])ka(n,-11,"\u82B1\u5E02",[["\u6842\u82B1",5],["\u82B1\u79CD",2]],Kt);for(let n of[-171,-122,-104])Hf(Xe(n,33),n,33);for(let n of[-180,-168,-147,-135,-114,-101]){let s=Xe(n,45);for(let r=0;r<(n%2?2:1);r++){let o=pn([Je,ie,Ue,jt]);I(s,o,n,1.37+r*2.63,45,8.81,2.61,3.02);for(let a=-4;a<=4;a+=.48)L(s,Ot(o,.74),n+a,1.37+r*2.63,46.57,.17,2.37,.16)}Zt(n,45,8.8,3)}for(let[n,s]of[[-188,-133],[-151,-105],[-189,157],[-91,157]]){let r=Xe(n,s);Z(r,fn,n,9,s,3.53,18,.58,"brick");for(let o of[0,1,2])Z(r,q,n,17-o*1.1,s,2.38,.41)}for(let n=-187;n<-92;n+=2)L(Xe(n,-155),pe,n,.076,-155,.41,.086,3);for(let n of[-156,-154])L(Xe(-140,n),Ce,-140,.137,n,98,.14,.122);for(let n=0;n<5;n++){let s=-177+n*6,r=Xe(s,-121);Z(r,n%2?ie:fn,s,1,-121,1.3,2,.51),Jt(r,Ue,s,2.6,-121,1.24,.22)}let t=Xe(131,23);I(t,ft,131,22,21,18,3.46,5,.55,"glass");for(let n of[20.3,23.7])I(t,q,131,n,21,18,.39,5.51);for(let n of[100,130,162,180])Pi(n,36,12,3),Zi(n,36,4.1);for(let n of[13,37,66,-63,-35]){let s=n>0?-113:-111;wf(n,s,ft)}for(let[n,s]of[[23,-125],[-55,-118],[45,15]]){let r=Xe(n,s);for(let o of[-1,1])for(let a of[-1,1])at(r,Je,[n+o*1.8,.06,s+a],[n+o*1.8,3,s],.16);I(r,Fe,n,3,s,4,.2,.2);for(let o of[-1,1]){for(let a of[-1,1])at(r,ke,[n+o+.34*a,3,s],[n+o+.34*a,.67,s],.044);I(r,ie,n+o,.65,s,.91,.12,.51)}}for(let[n,s]of[[-145,-55],[-151,-51],[-163,-22],[-126,-22],[-149,-90],[156,-40],[50,30]])Oa(Xe(n,s),n,s,4.89);fh(-141.4,-22.37),fh(40,-29),fh(45,146),ka(-146,37,"\u8239\u5DE5\u7076",[["\u8239\u575E\u5957\u9910",13]],Je),I(Ga,pe,-139,1.5,-39,5,3,.36),an(Ga,"\u4F4F\u6237\u901A\u9053 \xB7 \u5F85\u8BAE",-139,2,-38.77,3,.62),I(ph,ft,-139,3,-39,5,.23,4);for(let n of[-1,1])Z(ph,pe,-139+n*2.32,1.52,-39,.23,3);L(dh,pe,-10,-.08,83,4,.29,31,"wood");for(let n of[-1,1]){L(dh,ie,-10+n*1.94,.96,83,.16,.16,30);for(let s=68;s<99;s+=2)Z(dh,q,-10+n*1.94,.49,s,.13,.99)}for(let[n,s]of[[-55,71],[-41,72],[61,71],[151,95],[-141,94]]){let r=Xe(n,s);ue(r,Je,n,-.16,s,4.81,1.18,1.87),ue(r,et,n,.27,s,4.08,.52,1.46),Z(r,pe,n,1.64,s,.103,3.2),I(r,St,n+.65,2.5,s,1.25,1.13,.087)}Iv(),wv(),Ev(),av();for(let n of fo.values())Yf(n.p),nn(n.p);Ga.position.y=ph.position.y=gn(-139,-39)}function Iv(){for(let[i,e]of fi.places.entries())for(let[t,n,s,r]of e.box){let o=[11840660,14004117,12557184,13287059,14864038,14076336,14066042,11254962,13348746,10535805,14334615,11906201,14596496,15124122][i]||[13286044,11782009,12627872][i%3],a=Xe((t+s)/2,-(n+r)/2);L(a,o,(t+s)/2,.018,-(n+r)/2,s-t-.2,.007,r-n-.2,"paving")}for(let i of Os){let{x:e,z:t,k:n,id:s,w:r,d:o,num:a,dx:c,dz:l,rot:h,h:u}=i;if(n==="site")continue;let f=Xe(e,t),d=Y(f,e,0,t,h);if(L(d,11440759,0,.024,0,r+.96,.003,o+.95,"paving"),s!=="lane"){if(s==="villa")for(let p of[-1,1]){I(d,q,p*r*.28,3.42,-o/2-.81,r*.43,.22,1.95);for(let _=0;_<=8;_++)L(d,ie,p*r*.28+r*.047*(_-4),3.96,-o/2-1.65,.07,1.08,.07);I(d,ie,p*r*.28,4.53,-o/2-1.65,r*.43,.16,.16)}if(r>13&&s!=="NL")for(let p of[-1,1]){let _=p*r*.36,m=o*.5+1.18;I(d,q,_,.29,m,r*.18,.45,1.07,.12);for(let g=-2;g<=2;g++)ot(d,kn,g%2?Gt:Kt,_+g*r*.032,.74+tn(.11),m,r*.059,.92,.89,"canopy")}}}for(let[i,e,t]of[[-184,131,10],[91,130,10],[-73,145,15],[-182,-89,9],[94,-89,9],[94,145,10],[88,-4.9,10],[-71,-29,4],[-68,38,5],[8,4.9,6],[-68,-77,5],[98,6,7],[-185,6.1,8]])for(let n=0;n<t;n++){let s=i+9.4*n;ae(ae(s)-82)<5||ae(s)<5||(Zi(s,e,3.72+tn(1)),n%2===1&&Pi(s,e,4.35,1.67,4))}for(let[i,e]of[[-101,-119],[-39,-146],[124,-137],[100,-119],[-66,51],[176,35],[-42,102],[92,105],[57,134],[167,131],[-117,132],[60,-26]])Hf(Xe(i,e),i,e);for(let i of[-65,-20,31,101,145])for(let e of[-79,137]){let t=Xe(i,e);for(let n=0;n<3;n++)L(t,q,i+5*n,.054,e,.099,.013,1.9)}for(let i of[102,128,162,-41,-114])for(let e of[-80,138]){let t=Y(Xe(i,e),i,0,e);I(t,pn([Je,ft,Xt,et]),0,.61,0,4.24,.88,1.9,.29),I(t,Ce,.18,1.17,0,2.65,.86,1.72,.33,"glass"),I(t,St,.21,1.62,0,2.21,.14,1.67,.068);for(let n of[-1,1])for(let s of[-1,1])ue(t,Ce,1.29*n,.46,s*.89,.82,.82,.38),ue(t,et,1.29*n,.46,s*1.03,.46,.46,.09);Zt(i,e,4.23,1.87)}for(let i of[-187,-176,-159,-142,-116,-94]){let e=Xe(i,-42);for(let t of[-38,-42])L(e,q,i,.043,t,3.91,.009,.087)}for(let i of[-173,-107,-134]){let e=Xe(i,38);I(e,Fe,i,.67,38,2.4,1.11,1.5,.21);for(let t of[-1,1]){for(let n of[-1,1])ue(e,Ce,i+.77*n,.4,38+t*.67,.73,.8,.39);L(e,Ce,i+1.26,1.36,38+t*.49,.12,2.66,.14),L(e,Ce,i+2,.22,38+t*.49,1.5,.11,.17)}I(e,ie,i-.3,2.54,38,2.18,.13,1.5),Zt(i,38,2.48,1.5)}for(let[i,e]of[[-31,-15],[36,15],[66,54],[165,-43],[174,102],[-161,-85],[-172,130],[-65,-113],[31,-111]]){let t=Y(Xe(i,e),i,.09,e);Er(t);let n=Er(t);$t(n,1,0,0)}for(let[i,e,t,n]of[[-145,-21,98,2],[-144,-42,96,3],[138,-30,96,3],[141,-37,97,3],[-42,51,60,2],[45,51,60,2],[-142,32,96,4],[51,-29,46,4],[137,130,97,3],[42,1,3,1]]){let s=Xe(i,e);L(s,15057815,i,.036,e,t,.009,n,"paving");for(let r=-t/2+2;r<t/2;r+=2)L(s,11901562,i+r,.043,e,.026,.004,n)}for(let[i,e]of[[40,38],[-45,-93],[-66,-156],[138,-114]]){let t=Xe(i,e);Z(t,q,i,.24,e,5.1,.52),Z(t,5743004,i,.52,e,4.67,.15,1,"water"),Z(t,q,i,1.21,e,.57,1.52),Z(t,et,i,1.59,e,1.41,.51,1.58),ue(t,ie,i,2.21,e,.67,.85,.67),Zt(i,e,4.11,4.11)}for(let[i,e]of[[-161,-47],[-124,-36],[-108,-59],[-173,-58],[-153,-19.95]]){let t=Xe(i,e);for(let n=0;n<3;n++)mn(t,i+n*.58,0,e,.52+n*.16)}for(let i of Os)if(i.id==="lane"||i.id==="east"||i.id==="west"){let e=Y(Xe(i.x,i.z),i.x,0,i.z,i.rot);for(let t of[-1,1])L(e,pe,t*(i.w/2-.21),i.h/2,-i.d/2-.19,.13,i.h,.21);for(let t=1;t<i.n;t+=2){let n=(t%4-1.8)*1.4;I(e,ft,n,t*3.23+.74,-i.d*.5-.42,2.37,.27,.81,.088);for(let s=-2;s<=2;s++)ue(e,Gt,n+.42*s,t*3.23+.99,-i.d*.5-.61,.51,.37,.41)}}}function pm(i,e,t,n){let s=i===3||i===8?10073716:i===2||i===5?12031609:14203539;I(e,pe,0,-.42,0,t*2+3.25,.53,n*2+3.25,.22,"wood"),I(e,s,0,-.219,0,t*2+3.21,.21,n*2+3.21,.1,"paving");for(let r of[-1,1]){I(e,q,r*(t+.94),.13,0,.96,.42,2*n+2.22,.17);for(let o=-n;o<=n;o+=.53)ot(e,kn,r===1?Kt:Gt,r*(t+.94),.49,o,.78,.67,.84,"canopy"),ue(e,i%2?lt:Fe,r*(t+.91),.79,o,.206);mn(e,r*(t-.31),-.08,n+.81,.92)}for(let r=-1;r<=1;r++)L(e,Ue,0,-.069,n+.51+r*.3,1.94,.12,.28,"wood")}var Ji=[],Ao=[];var mm=[[-143,-20.04],[-148,5],[-7,20],[26,30],[46,66],[-54,33],[122,-29],[40,97],[-140,-86],[112,36],[-52,-5]];function fs(i,e,t,n,s,r=i,o=e){Ao.push({x:i,z:e,i:t,j:n,label:s,X:r,Z:o});let a=Y(yo[t],i,0,e-1.06);I(a,ie,0,1.42,0,2.7,2.84,1.47,.22);for(let c of[-1,1])I(a,Xt,c*.47,1.27,.76,.91,2.31,.18,.076,"glass");an(a,s,0,2.68,.89,2.89,.66),nn(a)}function Pv(){fs(26.5,32,0,1,"M1  \u6F6E\u95E8  Quay",26.5,34),fs(26.5,34,1,0,"\u2191 \u516C\u56ED",26.5,32),fs(-24,32,0,1,"M1  \u897F\u53E3",-24,34),fs(-24,34,1,0,"\u2191 \u897F\u53E3",-24,32),fs(4,42,1,2,"\u2193 M1 \u7AD9\u53F0",4,42),fs(4,42,2,1,"\u2191 \u7AD9\u5385"),fs(-51,32,0,3,"B1  \u5355\u8F66\u5E93"),fs(-51,32,3,0,"\u2191 \u5171\u8015\u56ED"),fs(44,29,0,4,"\u96E8\u6C34\u89C2\u5BDF\u5ECA"),fs(44,29,4,0,"\u2191 \u516C\u56ED");for(let[e,t,n,s,r]of[[1,0,42,64,21.4],[2,0,42,64,7.82],[3,-51,26,27,19],[4,44,26,16,12]]){let o=Y(yo[e]);I(o,14992019,t,-.23,n,s,.52,r,.09,"paving");for(let a of[-1,1])L(o,4611431,t+a*s/2,1.29,n,.25,2.56,r);L(o,7511446,t,1.57,n-r/2,s,3.12,.25);for(let a=0;a<s-1;a+=2.05)L(o,q,t-s*.5+a,.039,n,.039,.012,r);for(let a of[-1,1]){L(o,Fe,t,.055,n+a*(r*.5-.57),s,.028,.26);for(let c=t-s/2+2;c<t+s/2;c+=7){if(e===2&&a>0)continue;let l=n+a*(r*.5-2);Z(o,ie,c,1.87,l,.42,3.8),Z(o,et,c,3.41,l,1.41,.35),L(o,q,c,3.68,l,6.98,.22,.68),zi(o,c,3.15,l,.51)}}if(e===2){for(let a=-31;a<=31;a++){L(o,a%3?2778724:9750455,a,.69,38.28,.965,1.25,.09);for(let c of[-1,1])L(o,q,a+c*.24,.091,45.28,.25,.036,.107);a%4||L(o,Fe,a,.113,44.99,.67,.035,.049)}for(let a of[-1,1])for(let c=1;c<5;c++){let l=Y(o,7*c*a,3.16,41.9);L(l,Ce,0,0,0,4.1,.69,.19);for(let h of[-1,1])at(l,Ce,[h*1.52,.22,0],[h*1.52,.62,-2],.061);an(l,c%2?"\u4E1C\u90CA  \u2192   \u7AD9\u53F0 2":"\u2191 \u51FA\u53E3    \u6F6E\u95E8",0,.02,.12,3.85,.51,"#183c4d")}}if(e===1||e===2){for(let a=-28;a<=28;a+=7){an(o,a%2?"\u770B\u4E00\u573A\u5C55  /  \u65E7\u7EBA\u7EC7\u573A":"\u6F6E\u95E8  QUAY    M1  \u203A",a,2.19,n-r*.5+.24,4.89,1,a%2?"#9a4430":"#236977");for(let c=0;c<3;c++)I(o,a%2?Je:ie,a+c*.82,.53,n-1,.77,.26,.79,.099),I(o,Ue,a+c*.82,.91,n-1.36,.73,.91,.19,.089)}if(e===1){for(let a=-3;a<=3;a++)I(o,ft,a*1.32,1,38,.53,1.4,1.97,.16);for(let a of[-17,-15,15,17])I(o,Je,a,1.08,35,1.4,2.15,.69,.17),L(o,Ce,a,1.47,35.36,.96,.56,.1),an(o,"\u7968  TICKETS",a,2.36,35.3,1.68,.48);I(o,pe,15,.63,47,7,1.23,1),To(o,15,3,46.7,7.2,Je),an(o,"\u5730\u4E0B\u4E66\u644A",15,1.19,47.7,2.7,.65);for(let a=0;a<20;a++)I(o,pn([Xt,lt,Fe]),12+a*.31,1.56,47,.26,.64,.38)}}else if(e===3){for(let a=-61;a<-40;a+=3.5){L(o,q,a,.052,22,.14,.01,6);let c=Y(o,a+1.68,0,22,Be/2);I(c,pn([jt,Fe,Je,ft]),0,.7,0,4.2,.98,1.87,.41),I(c,ft,-.23,1.29,0,2.69,1.06,1.72,.39,"glass");for(let l of[-1,1])for(let h of[-1,1])ue(c,Ce,h*1.25,.42,l*.9,.72,.79,.35)}for(let a=-60;a<-55;a++){let c=Er(o);$t(c,a,.08,30)}an(o,"B1  /  \u81EA\u884C\u8F66  \xB7  \u5171\u4EAB\u8F66",-52,2.33,16.8,6,.73)}else{I(o,ie,44,.24,24,8.38,.52,6.16),L(o,5615281,44,.51,24,8,.1,5.8,"water");for(let a=0;a<5;a++)at(o,a%2?Je:ie,[38+a*2,2.9,21],[38+a*2,.31,24],.37);an(o,"\u8C03\u84C4\u6C60  8 \xD7 5.8 m",44,2.34,21,5,.94)}nn(o)}let i=Y(yo[2]);L(i,et,230,-.24,42,51,.55,7.81,"paving"),L(i,Fe,230,.06,45.59,51,.035,.28),L(i,ie,230,1.6,38.42,51,3.21,.33);for(let e=208;e<=252;e+=7)an(i,"\u4E1C\u90CA  /  M1  \u2190  \u6F6E\u95E8",e,2.19,38.69,4.82,.87),I(i,Ue,e,.53,39.5,3,.56,.88),zi(i,e,3.15,39,.46);for(let e of[36.52,47.48]){L(i,Ce,0,-1.28,e,512,.22,4);for(let t=-248;t<249;t+=1.24)L(i,ke,t,-1.07,e,.27,.21,2.58);for(let t of[-1,1])L(i,ft,0,-.94,e+t*.72,506,.18,.14);for(let t=-252;t<252;t+=4)ae(t)>32&&ae(t-230)>26&&(L(i,Ce,t,.39,e-2,4,4,.33),at(i,ft,[t,-1,e-1.75],[t,2.4,e-1.75],.29),t%12===0&&L(i,Fe,t,1.6,e-1.71,2,.24,.2))}nn(i);for(let[e,t]of[jt,Je,ie,Fe].entries()){let n=[-.81,-1.68,-2.41,-3.14][e];at(uh,t,[-192,n,39+e],[192,n,39+e],.42),at(uh,t,[37+e,n,-165],[37+e,n,68],.34)}nn(uh);for(let[e,t]of mm){let n=Y(sn,e,gn(e,t),t);for(let s=-1;s<2;s++)I(n,ie,s*.75,.38,0,.11,.78,.28);if(e!==-143){let s=Er(n);$t(s,0,.09,0)}nn(n)}}function Lv(i,e,t){let n=x.layer;return Ao.some(s=>s.i===n&&ae(i-s.x)<1.38+t&&e>s.z-1.78-t&&e<s.z-.29-t)?!1:n===1?ae(i)<31.7-t&&ae(e-42)<10.31-t&&!(ae(i)<4.3&&ae(e-38)<1.1&&ae(i%1.32)<.48)&&!(ae(i-15)<3.68&&ae(e-47)<.73):n===2?(ae(i)<31.7-t||ae(i-230)<25-t)&&ae(e-42)<3.64-t:n===3?ae(i+51)<13-t&&ae(e-26)<9-t&&e>24.6:ae(i-44)<7.51-t&&ae(e-26)<5.75-t&&!(ae(i-44)<4.4&&e<27.28)}function oh(i,e,t,n,s,r,o){let a=Y(yo[n]),c=i==="M1",l=i==="F1",h=c?13.4:l?6.2:9.3,u=[],f=[];for(let p of c?[-1,0,1]:[0]){let _=Y(a,p*13.7,0,0),m=Y(_);l&&(ue(m,q,0,.03,0,9,1.23,3.8),I(m,pe,0,.49,0,7.4,.32,3.1,.19)),_v(m,h,t,l),I(m,t,0,2.96,0,h+.03,.26,2.54,.16);for(let g of[-1,1]){I(m,Ce,g*(h/2-.071),2,0,.2,1.21,2.02,.096,"glass");for(let M of[-1,1])ue(m,Fe,g*h/2,1,M*.82,.19,.28,.28);let y=Y(m,0,0,0,g<0?Be:0);an(y,i+"  "+e,0,2.92,1.28,3,.51);for(let M of[-1,1]){let S=Y(_,M*.43,0,1.26*g);if(I(S,ft,0,1.56,0,.85,2.21,.14),L(S,Ce,0,1.93,g*.081,.73,1.14,.066,"glass"),u.push([S,M]),!l){let A=Y(_,M*h*.31,.47,g*1.14);Z(A,Ce,0,0,0,.94,.29).rotation.x=Be/2,I(A,et,0,0,.16*g,.51,.14,.09),f.push(A)}}}nn(m)}let d={root:a,code:i,name:e,layer:n,hours:s,v:r,stops:o,doors:u,wheels:f,index:0,wait:7,x:o[0][0],z:o[0][1],open:!0};Ji.push(d);for(let[p,_,m,g]of o){if(!m||c)continue;let y=Y(yo[n],p,0,g);l&&L(y,Ue,0,-.09,0,6,.31,3.1,"wood");for(let M of[-1,1])Z(y,ie,M*2.1,1.54,0,.17,3.1);I(y,t,0,3.18,0,5.2,.29,2.19,.14);for(let M of[0,Be])an(Y(y,0,0,0,M),i+"  "+m,0,2.76,.19,3.88,.66);nn(y)}return d}function Dv(){Kf=oh("T1","\u67DA\u706F\u7EBF",ie,0,[5,24],10,[[-148,0,"\u4E95\u5DF7",3.4],[-52,0,"\u8054\u6392",3.4],[19,0,"\u82B1\u5E02",3.4],[123,0,"\u6F6E\u95E8",3.4],[170,0,"\u4E07\u8BED",3.4],[123,0],[19,0],[-52,0]]).root,oh("B2","\u6E2F\u6E7E",Je,0,[5,23],8,[[123,40,"\u6F6E\u95E8",37.5],[23,40,"\u516C\u56ED",37.5],[11,42],[23,44,"\u897F\u7801\u5934",46.7],[123,44,"\u5348\u5E02",46.7],[174,44,"\u4E1C\u57E0",46.7],[184,42],[174,40,"\u4E1C\u57E0",37.5]]),oh("F1","\u767D\u6C99\u6E21",jt,0,[6,22],4,[[19,70.1,"\u5317\u7801\u5934",67.4],[42,95.9,"\u5357\u5824",98.5]]),oh("M1","Quay",13998143,2,[5,24],16,[[0,47.48,"\u6F6E\u95E8",45],[230,47.48,"\u4E1C\u90CA\u6298\u8FD4\u7AD9",45]])}function Nv(i){for(let e of Ji){let{root:t,stops:n,index:s}=e,r=n[s],o=n[(s+1)%n.length];if(e.code==="T1"&&s>=5&&(r=n[8-s]),e.open=$e===e||x.time>=e.hours[0]&&x.time<e.hours[1],t.visible=e.open,!!e.open){if(e.wait=Bt(0,e.wait-i),!e.wait){let a=gt(o[0]-e.x,o[1]-e.z),c=Lt(1,e.v*i/Bt(a,.001));e.x=ps(e.x,o[0],c),e.z=ps(e.z,o[1],c),c===1&&(e.index=(s+1)%n.length,$e===e&&Sh(e,e.index)[2]&&(Oe(e.code+" \xB7 "+Sh(e,e.index)[2]+" \u5230\u7AD9",4),yn(660,.22,.071),yn(495,.35,.063,2,"sine",.23)),e.wait=o[2]||e.code==="T1"?6:0);for(let l of e.wheels)l.rotation.z-=i*e.v*2}$t(t,e.x,e.code==="M1"?-1.21:e.code==="F1"?.05*ce(xt*2):.045+gn(e.x,e.z),e.z),e.code==="F1"&&(t.rotation.y=-.839),e.code==="B2"&&!e.wait&&(t.rotation.y=-Si(o[1]-r[1],o[0]-r[0]));for(let[a,c]of e.doors)a.position.x=ps(a.position.x,c*(e.wait>.48?1.16:.43),Lt(1,i*7))}}za=Ji[0].wait?Ji[0].index:-1}function Sh(i,e){return i.code==="T1"&&e>=5?i.stops[8-e]:i.stops[e]}function Uv(){if(!(x.inRoom||Ft)){for(let i of Ji)if(i.layer===x.layer){let e=Sh(i,i.index),t=i.wait>.42&&e[2];if($e===i)return[{k:"E",name:t?"\u5728 "+e[2]+" \u4E0B\u8F66":i.code==="M1"&&ae(i.x)>190?"\u5E02\u754C\u5916 \xB7 \u4E1C\u90CA\u6298\u8FD4\u6BB5":i.code+" "+i.name+" \xB7 \u884C\u9A76\u4E2D",fn:()=>{if(!t)return Oe("\u8BF7\u7B49\u8F66\u8F86\u505C\u7A33");Mo=!1,$e=null,Ki(e[0],e[3]),Rn(),Oi("bell")}}];if($e)continue;for(let n of i.stops)if(n[2]&&gt(x.x-n[0],x.z-n[3])<3){let s=i.open&&t&&e===n;return[{k:"E",name:i.code+" "+n[2]+(s?" \xB7 \u4E0A\u8F66":i.open?" \xB7 \u5019\u8F66":" \xB7 \u505C\u8FD0"),fn:()=>{if(!s)return Oe(i.name+" \xB7 "+i.hours.join("\u2014")+" \u65F6  /  "+i.stops.filter(r=>r[2]).map(r=>r[2]).join(" \u2192 "));An=!1,$e=i,Mo=!1,Oe("\u6309 V \u770B\u8F66\u53A2 \xB7 \u62D6\u52A8\u65CB\u8F6C\u89C6\u7EBF"),Oi("bell"),vn(i.code),x.mode=0,x.tilt=.51}}]}}for(let i of Ao)if(i.i===x.layer&&gt(i.x-x.x,i.z-x.z)<1.95)return[{k:"E",name:i.label,fn:()=>{An=!1,x.layer=i.j,Ki(i.X,i.Z+.69),sr(),Oi("door"),Rn(),Oe(rm[i.j])}}];if(x.layer===1&&qn({x:15,z:48})<3)return[{k:"E",name:"\u5730\u4E0B\u4E66\u644A",fn:()=>Ja("\u5730\u4E0B\u4E66\u644A",6,22,["\u65E7\u753B\u62A5",7])}];if(x.layer)return[]}}var gm=[];function Fv(){for(let i=0;i<7;i++){let e=Y(sn),t=[];ot(e,Bi,St,0,0,0,.25,.21,.61);for(let n of[-1,1]){let s=Y(e);t.push(s),ot(s,Fi,q,n*.31,0,0,.79,.09,.33),ot(s,Fi,Ce,n*.67,0,.04,.32,.068,.26)}gm.push({p:e,w:t})}for(let i of[-1,1])for(let e=0;e<9;e++){let t=-176+43*e+8*i;if(ae(t-19)<10||ae(t-42)<10||ae(ae(t)-82)<8||ae(t+10)<6)continue;let n=Y(sn,t,.03,83+i*12.8);for(let s of[-1,1])Z(n,ke,s*1.84,-.75,0,.26,2.06);for(let s=0;s<13;s++)L(n,pe,(s-6)*.326,0,0,.305,.13,1.63,"wood");for(let s=0;s<7;s++)Jt(n,Ue,1.14,.11+s*.049,0,.39,.036,!0);Jt(n,Je,-1,.49,0,.44,.085),at(n,et,[-1.84,.28,0],[1.84,.28,0],.047),nn(n)}}function Ov(){for(let[i,{p:e,w:t}]of gm.entries()){let n=xt*.18+i*3.15;e.position.set(119*ce(n*.32)+i,6+ce(n)+i*.47,82+7*Qe(n*.64)+i*.72),e.rotation.y=1.57+2.93*Li(-Qe(n*.32),-.1,.1),t[0].rotation.z=.36*ce(n*21),t[1].rotation.z=-t[0].rotation.z}}function $f(i){return'<svg viewBox="0 0 120 76" aria-hidden="true" class="ink">'+['<path d="M9 69Q66 16 113 18" stroke="#764b37" fill="none" stroke-width="4"/><g fill="#347965"><ellipse cx="76" cy="22" rx="22" ry="8" transform="rotate(17 76 22)"/><ellipse cx="30" cy="34" rx="8" ry="20" transform="rotate(-25 30 34)"/></g><g fill="#ffa823"><circle cx="56" cy="49" r="16"/><circle cx="91" cy="41" r="13"/></g><path d="M47 47l4 -6M83 41l3 -5" stroke="#fff7d2" stroke-width="4"/>','<path d="M10 68h100M69 13L56 6 45 13" fill="none" stroke="#37556b" stroke-width="3"/><rect x="14" y="14" width="92" height="48" rx="12" fill="#277a91"/><path d="M18 37h84" stroke="#f6a12a" stroke-width="5"/><path d="M23 27h76" stroke="#ffecce" stroke-dasharray="11 5" stroke-width="11"/><g fill="#364057"><circle cx="33" cy="62" r="6"/><circle cx="87" cy="62" r="6"/></g><circle cx="65" cy="49" r="6" fill="#f6c143"/>','<circle cx="79" cy="29" r="18" fill="#ef794f"/><path d="M0 54Q53 25 120 53V77H0" fill="#68a6a1"/><path d="M0 58Q60 3 120 56" fill="none" stroke="#8b513d" stroke-width="7"/><path d="M16 64h25M54 55h38M62 68h18" stroke="#ffdda6" stroke-width="3"/>'][i]+"</svg>"}var Bv=["\u591C\u73ED\u603B\u6709\u4EBA\u56F0\u5F97\u76F4\u70B9\u5934\uFF0C\u5265\u5F00\u679C\u76AE\u7684\u9999\u5473\u80FD\u8BA9\u5168\u8F66\u4EBA\u9192\u8FC7\u6765\u3002","\u60F3\u627E\u5F20\u65E7\u5E7F\u544A\u8BD5\u7740\u91CD\u5957\u4E00\u5C42\u84DD\u3002","\u5C0F\u670B\u53CB\u8BF4\u6211\u71AC\u7684\u9171\u4E0D\u5982\u5916\u5A46\u9178\u3002\u4ECA\u5929\u518D\u8BD5\u4E00\u6B21\u3002","\u5531\u5934\u4FEE\u597D\u4E86\uFF0C\u60F3\u627E\u70B9\u8001\u58F0\u97F3\u8BD5\u8BD5\u3002","\u660E\u5929\u7ED9\u7B2C\u4E00\u676F\u62FF\u94C1\u6492\u4E00\u70B9\u82B1\u9999\u3002","\u7F8E\u672F\u8BFE\u8981\u62FC\u8D34\u4E00\u6761\u5927\u5BB6\u653E\u5B66\u56DE\u5BB6\u7684\u8DEF\u3002","\u6211\u5728\u627E\u5DE5\u5382\u6539\u9020\u4E4B\u524D\u7684\u8857\u666F\u3002","\u4EA4\u73ED\u7684\u65F6\u5019\u8FD8\u6CA1\u6709\u94FA\u5B50\u5F00\u95E8\u3002","\u63A5\u5355\u592A\u65E9\uFF0C\u9519\u8FC7\u4E86\u65E9\u9910\u3002","\u7ED9\u8001\u4F34\u7559\u4E00\u7F50\u79CB\u5929\u7684\u5473\u9053\u3002"];function zv(){let i=(x.day+1)%3,e=Wa[i]+"\u660E\u4FE1\u7247";if(x.time<8||x.time>=20)return Oe("\u5C55\u5BA4 8 \u81F3 20 \u70B9\u5F00\u95E8");Dt("\u65E7\u5382\u5C55\u5BA4 \xB7 \u4ECA\u65E5\u5F81\u5370",$f(i)+"<b>"+e+"\u3000\xB7\u3000\u7A3F\u916C 16 C</b><p>\u4ECE 16 \u53F7\u5370\u4E00\u5F20\u5E26\u6765\u3002\u6BCF\u5929\u6536\u4E00\u5F20\uFF0C\u7559\u7ED9\u660E\u5929\u901B\u5C55\u7684\u8857\u574A\u3002</p>",[[x.contributed===x.day?"\u4ECA\u65E5\u5DF2\u6536\u5F55":"\u7559\u4E0B\u6211\u7684\u7248\u753B",()=>{if(x.contributed===x.day)return Oe("\u660E\u5929\u518D\u6765\u770B\u770B");if(!x.item[e])return Oe("\u9700\u8981\u4E00\u5F20"+e);vn(e,-1),x.contributed=x.day,x.wallet[x.id]+=16,vn("\u5C55\u5BA4\u6536\u5F55"),Oi("card"),Oe("\u5DF2\u6536\u5165\u8857\u574A\u5C0F\u5C55 \xB7 +16 C")}]])}var Bs=[["\u9752\u5E74 \xB7 \u6162\u70ED","\u5317\u7AD9\u5408\u79DF\u5C4B","\u591C\u666F\u6444\u5F71","\u67DA\u5B50","\u5F3A\u5149","\u5C0F\u6797\u66FF\u6211\u7559\u8FC7\u6700\u65E9\u4E00\u73ED\u8F66\u3002","\u6211\u628A\u5206\u62E3\u6761\u7801\u8D34\u5728\u76F8\u518C\u80CC\u9762\u3002","\u7B2C\u4E00\u5F20\u591C\u666F\u662F\u706F\u6CE1\u574F\u4E86\u90A3\u5929\uFF0C\u6708\u5149\u628A\u5DF7\u5B50\u7167\u5F97\u50CF\u767D\u5929\u3002"],["\u9752\u5E74 \xB7 \u7231\u52A8\u624B","\u67DA\u706F\u91CC 16 \u53F7","\u5957\u8272\u5370\u5237","\u65E7\u753B\u62A5","\u6D6A\u8D39\u7EB8\u5F20","\u548C\u9648\u8DEF\u4EA4\u6362\u65E7\u4E66\u3002","\u7EB8\u8FB9\u4E5F\u591F\u5370\u4E00\u5C0F\u679A\u6708\u4EAE\u3002","\u6211\u7238\u7684\u65E7\u5B57\u6A21\uFF0C\u8FD8\u7559\u5728\u5382\u91CC\u7B2C\u4E8C\u4E2A\u62BD\u5C49\u3002"],["\u58EE\u5E74 \xB7 \u723D\u5FEB","\u5E02\u96C6\u4E1C\u697C","\u505A\u679C\u9171","\u67DA\u5B50","\u98DF\u7269\u6D6A\u8D39","\u5B89\u5B81\u6559\u6211\u5BB6\u5B69\u5B50\u753B\u753B\u3002","\u4F60\u6311\u5927\u7684\uFF0C\u78D5\u4F24\u7684\u5C0F\u679C\u6211\u7559\u7740\u71AC\u9171\u3002","\u644A\u79DF\u6DA8\u4E86\uFF0C\u9694\u58C1\u628A\u534A\u5F20\u684C\u5B50\u501F\u7ED9\u6211\u653E\u9505\u3002"],["\u58EE\u5E74 \xB7 \u514B\u5236","\u767D\u6C99\u5CB8 8 \u53F7","\u542C\u5531\u7247","\u9ED1\u80F6\u5531\u7247","\u55A7\u54D7","\u966A\u97E9\u6885\u5750\u8F66\u53BB\u8FC7\u95E8\u8BCA\u3002","\u8FD9\u91CC\u542C\u5F97\u89C1\u7535\u8F66\u7684\u7B2C\u4E8C\u58F0\u94C3\u3002","\u6709\u4E86\u4E34\u6C34\u7684\u5BA2\u5385\uFF0C\u624D\u53D1\u73B0\u6700\u60F3\u5FF5\u7684\u662F\u5408\u79DF\u65F6\u5927\u5BB6\u6324\u5728\u6C99\u53D1\u4E0A\u542C\u6B4C\u3002"],["\u9752\u5E74 \xB7 \u7EC6\u5FC3","\u5357\u8857\u516C\u5BD3","\u70D8\u7119","\u6842\u82B1","\u7126\u5473","\u8DDF\u9646\u5C9A\u4E00\u8D77\u8BD5\u8FC7\u67DA\u76AE\u7CD6\u3002","\u4ECA\u5929\u7684\u8C46\u5B50\u5E26\u70B9\u674F\u5E72\u5473\u3002","\u7B2C\u4E00\u95F4\u5C0F\u5E97\u53EA\u6709\u4E00\u53F0\u624B\u78E8\u673A\uFF0C\u4F34\u4FA3\u8E29\u7740\u5355\u8F66\u66FF\u6211\u9001\u4E86\u6574\u4E2A\u51AC\u5929\u3002"],["\u58EE\u5E74 \xB7 \u597D\u5947","\u5B66\u6821\u9662\u843D","\u6C34\u5F69","\u65E7\u753B\u62A5","\u50AC\u4FC3","\u9648\u8DEF\u4E3A\u73ED\u91CC\u7559\u7740\u9760\u7A97\u7684\u684C\u5B50\u3002","\u770B\u89C1\u6CA1\uFF1F\u8DEF\u706F\u6295\u4E0B\u7684\u5F71\u5B50\u662F\u7D2B\u7684\u3002","\u642C\u5BB6\u90A3\u5929\uFF0C\u5B69\u5B50\u4EEC\u9001\u4E86\u6211\u4E00\u5F20\u753B\u6EE1\u8FD1\u8DEF\u7684\u5730\u56FE\u3002"],["\u58EE\u5E74 \xB7 \u5BE1\u8A00","\u5171\u5C45\u9662","\u5730\u56FE","\u65E7\u753B\u62A5","\u6298\u4E66\u89D2","\u540C\u97E9\u6885\u4E00\u8D77\u6536\u96C6\u8001\u5730\u540D\u3002","\u8FD9\u9875\u7528\u4E00\u7247\u53F6\u5B50\u5939\u7740\u5C31\u597D\u3002","\u8001\u5382\u7684\u5730\u540D\u5DEE\u70B9\u6D88\u5931\u3002\u6211\u628A\u5B83\u5199\u8FDB\u6BCF\u4E00\u672C\u501F\u9605\u5361\u3002"],["\u4E2D\u5E74 \xB7 \u5229\u843D","\u897F\u5DF7\u5355\u8EAB\u697C","\u7EC7\u8865","\u8C46\u4E73\u9762\u5305","\u79EF\u6C34","\u95FB\u9752\u603B\u5728\u6211\u4EA4\u73ED\u524D\u56DE\u6765\u3002","\u65E9\u73ED\u7684\u4EBA\u90FD\u8BA4\u5F97\u8FD9\u6761\u8DEF\u3002","\u6700\u521D\u63A5\u73ED\u65F6\u6211\u7ED9\u6BCF\u4E00\u628A\u626B\u5E1A\u7CFB\u4E86\u4E0D\u540C\u989C\u8272\u7684\u7EBF\u3002"],["\u9752\u5E74 \xB7 \u70ED\u5FC3","\u4E95\u5DF7 27 \u53F7","\u4FEE\u8F66","\u8C46\u4E73\u9762\u5305","\u7206\u80CE","\u8DDF\u95FB\u9752\u4EA4\u6362\u591C\u5BB5\u3002","\u8F66\u94C3\u54CD\u4E00\u4E0B\u662F\u501F\u8FC7\uFF0C\u4E24\u4E0B\u662F\u65E9\u5B89\u3002","\u623F\u4E1C\u4E0D\u8BA9\u628A\u8F66\u63A8\u4E0A\u697C\uFF0C\u697C\u4E0B\u4FEE\u8F66\u5E08\u5085\u817E\u4E86\u4E2A\u89D2\u843D\u7ED9\u6211\u3002"],["\u9000\u4F11 \xB7 \u5065\u8C08","\u67DA\u706F\u91CC 12 \u53F7","\u517B\u82B1","\u6842\u82B1","\u95F7\u70ED","\u5E38\u548C\u6C99\u66FC\u4EA4\u6362\u8584\u8377\u679D\u3002","\u5148\u5728\u9634\u51C9\u5904\u517B\u4E0A\u4E24\u5929\uFF0C\u518D\u6652\u592A\u9633\u3002","\u90A3\u682A\u8584\u8377\u4ECE\u8001\u5BB6\u4E00\u8DEF\u642D\u706B\u8F66\u8FC7\u6765\uFF0C\u6BD4\u5B59\u5B50\u8FD8\u5927\u4E24\u5C81\u3002"]],Wa=["\u67DA\u679D","\u84DD\u7535\u8F66","\u66AE\u8272\u6865"],Ya=fi.places.map(i=>i.name);function Ti(i=x.x,e=x.z){let t=1/0,n=0;return fi.places.forEach((s,r)=>{for(let[o,a,c,l]of s.box){let h=Bt(o-i,i-c,0)**2+Bt(a+e,-e-l,0)**2;h<t&&(t=h,n=r)}}),n}function kv(){return{day:1,visitedStalls:{},plots4:{},roomId:0,weather:0,mail:[],plots:[0,0,0],watered:0,harvest:0,visits:[],decor:0,curtain:!1,light:!0,volume:[45,18,55],mute:!1,memories:mi.map(()=>({days:[],sent:[],gifts:[],done:!1,asked:!1,last:"",visits:0})),photos:[]}}var Ln=i=>mi[i].name;function Dt(i,e,t=[]){Co(i,'<div class="prose">'+e+'</div><div class="tiles">'+t.map(([n],s)=>'<button data-option="'+s+'">'+n+"</button>").join("")+"</div>"),zn.querySelectorAll("[data-option]").forEach((n,s)=>n.onclick=()=>{Ui(),t[s][1](),Rn()}),zn.scrollTop=0}function Gv(){x.day++,x.holdSeason||(x.season=[0,2,3,1][Math.floor((x.day-1)/7)%4]),lM(),mM(),x.mail.forEach(i=>{!i.reply&&i.due<=x.day&&(i.reply=!0,x.memories[i.i].sent.push(i.card),Oe(Ln(i.i)+" \u56DE\u4FE1\u4E86 \xB7 B \u67E5\u770B",6))}),x.plots=x.plots.map(i=>i>0&&(x.watered||x.weather===1)?Lt(3,i+1):i),x.watered=0,Rn()}function ms(i){for(x.time+=i;x.time>=24;)x.time-=24,Gv()}var Mr=["\u67DA\u5B50","\u65E7\u753B\u62A5","\u67DA\u5B50","\u9ED1\u80F6\u5531\u7247","\u6842\u82B1","\u65E7\u753B\u62A5","\u65E7\u753B\u62A5","\u8C46\u4E73\u9762\u5305","\u8C46\u4E73\u9762\u5305","\u6842\u82B1"];function Vv(i){Oi("chat");let e=i.id,t=Bs[e],n=x.memories[e],s=n.days.includes(x.day);i.until=xt+6,s||n.days.push(x.day);let r=n.days.length===1&&!n.last?$p[e][5]:n.done?"\u4E0A\u56DE\u4F60\u634E\u6765\u7684"+Mr[e]+"\uFF0C\u5E2E\u4E86\u6211\u5927\u5FD9\u3002"+t[6]:n.sent.length?"\u4F60\u5BC4\u7684\u300C"+n.sent.at(-1)+"\u300D\u8FD8\u5728\u684C\u4E0A\u3002"+t[7]:n.gifts.length?"\u8FD8\u8BB0\u5F97\u4F60\u9001\u7684"+n.gifts.at(-1)+"\u3002"+t[6]:n.days.length>1?t[7]:x.weather===1?"\u5C4B\u6A90\u4E0B\u8FD8\u6709\u4F4D\u7F6E\u3002"+t[6]:x.time>18?"\u8FD9\u4E48\u665A\u4E86\uFF0C\u6162\u6162\u8D70\u554A\u3002"+t[6]:t[6];n.last&&n.days.length===1&&!n.done&&!n.gifts.length&&s&&n.ties&&(r=t[5]),e===4&&n.visits>=2&&(r="\u8FD8\u662F\u5357\u98CE\u5496\u5561\uFF1F\u6211\u8BB0\u5F97\u4F60\u7684\u676F\u5B50\u3002"+r),n.news&&(r=n.news+"\u3000"+r),n.proposal&&(r=n.proposal+"\u3000"+r),n.last=cd();let o=[["\u804A\u804A\u8FD1\u51B5",()=>{n.ties=!0,Dt(Ln(e),"\u300C"+t[5]+"\u300D<br>"+["\u5DF7\u5C3E\u7684\u5899\u62C6\u4E86\uFF0C\u56DE\u5BB6\u8FD1\u4E86\u4E9B\u3002\u53EF\u6E05\u65E9\u7684\u624B\u63A8\u8F66\u58F0\u4E5F\u8FD1\u4E86\u3002","\u5370\u5237\u95F4\u79DF\u7EA6\u8981\u5230\u671F\u4E86\u3002\u6211\u4EEC\u5728\u5546\u91CF\u80FD\u4E0D\u80FD\u51E0\u5BB6\u4E00\u8D77\u7EED\u3002","\u5B69\u5B50\u653E\u5B66\u7684\u65F6\u5019\uFF0C\u6B63\u662F\u644A\u5B50\u4E0A\u6700\u5FD9\u7684\u65F6\u5019\u3002","\u642C\u8FDB\u6CB3\u8FB9\u4EE5\u540E\uFF0C\u8FD8\u662F\u8981\u8D70\u5230\u6865\u5934\u53BB\u5750\u8F66\u3002","\u770B\u89C1\u6CB3\u90A3\u8FB9\u7684\u5C0F\u5C4B\u4E86\u5417\uFF1F\u4ECE\u5BB6\u91CC\u7ED5\u8FC7\u6765\u5F97\u8FC7\u4E24\u6761\u8857\u3002","\u5B66\u6821\u79BB\u5F97\u8FD1\uFF0C\u53BB\u770B\u533B\u751F\u5C31\u8981\u8FC7\u6865\u4E86\u3002","\u9605\u8BFB\u4F1A\u6700\u8FD1\u6539\u5728\u5348\u540E\uFF0C\u9519\u5F00\u4E86\u9662\u91CC\u7EC3\u7434\u7684\u65F6\u95F4\u3002","\u540C\u4E00\u4E2A\u7AD9\u53F0\uFF0C\u6709\u4EBA\u7B49\u8F66\u4E0A\u73ED\uFF0C\u6709\u4EBA\u6536\u5DE5\u56DE\u5BB6\u3002","\u53D6\u5B8C\u8D27\u8FD8\u8981\u9001\u3002\u6700\u6015\u9047\u4E0A\u6CA1\u5199\u95E8\u724C\u7684\u5C0F\u8DEF\u3002","\u8D70\u5230\u95E8\u8BCA\u65F6\u6211\u603B\u6B47\u4E24\u6B21\uFF0C\u5E78\u597D\u6CBF\u6CB3\u7684\u51F3\u5B50\u591A\u3002"][e])}],["\u9001\u4E2A\u5C0F\u793C\u7269",()=>Za(e)]];n.done||(n.asked?x.item[Mr[e]]?o.push(["\u634E\u6765"+Mr[e],()=>{vn(Mr[e],-1),n.done=!0,x.wallet[x.id]+=18,vn("\u8857\u574A\u5370\u8BB0"),Dn("wave"),Dt("\u4E00\u679A\u624B\u523B\u5370\u8BB0","\u300C\u8C22\u8C22\uFF0C\u8DD1\u817F\u7684 18 C \u6536\u597D\u3002"+t[7]+"\u300D")}]):r+=" \u8FD8\u60F3\u6258\u4F60\u5E26\u4E00\u4EFD"+Mr[e]+"\u3002":o.push(["\u542C\u542C\u6709\u4EC0\u4E48\u80FD\u5E2E\u5FD9\u7684",()=>{n.asked=!0,Dt(Ln(e),"\u300C"+Bv[e]+"\u8DEF\u4E0A\u8981\u662F\u89C1\u5230"+Mr[e]+"\uFF0C\u80FD\u5E2E\u6211\u5E26\u4E00\u4EFD\u5417\uFF1F\u4E0D\u6025\u3002\u300D<br>\u5DF2\u8BB0\u5728 J \u624B\u8D26\u91CC\u3002")}])),Dt(Ln(e)+" \xB7 "+mi[e].job,"\u300C"+r+"\u300D",o)}function xm(i=x.id){let e=mi[i],t=e.versions[x.mask],n=Bs[i],s=x.memories[i],r=zs.find(o=>o.id===i).o.position;Dt("\u8857\u574A\u624B\u8D26 \xB7 "+e.name,"<b>"+e.job+"\u3000"+n[0]+"</b><br>"+(Ua.find(o=>o.id===t.home)?.name||n[1])+" \xB7 "+e.family+" \xB7 "+t.area+" \u33A1 \xB7 \u6708\u79DF "+t.rent+" C<br>\u6B64\u523B \xB7 "+window.journey(i,x.mask,x.time*60).label+" \xB7 "+e.routine+"<br>\u7231\u597D"+n[2]+"\uFF0C\u559C\u6B22"+n[3]+"\uFF0C\u4E0D\u559C\u6B22"+n[4]+"\u3002<br>"+(s.ties?n[5]:"\u804A\u804A\u8FD1\u51B5\uFF0C\u542C\u542C\u8857\u574A\u7684\u6545\u4E8B\u3002")+"<br>"+(i===x.id?"\u4F60\u5728\u8FD9\u91CC":Ya[Ti(r.x,r.z)]+" \xB7 "+(s.last?"\u4E0A\u6B21\u76F8\u89C1 "+s.last:"\u8FD8\u6CA1\u6253\u8FC7\u62DB\u547C"))+(s.asked?"<br>"+(s.done?"\u5DF2\u5E2E\u5FD9\u634E\u6765":"\u60F3\u8BF7\u4F60\u5E26\u6765")+" \xB7 "+Mr[i]:"")+(s.gifts.length?"<br>\u6536\u8FC7 "+s.gifts.join("\u3001"):"")+(s.sent.length?"<br>\u5DF2\u56DE\u4FE1 "+s.sent.length+" \u6B21":"")+(s.done||s.sent.length||s.days.length>1?"<p>"+n[7]+"</p>":""),[...mi.map((o,a)=>[o.name+" \xB7 "+o.job,()=>xm(a)]),["\u968F\u8EAB\u888B\u4E0E\u56DE\u4FE1",()=>Za()],["\u6807\u8BB0\u5F53\u524D\u4F4D\u7F6E \xB7 "+window.journey(i,x.mask,x.time*60).label,()=>go(e.name,r.x,r.z)],...i===x.id?[]:[["\u6362\u6210"+e.name+"\u6F2B\u6E38",()=>id(i)]]])}function Hv(){let i=Wa.filter(e=>x.item[e+"\u660E\u4FE1\u7247"]);Dt("\u5DF7\u53E3\u90AE\u7B52",i.length?"\u6311\u4E00\u5F20\u5361\u7247\uFF0C\u518D\u9009\u6536\u4EF6\u4EBA\u3002":"\u53BB 16 \u53F7\u5DE6\u8FB9\u7684\u5370\u5237\u684C\u505A\u4E00\u5F20\u5361\u7247\u3002",i.map(e=>[e,()=>Dt("\u5BC4\u51FA\u300C"+e+"\u300D","\u660E\u5929\u65E9\u6668\u6253\u5F00\u968F\u8EAB\u888B\u770B\u56DE\u4FE1\u3002",mi.flatMap((t,n)=>n===x.id?[]:[[t.name,()=>{vn(e+"\u660E\u4FE1\u7247",-1),x.mail.push({i:n,card:e,due:x.day+1}),Dn("wave"),Oe("\u5BC4\u7ED9\u4E86"+t.name+" \xB7 \u660E\u5929\u89C1")}]]))]))}function _m(){Dt("\u7A97\u8FB9\u5C0F\u5370\u574A","\u628A\u4ECA\u5929\u5370\u5728\u7EB8\u4E0A\u3002",Wa.map((i,e)=>[$f(e)+i,()=>{Oi("card"),vn(i+"\u660E\u4FE1\u7247"),Dn("work"),Oe("\u5370\u597D\u4E86 \xB7 \u5E26\u53BB\u95E8\u4E1C\u8FB9\u7684\u7EA2\u90AE\u7B52")}]))}var ah=["\u8C46\u4E73\u9762\u5305","\u5357\u98CE\u5496\u5561","\u6842\u82B1","\u67DA\u5B50","\u65E7\u753B\u62A5","\u9ED1\u80F6\u5531\u7247","\u6C64\u9762","\u82B1\u79CD","\u8239\u575E\u5957\u9910","\u8471\u6CB9\u997C","\u624B\u51B2\u5496\u5561","\u9999\u6A59\u996D\u76D2","\u67DA\u5B50\u8336","\u9999\u7682\u888B","\u6728\u68B3","\u7682\u7247","\u4E24\u5CB8\u4E4B\u95F4"];function Za(i=-1){let e=ah.filter(t=>x.item[t]).map(t=>[t+" \xD7 "+x.item[t],()=>{i>=0?(vn(t,-1),x.memories[i].gifts.push(t),Dn("wave"),Oe(Ln(i)+(Bs[i][3]===t?" \u7B11\u4E86\u8D77\u6765\uFF0C\u6B63\u662F\u6700\u559C\u6B22\u7684"+t:" \u6536\u4E0B\u4E86"+t))):[0,1,3,6,8,9,10,11,12].includes(ah.indexOf(t))?(vn(t,-1),vn("\u597D\u5473\u9053"),x.hearts[x.id].food=0,Dn("sip",3),Oe("\u6162\u6162\u4EAB\u7528\u4E86\u4E00\u4EFD"+t)):t==="\u82B1\u79CD"?Oe("\u5230\u679C\u56ED\u82B1\u5E8A\u64AD\u79CD"):ah.indexOf(t)>12?Oe(t==="\u4E24\u5CB8\u4E4B\u95F4"?"\u56DE\u5BB6\u6309 I \u9605\u8BFB\u3002":"\u53EF\u4EE5\u628A\u5B83\u4F5C\u4E3A\u4E00\u4EF6\u5C0F\u793C\u7269\u3002"):!x.inRoom||x.roomId?Oe("\u56DE 16 \u53F7\u53EF\u4EE5\u9648\u5217\u8FD9\u4EF6\u7269\u54C1"):(x.decor=ah.indexOf(t),Oe("\u6362\u597D\u4E86\u684C\u9762\u9648\u5217"))}]);Dt(i<0?"\u968F\u8EAB\u888B \xB7 \u7B2C "+x.day+" \u5929":"\u8D60\u7ED9"+Ln(i),i>=0?"\u9009\u4E00\u4EFD\u793C\u7269\u9001\u51FA\u53BB\u3002":(Object.entries(x.item).filter(([t,n])=>n).map(([t,n])=>t+" \xD7 "+n).join("\u3000")||"\u53E3\u888B\u8F7B\u8F7B\u7684\u3002")+"<p>\u70B9\u5546\u54C1\u4EAB\u7528\uFF0C\u6216\u5728\u81EA\u5DF1\u5BB6\u4E2D\u9648\u5217\u3002\u5DF2\u62CD\u7167 "+x.photos.length+" \u6B21\u3002</p>"+Object.entries(x.plots4).map(([t,n])=>'<p class="stamp">'+nd[t][0]+" \xB7 "+(n.reply||"\u660E\u5929\u518D\u6765\u770B")+"</p>").join("")+"<b>\u90AE\u518C</b>"+x.mail.slice().reverse().map(t=>'<p class="stamp">'+$f(Wa.indexOf(t.card))+t.card+" \xB7 "+Ln(t.i)+"<br>"+(t.reply?["\u7EB8\u4E0A\u7684\u53F6\u5B50\uFF0C\u6211\u62FF\u6765\u505A\u4E86\u4E66\u7B7E\u3002","\u8FD9\u8F86\u5C0F\u8F66\u8BA9\u6211\u60F3\u8D77\u6BCF\u5929\u8D76\u7684\u65E9\u73ED\u3002","\u90A3\u5929\u6865\u4E0A\u7684\u5149\uFF0C\u771F\u7684\u548C\u4F60\u5370\u7684\u4E00\u6837\u3002"][Wa.indexOf(t.card)]+Bs[t.i][7]:"\u6295\u9012\u4E2D \xB7 \u7B2C "+t.due+" \u5929\u56DE\u4FE1")+"</p>").join(""),e)}var Wv=["\u8FDB\u95E8\u662F\u8BB8\u6E14\u7684\u5957\u8272\u5370\u5237\u684C\u3002\u8FD9\u91CC\u80FD\u7761\u5230\u660E\u5929\uFF0C\u6574\u7406\u6765\u4FE1\uFF0C\u6309 I \u5E03\u7F6E\u623F\u95F4\u3002","\u97E9\u6885\u628A\u82B1\u76C6\u632A\u5230\u7A97\u65C1\uFF0C\u7ED9\u5230\u5BB6\u590D\u8BCA\u7684\u4EBA\u7559\u4E86\u8FC7\u9053\u3002","\u5C0F\u6797\u7684\u4E0A\u94FA\u4E34\u7740\u9001\u8D27\u8DEF\u7EBF\u56FE\uFF0C\u8FDB\u95E8\u8BB0\u5F97\u653E\u8F7B\u811A\u6B65\u3002","\u5468\u5C91\u628A\u4E24\u628A\u6905\u5B50\u671D\u5411\u540C\u4E00\u5F20\u5531\u7247\uFF0C\u7A97\u5916\u5C31\u662F\u6C34\u3002","\u6E05\u65E9\u9001\u6765\u7684\u8C46\u4E73\u9762\u5305\uFF0C\u53E6\u6709\u82B1\u79CD\u3001\u65E7\u753B\u62A5\u3002\u8FD9\u91CC\u4E5F\u6536\u897F\u57E0\u7684\u5305\u88F9\u3002","\u95FB\u9752\u4E0B\u591C\u73ED\u540E\u62C9\u8D77\u5E18\u5B50\uFF0C\u7167\u7247\u53EA\u80FD\u7B49\u508D\u665A\u518D\u6652\u3002","\u9646\u5C9A\u628A\u679C\u9171\u74F6\u548C\u5B69\u5B50\u7684\u753B\u6536\u5728\u540C\u4E00\u5F20\u684C\u4E0A\u3002","\u4F4F\u6237\u7B49\u5230\u66F4\u65B0\u653F\u7B56\u751F\u6548\u624D\u62FF\u5230\u8FD9\u91CC\u7684\u95E8\u5361\u3002","\u79C1\u5BB6\u5EAD\u56ED\u91CC\u7684\u7B2C\u4E8C\u95F4\u8D77\u5C45\u5BA4\uFF0C\u9002\u5408\u542C\u4E00\u6574\u9762\u5531\u7247\u3002","\u7530\u79BE\u628A\u8BD5\u505A\u70D8\u7119\u7528\u7684\u5668\u76BF\u5E26\u56DE\u4E86\u5357\u5CB8\u3002","\u5B89\u5B81\u4E00\u5BB6\u5171\u7528\u996D\u684C\uFF0C\u5403\u5B8C\u996D\u624D\u8F6E\u5230\u5C0F\u753B\u5BB6\u3002","\u9648\u8DEF\u7684\u8BFB\u7269\u6709\u51E0\u672C\u662F\u4ECE\u65E7\u4E66\u5C4B\u6362\u6765\u7684\u3002","\u6C99\u66FC\u7761\u4E0B\u94FA\uFF0C\u79BB\u660E\u65E9\u4EA4\u63A5\u7684\u8D27\u7BB1\u8FD1\u3002","\u96E8\u5929\u7EA6\u5728\u6709\u9876\u7684\u95E8\u5385\u78B0\u5934\uFF0C\u4E0D\u5FC5\u6253\u4F1E\u3002","\u9662\u91CC\u6536\u4EF6\u540E\u53EF\u4EE5\u5728\u95E8\u5385\u7B49\u90BB\u5C45\u4E00\u8D77\u4E0A\u697C\u3002","\u8349\u576A\u540E\u9762\u7684\u95E8\u5ECA\uFF0C\u662F\u5DE5\u5177\u548C\u5BA2\u4EBA\u8FDB\u5C4B\u524D\u7684\u7B2C\u4E00\u7AD9\u3002","\u7384\u5173\u5C0F\uFF0C\u9001\u6765\u7684\u7BB1\u5B50\u8981\u9760\u8FB9\u645E\u3002","\u6A71\u7A97\u91CC\u7684\u9762\u5305\u6309\u7089\u6B21\u8865\u8D27\uFF0C\u6CBF\u8857\u80FD\u671B\u89C1\u8FC7\u8DEF\u7684\u7535\u8F66\u3002","\u644A\u4E3B\u5C06\u5907\u6599\u7559\u5728\u5C4B\u91CC\uFF0C\u5916\u9762\u7684\u706F\u4E32\u5165\u591C\u624D\u597D\u770B\u3002","\u95EE\u8BCA\u53F0\u53EF\u4EE5\u9886\u53D6\u6025\u6551\u7528\u54C1\u3002","\u9986\u5185\u501F\u9605\u300A\u4E24\u5CB8\u4E4B\u95F4\u300B\uFF0C\u8FD8\u53EF\u4EE5\u5728\u5BB6\u8BFB\u3002","\u5148\u9886\u4E00\u4EF6\u5305\u88F9\uFF0C\u518D\u9001\u5230\u65E9\u5B89\u4FBF\u5229\u5E97\u3002","\u5728\u5171\u4EAB\u5DE5\u4F4D\u63A5\u534A\u5C0F\u65F6\u7684\u4E34\u5DE5\uFF0C\u7559\u610F\u65F6\u95F4\u3002","\u65E7\u7EC7\u673A\u65C1\u7684\u5DE5\u4F5C\u5BA4\u5F00\u653E\u5F81\u5370\u548C\u660E\u4FE1\u7247\u5236\u4F5C\u3002","\u65E7\u753B\u62A5\u3001\u9ED1\u80F6\u548C\u7EED\u7EA6\u7684\u6D88\u606F\u90FD\u5728\u67DC\u53F0\uFF0C\u95E8\u524D\u6709\u6362\u4E66\u7BB1\u3002","\u751F\u9C9C\u67B6\u6311\u67DA\u5B50\uFF0C\u65C1\u8FB9\u8FD8\u5907\u6709\u82B1\u79CD\u3002","\u540E\u7A97\u5C31\u662F\u4F4F\u5BB6\uFF0C\u665A\u4E9B\u65F6\u5019\u4F1A\u6536\u8D77\u673A\u5668\u3002","\u82B1\u820D\u7684\u74F6\u82B1\u548C\u79CD\u5B50\u90FD\u80FD\u5E26\u56DE\u5BB6\u3002","\u95E8\u5E18\u540E\u662F\u5355\u4EBA\u4F4D\uFF0C\u8D76\u65F6\u95F4\u5C31\u5E26\u4E00\u5757\u8471\u6CB9\u997C\u3002","\u5C0F\u96EA\u7ED9\u591C\u73ED\u5BA2\u7559\u4E86\u9760\u7A97\u7684\u8F6C\u6905\uFF0C\u6362\u9886\u5DFE\u8981\u4E00\u523B\u949F\u3002","\u96E8\u5929\u628A\u5916\u8863\u9001\u8FDB\u6EDA\u7B52\uFF0C\u7B49\u534A\u5C0F\u65F6\u518D\u53D6\u3002"];function Tf(i,e,t){return i.code+" "+e+(i.code==="B2"&&e==="\u4E1C\u57E0"?t<40?" \xB7 \u5F80\u6F6E\u95E8":" \xB7 \u5F80\u6298\u8FD4\u70B9":"")}function Xv(i,e,t){let n=kt.findIndex(a=>a[0]===i),s=$i.find(a=>a[2]===i),r=Ro[n];if(n>=0)return Wv[n]+(r?.open!=null?"\u3000\u8425\u4E1A "+r.open+"\u2013"+r.end+" \u65F6":"");if(s)return s[3]+"\u3000\u5230\u8BBF "+s[5]+"\u2013"+s[6]+" \u65F6";let o=mi.findIndex((a,c)=>Ln(c)===i);if(o>=0)return Bs[o][1]+" \xB7 "+Bs[o][2]+"\u3002\u6B63\u5728"+x.hearts[o].what+"\uFF0C\u53EA\u6807\u8BB0\u6B64\u523B\u7684\u4F4D\u7F6E\u3002";for(let a of Ji)for(let[c,l]of a.stops.entries())if(l[2]&&i===Tf(a,l[2],l[3])){if(a.code==="T1")return"\u67DA\u706F\u7EBF \xB7 "+l[2]+"\u3002"+(c===0?"\u5411\u4E1C\u53D1\u5F80\u8054\u6392\u3002":c===4?"\u6298\u8FD4\u6F6E\u95E8\u3002":"\u4E1C\u897F\u53CC\u5411\u505C\u9760\uFF0C\u5F80\u4E1C\u662F"+a.stops[c+1][2]+"\uFF0C\u5F80\u897F\u662F"+a.stops[c-1][2]+"\u3002");let h=a.stops.slice(c+1).concat(a.stops.slice(0,c)).find(u=>u[2]);return a.name+" \xB7 "+l[2]+"\uFF0C\u4E0B\u4E00\u7AD9"+h[2]+"\u3002\u5728\u7AD9\u70B9\u6309 E \u5019\u4E58\u3002"}return i.startsWith("M1")?(e<0?"\u897F\u53E3\u901A\u5411\u7AD9\u5385\u897F\u4FA7\u3002":"\u516C\u56ED\u5165\u53E3\u901A\u5411\u7AD9\u5385\u4E1C\u4FA7\u3002")+"\u5230\u7AD9\u5385\u4E2D\u90E8\u518D\u4E0B\u7AD9\u53F0\uFF0C\u4E1C\u90CA\u968F\u8F66\u6298\u8FD4\u3002":{\u6652\u84DD\u5ECA\u897F\u9636:"\u6CBF\u5761\u5411\u4E1C\u4E0A\u5230\u6652\u5E03\u67B6\uFF0C\u53EF\u6B65\u884C\u8FC7\u8857\u3002",\u6652\u84DD\u5ECA\u4E1C\u68AF:"\u4ECE\u5C0F\u5DF7\u8FD9\u4E00\u7AEF\u4E0A\u5ECA\uFF0C\u671D\u897F\u770B\u949F\u3002",\u65E7\u8F68\u9AD8\u53F0:"\u9760\u8FD1\u65E7\u4ED3\u5E93\u7684\u94C1\u8DEF\u9057\u8FF9\uFF0C\u9002\u5408\u4FEF\u77B0\u5382\u533A\u3002",\u4E95\u5DF7\u82B1\u5E8A:"\u4ECE\u5E97\u91CC\u5E26\u79CD\u5B50\u6765\uFF0C\u79CD\u4E0B\u540E\u8BB0\u5F97\u6D47\u6C34\u3002",\u7EA2\u90AE\u7B52:"\u628A\u5370\u597D\u7684\u7247\u5B50\u5BC4\u51FA\uFF0C\u9694\u65E5\u7FFB\u5F00\u968F\u8EAB\u888B\u3002",\u67DA\u5B50\u6811:"\u679D\u5934\u7684\u679C\u5B50\u6BCF\u5929\u53EA\u6458\u4E00\u9897\u3002",\u8857\u8FB9\u82B1\u644A:"\u82B1\u79CD\u5C31\u5728\u8DEF\u65C1\u7684\u5C0F\u644A\u3002",\u591C\u5E02:"\u706F\u4E0B\u8BAE\u4E8B\u7C3F Y \u8BB0\u5F55\u644A\u8D29\u548C\u697C\u4E0A\u5C45\u6C11\u7684\u5546\u91CF\u3002",\u6478\u6478\u67DA\u76AE:"\u5DF7\u53E3\u7684\u732B\u613F\u610F\u8BA9\u719F\u4EBA\u6478\u6478\u5934\u3002",\u5750\u5728\u6811\u4E0B:"\u6811\u836B\u91CC\u6709\u80FD\u6B47\u811A\u770B\u6CB3\u7684\u957F\u6905\u3002","\u897F\u57E0 \xB7 \u8239\u5DE5\u7076":"\u8FC7\u78C5\u540E\u5728\u7076\u8FB9\u542C\u6362\u73ED\u7684\u6D88\u606F\u3002"}[i]||i+"\u5165\u53E3\uFF0C\u6309 E \u524D\u5F80"+(e<0?"\u5730\u4E0B\u5355\u8F66\u5E93\u3002":"\u84C4\u6C34\u5ECA\u3002")}var ym=[[40,"pages","\u534A\u9875\u65E7\u4E66\u5C4B",9,8,9,21,pe,"\u65E7\u753B\u62A5",7,"\u8001\u4E66\u5E97\u8981\u7EED\u79DF\uFF0C\u697C\u4E0A\u4E0D\u65B9\u4FBF\u518D\u5F00\u591C\u8BFB\u3002\u4E66\u9875\u91CC\u7684\u5370\u7AE0\uFF0C\u90FD\u662F\u90BB\u5C45\u523B\u7684\u3002"],[44,"grocer","\u5317\u82D1\u751F\u9C9C\u8D85\u5E02",12,10,6,22,Kt,"\u67DA\u5B50",3,"\u665A\u73ED\u6253\u6298\u524D\u5148\u628A\u78B0\u4F24\u7684\u67DA\u5B50\u6311\u51FA\u6765\uFF0C\u7559\u4F5C\u679C\u9171\u3002"],[15,"roast","\u5357\u98CE\u5496\u5561",8,8,7,20,ie,"\u5357\u98CE\u5496\u5561",12,"\u540E\u7A97\u5BF9\u7740\u4E8C\u697C\u7684\u4F4F\u6237\uFF0C\u508D\u665A\u53EA\u7528\u624B\u6447\u78E8\u8C46\u673A\u3002"],[115,"blooms","\u82B1\u820D",9,8,9,18,lt,"\u6842\u82B1",5,"\u9000\u4E0B\u6765\u7684\u73BB\u7483\u7F50\u6D17\u5E72\u51C0\uFF0C\u63D2\u679D\u6BD4\u82B1\u74F6\u7A33\u3002"],[19,"noodle","\u4E24\u5206\u9762\u94FA",8,7.5,5,15,fn,"\u6C64\u9762",8,"\u65E9\u5E02\u6536\u644A\u524D\u591A\u716E\u4E00\u9505\u6C64\uFF0C\u7ED9\u591C\u73ED\u5DE5\u4EBA\u7559\u7740\u3002"]];ym.push([9,"barber","\u5C0F\u96EA\u7406\u53D1",8,7,8,20,lt,"\u6728\u68B3",4,"\u8F6C\u6905\u4E0B\u9762\u6709\u4E00\u9053\u78E8\u767D\u7684\u5706\uFF0C\u662F\u5C0F\u96EA\u7684\u5E08\u5085\u7559\u4E0B\u7684\u3002"],[29,"wash","\u663C\u591C\u6D17\u8863",8,7,0,24,ie,"\u7682\u7247",2,"\u6700\u540E\u4E00\u9505\u7559\u7ED9\u7801\u5934\u4E0B\u73ED\u7684\u4EBA\uFF0C\u8BA4\u51C6\u84DD\u8272\u7684\u7BEE\u5B50\u3002"]);var mh=new Map(ym.map(([i,e,t,n,s,r,o,a,c,l,h])=>[i,{id:e,name:t,w:n,d:s,open:r,end:o,accent:a,goods:c,cost:l,text:h,type:"shop"}])),Qf=[];function qv(i,e,t,n,s,r){I(i,s,e,.58,t,n,1.12,.92,.08,"wood"),r(e,t,n,.96),I(i,et,e,1.16,t,n+.14,.14,1,.055),I(i,Ce,e-.53,1.42,t,.69,.44,.26,.084),L(i,Xt,e-.53,1.44,t+.137,.53,.26,.025);for(let o of[-1,1])Z(i,q,e+.36+o*.14,1.37,t,.21,.34,.94)}function df(i,e,t,n,s){Z(i,ke,e,.49,t,.15,.91),Z(i,q,e,.94,t,1.16,.095),s(e,t,1.18,1.18);for(let r of[-1,1]){let o=e+r*.96;I(i,n,o,.47,t,.64,.15,.64,.062);for(let a of[-1,1])Z(i,pe,o,.26,t+.22*a,.09,.47);I(i,n,o+r*.28,.73,t,.11,.67,.64),Z(i,n,e+r*.25,1.12,t,.24,.24),s(o,t,.64,.65)}}function Yv(i,e,t,n,s,r){let{id:o,accent:a}=e,c=o==="grocer"?3:o==="pages"?-1.5:0,l=-n+1.96;if(qv(i,c,l,3.32,a,s),an(i,e.name,c,.78,l+.5,2.25,.48),o==="barber"||o==="wash"){let h=o==="barber";for(let u of[-1,1]){let f=Y(i,u*3.26,.075,.02,-u*Be/2);for(let d of[-1,1]){let p=d*1.24;if(h){I(f,pe,p,1.93,-.44,1.55,1.86,.15,.06,"wood"),I(f,ft,p,1.93,-.32,1.38,1.67,.09,.041,"glass"),L(f,Ue,p,1.08,-.11,1.76,.12,.71);for(let _=0;_<3;_++)Z(f,[lt,ie,St][_],p-.54+_*.26,1.28,.07,.19,.29,.78);Z(f,Ce,p,.14,1.24,.82,.22),Z(f,pe,p,.41,1.24,.21,.52),I(f,a,p,.62,1.24,.94,.28,.92,.126,"felt"),I(f,a,p,.99,1.61,.94,.86,.31,.131,"felt");for(let _ of[-1,1])I(f,ke,p+_*.47,.81,1.23,.14,.27,.86,.057);s(u*2.02,d*1.24,1.22,1.1)}else for(let _ of[0,1]){let m=.68+1.34*_;I(f,St,p,m,0,1.7,1.32,1.11,.114),I(f,ie,p+.4,m+.48,.57,.59,.17,.06),ue(f,Ce,p,m-.07,.58,.9,.9,.17,"glass"),Jt(f,ft,p,m-.07,.62,.45,.074);for(let g of[-1,1])ue(f,g>0?lt:jt,p+.12*g,m-.2,.669,.38,.24,.06)}s(3.25*u,d*1.24,1.23,1.74)}if(!h){I(f,Ue,0,.57,1.29,2.28,1.08,1.04,.11,"wood"),s(u*1.96,0,1.18,2.34);for(let d=0;d<4;d++)I(f,d%2?Xt:St,.43,1.19+d*.15,1.32,.92,.15,.76,.07,"felt");ui(f,-.51,1.11,1.31,ie)}}}else if(o==="pages"){an(i,"\u7EED\u79DF\u5546\u8BAE\u4E2D",-1.87,1.57,l+.39,1.12,.49),an(i,"\u591C\u8BFB\u6539\u671F",-3.42,2.4,-n+.37,1.06,.6);for(let h=0;h<3;h++)r(t-1,-n+.69+h*2.5,!0),Rf(i,-t+1,-.66+h*1.75,s);ui(i,-2,.15,1,a,1),L(i,12089161,.92,.103,1.6,2.77,.024,2.1,"felt"),I(i,ie,1.82,.53,1.62,1.57,.83,.89,.184),I(i,ie,1.82,1.07,1.24,1.57,.9,.3,.126),s(1.82,1.63,1.6,1.1)}else if(o==="grocer"){for(let h=0;h<4;h++)r(-4.93+1.88*h,-n+.49,!1);for(let h of[-4.55,-2.1,2.07,4.56]){I(i,pe,h,.51,1,1.49,.81,4.44,.09);for(let u=0;u<5;u++)ui(i,h,.91,-.61+.81*u,[Je,Fe,Xt,lt,Gt][u]);s(h,1,1.49,4.44)}for(let h of[-4,-2])I(i,ft,h,1.43,-n+1.8,1.81,2.7,.86,.13,"glass"),s(h,-n+1.8,1.81,.86)}else if(o==="blooms"){for(let h of[-1,1])for(let u=0;u<3;u++){let f=h*(t-.97),d=-2.1+1.89*u;Z(i,pe,f,.39,d,1.5,.69),s(f,d,1.6,1.6);for(let p=0;p<3;p++)mn(i,f+.46*ce(p*2.1),.735,d+.46*Qe(p*2.1),.69,[Ue,ie,lt][p])}for(let h=-2;h<=2;h++)zi(i,h*1.46,2.89,.6,.32);ui(i,-1.85,.08,2.52,Gt)}else if(o==="roast"){for(let h of[-1,1])df(i,h*2.02,.33,a,s);df(i,-1.81,2.65,vm,s);for(let h of[-1,1]){I(i,ke,h*2.86,1,-3.12,1.61,1.83,.91,.13),s(h*2.86,-3.12,1.61,.91);for(let u of[-1,1])Z(i,Ue,h*2.86+u*.35,2.26,-3.12,.53,.77,1.15)}Jt(i,q,2.78,2.2,1.12,.71,.045,!0);for(let h of[-1,1])at(i,pe,[2.78+h*.69,2.2,1.12],[2.78+h*.69,3.18,1.12],.04)}else{I(i,Ue,-2.19,.92,.29,.68,1.74,4.36,.08,"wood"),s(-2.19,.29,.68,4.36);for(let h=-1;h<=1;h++){let u=.36+1.43*h;Z(i,fn,-1.31,.44,u,.61,.81),s(-1.31,u,.59,.59),Z(i,St,-2.19,2,u,.37,.29,1.53),Z(i,13859625,-2.19,2.15,u,.49,.02);for(let f of[-1,1])at(i,pe,[-2.2,.01+2,u],[-2+.066*f,2.62,u],.031)}df(i,1.98,1.86,a,s);for(let h=0;h<4;h++)L(i,h%2?q:a,1.09+h*.54,2.73,-.91,.51,.84,.07,"felt")}return[c,l-.97]}var vm=13333815;function Pp(i,e,t,n,s){let r=Tr(i,(t+3)%10),o=Tr(i,(t+1)%10);$t(r,n,.09,s),$t(o,n+.74,.09,s+1.96),o.rotation.y=Be,Qf.push({k:t,s:e,host:r,client:o})}function Zv(i,e){let{item:t}=x,n=x.time>=(e.open??0)&&x.time<(e.end??24),s=[];if(n&&["barber","wash"].includes(e.id)){let r=e.id==="wash",o=r?3:8;s.push([(r?"\u6D17\u6652\u5916\u8863 \xB7 \u534A\u5C0F\u65F6":"\u6362\u9886\u5DFE \xB7 \u4E00\u523B\u949F")+" \xB7 "+o+" C",()=>{if(x.wallet[x.id]<o)return Oe("\u96F6\u94B1\u4E0D\u591F\u4E86\u3002");x.wallet[x.id]-=o,ms(r?.5:.25),r?(x.washDay=x.day,x.hearts[x.id].rest=.1,vn("\u9999\u7682\u888B")):x.ribbon=!x.ribbon,Oe(r?"\u6D17\u597D\u4E86\uFF0C\u8863\u888B\u91CC\u8FD8\u7559\u7740\u4E00\u679A\u9999\u7682\u888B\u3002":"\u4ECA\u5929\u6362\u4E2A\u6837\u5B50\u3002"),Oi("shop")}])}return e.goods&&n&&s.push(["\u8DDF\u5E97\u4E3B\u804A\u804A",()=>{x.memories[(i+3)%10].visits++,Dn("talk"),Oe(e.text,7)}],["\u6D4F\u89C8\u5F53\u65E5\u8D27\u67B6",()=>Ja(e.name,e.open,e.end,[e.goods,e.cost],...{grocer:[["\u82B1\u79CD",2],["\u8C46\u4E73\u9762\u5305",5]],pages:[["\u9ED1\u80F6\u5531\u7247",24]],blooms:[["\u82B1\u79CD",2]],noodle:[["\u8471\u6CB9\u997C",4]],roast:[["\u8C46\u4E73\u9762\u5305",5]]}[e.id]||[["\u67DA\u5B50",3]])]),["pages","print","shop"].includes(e.id)&&s.push(["\u95EE\u95EE\u8857\u574A\u8FD1\u51B5",()=>Pm({pages:0,print:1,shop:2}[e.id])]),["pages","roast","noodle"].includes(e.id)&&s.push(["\u5750\u4E0B\u6765\u6B47\u4E00\u4F1A\u513F",()=>{wM(i)}]),s}function Jv(i,e,t,n){let r={north:1,east:1,studio:2,west:1,villa:3,commons:4,court:2,strand:4,SG:4,CN:4,US:3,JP:1}[e];if(!r||bh[kt.findIndex((a,c)=>Ro[c]?.id===e)]>=0)return;let o=Y(i,t-.19,1.98,-.32,-Be/2);for(let a=0;a<r;a++){let c=Y(o,(a-(r-1)/2)*.71,a%2*.12,0);L(c,pe,0,0,0,.66,.83,.09),L(c,et,0,0,.06,.58,.74,.05),L(c,[ie,jt,Je,Gt][a],0,-.11,.097,.48,.39,.018),ue(c,Fe,.1,.16,.103,.18,.18,.023)}r===1&&po(Y(i,-t+.28,0,0,Be/2),0,2.78,0,2)}var kt=[["\u8BB8\u6E14 \xB7 16 \u53F7\u5370\u5237\u95F4",1.6,-1,1.9,2.42],["\u97E9\u6885 \xB7 12 \u53F7\u82B1\u623F",11.46,-4,3,3],["\u5C0F\u6797 \xB7 27 \u53F7\u5408\u79DF\u95F4",-33,-1.37,2.22,2.56],["\u5468\u5C91 \xB7 8 \u53F7\u542C\u6F6E\u5385",12,29.4,4.72,3.79]],di=[],Ef=[],Mm=[],Af=new Ma(16760689,6,7);function Kv(){let i=Y(Ni);for(let n of Ni.children.slice())n!==i&&i.add(n);di.push({o:i,blocks:Kp.slice(),walls:qa.slice()});for(let n=1;n<=3;n++){let[s,r,o,a,c]=kt[n],l=Y(Ni),h=Y(l),u=[],f=[],d=(_,m,g,y)=>f.push([_-g/2,m-y/2,_+g/2,m+y/2]),p=[0,7970678,4422532,9130310][n];I(h,ke,0,-.105,0,2*a+.4,.22,2*c+.4,.06);for(let _=0;_<18;_++)I(h,Ot(n===3?12749926:Ue,.93+tn(.09)),0,.01,c*((_+.5)/9-1),2*a,.083,c/9-.008,0,"wood");for(let _ of[-1,1])for(let m of[0,1]){let g=Y(l,m?_*(a+.08):0,0,m?0:_*(c+.08),m?-_*Be/2:_===1?Be:0),y=m?c:a;u.push({o:g,x:m?_:0,z:m?0:_}),I(g,m?q:n===2?11849419:16176800,0,1.65,0,y*2+.29,3.28,.158,.065,"plaster");for(let M of[.16,3.19])I(g,ke,0,M,.1,y*2+.26,.14,.105,.02,"wood");if(!m&&_===1)Ih(g,0,0,p,["","12","27","8"][n]);else if(!m||_<0){Ch(g,0,1.94,.091,y*1.18,1.89,p,2);for(let M of[-1,1])for(let S=0;S<5;S++)I(g,S%2?et:p,M*(.63*y+S*.091),1.877,.32+S%2*.05,.148,2.29,.08,.04,"felt")}else for(let M of[-1,0,1])I(g,ke,M,2,.14,.86,.96,.1,.05),I(g,St,M,2,.2,.78,.88,.06),I(g,ft,M,2,.24,.66,.68,.03),ue(g,Fe,M+.09,2.1,.27,.23,.23,.04),ue(g,Kt,M,1.81,.27,.67,.27,.048);yh(g)}I(h,p,0,.064,.226,a*1.07,.036,c*1.181,.07,"felt");for(let _ of[-1,1])for(let m=0;m<3;m++)I(h,et,0,.09,.226+_*(c*.51-m*.104),a,.016,.043,0);if(n===1){for(let _=0;_<6;_++)mn(h,-2.48+_*.968,.65,-c+.6,.66,[fn,ft,St][_%3]),I(h,pe,-2.48+_*.968,.36,-c+.6,.94,.58,.8,.043,"wood");d(0,-c+.6,5.85,.88);for(let _ of[-1,1])I(h,Ue,_*1.8,.4,.74,1.14,.69,1.46,.1,"wood"),I(h,Kt,_*1.8,.778,.74,1.117,.18,1.36,.082,"felt"),I(h,p,_*2.23,1.03,.74,.3,1.06,1.41,.12,"felt"),d(_*1.8,.74,1.23,1.48);Z(h,pe,0,.37,.39,1.22,.63,1,"wood"),d(0,.39,1.2,1.2);for(let _ of[-.33,0,.33])Z(h,St,_,.8,.39,.21,.214,.95);ue(h,ie,.1,.847,.048,.413,.36,.416),Jt(h,ie,.294,.87,.079,.118,.024)}else if(n===2){for(let m of[0,1]){let g=.56+1.31*m;I(h,ke,-1.51,g,-.68,1.236,.166,2.76,.04,"wood"),I(h,m?ft:fn,-1.51,g+.159,-.46,1.18,.21,2.18,.082,"felt"),I(h,St,-1.51,g+.187,-1.69,1,.232,.55,.09,"felt");for(let y of[-1,1])I(h,Ue,-1.51+y*.6,1.19,-.68+(m?1:-1)*1.34,.1,2.4,.1,.021)}d(-1.5,-.68,1.34,2.84);let _=Er(h);$t(_,1.636,.089,.5),d(1.63,.5,.83,2.11);for(let m=0;m<3;m++)I(h,m===2?Fe:Ue,1.52,m*.47+.307,-1.744,1,.46,.81,.04),I(h,St,1.52,m*.47+.307,-1.31,.59,.19,.05);d(1.52,-1.74,1.01,.862),Jt(h,Ce,0,2.36,-c+.4,.402,.047)}else{for(let _ of[-1,0,1])I(h,12617046,_*1.43,.434,1.49,1.45,.736,1.374,.146,"felt"),I(h,et,_*1.43,1,2,1.43,1.04,.448,.167,"felt"),I(h,p,_*1.43,.97,1.61,.71,.65,.26,.12,"felt").rotation.z=_*.34;d(0,1.5,4.48,1.51);for(let _ of[-1,1]){I(h,Ce,_*2,1,-c+.65,.87,1.9,.84,.062);for(let m of[.65,1.38])Z(h,ke,_*2,m,-c+1.083,.56,.09).rotation.x=Be/2,ue(h,Ce,_*2,m,-c+1.15,.33,.33,.077)}I(h,pe,0,.546,-c+.684,3.22,1.06,.85,.074,"wood"),d(0,-c+.684,5,.94),Z(h,Ce,0,1.108,-c+.684,.743,.052),Z(h,Fe,0,1.145,-c+.684,.22,.036);for(let _=0;_<17;_++)I(h,pn([lt,q,Xt,jt]),-1.41+.049*_,1.41,-c+.564,.044,.67,.55,0);for(let _ of[-1,1])mn(h,_*3.56,.09,-2,1.38)}yh(h),di.push({o:l,blocks:f,walls:u}),Bn(r,o,"\u62DC\u8BBF "+s,()=>bo(!0,n),2.08)}Ni.add(Af),$t(Af,0,2.58,-.5);let e=Y(i,1.58,1.268,1.482);for(let n of[2,4,5]){let s=Y(e);if(Ef.push([n,s]),n===2)mn(s,0,0,0,.357);else if(n===4)for(let r=0;r<4;r++)I(s,r%2?lt:q,0,r*.049,0,.35,.046,.386);else Z(s,Ce,0,.045,0,.379,.07),Z(s,Je,0,.086,0,.113,.026)}for(let n=0;n<5;n++){let s=Y(i,-1.54+n*.49,1.018,-2.211);I(s,St,0,0,0,.414,.289,.02),ue(s,[ie,lt,Ue][n%3],0,0,.022,.193,.19,.024),Ef.push([-n-1,s])}let t=Y(sn,-145,.099+gn(-145,-50),-50);I(t,pe,0,.1,0,3.08,.18,1.16,.061,"wood"),I(t,ke,0,.188,0,2.93,.06,1.042,.025),Zt(-145,-50,3.08,1.16);for(let n of[-1,0,1]){let s=Y(t,n,.2,0);Mm.push(s);for(let r=0;r<5;r++){let o=tn(.32),a=tn(.31);Z(s,Gt,o,.27,a,.04,.55);for(let c=0;c<6;c++)ue(s,n===0?lt:Fe,o+.11*Qe(c*Be/3),.54+.11*ce(c*Be/3),a,.181,.16,.11);ue(s,St,o,.54,a+.05,.134)}}Bn(-145,-50,"\u7167\u6599\u82B1\u5E8A",$v,2.11),Bn(-145,-55,"\u6458\u4E00\u679A\u67DA\u5B50",()=>{if(x.harvest===x.day)return Oe("\u4ECA\u5929\u7559\u4E9B\u7ED9\u522B\u4EBA\u5427");x.harvest=x.day,vn("\u67DA\u5B50"),Dn("work"),Oe("\u4E00\u679A\u67DA\u5B50 \xB7 \u53EF\u4EE5\u9001\u7ED9\u9646\u5C9A")},1.37)}function jv(){di[x.roomId]||rM(x.roomId),di.forEach((i,e)=>i&&(i.o.visible=e===x.roomId)),qa=di[x.roomId].walls,x.inRoom&&mo(x.roomId)}function $v(){let i=x.plots.filter(Boolean).length;Dt("\u679C\u56ED \xB7 \u82B1\u5E8A",i+" / 3 \u5DF2\u79CD\u4E0B \xB7 "+(x.watered?"\u6D47\u8FC7\u6C34\u4E86":"\u6D47\u6C34\u6216\u4E0B\u96E8\u540E\uFF0C\u9694\u5929\u957F\u9AD8\u3002\u4E24\u665A\u540E\u53EF\u6536\u83B7\u3002"),[["\u79CD\u4E00\u682A",()=>{if(i===3||!x.item.\u82B1\u79CD)return Oe("\u9700\u8981\u7A7A\u4F4D\u4E0E\u82B1\u79CD \xB7 \u53BB\u4FBF\u5229\u5E97\u770B\u770B");x.plots[x.plots.indexOf(0)]=1,vn("\u82B1\u79CD",-1),Dn("work")}],["\u6D47\u6C34",()=>{x.watered=1,Dn("work"),Oe("\u571F\u58E4\u6E7F\u6DA6\u4E86")}],["\u6458\u6842\u82B1",()=>{let e=x.plots.indexOf(3);if(e<0)return Oe("\u518D\u7B49\u51E0\u5929");vn("\u6842\u82B1"),x.plots[e]=0,Oe("\u6536\u83B7\u4E86\u6842\u82B1")}]])}function Qv(){let i=x.roomId;if(!x.inRoom){Mm.forEach((e,t)=>{e.visible=!!x.plots[t],e.scale.setScalar(x.plots[t]/3)});return}for(let e of Qf)e.k===i&&(e.host.visible=!e.s.goods||x.time>=e.s.open&&x.time<e.s.end,e.client.visible=e.host.visible&&qn(e.client.position)>1.05,e.host.act(xt,0,.033,ce(xt)>0?"work":"talk"),e.client.act(xt,0,.033,ce(xt)>0?"talk":"shop"));Ef.forEach(([e,t])=>t.visible=e<0?x.mail.filter(n=>n.reply).length>=-e:x.decor===e),Wf.forEach((e,t)=>{e.scale.x=x.curtain?2.39:1,e.position.x=-.5+(t?1:-1)*(x.curtain?.53:.903)}),Af.intensity=x.light?5:0}function Sm(){if(x.roomId>=4)return oM(x.roomId);let i=x.roomId;Dt(kt[i][0],["\u4E24\u53EA\u676F\u5B50\uFF0C\u7559\u7ED9\u4E0D\u540C\u7684\u4E0B\u73ED\u65F6\u95F4\u3002","\u8584\u8377\u679D\u4E0B\u538B\u7740\u590D\u8BCA\u8F66\u7968\uFF0C\u8336\u76CF\u8FD8\u6E29\u7740\u3002","\u4E0A\u94FA\u7684\u591C\u73ED\u8868\u65C1\u8D34\u7740\u4E00\u5F20\u624B\u7ED8\u7684\u9001\u4EF6\u5730\u56FE\u3002","\u9ED1\u80F6\u5531\u7247\u80CC\u540E\u5199\u7740\u7B2C\u4E00\u6B21\u5728\u5408\u79DF\u5C4B\u542C\u6B4C\u7684\u65E5\u671F\u3002"][i],[[x.light?"\u5173\u706F":"\u5F00\u706F",()=>{x.light=!x.light}],...i?[]:[[x.curtain?"\u62C9\u5F00\u7A97\u5E18":"\u5408\u4E0A\u7A97\u5E18",()=>{x.curtain=!x.curtain}],["\u6574\u7406\u9648\u5217",()=>Za()],["\u6536\u8D77\u9648\u5217",()=>x.decor=0],["\u7761\u5230\u660E\u65E9",bm],["\u6362\u4E00\u4EF6\u5916\u5957",()=>{x.coat=((x.coat||0)+1)%4,id(x.id)}]],["\u89C2\u5BDF\u65E7\u7269",()=>Dt("\u7269\u4EF6\u80CC\u9762",Bs[[1,9,8,3][i]][7])]])}function bm(){ms(31-x.time),ti=!0,Oe("\u7B2C "+x.day+" \u5929 \xB7 \u65E9\u5B89\uFF01\u6309 B \u67E5\u4FE1")}function Ja(i,e,t,...n){if(x.time<e||x.time>=t)return Oe(i+" \xB7 "+e+" \u81F3 "+t+" \u70B9\u8425\u4E1A");Dt(i,e+" \u2014 "+t+" \u65F6\u8425\u4E1A \xB7 \u4F59\u989D "+x.wallet[x.id]+" C",n.map(([s,r])=>[s+" \xB7 "+r+" C",()=>sd(s,r,e,t)]))}var bh=[1,9,8,3,-1,0,2,-1,3,4,5,6,7],ed=["\u67DA\u6728\u77EE\u51F3","\u6761\u7EB9\u706F\u51E0","\u8584\u8377\u76C6\u67B6","\u4FE1\u7B3A\u5C0F\u67DC"],wm=["\u5957\u8272\u8BD5\u6837","\u590D\u8BCA \xB7 \u5468\u4E09","\u9001\u8D27\u987A\u5E8F","\u6D77\u8FB9\u5F55\u97F3","","\u591C\u73ED\u6697\u623F","\u67DA\u5B50\u9171\u914D\u65B9","\u65B0\u5BB6\u94A5\u5319","\u6F6E\u6C50\u624B\u8BB0","\u7B2C\u4E00\u7089","\u4ECA\u5929\u8F6E\u6211\u6D17\u7897","\u56FE\u4E66\u5F52\u8FD8\u65E5","\u4EA4\u63A5\u672C"],Tm=[ie,lt,Kt,jt,fn,6518931,14652228,Xt,5727833,10708808,14785392,5473666,4284797];function td(i){return x.flat5[i]??={wall:0,floor:0,stuff:[null,null,null,null]}}function eM(i,e){let t=[fn,Fe,Kt,jt][e];for(let n of[-1,1])for(let s of[-1,1])Z(i,pe,.206*n,.197,.168*s,.072,.39,.87);if(I(i,Ue,0,.394,0,.575,.102,.484,.047,"wood"),!e)I(i,fn,0,.471,0,.557,.086,.451,.04,"felt"),I(i,pe,0,.653,-.217,.52,.36,.068,.033,"wood");else if(e===1)Z(i,ie,0,.55,0,.23,.22,.59),Z(i,pe,0,.745,0,.054,.29),Z(i,Fe,0,.896,0,.487,.33,.64,"felt"),Jt(i,q,0,.78,0,.215,.023,!0);else if(e===2)mn(i,0,.45,0,.49);else{I(i,t,0,.648,0,.55,.45,.421,.044);for(let n of[-1,1])L(i,St,0,.65+n*.105,.21,.47,.17,.04),ue(i,pe,0,.65+n*.105,.244,.07,.07,.056);L(i,q,.04,.89,.05,.26,.027,.18).rotation.y=.31}}function mo(i){if(bh[i]==null||i===4)return;let e=di[i],t=td(i),{o:n,walls:s}=e,[,,,r,o]=kt[i],a=Tm[i];if(!e.props5){e.panel5=[],e.rugs5=[];let c=Y(n),l=i===0?.92:Lt(1.4,r*.56);for(let f=-3;f<=3;f++){let d=L(c,f%2?a:q,f*l*.193,.108,o*.41,.18*l,.011,.043);d.rotation.y=f%2?.4:-.4}let h=s.find(f=>f.x===1).o,u=Y(h,i<4?-o*.64:0,1.86,.221);I(u,ke,0,0,0,1.04,1.25,.077,.033,"wood"),I(u,Ue,0,0,.046,.96,1.16,.046,.02),an(u,wm[i],0,.404,.101,.92,.236);for(let f of[-1,1]){let d=Y(u,f*.204,-.08,.104);d.rotation.z=f*(.056+i*.013),L(d,St,0,0,0,.36,.51,.03),L(d,f===1?a:ft,0,.037,.021,.29,.33,.021),ue(d,Fe,f*.054,.09,.039,.112,.098,.017),ue(d,fn,0,.222,.046,.052,.052,.043)}if(nn(u),i>=5){if(i===5||i===12){let d=Y(c,-r+1.72,0,-o+1.56);for(let p=-1;p<=1;p++)L(d,i===5?ie:fn,0,1.12,p*.68,.091,1.76,.674,"felt"),L(d,q,.051,1.84,p*.68,.013,.088,.675);L(d,pe,0,2.11,0,.123,.126,2.28),di[i].blocks.push([-r+1.62,-o+.46,-r+1.83,-o+2.66])}if([6,8,9,10,11].includes(i)){let d=Y(c,-r+.75,0,o-.97,-.13);if(i===6||i===9)for(let p=0;p<3;p++)wr(d,.41,.09+p*.48,-.82,1+p%2);else if(i===10){for(let p of[-1,1])at(d,pe,[.42+p*.64,.09,-.94],[.42,2.55,-1.24],.11);I(d,q,.42,1.54,-.97,1.44,1.46,.087);for(let p=-1;p<=1;p++)ue(d,p?Kt:lt,.42+p*.37,1.38+.21*p,-.902,.43,.57,.056);ue(d,Fe,.09,1.89,-.894,.259,.259,.061)}else if(i===11){for(let p=0;p<4;p++)I(d,p%2?Ue:ie,.47,.3+.54*p,-.79,1.31,.5,.82,.076);for(let p=0;p<4;p++)L(d,St,.47,.3+.54*p,-.36,.29,.11,.05)}else Z(d,pe,.51,.79,-.77,.12,1.51),Z(d,q,.51,.157,-.77,.59,.15),Z(d,Fe,.51,1.81,-.77,1.01,.73,.42,"felt");di[i].blocks.push([-r+.6,o-2.39,-r+2.13,o-1.19])}let f=Y(c,r-.8,.821,0);if([6,9,12].includes(i))for(let d=-1;d<=1;d++)Z(f,[lt,q,ie][d+1],d*.252,.19,0,.224,.38),Z(f,Ue,d*.252,.39,0,.24,.068);else if([8,11].includes(i))for(let d=0;d<5;d++)I(f,d%2?q:a,0,.043+d*.086,0,.57,.08,.39,.019).rotation.y=.087*d;else if(i===10)for(let d=-2;d<=2;d++)Z(f,[ft,lt,Ue,Fe,ie][d+2],d*.122,.142,0,.085,.285);else I(f,Ce,0,.17,0,.57,.35,.22,.049),Jt(f,q,0,.187,.144,.128,.021),Z(f,lt,.146,.363,0,.078,.037)}nn(c);for(let f of s){if(f.z===1)continue;let d=f.x?o:r;for(let[p,_]of[a,12744028,5867395,13608537].entries()){let m=Y(f.o);L(m,_,0,.59,.106,d*2,.793,.022,"wood"),L(m,pe,0,1,.137,d*2,.066,.069,"wood");for(let g=-d+.29;g<d;g+=.55)L(m,_,g,.599,.145,.045,.754,.047);nn(m),e.panel5.push([m,p])}}for(let f of[9459267,13482893,7965824]){let d=Y(n);for(let p=0;p<16;p++)L(d,Ot(f,p%2?.97:1),0,.069,((p+.5)/8-1)*o,r*2,.014,o/8-.011,"wood");nn(d),e.rugs5.push(d)}e.props5=ed.map((f,d)=>{let p=Y(n);return eM(p,d),nn(p),p})}for(let[c,l]of e.panel5)c.visible=t.wall===l;e.rugs5.forEach((c,l)=>c.visible=t.floor===l+1),e.props5.forEach((c,l)=>{let h=t.stuff[l];c.visible=!!h,h&&($t(c,h.x,.085,h.z),c.rotation.y=h.r*Be/2)})}function Em(i,e,t,n,s=-1){let r=x.flat5[i];return r?r.stuff.some((o,a)=>a!==s&&o&&ae(e-o.x)<.303+n&&ae(t-o.z)<.303+n)||!!(r.guest&&gt(e-r.guest.x,t-r.guest.z)<n+.26):!1}function Am(i,e){let[,,,t,n]=kt[i],s=[];for(let r=-Math.floor(n/.4);r<=Math.floor(n/.4);r++)for(let o=-Math.floor(t/.4);o<=Math.floor(t/.4);o++){let a=o*.4,c=r*.4;ae(a)>t-.4||ae(c)>n-.4||ae(a)<.72&&c>n-1.66||gt(x.x-a,x.z-c)<.82||Em(i,a,c,.36,e)||di[i].blocks.some(([l,h,u,f])=>a>l-.34&&a<u+.34&&c>h-.34&&c<f+.34)||s.push({x:a,z:c,r:0})}return s}function tM(i){let e=x.roomId,t=td(e),[,,,n,s]=kt[e],r=t.stuff[i],o=Am(e,i),a='<svg style="display:block;width:100%;height:38vh" viewBox="'+[-n,-s,n*2,s*2].join(" ")+'"><rect x="'+-n+'" y="'+-s+'" width="'+2*n+'" height="'+2*s+'" fill="#ddbb8d"/>';for(let[c,l,h,u]of di[e].blocks)a+='<rect fill="#926556" x="'+c+'" y="'+l+'" width="'+(h-c)+'" height="'+(u-l)+'"/>';for(let[c,l]of t.stuff.entries())l&&(a+='<circle cx="'+l.x+'" cy="'+l.z+'" r=".29" fill="'+(i===c?"#b65232":"#446857")+'"/>');a+='<circle cx="'+x.x+'" cy="'+x.z+'" r=".23" fill="#ffe393"/>',o.forEach(({x:c,z:l},h)=>a+='<circle data-spot="'+h+'" style="cursor:pointer" fill="#fffae2" cx="'+c+'" cy="'+l+'" r=".156"/>'),Dt(ed[i],"\u4E0B\u65B9\u662F\u95E8\u3002\u9EC4\u8272\u662F\u4F60\uFF0C\u767D\u70B9\u53EF\u653E\u7F6E\uFF0C\u7EA2\u8272\u4E3A\u5F53\u524D\u7269\u4EF6\u3002"+a+"</svg>",[...r?[["\u65CB\u8F6C 90\xB0",()=>{r.r=(r.r+1)%4,mo(e)}],["\u6536\u8FDB\u67DC\u5B50",()=>{t.stuff[i]=null,mo(e)}]]:[],["\u5176\u4ED6\u7269\u4EF6",Rm]]),zn.querySelectorAll("[data-spot]").forEach(c=>c.onclick=()=>{t.stuff[i]={...o[c.dataset.spot],r:r?.r||0},mo(e),Ui(),Rn()})}var li;function nM(){let i=x.inRoom&&x.flat5[x.roomId]?.guest;if(li&&(li.visible=!1),!!i){if(i.day!==x.day||i.until<x.time){delete x.flat5[x.roomId].guest;return}(!li||li.person!==i.id)&&(li?.removeFromParent(),li=Tr(Ni,i.id),Ph(li),li.person=i.id),li.visible=!0,$t(li,i.x,.081,i.z),li.rotation.y=Si(x.x-i.x,x.z-i.z),li.act(xt,0,.033,"talk")}}function Rm(){let i=x.roomId;if(!x.inRoom||bh[i]==null||i===4)return Oe("\u5230\u4F4F\u5B85\u91CC\u518D\u6309 I\u3002");if(bh[i]!==x.id&&i!==0)return Dt(kt[i][0],wm[i]+" \xB7 \u62DC\u8BBF\u65F6\u8BF7\u4FDD\u7559\u539F\u6837\u3002");pi&&rd();let e=td(i);Dt("\u5B89\u987F\u4E0B\u6765","\u6BCF\u4E00\u4EF6\u90FD\u53EF\u4EE5\u632A\u52A8\u3001\u8F6C\u5411\u6216\u6536\u8D77\u3002\u66F4\u6362\u5899\u88D9\u65F6\u4FDD\u7559\u539F\u6709\u7A97\u6846\u3002",[...ed.map((t,n)=>[(e.stuff[n]?"\u632A\u52A8 ":"\u6446\u653E ")+t,()=>tM(n)]),["\u66F4\u6362\u5899\u88D9",()=>{e.wall=(e.wall+1)%4,mo(i)}],["\u66F4\u6362\u5730\u677F",()=>{e.floor=(e.floor+1)%4,mo(i)}],["\u716E\u67DA\u5B50\u8336",()=>{if(!x.item.\u67DA\u5B50)return Oe("\u9700\u8981\u4E00\u9897\u67DA\u5B50\u3002");vn("\u67DA\u5B50",-1),vn("\u67DA\u5B50\u8336"),ms(.25),Dn("sip"),Oe("\u7559\u4E86\u4E00\u676F\u8336\u3002")}],["\u8BFB\u4E00\u4F1A\u513F",()=>{let t=["\u65E7\u753B\u62A5","\u4E24\u5CB8\u4E4B\u95F4"].find(n=>x.item[n]);if(!t)return Oe("\u5E26\u4E00\u672C\u9986\u85CF\u6216\u65E7\u753B\u62A5\u56DE\u6765\u5427\u3002");ms(.25),Dn("read",8),Oe(t+" \xB7 "+Bs[x.id][7],7)}],[e.guest?"\u9001\u5BA2":"\u8BF7\u670B\u53CB\u559D\u8336",()=>{if(e.guest){delete e.guest;return}let t=x.memories.flatMap((n,s)=>s!==x.id&&n.days.length?[[Ln(s),()=>{let r=Am(i,-1).sort((o,a)=>gt(o.x,o.z)-gt(a.x,a.z))[0];if(!r)return Oe("\u7ED9\u670B\u53CB\u7559\u70B9\u7A7A\u4F4D\u3002");e.guest={...r,id:s,day:x.day,until:x.time+1},n.visits++,Oe(Ln(s)+" \xB7 "+Bs[s][6],6)}]]:[]);Dt("\u6765\u5750\u4E00\u5C0F\u65F6",t.length?"\u670B\u53CB\u6765\u5750\u4E00\u5C0F\u65F6\uFF0C\u6700\u665A\u5230\u5348\u591C\u3002":"\u5148\u51FA\u95E8\u804A\u804A\uFF0C\u8BA4\u8BC6\u4E00\u4F4D\u90BB\u5C45\u3002",t)}]])}function iM(){if(!Rn())return;let i=[];for(let e of[1,2]){let t=Va+"."+e,n=localStorage.getItem(t),s=n&&JSON.parse(n);i.push(["\u53E6\u5B58 "+e+(s?" \xB7 \u8986\u76D6\u65E7\u8BB0\u5F55":""),()=>{let r=()=>{try{localStorage.setItem(t,localStorage.getItem(Va)),Oe("\u5DF2\u4FDD\u5B58\u5230 "+e)}catch{Oe("\u5B58\u50A8\u4E0D\u8DB3\u3002")}};s?Dt("\u8986\u76D6\u7B2C "+e+" \u4EFD\u8BB0\u5F55\uFF1F","\u6B64\u64CD\u4F5C\u65E0\u6CD5\u64A4\u9500\u3002",[["\u786E\u8BA4\u8986\u76D6",r]]):r()}]),s&&i.push(["\u8BFB\u53D6 "+e+" \xB7 "+Ln(s.id)+" \u7B2C"+s.day+"\u5929",()=>Dt("\u56DE\u5230\u8FD9\u4E00\u5929\uFF1F","\u4F1A\u66FF\u6362\u5F53\u524D\u7684\u81EA\u52A8\u8FDB\u5EA6\u3002",[["\u786E\u8BA4\u56DE\u8BFB",()=>{localStorage.setItem(Va,n),Um=!0,location.reload()}]])])}Dt("\u5B58\u6863\u62BD\u5C49","\u6B64\u6D4F\u89C8\u5668\u4E0E\u5730\u5740\u4E0B\u6709\u4E00\u4E2A\u81EA\u52A8\u8FDB\u5EA6\u3001\u4E24\u4EFD\u624B\u52A8\u8BB0\u5F55\u3002\u5EFA\u8BAE\u4E0B\u8F66\u540E\u4FDD\u5B58\u3002",i)}var Ro=[null,null,null,null];function sM(){for(let[i,e]of["lane","floral","guest","music"].entries()){let t=vo.get(e);kt[i][1]=t.dx,kt[i][2]=t.dz}tv(),Kv(),di.forEach(({o:i},e)=>{let t=Y(i);pm(e,t,kt[e][3],kt[e][4]),nn(t)});for(let i of[...Ua.slice(1),...mh.values()]){let e=vo.get(i.id),t=kt.length;kt.push([i.name,e.dx,e.dz,i.w/2,i.d/2]),Ro.push(i),di.push(null),Bn(e.dx,e.dz,"\u8FDB\u5165 "+i.name,()=>bo(!0,t),2.21)}Bn(-145,-22.26,"\u8D70\u8FDB 16 \u53F7",()=>bo(!0),1.91)}function rM(i){let e=Ro[i],[t,,,n,s]=kt[i],r=Y(Ni),o=Y(r),a=[],c=[],l=e.accent||[ft,Je,Kt,jt,Ue][i%5];function h(d,p,_,m){a.push([d-_/2,p-m/2,d+_/2,p+m/2])}let u=e.type!=="flat"&&e.type!=="salon";I(o,pe,0,-.14,0,n*2+.41,.34,s*2+.41,.12);for(let d=0;d<18;d++)L(o,u?et:e.tatami?13745528:Ue,0,.046,(d+.5)*s/9-s,n*2,.043,s/9-.018,u?"paving":"wood");for(let d=0;d<4;d++){let p=d*Be/2,_=d%2?n:s,m=d%2?s:n,g=Y(r,-ce(p)*(_+.09),0,-Qe(p)*(_+.09),p);c.push({o:g,x:-ce(p),z:-Qe(p)}),I(g,d===0?Ot(l,.96):q,0,1.68,0,2*m+.27,3.38,.187,.078,"plaster");for(let y of[.21,3.22])L(g,pe,0,y,.13,m*2,.18,.16,"wood");d===2?Ih(g,0,.14,l,"\u51FA"):d!==3?Ch(g,0,1.97,.22,m*1.19,1.77,l,2):i>12&&an(g,e.name,0,2.26,.27,m*1.51,.76),nn(g)}function f(d,p,_){I(o,ke,d,1.21,p,1.71,2.34,.58,.063,"wood"),h(d,p,1.75,.7);for(let m=0;m<4;m++){let g=.29+m*.55;L(o,Ue,d,g,p+.15,1.72,.084,.57,"wood");for(let y=-3;y<=3;y++){let M=pn([lt,q,ie,Xt,Fe]);_?L(o,M,d+y*.219,g+.19,p+.23,.184,.3+Pn()*.16,.36):Z(o,M,d+y*.22,g+.23,p+.23,.187,.39,.74)}}}if(i>=24){let[d,p]=Yv(o,e,n,s,h,f);Pp(r,e,i,d,p),h(d,p,.55,.51)}else if(u){let d=e.id==="cargo",p=e.goods,_=e.id==="office",m=e.id==="library";I(o,l,0,.62,-1.21,n*1.26,1.13,1.05,.12,"wood"),h(0,-1.21,n*1.28,1.11),I(o,q,0,1.21,-1.21,n*1.31,.13,1.11),an(o,e.name,0,.75,-.63,n*1.14,.54);for(let g of[-1,1]){if(d){for(let y=0;y<3;y++)I(o,Ue,g*(n-1),.57+y,0,1.32,.94,1.63),L(o,q,g*(n-1),.57+y,.81,.18,.94,.062);h(g*(n-1),0,1.32,1.63)}else f(g*(n-1.03),-s+.61,m||_||e.id==="print");if(p)for(let y=1;y<=5;y++)ue(o,y%2?Ue:et,y*g*.31,1.45,-1.13,.34,.31,.48);else _||e.id==="print"?(I(o,Ce,g*1.34,1.72,-1.36,1.25,.87,.173),L(o,ft,g*1.34,1.75,-1.27,1.18,.69,.03)):e.id==="clinic"&&(I(o,q,g*2.91,.66,.72,1.11,1.17,2.65,.13),I(o,Xt,g*2.91,1.23,.84,1.11,.16,1.71),h(g*2.91,.72,1.11,2.65))}(m||p)&&(Z(o,pe,n-1.12,.5,1.34,1.46,.86),h(n-1.12,1.34,1.47,1.47)),Pp(r,e,i,0,-2.18),h(0,-2.18,.5,.5)}else{let d=e.double?2.02:1.34,p=-n+d/2+.28,_=-s+1.83;if(e.type==="salon"||e.id==="US")I(o,l,p,.48,_,1.36,.88,2.81,.28,"felt"),I(o,l,p-.51,.94,_,.48,1.02,2.72,.19),h(p,_,1.47,2.81);else{for(let g=0;g<=(e.bunk?1:0);g++){let y=(e.tatami?.18:.43)+g*1.34;I(o,ke,p,y,_,d,.21,2.63,.088,"wood"),I(o,l,p,y+.21,_+.12,d,.29,2.23,.14,"felt"),I(o,St,p,y+.23,_-.92,d*.83,.22,.59,.11)}if(e.bunk)for(let g of[-1,1])for(let y of[-1,1])Z(o,pe,p+g*d*.49,1,_+y*1.27,.11,2.1);h(p,_,d,2.66)}n>2.4&&f(n-1.16,-s+.61,e.books||e.id==="court");let m=e.tatami?.34:.74;I(o,pe,n-.79,m,.01,1.22,.143,1.84,.086,"wood"),h(n-.79,0,1.22,1.84);for(let g of[-1,1])L(o,pe,n-.79,m/2,g*.74,.91,m,.11),Z(o,St,n-.77,m+.21,g*.41,.26,.25);L(o,l,0,.08,s*.42,1.53,.02,1.12,"felt"),e.id==="strand"&&Z(o,ie,n-.56,m+.42,0,.42,.72,.79)}mn(o,-n+.55,.09,s-.66,.87),i<24&&dM(o,e,n,s,l,h),Jv(o,e.id,n,s),pm(i,o,n,s),zi(o,0,2.91,-.68,.51),nn(o),di[i]={o:r,walls:c,blocks:a}}function oM(i){let e=Ro[i],t=[];e.goods&&t.push(["\u4E70 "+e.goods+" \xB7 "+e.cost+" C",()=>sd(e.goods,e.cost,e.open,e.end)]),e.id==="shop"&&(t.push(["\u5E97\u91CC\u7684\u5176\u4ED6\u4E1C\u897F",()=>Ja("\u65E9\u5B89\u4FBF\u5229\u5E97",5,23,["\u82B1\u79CD",2],["\u65E7\u753B\u62A5",7])]),x.item.\u5305\u88F9&&t.push(["\u4EA4\u5305\u88F9 +18 C",()=>{x.wallet[x.id]+=18,vn("\u5305\u88F9",-1),Oe("\u5DF2\u7B7E\u6536 \xB7 18 C")}])),e.action&&t.push([e.action,()=>{if(e.id==="cargo"){x.item.\u5305\u88F9=1;let r=vo.get("shop");go("\u65E9\u5B89\u4FBF\u5229\u5E97",r.dx,r.dz)}e.id==="office"&&(ms(.5),x.wallet[x.id]+=14);let s={library:"\u4E24\u5CB8\u4E4B\u95F4",clinic:"\u968F\u8EAB\u6025\u6551\u5305",print:"\u5CB8\u7EBF\u660E\u4FE1\u7247"}[e.id];s&&vn(s),Oe(s||e.action),Dn("work")}]),e.id==="print"&&t.push(["\u53C2\u52A0\u5F81\u5370",zv],["\u5370\u660E\u4FE1\u7247",_m]),t.length||t.push(["\u5750\u4E0B\u6765\u6B47\u4E00\u4F1A\u513F",()=>{Dn("sit",3),ms(.25)}]);let n=e.goods&&(x.time<e.open||x.time>=e.end);Dt(e.name,(e.goods?(n?"\u5DF2\u6253\u70CA \xB7 ":"\u8425\u4E1A\u4E2D \xB7 ")+e.open+"\u2013"+e.end+" \u65F6<p>":"")+e.text.replace("\u6309 P","\u6309 U"),(n?[]:t).concat(Zv(i,e)))}var pf="",Cm=new oi(320,192),aM=new ss({map:Cm.texture});function Im(){if(!x.inRoom){pf="";return}let i=x.roomId,e=[i,Math.floor(x.time),x.weather].join("/");if(e===pf)return;pf=e;let[,t,n,s]=kt[i],r=Os.find(c=>c.dx===t&&c.dz===n);if(!r)return;let o=qa.find(c=>c.z<-.9).o;if(!o.userData.pane){let c=i===0?1.61:1.16*s-.14;ot(o,Rh,aM,i===0?-.499:0,i===0?1.97:1.95,i===0?.367:i<4?.305:.43,c,i===0?1.32:1.68,1);for(let l of[-1,1])L(o,q,(i===0?-.499:0)+c*.25*l,1.95,i===0?.385:i<4?.322:.45,.05,1.48,.04);o.userData.pane=!0}let a=new Vn(67,5/3,.12,106);$t(a,t,gn(t,n)+2.1,n),a.lookAt(t+ce(r.rot)*6,gn(t,n)+1.68,n+Qe(r.rot)*6),sn.visible=!0,Ni.visible=!1,cm(t,n,2,0,!0),ei.setRenderTarget(Cm),ei.render(dn,a),ei.setRenderTarget(null),Ni.visible=!0,sn.visible=!1,ti=!0}var nd=[["\u534A\u9875\u706F\u706B",6,"\u9694\u58C1\u8981\u65E9\u7761\uFF0C\u591C\u8BFB\u7684\u4EBA\u5374\u53EA\u6709\u4E0B\u73ED\u540E\u624D\u6709\u7A7A\u3002\u65E7\u4E66\u5C4B\u6700\u540E\u8FD9\u4EFD\u79DF\u7EA6\uFF0C\u600E\u4E48\u7EED\uFF1F",["\u5408\u5F00\u65E9\u8BFB\u684C","\u79FB\u5230\u5DF7\u53E3\u81EA\u53D6"],["\u65E9\u4E0A\u516D\u65F6\u6211\u6765\u5F00\u95E8\u3002\u4E66\u684C\u591A\u4E86\u4E00\u5F20\uFF0C\u591C\u91CC\u5012\u80FD\u65E9\u70B9\u628A\u706F\u5173\u4E86\u3002","\u81EA\u53D6\u7BEE\u9489\u597D\u4E86\u3002\u98CE\u5927\u7684\u591C\u91CC\uFF0C\u9EBB\u70E6\u6700\u540E\u4E00\u4E2A\u8BFB\u8005\u76D6\u597D\u76D6\u5B50\u3002"],"\u6728\u523B\u4E66\u7B7E"],["\u65E7\u8F68\u6700\u540E\u4E00\u73ED",0,"\u5E08\u5085\u7684\u7EC7\u673A\u4E0D\u518D\u63A5\u5355\u4E86\uFF0C\u5F92\u5F1F\u60F3\u628A\u58F0\u97F3\u7559\u4E0B\u6765\u3002\u6709\u4EBA\u8BF4\uFF0C\u8FD8\u4E0D\u5982\u628A\u4F4D\u7F6E\u8BA9\u7ED9\u5B69\u5B50\u3002",["\u4FDD\u7559\u4E00\u67B6\u7EC7\u673A","\u529E\u4E00\u56DE\u5C0F\u753B\u5C55"],["\u5E08\u5085\u628A\u65E7\u98DE\u8F6E\u64E6\u4EAE\u4E86\uFF0C\u661F\u671F\u65E5\u4F1A\u7ED9\u5B69\u5B50\u4EEC\u6F14\u793A\u3002","\u6211\u4EEC\u628A\u7A7A\u753B\u5939\u6302\u4E0A\u4E86\uFF0C\u7B2C\u4E00\u5F20\u662F\u5C0F\u5B69\u753B\u7684\u5317\u5761\u3002"],"\u65E7\u7EB1\u952D"],["\u6A90\u4E0B\u90A3\u6EF4\u96E8",8,"\u8865\u4F1E\u53F0\u7684\u7BF7\u5E03\u6F0F\u4E86\u3002\u4FEE\u597D\u80FD\u7559\u7ED9\u9001\u8D27\u7684\u4EBA\u7B49\u96E8\uFF0C\u4E5F\u53EF\u4EE5\u66FF\u5171\u7528\u82B1\u5E8A\u5B58\u6C34\u3002\u5730\u65B9\u53EA\u591F\u4E00\u79CD\u3002",["\u642D\u4E00\u628A\u516C\u7528\u4F1E","\u63A5\u96E8\u6C34\u7ED9\u82B1\u5E8A"],["\u6211\u56DE\u6765\u518D\u665A\u4E5F\u6709\u4E2A\u5730\u65B9\u5750\u7740\u628A\u978B\u64E6\u5E72\u4E86\u3002","\u63A5\u6C34\u6876\u5DF2\u7ECF\u6EE1\u4E86\u3002\u65E9\u4E0A\u6211\u4F1A\u987A\u624B\u6D47\u82B1\uFF0C\u4E0D\u7528\u7279\u610F\u8D77\u65E9\u5566\u3002"],"\u84DD\u5E03\u5FBD\u7AE0"]];function Pm(i){let[e,t,n,s,r,o]=nd[i],a=x.plots4[i];if(!a)return Dt(e,Ln(t)+" \xB7 "+n,s.map((c,l)=>[c,()=>{x.plots4[i]={k:l,day:x.day,by:x.id},x.memories[t].proposal=c,Oe("\u660E\u65E5\u6765\u770B \xB7 "+c)}]));if(!a.reply)return Dt(e,"\u5DF2\u7ECF\u7EA6\u597D\u300C"+s[a.k]+"\u300D\u3002\u7B49\u5929\u4EAE\u518D\u6765\u5427\u3002");if(!a.thanks)return Dt(e,Ln(t)+" \u7559\u7684\u5B57\u6761 \xB7 "+r[a.k],[["\u628A\u8FD9\u5929\u8BB0\u4E0B\u6765",()=>{vn(o),a.thanks=!0,x.memories[t].visits++,Oe("\u6536\u5230 "+o)}]]);Dt(e,r[a.k]+"<p>\u7B2C "+a.day+" \u5929\uFF0C\u548C"+Ln(a.by)+"\u4E00\u8D77\u51B3\u5B9A\u3002</p>")}function lM(){nd.forEach(([i,e,t,n,s],r)=>{let o=x.plots4[r];o&&o.day<x.day&&!o.reply&&(o.reply=s[o.k],x.memories[e].proposal=o.reply,r===2&&o.k===1&&(x.watered=1))}),x.plots4[2]?.reply&&x.plots4[2].k===1&&(x.watered=1)}var Lm=[];function cM(){for(let[i,e]of[40,37,16].entries())for(let t of[0,1]){let n=Os.find(a=>a.num===e),[s,r]=i===2?[-147,-50]:[n.dx+(i===0?4:6),n.dz+.41],o=Y(sn,s,gn(s,r),r);if(i===0)if(t)ui(o,0,.04,0,ie,1),ui(o,1.16,.04,0,Je,1);else{I(o,pe,0,.76,0,2.16,.17,.96);for(let a of[-1,1])Z(o,ke,a*.79,.39,0,.17,.8);ui(o,0,.88,0,q,1)}else if(i===1)if(t)for(let a=-1;a<=1;a++)Z(o,ke,a*1.19,.71,0,.14,1.44),L(o,q,a*1.19,1.46,0,1.11,1.27,.1),ue(o,[Fe,ie,lt][a+1],a*1.19,1.46,.084,.83,.83,.08);else{Jt(o,ie,0,1.01,0,.95,.111);for(let a=0;a<8;a++)at(o,pe,[0,1,0],[.95*ce(a*.79),1+.95*Qe(a*.79),0],.09);I(o,pe,0,.18,0,2.31,.34,.83)}else t?(Z(o,jt,0,.57,0,.86,1.17),Z(o,ft,0,1.17,0,.8,.09,1,"water")):(Z(o,pe,0,1.23,0,.11,2.54),Z(o,Je,0,2.44,0,3.2,.66,.08,"felt",10));nn(o),o.visible=!1,Lm.push({a:o,i,k:t})}}function hM(){for(let{a:i,i:e,k:t}of Lm){let n=x.plots4[e];i.visible=!!n?.reply&&n.k===t}}var uM=[[12,-117,-124,"work"],[18,-117,-124,"talk"],[18,134,-40,"shop"],[13,143,35,"idle"],[12,-118,-124,"talk"],[16,-43,-110,"wave"],[10,35,-114,"talk"],[18,133,-40,"talk"],[16,-42,-110,"talk"],[10,36,-114,"idle"]];function fM(i,e){let[t,n,s,r]=uM[i];return e<t||e>t+.62?null:{x:n,y:-s+(x.rain?1.44:0),custom:r}}function dM(i,e,t,n,s,r){let o=Y(i,0,0,-n+.54),a=e.id;function c(u,f,d,p){for(let _=0;_<4;_++)I(u,[Xt,q,lt,et][_],f,d+.034*_,p,.59,.029,.48,.012).rotation.y=_*.083}function l(u,f,d,p){Z(u,q,f,d+.13,p,.2,.23),Jt(u,pe,f+.108,d+.14,p,.067,.019),Z(u,ke,f,d+.249,p,.158,.01)}function h(u,f,d=.51){Z(i,pe,u,d/2,f,.36,d,.69),Z(i,s,u,d,f,.76,.16,1,"felt"),r(u,f,.68,.68)}if(["court","commons","SG","CN","US","villa","studio"].includes(a)){let u=.08,f=-n+1;I(i,Ue,u,.75,f,1.88,.13,.94,.08,"wood");for(let d of[-1,1])L(i,pe,u+d*.71,.41,f,.13,.74,.68);if(r(u,f,1.86,.94),h(u-.22,f+.93),a==="SG"||a==="CN")mn(i,u+.47,.84,f,.54),l(i,u-.4,.84,f);else if(a==="US"||a==="villa"){I(i,Ce,.16,1.29,f,1.18,.78,.15,.075),L(i,ft,.16,1.29,f+.09,1.05,.62,.035,"glass"),l(i,-.63,.84,f);for(let d=-1;d<2;d++)I(i,[lt,et,q][d+1],-t+1.08,.99,-n+1.94+d*.71,.76,.21,.59,.098,"felt")}else c(i,u-.29,.84,f),l(i,u+.56,.84,f);for(let d=-1;d<=1;d++)L(i,[q,ft,lt][d+1],t-.79,1.07+.06*d,.04+.28*d,.42,.58,.061)}if(e.bunk){for(let u=0;u<4;u++)L(i,pe,-t+1.64,.43+.34*u,-n+2.67,.083,.074,.73);for(let u=0;u<3;u++)I(i,[ft,Je,q][u],-t+.26,1.57,.64+u*.39,.149,.64,.33,.064,"felt");I(i,Ue,-t+.22,2.17,1,.26,.14,1.33)}if(a==="JP"){for(let u=0;u<4;u++)L(i,15322763,-.86+u*.57,.088,1,.54,.059,2.32,"felt");for(let u of[-1,1])I(i,ie,u*.54,.19,1.51,.76,.16,.61,.075,"felt")}if(a==="strand"&&(h(t-1.97,.24),mn(o,-.13,.079,.28,.83),c(i,t-.75,.85,.64)),["library","shop","supper","cafe"].includes(a)){let u=t-1.12,f=1.34;if(a==="library"){c(i,u,.99,f);for(let d of[-1,1])Rf(i,-t+.44,d*1.29,r)}else l(i,u,.99,f),ue(i,Ue,u+.34,1.11,f,.33,.22,.28);if(h(u-.91,f+.51),a==="shop"&&Rf(i,-t+.39,1.32,r),a==="supper")for(let d of[-1,1])Z(i,ie,d*1.82,1.57,-1.03,.69,.54,1.12),Z(i,pe,d*1.82,1.88,-1.03,.82,.11)}if(a==="print"){I(i,pe,-t+1.43,.62,1,2,1.08,1.52,.092,"wood"),r(-t+1.43,1,2,1.52);for(let u of[-1,1])Z(i,Ce,-t+1.43,1.51,1+u*.32,.39,1.74).rotation.z=Be/2;Jt(i,ie,-t+1.42,1.54,1.89,.67,.075),c(i,-t+1.38,1.21,1.22)}if(a==="clinic")for(let u of[-1,1]){let f=u*3.63;Z(i,ft,f,1.14,1.91,.085,2.21),I(i,St,f,2.14,1.91,.33,.48,.19),L(i,Je,f,2.12,2.02,.23,.13,.019)}if(a==="office"){for(let u=0;u<3;u++)h(-2+u*2,.18);mn(i,3.62,.08,1.33,1.45)}if(a==="cargo")for(let u=0;u<4;u++)L(i,Fe,-3.54,.089,-1+u*1.14,.15,.016,.76)}function Rf(i,e,t,n){I(i,ke,e,1.12,t,.71,2.12,1.82,.061,"wood"),n(e,t,.76,1.82);for(let s=0;s<4;s++)for(let r=0;r<6;r++)L(i,[ie,lt,et,Je,Xt][(r+s)%5],e+.22,.33+s*.47,t-.69+r*.27,.49,.38,.21)}var Dh=[["\u665A\u5E02\u6536\u644A\u4EE5\u540E",125,-31,2,"\u5B69\u5B50\u7A97\u4E0B\u53EA\u5269\u6536\u644A\u58F0\uFF0C\u6C64\u9762\u644A\u5374\u9760\u591C\u73ED\u5BA2\u7EF4\u6301\u751F\u610F\u3002","\u6536\u6389\u4E24\u5F20\u5916\u684C","\u4FDD\u7559\u591C\u5BB5\uFF0C\u6DFB\u9694\u5C4F","\u7559\u4E86\u4E00\u6761\u5B89\u9759\u7684\u56DE\u5BB6\u8DEF\uFF0C\u9646\u5C9A\u5C11\u5356\u4E86\u51E0\u7897\u9762\u3002","\u6DFB\u4E86\u6728\u9694\u5C4F\uFF0C\u591C\u73ED\u4EBA\u8FD8\u6709\u5730\u65B9\u5403\u996D\u3002",-8,6],["\u6CB3\u8FB9\u7684\u94A5\u5319",5,108,3,"\u5824\u5CB8\u4E1A\u4E3B\u5728\u8BA8\u8BBA\u95E8\u524D\u7684\u7A7A\u5730\u3002\u9662\u91CC\u60F3\u6E05\u9759\uFF0C\u6563\u6B65\u7684\u4EBA\u60F3\u770B\u6C34\u3002","\u5171\u7528\u4F11\u61A9\u89D2","\u7559\u4E0B\u79C1\u5BB6\u5EAD\u9662","\u5468\u5C91\u5206\u62C5\u4E86\u9760\u6905\u548C\u517B\u62A4\u8D39\u7528\u3002","\u5EAD\u9662\u591A\u4E86\u4E00\u6392\u76C6\u683D\uFF0C\u5CB8\u8FB9\u4ECD\u6CA1\u6709\u4F11\u606F\u7684\u5730\u65B9\u3002",-16,0],["\u65E7\u5382\u7684\u661F\u671F\u5929",-117,-125,1,"\u7248\u753B\u5E08\u60F3\u5408\u79DF\u4E00\u4E2A\u644A\u4F4D\uFF0C\u5382\u91CC\u6253\u7B97\u6309\u6574\u5929\u6536\u8D39\u3002","\u5408\u6446\u5370\u5237\u684C","\u7ED9\u65E7\u673A\u5668\u8BA9\u8DEF","\u591A\u4E86\u5370\u5237\u684C\uFF0C\u8BB8\u6E14\u6536\u5230\u7B2C\u4E00\u7B14\u644A\u4F4D\u5206\u6210\u3002","\u7559\u51FA\u68C0\u4FEE\u9053\uFF0C\u82B1\u4E86\u70B9\u94B1\u6362\u96F6\u4EF6\u3002",12,-5]];function pM(i){let[e,t,n,s,r,o,a,c,l]=Dh[i],h=x.forum[i];Dt(e,h?h.settled?(h.choice?l:c)+"\u3000"+Ln(s)+" \u7684\u968F\u8EAB\u94B1\u53D8\u5316 "+h.amount+" C":"\u660E\u65E9\u518D\u6765\uFF0C\u5927\u5BB6\u8FD8\u5728\u5546\u91CF\u3002":r,h?[["\u8BFB\u4E00\u904D\u65E7\u8BAE\u9898",()=>Oe(r,6)]]:[o,a,"\u7559\u7ED9\u90BB\u5C45\u51B3\u5B9A"].map((u,f)=>[u,()=>{x.forum[i]={choice:f,day:x.day,by:x.id},Oe("\u7B49\u660E\u5929\u8857\u574A\u56DE\u8BDD\u3002")}]))}function mM(){Dh.forEach(([i,e,t,n,s,r,o,a,c,l,h],u)=>{let f=x.forum[u];if(!f&&x.day>=u+3&&(f=x.forum[u]={choice:2,day:x.day-1,by:-1}),!f||f.settled||f.day>=x.day)return;f.choice===2&&(f.delegated=!0,f.choice=+(wi(n,x.day)>.46));let d=f.choice?h:l;f.amount=Bt(d,-x.wallet[n]),x.wallet[n]+=f.amount,f.settled=x.day,x.memories[n].news=f.choice?c:a})}function gM(){for(let[i,[,e,t]]of Dh.entries())for(let n=0;n<2;n++)ho(e+2.66,t-1.56,()=>{let s=x.forum[i];return s?.settled&&s.choice===n},s=>{if(i===0&&n)for(let r=-2;r<=2;r++)L(s,r%2?ie:Xt,r*.42,.87,0,.4,1.73,.14,"wood");else if(i===1&&n||i===0&&!n)for(let r=-1;r<=1;r++)mn(s,r,.03,0,.74);else if(i===2&&n)Jt(s,Ce,0,.62,0,.56,.12),wr(s,1,0,0,0);else{L(s,pe,0,.46,0,2.31,.19,.67,"wood");for(let r of[-1,1])L(s,ie,r*.81,.2,0,.17,.47,.57);i===2&&wr(s,0,.56,0,0)}})}var xM=[8,6,5,4,7,2,1,4,0,6],Cf=[0,2,6,7,12,3,4,8,1,20];function _M(){let i=x.time,e=x.day*96+Math.floor(i*4),t=x.weather;if(e===x.thoughtAt&&t===x.lastSky)return;x.lastSky=t;let n=e!==x.thoughtAt;x.thoughtAt=e;for(let s=0;s<10;s++){let r=x.hearts[s],o=window.diary.days[s],a=o[0]<o[1]?i*60>=o[0]&&i*60<o[1]:i*60>=o[0]||i*60<o[1];n&&(r.food=Lt(1,r.food+.071),r.company=Lt(1,r.company+.048),r.rest=Lt(1,r.rest+(a?.066:.032)));let c=wi(s,2),l=x.wallet[s]>12,h=xM[s],u=[["\u5403\u996D",r.food+(l?.08:-.27)],["\u6B47\u811A",r.rest+(t===1?.17:0)],["\u627E"+Ln(h),r.company+c*.15],["\u901B\u8857",.35+wi(e,s)*.24]];u.sort((d,p)=>p[1]-d[1]);let f=a?"\u5F53\u73ED":i<5.5||i>22.5?"\u7761\u89C9":t===1&&c<.54?"\u907F\u96E8":u[0][0];r.mood=r.rest>.84?"\u56F0\u5026":f==="\u907F\u96E8"?"\u60E6\u8BB0\u5929\u6C14":r.company>.78?"\u60F3\u89C1\u670B\u53CB":"\u81EA\u5728",r.what=f,r.place=Cf[s],f.startsWith("\u627E")&&(r.place=Cf[h]),n&&(f==="\u5403\u996D"&&(r.food=.08),(f==="\u6B47\u811A"||f==="\u7761\u89C9")&&(r.rest=.11),f.startsWith("\u627E")&&(r.company=.09,r.met=x.day,r.bond++,r.last="\u7B2C"+x.day+"\u5929\u60F3\u53BB\u627E"+Ln(h)),r.recent.push([e,f]),r.recent.length>12&&r.recent.shift())}}function yM(i,e){let t=x.hearts[i];if(!t||["\u5F53\u73ED","\u7761\u89C9"].includes(t.what)||e%1>.34)return;let[n,s]=$i[t.place];return{x:n+(i%2?.95:-.92),y:-s-(t.what==="\u907F\u96E8"?.24:1.19),custom:t.what==="\u5403\u996D"?"sip":t.what==="\u6B47\u811A"?"read":t.what==="\u901B\u8857"?"shop":"talk"}}function vM(){let[i,e]=x.inRoom?kt[x.roomId].slice(1):[x.x,x.z],t=[];for(let[s,[r,o,a]]of Dh.entries()){let c=gt(o-i,a-e),l=x.forum[s];t.push([r+" \xB7 "+(l?.settled?"\u5DF2\u56DE\u4FE1":l?"\u5546\u8BAE\u4E2D":Math.round(c)+" m"),()=>{l||c<6?pM(s):x.inRoom||x.layer||$e?Oe("\u5148\u56DE\u8857\u4E0A\uFF0C\u518D\u8DDF\u8D70\u5230\u73B0\u573A\u3002"):go(r,o,a,!0)}])}let n=x.hearts.map((s,r)=>Ln(r)+"\u3000"+s.what+" \xB7 "+s.mood+(x.memories[r].news?"\u3000"+x.memories[r].news:"")).join("<br>");Dt("\u706F\u4E0B\u8BAE\u4E8B\u7C3F","\u5230\u73B0\u573A\u516D\u7C73\u5185\u518D\u51B3\u5B9A\u3002\u4E0D\u53C2\u52A0\u7684\u8BAE\u9898\u4ECE\u7B2C\u4E09\u5929\u5F00\u59CB\u9010\u4E2A\u4EA4\u7ED9\u90BB\u5C45\u3002<p>"+n+"</p>",t)}Rv();Mv();Cv();sM();Pv();Dv();cM();gM();Fv();var Va="Cozy.World.5",nr=new Set,ir=Yt("stage"),lh=Yt("hud"),zn=Yt("paper"),MM=()=>({...kv(),forum:{},flat5:{},hearts:mi.map((i,e)=>({what:"\u51FA\u95E8",mood:"\u81EA\u5728",place:Cf[e],company:wi(e),food:wi(9,e),rest:.27,bond:0,recent:[]})),id:1,time:9.35,layer:0,mask:0,seen:[],goal:null,x:-145,z:-20.99,yaw:-.32,tilt:.55,zoom:10,mode:0,rain:!1,item:{},wallet:mi.map(i=>i.versions[0].balance),quality:1,eco:!0,bike:null,facing:2.68,inRoom:!1}),x=MM(),An=!1,gh=[];try{let i=JSON.parse(localStorage.getItem(Va));i&&mi[i.id]&&Number.isFinite(i.x+i.z+i.yaw+i.tilt+i.zoom+i.time)&&ae(i.x)<(i.layer===2?257:194)&&ae(i.z)<194&&Array.isArray(i.memories)&&i.memories.length===10&&Array.isArray(i.visits)&&kt[i.roomId]&&i.wallet?.length===10&&[0,1,2].includes(i.quality)&&(x={...x,...i})}catch{}var Qn,Ft=!1,pi=!1,Qs=0;var Dm="",So=0,Nm=0,xt=0,If=!1,ti=!0,At=!1,Pf=1;var xh=0,Sr=0,Lp=0,ci=null,Lf=0,zs=[],SM={x:-143,z:-20.04},mf=Er(sn),Ns=Qp(sn),Df=Qp(sn),Um=!1;function Rn(){if(!Um)try{return localStorage.setItem(Va,JSON.stringify({...x,bike:Ft?{x:x.x,z:x.z}:x.bike})),!0}catch{return Oe("\u65E0\u6CD5\u5199\u5165\u5B58\u6863\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u672C\u5730\u5B58\u50A8\u3002"),!1}}function Oe(i,e=3.3){Yt("toast").textContent=i,Yt("toast").hidden=!1,Nm=xt+e}function Dn(i,e=1.71){Dm=i,So=xt+e}function id(i){Qn&&Qn.removeFromParent(),x.id=i,Qn=Tr(dn,i,!0),Qn.traverse(e=>e.castShadow=!1),Ph(Qn)}function sr(){yo.forEach((i,e)=>i.visible=!x.inRoom&&(Sn||x.layer===e)),uh.visible=Sn,ei.clippingPlanes=Sn?[new _i(new ds(0,0,-1),48)]:[],Ni.visible=x.inRoom,jv(),ti=!0}function bM(i,e,t,n,s="idle",r=0){let o=Tr(Xp,i);o.rotation.y=n,$t(o,e,.079,t),o.traverse(c=>c.castShadow=!1),Ph(o);let a={id:i,o,x:e,z:t,mode:s,route:r,until:-1};zs.push(a)}for(let i=0;i<10;i++)bM(i,0,0,0);id(x.id);sr();function bi(i,e,t=.277,n=!1){if(!n&&sm(i,e,t))return!0;if(!n&&x.upper&&ae(x.x)<12)return!1;if(!n&&!x.inRoom&&x.layer)return Lv(i,e,t);if(x.inRoom&&!n){if(Em(x.roomId,i,e,t)||ae(i)>kt[x.roomId][3]-t||ae(e)>kt[x.roomId][4]-t)return!1}else if(ae(i)>191.8-t||e<-191.8+t||e>167.8-t||e>67.96-t&&e<98.04+t&&ae(ae(i)-82)>5.69-t&&(!(x.mask&2)||ae(i+10)>1.85-t)||!(x.mask&1)&&ae(i+139)<2.5+t&&ae(e+39)<.21+t||ae(i-164)<17+t&&ae(e+58)<11.5+t||Ao.some(s=>!s.i&&ae(i-s.x)<1.4+t&&ae(e-s.z+1)<.69+t))return!1;for(let[s,r,o,a]of x.inRoom&&!n?di[x.roomId].blocks:kf)if(i>s-t&&i<o+t&&e>r-t&&e<a+t)return!1;return!0}function Ki(i,e){if(bi(i,e)){x.x=i,x.z=e;return}for(let t=.21;t<6;t+=.174)for(let n=0;n<xo;n+=.33)if(bi(i+t*Qe(n),e+t*ce(n)))return Ki(i+t*Qe(n),e+t*ce(n));x.x=0,x.z=0}Ki(x.x,x.z);var qn=(i,e=x)=>gt(i.x-e.x,i.z-e.z);function bo(i,e=0){An=!1,pi=!1,x.upper=!1,So=0,Oi("door");let t=kt[i?e:x.roomId];x.roomId=e,i&&!x.visits.includes(e)&&x.visits.push(e),x.inRoom=i,sr(),x.yaw=i?-.22:-.32,x.tilt=i?.721:.55,x.mode=0,x.facing=i?Be:0,Ki(i?0:t[1],i?t[4]-.69:t[2]),Oe(i?t[0]+" \xB7 R \u770B\u770B\u5C4B\u91CC":"\u56DE\u5230"+Ya[Ti()]),Rn()}function vn(i,e=1){x.item[i]=(x.item[i]||0)+e}function sd(i,e,t,n){if(x.time<t||x.time>=n)return Oe("\u5E97\u4F11 \xB7 "+t+" \u70B9\u81F3 "+n+" \u70B9\u8425\u4E1A\uFF0C\u6309 T \u8C03\u6574\u65F6\u95F4");if(x.wallet[x.id]<e)return Oe("\u968F\u8EAB\u7684\u94B1\u4E0D\u591F\u4E86");x.wallet[x.id]-=e,Oi("shop"),vn(i),i==="\u5357\u98CE\u5496\u5561"&&x.memories[4].visits++,Dn("shop"),Oe(i+" \xD7 "+x.item[i]+"\u3000\u2212"+e+" C"),Rn()}Bn(0,2.21,"\u56DE\u5230\u8857\u4E0A",()=>bo(!1),1.287,!0);Bn(-1.32,-.79,"\u5370\u660E\u4FE1\u7247",_m,1.51,!0);Bn(1.28,-1.15,"\u4F11\u606F",()=>Dt("\u4F11\u606F","\u660E\u65E9\u4F1A\u6536\u5230\u6765\u4FE1\u3002",[["\u7761\u5230\u660E\u65E9",bm],["\u5348\u7761\u4E00\u5C0F\u65F6",()=>ms(1)]]),1.32,!0);Bn(-147,-19.89,"\u6478\u6478\u67DA\u76AE",()=>{Dn("wave"),Ns.happy=xt+3,vn("\u6478\u732B"),Oi("cat"),Oe("\u67DA\u76AE\u772F\u8D77\u773C\uFF0C\u5495\u565C\u5495\u565C\u3002")});Bn(49,26,"\u5750\u5728\u6811\u4E0B",()=>{pi=!0,x.x=49,x.z=25.95,x.facing=0,Dn("sit",1e4)});function Fm(){return[...mm.map(([e,t])=>({x:e,z:t})),...x.bike?[x.bike]:[]].sort((e,t)=>qn(e)-qn(t))[0]}function Om(){if(x.upper)return[{k:"E",name:"\u5347\u964D\u68AF\u4E0B\u8857",fn:()=>Jf(!1,Math.sign(x.x)||1)}];let i=Uv();if(i)return i;if(Ft)return[{k:"F",name:"\u505C\u8F66",fn:Dp}];if(pi)return[{k:"E",name:"\u8D77\u8EAB",fn:rd}];if(x.inRoom&&x.roomId)return[{k:"E",name:x.z>kt[x.roomId][4]-1.32?"\u56DE\u5230\u8857\u4E0A":"\u770B\u770B\u5C4B\u91CC",fn:x.z>kt[x.roomId][4]-1.32?()=>bo(!1):Sm}];let e=Gf.filter(r=>(x.mask&4||!r.name.includes("\u66F4\u65B0\u4F4F\u5B85"))&&r.room===x.inRoom&&qn(r)<=r.reach);if(!x.inRoom){for(let r of zs)if(r.o.visible){let o={x:r.o.position.x,z:r.o.position.z};qn(o)<1.86&&e.push({...o,name:"\u8DDF"+mi[r.id].name+"\u6253\u62DB\u547C",fn:()=>{Vv(r)}})}}e.sort((r,o)=>qn(r)-qn(o));let t=e.find(r=>r.name.startsWith("\u8DDF")),n=e.find(r=>r!==t&&!r.name.startsWith("\u8DDF")),s=e.length?[{k:"E",...n||t}]:[];return n&&t&&s.push({k:"Q",...t}),!x.inRoom&&qn(Fm())<2.322&&s.push({k:"F",name:"\u9A91\u4E0A\u5355\u8F66",fn:Dp}),s}var Ds;function wM(i){Ds={x:x.x,z:x.z};let[e,t]={24:[1.82,1.66],26:[-1.06,.33],28:[1.02,1.86]}[i]||[x.x,x.z];pi=!0,x.x=e,x.z=t,x.facing=i===24?0:i===28?Be/2:-Be/2,Dn("sit",1e4),ms(.25),Oe("\u6B47\u4E86\u5341\u4E94\u5206\u949F \xB7 E \u8D77\u8EAB")}function rd(){pi=!1,So=0,x.inRoom&&Ds?Ki(Ds.x,Ds.z):Ds?.outdoor?(Ki(Ds.x,Ds.z),Ds=null):Ki(49,26.87)}function Dp(){if(!Ft){let i=Fm(),e=!1;for(let t of[.72,.48,.93,1.1,1.29,1.55,.25,0]){let n=i.x,s=i.z-t;if(bi(n,s,.435)&&qn({x:n,z:s})<2.58){x.x=n,x.z=s,e=!0;break}}if(!e)for(let t=0;t<12;t++){let n=t*Be/6,s=x.x+.57*Qe(n),r=x.z+.57*ce(n);if(bi(s,r,.44)){x.x=s,x.z=r,e=!0;break}}if(!e)return Oe("\u9760\u8FD1\u8F66\u9053\u4E00\u4FA7\u518D\u8BD5")}if(An=!1,Ft=!Ft,Qs=0,x.bike={x:x.x,z:x.z},x.facing=Be+x.yaw,Ft)Oe("W \u52A0\u901F\u3000S \u5239\u8F66\u6216\u5012\u8F66\u3000A / D \u8F6C\u5411\u3000F \u505C\u8F66");else{let i=x.x,e=x.z;for(let t=0;t<10;t++){let n=x.facing+Be/2+(t%2?-1:1)*Math.floor(t/2)*.72;if(bi(i+ce(n)*.78,e+Qe(n)*.78)){Ki(i+ce(n)*.78,e+Qe(n)*.78);break}}}Rn()}function TM(i){let e=g=>Number(nr.has(g)),t=e("KeyD")-e("KeyA"),n=e("KeyW")-e("KeyS");if(x.yaw+=i*1.76*(e("ArrowLeft")-e("ArrowRight")),x.tilt=Xn(x.tilt+i*(e("ArrowDown")-e("ArrowUp")),-.52,1.28),$e)return;let s=i*(e("ShiftLeft")||e("ShiftRight")?4.64:2.25)/Bt(gt(t,n),1);Ft&&(x.yaw-=t*i*(1.74-.082*ae(Qs)),Qs=Xn(Qs+i*(4.43*n-(n?0:Math.sign(Qs)*Lt(3.41,ae(Qs)/i))),-2.4,7.76));let r=Ft?i*Qs:n*s,o=Ft?0:t*s,a=x.yaw,c=o*Qe(a)-r*ce(a),l=-o*ce(a)-r*Qe(a);if(pi&&(c=l=0),An)if(t||n||Ft||pi||x.layer||x.inRoom)An=!1;else if(gh.length){let[g,y]=gh[0],M=gt(g-x.x,y-x.z),S=Lt(1,i*4.3/Bt(M,.01));c=(g-x.x)*S,l=(y-x.z)*S,S===1&&gh.shift()}else An=!1;if(!x.inRoom&&!x.layer&&gt(c,l)>.001){let g=(hh(x.x+c,x.z+l)-hh(x.x,x.z))/gt(c,l),y=1/(1+Bt(0,g)*(Ft?2.5:1.32));An||(c*=y,l*=y)}let h=Bt(1,Math.ceil(gt(c,l)/.071)),u=x.x,f=x.z,d=Ft?.371:.272;for(let g=0;g<h;g++){let y=x.x+c/h;bi(y,x.z,d)&&(!x.inRoom&&!x.layer&&!Ft&&!An&&(sm(y,x.z,d)&&ae(y)<12&&(x.upper=!0),ae(y)>=12&&(x.upper=!1)),x.x=y),bi(x.x,x.z+l/h,d)&&(x.z+=l/h)}let p=gt(x.x-u,x.z-f);if(An&&p<.001&&gt(c,l)>.01&&(An=!1,Oe("\u8DEF\u8FB9\u6709\u969C\u788D\uFF0C\u8BD5\u8BD5\u7ED5\u4E00\u6B65\u3002")),xf+=p,xf>(Ft?1.1:.82)&&!Sr&&(xf=0,yn(Ft?82:x.inRoom||x.z>12.8?235:146,Ft?.13:.089,Ft?.09:.172,2,"triangle",0,55)),Ft)x.facing=x.yaw+Be,p===0&&(Qs*=.65);else if(p>1e-4){let g=Si(c,l)-x.facing;x.facing+=Si(ce(g),Qe(g))*Lt(1,i*16),So=0}Sr=Bt(0,Sr+i*xh),xh=Sr?xh-i*12:0;let _=Ft?"bike":pi?"sit":Sr?"jump":xt<So?Dm:"idle",m=x.inRoom?.072:(x.layer?Fs[x.layer]:hh(x.x,x.z))+.081+0;if($t(Qn,x.x,m+Sr,x.z),Qn.rotation.y=x.facing,Qn.act(xt,p,i,_),!x.inRoom){let g=Ft?x:x.bike||SM;$t(mf,g.x,Ft?m:.08+pv(g.x,g.z),g.z),Ft&&(mf.rotation.y=x.facing,mf.spin(p))}}function EM(i){Nv(i),hM(),Av(),Ov(),Qv(),nM();let e=xt;_M(),RM(i),FM(),IM(),DM(),(!x.item.\u6478\u732B||x.item.\u6478\u732B<2)&&$t(Ns,-147,.08,-19.89),Ns.tick(e*(Ns.happy>e?3:1)),Ns.rotation.y=2,$t(Df,40+.8*ce(e),.09,103),Df.tick(e),Ga.visible=!(x.mask&1),ph.visible=!Ga.visible,dh.visible=!!(x.mask&2);let t=vo.get("studio");if(t.empty.visible=!(x.mask&4),!x.inRoom&&!x.layer&&!$e&&!At){let n=Ti(),s=fi.places[n];!x.seen.includes(n)&&s.box.some(([r,o,a,c])=>r<=x.x&&a>=x.x&&o<=-x.z&&c>=-x.z)&&(x.seen.push(n),Oe("\u521D\u8BBF \xB7 "+s.name+"   "+x.seen.length+"/23")),x.goal&&qn(x.goal)<2.48&&(Oe("\u62B5\u8FBE \xB7 "+x.goal.name),x.goal=null,Oi("card"))}for(let[n,s]of Wf.entries())s.rotation.x=.074*ce(e*1.77+n)}var Nf=[];function AM(i){let e=Y(Xp);Z(e,ke,.251,1.376,0,.033,1.33),Z(e,[lt,ie,Fe][i%3],0,2.073,0,1.54,.34,.11,"felt",10);for(let t=0;t<10;t++)ue(e,[lt,ie,Fe][i%3],.651*Qe(t*xo/10),1.91,.651*ce(t*xo/10),.48,.161,.476);return yh(e),e}for(let i of zs)Nf[i.id]=AM(i.id);var od=new Wn,Ls=new Float32Array(760*6);od.setAttribute("position",new yi(Ls,3));var wh=new ta(od,new Zr({color:14218239,transparent:!0,opacity:.48,depthWrite:!1}));wh.frustumCulled=!1;sn.add(wh);function RM(i){let e=xt,t=x.time,n=x.weather===1;if(n&&(x.watered=1),wh.visible=n&&!At,wh.visible){for(let r=0;r<Ls.length;r+=6){let o=gn(x.x,x.z)+13-(r*3.77+e*12)%13;Ls[r]=Ls[r+3]=($e?$e.x:x.x)+ce(r*31.223)*12,Ls[r+1]=o,Ls[r+4]=o+.36,Ls[r+2]=($e?$e.z:x.z)+ce(r*8.159)*12+.14*o,Ls[r+5]=Ls[r+2]+.062}od.attributes.position.needsUpdate=!0}for(let r of zs){let o=r.id,a=r.o;if(xt>(r.refresh||0)&&r.until<xt){let u=fM(o,t)||yM(o,t)||window.journey(o,x.mask,t*60);r.refresh=xt+(qn(a.position)<32?.17:1.2);let f=u.x,d=-u.y;if(!bi(f,d,.16,!0)){e:for(let p=.4;p<12;p+=.46)for(let _=0;_<xo;_+=.57)if(bi(f+p*Qe(_),d+p*ce(_),.16,!0)){f+=p*Qe(_),d+=p*ce(_);break e}}r.x=f,r.z=d,r.mode=u.custom?u.custom:u.moving?"idle":u.service===0?"work":u.service===2?"shop":"idle"}let c=gt(a.position.x-r.x,a.position.z-r.z),l=Lt(1,c>5?1:i*7);if(c>.04){let u=Si(r.x-a.position.x,r.z-a.position.z)-a.rotation.y;a.rotation.y+=Si(ce(u),Qe(u))*Lt(1,i*9)}$t(a,ps(a.position.x,r.x,l),.081+Eo(ps(a.position.x,r.x,l),ps(a.position.z,r.z,l)),ps(a.position.z,r.z,l));let h=qn(a.position,$e||x);h<2.1&&(a.rotation.y=Si(x.x-a.position.x,x.z-a.position.z)),a.visible=!x.layer&&!x.inRoom&&!At&&o!==x.id&&h<43,a.visible&&a.act(e,c*l,i,r.until>e?"wave":r.mode),Nf[o].visible=n&&a.visible,Nf[o].position.copy(a.position)}LM(i);let s=Ns.position;if(Ns.position.y||$t(Ns,-147,.08,-19.89),!x.inRoom&&x.item.\u6478\u732B>=2&&qn(s)<4.6&&!Ft){let r=qn(s),o=Si(x.x-s.x,x.z-s.z),a=s.x+ce(o)*i,c=s.z+Qe(o)*i;r>1&&bi(a,c,.14)&&(s.x=a,s.z=c),Ns.rotation.y=o;let l=Gf.find(h=>h.name==="\u6478\u6478\u67DA\u76AE");l.x=s.x,l.z=s.z}Df.visible=t>6&&t<20&&!n}var hn,Th=[],_h,gf,Np=0,Up=0,Fp=-1,xf=0,_f=0;function CM(){if(hn){hn.state==="suspended"&&hn.resume();return}hn=new AudioContext,_h=hn.createGain(),gf=hn.createAnalyser(),_h.connect(gf),gf.connect(hn.destination),Th=x.volume.map(()=>{let s=hn.createGain();return s.connect(_h),s});let i=hn.createBuffer(1,hn.sampleRate*3,hn.sampleRate),e=i.getChannelData(0);for(let s=0;s<e.length;s++)e[s]=Math.random()*2-1;let t=hn.createBufferSource(),n=hn.createBiquadFilter();t.buffer=i,t.loop=!0,t.connect(n),n.connect(Th[0]),t.start(),hn.wind=n,Eh()}function Eh(){hn&&(_h.gain.value=x.mute||document.hidden?0:.45,Th.forEach((i,e)=>i.gain.value=x.volume[e]/100))}function yn(i,e=.17,t=.18,n=2,s="sine",r=0,o=i){if(!hn||x.mute||!x.volume[n])return;let a=hn.createOscillator(),c=hn.createGain(),l=hn.currentTime+r;a.type=s,a.frequency.value=i,a.frequency.exponentialRampToValueAtTime(o,l+e),c.gain.setValueAtTime(1e-4,l),c.gain.exponentialRampToValueAtTime(t,l+.009),c.gain.exponentialRampToValueAtTime(1e-4,l+e),a.connect(c),c.connect(Th[n]),a.start(l),a.stop(l+e+.02)}function Oi(i){if(i==="cat"){yn(650,.33,.21,2,"triangle",0,411);return}let e={door:189,bell:1221,shop:784,chat:447,card:533}[i]||654;yn(e,.192,.26,2,"triangle"),yn(1.5*e,.32,.17,2,"sine",.09)}function IM(){if(!hn)return;let i=hn.currentTime,e=x.inRoom?99:gt(x.x-Kf.position.x,x.z),t=1/(1+e*.086);if(hn.wind.frequency.setTargetAtTime(x.inRoom?79:x.weather===1?2944:x.z>65&&x.z<102?978:$e?620:260+ce(i)*54,i,.25),Fp!==za&&(Fp=za,za>=0&&e<29&&(yn(885,.512,.52*t,0),yn(660,.73,.4*t,0,"sine",.24))),i>Np){if(Np=i+1.82+Math.random()*2.7,$e||x.layer||[0,2,11].includes(Ti()))yn($e?.code==="M1"?49:85,.93,.11,0,"triangle",0,64),yn(132,.15,.07,0,"triangle",.36,82);else if(!x.inRoom&&!$e)if([1,6,12].includes(Ti()))for(let n=0;n<4;n++)yn(206+n*41,.191,.051,0,"triangle",n*.141,166);else for(let n=0;n<3;n++)yn(x.time>19?3370:1750,.12,.052,0,"sine",n*.161,x.time>19?3120:2410)}if(i>Up){let n=[0,7,12,14,16,7,4,2,0,4,11,7,-3,2,4,7],s=n[_f++%16];Up=i+(_f%4===0?2.4:.84),yn((x.time>=18?174.61:196)*2**(s/12),1.88,.36,1),_f%4===1&&yn(98,2.44,.29,1,"triangle")}}for(let i of["pointerdown","keydown"])addEventListener(i,CM,{capture:!0});document.addEventListener("visibilitychange",Eh);function ad(){Co("\u58F0\u97F3\u4E0E\u8DDD\u79BB",["\u5DF7\u5B50\u91CC\u7684\u98CE\u548C\u96E8","\u97F3\u4E50","\u811A\u6B65\u4E0E\u52A8\u4F5C"].map((i,e)=>"<p>"+i+' <input aria-label="'+i+'" data-v="'+e+'" type="range" value="'+x.volume[e]+'"></p>').join("")+'<button id="mute">'+(x.mute?"\u6062\u590D\u58F0\u97F3":"\u5168\u90E8\u9759\u97F3")+"</button>"),zn.querySelectorAll("[data-v]").forEach(i=>i.oninput=()=>{x.volume[+i.dataset.v]=+i.value,Eh(),Rn()}),Yt("mute").onclick=()=>{x.mute=!x.mute,Eh(),ad()}}var PM=[[-149,-21],[-157,-21],[-145,-48],[-142,32],[-162,-92],[-25,-9],[21,-7],[-53,-9],[-21,-44],[48,-45],[-50,25],[42,13],[46,50],[22,63],[-52,52],[42,-91],[61,-115],[-51,-112],[122,-88],[123,-30],[125,-28],[129,-31],[112,-36],[136,-31],[110,34],[120,35],[150,36],[119,47],[131,146],[-140,146],[-130,131],[105,130],[20,102],[21,146],[15,41,1],[9,43,2],[-2,44,2],[-5,36,1],[-9,43,2],[13,16],[-11,18]],Di=Array.from({length:13},(i,e)=>{let t=Tr(dn,(e*7+1)%10);return Ph(t),t});function LM(i){let e=0,t=$e||x;if(!x.inRoom&&!x.layer&&!At){for(let[n,[s,r]]of $i.entries())if(!(!jf(n)||gt(s-t.x,r-t.z)>25||e>Di.length-2))for(let o of[-1,1]){let a=Di[e++],c=s+.83*o,l=r+.49+(x.rain?-.68:.13*ce(xt));if(!bi(c,l,.15,!0)){a.visible=!1;continue}a.visible=!0,$t(a,c,.09+Eo(c,l),l),a.rotation.y=-o*1.57,a.act(xt,0,i,o*ce(xt*1.5)>0?"talk":n%3?"work":"wave")}}e=OM(i,e),e=UM(i,e);for(let[n,s,r=0]of PM){if((x.time<5||x.time>22.6)&&n%4!==0||r!==x.layer||x.inRoom||At||gt(n-t.x,s-t.z)>30||e>=Di.length)continue;let o=Di[e++],a=xt*.63+n;$t(o,n+ce(a)*1.6,Fs[r]+.09+(r?0:gn(n+ce(a)*1.6,s)),s),o.rotation.y=Qe(a)>0?1.44:-1.46,o.visible=(r!==0||bi(o.position.x,s,.18,!0))&&gt(x.x-o.position.x,x.z-s)>.72,o.act(xt,ae(Qe(a))*i,i,e%2?"talk":"idle")}for(;e<Di.length;e++)Di[e].visible=!1}var Op=0;function DM(){if(!hn||xt<Op)return;Op=xt+1.48;let i=$e||x;if(x.inRoom){[17,18,20,21,22,23].includes(x.roomId)&&yn(360,.16,.05,0,"triangle",.17,210);return}for(let n of Ji)if(n.layer===x.layer&&n.open){let s=gt(i.x-n.x,i.z-n.z);if(s<36){let r={M1:55,B2:77,T1:123,F1:98}[n.code];yn(n.wait?2*r:r,1.42,.11/(1+s*.25),0,"triangle",0,n.wait?r:r*1.2)}}let e=Ti(i.x,i.z);if(e>=14&&x.time>6&&x.time<21){let n=[311,392,740,587,220,165,466,523,659][e-14];yn(n,.16,.028,0,e%2?"sine":"triangle",.07,n*.94),jf(e)&&yn(n*1.5,.24,.026,0,"sine",.31)}let t=[0,2,11].includes(e)?112:[6,12,20,17].includes(e)?298:e===7?523:ae(i.z-83)<30?175:0;if(t&&x.time<22)for(let n=0;n<3;n++)yn(t*(1+.04*n),.21,.039,0,"sine",n*.22,t*.76)}var NM=[[-153,-21,10,0,6,21,"carry"],[-112,-128,8,0,8,21,"read"],[114,-30,12,0,6,23,"sip"],[120,-29,11,0,17,24,"carry"],[131,35,12,0,7,21,"phone"],[-132,-91,12,0,6,20,"carry"],[-10,-144,18,0,6,20,"wave"],[-124,111,6,0,4,24,"sweep"],[19,66,5,0,6,22,"phone"],[23,37,5,0,6,22,"phone"],[1,44,-9,0,5,24,"read",2],[10,44,7,0,6,23,"phone",2],[-144,-38,0,8,6,20,"sweep"],[3,105,8,0,6,22,"sip"],[123,37,6,0,6,23,"phone"],...[[123,36],[23,36],[19,4],[123,4],[-52,4],[3,44,2]].flatMap(([i,e,t])=>[7,17].flatMap(n=>[-1,1].map(s=>[i+1.9*s,e,1.37*s,0,n,n+2.45,s<0?"phone":"read",t]))),...$i.map(([i,e,t,n,s,r,o],a)=>[i-2,e+.82,4,0,r,o,["shop","wave","read","sweep","sip","phone","carry"][a%7]])],Uf=0,Bp=0;function UM(i,e){if(Uf=0,x.inRoom||At)return e;let t=$e||x;for(let[n,[s,r,o,a,c,l,h,u=0]]of NM.entries()){if(u!==x.layer||x.time<c||x.time>=l||gt(t.x-s,t.z-r)>28||e>=Di.length)continue;let f=(xt*(.83+.38*wi(n))+n*2.86)%28,d=Xn(f/9,0,1)-Xn((f-14)/9,0,1),p=f<9||f>14&&f<23,_=s+o*d,m=r+a*d+(x.weather===1&&!u?-.48:0);if(!u&&!bi(_,m,.23,!0)||gt(x.x-_,x.z-m)<.69)continue;let g=Di[e++];$t(g,_,.08+(u?Fs[u]:Eo(_,m)),m),g.rotation.y=Si(o,a)+(f<11.5?0:Be),g.visible=!0,g.act(xt+n,p?i*gt(o,a)/9:0,i,p?"idle":h),Uf++}return e}function FM(){if(!hn||xt<Bp)return;Bp=xt+4.6+1.76*ce(xt*.4);let i=($e||x).x,e=($e||x).z,t=x.time;if(x.inRoom){[17,18,26,28].includes(x.roomId)&&t>6&&t<20&&(yn(1191,.23,.023,0),yn(1685,.16,.012,0,"sine",.13));return}if(!x.layer)for(let[n,s,r,o]of[[125,-31,336,.03],[-130,-88,131,.034],[23,69,190,.022],[-49,24,2210,.015]]){let a=Bt(0,1-gt(i-n,e-s)/34)*o;a&&t>5&&t<22&&(yn(r,.21,a,0,"sine",0,r*1.21),yn(r*1.33,.27,a*.72,0,"triangle",.27,r*.9))}}function OM(i,e){if(x.inRoom||At||$e)return e;let t=x.time,n=t>=7&&t<9.5||t>=17&&t<19.5;for(let s of Ji){if(!s.open||s.layer!==x.layer||!s.wait||s.code==="F1"||gt(s.x-x.x,s.z-x.z)>23)continue;let r=Sh(s,s.index);if(r[2])for(let o=0;o<(n?4:2)&&e<Di.length;o++){let a=o%2,c=(6-s.wait-.66*Math.floor(o/2)-2.21*a)/1.86;if(c<0||c>1)continue;let l=a?1-c:c,h=Math.sign(r[3]-r[1]),u=s.x+(o<2?1:-1)*l*1.53,f=s.z+h*(1.31+l*1.83);if(gt(u-x.x,f-x.z)<.63)continue;let d=Di[e++];$t(d,u,Fs[s.layer]+(s.layer?.08:gn(u,f)+.081+.65*(1-l)**5),f),d.rotation.y=Si(o<2?1.53:-1.53,h*1.83)+Be*a,d.visible=!0,d.act(xt+o,1.28*i,i,"idle")}}return e}var zp=-999,ch=-1;function ld(){let i=innerWidth,e=innerHeight;if(i<1||e<1)return;ch=x.quality,ei.setPixelRatio(Lt(devicePixelRatio,[.84,1.05,1.45][ch],[1024,1480,2112][ch]/i)),ei.setSize(i,e,!1),bn.aspect=i/e,bn.updateProjectionMatrix();let t=[1024,2048,2048][ch];un.shadow.mapSize.x!==t&&(un.shadow.mapSize.set(t,t),un.shadow.map?.dispose(),un.shadow.map=null),ti=!0}function Bm(){tm.value=x.time;let i=x.time,e=(i-6)*Be/12,t=Xn((ce(e)+.19)*3.04,0,1),n=Xn(1-ae(ce(e))/.569,0,1),s=x.rain,r=x.inRoom;un.color.set(16772557).lerp(Ot(16750944),n).lerp(Ot(8427489),1-t),vr.color.set(13295103).lerp(Ot(16768437),n*.46).lerp(Ot(7900371),1-t),vr.groundColor.set(15314835).lerp(Ot(8937892),1-t),un.intensity=r?x.curtain?.42:1.25:(s?.81:2.36)*(.4+.6*t),vr.intensity=r?x.light?1.94:.81:1.53+t*.179,Of.intensity=r?.42:.26+t*.21,Mf.value=1-t+t*n*.52,Zp.value=s?1:0,dn.fog.density=Sn?.0021:r?.022:At||ci?.eye[1]>20?55e-5:x.mode===1?.006:.012,qf.visible=!1;for(let o of fv)o.material.opacity=Mf.value*.86;for(let o of vh)o.color.set(t<.65?16764251:16772272);if(dn.background.set(r?15980464:s?11783120:12245718).lerp(Ot(16234389),n*.61).lerp(Ot(2835052),1-t),(x.layer||Sn)&&(dn.background.set(3492185),vr.intensity=1.89,un.intensity=Sn?1.72:.91),!r&&!x.layer&&!Sn){let o=x.weather===3?.37:x.weather===4?.54:x.weather===1?.24:0;dn.background.lerp(Ot(11648452),o),un.intensity*=1-o,vr.intensity*=.97+o*.17,x.weather===4&&(dn.fog.density*=2.3);let a=Xn(1-ae(i-5.42)/.94,0,1);dn.background.lerp(Ot(7374772),a*.83),vr.color.lerp(Ot(9019367),a*.64)}if(dn.fog.color.copy(dn.background),!r&&!At&&gt(un.target.position.x-($e||x).x,un.target.position.z-($e||x).z)>12&&(ti=!0),ti||ae(zp-i)>.1){zp=i,un.position.set(r?3:-32*Qe(e),r?7:18+32*Bt(ce(e),0),r?4:23);let o=r||At?0:($e||x).x,a=r||At?0:($e||x).z;un.position.x+=o,un.position.z+=a,un.target.position.set(o,r?0:x.layer?Fs[x.layer]:gn(o,a),a);let c=r?6.4:36;Object.assign(un.shadow.camera,{left:-c,right:c,top:c,bottom:-c}),un.shadow.camera.updateProjectionMatrix(),un.shadow.normalBias=r?.008:.026,ei.shadowMap.needsUpdate=!0,ti=!1}}var br=new ds;function zm(){let i=x.inRoom,e=x.mode,t=e===3&&!At;Qn.visible=!t&&!$e;let n=x.yaw,s=Xn(x.tilt,.18,1.25),r=x.zoom,o=34,a=.86;if(e===1&&(o=13,r*=2.6,s=Bt(.65,s)),e===2&&(r=3.33,o=55,s=Xn(s*.45,.147,.619),a=1.21),i&&!t&&(s=Bt(.496,s),r=e===1?26.9:e===2?3.24:Bt(6.65,x.zoom*.634),o=e===1?13:44),i||(a+=x.layer?Fs[x.layer]:hh(x.x,x.z)),Ft&&!t&&(r*=1.19),!t&&!i&&!x.layer&&!At&&!Sn&&!$e&&!ci){let p=x.x,_=x.z;for(let m of Os){if(ae(m.x-p)>22+m.w/2||ae(m.z-_)>22+m.d/2)continue;let g=p-m.x,y=_-m.z,M=Qe(m.rot),S=ce(m.rot),A=Bt(ae(g*M-y*S)-m.w/2,ae(g*S+y*M)-m.d/2);if(A<3.5&&g*ce(n)+y*Qe(n)<0&&e===0){let E=Li(3.5-A,0,3.25);r=Lt(r,12-4*E),s=Bt(s,.47+.38*E)}}}At&&(r=Bt(646,826/bn.aspect),o=34,n=x.orbit??.21,s=.821,a=1);let c=At?0:x.x,l=At?0:x.z;i&&!t&&e!==2&&(r*=kt[x.roomId][3]**.68/1.9**.68,c*=.18,l*=.132,a=1.11),t&&(a=Qn.position.y+(Ft?1.69:1.397),r=.003,s=x.tilt,o=67),$e&&!At&&(c=$e.x,l=$e.z,a=Fs[x.layer]+1.6+(x.layer?0:gn(c,l)),r=19,s=Xn(x.tilt,.24,1.19),t=!1,o=44),$e&&Mo&&(t=!0,r=.002,s=Xn(x.tilt-.22,-.45,.54),a=Fs[x.layer]+$e.root.position.y+1.98,n=x.yaw+$e.root.rotation.y,o=81),Sn&&(c=0,l=42,a=-4,n=.14,s=.145,r=106,o=37);let h=r*ce(s);$t(bn,c+ce(n)*r*Qe(s),a+h,l+Qe(n)*r*Qe(s)),br.set(c,a,l),t&&br.set(c-ce(n)*Qe(s)*4,a-4*ce(s),l-Qe(n)*Qe(s)*4),ci&&(bn.position.fromArray(ci.eye),br.fromArray(ci.look),o=ci.fov,Qn.visible=ci.hero!==!1),bn.fov!==o&&(bn.fov=o,bn.updateProjectionMatrix()),bn.lookAt(br);let u=bn.position.x-c,f=bn.position.z-l;ci&&(c=br.x,l=br.z),qp.value.set(x.x,Qn.position.y+.89,x.z,t||x.inRoom||At||Sn||ci||$e||x.layer?0:1),Bf.value=x.season||0,cm(c,l,a,h,t);let d=vo.get("studio");x.mask&4||(d.o.visible=!1,d.trim&&(d.trim.visible=!1)),im.visible=!0;for(let p of jp){let _=Xn(((p.x-c)*u+(p.z-l)*f)/(u*u+f*f+.01),.01,1),m=!t&&!i&&!ci&&!At&&gt(c+_*u-p.x,l+_*f-p.z)<p.h*.41&&a+h*_>p.a.position.y+p.h*.29&&a+h*_<p.a.position.y+p.h*1.13;gt(p.x-c,p.z-l)>77&&!At&&!ci&&(m=!0),p.a.visible===m&&(p.a.visible=!m,ti=!0)}for(let p of qa){let _=t||bn.position.x*p.x+bn.position.z*p.z<1.88;!At&&!i&&gt(p.x-c,p.z-l)>73&&(_=!1),_!==p.o.visible&&(p.o.visible=_,ti=!0)}}window.addEventListener("resize",ld);ld();var yf=0,kp=0,Gp=0;function km(i){if(requestAnimationFrame(km),zn.open||document.hidden)return;let e=x.eco?1e3/30:1e3/60;if(i-yf<e-1.8)return;yf=i-Xn(i-yf-e,-1,e*.66);let t=Lt(.08,Bt(.001,(i-kp)/1e3));kp=i,xt+=t,Yp.value=xt,If||ms(t*Pf/60),!At&&!Sn&&TM(t),EM(t),zm(),Im(),Bm(),iv(),xt-Gp>.139&&(Gp=xt,Nh()),xt-Lp>12&&(Rn(),Lp=xt),ei.render(dn,bn),Lf++,Ha&&zM(),Lf===2&&(Yt("splash").hidden=!0)}function BM(){if(x.inRoom||x.layer||x.upper)return;let i=x;try{x={...i,inRoom:!0,roomId:0,x:0,z:1.62,mode:0,tilt:.72},sr(),zm(),Im(),Bm(),ei.render(dn,bn)}finally{x=i,sr(),ti=!0}}var Gm=["\u659C\u4FEF\u8DDF\u968F","\u8FDC\u7126\u4FEF\u89C6","\u8FD1\u8EAB\u8DDF\u968F","\u7B2C\u4E00\u4EBA\u79F0"];function cd(){let i=Math.floor(x.time*60);return"\u7B2C"+x.day+"\u5929  "+[Math.floor(i/60),i%60].map(e=>String(e).padStart(2,"0")).join(":")}function Nh(){Yt("who").textContent=(x.inRoom?kt[x.roomId][0]:Sn?"\u8054\u5408\u5256\u9762":x.layer?rm[x.layer]:At?"\u5168\u57CE\u603B\u89C8":Ya[Ti()])+" \xB7 "+mi[x.id].name,Yt("clock").textContent=(x.weather===1?"\u2602":x.time<6||x.time>18?"\u263E":"\u2600")+"\u3000"+cd(),Yt("purse").innerHTML="<i>C</i> "+x.wallet[x.id],Yt("energy").textContent=x.eco?"\u8282\u80FD 30":"\u6D41\u7545 60",Yt("keys").style.opacity=$e||xt<18?1:0,Yt("keys").textContent=$e?"V \u8F66\u53A2 / \u8DDF\u8F66 \xB7 E \u5230\u7AD9\u4E0B\u8F66":"WASD \u79FB\u52A8 \xB7 E \u4E92\u52A8 \xB7 N \u5730\u56FE \xB7 Y \u8BAE\u4E8B \xB7 I \u5C45\u5BB6 \xB7 Esc \u5E2E\u52A9 \xB7 H \u51C0\u5C4F",Yt("toast").hidden=xt>Nm;let i=Yt("prompt");if(i.innerHTML=At?"<kbd>M</kbd>\u56DE\u5230\u8857\u4E0A\u3000\xB7\u3000\u62D6\u52A8\u7ED5\u884C":Om().map(e=>"<kbd>"+e.k+"</kbd>"+e.name).join("\u3000"),Sn&&(i.innerHTML="X  \u56DE\u5230\u8857\u9053 \xB7 \u8DEF\u9762 / \u7BA1\u7EBF / \u7AD9\u5385 \u22125.6 m / \u7AD9\u53F0 \u221211.15 m"),!i.innerHTML&&x.layer===1&&(i.innerHTML="M1 \xB7 \u7AD9\u5385\u4E2D\u90E8\u4E0B\u7AD9\u53F0\u3000\u4E24\u7AEF\u5317\u4FA7\u56DE\u5730\u9762"),!i.innerHTML&&x.layer===2&&(i.innerHTML=x.x>190?"\u4E1C\u90CA\u6298\u8FD4\u7AD9 \xB7 \u4E2D\u592E\u9EC4\u7EBF\u5019\u8F66":"\u4E2D\u592E\u9EC4\u7EBF\u4E58\u8F66 \xB7 \u4E1C\u4FA7\u7535\u68AF\u56DE\u7AD9\u5385"),x.layer===0&&!i.innerHTML&&x.goal&&!x.inRoom){let e=x.goal,t=Si(e.x-x.x,x.z-e.z)+x.yaw;i.innerHTML='<span style="display:inline-block;transform:rotate('+t+'rad)">\u2191</span>\u3000'+e.name+" \xB7 "+Math.round(qn(e))+" m"}i.hidden=!i.innerHTML}function Vp(){$e=null,pi=Ft=!1,So=0,x.bike=null,x.roomId=0,x.inRoom=!1,x.mode=0,x.yaw=-.32,x.tilt=.55,x.zoom=14,x.facing=2.66,Sn=At=An=!1,x.goal=null,x.upper=!1,x.layer=0,Ki(-145,-20.99),sr(),Rn(),Oe("\u56DE\u5230 16 \u53F7\u95E8\u524D")}function Ui(){zn.close(),nr.clear(),Rn(),Nh()}function Co(i,e){nr.clear(),Rn(),zn.innerHTML='<button id="done">\u56DE\u53BB\u3000\xD7</button><small>\u4EBA\u95F4\u70DF\u706B\u3000/\u3000YUZU LANE V</small><h2>'+i+"</h2>"+e,zn.open||zn.showModal(),Yt("done").onclick=Ui}function er(i,e,t,n=-1){return'<div class="row">'+i.map((s,r)=>'<button class="'+(n===r?"on":"")+'" data-set="'+e+'" data-id="'+r+'">'+s+"</button>").join("")+"</div>"}function tr(i,e){zn.querySelectorAll('[data-set="'+i+'"]').forEach(t=>t.onclick=()=>e(Number(t.dataset.id)))}function Vm(){Co("\u8FD9\u4E00\u523B\u7684\u5149","<p>\u8857\u4E0A\u7684\u949F\u73B0\u5728\u662F "+cd()+"\u3002\u9009\u53D6\u65F6\u523B\u4F1A\u7559\u5728\u539F\u5730\uFF0C\u5546\u5E97\u8DDF\u968F\u8425\u4E1A\u65F6\u95F4\u3002</p>"+er(["\u6E05\u6668 06:30","\u4E0A\u5348 09:20","\u65E5\u95F4 14:00","\u9EC4\u660F 17:55","\u84DD\u591C 20:15"],"hr")+"<h3>\u5B63\u8282 \xB7 \u9ED8\u8BA4\u6BCF\u4E03\u5929\u6362\u5B63</h3>"+er(["\u76DB\u590F","\u6625\u82B1","\u79CB\u8272","\u51AC\u9752","\u968F\u65E5\u5386"],"season",null,x.holdSeason?x.season:4)+"<h3>\u5929\u6C14\u548C\u65F6\u95F4</h3>"+er(["\u6674\u6717","\u5C0F\u96E8","\u96E8\u540E","\u591A\u4E91","\u8584\u96FE"],"rain",null,x.weather)+"<br>"+er(["\u6682\u505C\u65F6\u95F4","\u5E38\u901F","\u5341\u500D\u901F","\u516D\u5341\u500D\u901F"],"rate",null,[0,1,10,60].indexOf(If?0:Pf))),tr("hr",i=>{x.time=[6.5,9.3334,14,17.917,20.25][i],ti=!0,Ui()}),tr("season",i=>{x.holdSeason=i!==4,x.season=x.holdSeason?i:[0,2,3,1][Math.floor((x.day-1)/7)%4],ti=!0,Ui()}),tr("rain",i=>{x.weather=i,x.rain=i===1||i===2,Ui()}),tr("rate",i=>{If=i===0,Pf=[1,1,10,60][i],Ui()})}function Hm(i){x.mode=i,x.tilt=[.55,.686,.39,.075][i],At=!1,Oe(Gm[i]),Ui()}function Ah(){Co("\u6B47\u4E00\u4F1A\u513F","<p>WASD \u8D70\u8DEF\uFF0CShift \u8DD1\uFF0C\u7A7A\u683C\u8DF3\u3002\u62D6\u52A8\u753B\u9762\u6216\u7528\u65B9\u5411\u952E\u8F6C\u52A8\uFF0C\u6EDA\u8F6E\u7F29\u653E\u3002Y \u706F\u4E0B\u8BAE\u4E8B\uFF0CI \u5C4B\u5185\u5E03\u7F6E\uFF0C\u6309 E \u4E92\u52A8\uFF0CF \u501F\u8FD8\u8F66\uFF0C\u9A91\u8F66\u65F6 W \u52A0\u901F\u3001S \u5239\u8F66\u3001A D \u8F6C\u5411\u3002</p>"+er(Gm,"view",null,x.mode)+"<h3>\u753B\u8D28</h3>"+er(["\u4F4E","\u4E2D","\u9AD8"],"q",null,x.quality)+"<br>"+er(["\u8282\u80FD 30 FPS","\u6D41\u7545 60 FPS"],"fps",null,x.eco?0:1)+'<h3>\u4ECE\u54EA\u513F\u5F00\u59CB</h3><p>\u4ECE\u5E8A\u8FB9\u8D70\u5230\u5370\u5237\u684C\uFF0C\u5370\u597D\u5361\u7247\u540E\u6295\u8FDB\u95E8\u4E1C\u7684\u7EA2\u90AE\u7B52\u3002J \u8857\u574A\uFF0CB \u968F\u8EAB\u888B\uFF0CR \u770B\u770B\u5C4B\u91CC\uFF0CT \u5929\u6C14\uFF0CG \u6325\u624B\u6216\u8F66\u94C3\uFF0CH \u51C0\u5C4F\uFF0CP \u4E0B\u8F7D\u7167\u7247\u3002</p><div class="row"><button id="slots5">\u4FDD\u5B58\u4E0E\u56DE\u8BFB</button><button id="nav">N \u6563\u6B65\u5730\u56FE</button><button id="audio">L \u58F0\u97F3</button><button id="return">\u56DE\u5BB6</button><button id="again">\u56DE\u5230\u5DF7\u53E3</button><button id="research">U \u57CE\u5E02\u7814\u7A76</button></div><p>\u5728\u7AD9\u724C\u65C1\u6309 E \u4E0A\u4E0B\u8F66\u3002X \u5256\u9762\uFF0CN \u6807\u8BB0\u6CBF\u9014\u76EE\u6807\u3002\u25C6 \u4E3A\u53EF\u8FDB\u5165\u5BA4\u5185\u3002</p>'),Yt("slots5").onclick=iM,Yt("nav").onclick=qm,Yt("research").onclick=()=>wo(Ti()),Yt("audio").onclick=ad,Yt("return").onclick=()=>{Ui(),Vp(),bo(!0)},tr("view",Hm),tr("q",i=>{x.quality=i,ld(),Ah()}),tr("fps",i=>{x.eco=!i,Ah()}),Yt("again").onclick=()=>{At=!1,Vp(),Ui()}}function Wm(){xm()}function Ff(){if(Sn||x.layer)return Oe("\u5148\u56DE\u5230\u5730\u9762");if($e)return Oe("\u5148\u4E0B\u8F66\u518D\u770B\u5730\u56FE");if(x.inRoom)return Oe("\u5148\u8D70\u51FA\u5BA4\u5185\uFF0C\u518D\u770B\u5168\u666F");At=!At,nr.clear(),ti=!0,Nh()}Yt("menu").onclick=Ah;Yt("book").onclick=()=>Wm();Yt("purse").onclick=()=>Za();Yt("clock").onclick=Vm;Yt("map").onclick=Ff;Yt("energy").onclick=()=>{x.eco=!x.eco,Rn(),Nh()};zn.addEventListener("cancel",i=>{i.preventDefault(),Ui()});addEventListener("keydown",i=>{if(zn.open){["KeyY","KeyI","KeyU","KeyJ","KeyT","KeyB","KeyL","KeyN","KeyR"].includes(i.code)&&Ui();return}if(!i.repeat){if(i.code==="KeyI")return Rm();if(i.code==="KeyY")return vM();if(i.code==="Escape"){i.preventDefault(),Sn?(Sn=!1,sr()):At?Ff():Ah();return}if(i.code==="KeyU")return wo(x.inRoom?Ti(kt[x.roomId][1],kt[x.roomId][2]):Ti(($e||x).x,($e||x).z));if(i.code==="KeyX"&&!x.inRoom&&!$e&&!At){Sn=!Sn,nr.clear(),sr();return}if(Sn){i.code==="KeyP"&&(Ha=!0),i.code==="KeyH"&&(lh.hidden=!lh.hidden);return}i.code==="KeyH"&&(lh.hidden=!lh.hidden),i.code==="KeyM"&&Ff(),i.code==="KeyT"&&Vm(),i.code==="KeyJ"&&Wm(),$e&&i.code==="KeyV"&&(Mo=!Mo,x.yaw=2.03,x.tilt=.28),!$e&&i.code==="KeyV"&&Hm((x.mode+1)%4),i.code==="KeyP"&&At&&(Ha=!0),!(At||zn.open)&&(i.code==="KeyR"&&x.inRoom&&(pi&&rd(),Sm()),i.code==="KeyB"&&Za(),i.code==="KeyG"&&(Ft?Oi("bell"):Dn("wave",2.35)),i.code==="KeyP"&&(Ha=!0),i.code==="KeyN"&&qm(),i.code==="KeyL"&&ad(),!pi&&!Ft&&i.code==="Space"&&!Sr&&(xh=3.84,i.preventDefault()),["KeyE","KeyF","KeyQ"].includes(i.code)&&Om().find(e=>e.k===i.code.slice(3))?.fn(),nr.add(i.code))}});addEventListener("keyup",i=>nr.delete(i.code));addEventListener("blur",()=>{nr.clear(),Rn()});addEventListener("pagehide",Rn);ir.onpointerdown=i=>{ir.setPointerCapture(i.pointerId),document.activeElement?.blur()};ir.onpointermove=i=>{if(!(!ir.hasPointerCapture(i.pointerId)||!i.buttons)){if(At){x.orbit=(x.orbit??.434)-i.movementX*.007;return}x.yaw-=i.movementX*.006,x.tilt=Xn(x.tilt+i.movementY*(x.mode===3?.004:-.004),x.mode===3?-.82:.2,1.235)}};ir.onwheel=i=>{x.zoom=Xn(x.zoom+i.deltaY*.015,7.4,23.8),i.preventDefault()};window.lane={get state(){return{...structuredClone(x),onboard:Mo,altitude:Qn.position.y,audio:hn?.state,aboard:$e?.code||!1,loads:om,dropsLOD:am,near:Os.filter(i=>i.trim).length,stops:Ji.map(i=>[i.code,i.index,i.wait,i.x,i.z]),auto:An,halt:za,trainX:Kf.position.x,people:zs.map(i=>[i.id,i.o.position.x,i.o.position.z,i.mode]),actors5:Number(Qn.visible)+(x.inRoom?+!!li?.visible+Qf.filter(i=>i.k===x.roomId).reduce((i,e)=>i+Number(e.host.visible)+Number(e.client.visible),0):Di.filter(i=>i.visible).length+zs.filter(i=>i.o.visible).length),pass5:Uf,tiles5:[...fo.values()].filter(i=>i.p.visible).length,steps:Lf,ride:Ft,seat:pi,vista:At,elapsed:xt,tri:ei.info.render.triangles,calls:ei.info.render.calls,geometry:ei.info.memory.geometries,textures:ei.info.memory.textures,draw:[ir.width,ir.height],eye:bn.position.toArray(),look:br.toArray(),fov:bn.fov}}};BM();requestAnimationFrame(km);var Ha=!1;function zM(){Ha=!1;let i=(x.inRoom?kt[x.roomId][0]:Ya[Ti(($e||x).x,($e||x).z)])+"-"+x.day+"-"+Date.now();ir.toBlob(e=>{if(!e)return Oe("\u6682\u672A\u80FD\u4FDD\u5B58");let t=document.createElement("a");t.href=URL.createObjectURL(e),t.download="\u67DA\u706F\u91CC-"+i+".png",t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),5e3),x.photos.push(i),Rn(),Oe("\u7167\u7247\u5DF2\u4EA4\u7ED9\u6D4F\u89C8\u5668\u4FDD\u5B58")})}var Xm=["\u957F\u8DE8\u5E93\u623F\u548C\u77ED\u9A73\u8F66\u5171\u4EAB\u4E00\u5757\u786C\u5730\u3002\u591C\u73ED\u4ECE\u5DF7\u91CC\u8FC7\u6765\uFF0C\u5728\u5206\u62E3\u4ED3\u9886\u4E00\u5355\uFF0C\u9001\u5230\u65E9\u5B89\u4FBF\u5229\u5E97\u3002","\u5DF7\u53E3\u7684\u65E9\u9910\u548C\u591C\u73ED\u5728\u516D\u70B9\u76F8\u9047\u3002\u95E8\u724C\u4E0A\u697C\u662F\u79DF\u5C4B\uFF0C\u80CC\u540E\u7684\u5C0F\u56ED\u7531\u6574\u6761\u8857\u5171\u7528\u3002\u5317\u95E8\u80FD\u4E0D\u80FD\u5E38\u5F00\uFF1F","\u8001\u94C1\u8DEF\u65C1\u4FDD\u7559\u4E86\u7EC7\u673A\u3001\u952F\u6728\u95F4\u548C\u9676\u7A91\u3002\u5E26\u4E00\u5F20\u81EA\u5370\u7684\u660E\u4FE1\u7247\u53BB\u7248\u753B\u5BA4\uFF0C\u770B\u770B\u4ECA\u5929\u5F81\u4EC0\u4E48\u7A3F\u3002","\u677F\u697C\u4E4B\u95F4\u7559\u4E0B\u63A5\u9001\u5B69\u5B50\u7684\u7A7A\u573A\u3002\u4E24\u5C45\u5BA4\u91CC\uFF0C\u5907\u8BFE\u684C\u5230\u4E86\u665A\u996D\u65F6\u95F4\u8FD8\u8981\u817E\u7ED9\u5B69\u5B50\u3002","\u5171\u7528\u5EAD\u9662\u628A\u5C0F\u5B66\u3001\u4F4F\u5B85\u548C\u56FE\u4E66\u9986\u63A5\u5728\u4E00\u8D77\u3002\u8FD1\u5904\u5C31\u6709\u4E66\uFF0C\u590D\u8BCA\u5374\u8981\u8FC7\u6CB3\u3002","\u659C\u6392\u5854\u697C\u628A\u9633\u5149\u8BA9\u7ED9\u4E2D\u592E\u7EFF\u5730\u3002\u5927\u5802\u3001\u5171\u4EAB\u5DE5\u4F4D\u4E0E\u9910\u5385\u5728\u4E0A\u73ED\u65F6\u95F4\u6700\u5FD9\u3002","\u98DF\u7269\u3001\u65E7\u7269\u3001\u4E0D\u540C\u8BED\u8A00\u7684\u62DB\u724C\u5728\u68DA\u4E0B\u76F8\u9047\u3002\u66F4\u65B0\u540E\u9646\u5C9A\u80FD\u4F4F\u56DE\u644A\u4F4D\u65C1\u8FB9\uFF0C\u4EE3\u4EF7\u662F\u66F4\u9AD8\u7684\u623F\u79DF\u3002","\u5929\u6865\u8FDE\u7740\u4E24\u5EA7\u5854\u697C\uFF0C\u5730\u9762\u6709\u9152\u5E97\u548C\u77ED\u73ED\u3002\u6E05\u6668\u5230\u5C97\u7684\u4FDD\u6D01\u73ED\u957F\u8981\u4ECE\u8239\u5DE5\u91CC\u51FA\u53D1\u3002","\u5DE5\u88C5\u6309\u73ED\u6B21\u6536\u597D\uFF0C\u4E24\u5F20\u5E8A\u53EA\u9694\u4E00\u628A\u6905\u5B50\u3002\u6CBF\u5824\u8D70\uFF0C\u9694\u58C1\u662F\u5E26\u6CF3\u6C60\u7684\u72EC\u95E8\u4F4F\u5B85\u3002","\u516D\u4E2A\u6CF3\u6C60\u548C\u4E00\u6392\u72EC\u4EAB\u6C34\u9762\u7684\u5EAD\u9662\u3002\u6253\u5F00\u6B65\u6865\uFF0C\u770B\u770B\u54EA\u4E9B\u4F4F\u6237\u7684\u901A\u52E4\u8FD8\u9700\u8981\u7ED5\u884C\u3002","\u5C42\u5C42\u667E\u6652\u7684\u51FA\u79DF\u623F\u4E0E\u5BF9\u5CB8\u7684\u529E\u516C\u697C\u9694\u6C34\u76F8\u671B\u3002\u4F4F\u5F97\u8FD1\u4E0D\u4EE3\u8868\u8D70\u5F97\u8FD1\u3002","\u4FEE\u7406\u94FA\u548C\u5E06\u5E03\u884C\u63A5\u7740\u7801\u5934\u7684\u8BA2\u5355\u3002\u5357\u5CB8\u4E0D\u662F\u4E00\u6761\u7EAF\u7CB9\u7684\u4F11\u95F2\u5E26\u3002","\u5E97\u94FA\u697C\u4E0A\u8FD8\u6709\u65E9\u73ED\u4EBA\u7684\u5BB6\u3002\u8BD5\u7740\u5728\u5F00\u8239\u4EE5\u524D\u4ECE\u7530\u79BE\u5BB6\u53BB\u5317\u5CB8\u3002","\u516C\u5171\u8BCA\u6240\u4E0E\u9605\u89C8\u5BA4\u76F8\u90BB\uFF0C\u5317\u90E8\u5C45\u6C11\u590D\u8BCA\u65F6\u5374\u9700\u8981\u8DE8\u6CB3\u3002","\u65E9\u996D\u644A\u5728\u95E8\u5C97\u5916\uFF0C\u9001\u9910\u3001\u53D6\u4EF6\u548C\u667E\u6652\u5171\u7528\u540C\u4E00\u7247\u9662\u843D\u3002","\u524D\u5ECA\u3001\u5145\u7535\u8F66\u9053\u4E0E\u8349\u576A\u5360\u636E\u8857\u89D2\uFF0C\u5C4B\u540E\u7684\u5149\u4F0F\u548C\u8F66\u5E93\u670D\u52A1\u540C\u4E00\u6237\u4EBA\u5BB6\u3002","\u76C6\u683D\u3001\u7384\u5173\u4E0E\u552E\u8D27\u673A\u6324\u5728\u7535\u7EBF\u6746\u65C1\u7684\u7A84\u7F1D\u91CC\u3002\u5367\u5BA4\u6CBF\u8FDB\u6DF1\u5C55\u5F00\u3002","\u6298\u9876\u4E0E\u9AD8\u7A97\u4E0B\uFF0C\u82B1\u5E97\u548C\u9732\u53F0\u628A\u5BB6\u95E8\u53E3\u53D8\u6210\u4E86\u8DEF\u4EBA\u7684\u505C\u7559\u5904\u3002","\u70DF\u56F1\u548C\u51F8\u7A97\u7EF4\u6301\u8FDE\u7EED\u7684\u8857\u5899\uFF0C\u524D\u9662\u548C\u4E0D\u540C\u989C\u8272\u7684\u95E8\u628A\u6BCF\u5BB6\u5206\u5F00\u3002","\u7A84\u5C71\u5899\u671D\u5411\u6162\u884C\u9053\uFF0C\u80CC\u9762\u7D27\u9760\u62A4\u5CB8\u3002\u4ECE\u53F0\u9636\u53BB\u770B\u6E21\u8239\u3002","\u697C\u4E0B\u53EF\u7A7F\u884C\u7684\u67F1\u5ECA\u662F\u90BB\u5C45\u7684\u5BA2\u5385\uFF0C\u98DF\u9601\u548C\u82B1\u623F\u4E0D\u6015\u9635\u96E8\u3002","\u5207\u89D2\u8BA9\u51FA\u6B65\u884C\u8F6C\u89D2\uFF0C\u5916\u5708\u7684\u767E\u53F6\u7A97\u548C\u5185\u9662\u7684\u906E\u9634\u6811\u5404\u81EA\u7F13\u548C\u65E5\u6652\u3002","\u6728\u677F\u3001\u5C4B\u9762\u5149\u4F0F\u3001\u5171\u8015\u7566\u548C\u5730\u5E93\u5355\u8F66\u628A\u65E5\u5E38\u51FA\u884C\u4E0E\u79CD\u690D\u653E\u5728\u4E00\u8D77\u3002"],Hp=[["\u4E5D\u79CD\u95E8\u524D",[14,15,16,17,18,19,20,21,22]],["\u79DF\u5C4B\u5230\u91D1\u878D\u6E2F",[10,6,7]],["\u7801\u5934\u4E0E\u5EAD\u9662",[0,8,9,19]],["\u5DE5\u5382\u518D\u751F",[11,0,2]],["\u706F\u706B\u4E0E\u591C\u73ED",[1,6,12]],["\u516C\u5171\u751F\u6D3B",[3,4,13]],["\u9AD8\u5904\u4E0E\u4F4E\u5904",[5,1,8,9]]];function kM(i){let e=385,t=e*361,n=new Int32Array(t).fill(-1),s=new Int32Array(t),r=0,o=1,a=(_,m)=>Math.round(_)+192+e*(Math.round(m)+192),c=_=>_%e-192,l=_=>Math.floor(_/e)-192,h=a(x.x,x.z),u=h,f=1/0;s[0]=h,n[h]=h;let d=GM();for(;r<o;){let _=s[r++],m=c(_),g=l(_),y=gt(i.x-m,i.z-g);if(y<f&&(u=_,f=y,y<.81))break;for(let M of[1,-1,e,-e]){let S=_+M;n[S]===-1&&!d[S]&&(n[S]=_,s[o++]=S)}}let p=[];for(;u!==h;)p.push([c(u),l(u)]),u=n[u];return p.reverse()}var vf;function GM(){if(vf?.mask===x.mask)return vf;let i=new Uint8Array(385*361),e=([t,n,s,r],o=.36)=>{for(let a=Bt(-192,Math.ceil(n-o));a<=Lt(168,r+o);a++)i.fill(1,(a+192)*385+192+Bt(-192,Math.ceil(t-o)),(a+192)*385+193+Lt(192,Math.floor(s+o)))};for(let t of kf)e(t);for(let t of Ao)t.i||e([t.x-1.4,t.z-1.76,t.x+1.4,t.z-.3]);for(let t of[[-192,-192,-192,168],[192,-192,192,168],[-192,-192,192,-192],[-192,168,192,168],[147,-69.5,181,-46.5],[-192,68,-87.6,98],[87.6,68,192,98],[-76.4,68,x.mask&2?-11.8:76.4,98]])e(t);return x.mask&2&&e([-8.2,68,76.4,98]),x.mask&1||e([-141.5,-39.21,-136.5,-38.79]),i.mask=x.mask,vf=i}function go(i,e,t,n=!1){x.upper&&Jf(!1,Math.sign(x.x)||1),x.goal={name:i,x:e,z:t},An=n&&!x.layer&&!x.inRoom&&!Ft&&!$e&&!Sn&&!At,gh=An?kM(x.goal):[],Oe(An?"\u8DDF\u8D70\u4E2D \xB7 WASD \u53EF\u63A5\u624B":"\u5DF2\u6807\u8BB0 "+i)}function qm(){let i=$e?.x??(x.inRoom?kt[x.roomId][1]:x.x),e=$e?.z??(x.inRoom?kt[x.roomId][2]:x.z),t=[],n=x.goal,s=(c,l,h)=>(t.push([c,l,h]),t.length-1),r=(c,l,h)=>'<button data-go="'+s(c,l,h)+'">'+c+"</button>",o='<svg viewBox="-196 -196 392 368" class="atlas"><rect x="-192" y="-192" width="384" height="360" rx="13" fill="#ffebc7"/><path d="M-192 83H192" stroke="#74bbca" stroke-width="30"/>';for(let[c,l,h,u]of fi.roads)o+='<path stroke="#beb6a3" stroke-width="7" d="M'+c+" "+-l+"L"+h+" "+-u+'"/>';for(let[c,l]of fi.places.entries())for(let[h,u,f,d]of l.box){let p=s(l.name,l.entry[0],-l.entry[1]);o+='<g data-go="'+p+'"><rect x="'+h+'" y="'+-d+'" width="'+(f-h)+'" height="'+(d-u)+'" fill="#'+l.color+'" opacity="'+(x.seen.includes(c)?.89:.56)+'" rx="3"/><text x="'+(h+f)/2+'" y="'+(2-(u+d)/2)+'">'+(f-h<25?l.id:l.name)+"</text></g>"}for(let[c,l]of Ji.entries()){o+='<path fill="none" stroke="'+["#228476","#e78443","#436284","#913a66"][c]+'" stroke-width="2.3" d="'+["M-148 0H170","M174 40H23V44H174","M19 70L42 96","M-32 48H32"][c]+'"/>';for(let[h,u,f,d]of l.stops)f&&ae(h)<=192&&(o+='<circle data-go="'+s(l.layer?"M1  \u6F6E\u95E8  Quay":Tf(l,f,d),l.layer?26.5:h,l.layer?32:d)+'" cx="'+h+'" cy="'+u+'" r="2.8" fill="white" stroke="#244e48"/>')}let a=kt.map(([c,l,h],u)=>Ro[u]?.policyC&&!(x.mask&4)?"":(o+='<circle data-go="'+s(c,l,h)+'" cx="'+l+'" cy="'+h+'" r="2.3" fill="#ffce53" stroke="#61473c"/>',r(c,l,h))).join("");n&&(o+='<circle cx="'+n.x+'" cy="'+n.z+'" r="6" fill="none" stroke="#af3134" stroke-width="2"/>'),o+='<circle cx="'+i+'" cy="'+e+'" r="4" fill="#e44c37" stroke="white" stroke-width="1.8"/></svg>',Co("\u4EBA\u95F4\u70DF\u706B\u3000"+x.seen.length+" / 23","<p>"+Ya[Ti(i,e)]+"\u3000\xB7\u3000\u7EA2\u70B9\u662F\u4F60\uFF0C\u767D\u70B9\u662F\u8F66\u7AD9\uFF0C\u91D1\u70B9\u53EF\u5165\u5185\u3002\u9009\u5730\u70B9\u540E\u53EF\u8DDF\u8D70\u3002"+(n?"\u76EE\u6807\u3000"+n.name:"")+"</p>"+o+"<details><summary>\u8857\u574A\u5C0F\u4E8B \xB7 "+Object.keys(x.visitedStalls).length+' / 23</summary><div class="tiles">'+$i.map(([c,l,h])=>r(h,c,l)).join("")+'</div></details><h3>\u9AD8\u4F4E\u8857</h3><div class="tiles">'+r("\u6652\u84DD\u5ECA\u897F\u9636",-13,-148)+r("\u6652\u84DD\u5ECA\u4E1C\u68AF",4,-151)+r("\u65E7\u8F68\u9AD8\u53F0",-160,-155)+'</div><h3>\u7535\u8F66 \xB7 \u5DF4\u58EB \xB7 \u6E21\u8239 \xB7 \u5730\u4E0B</h3><div class="tiles">'+Ji.map(c=>c.layer?"":c.stops.filter(l=>l[2]).map(l=>r(Tf(c,l[2],l[3]),l[0],l[3])).join("")).join("")+Ao.filter(c=>!c.i).map(c=>r(c.label,c.x,c.z)).join("")+'</div><h3>\u95E8\u724C\u548C\u65E5\u5E38</h3><div class="tiles">'+a+r("\u4E95\u5DF7\u82B1\u5E8A",-145,-49)+r("\u7EA2\u90AE\u7B52",-141,-22)+r("\u67DA\u5B50\u6811",-145,-54)+r("\u8857\u8FB9\u82B1\u644A",40,-10)+r("\u591C\u5E02",125,-31)+r("\u6478\u6478\u67DA\u76AE",-147,-20)+r("\u5750\u5728\u6811\u4E0B",49,26)+r("\u897F\u57E0 \xB7 \u8239\u5DE5\u7076",-146,38)+'</div><h3>\u6563\u6B65\u7B7E</h3><div class="tiles">'+Hp.map(([c],l)=>'<button data-tour="'+l+'">'+c+"</button>").join("")+'</div><h3>\u5341\u6237\u5C45\u6C11 \xB7 \u6B64\u523B</h3><div class="tiles">'+zs.map(c=>r(Ln(c.id),c.o.position.x,c.o.position.z)).join("")+"</div>"),zn.scrollTop=0,zn.querySelectorAll("[data-tour]").forEach(c=>c.onclick=()=>{let[l,h]=Hp[+c.dataset.tour];Dt(l,"\u6309\u987A\u5E8F\u9009\u4E00\u7AD9\uFF0C\u6216\u6311\u559C\u6B22\u7684\u5730\u65B9\u5F00\u59CB\u3002",h.map(u=>{let f=fi.places[u];return[(x.seen.includes(u)?"\u2713 ":"")+f.name,()=>go(f.name,f.entry[0],-f.entry[1],!0)]}))}),zn.querySelectorAll("[data-go]").forEach(c=>c.onclick=()=>{let l=t[+c.dataset.go];Dt(l[0],Xv(...l)+"<p>\u76F4\u7EBF "+Math.round(gt(l[1]-i,l[2]-e))+" \u7C73\u3002\u5730\u9762\u6B65\u884C\u53EF\u81EA\u52A8\u8DDF\u8D70\uFF0C\u6309\u65B9\u5411\u952E\u8F6C\u52A8\u955C\u5934\u3002</p>",[["\u6807\u8BB0\u65B9\u5411",()=>go(...l)],["\u8DDF\u8D70\u81F3\u9644\u8FD1",()=>go(...l,!0)],["\u8857\u533A\u6863\u6848",()=>wo(Ti(l[1],l[2]))]])})}function wo(i){let e=fi.places[i],t=e.routes[x.mask],n=[["A \u4E95\u5DF7\u5F00\u95E8","\u6DF1\u591C\u7A7F\u884C\u7F29\u77ED\u8DEF\u7A0B\uFF0C\u4E5F\u4F1A\u5E26\u6765\u566A\u58F0\u3002"],["B \u767D\u6C99\u6B65\u6865","\u7A7F\u8D8A\u539F\u672C\u79C1\u7528\u7684\u5CB8\u7EBF\uFF0C\u6539\u53D8\u4E24\u5CB8\u53EF\u8FBE\u6027\u3002"],["C \u4E07\u8BED\u66F4\u65B0","\u9646\u5C9A\u642C\u5165\u5E02\u573A\u65C1\uFF0C\u6708\u652F\u51FA\u589E\u52A0 130 C\u3002"]];Co(e.name+"  /  \u57CE\u5E02\u672D\u8BB0","<p>"+Xm[i]+"</p><p>\u865A\u6784\u5B9E\u9A8C \xB7 \u539F\u89C4\u5212\u53F0\u8D26\uFF0C\u5E74\u4EE3 "+e.year+"\u3002\u5730\u5757 "+e.land+" \u33A1\u3000\u697C\u9762 "+e.gfa+" \u33A1\u3000\u8986\u76D6 "+e.bcr+"%\u3000\u5BB9\u79EF\u7387 "+e.far+"\u3000\u4F4F\u5B85 "+e.units+"\u3000\u5C97\u4F4D "+(e.jobs??"\u672A\u8BA1")+"\u3000\u8DDD\u897F\u57E0\u88C5\u5378\u53E3\uFF08\u76F4\u7EBF m\uFF09 "+e.truck+"</p><p>\u7AD9\u53E3 "+t.metro+" m\u3000\u8BCA\u6240 "+t.clinic+" m\u3000\u516C\u56ED "+t.park+" m</p><h3>\u653F\u7B56\u5B9E\u9A8C \xB7 \u53EF\u7EC4\u5408</h3>"+er(n.map(([s],r)=>(x.mask&1<<r?"\u2713 ":"")+s),"policy")+"<p>"+n.map(([,s])=>s).join(" ")+"</p><h3>\u5341\u6237\u6708\u8D26 \xB7 C</h3><table><tr><th>\u6237</th><th>\u33A1</th><th>\u6536\u5165</th><th>\u79DF\u91D1</th><th>\u7ED3\u4F59</th><th>\u901A\u52E4 min</th></tr>"+mi.map(s=>{let r=s.versions[x.mask];return"<tr>"+[s.name,r.area,s.wage,r.rent,r.balance,r.minutes].map(o=>"<td>"+o+"</td>").join("")+"</tr>"}).join("")+'</table><p>\u7ED3\u4F59\u6263\u9664\u79DF\u91D1\u3001\u5FC5\u8981\u652F\u51FA\u548C\u4EA4\u901A\u3002\u5B9E\u9A8C\u4F1A\u6309\u5DEE\u989D\u8C03\u6574\u94B1\u5305\uFF0C\u4FDD\u7559\u4E2A\u4EBA\u6D88\u8D39\u3002</p><h3>1935 \u2192 1985 \u2192 2026</h3><p>\u6C34\u8FD0\u548C\u7EBA\u7EC7\u50AC\u751F\u5DE5\u4EBA\u8857\u5DF7\uFF0C\u5317\u4FA7\u677F\u697C\u548C\u5B66\u6821\u968F\u4EBA\u53E3\u589E\u957F\u3002\u6E2F\u53E3\u9010\u6B65\u8F6C\u5411\u5546\u52A1\uFF0C\u4ED3\u5E93\u548C\u4F4E\u79DF\u5DE5\u4F4D\u9762\u4E34\u66F4\u65B0\u3002X \u67E5\u770B\u5730\u4E0A\u5730\u4E0B\u5256\u9762\u3002</p><div class="tiles">'+fi.places.map((s,r)=>'<button data-place="'+r+'">'+s.name+"</button>").join("")+"</div>"),tr("policy",s=>{if($e||x.inRoom||Ft||x.layer||ae(x.z-83)<16||qn({x:-139,z:-39})<4)return Dt("\u8BF7\u5148\u8D70\u5230\u5730\u9762\u5B89\u5168\u5904","\u8FC7\u6865\u3001\u4E58\u8F66\u3001\u5165\u5BA4\u548C\u95E8\u4E0B\u4E0D\u80FD\u5207\u6362\u3002");let r=x.mask;x.mask^=1<<s,mi.forEach((o,a)=>x.wallet[a]+=o.versions[x.mask].balance-o.versions[r].balance),An=!1,ti=!0,Rn(),wo(i)}),zn.querySelectorAll("[data-place]").forEach(s=>s.onclick=()=>wo(+s.dataset.place)),zn.scrollTop=0}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
