(()=>{var ku=0,Lc=1,zu=2;var ro=1,Gu=2,cr=3,_i=0,dn=1,Ie=2,ms=0,hr=1,Ji=2,Dc=3,Nc=4,Vu=5;var gs=100,Hu=101,Wu=102,Xu=103,qu=104,Yu=200,Zu=201,$u=202,Ju=203,Uc=204,Fc=205,Ku=206,ju=207,Qu=208,td=209,ed=210,nd=211,id=212,sd=213,rd=214,ia=0,sa=1,ra=2,Xs=3,oa=4,aa=5,la=6,ca=7,Oc=0,od=1,ad=2,xi=0,Bc=1,kc=2,zc=3,Gc=4,Vc=5,Hc=6,oo=7;var Wc=300,Li=301,Ki=302,ao=303,lo=304,qs=1e3,ui=1001,ha=1002,He=1003,Ba=1004;var Xc=1005;var Tn=1006,ld=1007;var Di=1008;var In=1009,qc=1010,Yc=1011,ur=1012,ka=1013,si=1014,Ln=1015,Vn=1016,za=1017,Ga=1018,_s=1020,Zc=35902,$c=35899,Jc=1021,Kc=1022,ri=1023,fi=1026,vi=1027,jc=1028,Va=1029,ji=1030,Ha=1031;var Wa=1033,co=33776,ho=33777,uo=33778,fo=33779,Xa=35840,qa=35841,Ya=35842,Za=35843,$a=36196,Ja=37492,Ka=37496,ja=37488,Qa=37489,po=37490,tl=37491,el=37808,nl=37809,il=37810,sl=37811,rl=37812,ol=37813,al=37814,ll=37815,cl=37816,hl=37817,ul=37818,dl=37819,fl=37820,pl=37821,ml=36492,gl=36494,_l=36495,xl=36283,vl=36284,mo=36285,yl=36286;var Ir=2300,ua=2301,ea=2302,yc=2303,Mc=2400,Sc=2401,bc=2402;var cd=3200;var Ml=0,hd=1,Ni="",Ue="srgb",Lr="srgb-linear",Dr="linear",Te="srgb";var na=7680;var ud=519,dd=512,fd=513,pd=514,Qc=515,md=516,gd=517,th=518,eh=519,nh=35044;var ih="300 es",Yn=2e3,Ys=2001;function Wf(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Xf={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xf.Float16Array=Float16Array);function qf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Nr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function _d(){let s=Nr("canvas");return s.style.display="block",s}var nu={},Zs=null;function Ur(...s){let t="THREE."+s.shift();Zs?Zs("log",t,...s):console.log(t,...s)}function xd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function $t(...s){s=xd(s);let t="THREE."+s.shift();if(Zs)Zs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Vt(...s){s=xd(s);let t="THREE."+s.shift();if(Zs)Zs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Zn(...s){let t=s.join(" ");t in nu||(nu[t]=!0,$t(...s))}function vd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var yd={[ia]:ia,[ra]:la,[oa]:oa,[Xs]:aa,[sa]:sa,[la]:ra,[ca]:ca,[aa]:Xs},pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ql=Math.PI/180,da=180/Math.PI;function Qi(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[s&255]+mn[s>>8&255]+mn[s>>16&255]+mn[s>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function le(s,t,e){return Math.max(t,Math.min(e,s))}function Yf(s,t){return(s%t+t)%t}function Yl(s,t,e){return(1-e)*s+e*t}function Sl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function bl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Md(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=bl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Sd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=bl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var ch=class ch{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ch.prototype.isVector2=!0;var ot=ch,mi=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],p=r[o+0],f=r[o+1],m=r[o+2],v=r[o+3];if(u!==v||l!==p||c!==f||h!==m){let d=l*p+c*f+h*m+u*v;d<0&&(p=-p,f=-f,m=-m,v=-v,d=-d);let _=1-a;if(d<.9995){let g=Math.acos(d),y=Math.sin(g);_=Math.sin(_*g)/y,a=Math.sin(a*g)/y,l=l*_+p*a,c=c*_+f*a,h=h*_+m*a,u=u*_+v*a}else{l=l*_+p*a,c=c*_+f*a,h=h*_+m*a,u=u*_+v*a;let g=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=g,c*=g,h*=g,u*=g}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],p=r[o+1],f=r[o+2],m=r[o+3];return t[e]=a*m+h*u+l*f-c*p,t[e+1]=l*m+h*p+c*u-a*f,t[e+2]=c*m+h*f+a*p-l*u,t[e+3]=h*m-a*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),p=l(n/2),f=l(i/2),m=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*f*m,this._y=c*f*u-p*h*m,this._z=c*h*m+p*f*u,this._w=c*h*u-p*f*m;break;case"YXZ":this._x=p*h*u+c*f*m,this._y=c*f*u-p*h*m,this._z=c*h*m-p*f*u,this._w=c*h*u+p*f*m;break;case"ZXY":this._x=p*h*u-c*f*m,this._y=c*f*u+p*h*m,this._z=c*h*m+p*f*u,this._w=c*h*u-p*f*m;break;case"ZYX":this._x=p*h*u-c*f*m,this._y=c*f*u+p*h*m,this._z=c*h*m-p*f*u,this._w=c*h*u+p*f*m;break;case"YZX":this._x=p*h*u+c*f*m,this._y=c*f*u+p*h*m,this._z=c*h*m-p*f*u,this._w=c*h*u-p*f*m;break;case"XZY":this._x=p*h*u-c*f*m,this._y=c*f*u-p*h*m,this._z=c*h*m+p*f*u,this._w=c*h*u+p*f*m;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+a+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},hh=class hh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Zl.copy(this).projectOnVector(t),this.sub(Zl)}reflect(t){return this.sub(Zl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hh.prototype.isVector3=!0;var B=hh,Zl=new B,iu=new mi,uh=class uh{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],m=n[8],v=i[0],d=i[3],_=i[6],g=i[1],y=i[4],M=i[7],S=i[2],b=i[5],x=i[8];return r[0]=o*v+a*g+l*S,r[3]=o*d+a*y+l*b,r[6]=o*_+a*M+l*x,r[1]=c*v+h*g+u*S,r[4]=c*d+h*y+u*b,r[7]=c*_+h*M+u*x,r[2]=p*v+f*g+m*S,r[5]=p*d+f*y+m*b,r[8]=p*_+f*M+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,f=c*r-o*l,m=e*u+n*p+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=p*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-a*e)*v,t[6]=f*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply($l.makeScale(t,e)),this}rotate(t){return Zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply($l.makeRotation(-t)),this}translate(t,e){return Zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply($l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};uh.prototype.isMatrix3=!0;var te=uh,$l=new te,su=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zf(){let s={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Te&&(i.r=Ri(i.r),i.g=Ri(i.g),i.b=Ri(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Te&&(i.r=Ws(i.r),i.g=Ws(i.g),i.b=Ws(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ni?Dr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Lr]:{primaries:t,whitePoint:n,transfer:Dr,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:n,transfer:Te,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),s}var ge=Zf();function Ri(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ws(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Es,fa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Es===void 0&&(Es=Nr("canvas")),Es.width=t.width,Es.height=t.height;let i=Es.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ri(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ri(e[n]/255)*255):e[n]=Ri(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$f=0,$s=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Qi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Jl(i[o].image)):r.push(Jl(i[o]))}else r=Jl(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Jl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?fa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var Jf=0,Kl=new B,wn=class s extends pi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ui,i=ui,r=Tn,o=Di,a=ri,l=In,c=s.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Qi(),this.name="",this.source=new $s(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kl).x}get height(){return this.source.getSize(Kl).y}get depth(){return this.source.getSize(Kl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qs:t.x=t.x-Math.floor(t.x);break;case ui:t.x=t.x<0?0:1;break;case ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qs:t.y=t.y-Math.floor(t.y);break;case ui:t.y=t.y<0?0:1;break;case ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Wc;wn.DEFAULT_ANISOTROPY=1;var dh=class dh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],m=l[9],v=l[2],d=l[6],_=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(m-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(m+d)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(f+1)/2,S=(_+1)/2,b=(h+p)/4,x=(u+v)/4,T=(m+d)/4;return y>M&&y>S?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=b/n,r=x/n):M>S?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=b/i,r=T/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=x/r,i=T/r),this.set(n,i,r,e),this}let g=Math.sqrt((d-m)*(d-m)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(g)<.001&&(g=1),this.x=(d-m)/g,this.y=(u-v)/g,this.z=(p-h)/g,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};dh.prototype.isVector4=!0;var Ee=dh,pa=class extends pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new wn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new $s(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends pa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fr=class extends wn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ma=class extends wn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Oa=class Oa{constructor(t,e,n,i,r,o,a,l,c,h,u,p,f,m,v,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,p,f,m,v,d)}set(t,e,n,i,r,o,a,l,c,h,u,p,f,m,v,d){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=p,_[3]=f,_[7]=m,_[11]=v,_[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Oa().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Rs.setFromMatrixColumn(t,0).length(),r=1/Rs.setFromMatrixColumn(t,1).length(),o=1/Rs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,f=o*u,m=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+m*c,e[5]=p-v*c,e[9]=-a*l,e[2]=v-p*c,e[6]=m+f*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,m=c*h,v=c*u;e[0]=p+v*a,e[4]=m*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-m,e[6]=v+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,m=c*h,v=c*u;e[0]=p-v*a,e[4]=-o*u,e[8]=m+f*a,e[1]=f+m*a,e[5]=o*h,e[9]=v-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,f=o*u,m=a*h,v=a*u;e[0]=l*h,e[4]=m*c-f,e[8]=p*c+v,e[1]=l*u,e[5]=v*c+p,e[9]=f*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,f=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=v-p*u,e[8]=m*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+m,e[10]=p-v*u}else if(t.order==="XZY"){let p=o*l,f=o*c,m=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+v,e[5]=o*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=a*h,e[10]=v*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kf,t,jf)}lookAt(t,e,n){let i=this.elements;return Dn.subVectors(t,e),Dn.lengthSq()===0&&(Dn.z=1),Dn.normalize(),Gi.crossVectors(n,Dn),Gi.lengthSq()===0&&(Math.abs(n.z)===1?Dn.x+=1e-4:Dn.z+=1e-4,Dn.normalize(),Gi.crossVectors(n,Dn)),Gi.normalize(),wo.crossVectors(Dn,Gi),i[0]=Gi.x,i[4]=wo.x,i[8]=Dn.x,i[1]=Gi.y,i[5]=wo.y,i[9]=Dn.y,i[2]=Gi.z,i[6]=wo.z,i[10]=Dn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],m=n[2],v=n[6],d=n[10],_=n[14],g=n[3],y=n[7],M=n[11],S=n[15],b=i[0],x=i[4],T=i[8],I=i[12],R=i[1],U=i[5],G=i[9],N=i[13],V=i[2],H=i[6],F=i[10],k=i[14],J=i[3],W=i[7],nt=i[11],ht=i[15];return r[0]=o*b+a*R+l*V+c*J,r[4]=o*x+a*U+l*H+c*W,r[8]=o*T+a*G+l*F+c*nt,r[12]=o*I+a*N+l*k+c*ht,r[1]=h*b+u*R+p*V+f*J,r[5]=h*x+u*U+p*H+f*W,r[9]=h*T+u*G+p*F+f*nt,r[13]=h*I+u*N+p*k+f*ht,r[2]=m*b+v*R+d*V+_*J,r[6]=m*x+v*U+d*H+_*W,r[10]=m*T+v*G+d*F+_*nt,r[14]=m*I+v*N+d*k+_*ht,r[3]=g*b+y*R+M*V+S*J,r[7]=g*x+y*U+M*H+S*W,r[11]=g*T+y*G+M*F+S*nt,r[15]=g*I+y*N+M*k+S*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],m=t[3],v=t[7],d=t[11],_=t[15],g=l*f-c*p,y=a*f-c*u,M=a*p-l*u,S=o*f-c*h,b=o*p-l*h,x=o*u-a*h;return e*(v*g-d*y+_*M)-n*(m*g-d*S+_*b)+i*(m*y-v*S+_*x)-r*(m*M-v*b+d*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],m=t[12],v=t[13],d=t[14],_=t[15],g=e*a-n*o,y=e*l-i*o,M=e*c-r*o,S=n*l-i*a,b=n*c-r*a,x=i*c-r*l,T=h*v-u*m,I=h*d-p*m,R=h*_-f*m,U=u*d-p*v,G=u*_-f*v,N=p*_-f*d,V=g*N-y*G+M*U+S*R-b*I+x*T;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/V;return t[0]=(a*N-l*G+c*U)*H,t[1]=(i*G-n*N-r*U)*H,t[2]=(v*x-d*b+_*S)*H,t[3]=(p*b-u*x-f*S)*H,t[4]=(l*R-o*N-c*I)*H,t[5]=(e*N-i*R+r*I)*H,t[6]=(d*M-m*x-_*y)*H,t[7]=(h*x-p*M+f*y)*H,t[8]=(o*G-a*R+c*T)*H,t[9]=(n*R-e*G-r*T)*H,t[10]=(m*b-v*M+_*g)*H,t[11]=(u*M-h*b-f*g)*H,t[12]=(a*I-o*U-l*T)*H,t[13]=(e*U-n*I+i*T)*H,t[14]=(v*y-m*S-d*g)*H,t[15]=(h*S-u*y+p*g)*H,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,f=r*h,m=r*u,v=o*h,d=o*u,_=a*u,g=l*c,y=l*h,M=l*u,S=n.x,b=n.y,x=n.z;return i[0]=(1-(v+_))*S,i[1]=(f+M)*S,i[2]=(m-y)*S,i[3]=0,i[4]=(f-M)*b,i[5]=(1-(p+_))*b,i[6]=(d+g)*b,i[7]=0,i[8]=(m+y)*x,i[9]=(d-g)*x,i[10]=(1-(p+v))*x,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Rs.set(i[0],i[1],i[2]).length(),a=Rs.set(i[4],i[5],i[6]).length(),l=Rs.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Qn.copy(this);let c=1/o,h=1/a,u=1/l;return Qn.elements[0]*=c,Qn.elements[1]*=c,Qn.elements[2]*=c,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=u,Qn.elements[9]*=u,Qn.elements[10]*=u,e.setFromRotationMatrix(Qn),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=Yn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),p=(e+t)/(e-t),f=(n+i)/(n-i),m,v;if(l)m=r/(o-r),v=o*r/(o-r);else if(a===Yn)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===Ys)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Yn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),p=-(e+t)/(e-t),f=-(n+i)/(n-i),m,v;if(l)m=1/(o-r),v=o/(o-r);else if(a===Yn)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===Ys)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Oa.prototype.isMatrix4=!0;var we=Oa,Rs=new B,Qn=new we,Kf=new B(0,0,0),jf=new B(1,1,1),Gi=new B,wo=new B,Dn=new B,ou=new we,au=new mi,Ci=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],p=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ou,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return au.setFromEuler(this),this.setFromQuaternion(au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ci.DEFAULT_ORDER="XYZ";var Js=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qf=0,lu=new B,Cs=new mi,bi=new we,Ao=new B,Mr=new B,tp=new B,ep=new mi,cu=new B(1,0,0),hu=new B(0,1,0),uu=new B(0,0,1),du={type:"added"},np={type:"removed"},Ps={type:"childadded",child:null},jl={type:"childremoved",child:null},Ql=!0,tc=!0,Cn=class s extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new B,e=new Ci,n=new mi,i=new B(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new we},normalMatrix:{value:new te}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=Ql,this.matrixWorldAutoUpdate=tc,this.matrixWorldNeedsUpdate=!1,this.layers=new Js,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(cu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return lu.copy(t).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ao.copy(t):Ao.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Mr,Ao,this.up):bi.lookAt(Ao,Mr,this.up),this.quaternion.setFromRotationMatrix(bi),i&&(bi.extractRotation(i.matrixWorld),Cs.setFromRotationMatrix(bi),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Vt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(du),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null):Vt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(np),jl.child=t,this.dispatchEvent(jl),jl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(du),Ps.child=t,this.dispatchEvent(Ps),Ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,t,tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),f=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ql}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ql=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),tc=t}};Cn.DEFAULT_UP=new B(0,1,0);var ut=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ip={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let d=e.getJointPose(v,n),_=this._getHandJoint(c,v);d!==null&&(_.matrix.fromArray(d.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=d.radius),_.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,m=.005;c.inputState.pinching&&p>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ip)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ut;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},os={h:0,s:0,l:0};function ec(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=ge.workingColorSpace){if(t=Yf(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ec(o,r,t+1/3),this.g=ec(o,r,t),this.b=ec(o,r,t-1/3)}return ge.colorSpaceToWorking(this,i),this}setStyle(t,e=Ue){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let n=bd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ri(t.r),this.g=Ri(t.g),this.b=Ri(t.b),this}copyLinearToSRGB(t){return this.r=Ws(t.r),this.g=Ws(t.g),this.b=Ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return ge.workingToColorSpace(gn.copy(this),t),Math.round(le(gn.r*255,0,255))*65536+Math.round(le(gn.g*255,0,255))*256+Math.round(le(gn.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(gn.copy(this),e);let n=gn.r,i=gn.g,r=gn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=Ue){ge.workingToColorSpace(gn.copy(this),t);let e=gn.r,n=gn.g,i=gn.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(os),ti.s===0&&(ti.h=os.h),os.s===0&&(os.h=ti.h);let n=Yl(ti.h,os.h,e),i=Yl(ti.s,os.s,e),r=Yl(ti.l,os.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new ee;ee.NAMES=bd;var us=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ci,this.environmentIntensity=1,this.environmentRotation=new Ci,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ei=new B,Ti=new B,nc=new B,wi=new B,Is=new B,Ls=new B,fu=new B,ic=new B,sc=new B,rc=new B,oc=new Ee,ac=new Ee,lc=new Ee,js=class s{constructor(t=new B,e=new B,n=new B){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),ei.subVectors(t,e),i.cross(ei);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){ei.subVectors(i,e),Ti.subVectors(n,e),nc.subVectors(t,e);let o=ei.dot(ei),a=ei.dot(Ti),l=ei.dot(nc),c=Ti.dot(Ti),h=Ti.dot(nc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-a*h)*p,m=(o*h-a*l)*p;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,wi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wi.x),l.addScaledVector(o,wi.y),l.addScaledVector(a,wi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return oc.setScalar(0),ac.setScalar(0),lc.setScalar(0),oc.fromBufferAttribute(t,e),ac.fromBufferAttribute(t,n),lc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(oc,r.x),o.addScaledVector(ac,r.y),o.addScaledVector(lc,r.z),o}static isFrontFacing(t,e,n,i){return ei.subVectors(n,e),Ti.subVectors(t,e),ei.cross(Ti).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),ei.cross(Ti).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;Is.subVectors(i,n),Ls.subVectors(r,n),ic.subVectors(t,n);let l=Is.dot(ic),c=Ls.dot(ic);if(l<=0&&c<=0)return e.copy(n);sc.subVectors(t,i);let h=Is.dot(sc),u=Ls.dot(sc);if(h>=0&&u<=h)return e.copy(i);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(Is,o);rc.subVectors(t,r);let f=Is.dot(rc),m=Ls.dot(rc);if(m>=0&&f<=m)return e.copy(r);let v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(Ls,a);let d=h*m-f*u;if(d<=0&&u-h>=0&&f-m>=0)return fu.subVectors(r,i),a=(u-h)/(u-h+(f-m)),e.copy(i).addScaledVector(fu,a);let _=1/(d+v+p);return o=v*_,a=p*_,e.copy(n).addScaledVector(Is,o).addScaledVector(Ls,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},$n=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ni):ni.fromBufferAttribute(r,o),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Eo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Eo.copy(n.boundingBox)),Eo.applyMatrix4(t.matrixWorld),this.union(Eo)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Sr),Ro.subVectors(this.max,Sr),Ds.subVectors(t.a,Sr),Ns.subVectors(t.b,Sr),Us.subVectors(t.c,Sr),!cc(sp,Ds,Ns,Us,Ro)))return!1;Vi.subVectors(Ns,Ds),Hi.subVectors(Us,Ns),as.subVectors(Ds,Us);let e=[0,-Vi.z,Vi.y,0,-Hi.z,Hi.y,0,-as.z,as.y,Vi.z,0,-Vi.x,Hi.z,0,-Hi.x,as.z,0,-as.x,-Vi.y,Vi.x,0,-Hi.y,Hi.x,0,-as.y,as.x,0];return cc(e,Ds,Ns,Us,Ro)?(Co.crossVectors(Vi,Hi),e=[Co.x,Co.y,Co.z],cc(e,Ds,Ns,Us,Ro)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ai=[new B,new B,new B,new B,new B,new B,new B,new B],ni=new B,Eo=new $n,Ds=new B,Ns=new B,Us=new B,Vi=new B,Hi=new B,as=new B,Sr=new B,Ro=new B,Co=new B,ls=new B,sp=[1,0,0,0,1,0,0,0,1];function cc(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ls.fromArray(s,r);let a=i.x*Math.abs(ls.x)+i.y*Math.abs(ls.y)+i.z*Math.abs(ls.z),l=t.dot(ls),c=e.dot(ls),h=n.dot(ls);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Ke=new B,Po=new ot,rp=0,Un=class extends pi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=nh,this.updateRanges=[],this.gpuType=Ln,this.version=0,this._normalizationScale=t!==void 0?bl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Po.fromBufferAttribute(this,e),Po.applyMatrix3(t),this.setXY(e,Po.x,Po.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix3(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyMatrix4(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.applyNormalMatrix(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ke.fromBufferAttribute(this,e),Ke.transformDirection(t),this.setXYZ(e,Ke.x,Ke.y,Ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Md(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sd(t,this.array)}};var Qs=class extends Un{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var tr=class extends Un{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var jt=class extends Un{constructor(t,e,n){super(new Float32Array(t),e,n)}},op=new $n,br=new B,hc=new B,er=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):op.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;br.subVectors(t,this.center);let e=br.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(br,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(hc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(br.copy(t.center).add(hc)),this.expandByPoint(br.copy(t.center).sub(hc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ap=0,qn=new we,uc=new Cn,Fs=new B,Nn=new $n,Tr=new $n,ci=new B,Io=new B,Lo=new B,Pe=class s extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ap++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wf(t)?tr:Qs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qn.makeRotationFromQuaternion(t),this.applyMatrix4(qn),this}rotateX(t){return qn.makeRotationX(t),this.applyMatrix4(qn),this}rotateY(t){return qn.makeRotationY(t),this.applyMatrix4(qn),this}rotateZ(t){return qn.makeRotationZ(t),this.applyMatrix4(qn),this}translate(t,e,n){return qn.makeTranslation(t,e,n),this.applyMatrix4(qn),this}scale(t,e,n){return qn.makeScale(t,e,n),this.applyMatrix4(qn),this}lookAt(t){return uc.lookAt(t),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fs).negate(),this.translate(Fs.x,Fs.y,Fs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new jt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Io.addVectors(this.boundingBox.min,Nn.min),Lo.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(Io),this.boundingBox.expandByPoint(Lo)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Vt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new er);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Vt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let n=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Tr.setFromBufferAttribute(a),this.morphTargetsRelative?(Io.addVectors(Nn.min,Tr.min),Lo.addVectors(Nn.max,Tr.max),Nn.expandByPoint(Io),Nn.expandByPoint(Lo)):(Nn.expandByPoint(Tr.min),Nn.expandByPoint(Tr.max))}Nn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)ci.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ci));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ci.fromBufferAttribute(a,c),l&&(Fs.fromBufferAttribute(t,c),ci.add(Fs)),i=Math.max(i,n.distanceToSquared(ci))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Vt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Vt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Un(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new B,l[I]=new B;let h=new B,u=new B,p=new B,f=new ot,m=new ot,v=new ot,d=new B,_=new B;function g(I,R,U){c[I]=c[R]=c[U]=1,h.fromBufferAttribute(n,I),u.fromBufferAttribute(n,R),p.fromBufferAttribute(n,U),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,R),v.fromBufferAttribute(r,U),u.sub(h),p.sub(h),m.sub(f),v.sub(f);let G=1/(m.x*v.y-v.x*m.y);isFinite(G)&&(d.copy(u).multiplyScalar(v.y).addScaledVector(p,-m.y).multiplyScalar(G),_.copy(p).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(G),a[I].add(d),a[R].add(d),a[U].add(d),l[I].add(_),l[R].add(_),l[U].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,R=y.length;I<R;++I){let U=y[I],G=U.start,N=U.count;for(let V=G,H=Math.min(t.count,G+N);V<H;V+=3)g(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let M=new B,S=new B,b=new B,x=new B;function T(I){b.fromBufferAttribute(i,I),x.copy(b);let R=a[I];M.copy(R),M.sub(b.multiplyScalar(b.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),S.crossVectors(x,R);let G=S.dot(l[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,G)}for(let I=0,R=n.count;I<R;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let i=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let p=0,f=t.count;p<f;p+=3){let m=t.getX(p+0),v=t.getX(p+1),d=t.getX(p+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,d),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,d),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ci.fromBufferAttribute(t,e),ci.normalize(),t.setXYZ(e,ci.x,ci.y,ci.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),f=0,m=0;for(let v=0,d=l.length;v<d;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*h;for(let _=0;_<h;_++)p[m++]=c[f++]}return new Un(p,h,u)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=t(p,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Or=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=nh,this.updateRanges=[],this.version=0,this.uuid=Qi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=pu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=pu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function pu(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Qi()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var bn=new B,nr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?bl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ur("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ur("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Md(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sd(t,this.data.array)}},dc=new B,lp=new B,cp=new te,ii=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=dc.subVectors(n,e).cross(lp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(dc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cp.getNormalMatrix(t),i=this.coplanarPoint(dc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},hp=0,Pi=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=hr,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uc,this.blendDst=Fc,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=na,this.stencilZFail=na,this.stencilZPass=na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ii().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ir=class extends Pi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Os,wr=new B,Bs=new B,ks=new B,zs=new ot,Ar=new ot,Td=new we,Do=new B,Er=new B,No=new B,mu=new ot,fc=new ot,gu=new ot,Br=class extends Cn{constructor(t=new ir){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new Pe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Or(e,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new nr(n,3,0,!1)),Os.setAttribute("uv",new nr(n,2,3,!1))}this.geometry=Os,this.material=t,this.center=new ot(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Vt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Bs.setFromMatrixScale(this.matrixWorld),Td.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Bs.multiplyScalar(-ks.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Uo(Do.set(-.5,-.5,0),ks,o,Bs,i,r),Uo(Er.set(.5,-.5,0),ks,o,Bs,i,r),Uo(No.set(.5,.5,0),ks,o,Bs,i,r),mu.set(0,0),fc.set(1,0),gu.set(1,1);let a=t.ray.intersectTriangle(Do,Er,No,!1,wr);if(a===null&&(Uo(Er.set(-.5,.5,0),ks,o,Bs,i,r),fc.set(0,1),a=t.ray.intersectTriangle(Do,No,Er,!1,wr),a===null))return;let l=t.ray.origin.distanceTo(wr);l<t.near||l>t.far||e.push({distance:l,point:wr.clone(),uv:js.getInterpolation(wr,Do,Er,No,mu,fc,gu,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Uo(s,t,e,n,i,r){zs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Ar.x=r*zs.x-i*zs.y,Ar.y=i*zs.x+r*zs.y):Ar.copy(zs),s.copy(t),s.x+=Ar.x,s.y+=Ar.y,s.applyMatrix4(Td)}var Ei=new B,pc=new B,Fo=new B,Oo=new B,kr=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){pc.copy(t).add(e).multiplyScalar(.5),Fo.copy(e).sub(t).normalize(),Oo.copy(this.origin).sub(pc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Fo),a=Oo.dot(this.direction),l=-Oo.dot(Fo),c=Oo.lengthSq(),h=Math.abs(1-o*o),u,p,f,m;if(h>0)if(u=o*l-a,p=o*a-l,m=r*h,u>=0)if(p>=-m)if(p<=m){let v=1/h;u*=v,p*=v,f=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p<=-m?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=m?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(pc).addScaledVector(Fo,p),f}intersectSphere(t,e){if(t.radius<0)return null;Ei.subVectors(t.center,this.origin);let n=Ei.dot(this.direction),i=Ei.dot(Ei)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,p=t.y-o.y,f=t.z-o.z,m=e.x-o.x,v=e.y-o.y,d=e.z-o.z,_=n.x-o.x,g=n.y-o.y,y=n.z-o.z,M=Math.abs(l),S=Math.abs(c),b=Math.abs(h),x,T,I,R,U,G,N,V,H,F,k,J;if(M>=S&&M>=b?(I=l,G=u,H=m,J=_,l>=0?(x=c,T=h,R=p,U=f,N=v,V=d,F=g,k=y):(x=h,T=c,R=f,U=p,N=d,V=v,F=y,k=g)):S>=b?(I=c,G=p,H=v,J=g,c>=0?(x=h,T=l,R=f,U=u,N=d,V=m,F=y,k=_):(x=l,T=h,R=u,U=f,N=m,V=d,F=_,k=y)):(I=h,G=f,H=d,J=y,h>=0?(x=l,T=c,R=u,U=p,N=m,V=v,F=_,k=g):(x=c,T=l,R=p,U=u,N=v,V=m,F=g,k=_)),I===0)return null;let W=x/I,nt=T/I,ht=1/I,vt=R-W*G,Yt=U-nt*G,K=N-W*H,xt=V-nt*H,Ct=F-W*J,kt=k-nt*J,Tt=Ct*xt-kt*K,Ot=vt*kt-Yt*Ct,Le=K*Yt-xt*vt;if(i){if(Tt<0||Ot<0||Le<0)return null}else if((Tt<0||Ot<0||Le<0)&&(Tt>0||Ot>0||Le>0))return null;let Xt=Tt+Ot+Le;if(Xt===0)return null;let he=ht*(Tt*G+Ot*H+Le*J);return(Xt>0?he<0:he>0)?null:this.at(he/Xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_n=class extends Pi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_u=new we,cs=new kr,Bo=new er,xu=new B,ko=new B,zo=new B,Go=new B,vu=new B,yu=new B,Mu=new B,Vo=new ot,Ho=new ot,Wo=new ot,mc=new Ee,Xo=new Ee,Su=new B,qo=new B,j=class extends Cn{constructor(t=new Pe,e=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Xo.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(mc.fromBufferAttribute(o[c],e),a?Xo.addScaledVector(mc,u):Xo.addScaledVector(mc.sub(n),u))}n.add(Xo)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(Bo.containsPoint(cs.origin)===!1&&(cs.intersectSphere(Bo,xu)===null||cs.origin.distanceToSquared(xu)>(t.far-t.near)**2))&&(_u.copy(r).invert(),cs.copy(t.ray).applyMatrix4(_u),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=p.length;m<v;m++){let d=p[m],_=o[d.materialIndex],g=Math.max(d.start,f.start),y=Math.min(a.count,Math.min(d.start+d.count,f.start+f.count));for(let M=g,S=y;M<S;M+=3){let b=a.getX(M),x=a.getX(M+1),T=a.getX(M+2);i=Yo(this,_,t,n,c,h,u,b,x,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=d.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let d=m,_=v;d<_;d+=3){let g=a.getX(d),y=a.getX(d+1),M=a.getX(d+2);i=Yo(this,o,t,n,c,h,u,g,y,M),i&&(i.faceIndex=Math.floor(d/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=p.length;m<v;m++){let d=p[m],_=o[d.materialIndex],g=Math.max(d.start,f.start),y=Math.min(l.count,Math.min(d.start+d.count,f.start+f.count));for(let M=g,S=y;M<S;M+=3){let b=M,x=M+1,T=M+2;i=Yo(this,_,t,n,c,h,u,b,x,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=d.materialIndex,e.push(i))}}else{let m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let d=m,_=v;d<_;d+=3){let g=d,y=d+1,M=d+2;i=Yo(this,o,t,n,c,h,u,g,y,M),i&&(i.faceIndex=Math.floor(d/3),e.push(i))}}}};function up(s,t,e,n,i,r,o,a){let l;if(t.side===dn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===_i,a),l===null)return null;qo.copy(a),qo.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(qo);return c<e.near||c>e.far?null:{distance:c,point:qo.clone(),object:s}}function Yo(s,t,e,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,ko),s.getVertexAttribute("position",l,zo),s.getVertexAttribute("position",c,Go);let h=up(s,t,e,n,ko,zo,Go,Su);if(h){let u=new B;js.getBarycoord(Su,ko,zo,Go,u),i&&(s.getVertexAttribute("uv",a,Vo),s.getVertexAttribute("uv",l,Ho),s.getVertexAttribute("uv",c,Wo),h.uv=new ot().addScaledVector(Vo,u.x).addScaledVector(Ho,u.y).addScaledVector(Wo,u.z)),r&&(s.getVertexAttribute("uv1",a,Vo),s.getVertexAttribute("uv1",l,Ho),s.getVertexAttribute("uv1",c,Wo),h.uv1=new ot().addScaledVector(Vo,u.x).addScaledVector(Ho,u.y).addScaledVector(Wo,u.z)),o&&(s.getVertexAttribute("normal",a,vu),s.getVertexAttribute("normal",l,yu),s.getVertexAttribute("normal",c,Mu),h.normal=new B().addScaledVector(vu,u.x).addScaledVector(yu,u.y).addScaledVector(Mu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new B,materialIndex:0};js.getNormal(ko,zo,Go,p.normal),h.face=p,h.barycoord=u}return h}var ga=class extends wn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=He,h=He,u,p){super(null,o,a,l,c,h,i,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hs=new er,dp=new ot(.5,.5),Zo=new B,Xi=class{constructor(t=new ii,e=new ii,n=new ii,i=new ii,r=new ii,o=new ii){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],f=r[7],m=r[8],v=r[9],d=r[10],_=r[11],g=r[12],y=r[13],M=r[14],S=r[15];if(i[0].setComponents(c-o,f-h,_-m,S-g).normalize(),i[1].setComponents(c+o,f+h,_+m,S+g).normalize(),i[2].setComponents(c+a,f+u,_+v,S+y).normalize(),i[3].setComponents(c-a,f-u,_-v,S-y).normalize(),n)i[4].setComponents(l,p,d,M).normalize(),i[5].setComponents(c-l,f-p,_-d,S-M).normalize();else if(i[4].setComponents(c-l,f-p,_-d,S-M).normalize(),e===Yn)i[5].setComponents(c+l,f+p,_+d,S+M).normalize();else if(e===Ys)i[5].setComponents(l,p,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){hs.center.set(0,0,0);let e=dp.distanceTo(t.center);return hs.radius=.7071067811865476+e,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Zo.x=i.normal.x>0?t.max.x:t.min.x,Zo.y=i.normal.y>0?t.max.y:t.min.y,Zo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Zo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bu=new we,_a=class s{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Xi),n[i].setFromProjectionMatrix(bu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Xi),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var zr=class extends wn{constructor(t=[],e=Li,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qe=class extends wn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class extends wn{constructor(t,e,n=si,i,r,o,a=He,l=He,c,h=fi,u=1){if(h!==fi&&h!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new $s(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Gr=class extends Ii{constructor(t,e=si,n=Li,i,r,o=He,a=He,l,c=fi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Vr=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fn=class s extends Pe{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,f=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,i,o,2),m("x","z","y",1,-1,t,n,-e,i,o,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2));function m(v,d,_,g,y,M,S,b,x,T,I){let R=M/x,U=S/T,G=M/2,N=S/2,V=b/2,H=x+1,F=T+1,k=0,J=0,W=new B;for(let nt=0;nt<F;nt++){let ht=nt*U-N;for(let vt=0;vt<H;vt++){let Yt=vt*R-G;W[v]=Yt*g,W[d]=ht*y,W[_]=V,c.push(W.x,W.y,W.z),W[v]=0,W[d]=0,W[_]=b>0?1:-1,h.push(W.x,W.y,W.z),u.push(vt/x),u.push(1-nt/T),k+=1}}for(let nt=0;nt<T;nt++)for(let ht=0;ht<x;ht++){let vt=p+ht+H*nt,Yt=p+ht+H*(nt+1),K=p+(ht+1)+H*(nt+1),xt=p+(ht+1)+H*nt;l.push(vt,Yt,xt),l.push(Yt,K,xt),J+=6}a.addGroup(f,J,I),f+=J,p+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},sr=class s extends Pe{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,p=e,f=2*u+p,m=n*2+r,v=i+1,d=new B,_=new B;for(let g=0;g<=m;g++){let y=0,M=0,S=0,b=0;if(g<=n){let I=g/n,R=I*Math.PI/2;M=-h-t*Math.cos(R),S=t*Math.sin(R),b=-t*Math.cos(R),y=I*u}else if(g<=n+r){let I=(g-n)/r;M=-h+I*e,S=t,b=0,y=u+I*p}else{let I=(g-n-r)/n,R=I*Math.PI/2;M=h+t*Math.sin(R),S=t*Math.cos(R),b=t*Math.sin(R),y=u+p+I*u}let x=Math.max(0,Math.min(1,y/f)),T=0;g===0?T=-.5/i:g===m&&(T=.5/i);for(let I=0;I<=i;I++){let R=I/i,U=R*Math.PI*2,G=Math.sin(U),N=Math.cos(U);_.x=-S*N,_.y=M,_.z=S*G,a.push(_.x,_.y,_.z),d.set(-S*N,b,S*G),d.normalize(),l.push(d.x,d.y,d.z),c.push(R+T,x)}if(g>0){let I=(g-1)*v;for(let R=0;R<i;R++){let U=I+R,G=I+R+1,N=g*v+R,V=g*v+R+1;o.push(U,G,N),o.push(G,V,N)}}}this.setIndex(o),this.setAttribute("position",new jt(a,3)),this.setAttribute("normal",new jt(l,3)),this.setAttribute("uv",new jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},On=class s extends Pe{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new B,h=new ot;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("normal",new jt(a,3)),this.setAttribute("uv",new jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_e=class s extends Pe{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],p=[],f=[],m=0,v=[],d=n/2,_=0;g(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(p,3)),this.setAttribute("uv",new jt(f,2));function g(){let M=new B,S=new B,b=0,x=(e-t)/n;for(let T=0;T<=r;T++){let I=[],R=T/r,U=R*(e-t)+t;for(let G=0;G<=i;G++){let N=G/i,V=N*l+a,H=Math.sin(V),F=Math.cos(V);S.x=U*H,S.y=-R*n+d,S.z=U*F,u.push(S.x,S.y,S.z),M.set(H,x,F).normalize(),p.push(M.x,M.y,M.z),f.push(N,1-R),I.push(m++)}v.push(I)}for(let T=0;T<i;T++)for(let I=0;I<r;I++){let R=v[I][T],U=v[I+1][T],G=v[I+1][T+1],N=v[I][T+1];(t>0||I!==0)&&(h.push(R,U,N),b+=3),(e>0||I!==r-1)&&(h.push(U,G,N),b+=3)}c.addGroup(_,b,0),_+=b}function y(M){let S=m,b=new ot,x=new B,T=0,I=M===!0?t:e,R=M===!0?1:-1;for(let G=1;G<=i;G++)u.push(0,d*R,0),p.push(0,R,0),f.push(.5,.5),m++;let U=m;for(let G=0;G<=i;G++){let V=G/i*l+a,H=Math.cos(V),F=Math.sin(V);x.x=I*F,x.y=d*R,x.z=I*H,u.push(x.x,x.y,x.z),p.push(0,R,0),b.x=H*.5+.5,b.y=F*.5*R+.5,f.push(b.x,b.y),m++}for(let G=0;G<i;G++){let N=S+G,V=U+G;M===!0?h.push(V,V+1,N):h.push(V+1,V,N),T+=3}c.addGroup(_,T,M===!0?1:2),_+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gi=class s extends _e{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],p=n[i+1]-h,f=(o-h)/p;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new ot:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new B,i=[],r=[],o=[],a=new B,l=new we;for(let f=0;f<=t;f++){let m=f/t;i[f]=this.getTangentAt(m,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(le(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,m))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(le(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(i[m],f*m)),o[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},rr=class extends Bn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ot){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xa=class extends rr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sh(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,f*=h,i(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Tu=new B,wu=new B,gc=new sh,_c=new sh,xc=new sh,un=class extends Bn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new B){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(wu.subVectors(i[0],i[1]).add(i[0]),c=wu);let u=i[a%r],p=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Tu.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Tu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(p),f),d=Math.pow(p.distanceToSquared(h),f);v<1e-4&&(v=1),m<1e-4&&(m=v),d<1e-4&&(d=v),gc.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,m,v,d),_c.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,m,v,d),xc.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,m,v,d)}else this.curveType==="catmullrom"&&(gc.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),_c.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),xc.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(gc.calc(l),_c.calc(l),xc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new B().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Au(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function fp(s,t){let e=1-s;return e*e*t}function pp(s,t){return 2*(1-s)*s*t}function mp(s,t){return s*s*t}function Cr(s,t,e,n){return fp(s,t)+pp(s,e)+mp(s,n)}function gp(s,t){let e=1-s;return e*e*e*t}function _p(s,t){let e=1-s;return 3*e*e*s*t}function xp(s,t){return 3*(1-s)*s*s*t}function vp(s,t){return s*s*s*t}function Pr(s,t,e,n,i){return gp(s,t)+_p(s,e)+xp(s,n)+vp(s,i)}var Hr=class extends Bn{constructor(t=new ot,e=new ot,n=new ot,i=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ot){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(t,i.x,r.x,o.x,a.x),Pr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},va=class extends Bn{constructor(t=new B,e=new B,n=new B,i=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new B){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Pr(t,i.x,r.x,o.x,a.x),Pr(t,i.y,r.y,o.y,a.y),Pr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wr=class extends Bn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends Bn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xr=class extends Bn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Cr(t,i.x,r.x,o.x),Cr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends Bn{constructor(t=new B,e=new B,n=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new B){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Cr(t,i.x,r.x,o.x),Cr(t,i.y,r.y,o.y),Cr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends Bn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Au(a,l.x,c.x,h.x,u.x),Au(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ot().fromArray(i))}return this}},Ma=Object.freeze({__proto__:null,ArcCurve:xa,CatmullRomCurve3:un,CubicBezierCurve:Hr,CubicBezierCurve3:va,EllipseCurve:rr,LineCurve:Wr,LineCurve3:ya,QuadraticBezierCurve:Xr,QuadraticBezierCurve3:qr,SplineCurve:Yr}),Sa=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ma[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Ma[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},ds=class extends Sa{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Wr(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Xr(this.currentPoint.clone(),new ot(t,e),new ot(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new Hr(this.currentPoint.clone(),new ot(t,e),new ot(n,i),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Yr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new rr(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},an=class extends ds{constructor(t){super(t),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new ds().fromJSON(i))}return this}};function yp(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=wd(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=wp(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,u=l;for(let p=e;p<i;p+=e){let f=s[p],m=s[p+1];f<a&&(a=f),m<l&&(l=m),f>h&&(h=f),m>u&&(u=m)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Zr(r,o,e,a,l,c,0),o}function wd(s,t,e,n,i){let r;if(i===Fp(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=Eu(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Eu(o/n|0,s[o],s[o+1],r);return r&&or(r,r.next)&&(Jr(r),r=r.next),r}function fs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(or(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Jr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Pp(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Sp(s,n,i,r):Mp(s)){t.push(l.i,s.i,c.i),Jr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=bp(fs(s),t),Zr(s,t,e,n,i,r,2)):o===2&&Tp(s,t,e,n,i,r):Zr(fs(s),t,e,n,i,r,1);break}}}function Mp(s){let t=s.prev,e=s,n=s.next;if(Ve(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),p=Math.max(i,r,o),f=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=p&&m.y>=u&&m.y<=f&&Rr(i,a,r,l,o,c,m.x,m.y)&&Ve(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Sp(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ve(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,p=o.y,f=Math.min(a,l,c),m=Math.min(h,u,p),v=Math.max(a,l,c),d=Math.max(h,u,p),_=Tc(f,m,t,e,n),g=Tc(v,d,t,e,n),y=s.prevZ,M=s.nextZ;for(;y&&y.z>=_&&M&&M.z<=g;){if(y.x>=f&&y.x<=v&&y.y>=m&&y.y<=d&&y!==i&&y!==o&&Rr(a,h,l,u,c,p,y.x,y.y)&&Ve(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=f&&M.x<=v&&M.y>=m&&M.y<=d&&M!==i&&M!==o&&Rr(a,h,l,u,c,p,M.x,M.y)&&Ve(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=_;){if(y.x>=f&&y.x<=v&&y.y>=m&&y.y<=d&&y!==i&&y!==o&&Rr(a,h,l,u,c,p,y.x,y.y)&&Ve(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=g;){if(M.x>=f&&M.x<=v&&M.y>=m&&M.y<=d&&M!==i&&M!==o&&Rr(a,h,l,u,c,p,M.x,M.y)&&Ve(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function bp(s,t){let e=s;do{let n=e.prev,i=e.next.next;!or(n,i)&&Ed(n,e,e.next,i)&&$r(n,i)&&$r(i,n)&&(t.push(n.i,e.i,i.i),Jr(e),Jr(e.next),e=s=i),e=e.next}while(e!==s);return fs(e)}function Tp(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Dp(o,a)){let l=Rd(o,a);o=fs(o,o.next),l=fs(l,l.next),Zr(o,t,e,n,i,r,0),Zr(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function wp(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=wd(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(Lp(c))}i.sort(Ap);for(let r=0;r<i.length;r++)e=Ep(i[r],e);return e}function Ap(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function Ep(s,t){let e=Rp(s,t);if(!e)return t;let n=Rd(e,s);return fs(n,n.next),fs(e,e.next)}function Rp(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(or(s,e))return e;do{if(or(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ad(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);$r(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Cp(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Cp(s,t){return Ve(s.prev,s,t.prev)<0&&Ve(t.next,s,s.next)<0}function Pp(s,t,e,n){let i=s;do i.z===0&&(i.z=Tc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Ip(i)}function Ip(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function Tc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Lp(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ad(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Rr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Ad(s,t,e,n,i,r,o,a)}function Dp(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Np(s,t)&&($r(s,t)&&$r(t,s)&&Up(s,t)&&(Ve(s.prev,s,t.prev)||Ve(s,t.prev,t))||or(s,t)&&Ve(s.prev,s,s.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function or(s,t){return s.x===t.x&&s.y===t.y}function Ed(s,t,e,n){let i=Jo(Ve(s,t,e)),r=Jo(Ve(s,t,n)),o=Jo(Ve(e,n,s)),a=Jo(Ve(e,n,t));return!!(i!==r&&o!==a||i===0&&$o(s,e,t)||r===0&&$o(s,n,t)||o===0&&$o(e,s,n)||a===0&&$o(e,t,n))}function $o(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Jo(s){return s>0?1:s<0?-1:0}function Np(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Ed(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function $r(s,t){return Ve(s.prev,s,s.next)<0?Ve(s,t,s.next)>=0&&Ve(s,s.prev,t)>=0:Ve(s,t,s.prev)<0||Ve(s,s.next,t)<0}function Up(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Rd(s,t){let e=wc(s.i,s.x,s.y),n=wc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Eu(s,t,e,n){let i=wc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Jr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function wc(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fp(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Ac=class{static triangulate(t,e,n=2){return yp(t,e,n)}},di=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Ru(t),Cu(n,t);let o=t.length;e.forEach(Ru);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Cu(n,e[l]);let a=Ac.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ru(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Cu(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Pn=class s extends Pe{constructor(t=new an([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new jt(i,3)),this.setAttribute("uv",new jt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,g=e.UVGenerator!==void 0?e.UVGenerator:Op,y,M=!1,S,b,x,T;if(_){y=_.getSpacedPoints(h),M=!0,p=!1;let rt=_.isCatmullRomCurve3?_.closed:!1;S=_.computeFrenetFrames(h,rt),b=new B,x=new B,T=new B}p||(d=0,f=0,m=0,v=0);let I=a.extractPoints(c),R=I.shape,U=I.holes;!di.isClockWise(R)&&(R=R.reverse());for(let rt=0,gt=U.length;rt<gt;rt++){let ft=U[rt];di.isClockWise(ft)&&(U[rt]=ft.reverse())}function N(rt){let ft=10000000000000001e-36,It=rt[0];for(let bt=1;bt<=rt.length;bt++){let ne=bt%rt.length,zt=rt[ne],ue=zt.x-It.x,pe=zt.y-It.y,Me=ue*ue+pe*pe,z=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(It.x),Math.abs(It.y)),$e=ft*z*z;if(Me<=$e){rt.splice(ne,1),bt--;continue}It=zt}}N(R),U.forEach(N);let V=U.length,H=R;for(let rt=0;rt<V;rt++){let gt=U[rt];R=R.concat(gt)}function F(rt,gt,ft){return gt||Vt("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(gt,ft)}let k=R.length;function J(rt,gt,ft){let It,bt,ne,zt=rt.x-gt.x,ue=rt.y-gt.y,pe=ft.x-rt.x,Me=ft.y-rt.y,z=zt*zt+ue*ue,$e=zt*Me-ue*pe;if(Math.abs($e)>Number.EPSILON){let de=Math.sqrt(z),De=Math.sqrt(pe*pe+Me*Me),pt=gt.x-ue/de,Xe=gt.y+zt/de,qt=ft.x-Me/De,Kt=ft.y+pe/De,C=((qt-pt)*Me-(Kt-Xe)*pe)/(zt*Me-ue*pe);It=pt+zt*C-rt.x,bt=Xe+ue*C-rt.y;let w=It*It+bt*bt;if(w<=2)return new ot(It,bt);ne=Math.sqrt(w/2)}else{let de=!1;zt>Number.EPSILON?pe>Number.EPSILON&&(de=!0):zt<-Number.EPSILON?pe<-Number.EPSILON&&(de=!0):Math.sign(ue)===Math.sign(Me)&&(de=!0),de?(It=-ue,bt=zt,ne=Math.sqrt(z)):(It=zt,bt=ue,ne=Math.sqrt(z/2))}return new ot(It/ne,bt/ne)}let W=[];for(let rt=0,gt=H.length,ft=gt-1,It=rt+1;rt<gt;rt++,ft++,It++)ft===gt&&(ft=0),It===gt&&(It=0),W[rt]=J(H[rt],H[ft],H[It]);let nt=[],ht,vt=W.concat();for(let rt=0,gt=V;rt<gt;rt++){let ft=U[rt];ht=[];for(let It=0,bt=ft.length,ne=bt-1,zt=It+1;It<bt;It++,ne++,zt++)ne===bt&&(ne=0),zt===bt&&(zt=0),ht[It]=J(ft[It],ft[ne],ft[zt]);nt.push(ht),vt=vt.concat(ht)}let Yt;if(d===0)Yt=di.triangulateShape(H,U);else{let rt=[],gt=[];for(let ft=0;ft<d;ft++){let It=ft/d,bt=f*Math.cos(It*Math.PI/2),ne=m*Math.sin(It*Math.PI/2)+v;for(let zt=0,ue=H.length;zt<ue;zt++){let pe=F(H[zt],W[zt],ne);Ot(pe.x,pe.y,-bt),It===0&&rt.push(pe)}for(let zt=0,ue=V;zt<ue;zt++){let pe=U[zt];ht=nt[zt];let Me=[];for(let z=0,$e=pe.length;z<$e;z++){let de=F(pe[z],ht[z],ne);Ot(de.x,de.y,-bt),It===0&&Me.push(de)}It===0&&gt.push(Me)}}Yt=di.triangulateShape(rt,gt)}let K=Yt.length,xt=m+v;for(let rt=0;rt<k;rt++){let gt=p?F(R[rt],vt[rt],xt):R[rt];M?(x.copy(S.normals[0]).multiplyScalar(gt.x),b.copy(S.binormals[0]).multiplyScalar(gt.y),T.copy(y[0]).add(x).add(b),Ot(T.x,T.y,T.z)):Ot(gt.x,gt.y,0)}for(let rt=1;rt<=h;rt++)for(let gt=0;gt<k;gt++){let ft=p?F(R[gt],vt[gt],xt):R[gt];M?(x.copy(S.normals[rt]).multiplyScalar(ft.x),b.copy(S.binormals[rt]).multiplyScalar(ft.y),T.copy(y[rt]).add(x).add(b),Ot(T.x,T.y,T.z)):Ot(ft.x,ft.y,u/h*rt)}for(let rt=d-1;rt>=0;rt--){let gt=rt/d,ft=f*Math.cos(gt*Math.PI/2),It=m*Math.sin(gt*Math.PI/2)+v;for(let bt=0,ne=H.length;bt<ne;bt++){let zt=F(H[bt],W[bt],It);Ot(zt.x,zt.y,u+ft)}for(let bt=0,ne=U.length;bt<ne;bt++){let zt=U[bt];ht=nt[bt];for(let ue=0,pe=zt.length;ue<pe;ue++){let Me=F(zt[ue],ht[ue],It);M?Ot(Me.x,Me.y+y[h-1].y,y[h-1].x+ft):Ot(Me.x,Me.y,u+ft)}}}Ct(),kt();function Ct(){let rt=i.length/3;if(p){let gt=0,ft=k*gt;for(let It=0;It<K;It++){let bt=Yt[It];Le(bt[2]+ft,bt[1]+ft,bt[0]+ft)}gt=h+d*2,ft=k*gt;for(let It=0;It<K;It++){let bt=Yt[It];Le(bt[0]+ft,bt[1]+ft,bt[2]+ft)}}else{for(let gt=0;gt<K;gt++){let ft=Yt[gt];Le(ft[2],ft[1],ft[0])}for(let gt=0;gt<K;gt++){let ft=Yt[gt];Le(ft[0]+k*h,ft[1]+k*h,ft[2]+k*h)}}n.addGroup(rt,i.length/3-rt,0)}function kt(){let rt=i.length/3,gt=0;Tt(H,gt),gt+=H.length;for(let ft=0,It=U.length;ft<It;ft++){let bt=U[ft];Tt(bt,gt),gt+=bt.length}n.addGroup(rt,i.length/3-rt,1)}function Tt(rt,gt){let ft=rt.length;for(;--ft>=0;){let It=ft,bt=ft-1;bt<0&&(bt=rt.length-1);for(let ne=0,zt=h+d*2;ne<zt;ne++){let ue=k*ne,pe=k*(ne+1),Me=gt+It+ue,z=gt+bt+ue,$e=gt+bt+pe,de=gt+It+pe;Xt(Me,z,$e,de)}}}function Ot(rt,gt,ft){l.push(rt),l.push(gt),l.push(ft)}function Le(rt,gt,ft){he(rt),he(gt),he(ft);let It=i.length/3,bt=g.generateTopUV(n,i,It-3,It-2,It-1);ve(bt[0]),ve(bt[1]),ve(bt[2])}function Xt(rt,gt,ft,It){he(rt),he(gt),he(It),he(gt),he(ft),he(It);let bt=i.length/3,ne=g.generateSideWallUV(n,i,bt-6,bt-3,bt-2,bt-1);ve(ne[0]),ve(ne[1]),ve(ne[3]),ve(ne[1]),ve(ne[2]),ve(ne[3])}function he(rt){i.push(l[rt*3+0]),i.push(l[rt*3+1]),i.push(l[rt*3+2])}function ve(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Bp(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ma[i.type]().fromJSON(i)),new s(n,t.options)}},Op={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ot(r,o),new ot(a,l),new ot(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],p=t[i*3],f=t[i*3+1],m=t[i*3+2],v=t[r*3],d=t[r*3+1],_=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ot(o,1-l),new ot(c,1-u),new ot(p,1-m),new ot(v,1-_)]:[new ot(a,1-l),new ot(h,1-u),new ot(f,1-m),new ot(d,1-_)]}};function Bp(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Kr=class s extends Pe{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=le(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new B,p=new ot,f=new B,m=new B,v=new B,d=0,_=0;for(let g=0;g<=t.length-1;g++)switch(g){case 0:d=t[g+1].x-t[g].x,_=t[g+1].y-t[g].y,f.x=_*1,f.y=-d,f.z=_*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:d=t[g+1].x-t[g].x,_=t[g+1].y-t[g].y,f.x=_*1,f.y=-d,f.z=_*0,m.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(m)}for(let g=0;g<=e;g++){let y=n+g*h*i,M=Math.sin(y),S=Math.cos(y);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*M,u.y=t[b].y,u.z=t[b].x*S,o.push(u.x,u.y,u.z),p.x=g/e,p.y=b/(t.length-1),a.push(p.x,p.y);let x=l[3*b+0]*M,T=l[3*b+1],I=l[3*b+0]*S;c.push(x,T,I)}}for(let g=0;g<e;g++)for(let y=0;y<t.length-1;y++){let M=y+g*t.length,S=M,b=M+t.length,x=M+t.length+1,T=M+1;r.push(S,b,T),r.push(x,T,b)}this.setIndex(r),this.setAttribute("position",new jt(o,3)),this.setAttribute("uv",new jt(a,2)),this.setAttribute("normal",new jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var kn=class s extends Pe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,p=e/l,f=[],m=[],v=[],d=[];for(let _=0;_<h;_++){let g=_*p-o;for(let y=0;y<c;y++){let M=y*u-r;m.push(M,-g,0),v.push(0,0,1),d.push(y/a),d.push(1-_/l)}}for(let _=0;_<l;_++)for(let g=0;g<a;g++){let y=g+c*_,M=g+c*(_+1),S=g+1+c*(_+1),b=g+1+c*_;f.push(y,M,b),f.push(M,S,b)}this.setIndex(f),this.setAttribute("position",new jt(m,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var jr=class s extends Pe{constructor(t=new an([new ot(0,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new jt(i,3)),this.setAttribute("normal",new jt(r,3)),this.setAttribute("uv",new jt(o,2));function c(h){let u=i.length/3,p=h.extractPoints(e),f=p.shape,m=p.holes;di.isClockWise(f)===!1&&(f=f.reverse());for(let d=0,_=m.length;d<_;d++){let g=m[d];di.isClockWise(g)===!0&&(m[d]=g.reverse())}let v=di.triangulateShape(f,m);for(let d=0,_=m.length;d<_;d++){let g=m[d];f=f.concat(g)}for(let d=0,_=f.length;d<_;d++){let g=f[d];i.push(g.x,g.y,0),r.push(0,0,1),o.push(g.x,g.y)}for(let d=0,_=v.length;d<_;d++){let g=v[d],y=g[0]+u,M=g[1]+u,S=g[2]+u;n.push(y,M,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return kp(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function kp(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var tn=class s extends Pe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,p=new B,f=[],m=[],v=[],d=[];for(let _=0;_<=n;_++){let g=[],y=_/n,M=o+y*a,S=t*Math.cos(M),b=Math.sqrt(t*t-S*S),x=0;_===0&&o===0?x=.5/e:_===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let I=T/e,R=i+I*r;u.x=-b*Math.cos(R),u.y=S,u.z=b*Math.sin(R),m.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),d.push(I+x,1-y),g.push(c++)}h.push(g)}for(let _=0;_<n;_++)for(let g=0;g<e;g++){let y=h[_][g+1],M=h[_][g],S=h[_+1][g],b=h[_+1][g+1];(_!==0||o>0)&&f.push(y,M,b),(_!==n-1||l<Math.PI)&&f.push(M,S,b)}this.setIndex(f),this.setAttribute("position",new jt(m,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var xe=class s extends Pe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],p=new B,f=new B,m=new B;for(let v=0;v<=n;v++){let d=o+v/n*a;for(let _=0;_<=i;_++){let g=_/i*r;f.x=(t+e*Math.cos(d))*Math.cos(g),f.y=(t+e*Math.cos(d))*Math.sin(g),f.z=e*Math.sin(d),c.push(f.x,f.y,f.z),p.x=t*Math.cos(g),p.y=t*Math.sin(g),m.subVectors(f,p).normalize(),h.push(m.x,m.y,m.z),u.push(_/i),u.push(v/n)}}for(let v=1;v<=n;v++)for(let d=1;d<=i;d++){let _=(i+1)*v+d-1,g=(i+1)*(v-1)+d-1,y=(i+1)*(v-1)+d,M=(i+1)*v+d;l.push(_,g,M),l.push(g,y,M)}this.setIndex(l),this.setAttribute("position",new jt(c,3)),this.setAttribute("normal",new jt(h,3)),this.setAttribute("uv",new jt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var xn=class s extends Pe{constructor(t=new qr(new B(-1,-1,0),new B(-1,1,0),new B(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new B,l=new B,c=new ot,h=new B,u=[],p=[],f=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new jt(u,3)),this.setAttribute("normal",new jt(p,3)),this.setAttribute("uv",new jt(f,2));function v(){for(let y=0;y<e;y++)d(y);d(r===!1?e:0),g(),_()}function d(y){h=t.getPointAt(y/e,h);let M=o.normals[y],S=o.binormals[y];for(let b=0;b<=i;b++){let x=b/i*Math.PI*2,T=Math.sin(x),I=-Math.cos(x);l.x=I*M.x+T*S.x,l.y=I*M.y+T*S.y,l.z=I*M.z+T*S.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function _(){for(let y=1;y<=e;y++)for(let M=1;M<=i;M++){let S=(i+1)*(y-1)+(M-1),b=(i+1)*y+(M-1),x=(i+1)*y+M,T=(i+1)*(y-1)+M;m.push(S,b,T),m.push(b,x,T)}}function g(){for(let y=0;y<=e;y++)for(let M=0;M<=i;M++)c.x=y/e,c.y=M/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Ma[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function xs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Pu(i))i.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Pu(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function vn(s){let t={};for(let e=0;e<s.length;e++){let n=xs(s[e]);for(let i in n)t[i]=n[i]}return t}function Pu(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function zp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function rh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Cd={clone:xs,merge:vn},Gp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends Pi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gp,this.fragmentShader=Vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=zp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new ee().setHex(i.value);break;case"v2":this.uniforms[n].value=new ot().fromArray(i.value);break;case"v3":this.uniforms[n].value=new B().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ee().fromArray(i.value);break;case"m3":this.uniforms[n].value=new te().fromArray(i.value);break;case"m4":this.uniforms[n].value=new we().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ba=class extends zn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qi=class extends Pi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ml,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ci,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},be=class extends qi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Ta=class extends Pi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wa=class extends Pi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Gs(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Ko(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Yi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Aa=class extends Yi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Mc,endingEnd:Mc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Sc:r=t,a=2*e-n;break;case bc:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Sc:o=t,l=2*n-e;break;case bc:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),v=m*m,d=v*m,_=-p*d+2*p*v-p*m,g=(1+p)*d+(-1.5-2*p)*v+(-.5+p)*m+1,y=(-1-f)*d+(1.5+f)*v+.5*m,M=f*d-f*v;for(let S=0;S!==a;++S)r[S]=_*o[h+S]+g*o[c+S]+y*o[l+S]+M*o[u+S];return r}},Ea=class extends Yi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},Ra=class extends Yi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},Ca=class extends Yi{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(i-e),v=1-m;for(let d=0;d!==a;++d)r[d]=o[c+d]*v+o[l+d]*m;return r}let p=a*2,f=t-1;for(let m=0;m!==a;++m){let v=o[c+m],d=o[l+m],_=f*p+m*2,g=u[_],y=u[_+1],M=t*p+m*2,S=h[M],b=h[M+1],x=Wp(n,e,g,S,i);r[m]=Pd(x,v,y,b,d)}return r}};function Pd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function Hp(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function Wp(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=Pd(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=Hp(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Gn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Gs(e,this.TimeBufferType),this.values=Gs(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Gs(t.times,Array),values:Gs(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Ko(t.settings)&&(n.settings={inTangents:Gs(t.settings.inTangents,Array),outTangents:Gs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ca(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ir:e=this.InterpolantFactoryMethodDiscrete;break;case ua:e=this.InterpolantFactoryMethodLinear;break;case ea:e=this.InterpolantFactoryMethodSmooth;break;case yc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ir;case this.InterpolantFactoryMethodLinear:return ua;case this.InterpolantFactoryMethodSmooth:return ea;case this.InterpolantFactoryMethodBezier:return yc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Ko(this.settings)&&(Iu(this.settings.inTangents,t),Iu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Ko(this.settings)&&(Lu(this.settings.inTangents,t),Lu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Vt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Vt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Vt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Vt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&qf(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Vt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ea,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,p=u-n,f=u+n;for(let m=0;m!==n;++m){let v=e[u+m];if(v!==e[p+m]||v!==e[f+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,p=o*n;for(let f=0;f!==n;++f)e[p+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Ko(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Iu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Lu(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=ua;var Zi=class extends Gn{constructor(t,e,n){super(t,e,n)}};Zi.prototype.ValueTypeName="bool";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=Ir;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Pa=class extends Gn{constructor(t,e,n,i){super(t,e,n,i)}};Pa.prototype.ValueTypeName="color";var Ia=class extends Gn{constructor(t,e,n,i){super(t,e,n,i)}};Ia.prototype.ValueTypeName="number";var La=class extends Yi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)mi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Qr=class extends Gn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new La(this.times,this.values,this.getValueSize(),t)}};Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Gn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Ir;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Da=class extends Gn{constructor(t,e,n,i){super(t,e,n,i)}};Da.prototype.ValueTypeName="vector";var Na=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],m=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Id=new Na,Ua=class{constructor(t){this.manager=t!==void 0?t:Id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ua.DEFAULT_MATERIAL_NAME="__DEFAULT";var to=class extends Cn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var vc=new we,Du=new B,Nu=new B,eo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xi,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Du.setFromMatrixPosition(t.matrixWorld),e.position.copy(Du),Nu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){vc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(vc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===Ys||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(vc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},jo=new B,Qo=new mi,hi=new B,no=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(jo,Qo,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,Qo,hi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(jo,Qo,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jo,Qo,hi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Wi=new B,Uu=new ot,Fu=new ot,hn=class extends no{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=da*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ql*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return da*2*Math.atan(Math.tan(ql*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,Uu,Fu),e.subVectors(Fu,Uu)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ql*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ec=class extends eo{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0}},io=class extends to{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ec}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ps=class extends no{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Rc=class extends eo{constructor(){super(new ps(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ar=class extends to{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new Rc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Vs=-90,Hs=1,lr=class extends Cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new hn(Vs,Hs,t,e);i.layers=this.layers,this.add(i);let r=new hn(Vs,Hs,t,e);r.layers=this.layers,this.add(r);let o=new hn(Vs,Hs,t,e);o.layers=this.layers,this.add(o);let a=new hn(Vs,Hs,t,e);a.layers=this.layers,this.add(a);let l=new hn(Vs,Hs,t,e);l.layers=this.layers,this.add(l);let c=new hn(Vs,Hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Fa=class extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var oh="\\[\\]\\.:\\/",Xp=new RegExp("["+oh+"]","g"),ah="[^"+oh+"]",qp="[^"+oh.replace("\\.","")+"]",Yp=/((?:WC+[\/:])*)/.source.replace("WC",ah),Zp=/(WCOD+)?/.source.replace("WCOD",qp),$p=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ah),Jp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ah),Kp=new RegExp("^"+Yp+Zp+$p+Jp+"$"),jp=["material","materials","bones","map"],ta=["__proto__","constructor","prototype"],Cc=class{constructor(t,e,n){let i=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xp,"")}static parseTrackName(t){let e=Kp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);jp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(ta.includes(n)||ta.includes(e.objectIndex)||ta.includes(i)||ta.includes(r)){Vt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Vt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Vt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Vt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Vt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Vt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Vt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;Vt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Vt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Vt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=Cc;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var kv=new Float32Array(1);var Ou=new we,so=class{constructor(t,e,n=0,i=1/0){this.ray=new kr(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new Js,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Vt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ou.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ou),this}intersectObject(t,e=!0,n=[]){return Pc(t,this,n,e),n.sort(Bu),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Pc(t[i],this,n,e);return n.sort(Bu),n}};function Bu(s,t){return s.distance-t.distance}function Pc(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Pc(r[o],t,e,!0)}}var fh=class fh{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};fh.prototype.isMatrix2=!0;var Ic=fh;function lh(s,t,e,n){let i=Qp(n);switch(e){case Jc:return s*t;case jc:return s*t/i.components*i.byteLength;case Va:return s*t/i.components*i.byteLength;case ji:return s*t*2/i.components*i.byteLength;case Ha:return s*t*2/i.components*i.byteLength;case Kc:return s*t*3/i.components*i.byteLength;case ri:return s*t*4/i.components*i.byteLength;case Wa:return s*t*4/i.components*i.byteLength;case co:case ho:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case uo:case fo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case qa:case Za:return Math.max(s,16)*Math.max(t,8)/4;case Xa:case Ya:return Math.max(s,8)*Math.max(t,8)/2;case $a:case Ja:case ja:case Qa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ka:case po:case tl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case il:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case sl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case rl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ol:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case al:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ll:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case hl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ul:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case dl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case fl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case pl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case ml:case gl:case _l:return Math.ceil(s/4)*Math.ceil(t/4)*16;case xl:case vl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case mo:case yl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Qp(s){switch(s){case In:case qc:return{byteLength:1,components:1};case ur:case Yc:case Vn:return{byteLength:2,components:1};case za:case Ga:return{byteLength:2,components:4};case si:case ka:case Ln:return{byteLength:4,components:1};case Zc:case $c:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Qd(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function o0(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,p=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=s.HALF_FLOAT;else if(h instanceof Uint16Array)m=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=s.SHORT;else if(h instanceof Uint32Array)m=s.UNSIGNED_INT;else if(h instanceof Int32Array)m=s.INT;else if(h instanceof Int8Array)m=s.BYTE;else if(h instanceof Uint8Array)m=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,h){let u=c.array,p=c.updateRanges;if(s.bindBuffer(h,l),p.length===0)s.bufferSubData(h,0,u);else{p.sort(i);let f=0;for(let m=1;m<p.length;m++){let v=p[f],d=p[m];d.start<=v.start+v.count+1?v.count=Math.max(v.count,d.start+d.count-v.start):(++f,p[f]=d)}p.length=f+1;for(let m=0,v=p.length;m<v;m++){let d=p[m];s.bufferSubData(h,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var a0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,l0=`#ifdef USE_ALPHAHASH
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
#endif`,c0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,u0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,f0=`#ifdef USE_AOMAP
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
#endif`,p0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,m0=`#ifdef USE_BATCHING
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
#endif`,g0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,x0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,v0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,y0=`#ifdef USE_IRIDESCENCE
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
#endif`,M0=`#ifdef USE_BUMPMAP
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,b0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,E0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,P0=`#define PI 3.141592653589793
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
} // validated`,I0=`vec3 transformedNormal = objectNormal;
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
#endif`,L0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,F0="gl_FragColor = linearToOutputTexel( gl_FragColor );",O0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,B0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,z0=`#ifdef USE_ENVMAP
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
#endif`,G0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,W0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,q0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Y0=`#ifdef USE_GRADIENTMAP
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
}`,Z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,J0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,K0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,j0=`#ifdef USE_ANISOTROPY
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
#endif`,Q0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,em=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,im=`PhysicalMaterial material;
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
#endif`,sm=`uniform sampler2D dfgLUT;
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
}`,rm=`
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
#endif`,om=`#if defined( RE_IndirectDiffuse )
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
#endif`,am=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gm=`#if defined( USE_POINTS_UV )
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
#endif`,_m=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ym=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`#ifdef USE_MORPHTARGETS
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
#endif`,bm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cm=`#ifdef USE_NORMALMAP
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
#endif`,Pm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Um=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xm=`float getShadowMask() {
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
}`,qm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,Zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$m=`#ifdef USE_SKINNING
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
#endif`,Jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tg=`#ifdef USE_TRANSMISSION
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
#endif`,eg=`#ifdef USE_TRANSMISSION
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
#endif`,ng=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,og=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ag=`uniform sampler2D t2D;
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
}`,lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cg=`uniform float backgroundBlurriness;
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
}`,hg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dg=`#include <common>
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
}`,fg=`#if DEPTH_PACKING == 3200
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
}`,pg=`#define DISTANCE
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
}`,mg=`#define DISTANCE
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_g=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`uniform float scale;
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
}`,vg=`uniform vec3 diffuse;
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
}`,yg=`#include <common>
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
}`,Mg=`uniform vec3 diffuse;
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
}`,Sg=`#define LAMBERT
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
}`,bg=`#define LAMBERT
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
}`,Tg=`#define MATCAP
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
}`,wg=`#define MATCAP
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
}`,Ag=`#define NORMAL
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
}`,Eg=`#define NORMAL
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
}`,Rg=`#define PHONG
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
}`,Cg=`#define PHONG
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
}`,Pg=`#define STANDARD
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
}`,Ig=`#define STANDARD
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
}`,Lg=`#define TOON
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
}`,Dg=`#define TOON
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
}`,Ng=`uniform float size;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Og=`uniform vec3 color;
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
}`,Bg=`uniform float rotation;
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
}`,kg=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:a0,alphahash_pars_fragment:l0,alphamap_fragment:c0,alphamap_pars_fragment:h0,alphatest_fragment:u0,alphatest_pars_fragment:d0,aomap_fragment:f0,aomap_pars_fragment:p0,batching_pars_vertex:m0,batching_vertex:g0,begin_vertex:_0,beginnormal_vertex:x0,bsdfs:v0,iridescence_fragment:y0,bumpmap_pars_fragment:M0,clipping_planes_fragment:S0,clipping_planes_pars_fragment:b0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:w0,color_fragment:A0,color_pars_fragment:E0,color_pars_vertex:R0,color_vertex:C0,common:P0,defaultnormal_vertex:I0,displacementmap_pars_vertex:L0,displacementmap_vertex:D0,emissivemap_fragment:N0,emissivemap_pars_fragment:U0,colorspace_fragment:F0,colorspace_pars_fragment:O0,envmap_fragment:B0,envmap_common_pars_fragment:k0,envmap_pars_fragment:z0,envmap_pars_vertex:G0,envmap_physical_pars_fragment:j0,envmap_vertex:V0,fog_vertex:H0,fog_pars_vertex:W0,fog_fragment:X0,fog_pars_fragment:q0,gradientmap_pars_fragment:Y0,lightmap_pars_fragment:Z0,lights_lambert_fragment:$0,lights_lambert_pars_fragment:J0,lights_pars_begin:K0,lights_toon_fragment:Q0,lights_toon_pars_fragment:tm,lights_phong_fragment:em,lights_phong_pars_fragment:nm,lights_physical_fragment:im,lights_physical_pars_fragment:sm,lights_fragment_begin:rm,lights_fragment_maps:om,lights_fragment_end:am,lightprobes_pars_fragment:lm,logdepthbuf_fragment:cm,logdepthbuf_pars_fragment:hm,logdepthbuf_pars_vertex:um,logdepthbuf_vertex:dm,map_fragment:fm,map_pars_fragment:pm,map_particle_fragment:mm,map_particle_pars_fragment:gm,metalnessmap_fragment:_m,metalnessmap_pars_fragment:xm,morphinstance_vertex:vm,morphcolor_vertex:ym,morphnormal_vertex:Mm,morphtarget_pars_vertex:Sm,morphtarget_vertex:bm,normal_fragment_begin:Tm,normal_fragment_maps:wm,normal_pars_fragment:Am,normal_pars_vertex:Em,normal_vertex:Rm,normalmap_pars_fragment:Cm,clearcoat_normal_fragment_begin:Pm,clearcoat_normal_fragment_maps:Im,clearcoat_pars_fragment:Lm,iridescence_pars_fragment:Dm,opaque_fragment:Nm,packing:Um,premultiplied_alpha_fragment:Fm,project_vertex:Om,dithering_fragment:Bm,dithering_pars_fragment:km,roughnessmap_fragment:zm,roughnessmap_pars_fragment:Gm,shadowmap_pars_fragment:Vm,shadowmap_pars_vertex:Hm,shadowmap_vertex:Wm,shadowmask_pars_fragment:Xm,skinbase_vertex:qm,skinning_pars_vertex:Ym,skinning_vertex:Zm,skinnormal_vertex:$m,specularmap_fragment:Jm,specularmap_pars_fragment:Km,tonemapping_fragment:jm,tonemapping_pars_fragment:Qm,transmission_fragment:tg,transmission_pars_fragment:eg,uv_pars_fragment:ng,uv_pars_vertex:ig,uv_vertex:sg,worldpos_vertex:rg,background_vert:og,background_frag:ag,backgroundCube_vert:lg,backgroundCube_frag:cg,cube_vert:hg,cube_frag:ug,depth_vert:dg,depth_frag:fg,distance_vert:pg,distance_frag:mg,equirect_vert:gg,equirect_frag:_g,linedashed_vert:xg,linedashed_frag:vg,meshbasic_vert:yg,meshbasic_frag:Mg,meshlambert_vert:Sg,meshlambert_frag:bg,meshmatcap_vert:Tg,meshmatcap_frag:wg,meshnormal_vert:Ag,meshnormal_frag:Eg,meshphong_vert:Rg,meshphong_frag:Cg,meshphysical_vert:Pg,meshphysical_frag:Ig,meshtoon_vert:Lg,meshtoon_frag:Dg,points_vert:Ng,points_frag:Ug,shadow_vert:Fg,shadow_frag:Og,sprite_vert:Bg,sprite_frag:kg},xo=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new zr(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Fn(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:ms});r.uniforms.tEquirect.value=e;let o=new j(i,r),a=e.minFilter;return e.minFilter===Di&&(e.minFilter=Tn),new lr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},Al=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new lr(1,10,null),this._boxMesh=new j(new Fn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Li||t.mapping===Ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ld(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ld(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function El(s,t,e){return new xo(s,{minFilter:Di,generateMipmaps:t,type:Vn,colorSpace:Lr,depthBuffer:e})}function pr(s,t,e){return new zn({name:s,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:dn,blending:ms,depthTest:!1,depthWrite:!1})}function Ld(s){return pr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dd(s){return pr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zg=256,Nd=256,Gg=512,gh=class{constructor(t){this._cubeMapGenerator=new Al(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Sl(6/r),16),zg),a=Math.min(2*o,Nd),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=El(o,!1,!1),n.texture.minFilter=Tn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Vg());let p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(u.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Li||t.mapping===Ki?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Sl(i),Nd),Gg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=El(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Vg(){return pr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Rt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Mi={basic:{uniforms:vn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:vn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:vn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:vn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:vn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new ee(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:vn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:vn([Rt.points,Rt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:vn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:vn([Rt.common,Rt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:vn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:vn([Rt.sprite,Rt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:vn([Rt.common,Rt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:vn([Rt.lights,Rt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Mi.physical={uniforms:vn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Tl={r:0,b:0,g:0},Hg=new we,tf=new te;tf.set(-1,0,0,0,1,0,0,0,1);function Wg(s,t,e,n,i,r){let o=new ee(0),a=i===!0?0:1,l,c,h=null,u=0,p=null,f=new WeakMap,m=null;function v(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let x=b.mapping;(x===Li||x===Ki||x===ao||x===lo)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=d(S):b=t.get(b)}return b}function d(S){let b=S.background,x=f.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(S,x));let T=S.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==T){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;m===null&&(m=new gh(s)),x.renderTarget=m.fromTexture(b,T,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function _(S){let b=!1,x=v(S);x===null?y(o,a):x&&x.isColor&&(y(x,1),b=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(S,b){let x=v(b);x&&x.isCubeTexture?(c===void 0&&(c=new j(new Fn(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:xs(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Hg.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(tf),c.material.toneMapped=ge.getTransfer(x.colorSpace)!==Te,(h!==x||u!==x.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,p=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new j(new kn(2,2),new zn({name:"BackgroundMaterial",uniforms:xs(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ge.getTransfer(x.colorSpace)!==Te,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,p=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function y(S,b){S.getRGB(Tl,rh(s)),e.buffers.color.setClear(Tl.r,Tl.g,Tl.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),a=b,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,y(o,a)},render:_,addToRenderList:g,dispose:M}}function Xg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,o=!1;function a(U,G,N,V,H){let F=!1,k=u(U,V,N,G);r!==k&&(r=k,c(r.object)),F=f(U,V,N,H),F&&m(U,V,N,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,M(U,G,N,V),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function c(U){return s.bindVertexArray(U)}function h(U){return s.deleteVertexArray(U)}function u(U,G,N,V){let H=V.wireframe===!0,F=n[G.id];F===void 0&&(F={},n[G.id]=F);let k=U.isInstancedMesh===!0?U.id:0,J=F[k];J===void 0&&(J={},F[k]=J);let W=J[N.id];W===void 0&&(W={},J[N.id]=W);let nt=W[H];return nt===void 0&&(nt=p(l()),W[H]=nt),nt}function p(U){let G=[],N=[],V=[];for(let H=0;H<e;H++)G[H]=0,N[H]=0,V[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:N,attributeDivisors:V,object:U,attributes:{},index:null}}function f(U,G,N,V){let H=r.attributes,F=G.attributes,k=0,J=N.getAttributes();for(let W in J)if(J[W].location>=0){let ht=H[W],vt=F[W];if(vt===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(vt=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(vt=U.instanceColor)),ht===void 0||ht.attribute!==vt||vt&&ht.data!==vt.data)return!0;k++}return r.attributesNum!==k||r.index!==V}function m(U,G,N,V){let H={},F=G.attributes,k=0,J=N.getAttributes();for(let W in J)if(J[W].location>=0){let ht=F[W];ht===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(ht=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(ht=U.instanceColor));let vt={};vt.attribute=ht,ht&&ht.data&&(vt.data=ht.data),H[W]=vt,k++}r.attributes=H,r.attributesNum=k,r.index=V}function v(){let U=r.newAttributes;for(let G=0,N=U.length;G<N;G++)U[G]=0}function d(U){_(U,0)}function _(U,G){let N=r.newAttributes,V=r.enabledAttributes,H=r.attributeDivisors;N[U]=1,V[U]===0&&(s.enableVertexAttribArray(U),V[U]=1),H[U]!==G&&(s.vertexAttribDivisor(U,G),H[U]=G)}function g(){let U=r.newAttributes,G=r.enabledAttributes;for(let N=0,V=G.length;N<V;N++)G[N]!==U[N]&&(s.disableVertexAttribArray(N),G[N]=0)}function y(U,G,N,V,H,F,k){k===!0?s.vertexAttribIPointer(U,G,N,H,F):s.vertexAttribPointer(U,G,N,V,H,F)}function M(U,G,N,V){v();let H=V.attributes,F=N.getAttributes(),k=G.defaultAttributeValues;for(let J in F){let W=F[J];if(W.location>=0){let nt=H[J];if(nt===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(nt=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(nt=U.instanceColor)),nt!==void 0){let ht=nt.normalized,vt=nt.itemSize,Yt=t.get(nt);if(Yt===void 0)continue;let K=Yt.buffer,xt=Yt.type,Ct=Yt.bytesPerElement,kt=xt===s.INT||xt===s.UNSIGNED_INT||nt.gpuType===ka;if(nt.isInterleavedBufferAttribute){let Tt=nt.data,Ot=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,Le=nt.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let Xt=0;Xt<W.locationSize;Xt++)_(W.location+Xt,Tt.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let Xt=0;Xt<W.locationSize;Xt++)d(W.location+Xt);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Xt=0;Xt<W.locationSize;Xt++)y(W.location+Xt,vt/W.locationSize,xt,ht,Ot*Ct,(Le+vt/W.locationSize*Xt)*Ct,kt)}else{if(nt.isInstancedBufferAttribute){for(let Tt=0;Tt<W.locationSize;Tt++)_(W.location+Tt,nt.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Tt=0;Tt<W.locationSize;Tt++)d(W.location+Tt);s.bindBuffer(s.ARRAY_BUFFER,K);for(let Tt=0;Tt<W.locationSize;Tt++)y(W.location+Tt,vt/W.locationSize,xt,ht,vt*Ct,vt/W.locationSize*Tt*Ct,kt)}}else if(k!==void 0){let ht=k[J];if(ht!==void 0)switch(ht.length){case 2:s.vertexAttrib2fv(W.location,ht);break;case 3:s.vertexAttrib3fv(W.location,ht);break;case 4:s.vertexAttrib4fv(W.location,ht);break;default:s.vertexAttrib1fv(W.location,ht)}}}}g()}function S(){I();for(let U in n){let G=n[U];for(let N in G){let V=G[N];for(let H in V){let F=V[H];for(let k in F)h(F[k].object),delete F[k];delete V[H]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let G=n[U.id];for(let N in G){let V=G[N];for(let H in V){let F=V[H];for(let k in F)h(F[k].object),delete F[k];delete V[H]}}delete n[U.id]}function x(U){for(let G in n){let N=n[G];for(let V in N){let H=N[V];if(H[U.id]===void 0)continue;let F=H[U.id];for(let k in F)h(F[k].object),delete F[k];delete H[U.id]}}}function T(U){for(let G in n){let N=n[G],V=U.isInstancedMesh===!0?U.id:0,H=N[V];if(H!==void 0){for(let F in H){let k=H[F];for(let J in k)h(k[J].object),delete k[J];delete H[F]}delete N[V],Object.keys(N).length===0&&delete n[G]}}}function I(){R(),o=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:d,disableUnusedAttributes:g}}function qg(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let f=0;f<h;f++)p+=c[f];e.update(p,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Yg(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==ri&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let T=x===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==In&&x!==Ln&&!T&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),d=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),g=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:d,maxAttributes:_,maxVertexUniforms:g,maxVaryings:y,maxFragmentUniforms:M,maxSamples:S,samples:b}}function Zg(s){let t=this,e=null,n=0,i=!1,r=!1,o=new ii,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||i;return i=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let m=u.clippingPlanes,v=u.clipIntersection,d=u.clipShadows,_=s.get(u);if(!i||m===null||m.length===0||r&&!d)r?h(null):c();else{let g=r?0:n,y=g*4,M=_.clippingState||null;l.value=M,M=h(m,p,y,f);for(let S=0;S!==y;++S)M[S]=e[S];_.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=g}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,f,m){let v=u!==null?u.length:0,d=null;if(v!==0){if(d=l.value,m!==!0||d===null){let _=f+v*4,g=p.matrixWorldInverse;a.getNormalMatrix(g),(d===null||d.length<_)&&(d=new Float32Array(_));for(let y=0,M=f;y!==v;++y,M+=4)o.copy(u[y]).applyMatrix4(g,a),o.normal.toArray(d,M),d[M+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}var Ud=256,$g=3,Jg=20,ef=256,nf=16,Kg=3,jg=new B,Qg=new ee,fr=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Al(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=jg}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Qg));let d=new lr(n,i,h);return d.position.copy(a),d.update(l,t),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ud,Sl(t))}_fromTexture(t,e){t.mapping===Li||t.mapping===Ki?this._setSize(t.image.length===0?Ud:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=El(t,!1,!1),n=Math.log2(t)-$g;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=El(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=t1(),this._integrationMaterial=e1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/nf);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Kg)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(ef*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=n1());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function t1(){return pr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ef}u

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
	`)}function e1(){return pr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nf}},`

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
	`)}function n1(){return pr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Jg}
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
	`)}function i1(s){let t=new WeakMap,e=new WeakMap,n=null;function i(p,f=!1){return p==null?null:f?o(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===ao||f===lo)if(t.has(p)){let m=t.get(p).texture;return a(m,p.mapping)}else{let m=p.image;if(m&&m.height>0){let v=new xo(m.height);return v.fromEquirectangularTexture(s,p),t.set(p,v),p.addEventListener("dispose",c),a(v.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,m=f===ao||f===lo,v=f===Li||f===Ki;if(m||v){let d=e.get(p),_=d!==void 0?d.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==_)return n===null&&(n=new fr(s)),d=m?n.fromEquirectangular(p,d):n.fromCubemap(p,d),d.texture.pmremVersion=p.pmremVersion,e.set(p,d),d.texture;if(d!==void 0)return d.texture;{let g=p.image;return m&&g&&g.height>0||v&&g&&l(g)?(n===null&&(n=new fr(s)),d=m?n.fromEquirectangular(p):n.fromCubemap(p),d.texture.pmremVersion=p.pmremVersion,e.set(p,d),p.addEventListener("dispose",h),d.texture):null}}}return p}function a(p,f){return f===ao?p.mapping=Li:f===lo&&(p.mapping=Ki),p}function l(p){let f=0,m=6;for(let v=0;v<m;v++)p[v]!==void 0&&f++;return f===m}function c(p){let f=p.target;f.removeEventListener("dispose",c);let m=t.get(f);m!==void 0&&(t.delete(f),m.dispose())}function h(p){let f=p.target;f.removeEventListener("dispose",h);let m=e.get(f);m!==void 0&&(e.delete(f),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function s1(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Zn("WebGLRenderer: "+n+" extension not supported."),i}}}function r1(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(m=>delete i[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let d in m.attributes)t.remove(m.attributes[d]);m.removeEventListener("dispose",a),delete i[m.id],o.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return i[v.id]!==void 0||(v.addEventListener("dispose",a),i[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let d in v)t.update(v[d],s.ARRAY_BUFFER)}function u(m){let v=m.index,d=m.attributes.position,_=0;if(d===void 0)return;let g=v!==null?v.count:d.count-1,y=d.count>=65535?tr:Qs,M=new y(Math.ceil(g/3)*6,1),S=M.array;if(v!==null){let x=v.array;_=v.version;for(let T=0,I=0;T<g;T+=3){let R=x[T+0],U=x[T+1],G=x[T+2];S[I++]=R,S[I++]=U,S[I++]=U,S[I++]=G,S[I++]=G,S[I++]=R}}else{_=d.version;for(let x=0,T=0;x<g;x+=3){let I=x+0,R=x+1,U=x+2;S[T++]=I,S[T++]=R,S[T++]=R,S[T++]=U,S[T++]=U,S[T++]=I}}M.version=_;let b=r.get(m);b&&t.remove(b),r.set(m,M)}function p(m){let v=r.get(m);if(v){let d=m.index;d!==null&&v.version<d.version&&u(m)}else u(m);return r.get(m)}function f(){for(let m in i){let v=i[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:p,dispose:f}}function o1(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){s.drawElements(n,p,r,u*o),e.update(p,n,1)}function c(u,p,f){f!==0&&(s.drawElementsInstanced(n,p,r,u*o,f),e.update(p,n,f))}function h(u,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,f);let v=0;for(let d=0;d<f;d++)v+=p[d];e.update(v,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function a1(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Vt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function l1(s,t,e){let n=new WeakMap,i=new Ee;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let I=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",I)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],y=0;f===!0&&(y=1),m===!0&&(y=2),v===!0&&(y=3);let M=a.attributes.position.count*y,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*S*4*u),x=new Fr(b,M,S,u);x.type=Ln,x.needsUpdate=!0;let T=y*4;for(let R=0;R<u;R++){let U=d[R],G=_[R],N=g[R],V=M*S*4*R;for(let H=0;H<U.count;H++){let F=H*T;f===!0&&(i.fromBufferAttribute(U,H),b[V+F+0]=i.x,b[V+F+1]=i.y,b[V+F+2]=i.z,b[V+F+3]=0),m===!0&&(i.fromBufferAttribute(G,H),b[V+F+4]=i.x,b[V+F+5]=i.y,b[V+F+6]=i.z,b[V+F+7]=0),v===!0&&(i.fromBufferAttribute(N,H),b[V+F+8]=i.x,b[V+F+9]=i.y,b[V+F+10]=i.z,b[V+F+11]=N.itemSize===4?i.w:1)}}p={count:u,texture:x,size:new ot(M,S)},n.set(a,p),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];let m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function c1(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,u=c.geometry,p=t.get(c,u);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var h1={[Bc]:"LINEAR_TONE_MAPPING",[kc]:"REINHARD_TONE_MAPPING",[zc]:"CINEON_TONE_MAPPING",[Gc]:"ACES_FILMIC_TONE_MAPPING",[Hc]:"AGX_TONE_MAPPING",[oo]:"NEUTRAL_TONE_MAPPING",[Vc]:"CUSTOM_TONE_MAPPING"};function u1(s,t,e,n,i,r){let o=new An(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Pe;h.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new jt([0,2,0,0,2,0],2));let u=new ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new j(h,u),f=new ps(-1,1,1,-1,0,1),m=null,v=null,d=!1,_,g=null,y=[],M=!1,S=performance.now();this.setSize=function(b,x){o.setSize(b,x),a!==null&&a.setSize(b,x),l!==null&&l.setSize(b,x);for(let T=0;T<y.length;T++){let I=y[T];I.setSize&&I.setSize(b,x)}},this.setEffects=function(b){y=b,M=y.length>0&&y[0].isRenderPass===!0;let x=o.width,T=o.height;y.length>0&&a===null&&(a=new An(x,T,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new An(x,T,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let I=i===!0&&y.some(R=>R.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&c===null&&(c=new Ii(x,T),r===!0&&(c.format=vi,c.type=_s)),o.dispose(),o.depthTexture=I?c:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let R=0;R<y.length;R++){let U=y[R];U.setSize&&U.setSize(x,T),I&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(b,x){if(d||b.toneMapping===xi&&y.length===0)return!1;if(g=x,x!==null){let T=x.width,I=x.height;(o.width!==T||o.height!==I)&&this.setSize(T,I)}return M===!1&&b.setRenderTarget(o),_=b.toneMapping,b.toneMapping=xi,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=_,d=!0;let x=performance.now(),T=(x-S)/1e3;S=x;let I=o,R=a;for(let U=0;U<y.length;U++){let G=y[U];G.enabled!==!1&&(G.render(b,R,I,T),G.needsSwap!==!1&&(I=R,R=R===a?l:a))}if(m!==b.outputColorSpace||v!==b.toneMapping){m=b.outputColorSpace,v=b.toneMapping,u.defines={},ge.getTransfer(m)===Te&&(u.defines.SRGB_TRANSFER="");let U=h1[v];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(g),b.render(p,f),g=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var sf=new wn,rf=new Ii(1,1),of=new Gr(1),af=new Fr,lf=new ma,cf=new zr,Fd=[],Od=[],Bd=new Float32Array(16),kd=new Float32Array(9),zd=new Float32Array(4);function mr(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Fd[i];if(r===void 0&&(r=new Float32Array(i),Fd[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function en(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function nn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Cl(s,t){let e=Od[t];e===void 0&&(e=new Int32Array(t),Od[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function d1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function f1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;s.uniform2fv(this.addr,t),nn(e,t)}}function p1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;s.uniform3fv(this.addr,t),nn(e,t)}}function m1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;s.uniform4fv(this.addr,t),nn(e,t)}}function g1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;zd.set(n),s.uniformMatrix2fv(this.addr,!1,zd),nn(e,n)}}function _1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;kd.set(n),s.uniformMatrix3fv(this.addr,!1,kd),nn(e,n)}}function x1(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;Bd.set(n),s.uniformMatrix4fv(this.addr,!1,Bd),nn(e,n)}}function v1(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function y1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;s.uniform2iv(this.addr,t),nn(e,t)}}function M1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;s.uniform3iv(this.addr,t),nn(e,t)}}function S1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;s.uniform4iv(this.addr,t),nn(e,t)}}function b1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function T1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;s.uniform2uiv(this.addr,t),nn(e,t)}}function w1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;s.uniform3uiv(this.addr,t),nn(e,t)}}function A1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;s.uniform4uiv(this.addr,t),nn(e,t)}}function Pl(s){return s.version===0&&(s.compareFunction=eh,s.needsUpdate=!0),s}function E1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Pl(rf):r=sf,e.setTexture2D(t||r,i)}function R1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||lf,i)}function C1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Pl(of):r=cf,e.setTextureCube(t||r,i)}function P1(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||af,i)}function I1(s){switch(s){case 5126:return d1;case 35664:return f1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return _1;case 35676:return x1;case 5124:case 35670:return v1;case 35667:case 35671:return y1;case 35668:case 35672:return M1;case 35669:case 35673:return S1;case 5125:return b1;case 36294:return T1;case 36295:return w1;case 36296:return A1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return R1;case 35680:case 36300:case 36308:case 36293:return C1;case 36289:case 36303:case 36311:case 36292:return P1}}function L1(s,t){s.uniform1fv(this.addr,t)}function D1(s,t){let e=mr(t,this.size,2);s.uniform2fv(this.addr,e)}function N1(s,t){let e=mr(t,this.size,3);s.uniform3fv(this.addr,e)}function U1(s,t){let e=mr(t,this.size,4);s.uniform4fv(this.addr,e)}function F1(s,t){let e=mr(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function O1(s,t){let e=mr(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function B1(s,t){let e=mr(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function k1(s,t){s.uniform1iv(this.addr,t)}function z1(s,t){s.uniform2iv(this.addr,t)}function G1(s,t){s.uniform3iv(this.addr,t)}function V1(s,t){s.uniform4iv(this.addr,t)}function H1(s,t){s.uniform1uiv(this.addr,t)}function W1(s,t){s.uniform2uiv(this.addr,t)}function X1(s,t){s.uniform3uiv(this.addr,t)}function q1(s,t){s.uniform4uiv(this.addr,t)}function Y1(s,t,e){let n=this.cache,i=t.length,r=Cl(e,i);en(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Pl(rf):o=sf;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function Z1(s,t,e){let n=this.cache,i=t.length,r=Cl(e,i);en(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||lf,r[o])}function $1(s,t,e){let n=this.cache,i=t.length,r=Cl(e,i);en(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Pl(of):o=cf;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function J1(s,t,e){let n=this.cache,i=t.length,r=Cl(e,i);en(n,r)||(s.uniform1iv(this.addr,r),nn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||af,r[o])}function K1(s){switch(s){case 5126:return L1;case 35664:return D1;case 35665:return N1;case 35666:return U1;case 35674:return F1;case 35675:return O1;case 35676:return B1;case 5124:case 35670:return k1;case 35667:case 35671:return z1;case 35668:case 35672:return G1;case 35669:case 35673:return V1;case 5125:return H1;case 36294:return W1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return Z1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return J1}}var _h=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=I1(e.type)}},xh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=K1(e.type)}},vh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},ph=/(\w+)(\])?(\[|\.)?/g;function Gd(s,t){s.seq.push(t),s.map[t.id]=t}function j1(s,t,e){let n=s.name,i=n.length;for(ph.lastIndex=0;;){let r=ph.exec(n),o=ph.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Gd(e,c===void 0?new _h(a,s,t):new xh(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new vh(a),Gd(e,u)),e=u}}}var dr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);j1(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Vd(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Q1=37297,t_=0;function e_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Hd=new te;function n_(s){ge._getMatrix(Hd,ge.workingColorSpace,s);let t=`mat3( ${Hd.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(s)){case Dr:return[t,"LinearTransferOETF"];case Te:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Wd(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+e_(s.getShaderSource(t),a)}else return r}function i_(s,t){let e=n_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var s_={[Bc]:"Linear",[kc]:"Reinhard",[zc]:"Cineon",[Gc]:"ACESFilmic",[Hc]:"AgX",[oo]:"Neutral",[Vc]:"Custom"};function r_(s,t){let e=s_[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var wl=new B;function o_(){ge.getLuminanceCoefficients(wl);let s=wl.x.toFixed(4),t=wl.y.toFixed(4),e=wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(_o).join(`
`)}function l_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function c_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function _o(s){return s!==""}function Xd(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function qd(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var h_=/^[ \t]*#include +<([\w\d./]+)>/gm;function yh(s){return s.replace(h_,u_)}function u_(s,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yh(e)}var d_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yd(s){return s.replace(d_,f_)}function f_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Zd(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var p_={[ro]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function m_(s){return p_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var g_={[Ki]:"ENVMAP_MODE_REFRACTION"};function __(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":g_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var x_={[Oc]:"ENVMAP_BLENDING_MULTIPLY",[od]:"ENVMAP_BLENDING_MIX",[ad]:"ENVMAP_BLENDING_ADD"};function v_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":x_[s.combine]||"ENVMAP_BLENDING_NONE"}function y_(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=m_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=__(e),u=v_(e),p=a_(e),f=l_(r),m=i.createProgram(),v,d,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_o).join(`
`),v.length>0&&(v+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(_o).join(`
`),d.length>0&&(d+=`
`)):(v=[Zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(_o).join(`
`),d=[Zd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?ce.tonemapping_pars_fragment:"",e.toneMapping!==xi?r_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,i_("linearToOutputTexel",e.outputColorSpace),o_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(_o).join(`
`)),o=yh(o),o=Xd(o,e),o=qd(o,e),a=yh(a),a=Xd(a,e),a=qd(a,e),o=Yd(o),a=Yd(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,d=["#define varying in",e.glslVersion===ih?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ih?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let g=_+v+o,y=_+d+a,M=Vd(i,i.VERTEX_SHADER,g),S=Vd(i,i.FRAGMENT_SHADER,y);i.attachShader(m,M),i.attachShader(m,S),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function b(R){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(m)||"",G=i.getShaderInfoLog(M)||"",N=i.getShaderInfoLog(S)||"",V=U.trim(),H=G.trim(),F=N.trim(),k=!0,J=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,M,S);else{let W=Wd(i,M,"vertex"),nt=Wd(i,S,"fragment");Vt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+W+`
`+nt)}else V!==""?$t("WebGLProgram: Program Info Log:",V):(H===""||F==="")&&(J=!1);J&&(R.diagnostics={runnable:k,programLog:V,vertexShader:{log:H,prefix:v},fragmentShader:{log:F,prefix:d}})}i.deleteShader(M),i.deleteShader(S),x=new dr(i,m),T=c_(i,m)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(m,Q1)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=t_++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=S,this}var M_=0,Mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Sh(t),e.set(t,n)),n}},Sh=class{constructor(t){this.id=M_++,this.code=t,this.usedTimes=0}};function S_(s){return s===ji||s===po||s===mo}function b_(s,t,e,n,i,r){let o=new Js,a=new Mh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,T,I,R,U,G){let N=R.fog,V=U.geometry,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=t.get(x.envMap||H,F),J=p[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&$t("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let nt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ht=nt!==void 0?nt.length:0,vt=0;V.morphAttributes.position!==void 0&&(vt=1),V.morphAttributes.normal!==void 0&&(vt=2),V.morphAttributes.color!==void 0&&(vt=3);let Yt,K,xt,Ct;if(J){let Et=Mi[J];Yt=Et.vertexShader,K=Et.fragmentShader}else{Yt=x.vertexShader,K=x.fragmentShader;let Et=a.getVertexShaderStage(x),ae=a.getFragmentShaderStage(x);a.update(x,Et,ae),xt=Et.id,Ct=ae.id}let kt=s.getRenderTarget(),Tt=s.state.buffers.depth.getReversed(),Ot=U.isInstancedMesh===!0,Le=U.isBatchedMesh===!0,Xt=!!x.map,he=!!x.matcap,ve=!!k,rt=ve&&k.isPMREMTexture===!0,gt=!!x.aoMap,ft=!!x.lightMap,It=!!x.bumpMap&&x.wireframe===!1,bt=!!x.normalMap,ne=!!x.displacementMap,zt=!!x.emissiveMap,ue=!!x.metalnessMap,pe=!!x.roughnessMap,Me=x.anisotropy>0,z=x.clearcoat>0,$e=x.diffuseRoughness>0,de=x.dispersion>0,De=x.retroreflectivity>0,pt=x.iridescence>0,Xe=x.sheen>0,qt=x.transmission>0,Kt=Me&&!!x.anisotropyMap,C=z&&!!x.clearcoatMap,w=z&&!!x.clearcoatNormalMap,q=z&&!!x.clearcoatRoughnessMap,at=$e&&!!x.diffuseRoughnessMap,st=pt&&!!x.iridescenceMap,mt=pt&&!!x.iridescenceThicknessMap,yt=Xe&&!!x.sheenColorMap,tt=Xe&&!!x.sheenRoughnessMap,et=!!x.specularMap,_t=!!x.specularColorMap,Lt=!!x.specularIntensityMap,L=qt&&!!x.transmissionMap,Q=qt&&!!x.thicknessMap,lt=!!x.gradientMap,dt=!!x.alphaMap,wt=x.alphaTest>0,At=!!x.alphaHash,Zt=!!x.extensions,ct=xi;x.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(ct=s.toneMapping);let se=rt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Bt={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:Yt,fragmentShader:K,defines:x.defines,customVertexShaderID:xt,customFragmentShaderID:Ct,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Le,batchingColor:Le&&U._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&U.instanceColor!==null,instancingMorph:Ot&&U.morphTexture!==null,outputColorSpace:kt===null?s.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Xt,matcap:he,envMap:ve,envMapMode:ve&&k.mapping,envMapPMREM:rt,envMapMaxLod:rt?se.length-1:null,envMapSize:rt?se[0].width:null,aoMap:gt,lightMap:ft,bumpMap:It,normalMap:bt,displacementMap:ne,emissiveMap:zt,normalMapObjectSpace:bt&&x.normalMapType===hd,normalMapTangentSpace:bt&&x.normalMapType===Ml,packedNormalMap:bt&&x.normalMapType===Ml&&S_(x.normalMap.format),metalnessMap:ue,roughnessMap:pe,anisotropy:Me,anisotropyMap:Kt,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:w,clearcoatRoughnessMap:q,diffuseRoughness:$e,diffuseRoughnessMap:at,dispersion:de,retroreflection:De,iridescence:pt,iridescenceMap:st,iridescenceThicknessMap:mt,sheen:Xe,sheenColorMap:yt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:_t,specularIntensityMap:Lt,transmission:qt,transmissionMap:L,thicknessMap:Q,gradientMap:lt,opaque:x.transparent===!1&&x.blending===hr&&x.alphaToCoverage===!1,alphaMap:dt,alphaTest:wt,alphaHash:At,combine:x.combine,mapUv:Xt&&f(x.map.channel),aoMapUv:gt&&f(x.aoMap.channel),lightMapUv:ft&&f(x.lightMap.channel),bumpMapUv:It&&f(x.bumpMap.channel),normalMapUv:bt&&f(x.normalMap.channel),displacementMapUv:ne&&f(x.displacementMap.channel),emissiveMapUv:zt&&f(x.emissiveMap.channel),metalnessMapUv:ue&&f(x.metalnessMap.channel),roughnessMapUv:pe&&f(x.roughnessMap.channel),anisotropyMapUv:Kt&&f(x.anisotropyMap.channel),clearcoatMapUv:C&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:st&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:tt&&f(x.sheenRoughnessMap.channel),specularMapUv:et&&f(x.specularMap.channel),specularColorMapUv:_t&&f(x.specularColorMap.channel),specularIntensityMapUv:Lt&&f(x.specularIntensityMap.channel),transmissionMapUv:L&&f(x.transmissionMap.channel),thicknessMapUv:Q&&f(x.thicknessMap.channel),alphaMapUv:dt&&f(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(bt||Me),vertexNormals:!!V.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(Xt||dt),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||V.attributes.normal===void 0&&bt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Tt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:vt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:ct,decodeVideoTexture:Xt&&x.map.isVideoTexture===!0&&ge.getTransfer(x.map.colorSpace)===Te,decodeVideoTextureEmissive:zt&&x.emissiveMap.isVideoTexture===!0&&ge.getTransfer(x.emissiveMap.colorSpace)===Te,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ie,flipSided:x.side===dn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Zt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&x.extensions.multiDraw===!0||Le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function v(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)T.push(I),T.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(d(T,x),_(T,x)),T.push(x.customProgramCacheKey),T.join()}function d(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function _(x,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function g(x){let T=p[x.type],I;if(T){let R=Mi[T];I=Cd.clone(R.uniforms)}else I=x.uniforms;return I}function y(x,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new y_(s,T,x,i),c.push(I),h.set(T,I)),I}function M(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){a.remove(x)}function b(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:g,acquireProgram:y,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:b}}function T_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function w_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function $d(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Jd(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function a(p,f,m,v,d,_){let g=s[t];return g===void 0?(g={id:p.id,object:p,geometry:f,material:m,materialVariant:o(p),groupOrder:v,renderOrder:p.renderOrder,z:d,group:_},s[t]=g):(g.id=p.id,g.object=p,g.geometry=f,g.material=m,g.materialVariant=o(p),g.groupOrder=v,g.renderOrder=p.renderOrder,g.z=d,g.group=_),t++,g}function l(p,f,m,v,d,_,g){g.reversedDepth===!0&&(d=-d);let y=a(p,f,m,v,d,_);m.transmission>0?n.push(y):m.transparent===!0?i.push(y):e.push(y)}function c(p,f,m,v,d,_){let g=a(p,f,m,v,d,_);m.transmission>0?n.unshift(g):m.transparent===!0?i.unshift(g):e.unshift(g)}function h(p,f){e.length>1&&e.sort(p||w_),n.length>1&&n.sort(f||$d),i.length>1&&i.sort(f||$d)}function u(){for(let p=t,f=s.length;p<f;p++){let m=s[p];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function A_(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Jd,s.set(n,[o])):i>=r.length?(o=new Jd,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function E_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new ee};break;case"SpotLight":e={position:new B,direction:new B,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new B,halfWidth:new B,halfHeight:new B};break}return s[t.id]=e,e}}}function R_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var C_=0;function P_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function I_(s){let t=new E_,e=R_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new B,r=new we,o=new we;function a(c){let h=0,u=0,p=0,f=0,m=0,v=0,d=0,_=0,g=0,y=0,M=0,S=0,b=0,x=0,T=0,I=0;c.sort(P_);for(let U=0,G=c.length;U<G;U++){let N=c[U],V=N.color,H=N.intensity,F=N.distance,k=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===ji?k=N.shadow.map.texture:k=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=V.r*H,u+=V.g*H,p+=V.b*H;else if(N.isSunLight){let J=t.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,nt=e.get(N);nt.shadowIntensity=W.intensity,nt.shadowBias=W.bias,nt.shadowNormalBias=W.normalBias,nt.shadowRadius=W.radius,nt.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[m]=nt,n.sunShadowMap[m]=k;let ht=W.getViewportCount();for(let vt=0;vt<ht;vt++)n.sunShadowMatrix[v+vt]=W.getMatrix(vt),n.sunShadowCascade[v+vt]=W._cascadeData[vt];v+=ht,m++}n.sun[f]=J,f++}else if(N.isDirectionalLight){let J=t.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let W=N.shadow,nt=e.get(N);nt.shadowIntensity=W.intensity,nt.shadowBias=W.bias,nt.shadowNormalBias=W.normalBias,nt.shadowRadius=W.radius,nt.shadowMapSize=W.mapSize,n.directionalShadow[d]=nt,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=N.shadow.matrix,S++}n.directional[d]=J,d++}else if(N.isSpotLight){let J=t.get(N);J.position.setFromMatrixPosition(N.matrixWorld),J.color.copy(V).multiplyScalar(H),J.distance=F,J.coneCos=Math.cos(N.angle),J.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),J.decay=N.decay,n.spot[g]=J;let W=N.shadow;if(N.map&&(n.spotLightMap[T]=N.map,T++,W.updateMatrices(N),N.castShadow&&I++),n.spotLightMatrix[g]=W.matrix,N.castShadow){let nt=e.get(N);nt.shadowIntensity=W.intensity,nt.shadowBias=W.bias,nt.shadowNormalBias=W.normalBias,nt.shadowRadius=W.radius,nt.shadowMapSize=W.mapSize,n.spotShadow[g]=nt,n.spotShadowMap[g]=k,x++}g++}else if(N.isRectAreaLight){let J=t.get(N);J.color.copy(V).multiplyScalar(H),J.halfWidth.set(N.width*.5,0,0),J.halfHeight.set(0,N.height*.5,0),n.rectArea[y]=J,y++}else if(N.isPointLight){let J=t.get(N);if(J.color.copy(N.color).multiplyScalar(N.intensity),J.distance=N.distance,J.decay=N.decay,N.castShadow){let W=N.shadow,nt=e.get(N);nt.shadowIntensity=W.intensity,nt.shadowBias=W.bias,nt.shadowNormalBias=W.normalBias,nt.shadowRadius=W.radius,nt.shadowMapSize=W.mapSize,nt.shadowCameraNear=W.camera.near,nt.shadowCameraFar=W.camera.far,n.pointShadow[_]=nt,n.pointShadowMap[_]=k,n.pointShadowMatrix[_]=N.shadow.matrix,b++}n.point[_]=J,_++}else if(N.isHemisphereLight){let J=t.get(N);J.skyColor.copy(N.color).multiplyScalar(H),J.groundColor.copy(N.groundColor).multiplyScalar(H),n.hemi[M]=J,M++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let R=n.hash;(R.sunLength!==f||R.directionalLength!==d||R.pointLength!==_||R.spotLength!==g||R.rectAreaLength!==y||R.hemiLength!==M||R.numSunShadows!==m||R.numDirectionalShadows!==S||R.numPointShadows!==b||R.numSpotShadows!==x||R.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=d,n.spot.length=g,n.rectArea.length=y,n.point.length=_,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-I,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=I,R.sunLength=f,R.directionalLength=d,R.pointLength=_,R.spotLength=g,R.rectAreaLength=y,R.hemiLength=M,R.numSunShadows=m,R.numDirectionalShadows=S,R.numPointShadows=b,R.numSpotShadows=x,R.numSpotMaps=T,n.version=C_++)}function l(c,h){let u=0,p=0,f=0,m=0,v=0,d=0,_=h.matrixWorldInverse;for(let g=0,y=c.length;g<y;g++){let M=c[g];if(M.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(_),u++}else if(M.isDirectionalLight){let S=n.directional[p];S.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(_),p++}else if(M.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(_),S.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(_),m++}else if(M.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(_),o.identity(),r.copy(M.matrixWorld),r.premultiply(_),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(_),f++}else if(M.isHemisphereLight){let S=n.hemi[d];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(_),d++}}}return{setup:a,setupView:l,state:n}}function Kd(s){let t=new I_(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),i.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function L_(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Kd(s),t.set(i,[a])):r>=o.length?(a=new Kd(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var D_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N_=`uniform sampler2D shadow_pass;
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
}`,U_=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],F_=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],jd=new we,go=new B,mh=new B;function O_(s,t,e){let n=new Xi,i=new ot,r=new ot,o=new Ee,a=new Ta,l=new wa,c={},h=e.maxTextureSize,u={[_i]:dn,[dn]:_i,[Ie]:Ie},p=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:D_,fragmentShader:N_}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let m=new Pe;m.setAttribute("position",new Un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new j(m,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ro;let _=this.type;this.render=function(b,x,T){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;this.type===Gu&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ro);let I=s.getRenderTarget(),R=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),G=s.state;G.setBlending(ms),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let N=_!==this.type;N&&x.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(H=>H.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,H=b.length;V<H;V++){let F=b[V],k=F.shadow;if(k===void 0){$t("WebGLShadowMap:",F,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let J=k.getFrameExtents();i.multiply(J),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/J.x),i.x=r.x*J.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/J.y),i.y=r.y*J.y,k.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||N===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===cr){if(F.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new An(i.x,i.y,{format:ji,type:Vn,minFilter:Tn,magFilter:Tn,generateMipmaps:!1}),k.map.texture.name=F.name+".shadowMap",k.map.depthTexture=new Ii(i.x,i.y,Ln),k.map.depthTexture.name=F.name+".shadowMapDepth",k.map.depthTexture.format=fi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=He,k.map.depthTexture.magFilter=He}else F.isPointLight?(k.map=new xo(i.x),k.map.depthTexture=new Gr(i.x,si)):(k.map=new An(i.x,i.y),k.map.depthTexture=new Ii(i.x,i.y,si)),k.map.depthTexture.name=F.name+".shadowMap",k.map.depthTexture.format=fi,this.type===ro?(k.map.depthTexture.compareFunction=W?th:Qc,k.map.depthTexture.minFilter=Tn,k.map.depthTexture.magFilter=Tn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=He,k.map.depthTexture.magFilter=He);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);let nt=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();F.isPointLight!==!0&&k.updateMatrices(F,T);let ht=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:T.layers;for(let vt=0;vt<nt;vt++){let Yt=k.getCamera(vt);if(F.isPointLight){let K=k.camera,xt=k.matrix,Ct=F.distance||K.far;Ct!==K.far&&(K.far=Ct,K.updateProjectionMatrix()),go.setFromMatrixPosition(F.matrixWorld),K.position.copy(go),mh.copy(K.position),mh.add(U_[vt]),K.up.copy(F_[vt]),K.lookAt(mh),K.updateMatrixWorld(),xt.makeTranslation(-go.x,-go.y,-go.z),jd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),k._frustum.setFromProjectionMatrix(jd,K.coordinateSystem,K.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,vt),s.clear();else{vt===0&&(s.setRenderTarget(k.map),s.clear());let K=k.getViewport(vt);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),G.viewport(o)}n=k.getFrustum(vt),M(x,T,Yt,F,ht,this.type)}k.isPointLightShadow!==!0&&this.type===cr&&g(k,T),k.needsUpdate=!1}_=this.type,d.needsUpdate=!1,s.setRenderTarget(I,R,U)};function g(b,x){let T=t.update(v);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new An(i.x,i.y,{format:ji,type:Vn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),p.uniforms.shadow_pass.value=b.map.depthTexture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(x,null,T,p,v,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(x,null,T,f,v,null)}function y(b,x,T,I){let R=null,U=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)R=U;else if(R=T.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let G=R.uuid,N=x.uuid,V=c[G];V===void 0&&(V={},c[G]=V);let H=V[N];H===void 0&&(H=R.clone(),V[N]=H,x.addEventListener("dispose",S)),R=H}if(R.visible=x.visible,R.wireframe=x.wireframe,I===cr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let G=s.properties.get(R);G.light=T}return R}function M(b,x,T,I,R,U){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===cr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let V=t.update(b),H=b.material;if(Array.isArray(H)){let F=V.groups;for(let k=0,J=F.length;k<J;k++){let W=F[k],nt=H[W.materialIndex];if(nt&&nt.visible){let ht=y(b,nt,I,U);b.onBeforeShadow(s,b,x,T,V,ht,W),s.renderBufferDirect(T,null,V,ht,b,W),b.onAfterShadow(s,b,x,T,V,ht,W)}}}else if(H.visible){let F=y(b,H,I,U);b.onBeforeShadow(s,b,x,T,V,F,null),s.renderBufferDirect(T,null,V,F,b,null),b.onAfterShadow(s,b,x,T,V,F,null)}}let N=b.children;for(let V=0,H=N.length;V<H;V++)M(N[V],x,T,I,R,U)}function S(b){b.target.removeEventListener("dispose",S);for(let T in c){let I=c[T],R=b.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function B_(s,t){function e(){let L=!1,Q=new Ee,lt=null,dt=new Ee(0,0,0,0);return{setMask:function(wt){lt!==wt&&!L&&(s.colorMask(wt,wt,wt,wt),lt=wt)},setLocked:function(wt){L=wt},setClear:function(wt,At,Zt,ct,se){se===!0&&(wt*=ct,At*=ct,Zt*=ct),Q.set(wt,At,Zt,ct),dt.equals(Q)===!1&&(s.clearColor(wt,At,Zt,ct),dt.copy(Q))},reset:function(){L=!1,lt=null,dt.set(-1,0,0,0)}}}function n(){let L=!1,Q=!1,lt=null,dt=null,wt=null;return{setReversed:function(At){if(Q!==At){let Zt=t.get("EXT_clip_control");At?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),Q=At;let ct=wt;wt=null,this.setClear(ct)}},getReversed:function(){return Q},setTest:function(At){At?Tt(s.DEPTH_TEST):Ot(s.DEPTH_TEST)},setMask:function(At){lt!==At&&!L&&(s.depthMask(At),lt=At)},setFunc:function(At){if(Q&&(At=yd[At]),dt!==At){switch(At){case ia:s.depthFunc(s.NEVER);break;case sa:s.depthFunc(s.ALWAYS);break;case ra:s.depthFunc(s.LESS);break;case Xs:s.depthFunc(s.LEQUAL);break;case oa:s.depthFunc(s.EQUAL);break;case aa:s.depthFunc(s.GEQUAL);break;case la:s.depthFunc(s.GREATER);break;case ca:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}dt=At}},setLocked:function(At){L=At},setClear:function(At){wt!==At&&(wt=At,Q&&(At=1-At),s.clearDepth(At))},reset:function(){L=!1,lt=null,dt=null,wt=null,Q=!1}}}function i(){let L=!1,Q=null,lt=null,dt=null,wt=null,At=null,Zt=null,ct=null,se=null;return{setTest:function(Bt){L||(Bt?Tt(s.STENCIL_TEST):Ot(s.STENCIL_TEST))},setMask:function(Bt){Q!==Bt&&!L&&(s.stencilMask(Bt),Q=Bt)},setFunc:function(Bt,Et,ae){(lt!==Bt||dt!==Et||wt!==ae)&&(s.stencilFunc(Bt,Et,ae),lt=Bt,dt=Et,wt=ae)},setOp:function(Bt,Et,ae){(At!==Bt||Zt!==Et||ct!==ae)&&(s.stencilOp(Bt,Et,ae),At=Bt,Zt=Et,ct=ae)},setLocked:function(Bt){L=Bt},setClear:function(Bt){se!==Bt&&(s.clearStencil(Bt),se=Bt)},reset:function(){L=!1,Q=null,lt=null,dt=null,wt=null,At=null,Zt=null,ct=null,se=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},u={},p={},f=new WeakMap,m=[],v=null,d=!1,_=null,g=null,y=null,M=null,S=null,b=null,x=null,T=new ee(0,0,0),I=0,R=!1,U=null,G=null,N=null,V=null,H=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,J=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=J>=2);let nt=null,ht={},vt=s.getParameter(s.SCISSOR_BOX),Yt=s.getParameter(s.VIEWPORT),K=new Ee().fromArray(vt),xt=new Ee().fromArray(Yt);function Ct(L,Q,lt,dt){let wt=new Uint8Array(4),At=s.createTexture();s.bindTexture(L,At),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Zt=0;Zt<lt;Zt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,dt,0,s.RGBA,s.UNSIGNED_BYTE,wt):s.texImage2D(Q+Zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,wt);return At}let kt={};kt[s.TEXTURE_2D]=Ct(s.TEXTURE_2D,s.TEXTURE_2D,1),kt[s.TEXTURE_CUBE_MAP]=Ct(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[s.TEXTURE_2D_ARRAY]=Ct(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),kt[s.TEXTURE_3D]=Ct(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Tt(s.DEPTH_TEST),o.setFunc(Xs),bt(!1),ne(Lc),Tt(s.CULL_FACE),ft(ms);function Tt(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function Ot(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function Le(L,Q){return L===s.FRAMEBUFFER?p[s.DRAW_FRAMEBUFFER]===Q&&p[s.READ_FRAMEBUFFER]===Q?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Q),p[s.DRAW_FRAMEBUFFER]=Q,p[s.READ_FRAMEBUFFER]=Q,!0):p[L]===Q?!1:(s.bindFramebuffer(L,Q),p[L]=Q,!0)}function Xt(L){return L===s.FRAMEBUFFER&&(L=s.DRAW_FRAMEBUFFER),p[L]||null}function he(L,Q){let lt=m,dt=!1;if(L){lt=f.get(Q),lt===void 0&&(lt=[],f.set(Q,lt));let wt=L.textures;if(lt.length!==wt.length||lt[0]!==s.COLOR_ATTACHMENT0){for(let At=0,Zt=wt.length;At<Zt;At++)lt[At]=s.COLOR_ATTACHMENT0+At;lt.length=wt.length,dt=!0}}else lt[0]!==s.BACK&&(lt[0]=s.BACK,dt=!0);dt&&s.drawBuffers(lt)}function ve(L){return v!==L?(s.useProgram(L),v=L,!0):!1}let rt={[gs]:s.FUNC_ADD,[Hu]:s.FUNC_SUBTRACT,[Wu]:s.FUNC_REVERSE_SUBTRACT};rt[Xu]=s.MIN,rt[qu]=s.MAX;let gt={[Yu]:s.ZERO,[Zu]:s.ONE,[$u]:s.SRC_COLOR,[Uc]:s.SRC_ALPHA,[ed]:s.SRC_ALPHA_SATURATE,[Qu]:s.DST_COLOR,[Ku]:s.DST_ALPHA,[Ju]:s.ONE_MINUS_SRC_COLOR,[Fc]:s.ONE_MINUS_SRC_ALPHA,[td]:s.ONE_MINUS_DST_COLOR,[ju]:s.ONE_MINUS_DST_ALPHA,[nd]:s.CONSTANT_COLOR,[id]:s.ONE_MINUS_CONSTANT_COLOR,[sd]:s.CONSTANT_ALPHA,[rd]:s.ONE_MINUS_CONSTANT_ALPHA};function ft(L,Q,lt,dt,wt,At,Zt,ct,se,Bt){if(L===ms){d===!0&&(Ot(s.BLEND),d=!1);return}if(d===!1&&(Tt(s.BLEND),d=!0),L!==Vu){if(L!==_||Bt!==R){if((g!==gs||S!==gs)&&(s.blendEquation(s.FUNC_ADD),g=gs,S=gs),Bt)switch(L){case hr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ji:s.blendFunc(s.ONE,s.ONE);break;case Dc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Nc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Vt("WebGLState: Invalid blending: ",L);break}else switch(L){case hr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Ji:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Dc:Vt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nc:Vt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Vt("WebGLState: Invalid blending: ",L);break}y=null,M=null,b=null,x=null,T.set(0,0,0),I=0,_=L,R=Bt}return}wt=wt||Q,At=At||lt,Zt=Zt||dt,(Q!==g||wt!==S)&&(s.blendEquationSeparate(rt[Q],rt[wt]),g=Q,S=wt),(lt!==y||dt!==M||At!==b||Zt!==x)&&(s.blendFuncSeparate(gt[lt],gt[dt],gt[At],gt[Zt]),y=lt,M=dt,b=At,x=Zt),(ct.equals(T)===!1||se!==I)&&(s.blendColor(ct.r,ct.g,ct.b,se),T.copy(ct),I=se),_=L,R=!1}function It(L,Q){L.side===Ie?Ot(s.CULL_FACE):Tt(s.CULL_FACE);let lt=L.side===dn;Q&&(lt=!lt),bt(lt),L.blending===hr&&L.transparent===!1?ft(ms):ft(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let dt=L.stencilWrite;a.setTest(dt),dt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ue(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Tt(s.SAMPLE_ALPHA_TO_COVERAGE):Ot(s.SAMPLE_ALPHA_TO_COVERAGE)}function bt(L){U!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),U=L)}function ne(L){L!==ku?(Tt(s.CULL_FACE),L!==G&&(L===Lc?s.cullFace(s.BACK):L===zu?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ot(s.CULL_FACE),G=L}function zt(L){L!==N&&(k&&s.lineWidth(L),N=L)}function ue(L,Q,lt){L?(Tt(s.POLYGON_OFFSET_FILL),(V!==Q||H!==lt)&&(V=Q,H=lt,o.getReversed()&&(Q=-Q,lt=-lt),s.polygonOffset(Q,lt))):Ot(s.POLYGON_OFFSET_FILL)}function pe(L){L?Tt(s.SCISSOR_TEST):Ot(s.SCISSOR_TEST)}function Me(L){L===void 0&&(L=s.TEXTURE0+F-1),nt!==L&&(s.activeTexture(L),nt=L)}function z(L,Q,lt){lt===void 0&&(nt===null?lt=s.TEXTURE0+F-1:lt=nt);let dt=ht[lt];dt===void 0&&(dt={type:void 0,texture:void 0},ht[lt]=dt),(dt.type!==L||dt.texture!==Q)&&(nt!==lt&&(s.activeTexture(lt),nt=lt),s.bindTexture(L,Q||kt[L]),dt.type=L,dt.texture=Q)}function $e(){let L=ht[nt];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function de(){try{s.compressedTexImage2D(...arguments)}catch(L){Vt("WebGLState:",L)}}function De(){try{s.compressedTexImage3D(...arguments)}catch(L){Vt("WebGLState:",L)}}function pt(){try{s.texSubImage2D(...arguments)}catch(L){Vt("WebGLState:",L)}}function Xe(){try{s.texSubImage3D(...arguments)}catch(L){Vt("WebGLState:",L)}}function qt(){try{s.compressedTexSubImage2D(...arguments)}catch(L){Vt("WebGLState:",L)}}function Kt(){try{s.compressedTexSubImage3D(...arguments)}catch(L){Vt("WebGLState:",L)}}function C(){try{s.texStorage2D(...arguments)}catch(L){Vt("WebGLState:",L)}}function w(){try{s.texStorage3D(...arguments)}catch(L){Vt("WebGLState:",L)}}function q(){try{s.texImage2D(...arguments)}catch(L){Vt("WebGLState:",L)}}function at(){try{s.texImage3D(...arguments)}catch(L){Vt("WebGLState:",L)}}function st(L){return u[L]!==void 0?u[L]:s.getParameter(L)}function mt(L,Q){u[L]!==Q&&(s.pixelStorei(L,Q),u[L]=Q)}function yt(L){K.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),K.copy(L))}function tt(L){xt.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),xt.copy(L))}function et(L,Q){let lt=c.get(Q);lt===void 0&&(lt=new WeakMap,c.set(Q,lt));let dt=lt.get(L);dt===void 0&&(dt=s.getUniformBlockIndex(Q,L.name),s.uniformBlockBinding(Q,dt,dt),lt.set(L,dt))}function _t(L,Q,lt){let wt=c.get(Q).get(L);l[wt]!==lt&&(s.bindBufferBase(s.UNIFORM_BUFFER,wt,lt),l[wt]=lt)}function Lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},nt=null,ht={},p={},l={},f=new WeakMap,m=[],v=null,d=!1,_=null,g=null,y=null,M=null,S=null,b=null,x=null,T=new ee(0,0,0),I=0,R=!1,U=null,G=null,N=null,V=null,H=null,K.set(0,0,s.canvas.width,s.canvas.height),xt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Tt,disable:Ot,bindFramebuffer:Le,getBoundFramebuffer:Xt,drawBuffers:he,useProgram:ve,setBlending:ft,setMaterial:It,setFlipSided:bt,setCullFace:ne,setLineWidth:zt,setPolygonOffset:ue,setScissorTest:pe,activeTexture:Me,bindTexture:z,unbindTexture:$e,compressedTexImage2D:de,compressedTexImage3D:De,texImage2D:q,texImage3D:at,pixelStorei:mt,getParameter:st,updateUBOMapping:et,uniformBlockBinding:_t,texStorage2D:C,texStorage3D:w,texSubImage2D:pt,texSubImage3D:Xe,compressedTexSubImage2D:qt,compressedTexSubImage3D:Kt,scissor:yt,viewport:tt,reset:Lt}}function k_(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,u=new Set,p,f=new WeakMap,m=new Set,v=new FinalizationRegistry(C=>m.delete(C)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,w){return d?new OffscreenCanvas(C,w):Nr("canvas")}function g(C,w,q){let at=1,st=Kt(C);if((st.width>q||st.height>q)&&(at=q/Math.max(st.width,st.height)),at<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let mt=Math.floor(at*st.width),yt=Math.floor(at*st.height);p===void 0&&(p=_(mt,yt));let tt=w?_(mt,yt):p;return tt.width=mt,tt.height=yt,tt.getContext("2d").drawImage(C,0,0,mt,yt),$t("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+mt+"x"+yt+")."),tt}else return"data"in C&&$t("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function y(C){return C.type===Ln&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){s.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(C,w,q,at,st,mt=!1){if(C!==null){if(s[C]!==void 0)return s[C];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let yt;at&&(yt=t.get("EXT_texture_norm16"),yt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=w;if(w===s.RED&&(q===s.FLOAT&&(tt=s.R32F),q===s.HALF_FLOAT&&(tt=s.R16F),q===s.UNSIGNED_BYTE&&(tt=s.R8),q===s.UNSIGNED_SHORT&&yt&&(tt=yt.R16_EXT),q===s.SHORT&&yt&&(tt=yt.R16_SNORM_EXT)),w===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(tt=s.R8UI),q===s.UNSIGNED_SHORT&&(tt=s.R16UI),q===s.UNSIGNED_INT&&(tt=s.R32UI),q===s.BYTE&&(tt=s.R8I),q===s.SHORT&&(tt=s.R16I),q===s.INT&&(tt=s.R32I)),w===s.RG&&(q===s.FLOAT&&(tt=s.RG32F),q===s.HALF_FLOAT&&(tt=s.RG16F),q===s.UNSIGNED_BYTE&&(tt=s.RG8),q===s.UNSIGNED_SHORT&&yt&&(tt=yt.RG16_EXT),q===s.SHORT&&yt&&(tt=yt.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(tt=s.RG8UI),q===s.UNSIGNED_SHORT&&(tt=s.RG16UI),q===s.UNSIGNED_INT&&(tt=s.RG32UI),q===s.BYTE&&(tt=s.RG8I),q===s.SHORT&&(tt=s.RG16I),q===s.INT&&(tt=s.RG32I)),w===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(tt=s.RGB8UI),q===s.UNSIGNED_SHORT&&(tt=s.RGB16UI),q===s.UNSIGNED_INT&&(tt=s.RGB32UI),q===s.BYTE&&(tt=s.RGB8I),q===s.SHORT&&(tt=s.RGB16I),q===s.INT&&(tt=s.RGB32I)),w===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(tt=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(tt=s.RGBA16UI),q===s.UNSIGNED_INT&&(tt=s.RGBA32UI),q===s.BYTE&&(tt=s.RGBA8I),q===s.SHORT&&(tt=s.RGBA16I),q===s.INT&&(tt=s.RGBA32I)),w===s.RGB&&(q===s.UNSIGNED_SHORT&&yt&&(tt=yt.RGB16_EXT),q===s.SHORT&&yt&&(tt=yt.RGB16_SNORM_EXT),q===s.UNSIGNED_INT_5_9_9_9_REV&&(tt=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(tt=s.R11F_G11F_B10F)),w===s.RGBA){let et=mt?Dr:ge.getTransfer(st);q===s.FLOAT&&(tt=s.RGBA32F),q===s.HALF_FLOAT&&(tt=s.RGBA16F),q===s.UNSIGNED_BYTE&&(tt=et===Te?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT&&yt&&(tt=yt.RGBA16_EXT),q===s.SHORT&&yt&&(tt=yt.RGBA16_SNORM_EXT),q===s.UNSIGNED_SHORT_4_4_4_4&&(tt=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(tt=s.RGB5_A1)}return(tt===s.R16F||tt===s.R32F||tt===s.RG16F||tt===s.RG32F||tt===s.RGBA16F||tt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(C,w){let q;return C?w===null||w===si||w===_s?q=s.DEPTH24_STENCIL8:w===Ln?q=s.DEPTH32F_STENCIL8:w===ur&&(q=s.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===si||w===_s?q=s.DEPTH_COMPONENT24:w===Ln?q=s.DEPTH_COMPONENT32F:w===ur&&(q=s.DEPTH_COMPONENT16),q}function T(C,w){return y(C)===!0||C.isFramebufferTexture&&C.minFilter!==He&&C.minFilter!==Tn?Math.log2(Math.max(w.width,w.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?w.mipmaps.length:1}function I(C){let w=new WeakRef(C);n.get(C).__ref=w,m.add(w),v.register(C,w,w)}function R(C){let w=n.get(C).__ref;w!==void 0&&(m.delete(w),v.unregister(w))}function U(C){N(C.target)}function G(C){V(C.target)}function N(C){C.removeEventListener("dispose",U),R(C),F(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&u.delete(C)}function V(C){C.removeEventListener("dispose",G),R(C),J(C)}function H(){for(let C of m){let w=C.deref();w!==void 0&&(w.isRenderTarget===!0?V(w):N(w))}m.clear(),u.clear()}function F(C){let w=n.get(C);if(w.__webglInit===void 0)return;let q=C.source,at=f.get(q);if(at){let st=at[w.__cacheKey];st.usedTimes--,st.usedTimes===0&&k(C),Object.keys(at).length===0&&f.delete(q)}n.remove(C)}function k(C){let w=n.get(C);s.deleteTexture(w.__webglTexture);let q=C.source,at=f.get(q);delete at[w.__cacheKey],o.memory.textures--}function J(C){let w=n.get(C);w.__depthDisposeCallback&&w.__depthDisposeCallback();let q=C.depthTexture;if(q&&q.renderTarget===C&&N(q),C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(w.__webglFramebuffer[st]))for(let mt=0;mt<w.__webglFramebuffer[st].length;mt++)s.deleteFramebuffer(w.__webglFramebuffer[st][mt]);else s.deleteFramebuffer(w.__webglFramebuffer[st]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[st])}else{if(Array.isArray(w.__webglFramebuffer))for(let st=0;st<w.__webglFramebuffer.length;st++)s.deleteFramebuffer(w.__webglFramebuffer[st]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let st=0;st<w.__webglColorRenderbuffer.length;st++)w.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[st]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let at=C.textures;for(let st=0,mt=at.length;st<mt;st++){let yt=n.get(at[st]);yt.__webglTexture&&(s.deleteTexture(yt.__webglTexture),o.memory.textures--),n.remove(at[st])}n.remove(C)}let W=0;function nt(){W=0}function ht(){return W}function vt(C){W=C}function Yt(){let C=W;return C>=i.maxTextures&&$t("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+i.maxTextures),W+=1,C}function K(C){let w=[];return w.push(C.wrapS),w.push(C.wrapT),w.push(C.wrapR||0),w.push(C.magFilter),w.push(C.minFilter),w.push(C.anisotropy),w.push(C.internalFormat),w.push(C.format),w.push(C.type),w.push(C.generateMipmaps),w.push(C.mipmapsAutoUpdate),w.push(C.premultiplyAlpha),w.push(C.flipY),w.push(C.unpackAlignment),w.push(C.colorSpace),w.join()}function xt(C,w){let q=n.get(C);if(C.isVideoTexture&&Xe(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&q.__version!==C.version){let at=C.image;if(at===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(q,C,w);return}}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+w)}function Ct(C,w){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){ft(q,C,w);return}else C.isExternalTexture&&(q.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+w)}function kt(C,w){let q=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&q.__version!==C.version){ft(q,C,w);return}e.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+w)}function Tt(C,w){let q=n.get(C);if(C.version>0&&q.__version!==C.version){It(q,C,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+w)}let Ot={[qs]:s.REPEAT,[ui]:s.CLAMP_TO_EDGE,[ha]:s.MIRRORED_REPEAT},Le={[He]:s.NEAREST,[Ba]:s.NEAREST_MIPMAP_NEAREST,[Xc]:s.NEAREST_MIPMAP_LINEAR,[Tn]:s.LINEAR,[ld]:s.LINEAR_MIPMAP_NEAREST,[Di]:s.LINEAR_MIPMAP_LINEAR},Xt={[dd]:s.NEVER,[eh]:s.ALWAYS,[fd]:s.LESS,[Qc]:s.LEQUAL,[pd]:s.EQUAL,[th]:s.GEQUAL,[md]:s.GREATER,[gd]:s.NOTEQUAL};function he(C,w){let q=w.magFilter,at=w.minFilter;if(w.type===Ln&&w.format!==fi&&w.format!==vi&&t.has("OES_texture_float_linear")===!1&&((q!==He||at!==He&&at!==Ba)&&Zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=He,at=at!==He&&at!==Tn&&w.mipmaps.length>0?Ba:He),s.texParameteri(C,s.TEXTURE_WRAP_S,Ot[w.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,Ot[w.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,Ot[w.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,Le[q]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,Le[at]),w.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,Xt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===He||w.minFilter!==Xc&&w.minFilter!==Di||w.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ve(C,w){let q=!1;C.__webglInit===void 0&&(C.__webglInit=!0,w.addEventListener("dispose",U),I(w));let at=w.source,st=f.get(at);st===void 0&&(st={},f.set(at,st));let mt=K(w);if(mt!==C.__cacheKey){st[mt]===void 0&&(st[mt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,q=!0),st[mt].usedTimes++;let yt=st[C.__cacheKey];yt!==void 0&&(st[C.__cacheKey].usedTimes--,yt.usedTimes===0&&k(w)),C.__cacheKey=mt,C.__webglTexture=st[mt].texture}return q}function rt(C,w,q){return Math.floor(Math.floor(C/q)/w)}function gt(C,w,q,at){let mt=C.updateRanges;if(mt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,q,at,w.data);else{mt.sort((Lt,L)=>Lt.start-L.start);let yt=0;for(let Lt=1;Lt<mt.length;Lt++){let L=mt[yt],Q=mt[Lt],lt=L.start+L.count,dt=rt(Q.start,w.width,4),wt=rt(L.start,w.width,4);Q.start<=lt+1&&dt===wt&&rt(Q.start+Q.count-1,w.width,4)===dt?L.count=Math.max(L.count,Q.start+Q.count-L.start):(++yt,mt[yt]=Q)}mt.length=yt+1;let tt=e.getParameter(s.UNPACK_ROW_LENGTH),et=e.getParameter(s.UNPACK_SKIP_PIXELS),_t=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let Lt=0,L=mt.length;Lt<L;Lt++){let Q=mt[Lt],lt=Math.floor(Q.start/4),dt=Math.ceil(Q.count/4),wt=lt%w.width,At=Math.floor(lt/w.width),Zt=dt,ct=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(s.UNPACK_SKIP_ROWS,At),e.texSubImage2D(s.TEXTURE_2D,0,wt,At,Zt,ct,q,at,w.data)}C.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,tt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,et),e.pixelStorei(s.UNPACK_SKIP_ROWS,_t)}}function ft(C,w,q){let at=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(at=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(at=s.TEXTURE_3D);let st=ve(C,w),mt=w.source;e.bindTexture(at,C.__webglTexture,s.TEXTURE0+q);let yt=n.get(mt);if(mt.version!==yt.__version||st===!0){if(e.activeTexture(s.TEXTURE0+q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ct=ge.getPrimaries(ge.workingColorSpace),se=w.colorSpace===Ni?null:ge.getPrimaries(w.colorSpace),Bt=w.colorSpace===Ni||ct===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let et=g(w.image,!1,i.maxTextureSize);et=qt(w,et);let _t=r.convert(w.format,w.colorSpace),Lt=r.convert(w.type),L=b(w.internalFormat,_t,Lt,w.normalized,w.colorSpace,w.isVideoTexture);he(at,w);let Q,lt=w.mipmaps,dt=w.isVideoTexture!==!0,wt=yt.__version===void 0||st===!0,At=mt.dataReady,Zt=T(w,et);if(w.isDepthTexture)L=x(w.format===vi,w.type),wt&&(dt?e.texStorage2D(s.TEXTURE_2D,1,L,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,L,et.width,et.height,0,_t,Lt,null));else if(w.isDataTexture)if(lt.length>0){dt&&wt&&e.texStorage2D(s.TEXTURE_2D,Zt,L,lt[0].width,lt[0].height);for(let ct=0,se=lt.length;ct<se;ct++)Q=lt[ct],dt?At&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,Q.width,Q.height,_t,Lt,Q.data):e.texImage2D(s.TEXTURE_2D,ct,L,Q.width,Q.height,0,_t,Lt,Q.data);w.generateMipmaps=!1}else dt?(wt&&e.texStorage2D(s.TEXTURE_2D,Zt,L,et.width,et.height),At&&gt(w,et,_t,Lt)):e.texImage2D(s.TEXTURE_2D,0,L,et.width,et.height,0,_t,Lt,et.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){dt&&wt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,L,lt[0].width,lt[0].height,et.depth);for(let ct=0,se=lt.length;ct<se;ct++)if(Q=lt[ct],w.format!==ri)if(_t!==null)if(dt){if(At)if(w.layerUpdates.size>0){let Bt=lh(Q.width,Q.height,w.format,w.type);for(let Et of w.layerUpdates){let ae=Q.data.subarray(Et*Bt/Q.data.BYTES_PER_ELEMENT,(Et+1)*Bt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,Et,Q.width,Q.height,1,_t,ae)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,Q.width,Q.height,et.depth,_t,Q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ct,L,Q.width,Q.height,et.depth,0,Q.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?At&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,Q.width,Q.height,et.depth,_t,Lt,Q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ct,L,Q.width,Q.height,et.depth,0,_t,Lt,Q.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{dt&&wt&&e.texStorage2D(s.TEXTURE_2D,Zt,L,lt[0].width,lt[0].height);for(let ct=0,se=lt.length;ct<se;ct++)Q=lt[ct],w.format!==ri?_t!==null?dt?At&&e.compressedTexSubImage2D(s.TEXTURE_2D,ct,0,0,Q.width,Q.height,_t,Q.data):e.compressedTexImage2D(s.TEXTURE_2D,ct,L,Q.width,Q.height,0,Q.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?At&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,Q.width,Q.height,_t,Lt,Q.data):e.texImage2D(s.TEXTURE_2D,ct,L,Q.width,Q.height,0,_t,Lt,Q.data)}else if(w.isDataArrayTexture)if(dt){if(wt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Zt,L,et.width,et.height,et.depth),At)if(w.layerUpdates.size>0){let ct=lh(et.width,et.height,w.format,w.type);for(let se of w.layerUpdates){let Bt=et.data.subarray(se*ct/et.data.BYTES_PER_ELEMENT,(se+1)*ct/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,se,et.width,et.height,1,_t,Lt,Bt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,_t,Lt,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,L,et.width,et.height,et.depth,0,_t,Lt,et.data);else if(w.isData3DTexture)dt?(wt&&e.texStorage3D(s.TEXTURE_3D,Zt,L,et.width,et.height,et.depth),At&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,_t,Lt,et.data)):e.texImage3D(s.TEXTURE_3D,0,L,et.width,et.height,et.depth,0,_t,Lt,et.data);else if(w.isFramebufferTexture){if(wt)if(dt)e.texStorage2D(s.TEXTURE_2D,Zt,L,et.width,et.height);else{let ct=et.width,se=et.height;for(let Bt=0;Bt<Zt;Bt++)e.texImage2D(s.TEXTURE_2D,Bt,L,ct,se,0,_t,Lt,null),ct>>=1,se>>=1}}else if(w.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ct=s.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ct){ct.appendChild(et),u.add(w),ct.onpaint=ae=>{let Je=ae.changedElements;for(let Kn of u)Je.includes(Kn.image)&&(Kn.needsUpdate=!0)},ct.requestPaint();return}let se;try{se=ct.getElementImageDefaultSize(et)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;ct.requestPaint();return}let Bt=Math.ceil(se.width),Et=Math.ceil(se.height);if(Bt===0||Et===0)return;(wt||C.__width!==Bt||C.__height!==Et)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Bt,Et,0,s.RGBA,s.UNSIGNED_BYTE,null),C.__width=Bt,C.__height=Et),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,et,{width:Bt,height:Et}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(lt.length>0){if(dt&&wt){let ct=Kt(lt[0]);e.texStorage2D(s.TEXTURE_2D,Zt,L,ct.width,ct.height)}for(let ct=0,se=lt.length;ct<se;ct++)Q=lt[ct],dt?At&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,_t,Lt,Q):e.texImage2D(s.TEXTURE_2D,ct,L,_t,Lt,Q);w.generateMipmaps=!1}else if(dt){if(wt){let ct=Kt(et);e.texStorage2D(s.TEXTURE_2D,Zt,L,ct.width,ct.height)}At&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t,Lt,et)}else e.texImage2D(s.TEXTURE_2D,0,L,_t,Lt,et);y(w)&&w.mipmapsAutoUpdate===!0&&M(at),yt.__version=mt.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function It(C,w,q){if(w.image.length!==6)return;let at=ve(C,w),st=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+q);let mt=n.get(st);if(st.version!==mt.__version||at===!0){e.activeTexture(s.TEXTURE0+q);let yt=ge.getPrimaries(ge.workingColorSpace),tt=w.colorSpace===Ni?null:ge.getPrimaries(w.colorSpace),et=w.colorSpace===Ni||yt===tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let _t=w.isCompressedTexture||w.image[0].isCompressedTexture,Lt=w.image[0]&&w.image[0].isDataTexture,L=[];for(let Et=0;Et<6;Et++)!_t&&!Lt?L[Et]=g(w.image[Et],!0,i.maxCubemapSize):L[Et]=Lt?w.image[Et].image:w.image[Et],L[Et]=qt(w,L[Et]);let Q=L[0],lt=r.convert(w.format,w.colorSpace),dt=r.convert(w.type),wt=b(w.internalFormat,lt,dt,w.normalized,w.colorSpace),At=w.isVideoTexture!==!0,Zt=mt.__version===void 0||at===!0,ct=st.dataReady,se=T(w,Q);he(s.TEXTURE_CUBE_MAP,w);let Bt;if(w.isDepthTexture){if(wt=x(w.format===vi,w.type),Zt)if(At)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,wt,Q.width,Q.height);else for(let Et=0;Et<6;Et++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,wt,Q.width,Q.height,0,lt,dt,null)}else if(_t){At&&Zt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,se,wt,Q.width,Q.height);for(let Et=0;Et<6;Et++){Bt=L[Et].mipmaps;for(let ae=0;ae<Bt.length;ae++){let Je=Bt[ae];w.format!==ri?lt!==null?At?ct&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ae,0,0,Je.width,Je.height,lt,Je.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ae,wt,Je.width,Je.height,0,Je.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ae,0,0,Je.width,Je.height,lt,dt,Je.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ae,wt,Je.width,Je.height,0,lt,dt,Je.data)}}}else{if(Bt=w.mipmaps,At&&Zt){Bt.length>0&&se++;let Et=Kt(L[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,se,wt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Lt){At?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,L[Et].width,L[Et].height,lt,dt,L[Et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,wt,L[Et].width,L[Et].height,0,lt,dt,L[Et].data);for(let ae=0;ae<Bt.length;ae++){let Kn=Bt[ae].image[Et].image;At?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ae+1,0,0,Kn.width,Kn.height,lt,dt,Kn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ae+1,wt,Kn.width,Kn.height,0,lt,dt,Kn.data)}}else{At?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,lt,dt,L[Et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,wt,lt,dt,L[Et]);for(let ae=0;ae<Bt.length;ae++){let Je=Bt[ae];At?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ae+1,0,0,lt,dt,Je.image[Et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ae+1,wt,lt,dt,Je.image[Et])}}}y(w)&&w.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),mt.__version=st.version,w.onUpdate&&w.onUpdate(w)}C.__version=w.version}function bt(C,w,q,at,st,mt){let yt=r.convert(q.format,q.colorSpace),tt=r.convert(q.type),et=b(q.internalFormat,yt,tt,q.normalized,q.colorSpace),_t=n.get(w),Lt=n.get(q);if(Lt.__renderTarget=w,!_t.__hasExternalTextures){let L=Math.max(1,w.width>>mt),Q=Math.max(1,w.height>>mt);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,mt,et,L,Q,w.depth,0,yt,tt,null):e.texImage2D(st,mt,et,L,Q,0,yt,tt,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),pt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,st,Lt.__webglTexture,0,De(w)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,at,st,Lt.__webglTexture,mt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ne(C,w,q){if(s.bindRenderbuffer(s.RENDERBUFFER,C),w.depthBuffer){let at=w.depthTexture,st=at&&at.isDepthTexture?at.type:null,mt=x(w.stencilBuffer,st),yt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;pt(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,De(w),mt,w.width,w.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,De(w),mt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,mt,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,C)}else{let at=w.textures;for(let st=0;st<at.length;st++){let mt=at[st],yt=r.convert(mt.format,mt.colorSpace),tt=r.convert(mt.type),et=b(mt.internalFormat,yt,tt,mt.normalized,mt.colorSpace);pt(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,De(w),et,w.width,w.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,De(w),et,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,et,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function zt(C,w,q){let at=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(w.depthTexture);st.__renderTarget=w;let mt=at?w.depthTexture.image[0]:w.depthTexture.image;(!st.__webglTexture||mt.width!==w.width||mt.height!==w.height)&&(mt.width=w.width,mt.height=w.height,w.depthTexture.needsUpdate=!0),at?Tt(w.depthTexture,0):xt(w.depthTexture,0);let yt=st.__webglTexture,tt=De(w),et=at?s.TEXTURE_CUBE_MAP_POSITIVE_X+q:s.TEXTURE_2D,_t=w.depthTexture.format===vi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===fi)pt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_t,et,yt,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,_t,et,yt,0);else if(w.depthTexture.format===vi)pt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_t,et,yt,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,_t,et,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ue(C){let w=n.get(C),q=C.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==C.depthTexture){let at=C.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),at){let st=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,at.removeEventListener("dispose",st)};at.addEventListener("dispose",st),w.__depthDisposeCallback=st}w.__boundDepthTexture=at}if(C.depthTexture&&!w.__autoAllocateDepthBuffer)if(q)for(let at=0;at<6;at++)zt(w.__webglFramebuffer[at],C,at);else C.texture.mipmaps.length>0?zt(w.__webglFramebuffer[0],C,0):zt(w.__webglFramebuffer,C,0);else if(q){w.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[at]),w.__webglDepthbuffer[at]===void 0)w.__webglDepthbuffer[at]=s.createRenderbuffer(),ne(w.__webglDepthbuffer[at],C,!1);else{let st=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=w.__webglDepthbuffer[at];s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,mt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),ne(w.__webglDepthbuffer,C,!1);else{let st=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,mt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function pe(C,w,q){let at=n.get(C);w!==void 0&&bt(at.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&ue(C)}function Me(C){let w=C.texture,q=n.get(C),at=n.get(w);C.addEventListener("dispose",G),I(C);let st=C.textures,mt=C.isWebGLCubeRenderTarget===!0,yt=st.length>1;if(yt||(at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture()),at.__version=w.version,o.memory.textures++),mt){q.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0){q.__webglFramebuffer[tt]=[];for(let et=0;et<w.mipmaps.length;et++)q.__webglFramebuffer[tt][et]=s.createFramebuffer()}else q.__webglFramebuffer[tt]=s.createFramebuffer()}else{if(w.mipmaps.length>0){q.__webglFramebuffer=[];for(let tt=0;tt<w.mipmaps.length;tt++)q.__webglFramebuffer[tt]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(yt)for(let tt=0,et=st.length;tt<et;tt++){let _t=n.get(st[tt]);_t.__webglTexture===void 0&&(_t.__webglTexture=s.createTexture(),o.memory.textures++)}if(C.samples>0&&pt(C)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let tt=0;tt<st.length;tt++){let et=st[tt];q.__webglColorRenderbuffer[tt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[tt]);let _t=r.convert(et.format,et.colorSpace),Lt=r.convert(et.type),L=b(et.internalFormat,_t,Lt,et.normalized,et.colorSpace,C.isXRRenderTarget===!0),Q=De(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,L,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.RENDERBUFFER,q.__webglColorRenderbuffer[tt])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),ne(q.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(mt){e.bindTexture(s.TEXTURE_CUBE_MAP,at.__webglTexture),he(s.TEXTURE_CUBE_MAP,w);for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)bt(q.__webglFramebuffer[tt][et],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else bt(q.__webglFramebuffer[tt],C,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);y(w)?M(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let tt=0,et=st.length;tt<et;tt++){let _t=st[tt],Lt=n.get(_t),L=s.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(L=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(L,Lt.__webglTexture),he(L,_t),bt(q.__webglFramebuffer,C,_t,s.COLOR_ATTACHMENT0+tt,L,0),y(_t)&&M(L)}e.unbindTexture()}else{let tt=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(tt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(tt,at.__webglTexture),he(tt,w),w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)bt(q.__webglFramebuffer[et],C,w,s.COLOR_ATTACHMENT0,tt,et);else bt(q.__webglFramebuffer,C,w,s.COLOR_ATTACHMENT0,tt,0);y(w)?M(tt):w.mipmaps.length>0&&s.texParameteri(tt,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&ue(C)}function z(C){let w=C.textures;for(let q=0,at=w.length;q<at;q++){let st=w[q];if(y(st)&&st.mipmapsAutoUpdate===!0){let mt=S(C),yt=n.get(st).__webglTexture;e.bindTexture(mt,yt),M(mt),e.unbindTexture()}}}let $e=[];function de(C){if(C.samples>0){if(pt(C)===!1){let w=C.textures,q=C.width,at=C.height,st=s.COLOR_BUFFER_BIT,mt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=n.get(C),tt=w.length>1;if(tt)for(let _t=0;_t<w.length;_t++)e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let _t=0;_t<w.length;_t++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),tt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,yt.__webglColorRenderbuffer[_t]);let Lt=n.get(w[_t]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Lt,0)}s.blitFramebuffer(0,0,q,at,0,0,q,at,st,s.NEAREST),l===!0&&($e.length=0,$e.push(s.COLOR_ATTACHMENT0+_t),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&$e.push(mt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,$e))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),tt)for(let _t=0;_t<w.length;_t++){e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,yt.__webglColorRenderbuffer[_t]);let Lt=n.get(w[_t]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,Lt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&l){let w=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function De(C){return Math.min(i.maxSamples,C.samples)}function pt(C){let w=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Xe(C){let w=o.render.frame;h.get(C)!==w&&(h.set(C,w),C.update())}function qt(C,w){let q=C.colorSpace,at=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||q!==Lr&&q!==Ni&&(ge.getTransfer(q)===Te?(at!==ri||st!==In)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Vt("WebGLTextures: Unsupported texture color space:",q)),w}function Kt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(c.width=C.naturalWidth||C.width,c.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(c.width=C.displayWidth,c.height=C.displayHeight):(c.width=C.width,c.height=C.height),c}this.allocateTextureUnit=Yt,this.resetTextureUnits=nt,this.getTextureUnits=ht,this.setTextureUnits=vt,this.setTexture2D=xt,this.setTexture2DArray=Ct,this.setTexture3D=kt,this.setTextureCube=Tt,this.rebindTextures=pe,this.setupRenderTarget=Me,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=pt,this.dispose=H}function z_(s,t){function e(n,i=Ni){let r,o=ge.getTransfer(i);if(n===In)return s.UNSIGNED_BYTE;if(n===za)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ga)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Zc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===$c)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===qc)return s.BYTE;if(n===Yc)return s.SHORT;if(n===ur)return s.UNSIGNED_SHORT;if(n===ka)return s.INT;if(n===si)return s.UNSIGNED_INT;if(n===Ln)return s.FLOAT;if(n===Vn)return s.HALF_FLOAT;if(n===Jc)return s.ALPHA;if(n===Kc)return s.RGB;if(n===ri)return s.RGBA;if(n===fi)return s.DEPTH_COMPONENT;if(n===vi)return s.DEPTH_STENCIL;if(n===jc)return s.RED;if(n===Va)return s.RED_INTEGER;if(n===ji)return s.RG;if(n===Ha)return s.RG_INTEGER;if(n===Wa)return s.RGBA_INTEGER;if(n===co||n===ho||n===uo||n===fo)if(o===Te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xa||n===qa||n===Ya||n===Za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ya)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$a||n===Ja||n===Ka||n===ja||n===Qa||n===po||n===tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===$a||n===Ja)return o===Te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ka)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ja)return r.COMPRESSED_R11_EAC;if(n===Qa)return r.COMPRESSED_SIGNED_R11_EAC;if(n===po)return r.COMPRESSED_RG11_EAC;if(n===tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===el||n===nl||n===il||n===sl||n===rl||n===ol||n===al||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===el)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ol)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===al)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ul)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return o===Te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ml||n===gl||n===_l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ml)return o===Te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xl||n===vl||n===mo||n===yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var G_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V_=`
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

}`,bh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Vr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new zn({vertexShader:G_,fragmentShader:V_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new j(new kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Th=class extends pi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,m=null,v=typeof XRWebGLBinding<"u",d=new bh,_={},g=e.getContextAttributes(),y=null,M=null,S=[],b=[],x=new ot,T=null,I=null,R=new hn;R.viewport=new Ee;let U=new hn;U.viewport=new Ee;let G=[R,U],N=new Fa,V=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let xt=S[K];return xt===void 0&&(xt=new Ks,S[K]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(K){let xt=S[K];return xt===void 0&&(xt=new Ks,S[K]=xt),xt.getGripSpace()},this.getHand=function(K){let xt=S[K];return xt===void 0&&(xt=new Ks,S[K]=xt),xt.getHandSpace()};function F(K){let xt=b.indexOf(K.inputSource);if(xt===-1)return;let Ct=S[xt];Ct!==void 0&&(Ct.update(K.inputSource,K.frame,c||o),Ct.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",J);for(let K=0;K<S.length;K++){let xt=b[K];xt!==null&&(b[K]=null,S[K].disconnect(xt))}V=null,H=null,d.reset();for(let K in _)delete _[K];if(t.setRenderTarget(y),f=null,p=null,u=null,i=null,M=null,Yt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),I!==null){let K=I.camera;K.fov=I.fov,K.zoom=I.zoom,K.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(K){if(i=K,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",k),i.addEventListener("inputsourceschange",J),g.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,kt=null,Tt=null;g.depth&&(Tt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=g.stencil?vi:fi,kt=g.stencil?_s:si);let Ot={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(Ot),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new An(p.textureWidth,p.textureHeight,{format:ri,type:In,depthTexture:new Ii(p.textureWidth,p.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Ct={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Ct),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new An(f.framebufferWidth,f.framebufferHeight,{format:ri,type:In,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Yt.setContext(i),Yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function J(K){for(let xt=0;xt<K.removed.length;xt++){let Ct=K.removed[xt],kt=b.indexOf(Ct);kt>=0&&(b[kt]=null,S[kt].disconnect(Ct))}for(let xt=0;xt<K.added.length;xt++){let Ct=K.added[xt],kt=b.indexOf(Ct);if(kt===-1){for(let Ot=0;Ot<S.length;Ot++)if(Ot>=b.length){b.push(Ct),kt=Ot;break}else if(b[Ot]===null){b[Ot]=Ct,kt=Ot;break}if(kt===-1)break}let Tt=S[kt];Tt&&Tt.connect(Ct)}}function W(K,xt){xt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(xt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(i===null)return;let xt=K.near,Ct=K.far;d.texture!==null&&(d.depthNear>0&&(xt=d.depthNear),d.depthFar>0&&(Ct=d.depthFar)),N.near=U.near=R.near=xt,N.far=U.far=R.far=Ct,(V!==N.near||H!==N.far)&&(i.updateRenderState({depthNear:N.near,depthFar:N.far}),V=N.near,H=N.far),N.layers.mask=K.layers.mask|6,R.layers.mask=N.layers.mask&-5,U.layers.mask=N.layers.mask&-3;let kt=K.parent,Tt=N.cameras;W(N,kt);for(let Ot=0;Ot<Tt.length;Ot++)W(Tt[Ot],kt);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&K.isPerspectiveCamera&&(I={camera:K,fov:K.fov,zoom:K.zoom}),nt(K,N,kt)};function nt(K,xt,Ct){Ct===null?K.matrix.copy(xt.matrixWorld):(K.matrix.copy(Ct.matrixWorld),K.matrix.invert(),K.matrix.multiply(xt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(xt.projectionMatrix),K.projectionMatrixInverse.copy(xt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=da*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(K){l=K,p!==null&&(p.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(N)},this.getCameraTexture=function(K){return _[K]};let ht=null;function vt(K,xt){if(h=xt.getViewerPose(c||o),m=xt,h!==null){let Ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let kt=!1;Ct.length!==N.cameras.length&&(N.cameras.length=0,kt=!0);for(let Xt=0;Xt<Ct.length;Xt++){let he=Ct[Xt],ve=null;if(f!==null)ve=f.getViewport(he);else{let gt=u.getViewSubImage(p,he);ve=gt.viewport,Xt===0&&(t.setRenderTargetTextures(M,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(M))}let rt=G[Xt];rt===void 0&&(rt=new hn,rt.layers.enable(Xt),rt.viewport=new Ee,G[Xt]=rt),rt.matrix.fromArray(he.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(he.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(ve.x,ve.y,ve.width,ve.height),Xt===0&&(N.matrix.copy(rt.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),kt===!0&&N.cameras.push(rt)}let Tt=i.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Xt=u.getDepthInformation(Ct[0]);Xt&&Xt.isValid&&Xt.texture&&d.init(Xt,i.renderState)}if(Tt&&Tt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Xt=0;Xt<Ct.length;Xt++){let he=Ct[Xt].camera;if(he){let ve=_[he];ve||(ve=new Vr,_[he]=ve);let rt=u.getCameraImage(he);ve.sourceTexture=rt}}}}for(let Ct=0;Ct<S.length;Ct++){let kt=b[Ct],Tt=S[Ct];kt!==null&&Tt!==void 0&&Tt.update(kt,xt,c||o)}ht&&ht(K,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),m=null}let Yt=new Qd;Yt.setAnimationLoop(vt),this.setAnimationLoop=function(K){ht=K},this.dispose=function(){}}},H_=new we,hf=new te;hf.set(-1,0,0,0,1,0,0,0,1);function W_(s,t){function e(d,_){d.matrixAutoUpdate===!0&&d.updateMatrix(),_.value.copy(d.matrix)}function n(d,_){_.color.getRGB(d.fogColor.value,rh(s)),_.isFog?(d.fogNear.value=_.near,d.fogFar.value=_.far):_.isFogExp2&&(d.fogDensity.value=_.density)}function i(d,_,g,y,M){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(d,_):_.isMeshLambertMaterial?(r(d,_),_.envMap&&(d.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(d,_),u(d,_)):_.isMeshPhongMaterial?(r(d,_),h(d,_),_.envMap&&(d.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(d,_),p(d,_),_.isMeshPhysicalMaterial&&f(d,_,M)):_.isMeshMatcapMaterial?(r(d,_),m(d,_)):_.isMeshDepthMaterial?r(d,_):_.isMeshDistanceMaterial?(r(d,_),v(d,_)):_.isMeshNormalMaterial?r(d,_):_.isLineBasicMaterial?(o(d,_),_.isLineDashedMaterial&&a(d,_)):_.isPointsMaterial?l(d,_,g,y):_.isSpriteMaterial?c(d,_):_.isShadowMaterial?(d.color.value.copy(_.color),d.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(d,_){d.opacity.value=_.opacity,_.color&&d.diffuse.value.copy(_.color),_.emissive&&d.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(d.map.value=_.map,e(_.map,d.mapTransform)),_.alphaMap&&(d.alphaMap.value=_.alphaMap,e(_.alphaMap,d.alphaMapTransform)),_.bumpMap&&(d.bumpMap.value=_.bumpMap,e(_.bumpMap,d.bumpMapTransform),d.bumpScale.value=_.bumpScale,_.side===dn&&(d.bumpScale.value*=-1)),_.normalMap&&(d.normalMap.value=_.normalMap,e(_.normalMap,d.normalMapTransform),d.normalScale.value.copy(_.normalScale),_.side===dn&&d.normalScale.value.negate()),_.displacementMap&&(d.displacementMap.value=_.displacementMap,e(_.displacementMap,d.displacementMapTransform),d.displacementScale.value=_.displacementScale,d.displacementBias.value=_.displacementBias),_.emissiveMap&&(d.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,d.emissiveMapTransform)),_.specularMap&&(d.specularMap.value=_.specularMap,e(_.specularMap,d.specularMapTransform)),_.alphaTest>0&&(d.alphaTest.value=_.alphaTest);let g=t.get(_),y=g.envMap,M=g.envMapRotation;y&&(d.envMap.value=y,d.envMapRotation.value.setFromMatrix4(H_.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(hf),d.reflectivity.value=_.reflectivity,d.ior.value=_.ior,d.refractionRatio.value=_.refractionRatio),_.lightMap&&(d.lightMap.value=_.lightMap,d.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,d.lightMapTransform)),_.aoMap&&(d.aoMap.value=_.aoMap,d.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,d.aoMapTransform))}function o(d,_){d.diffuse.value.copy(_.color),d.opacity.value=_.opacity,_.map&&(d.map.value=_.map,e(_.map,d.mapTransform))}function a(d,_){d.dashSize.value=_.dashSize,d.totalSize.value=_.dashSize+_.gapSize,d.scale.value=_.scale}function l(d,_,g,y){d.diffuse.value.copy(_.color),d.opacity.value=_.opacity,d.size.value=_.size*g,d.scale.value=y*.5,_.map&&(d.map.value=_.map,e(_.map,d.uvTransform)),_.alphaMap&&(d.alphaMap.value=_.alphaMap,e(_.alphaMap,d.alphaMapTransform)),_.alphaTest>0&&(d.alphaTest.value=_.alphaTest)}function c(d,_){d.diffuse.value.copy(_.color),d.opacity.value=_.opacity,d.rotation.value=_.rotation,_.map&&(d.map.value=_.map,e(_.map,d.mapTransform)),_.alphaMap&&(d.alphaMap.value=_.alphaMap,e(_.alphaMap,d.alphaMapTransform)),_.alphaTest>0&&(d.alphaTest.value=_.alphaTest)}function h(d,_){d.specular.value.copy(_.specular),d.shininess.value=Math.max(_.shininess,1e-4)}function u(d,_){_.gradientMap&&(d.gradientMap.value=_.gradientMap)}function p(d,_){d.metalness.value=_.metalness,_.metalnessMap&&(d.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,d.metalnessMapTransform)),d.roughness.value=_.roughness,_.roughnessMap&&(d.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,d.roughnessMapTransform)),_.envMap&&(d.envMapIntensity.value=_.envMapIntensity)}function f(d,_,g){d.ior.value=_.ior,_.diffuseRoughness>0&&(d.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),_.sheen>0&&(d.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),d.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(d.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,d.sheenColorMapTransform)),_.sheenRoughnessMap&&(d.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,d.sheenRoughnessMapTransform))),_.clearcoat>0&&(d.clearcoat.value=_.clearcoat,d.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(d.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,d.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(d.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===dn&&d.clearcoatNormalScale.value.negate())),_.dispersion>0&&(d.dispersion.value=_.dispersion),_.retroreflectivity>0&&(d.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(d.iridescence.value=_.iridescence,d.iridescenceIOR.value=_.iridescenceIOR,d.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(d.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,d.iridescenceMapTransform)),_.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),_.transmission>0&&(d.transmission.value=_.transmission,d.transmissionSamplerMap.value=g.texture,d.transmissionSamplerSize.value.set(g.width,g.height),_.transmissionMap&&(d.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,d.transmissionMapTransform)),d.thickness.value=_.thickness,_.thicknessMap&&(d.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=_.attenuationDistance,d.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(d.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(d.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=_.specularIntensity,d.specularColor.value.copy(_.specularColor),_.specularColorMap&&(d.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,d.specularColorMapTransform)),_.specularIntensityMap&&(d.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,d.specularIntensityMapTransform))}function m(d,_){_.matcap&&(d.matcap.value=_.matcap)}function v(d,_){let g=t.get(_).light;d.referencePosition.value.setFromMatrixPosition(g.matrixWorld),d.nearDistance.value=g.shadow.camera.near,d.farDistance.value=g.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function X_(s,t,e,n){let i={},r={};function o(g,y){let M=y.program;n.uniformBlockBinding(g,M,i[g.id])}function a(g,y){let M=i[g.id];M===void 0&&(m(g),M=l(g),i[g.id]=M,g.addEventListener("dispose",d));let S=y.program;n.updateUBOMapping(g,S);let b=t.render.frame;r[g.id]!==b&&(c(g),r[g.id]=b)}function l(g){let y=s.createBuffer(),M=g.__size,S=g.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,M,S),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(g){let y=i[g.id],M=g.uniforms,S=g.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let b=0,x=M.length;b<x;b++){let T=M[b];if(Array.isArray(T))for(let I=0,R=T.length;I<R;I++)h(T[I],b,I,S);else h(T,b,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(g,y,M,S){if(p(g,y,M,S)===!0){let b=g.__offset,x=g.value;if(Array.isArray(x)){let T=0;for(let I=0;I<x.length;I++){let R=x[I],U=v(R,!0);u(R,g.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,g.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,g.__data)}}function u(g,y,M){typeof g=="number"||typeof g=="boolean"?y[M]=g:g.isMatrix3?(y[M]=g.elements[0],y[M+1]=g.elements[1],y[M+2]=g.elements[2],y[M+3]=0,y[M+4]=g.elements[3],y[M+5]=g.elements[4],y[M+6]=g.elements[5],y[M+7]=0,y[M+8]=g.elements[6],y[M+9]=g.elements[7],y[M+10]=g.elements[8],y[M+11]=0):ArrayBuffer.isView(g)?y.set(g.subarray(0,y.length-M),M):g.toArray(y,M)}function p(g,y,M,S){let b=g.value,x=y+"_"+M;if(Array.isArray(b)){S[x]===void 0&&(S[x]=[]);let T=S[x],I=!1;for(let R=0;R<b.length;R++)f(b[R],T,R)===!0&&(I=!0);return I}return f(b,S,x)}function f(g,y,M){if(y[M]===void 0)return typeof g=="number"||typeof g=="boolean"?y[M]=g:ArrayBuffer.isView(g)?y[M]=g.slice():y[M]=g.clone(),!0;{let S=y[M];if(typeof g=="number"||typeof g=="boolean"){if(S!==g)return y[M]=g,!0}else{if(ArrayBuffer.isView(g))return!0;if(S.equals(g)===!1)return S.copy(g),!0}}return!1}function m(g){let y=g.uniforms,M=0,S=16;for(let x=0,T=y.length;x<T;x++){let I=Array.isArray(y[x])?y[x]:[y[x]];for(let R=0,U=I.length;R<U;R++){let G=I[R],N=Array.isArray(G.value)?G.value:[G.value],V=Array.isArray(y[x])||Array.isArray(G.value),H=M;for(let k=0,J=N.length;k<J;k++){let W=N[k],nt=v(W,V),ht=M%S,vt=ht%nt.boundary,Yt=ht+vt;M+=vt,Yt!==0&&S-Yt<nt.storage&&(M+=S-Yt),k===0&&(H=M),M+=nt.storage}let F=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new F((M-H)/Float32Array.BYTES_PER_ELEMENT),G.__offset=H}}let b=M%S;return b>0&&(M+=S-b),g.__size=M,g.__cache={},this}function v(g,y){let M={boundary:0,storage:0};return typeof g=="number"||typeof g=="boolean"?(M.boundary=4,M.storage=4):g.isVector2?(M.boundary=8,M.storage=8):g.isVector3||g.isColor?(M.boundary=16,M.storage=12):g.isVector4?(M.boundary=16,M.storage=16):g.isMatrix3?(M.boundary=16,M.storage=48):g.isMatrix4?(M.boundary=16,M.storage=64):g.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(g)?(M.boundary=16,M.storage=g.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",g),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(g){let y=g.target;y.removeEventListener("dispose",d),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function _(){for(let g in i)s.deleteBuffer(i[g]);i={},r={}}return{bind:o,update:a,dispose:_}}var q_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function Y_(){return yi===null&&(yi=new ga(q_,16,16,ji,Vn),yi.name="DFG_LUT",yi.minFilter=Tn,yi.magFilter=Tn,yi.wrapS=ui,yi.wrapT=ui,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var Rl=class{constructor(t={}){let{canvas:e=_d(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:f=In}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let v=f,d=new Set([Wa,Ha,Va]),_=new Set([In,si,ur,_s,za,Ga]),g=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,x=[],T=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,G=null,N=null,V=null,H=null;this._outputColorSpace=Ue;let F=0,k=0,J=null,W=-1,nt=null,ht=new Ee,vt=new Ee,Yt=null,K=new ee(0),xt=0,Ct=e.width,kt=e.height,Tt=1,Ot=null,Le=null,Xt=new Ee(0,0,Ct,kt),he=new Ee(0,0,Ct,kt),ve=!1,rt=new Xi,gt=new _a,ft=!1,It=!1,bt=new we,ne=new B,zt=new Ee,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pe=!1;function Me(){return J===null?Tt:1}let z=n;function $e(A,O){return e.getContext(A,O)}let de,De,pt,Xe,qt,Kt,C,w,q,at,st,mt,yt,tt,et,_t,Lt,L,Q,lt,dt,wt,At;try{let A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),z===null){let O="webgl2";if(z=$e(O,A),z===null)throw $e(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(A){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Vt("WebGLRenderer: "+A.message),A}function Zt(){de=new s1(z),de.init(),dt=new z_(z,de),De=new Yg(z,de,t,dt),pt=new B_(z,de),De.reversedDepthBuffer&&p&&pt.buffers.depth.setReversed(!0),N=z.createFramebuffer(),V=z.createFramebuffer(),H=z.createFramebuffer(),Xe=new a1(z),qt=new T_,Kt=new k_(z,de,pt,qt,De,dt,Xe),C=new i1(R),w=new o0(z),wt=new Xg(z,w),q=new r1(z,w,Xe,wt),at=new c1(z,q,w,wt,Xe),L=new l1(z,De,Kt),et=new Zg(qt),st=new b_(R,C,de,De,wt,et),mt=new W_(R,qt),yt=new A_,tt=new L_(de),Lt=new Wg(R,C,pt,at,m,l),_t=new O_(R,at,De),At=new X_(z,Xe,De,pt),Q=new qg(z,de,Xe),lt=new o1(z,de,Xe),Xe.programs=st.programs,R.capabilities=De,R.extensions=de,R.properties=qt,R.renderLists=yt,R.shadowMap=_t,R.state=pt,R.info=Xe}v!==In&&(I=new u1(v,e.width,e.height,a,i,r));let ct=new Th(R,z);this.xr=ct,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=de.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=de.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(A){A===void 0||A===Tt||(Tt=A,this.setSize(Ct,kt,!1))},this.getSize=function(A){return A.set(Ct,kt)},this.setSize=function(A,O,$=!0){if(ct.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=A,kt=O,e.width=Math.floor(A*Tt),e.height=Math.floor(O*Tt),$===!0&&(e.style.width=A+"px",e.style.height=O+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(Ct*Tt,kt*Tt).floor()},this.setDrawingBufferSize=function(A,O,$){Ct=A,kt=O,Tt=$,e.width=Math.floor(A*$),e.height=Math.floor(O*$),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,O)},this.setEffects=function(A){if(v===In){Vt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let O=0;O<A.length;O++)if(A[O].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ht)},this.getViewport=function(A){return A.copy(Xt)},this.setViewport=function(A,O,$,Y){A.isVector4?Xt.set(A.x,A.y,A.z,A.w):Xt.set(A,O,$,Y),pt.viewport(ht.copy(Xt).multiplyScalar(Me()).round())},this.getScissor=function(A){return A.copy(he)},this.setScissor=function(A,O,$,Y){A.isVector4?he.set(A.x,A.y,A.z,A.w):he.set(A,O,$,Y),pt.scissor(vt.copy(he).multiplyScalar(Me()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(A){pt.setScissorTest(ve=A)},this.setOpaqueSort=function(A){Ot=A},this.setTransparentSort=function(A){Le=A},this.getClearColor=function(A){return A.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,$=!0){let Y=0;if(A){let Z=!1;if(J!==null){let Mt=J.texture.format;Z=d.has(Mt)}if(Z){let Mt=J.texture.type,Dt=_.has(Mt),St=Lt.getClearColor(),Pt=Lt.getClearAlpha(),Gt=St.r,Jt=St.g,me=St.b;Dt?(g[0]=Gt,g[1]=Jt,g[2]=me,g[3]=Pt,z.clearBufferuiv(z.COLOR,0,g)):(y[0]=Gt,y[1]=Jt,y[2]=me,y[3]=Pt,z.clearBufferiv(z.COLOR,0,y))}else Y|=z.COLOR_BUFFER_BIT}O&&(Y|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&z.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),G=A},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),I!==null&&I.dispose(),Lt.dispose(),yt.dispose(),tt.dispose(),Kt.dispose(),qt.dispose(),C.dispose(),at.dispose(),q.dispose(),wt.dispose(),At.dispose(),st.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",qh),ct.removeEventListener("sessionend",Yh),is.stop()};function se(A){A.preventDefault(),Ur("WebGLRenderer: Context Lost."),U=!0}function Bt(){Ur("WebGLRenderer: Context Restored."),U=!1;let A=Xe.autoReset,O=_t.enabled,$=_t.autoUpdate,Y=_t.needsUpdate,Z=_t.type;Zt(),Xe.autoReset=A,_t.enabled=O,_t.autoUpdate=$,_t.needsUpdate=Y,_t.type=Z}function Et(A){Vt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ae(A){let O=A.target;O.removeEventListener("dispose",ae),Je(O)}function Je(A){Kn(A),qt.remove(A)}function Kn(A){let O=qt.get(A).programs;O!==void 0&&(O.forEach(function($){st.releaseProgram($)}),(A.isShaderMaterial||A.isNodeMaterial)&&st.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,$,Y,Z,Mt){O===null&&(O=ue);let Dt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,St=Gf(A,O,$,Y,Z);pt.setMaterial(Y,Dt);let Pt=$.index,Gt=1;if(Y.wireframe===!0){if(Pt=q.getWireframeAttribute($),Pt===void 0)return;Gt=2}let Jt=$.drawRange,me=$.attributes.position,Ft=Jt.start*Gt,fe=(Jt.start+Jt.count)*Gt;Mt!==null&&(Ft=Math.max(Ft,Mt.start*Gt),fe=Math.min(fe,(Mt.start+Mt.count)*Gt)),Pt!==null?(Ft=Math.max(Ft,0),fe=Math.min(fe,Pt.count)):me!=null&&(Ft=Math.max(Ft,0),fe=Math.min(fe,me.count));let qe=fe-Ft;if(qe<0||qe===1/0)return;wt.setup(Z,Y,St,$,Pt);let Oe,Ne=Q;if(Pt!==null&&(Oe=w.get(Pt),Ne=lt,Ne.setIndex(Oe)),Z.isMesh)Y.wireframe===!0?(pt.setLineWidth(Y.wireframeLinewidth*Me()),Ne.setMode(z.LINES)):Ne.setMode(z.TRIANGLES);else if(Z.isLine){let fn=Y.linewidth;fn===void 0&&(fn=1),pt.setLineWidth(fn*Me()),Z.isLineSegments?Ne.setMode(z.LINES):Z.isLineLoop?Ne.setMode(z.LINE_LOOP):Ne.setMode(z.LINE_STRIP)}else Z.isPoints?Ne.setMode(z.POINTS):Z.isSprite&&Ne.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(de.get("WEBGL_multi_draw"))Ne.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let fn=Z._multiDrawStarts,Nt=Z._multiDrawCounts,Sn=Z._multiDrawCount,Se=Pt?w.get(Pt).bytesPerElement:1,ss=qt.get(Y).currentProgram.getUniforms();for(let pn=0;pn<Sn;pn++)ss.setValue(z,"_gl_DrawID",pn),Ne.render(fn[pn]/Se,Nt[pn])}else if(Z.isInstancedMesh)Ne.renderInstances(Ft,qe,Z.count);else if($.isInstancedBufferGeometry){let fn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Nt=Math.min($.instanceCount,fn);Ne.renderInstances(Ft,qe,Nt)}else Ne.render(Ft,qe)};function Xh(A,O,$,Y){G!==null&&A.isNodeMaterial&&G.setObject(Y,A),ft===!0&&et.setState(A,$,!1),A.transparent===!0&&A.side===Ie&&A.forceSinglePass===!1?(A.side=dn,A.needsUpdate=!0,yr(A,O,Y),A.side=_i,A.needsUpdate=!0,yr(A,O,Y),A.side=Ie):yr(A,O,Y)}this.compile=function(A,O,$=null){$===null&&($=A),G!==null&&G.renderStart(A,O,$),b=tt.get($),b.init(O),T.push(b),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),A!==$&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(O.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),b.setupLights(),G!==null&&G.updateLights(b.state.lightsArray),It=this.localClippingEnabled,ft=et.init(this.clippingPlanes,It),ft===!0&&et.setGlobalState(this.clippingPlanes,O),G!==null&&_t.render(b.state.shadowsArray,$,O);let Y=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Mt=Z.material;if(Mt)if(Array.isArray(Mt))for(let Dt=0;Dt<Mt.length;Dt++){let St=Mt[Dt];Xh(St,$,O,Z),Y.add(St)}else Xh(Mt,$,O,Z),Y.add(Mt)}),b=T.pop(),G!==null&&G.renderEnd(),Y},this.compileAsync=function(A,O,$=null){let Y=this.compile(A,O,$);return new Promise(Z=>{function Mt(){if(Y.forEach(function(Dt){let Pt=qt.get(Dt).currentProgram;(Pt===void 0||Pt.isReady())&&Y.delete(Dt)}),Y.size===0){Z(A);return}setTimeout(Mt,10)}de.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Wl=null;function kf(A){Wl&&Wl(A)}function qh(){is.stop()}function Yh(){is.start()}let is=new Qd;is.setAnimationLoop(kf),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(A){Wl=A,ct.setAnimationLoop(A),A===null?is.stop():is.start()},ct.addEventListener("sessionstart",qh),ct.addEventListener("sessionend",Yh),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){Vt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;G!==null&&G.renderStart(A,O);let $=ct.enabled===!0&&ct.isPresenting===!0,Y=I!==null&&(J===null||$)&&I.begin(R,J);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(O),O=ct.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,O,J),b=tt.get(A,T.length),b.init(O),b.state.textureUnits=Kt.getTextureUnits(),T.push(b),bt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?gt.setFromArrayCamera(O):rt.setFromProjectionMatrix(bt,Yn,O.reversedDepth),It=this.localClippingEnabled,ft=et.init(this.clippingPlanes,It),S=yt.get(A,x.length),S.init(),x.push(S),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Dt=R.xr.getDepthSensingMesh();Dt!==null&&Xl(Dt,O,-1/0,R.sortObjects)}Xl(A,O,0,R.sortObjects),S.finish(),G!==null&&G.updateLights(b.state.lightsArray),R.sortObjects===!0&&S.sort(Ot,Le),pe=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,pe&&Lt.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),ft===!0&&et.beginShadows();let Z=b.state.shadowsArray;if(_t.render(Z,A,O),ft===!0&&et.endShadows(),(Y&&I.hasRenderPass())===!1){let Dt=S.opaque,St=S.transmissive;if(b.setupLights(),O.isArrayCamera){let Pt=O.cameras;if(St.length>0)for(let Gt=0,Jt=Pt.length;Gt<Jt;Gt++){let me=Pt[Gt];$h(Dt,St,A,me)}pe&&Lt.render(A);for(let Gt=0,Jt=Pt.length;Gt<Jt;Gt++){let me=Pt[Gt];Zh(S,A,me,me.viewport)}}else St.length>0&&$h(Dt,St,A,O),pe&&Lt.render(A),Zh(S,A,O)}J!==null&&k===0&&(Kt.updateMultisampleRenderTarget(J),Kt.updateRenderTargetMipmap(J)),Y&&I.end(R),A.isScene===!0&&A.onAfterRender(R,A,O),wt.resetDefaultState(),W=-1,nt=null,T.pop(),T.length>0?(b=T[T.length-1],Kt.setTextureUnits(b.state.textureUnits),ft===!0&&et.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,G!==null&&G.renderEnd()};function Xl(A,O,$,Y){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Dt=O.isArrayCamera?gt:rt;if(!A.frustumCulled||A.intersectsFrustum(Dt)){Y&&zt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(bt);let St=at.update(A),Pt=A.material;Pt.visible&&S.push(A,St,Pt,$,zt.z,null,O)}}else if(A.isMesh||A.isLine||A.isPoints){let Dt=O.isArrayCamera?gt:rt;if(!A.frustumCulled||A.intersectsFrustum(Dt)){let St=at.update(A),Pt=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),zt.copy(A.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),zt.copy(St.boundingSphere.center)),zt.applyMatrix4(A.matrixWorld).applyMatrix4(bt)),Array.isArray(Pt)){let Gt=St.groups;for(let Jt=0,me=Gt.length;Jt<me;Jt++){let Ft=Gt[Jt],fe=Pt[Ft.materialIndex];fe&&fe.visible&&S.push(A,St,fe,$,zt.z,Ft,O)}}else Pt.visible&&S.push(A,St,Pt,$,zt.z,null,O)}}}let Mt=A.children;for(let Dt=0,St=Mt.length;Dt<St;Dt++)Xl(Mt[Dt],O,$,Y)}function Zh(A,O,$,Y){let{opaque:Z,transmissive:Mt,transparent:Dt}=A;b.setupLightsView($),ft===!0&&et.setGlobalState(R.clippingPlanes,$),Y&&pt.viewport(ht.copy(Y)),Z.length>0&&bo(Z,O,$),Mt.length>0&&bo(Mt,O,$),Dt.length>0&&bo(Dt,O,$),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function $h(A,O,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Y.id]===void 0){let Ft=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Y.id]=new An(1,1,{generateMipmaps:!0,type:Ft?Vn:In,minFilter:Di,samples:Math.max(4,De.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let Mt=b.state.transmissionRenderTarget[Y.id],Dt=Y.viewport||ht;Mt.setSize(Dt.z*R.transmissionResolutionScale,Dt.w*R.transmissionResolutionScale);let St=R.getRenderTarget(),Pt=R.getActiveCubeFace(),Gt=R.getActiveMipmapLevel();R.setRenderTarget(Mt),R.getClearColor(K),xt=R.getClearAlpha(),xt<1&&R.setClearColor(16777215,.5),R.clear(),pe&&Lt.render($);let Jt=R.toneMapping;R.toneMapping=xi;let me=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),b.setupLightsView(Y),ft===!0&&et.setGlobalState(R.clippingPlanes,Y),bo(A,$,Y),Kt.updateMultisampleRenderTarget(Mt),Kt.updateRenderTargetMipmap(Mt),de.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let fe=0,qe=O.length;fe<qe;fe++){let Oe=O[fe],{object:Ne,geometry:fn,material:Nt,group:Sn}=Oe;if(Nt.side===Ie&&Ne.layers.test(Y.layers)){let Se=Nt.side;Nt.side=dn,Nt.needsUpdate=!0,Jh(Ne,$,Y,fn,Nt,Sn),Nt.side=Se,Nt.needsUpdate=!0,Ft=!0}}Ft===!0&&(Kt.updateMultisampleRenderTarget(Mt),Kt.updateRenderTargetMipmap(Mt))}R.setRenderTarget(St,Pt,Gt),R.setClearColor(K,xt),me!==void 0&&(Y.viewport=me),R.toneMapping=Jt}function bo(A,O,$){let Y=O.isScene===!0?O.overrideMaterial:null;for(let Z=0,Mt=A.length;Z<Mt;Z++){let Dt=A[Z],{object:St,geometry:Pt,group:Gt}=Dt,Jt=Dt.material;Jt.allowOverride===!0&&Y!==null&&(Jt=Y),St.layers.test($.layers)&&Jh(St,O,$,Pt,Jt,Gt)}}function Jh(A,O,$,Y,Z,Mt){G!==null&&Z.isNodeMaterial&&G.setObject(A,Z),A.onBeforeRender(R,O,$,Y,Z,Mt),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(R,O,$,Y,A,Mt),Z.transparent===!0&&Z.side===Ie&&Z.forceSinglePass===!1?(Z.side=dn,Z.needsUpdate=!0,R.renderBufferDirect($,O,Y,Z,A,Mt),Z.side=_i,Z.needsUpdate=!0,R.renderBufferDirect($,O,Y,Z,A,Mt),Z.side=Ie):R.renderBufferDirect($,O,Y,Z,A,Mt),A.onAfterRender(R,O,$,Y,Z,Mt)}function Kh(A){let O=0;for(let $ of A)$.texture!==null&&O++;return O}function yr(A,O,$){O.isScene!==!0&&(O=ue);let Y=qt.get(A),Z=b.state.lights,Mt=b.state.shadowsArray,Dt=Z.state.version,St=st.getParameters(A,Z.state,Mt,O,$,b.state.lightProbeGridArray),Pt=st.getProgramCacheKey(St),Gt=Y.programs;Y.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?O.environment:null,Y.fog=O.fog;let Jt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Y.envMap=C.get(A.envMap||Y.environment,Jt),Y.envMapRotation=Y.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Gt===void 0&&(A.addEventListener("dispose",ae),Gt=new Map,Y.programs=Gt,Y.programVariants=new Map);let me=Gt.get(Pt);if(me!==void 0){if(Y.currentProgram===me&&Y.lightsStateVersion===Dt)return Qh(A,St),me}else St.uniforms=st.getUniforms(A),G!==null&&A.isNodeMaterial&&G.build(A,$,St),A.onBeforeCompile(St,R),me=st.acquireProgram(St,Pt),Gt.set(Pt,me),Y.uniforms=St.uniforms;let Ft=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ft.clippingPlanes=et.uniform),Qh(A,St),Y.needsLights=Hf(A),Y.lightsStateVersion=Dt,Y.needsLights&&(Ft.ambientLightColor.value=Z.state.ambient,Ft.sunLights.value=Z.state.sun,Ft.sunLightShadows.value=Z.state.sunShadow,Ft.directionalLights.value=Z.state.directional,Ft.directionalLightShadows.value=Z.state.directionalShadow,Ft.spotLights.value=Z.state.spot,Ft.spotLightShadows.value=Z.state.spotShadow,Ft.rectAreaLights.value=Z.state.rectArea,Ft.ltc_1.value=Z.state.rectAreaLTC1,Ft.ltc_2.value=Z.state.rectAreaLTC2,Ft.pointLights.value=Z.state.point,Ft.pointLightShadows.value=Z.state.pointShadow,Ft.hemisphereLights.value=Z.state.hemi,Ft.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ft.sunShadowCascade.value=Z.state.sunShadowCascade,Ft.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ft.spotLightMatrix.value=Z.state.spotLightMatrix,Ft.spotLightMap.value=Z.state.spotLightMap,Ft.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=Kh(b.state.lightProbeGridArray),Y.currentProgram=me,Y.uniformsList=null,me}function zf(A,O,$,Y,Z){let Mt=qt.get(A),Dt=Mt.currentProgram.id+","+Y+","+Z,St=Mt.programVariants.get(Dt);return St===void 0?(St=yr(A,O,$),Mt.programVariants.set(Dt,St)):(Mt.currentProgram=St,Mt.uniformsList=null,Mt.outputColorSpace=Y,Mt.toneMapping=Z),St}function jh(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=dr.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Qh(A,O){let $=qt.get(A);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function Gf(A,O,$,Y,Z){O.isScene!==!0&&(O=ue),Kt.resetTextureUnits();let Mt=O.fog,Dt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?O.environment:null,St=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:ge.workingColorSpace,Pt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Gt=C.get(Y.envMap||Dt,Pt),Jt=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,me=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ft=!!$.morphAttributes.position,fe=!!$.morphAttributes.normal,qe=!!$.morphAttributes.color,Oe=xi;Y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Oe=R.toneMapping);let Ne=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,fn=Ne!==void 0?Ne.length:0,Nt=qt.get(Y),Sn=b.state.lights;if(ft===!0&&(It===!0||A!==nt)){let ke=A===nt&&Y.id===W;et.setState(Y,A,ke)}let Se=!1,ss=!1;Y.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Sn.state.version||Z.isBatchedMesh&&Nt.batching===!1||!Z.isBatchedMesh&&Nt.batching===!0||Z.isBatchedMesh&&Nt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Nt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Nt.instancing===!1||!Z.isInstancedMesh&&Nt.instancing===!0||Z.isSkinnedMesh&&Nt.skinning===!1||!Z.isSkinnedMesh&&Nt.skinning===!0||Z.isInstancedMesh&&Nt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Nt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Nt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Nt.instancingMorph===!1&&Z.morphTexture!==null||Nt.envMap!==Gt||Y.fog===!0&&Nt.fog!==Mt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==et.numPlanes||Nt.numIntersection!==et.numIntersection)||Nt.vertexAlphas!==Jt||Nt.vertexTangents!==me||Nt.morphTargets!==Ft||Nt.morphNormals!==fe||Nt.morphColors!==qe||Nt.morphTargetsCount!==fn||Nt.numLightProbeGrids!==Kh(b.state.lightProbeGridArray)?Se=!0:(Nt.outputColorSpace!==St||Nt.toneMapping!==Oe)&&(ss=!0):(Se=!0,Nt.__version=Y.version);let pn=Nt.currentProgram;(Se===!0||ss===!0)&&(pn=ss===!0?zf(Y,O,Z,St,Oe):yr(Y,O,Z),G&&Y.isNodeMaterial&&G.onUpdateProgram(Y,pn,Nt));let To=!1,zi=!1,rs=!1,ye=pn.getUniforms(),on=Nt.uniforms;if(pt.useProgram(pn.program)&&(To=!0,zi=!0,rs=!0),Y.id!==W&&(W=Y.id,zi=!0),To||nt!==A){pt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ye.setValue(z,"projectionMatrix",A.projectionMatrix),ye.setValue(z,"viewMatrix",A.matrixWorldInverse);let je=ye.map.cameraPosition;je!==void 0&&je.setValue(z,ne.setFromMatrixPosition(A.matrixWorld)),De.logarithmicDepthBuffer&&ye.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&ye.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),nt!==A&&(nt=A,zi=!0,rs=!0)}if(Nt.needsLights&&(Sn.state.sunShadowMap.length>0&&ye.setValue(z,"sunShadowMap",Sn.state.sunShadowMap,Kt),Sn.state.directionalShadowMap.length>0&&ye.setValue(z,"directionalShadowMap",Sn.state.directionalShadowMap,Kt),Sn.state.spotShadowMap.length>0&&ye.setValue(z,"spotShadowMap",Sn.state.spotShadowMap,Kt),Sn.state.pointShadowMap.length>0&&ye.setValue(z,"pointShadowMap",Sn.state.pointShadowMap,Kt)),Z.isSkinnedMesh){ye.setOptional(z,Z,"bindMatrix"),ye.setOptional(z,Z,"bindMatrixInverse");let ke=Z.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),ye.setValue(z,"boneTexture",ke.boneTexture,Kt))}Z.isBatchedMesh&&(ye.setOptional(z,Z,"batchingTexture"),ye.setValue(z,"batchingTexture",Z._matricesTexture,Kt),ye.setOptional(z,Z,"batchingIdTexture"),ye.setValue(z,"batchingIdTexture",Z._indirectTexture,Kt),ye.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ye.setValue(z,"batchingColorTexture",Z._colorsTexture,Kt));let jn=$.morphAttributes;if((jn.position!==void 0||jn.normal!==void 0||jn.color!==void 0)&&L.update(Z,$,pn),(zi||Nt.receiveShadow!==Z.receiveShadow)&&(Nt.receiveShadow=Z.receiveShadow,ye.setValue(z,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&O.environment!==null&&(on.envMapIntensity.value=O.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=Y_()),zi){if(ye.setValue(z,"toneMappingExposure",R.toneMappingExposure),Nt.needsLights&&Vf(on,rs),Mt&&Y.fog===!0&&mt.refreshFogUniforms(on,Mt),mt.refreshMaterialUniforms(on,Y,Tt,kt,b.state.transmissionRenderTarget[A.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let ke=M,je=0;for(let li of b.state.lightProbeGridArray)li.texture!==null&&(ke.textures[je]=li.texture,ke.min[je]=li.boundingBox.min,ke.max[je]=li.boundingBox.max,ke.resolution[je]=li.resolution,ke.intensity[je]=li.intensity,je++);for(let li in ke)ke[li].length=je;on.probesSH.value=ke.textures,on.probesMin.value=ke.min,on.probesMax.value=ke.max,on.probesResolution.value=ke.resolution,on.probesIntensity.value=ke.intensity}dr.upload(z,jh(Nt),on,Kt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(dr.upload(z,jh(Nt),on,Kt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&ye.setValue(z,"center",Z.center),ye.setValue(z,"modelViewMatrix",Z.modelViewMatrix),ye.setValue(z,"normalMatrix",Z.normalMatrix),ye.setValue(z,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let ke=Y.uniformsGroups;for(let je=0,li=ke.length;je<li;je++){let eu=ke[je];At.update(eu,pn),At.bind(eu,pn)}}return pn}function Vf(A,O){A.ambientLightColor.needsUpdate=O,A.sunLights.needsUpdate=O,A.sunLightShadows.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Hf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(A,O,$){let Y=qt.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),qt.get(A.texture).__webglTexture=O,qt.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){let $=qt.get(A);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,$=0){J=A,F=O,k=$;let Y=null,Z=!1,Mt=!1;if(A){let St=qt.get(A);if(St.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(z.FRAMEBUFFER,St.__webglFramebuffer),ht.copy(A.viewport),vt.copy(A.scissor),Yt=A.scissorTest,pt.viewport(ht),pt.scissor(vt),pt.setScissorTest(Yt),W=-1;return}else if(St.__webglFramebuffer===void 0)Kt.setupRenderTarget(A);else if(St.__hasExternalTextures)Kt.rebindTextures(A,qt.get(A.texture).__webglTexture,qt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Jt=A.depthTexture;if(St.__boundDepthTexture!==Jt){if(Jt!==null&&qt.has(Jt)&&(A.width!==Jt.image.width||A.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(A)}}let Pt=A.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Mt=!0);let Gt=qt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Gt[O])?Y=Gt[O][$]:Y=Gt[O],Z=!0):A.samples>0&&Kt.useMultisampledRTT(A)===!1?Y=qt.get(A).__webglMultisampledFramebuffer:Array.isArray(Gt)?Y=Gt[$]:Y=Gt,ht.copy(A.viewport),vt.copy(A.scissor),Yt=A.scissorTest}else ht.copy(Xt).multiplyScalar(Tt).round(),vt.copy(he).multiplyScalar(Tt).round(),Yt=ve;if($!==0&&(Y=N),pt.bindFramebuffer(z.FRAMEBUFFER,Y)&&pt.drawBuffers(A,Y),pt.viewport(ht),pt.scissor(vt),pt.setScissorTest(Yt),Z){let St=qt.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+O,St.__webglTexture,$)}else if(Mt){let St=O;for(let Pt=0;Pt<A.textures.length;Pt++){let Gt=qt.get(A.textures[Pt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Pt,Gt.__webglTexture,$,St)}}else if(A!==null&&$!==0){let St=qt.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,St.__webglTexture,$)}W=-1};function tu(A){let O=qt.get(A);return(O.__readFormat!==A.format||O.__readType!==A.type)&&(O.__readFormat=A.format,O.__readType=A.type,O.__formatReadable=De.textureFormatReadable(A.format),O.__typeReadable=De.textureTypeReadable(A.type)),O}this.readRenderTargetPixels=function(A,O,$,Y,Z,Mt,Dt,St=0){if(!(A&&A.isWebGLRenderTarget)){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=qt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Pt=Pt[Dt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let Gt=pt.getBoundFramebuffer(z.READ_FRAMEBUFFER);pt.bindFramebuffer(z.READ_FRAMEBUFFER,Pt);try{let Jt=A.textures[St],me=Jt.format,Ft=Jt.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+St);let fe=tu(Jt);if(fe.__formatReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){Vt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-Y&&$>=0&&$<=A.height-Z&&z.readPixels(O,$,Y,Z,dt.convert(me),dt.convert(Ft),Mt)}finally{pt.bindFramebuffer(z.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(A,O,$,Y,Z,Mt,Dt,St=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=qt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Pt=Pt[Dt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(O>=0&&O<=A.width-Y&&$>=0&&$<=A.height-Z){let Gt=pt.getBoundFramebuffer(z.READ_FRAMEBUFFER);pt.bindFramebuffer(z.READ_FRAMEBUFFER,Pt);let Jt=A.textures[St],me=Jt.format,Ft=Jt.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+St);let fe=tu(Jt);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,qe),z.bufferData(z.PIXEL_PACK_BUFFER,Mt.byteLength,z.STREAM_READ),z.readPixels(O,$,Y,Z,dt.convert(me),dt.convert(Ft),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(z.READ_FRAMEBUFFER,Gt);let Oe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await vd(z,Oe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,qe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Mt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(qe),z.deleteSync(Oe),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,$=0){let Y=Math.pow(2,-$),Z=Math.floor(A.image.width*Y),Mt=Math.floor(A.image.height*Y),Dt=O!==null?O.x:0,St=O!==null?O.y:0;Kt.setTexture2D(A,0),pt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Dt,St,Z,Mt),pt.unbindTexture()},this.copyTextureToTexture=function(A,O,$=null,Y=null,Z=0,Mt=0){let Dt,St,Pt,Gt,Jt,me,Ft,fe,qe,Oe=A.isCompressedTexture?A.mipmaps[Mt]:A.image;if($!==null)Dt=$.max.x-$.min.x,St=$.max.y-$.min.y,Pt=$.isBox3?$.max.z-$.min.z:1,Gt=$.min.x,Jt=$.min.y,me=$.isBox3?$.min.z:0;else{let ye=Math.pow(2,-Z);Dt=Math.floor(A.width*ye),St=Math.floor(A.height*ye),A.isDataArrayTexture?Pt=Oe.depth:A.isData3DTexture?Pt=Math.floor(Oe.depth*ye):Pt=1,Gt=0,Jt=0,me=0}Y!==null?(Ft=Y.x,fe=Y.y,qe=Y.z):(Ft=0,fe=0,qe=0);let Ne=dt.convert(O.format),fn=dt.convert(O.type),Nt;O.isData3DTexture?(Kt.setTexture3D(O,0),Nt=z.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Kt.setTexture2DArray(O,0),Nt=z.TEXTURE_2D_ARRAY):(Kt.setTexture2D(O,0),Nt=z.TEXTURE_2D),pt.activeTexture(z.TEXTURE0),pt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,O.flipY),pt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),pt.pixelStorei(z.UNPACK_ALIGNMENT,O.unpackAlignment);let Sn=pt.getParameter(z.UNPACK_ROW_LENGTH),Se=pt.getParameter(z.UNPACK_IMAGE_HEIGHT),ss=pt.getParameter(z.UNPACK_SKIP_PIXELS),pn=pt.getParameter(z.UNPACK_SKIP_ROWS),To=pt.getParameter(z.UNPACK_SKIP_IMAGES);pt.pixelStorei(z.UNPACK_ROW_LENGTH,Oe.width),pt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Oe.height),pt.pixelStorei(z.UNPACK_SKIP_PIXELS,Gt),pt.pixelStorei(z.UNPACK_SKIP_ROWS,Jt),pt.pixelStorei(z.UNPACK_SKIP_IMAGES,me);let zi=A.isDataArrayTexture||A.isData3DTexture,rs=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){let ye=qt.get(A),on=qt.get(O),jn=qt.get(ye.__renderTarget),ke=qt.get(on.__renderTarget);pt.bindFramebuffer(z.READ_FRAMEBUFFER,jn.__webglFramebuffer),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let je=0;je<Pt;je++)zi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,qt.get(A).__webglTexture,Z,me+je),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,qt.get(O).__webglTexture,Mt,qe+je)),z.blitFramebuffer(Gt,Jt,Gt+Dt,Jt+St,Ft,fe,Ft+Dt,fe+St,z.DEPTH_BUFFER_BIT,z.NEAREST);pt.bindFramebuffer(z.READ_FRAMEBUFFER,null),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||qt.has(A)){let ye=qt.get(A),on=qt.get(O);pt.bindFramebuffer(z.READ_FRAMEBUFFER,V),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,H);for(let jn=0;jn<Pt;jn++)zi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ye.__webglTexture,Z,me+jn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ye.__webglTexture,Z),rs?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,on.__webglTexture,Mt,qe+jn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,on.__webglTexture,Mt),Z!==0?z.blitFramebuffer(Gt,Jt,Gt+Dt,Jt+St,Ft,fe,Ft+Dt,fe+St,z.COLOR_BUFFER_BIT,z.NEAREST):rs?z.copyTexSubImage3D(Nt,Mt,Ft,fe,qe+jn,Gt,Jt,Dt,St):z.copyTexSubImage2D(Nt,Mt,Ft,fe,Gt,Jt,Dt,St);pt.bindFramebuffer(z.READ_FRAMEBUFFER,null),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else rs?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Nt,Mt,Ft,fe,qe,Dt,St,Pt,Ne,fn,Oe.data):O.isCompressedArrayTexture?z.compressedTexSubImage3D(Nt,Mt,Ft,fe,qe,Oe.width,Oe.height,Pt,Ne,Oe.data):z.texSubImage3D(Nt,Mt,Ft,fe,qe,Dt,St,Pt,Ne,fn,Oe):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Mt,Ft,fe,Dt,St,Ne,fn,Oe.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Mt,Ft,fe,Oe.width,Oe.height,Ne,Oe.data):z.texSubImage2D(z.TEXTURE_2D,Mt,Ft,fe,Dt,St,Ne,fn,Oe);pt.pixelStorei(z.UNPACK_ROW_LENGTH,Sn),pt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Se),pt.pixelStorei(z.UNPACK_SKIP_PIXELS,ss),pt.pixelStorei(z.UNPACK_SKIP_ROWS,pn),pt.pixelStorei(z.UNPACK_SKIP_IMAGES,To),Mt===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&z.generateMipmap(Nt),pt.unbindTexture()},this.initRenderTarget=function(A){qt.get(A).__webglFramebuffer===void 0&&Kt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Kt.setTextureCube(A,0):A.isData3DTexture?Kt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Kt.setTexture2DArray(A,0):Kt.setTexture2D(A,0),pt.unbindTexture()},this.resetState=function(){F=0,k=0,J=null,pt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};function Il(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Pe;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){let u=s[h],p=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==s[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(u.morphAttributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,u=[];for(let p=0;p<s.length;++p){let f=s[p].index;for(let m=0;m<f.count;++m)u.push(f.getX(m)+h);h+=s[p].attributes.position.count}l.setIndex(u)}for(let h in r){let u=uf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][p]);let m=uf(f);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function uf(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Ln:h.gpuType;if(i===-1&&(i=u),i!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Un(o,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let p=0,f=h.count;p<f;p++)for(let m=0;m<e;m++){let v=h.getComponent(p,m);a.setComponent(p+u,m,v)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var Z_=new Float64Array(1),VM=new Int32Array(Z_.buffer);var $_=(s,t,e)=>Math.max(t,Math.min(e,s));function Be(s,t){let e=s.length,n=[],i=[];for(let r=0;r<e-1;r++)n[r]=(t[r+1]-t[r])/(s[r+1]-s[r]);i[0]=n[0],i[e-1]=n[e-2];for(let r=1;r<e-1;r++)i[r]=n[r-1]*n[r]<=0?0:2/(1/n[r-1]+1/n[r]);return r=>{r=$_(r,s[0],s[e-1]);let o=0;for(;o<e-2&&r>s[o+1];)o++;let a=s[o+1]-s[o],l=(r-s[o])/a,c=l*l,h=c*l;return(2*h-3*c+1)*t[o]+(h-2*c+l)*a*i[o]+(-2*h+3*c)*t[o+1]+(h-c)*a*i[o+1]}}function yn(s,t){let e=[s[0],s[0],...s,s[s.length-1],s[s.length-1]],n=e.length-3,i=[];for(let r=0;r<=t;r++){let o=r/t*n,a=Math.min(n-1,Math.floor(o)),l=o-a,c=(1-l)**3/6,h=(3*l**3-6*l*l+4)/6,u=(-3*l**3+3*l*l+3*l+1)/6,p=l**3/6;i.push([0,1].map(f=>c*e[a][f]+h*e[a+1][f]+u*e[a+2][f]+p*e[a+3][f]))}return i}function Si(s,t,e){let n=[],i=[],r=s.length,o=2*e+1;s.forEach((l,c)=>{let h=t(l,c);for(let u=0;u<o;u++){let p=u<=e?h[u]:h[2*e-u];n.push(p[2]==null?l:p[2],p[0],u<=e?p[1]:-p[1])}});for(let l=0;l<r-1;l++)for(let c=0;c<o-1;c++){let h=l*o+c,u=h+1,p=h+o,f=p+1;i.push(h,p,u,u,p,f)}let a=new Pe;return a.setAttribute("position",new jt(n,3)),a.setIndex(i),a.computeVertexNormals(),a}var J_=[-1.33,1.34],K_=[.35,.335],j_=[.394,.376],Q_=[-2.2,-1.95,-1.33,-.75,-.15,.5,1.34,1.78,2.08,2.24],df={y0:[.27,.17,.13,.11,.11,.11,.12,.13,.15,.17],z0:[.66,.74,.72,.74,.74,.74,.72,.7,.62,.52],y1:[.34,.25,.19,.17,.17,.17,.19,.19,.19,.2],z1:[.8,.9,.955,.9,.875,.885,.945,.91,.8,.66],y2:[.5,.48,.46,.4,.36,.36,.44,.4,.34,.3],z2:[.86,.945,.99,.92,.865,.87,.965,.935,.82,.66],y3:[.7,.7,.69,.67,.62,.59,.63,.55,.46,.4],z3:[.88,.955,1,.985,.945,.92,.97,.92,.79,.62],y4:[.83,.87,.9,.84,.76,.72,.795,.7,.56,.47],z4:[.8,.85,.87,.87,.87,.85,.825,.78,.66,.5],y5:[.865,.885,.875,.83,.77,.73,.73,.62,.515,.45],z5:[.52,.55,.58,.62,.66,.66,.55,.5,.42,.3],y6:[.87,.885,.88,.84,.79,.75,.725,.635,.535,.465]},We={};for(let s in df)We[s]=Be(Q_,df[s]);function Ll(s){return yn([[We.y0(s),0],[We.y0(s),We.z0(s)*.6],[We.y0(s),We.z0(s)],[We.y1(s),We.z1(s)],[We.y2(s),We.z2(s)],[We.y3(s),We.z3(s)],[We.y3(s)+.012,We.z3(s)-.004],[We.y4(s),We.z4(s)],[We.y4(s)+.004,We.z4(s)-.05],[We.y5(s),We.z5(s)],[We.y6(s),We.z5(s)*.45],[We.y6(s),0]],72)}function tx(s,t){let e=Ll(s),n=0;for(let i=0;i<e.length-1;i++){let r=e[i],o=e[i+1];(r[0]-t)*(o[0]-t)<=0&&r[0]!==o[0]&&(n=Math.max(n,r[1]+(o[1]-r[1])*(t-r[0])/(o[0]-r[0])))}return n}function mf(s,t){t=Math.abs(t);let e=Ll(s),n=0;for(let i=0;i<e.length-1;i++){let r=e[i],o=e[i+1];(r[1]-t)*(o[1]-t)<=0&&r[1]!==o[1]&&(n=Math.max(n,r[0]+(o[0]-r[0])*(t-r[1])/(o[1]-r[1])))}return n}function ex(){let s=[];for(let i=0;i<=170;i++)s.push(-2.2+4.44*i/170);let e=12,n=[];for(let i=0;i<e;i++)n.push(-100-i);s.forEach(i=>n.push(i));for(let i=0;i<e;i++)n.push(100+i);return Si(n,i=>{if(Math.abs(i)<50)return Ll(i);let r=i<0,o=Math.abs(i)-100,a=r?-2.2:2.24,l=r?1-o/e:(o+1)/e,c=Ll(a),h=r?.56:.3,u=r?.07:.15,p=l<.55?1-.2*(l/.55)**2.2:.8*(1-(l-.55)/.45),f=u*(l<.55?.72*Math.sin(l/.55*Math.PI/2):.72+.28*Math.sin((l-.55)/.45*Math.PI/2));return c.map(m=>{let v=h+(m[0]-h)*p,d=m[1]*p;return[v,d,a+(r?-1:1)*(f+(r?.05:.13)*l*1*(1-Math.min(1,(m[1]*p/.66)**2))*Math.min(1,l*2)-(r?.1*(v-.56)*-1*l:.1*(v-.3)*l))]})},72)}var wh=[-2,-1.55,-1,-.5,-.05,.35,.72,1,1.14],nx=Be(wh,[.84,.955,1.075,1.145,1.162,1.125,.995,.82,.7]),ff=Be(wh,[.46,.6,.72,.775,.785,.775,.745,.7,.62]),ix=Be(wh,[.26,.36,.46,.53,.555,.55,.52,.5,.46]);function Ah(s){let t=mf(s,Math.min(ff(s),.8))-.07,e=nx(s),n=ff(s),i=ix(s),r=Math.max(.02,e-t);return yn([[t,n+.02],[t+r*.22,n],[t+r*.5,n-(n-i)*.28],[t+r*.8,i+.055],[e-.035,i],[e-.008,i*.72],[e,i*.35],[e,0]],48)}var sx=()=>{let s=[];for(let t=0;t<=120;t++)s.push(-2+3.14*t/120);return Si(s,t=>Ah(t),48)},rx=-2.4,ox=2.65,ax=1.3,lx=1.08,sn=(s,t)=>{let e=document.createElement("canvas");return e.width=s,e.height=t,e},vs=class{constructor(t,e,n,i){i=i||1,this.c=sn(t*i,e*i),this.m=sn(t*i,e*i),this.g=this.c.getContext("2d"),this.k=this.m.getContext("2d"),this.g.scale(i,i),this.k.scale(i,i),this.w=t,this.h=e,this.map=n,this.tc=new Qe(this.c),this.tc.colorSpace=Ue,this.tm=new Qe(this.m),[this.tc,this.tm].forEach(r=>{r.anisotropy=8,r.generateMipmaps=!0,r.minFilter=Di})}clear(){this.g.clearRect(0,0,this.w,this.h),this.k.globalCompositeOperation="source-over",this.k.fillStyle="#000",this.k.fillRect(0,0,this.w,this.h)}path(t,e){return i=>{i.beginPath(),t.forEach((r,o)=>{let a=(r.map,r),l=this.map(a[0],a[1]);if(!o)i.moveTo(...l);else if(a.length===4){let c=this.map(a[2],a[3]);i.quadraticCurveTo(...l,...c)}else i.lineTo(...l)}),e!==!1&&i.closePath()}}fill(t,e,n){let i=this.path(t);i(this.g),this.g.fillStyle=e,this.g.fill(),n&&(i(this.k),this.k.fillStyle=n,this.k.fill())}line(t,e,n,i,r){let o=this.path(t,!!r),a=n*this.w/(this.span||5.05);[[this.g,e],[this.k,i]].forEach(([l,c])=>{c&&(o(l),l.strokeStyle=c,l.lineWidth=a,l.lineJoin=l.lineCap="round",l.stroke())})}done(){this.tc.needsUpdate=this.tm.needsUpdate=!0}},re="#ff0000",Qt="#00ff00",Ht="#0000ff",Re="#009900",Ye="#ff00ff",pf=[[.8,.2],[.9,.32],[.95,.52],[.93,.8],[.62,.985],[.26,1.083],[-.1,1.118],[-.49,1.095],[-.535,.95],[-.52,.83],[-.58,.7],[-.605,.52],[-.56,.3],[-.42,.2]];function vo(s,t,e,n,i,r){let{X0:o,X1:a,Y1:l,Z1:c}=r,h=r.luckor||[],[u,p,f,m]=r.txt,[v,d,_,g]=r.emb,y=n.includes("ruta"),M=n.startsWith("lucka"),S=T=>T.toFixed(4),b=y?new be({color:"#0b141c",metalness:0,roughness:.03,clearcoat:1,clearcoatRoughness:.02,transparent:!0,opacity:.52,envMapIntensity:1.5,side:_i,depthWrite:!1}):new be({color:"#d3201c",metalness:.35,roughness:.34,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.15,side:Ie});b.customProgramCacheKey=()=>r.namn+e+n;let x={uLid:{value:i?i[0]:0},uSid:{value:i?i[1]:0}};return b.onBeforeCompile=T=>{Object.assign(T.uniforms,t,x,{sC:{value:s.side.tc},sM:{value:s.side.tm},tC:{value:s.top.tc},tM:{value:s.top.tm},fC:{value:s.front.tc},fM:{value:s.front.tm},rC:{value:s.rear.tc},rM:{value:s.rear.tm}}),T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP = position; vO = normal;`),T.fragmentShader=T.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vO; uniform sampler2D sC, sM, tC, tM, fC, fM, rC, rM; uniform float uLit, uLitR, uDoor, uCab, uTxt${r.skift?", uTx, uNo":""}; uniform vec3 uA0, uA1; uniform vec4 uMud[12]; vec4 gM; vec4 gC; float gMud;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y); }
uniform float uOpp[6]; uniform float uNag; uniform int uLid; uniform float uSid;
${h.map((I,R)=>`bool lu${R}(vec3 p){ ${I.typ==="sida"?`if(${I.sidor?"p.z":"abs(p.z)"} < ${S(I.z||.5)}) return false; vec2 q = p.xy;`:I.typ==="topp"?`if(p.y < ${S(I.lim)}) return false; vec2 q = vec2(p.x, abs(p.z));`:`if(p.x > ${S(I.lim)}) return false; vec2 q = vec2(abs(p.z), p.y);`} vec2 v[${I.p.length}]; ${I.p.map((U,G)=>`v[${G}] = vec2(${S(U[0])}, ${S(U[1])});`).join(" ")} bool c = false; for(int i = 0, j = ${I.p.length-1}; i < ${I.p.length}; j = i++){ if((v[i].y > q.y) != (v[j].y > q.y) && q.x < (v[j].x - v[i].x) * (q.y - v[i].y) / (v[j].y - v[i].y) + v[i].x) c = !c; } return c; }`).join(`
`)}
int lucka(vec3 p){ ${h.map((I,R)=>`if(lu${R}(p)) return ${R};`).join(" ")} return -1; }`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
${e?"":"if(abs(vP.z) > .52 && (length(vP.xy - uA0.xy) < uA0.z || length(vP.xy - uA1.xy) < uA1.z)) discard;"}
{ vec3 n = normalize(vO), a = abs(n); vec2 us = vec2((vP.x - ${S(o)}) / ${S(a-o)}, vP.y / ${S(l)}), ut = vec2(us.x, (vP.z + ${S(c)}) / ${S(2*c)}), uf = vec2(ut.y, us.y); ${r.alt||r.skift?"vec2 ux = dFdx(us), uy = dFdy(us);":""}
  // Text och siffror ska g\xE5 att l\xE4sa fr\xE5n b\xE5da sidorna
  ${r.alt?`if(vP.z < 0. && (abs(vP.x - (${S(u)})) < ${S(f)} && abs(vP.y - ${S(p)}) < ${S(m)} || abs(vP.x - (${S(v)})) < ${S(_)} && abs(vP.y - ${S(d)}) < ${S(g)})) us.y += ${S(r.alt/l)};`:`if(vP.z < 0.){ ${r.skift?`if(uNo > .5 && vP.x > ${S(r.skift[0])} && vP.x < ${S(r.skift[1])} && vP.y < 1.95) us.x -= ${S(r.skift[2]/(a-o))};`:""} if(uTxt > .5 && abs(vP.x - ${r.skift?"uTx":`(${S(u)})`}) < ${S(f)} && abs(vP.y - ${S(p)}) < ${S(m)}) us.x = (${r.skift?"2. * uTx":S(2*u)} - vP.x - (${S(o)})) / ${S(a-o)}; if(abs(vP.x - (${S(v)})) < ${S(_)} && abs(vP.y - ${S(d)}) < ${S(g)}) us.x = (${S(2*v)} - vP.x - (${S(o)})) / ${S(a-o)}; }`}
  ${e?`if(vP.x < ${S(r.hyttBak)}){ gC = texture2D(rC, uf); gM = texture2D(rM, uf); } ${r.hyttFram?`else if(vP.x > ${S(r.hyttFram)}){ gC = texture2D(fC, uf); gM = texture2D(fM, uf); }`:""} else if(a.z > .5){ ${r.alt||r.skift?"gC = texture2DGradEXT(sC, us, ux, uy); gM = texture2DGradEXT(sM, us, ux, uy);":"gC = texture2D(sC, us); gM = texture2D(sM, us);"} } else { gC = texture2D(tC, ut); gM = texture2D(tM, ut); }`:`if(vP.x > ${S(r.fram)}){ gC = texture2D(fC, uf); gM = texture2D(fM, uf); } else if(vP.x < ${S(r.bak)}){ gC = texture2D(rC, uf); gM = texture2D(rM, uf); } else if(${r.fri?"n.y > a.z * .85 || -n.y > a.z * 4.":"a.y > a.z * .85"}){ gC = texture2D(tC, ut); gM = texture2D(tM, ut); if(vP.y < ${S(r.botten)}){ gC = vec4(.02, .02, .02, 1.); gM = vec4(0., 1., 0., 1.); } } else { ${r.alt||r.skift?"gC = texture2DGradEXT(sC, us, ux, uy); gM = texture2DGradEXT(sM, us, ux, uy);":"gC = texture2D(sC, us); gM = texture2D(sM, us);"} }`}
  bool ruta = gM.r > .5 && gM.b > .5; if(ruta) gM.b = 0.;
  
  ${M?"if(vP.z * uSid < 0. || lucka(vP) != uLid) discard;":h.length?"if(uNag > .5){ int lu = lucka(vP); if(lu >= 0 && uOpp[lu] > .001) discard; }":""} ${y?"if(!ruta) discard;":"if(ruta) discard;"}
  ${e?"if(uCab > .5 && (vP.x < .36 || a.z > .5 && ruta || a.z > .5 && vP.x < .55)) discard;":M?"":r.kupe}
  gMud = 0.; ${y?"":`for(int i = 0; i < 12; i++){ if(uMud[i].w < .02) continue; float q = length((vP.xy - uMud[i].xy) * vec2(1., 1.25)) / uMud[i].z; gMud = max(gMud, uMud[i].w * smoothstep(1.35, .75, q + (vn(vP.xy * 17. + float(i) * 7.) - .5) * .9 + (vn(vP.xy * 60.) - .5) * .35)); } gMud *= step(${S(r.lerZ||.35)}, abs(vP.z)) * smoothstep(${S(r.ler+.2)}, ${S(r.ler)}, vP.y);`} }`).replace("#include <color_fragment>",`#include <color_fragment>
${y?"":`diffuseColor.rgb = mix(diffuseColor.rgb, gC.rgb, gC.a); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.098, .056, .029) * (.7 + .6 * vn(vP.xy * 45.)), gMud); if(!gl_FrontFacing) diffuseColor.rgb = ${M?"vec3(.04, .043, .05)":"vec3(.012, .013, .015)"};`}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${y?"":"roughnessFactor = mix(mix(roughnessFactor, .05, gM.r), .62, gM.g); roughnessFactor = mix(roughnessFactor, .8, gMud); if(!gl_FrontFacing) roughnessFactor = .95;"}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
${y?"":"metalnessFactor = mix(mix(metalnessFactor, .0, gM.r), .0, max(gM.g, gMud)); if(!gl_FrontFacing) metalnessFactor = 0.;"}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${y?"":"totalEmissiveRadiance += gC.rgb * gM.b * (vP.x < 0. ? uLitR : uLit) * (1. - gMud);"}`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
${y?"":"material.clearcoat *= (1. - gM.g * .85) * (1. - gMud * .92) * (gl_FrontFacing ? 1. : 0.);"}`)},b}var it=s=>new be(s),X={kol:null,svart:it({color:"#0b0c0e",roughness:.5,metalness:.1}),gummi:it({color:"#121314",roughness:.86}),krom:it({color:"#f2f4f7",metalness:1,roughness:.07}),alu:it({color:"#c9ced4",metalness:1,roughness:.24}),skiva:it({color:"#8b9097",metalness:1,roughness:.38}),ok:it({color:"#d81f16",roughness:.3,clearcoat:1}),glas:it({color:"#0a1016",roughness:.03,metalness:0,clearcoat:1}),inre:it({color:"#08090a",roughness:.95})};{let s=sn(64,64),t=s.getContext("2d");t.fillStyle="#14161a",t.fillRect(0,0,64,64);for(let n=0;n<8;n++)for(let i=0;i<8;i++){let r=(i+n)%4<2,o=t.createLinearGradient(i*8,n*8,r?i*8+8:i*8,r?n*8:n*8+8);o.addColorStop(0,r?"#3a3e45":"#1a1c20"),o.addColorStop(1,r?"#24272c":"#0c0d0f"),t.fillStyle=o,t.fillRect(i*8,n*8,8,8)}let e=new Qe(s);e.wrapS=e.wrapT=qs,e.repeat.set(9,9),e.colorSpace=Ue,e.anisotropy=8,X.kol=it({map:e,roughness:.5,metalness:.1,clearcoat:.45,clearcoatRoughness:.12,envMapIntensity:.55})}var Ze=(s,t,e)=>{let n=new j(new Kr(s.map(i=>new ot(i[0],i[1])),e||72),t);return n.rotation.x=Math.PI/2,n};function yo(s,t,e,n){let i=new Pn(s,{depth:t,bevelEnabled:!0,bevelThickness:e,bevelSize:e,bevelSegments:3,curveSegments:10});return new j(i,n)}function gr(s,t,e,n,i){let r=new ut,o=t*(s==="terrang"?.62:.745),a=e/2,l=X.gummi;if(r.add(Ze([[o-.008,-a*.86],[o+.012,-a*.98],[o+(t-o)*.55,-a*1.04],[t-.022,-a*.95],[t-.004,-a*.8],[t,-a*.6],[t,a*.6],[t-.004,a*.8],[t-.022,a*.95],[o+(t-o)*.55,a*1.04],[o+.012,a*.98],[o-.008,a*.86]],l,96)),s==="terrang"){let d=new Fn(.052,.03,e*.42);for(let _=0;_<26;_++)for(let g of[-1,1]){let y=new j(d,l),M=(_+(g>0?.5:0))/26*6.283;y.position.set(Math.cos(M)*(t+.006),Math.sin(M)*(t+.006),g*e*.27),y.rotation.z=M+Math.PI/2,r.add(y)}}else for(let d of[-.5,-.17,.17,.5]){let _=Ze([[t+6e-4,d*e-.004],[t+.0012,d*e],[t+6e-4,d*e+.004]],X.inre,72);r.add(_)}let c=it({color:n,metalness:.95,roughness:.2,clearcoat:.6,clearcoatRoughness:.1});r.add(Ze([[o,a*.9],[o-.012,a*.94],[o-.024,a*.84],[o-.034,a*.5],[o-.05,-a*.7],[o-.01,-a*.9]].reverse(),c,96)),c.side=Ie;let h={sport:5,vanliga:10,terrang:6,guld:7,stjarna:5}[s],u=a*.42,p=[],f=(d,_,g,y)=>{let M=new an;return M.moveTo(.03,-d),M.quadraticCurveTo(g*.5,-d*y,g,-_),M.lineTo(g,_),M.quadraticCurveTo(g*.5,d*y,.03,d),M};for(let d=0;d<h;d++){let _=d/h*6.283+Math.PI/2,g=(y,M,S,b)=>{let x=yo(y,S,.006,c);x.rotation.z=_+M,x.position.z=b;let T=x.geometry.attributes.position;for(let I=0;I<T.count;I++){let R=Math.hypot(T.getX(I),T.getY(I));T.setZ(I,T.getZ(I)-(s==="terrang"?0:.055*(1-R/o)**2)+.02*(R/o)**2)}x.geometry.computeVertexNormals(),r.add(x)};s==="sport"?(g(f(.024,.013,o-.02,.55),-.17,.026,u),g(f(.024,.013,o-.02,.55),.17,.026,u)):s==="vanliga"?g(f(.016,.016,o-.02,.75),0,.03,u):s==="terrang"?g(f(.05,.034,o-.02,.8),0,.034,u):s==="guld"?(g(f(.02,.009,o-.02,.7),-.1,.022,u),g(f(.02,.009,o-.02,.7),.1,.022,u),g(f(.012,.006,o-.04,.8),0,.016,u-.01)):g(f(.085,.02,o-.02,.62),0,.03,u)}let m=Ze([[0,.012],[.026,.012],[.034,.004],[.036,-.03]].reverse(),i,40);m.position.z=u+.012-(s==="terrang"?0:.03),r.add(m);let v=Ze([[.034,0],[.062,-.004],[.066,-.05]].reverse(),c,40);v.position.z=u+.01-(s==="terrang"?0:.03),r.add(v);for(let d=0;d<5;d++){let _=new j(new _e(.007,.008,.014,6),X.krom),g=d/5*6.283+.3;_.rotation.x=Math.PI/2,_.position.set(Math.cos(g)*.05,Math.sin(g)*.05,u+.008-(s==="terrang"?0:.022)),r.add(_)}return r}function gf(s){let t=new ut,e=s*.55,n=Ze([[.05,.012],[e,.012],[e,-.012],[.05,-.012]].reverse(),X.skiva);t.add(n);for(let o=0;o<48;o++){let a=new j(new On(.0048,8),X.inre),l=o/16*6.283+o%3*.13,c=e*(.62+o%3*.14);a.position.set(Math.cos(l)*c,Math.sin(l)*c,.0128),t.add(a)}let i=new an;i.absarc(0,0,e+.016,-.52,.52,!1),i.absarc(0,0,e*.62,.46,-.46,!0);let r=yo(i,.04,.009,X.ok);return r.position.z=-.008,r.rotation.z=Math.PI*.82,t.add(r),t.position.z=0,t}function ln(s,t,e,n,i,r){let l=[],c=[];for(let f=0;f<=40;f++){let m=-s/2+s*f/40,v=Math.abs(m)/(s/2);for(let d=0;d<=22;d++){let _=d/22*6.283,g=Math.cos(_)*t/2,y=.35+.65*(g/t+.5);l.push(g-(r||0)*v*v,Math.sin(_)*e/2*y+(i||0)*(.5-g/t)**2*.5,m)}}for(let f=0;f<40;f++)for(let m=0;m<22;m++){let v=f*23+m,d=v+1,_=v+22+1,g=_+1;c.push(v,_,d,d,_,g)}let h=new Pe;h.setAttribute("position",new jt(l,3));let u=[];for(let f=0;f<l.length;f+=3)u.push(l[f]*1.2,l[f+2]*1.2);return h.setAttribute("uv",new jt(u,2)),h.setIndex(c),h.computeVertexNormals(),new j(h,n)}var Eh=s=>{let t=new an;return s.forEach((e,n)=>n?e.length===4?t.quadraticCurveTo(...e):t.lineTo(...e):t.moveTo(...e)),t};function Ce(s,t,e,n,i){let r=yo(Eh(s),e,i??.004,n),o=r.geometry.attributes.position,a=r.geometry.attributes.uv;for(let l=0;l<o.count;l++)a.setXY(l,o.getX(l)*1.2,o.getY(l)*1.2);return r.position.z=t-e/2,r}var _f={namn:"sport",WX:J_,WR:K_,ARCH:j_,X0:rx,X1:ox,Y1:ax,Z1:lx,DORR:pf,huvPa:"bak",spegelPa:1,luckor:[{g:"dorr",typ:"sida",p:pf,nav:[.93,.55,.88],vrid:(s,t,e)=>s.rotation.set(0,e*1.02*t,0),sax:(s,t,e)=>{s.rotation.order="YXZ",s.rotation.set(e*.16*t,e*.18*t,-1.08*t)}},{g:"motor",typ:"topp",lim:.72,p:[[-.66,-.1],[-.66,.45],[-1.2,.43],[-1.68,.36],[-1.75,.2],[-1.75,-.1]],nav:[-.66,1.075,0],vrid:(s,t)=>s.rotation.set(0,0,-.8*t)},{g:"bak",typ:"topp",lim:.44,p:[[1.24,-.1],[1.24,.56],[1.5,.45],[1.6,.4],[1.86,.37],[1.94,.24],[1.97,-.1]],nav:[1.24,.755,0],vrid:(s,t)=>s.rotation.set(0,0,.95*t)}],txt:[.1,.47,.44,.19],emb:[-1.96,.6,.13,.045],hyttBak:-99,fram:2.236,bak:-2.196,botten:.3,ler:.75,kantY:.17,kupe:"if(vP.x < .74 && vP.x > -.56 && abs(vP.z) < .69 - max(0., vP.x - .45) * .3 && n.y > .3 && vP.y > .55) discard;",topY:mf,sideZ:tx,bodyGeo:ex,cabGeo:sx},Ui=(s,t)=>{let e=0;for(let n=0;n<s.length-1;n++){let i=s[n],r=s[n+1];(i[0]-t)*(r[0]-t)<=0&&i[0]!==r[0]&&(e=Math.max(e,i[1]+(r[1]-i[1])*(t-i[0])/(r[0]-i[0])))}return e},Fi=(s,t)=>{t=Math.abs(t);let e=0;for(let n=0;n<s.length-1;n++){let i=s[n],r=s[n+1];(i[1]-t)*(r[1]-t)<=0&&i[1]!==r[1]&&(e=Math.max(e,i[0]+(r[0]-i[0])*(t-i[1])/(r[1]-i[1])))}return e};var Rh={el:"#0fb5ae",v6:"#1b1e23",v8:"#c9ced4",v12:"#c5151b",diesel:"#f2b30c"},xf={v6:"V6",v8:"V8",v12:"V12",diesel:"DIESEL"},cx=()=>it({color:"#9aa2ab",metalness:.85,roughness:.42}),hx=()=>it({color:"#1d2025",roughness:.55,metalness:.3,clearcoat:.3}),ys=s=>it({color:s,roughness:.22,metalness:.15,clearcoat:1}),Ae=(s,t,e,n,i)=>{let r=new j(new _e(i??s,s,t,28),e);return n==="x"&&(r.rotation.z=-Math.PI/2),n==="z"&&(r.rotation.x=Math.PI/2),r};function vf(s,t,e,n){let i=sn(256,64),r=i.getContext("2d");r.fillStyle="#f4f6f8",r.font="italic 900 58px Arial, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(s,128,35,240);let o=new Qe(i);o.colorSpace=Ue,o.anisotropy=4;let a=new j(new kn(e,n),new be({map:o,transparent:!0,roughness:.2,metalness:.5,depthWrite:!1}));return a.renderOrder=3,a}function Ch(s,t,e){let n=new ut;n.add(Ae(.035,.04,X.svart,"x"));for(let i=0;i<t;i++){let r=new ut,o=D(.008,s-.03,.055,.004,e);o.rotation.y=.55,o.position.y=s/2+.015,r.add(o),r.rotation.x=i/t*6.283,n.add(r)}return oe(n)}function Dl(s){let t=new ut,e=new ut,n=X.krom,i=X.alu,r=hx(),o=s==="v8"?ys("#ee5a0e"):cx(),a=s==="v8"?X.krom:s==="v12"?it({color:Rh.v12,roughness:.62,clearcoat:.25}):ys(Rh[s]);t.add(e);let l=null,c=(u,p)=>{let f=[];[[.135,0,.068],[.3,-.115,.038],[.355,.1,.042]].forEach(([d,_,g])=>{e.add(E(Ae(g,.03,r,"x"),u,d,_),E(Ae(g*.55,.036,i,"x"),u,d,_))}),[[.062,0],[.1,-.066],[.3,-.158],[.342,-.118],[.4,.085],[.372,.144],[.11,.07]].forEach(([d,_])=>f.push(P(u+.002,d,_)));let v=new un(f,!0,"catmullrom",.25);e.add(new j(new xn(v,60,.009,6,!0),X.gummi))};if(s==="el"){let p=it({color:Rh.el,metalness:.75,roughness:.28,clearcoat:.6}),f=new be({color:"#7fe9ff",emissive:"#18c8ff",emissiveIntensity:2.4}),m=ys("#ff7a10");e.add(E(Ae(.165,.4,p,"x"),0,.21,0));for(let g=0;g<13;g++)e.add(E(Ae(.183,.012,p,"x"),-.165+g*.0275,.21,0));for(let g of[-1,1])e.add(E(Ae(.178,.045,i,"x"),g*(.4/2+.02),.21,0),E(Ae(.135,.03,r,"x"),g*(.4/2+.045),.21,0));let v=new j(new xe(.15,.012,12,60),f);v.rotation.y=Math.PI/2,e.add(E(v,.4/2+.048,.21,0));for(let g=0;g<8;g++){let y=g/8*6.283;e.add(E(Ae(.009,.02,n,"x"),.4/2+.052,.21+Math.cos(y)*.118,Math.sin(y)*.118))}e.add(E(Ae(.032,.16,n,"x"),.4/2+.1,.21,0),E(D(.17,.27,.3,.05,i),-.4/2-.1,.2,0),E(D(.44,.03,.32,.01,r),0,.018,0));for(let g of[-.14,.14])for(let y of[-.12,.12])e.add(E(D(.05,.08,.03,.01,r),g,.055,y));e.add(E(D(.32,.085,.24,.025,r),-.02,.435,0),E(D(.29,.012,.21,.015,i),-.02,.482,0));let d=new an;[[.02,.055],[-.032,-.008],[-.004,-.008],[-.02,-.055],[.034,.012],[.006,.012]].forEach((g,y)=>y?d.lineTo(...g):d.moveTo(...g));let _=new j(new Pn(d,{depth:.008,bevelEnabled:!1}),new be({color:"#ffd21e",emissive:"#ffb400",emissiveIntensity:1.3}));_.rotation.x=-Math.PI/2,_.rotation.z=-Math.PI/2,_.scale.setScalar(1.5),e.add(E(_,-.02,.488,0));for(let g=0;g<3;g++)e.add(Wt([P(.13,.44,-.06+g*.06),P(.22,.45,-.06+g*.06),P(.265,.37,-.055+g*.055),P(.215,.3,-.05+g*.05)],.017,m,24));l=Ch(.1,7,i),l.position.set(.4/2+.15,.21,0)}else if(s==="diesel"){e.add(E(D(.66*.86,.09,.19,.03,r),0,.055,0),E(D(.66,.27,.23,.025,a),0,.235,0),E(D(.66,.075,.25,.012,o),0,.405,0),E(D(.66-.03,.07,.17,.03,r),0,.47,0));for(let g=0;g<7;g++)e.add(E(D(.018,.24,.245,.006,a),-.66/2+.035+g*.0985,.235,0));let m=vf(xf[s],"",.3,.065);m.rotation.x=-Math.PI/2,e.add(E(m,0,.5065,0)),e.add(E(Ae(.016,.66-.06,n,"x"),0,.44,.135));for(let g=0;g<6;g++){let y=(g-2.5)*.1;e.add(Wt([P(y,.44,.135),P(y+.012,.5,.15),P(y+.006,.535,.1),P(y,.5,.055)],.0075,n,20),E(Ae(.015,.05,i),y,.5,.055),E(Ae(.02,.014,a),y,.515,.055)),e.add(Wt([P(y,.4,-.12),P(y,.4,-.17),P(y*.8-.02,.385,-.195)],.022,it({color:"#8a4a2a",metalness:.6,roughness:.5}),12))}let v=it({color:"#a0522a",metalness:.7,roughness:.45});e.add(E(Ae(.032,.66*.78,v,"x"),-.03,.385,-.2));let d=new j(new xe(.062,.036,16,40),v);e.add(E(d,-.08,.5,-.235));let _=new j(new xe(.066,.034,16,40),i);e.add(E(_,-.08,.5,-.135),E(Ae(.045,.12,r,"z"),-.08,.5,-.185),E(Ae(.05,.05,i,"z"),-.08,.5,-.09)),e.add(Wt([P(-.01,.53,-.135),P(.14,.58,-.12),P(.3,.55,-.08),P(.35,.45,-.06),P(.33,.4,-.02)],.034,r,40)),e.add(E(Ae(.055,.15,ys("#e8473c")),.18,.2,.155)),c(.66/2+.025,.66),l=Ch(.185,9,ys("#e9c02a")),l.position.set(.66/2+.085,.27,0)}else{let u={v6:3,v8:4,v12:6}[s],p={v6:.125,v8:.115,v12:.098}[s],f={v6:.52,v8:.7,v12:.52}[s],m=u*p+.06;e.add(E(D(m*.82,.085,.18,.03,r),0,.05,0),E(D(m,.15,.25,.02,o),0,.165,0),E(D(m*.7,.012,.19,.004,n),0,.093,0));let v=(y,M,S,b)=>P(M,.17+S*Math.cos(f)-b*Math.sin(f),y*(S*Math.sin(f)+b*Math.cos(f))),d=(y,M,S,b,x)=>{y.rotation.x=M*f;let T=v(M,S,b,x);return y.position.copy(T),e.add(y),y},_=y=>(y-(u-1)/2)*p,g=s==="v8"?n:s==="v12"?it({color:"#d9a637",metalness:1,roughness:.2}):it({color:"#b46a3c",metalness:.9,roughness:.3});for(let y of[-1,1]){d(D(m,.19,.155,.012,o),y,0,.125,0),d(D(m,.055,.175,.01,i),y,0,.245,0),d(D(m-.015,.062,.15,.026,a),y,0,.3,0);for(let S=0;S<4;S++)d(D(m-.07,.008,.008,.003,n),y,0,.333,-.045+S*.03);for(let S=0;S<2;S++)for(let b of[-1,1])d(Ae(.009,.014,n),y,b*(m/2-.03),.333,S?.058:-.058);let M=vf(xf[s],"",.15,.045);M.rotation.order="XYZ",M.rotation.set(-Math.PI/2+y*f,0,y>0?0:Math.PI),M.position.copy(v(y,0,.339,0)),e.add(M);for(let S=0;S<u;S++){let b=_(S)+y*.008,x=v(y,b,.235,.085),T=v(y,b,.225,.15);e.add(Wt([x,T,P(b-.02,T.y-.09,T.z+y*.015),P(b*.55-m*.22,.075,y*(.225+S%2*.02))],.0185,g,26)),d(Ae(.013,.03,r),y,b,.285,.08),e.add(Wt([v(y,b,.3,.085),v(y,b+.01,.345,.1),v(y,b*.8,.37,.03),P(b*.4-.02,.44,y*.055)],.0055,ys(s==="v12"?"#2f6fd6":s==="v8"?"#1c1f24":"#e01f1a"),24))}e.add(E(Ae(.034,m*.7,g,"x"),-m*.3,.068,y*.235))}if(s==="v6"){e.add(E(Ae(.058,m*1.02,i,"x"),0,.5,-.155),E(Ae(.062,.02,n,"x"),m*.46,.5,-.155),E(Ae(.062,.02,n,"x"),-m*.46,.5,-.155));for(let y=0;y<6;y++){let M=(y-2.5)*m*.155;e.add(Wt([P(M,.515,-.12),P(M,.592,-.06),P(M,.61,.02),P(M,.56,.095),P(M,.47,.115),P(M,.39,.075)],.0235,n,34),E(Ae(.031,.014,i),M,.425,.092))}e.add(Wt([P(m*.5,.5,-.155),P(m*.62,.5,-.15),P(m*.7,.47,-.08),P(m*.7,.42,.03)],.038,r,24),E(Ae(.062,.1,ys("#c5151b"),"z"),m*.7,.41,.09),E(Ae(.066,.015,n,"z"),m*.7,.41,.145))}if(s==="v8"){e.add(E(D(m*.86,.05,.19,.012,i),0,.39,0),E(D(m*.72,.115,.185,.05,o),-.01,.468,0));for(let M=0;M<9;M++)e.add(E(D(.01,.125,.195,.05,i),-.165+M*.039,.468,0));e.add(E(Ae(.062,.05,n,"x"),m*.42,.468,0),E(Ae(.05,.028,r,"x"),m*.5,.468,0)),e.add(E(D(.2,.03,.17,.01,i),-.02,.54,0),E(D(.235,.085,.215,.03,n),-.015,.595,0),E(D(.03,.07,.195,.02,X.inre),.096,.597,0));for(let M of[-.062,0,.062]){let S=Ae(.027,.006,a,"x");S.rotation.z-=.5,e.add(E(S,.108,.597,M))}let y=[];[[.52,.06],[.52,-.06],[.12,-.066],[.12,.066]].forEach(([M,S])=>y.push(P(m/2+.022,M,S))),e.add(new j(new xn(new un(y,!0,"catmullrom",.15),60,.012,6,!0),X.gummi))}if(s==="v12")for(let y=0;y<6;y++)for(let M of[-1,1]){let S=Ze([[.021,0],[.022,.055],[.028,.085],[.042,.103],[.046,.106],[.041,.1035],[.026,.084],[.019,.055],[.019,0]],n,30);S.rotation.set(0,0,0);let b=new ut;b.add(S,E(Ae(.0185,.004,X.inre),0,.05,0),E(Ae(.03,.022,i),0,-.008,0)),b.position.set(_(y),.415,M*.052),b.rotation.x=M*.1,e.add(b),y||e.add(E(D(m*.92,.028,.05,.01,o),0,.392,M*.052))}c(m/2+.022,m),l=Ch(.115,7,s==="v12"?n:i),l.position.set(m/2+.07,.135,0)}let h=e.children.filter(u=>u.material&&u.material.map&&u.material.transparent);return h.forEach(u=>e.remove(u)),oe(e),h.forEach(u=>e.add(u)),t.add(l),t.userData.flakt=l,t}var ux={"#e8473c":"#d3201c","#f28a2e":"#f0720c","#f5c02e":"#f4b90e","#43b55a":"#1c9a4e","#2bb3b1":"#0fa3a3","#2f6fd6":"#1f5fd0","#1f2f5c":"#14244f","#9a5bd6":"#7a35c8","#ff8fb7":"#f0609a","#f4f6f8":"#f2f4f6","#b9bec6":"#aab2bb","#2a2a2a":"#17191d"},dx={bla:"#1e7bff",lila:"#b030ff",gron:"#22ff78",rosa:"#ff40b0",rod:"#ff2030"},yf={standard:"vanliga",sport:"sport",offroad:"terrang",guld:"guld",stjarna:"stjarna"},fx={standard:"vanliga",sport:"sport",offroad:"terrang",guld:"guld",stjarna:"stjarna"},px={vanliga:"#c3c9d0",sport:"#aeb5bd",terrang:"#3a3e44",guld:"#d9a637",stjarna:"#d5dbe2"},P=(s,t,e)=>new B(s,t,e),D=(s,t,e,n,i)=>{let r=new an,o=s/2,a=t/2;n=Math.min(n,o*.98,a*.98),r.moveTo(-o+n,-a),r.lineTo(o-n,-a),r.quadraticCurveTo(o,-a,o,-a+n),r.lineTo(o,a-n),r.quadraticCurveTo(o,a,o-n,a),r.lineTo(-o+n,a),r.quadraticCurveTo(-o,a,-o,a-n),r.lineTo(-o,-a+n),r.quadraticCurveTo(-o,-a,-o+n,-a);let l=Math.min(n*.5,.012),c=yo(r,e-l*2,l,i);return c.geometry.translate(0,0,-e/2+l),c},Wt=(s,t,e,n)=>new j(new xn(new un(s),n||24,t,10),e),ie=(s,t,e,n)=>new j(new tn(s,e||28,n||18),t),E=(s,t,e,n)=>(s.position.set(t,e,n),s);function _r(s,t,e,n){let i=new Pn(Eh(s),{depth:e,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:20}),r=i.attributes.position,o=i.attributes.uv;for(let l=0;l<r.count;l++)o.setXY(l,r.getX(l)*1.2,r.getY(l)*1.2);let a=new j(i,n);return a.rotation.x=Math.PI/2,a.position.y=t+e,a}var Nl=(s,t)=>new be({color:s,roughness:.18,clearcoat:1,emissive:t,emissiveIntensity:0}),Ph=null;function mx(){if(!Ph){let s=sn(128,128),t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.2,"rgba(255,255,255,.55)"),e.addColorStop(.5,"rgba(255,255,255,.14)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Ph=new Qe(s)}return Ph}var Ms=(s,t)=>{let e=new Br(new ir({map:mx(),color:s,transparent:!0,depthWrite:!1,blending:Ji,toneMapped:!1}));return e.scale.set(t,t,1),e.visible=!1,e.renderOrder=6,e};function oe(s){let t=new Map,e=[];s.updateMatrixWorld(!0);let n=s.matrixWorld.clone().invert();return s.traverse(i=>{if(i!==s)if(i.isMesh){let r=t.get(i.material)||[],o=(i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone()).applyMatrix4(n.clone().multiply(i.matrixWorld));if(i.matrixWorld.determinant()<0)for(let a of["position","normal","uv"]){let l=o.attributes[a];if(l)for(let c=0;c<l.count;c+=3)for(let h=0;h<l.itemSize;h++){let u=l.getComponent(c+1,h);l.setComponent(c+1,h,l.getComponent(c+2,h)),l.setComponent(c+2,h,u)}}for(let a of Object.keys(o.attributes))a==="position"||a==="normal"||a==="uv"&&i.material.map||o.deleteAttribute(a);o.morphAttributes={},r.push(o),t.set(i.material,r)}else i.isSprite&&e.push(i)}),s.clear(),t.forEach((i,r)=>s.add(new j(i.length>1?Il(i):i[0],r))),e.forEach(i=>s.add(i)),s}function Oi(s,t,e,n,i){let r=new ut,o=it({color:s||"#e6b48c",roughness:.6}),a=it({color:t||"#4a2a16",roughness:.85}),l=it({color:e||"#2f6fd6",roughness:.8}),c=ie(1,l),h=ie(.115,o),u=new j(new tn(.123,28,14,0,6.283,0,1.35),a),p=it({color:"#1a1214",roughness:.3});if(c.scale.set(.15,.24,.2),c.rotation.z=.2,u.rotation.z=.55,r.add(E(c,-.16,.6,0),E(h,-.1,.905,0),E(u,-.108,.915,0),E(ie(.02,o,12,8),.012,.895,0)),n!==!1)r.add(E(D(.03,.038,.19,.012,it({color:"#07080a",roughness:.05,clearcoat:1})),-.005,.925,0));else for(let f of[-.042,.042])r.add(E(ie(.014,p,10,8),.006,.925,f));if(i!==!1)for(let f of[-.13,.13])r.add(Wt([P(-.12,.72,f*1.4),P(.12,.6,f*1.6),P(.44,.76,f)],.037,l,14),E(ie(.04,o,14,10),.46,.77,f));return oe(r)}var Ih=new Map,Ul={},Lh=(s,t)=>Ul[s]||(Ul[s]=t()),gx=()=>{let s=[];for(let t=0;t<=60;t++)s.push(-2+1.44*t/60);return Si(s,t=>{let e=Ah(t),n=Math.max(0,(t+1.55)/1),i=Math.max(0,(t+.66)/.1),r=.955-n*0-i*i*.13;return e.map(o=>{let a=.055*Math.exp(-(((Math.abs(o[1])-.34)/.15)**2))*Math.min(1,n*1.6)*(1-i);return[Math.min(o[0],r+a),o[1]]})},48)},Hn=class{get F(){return _f}get metall(){return .35}get hjulM(){return[[.81,.31],[.815,.25]]}constructor(t){let e=this.F,{X0:n,X1:i,Y1:r,Z1:o}=e;this.root=new ut,this.body=new ut,this.root.add(this.body);let a=2048/(i-n),l=Math.round(552*r/1.3),c=Math.round(616*r/1.3);this.sheets={side:new vs(2048,l,(f,m)=>[(f-n)*a,(1-m/r)*l],t),top:new vs(2048,912,(f,m)=>[(f-n)*a,(1-(m+o)/(2*o))*912],t),front:new vs(1024,c,(f,m)=>[(f+o)/(2*o)*1024,(1-m/r)*c],t),rear:new vs(1024,c,(f,m)=>[(f+o)/(2*o)*1024,(1-m/r)*c],t)},this.sheets.front.span=this.sheets.rear.span=2.16,this.U={uLit:{value:.06},uLitR:{value:.1},uDoor:{value:0},uCab:{value:0},uTxt:{value:0},uA0:{value:P()},uA1:{value:P()},uMud:{value:Array.from({length:12},()=>new Ee(0,0,.2,0))}};let h=(f,m,v)=>{let d=vo(this.sheets,this.U,f,m,v,e);return m.includes("ruta")||this.lacks.push(d),d};this.lack=it({color:"#d3201c",metalness:.35,roughness:.34,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.15}),this.lacks=[this.lack];let u=Lh(e.namn+"k",e.bodyGeo),p=Lh(e.namn+"h",e.cabGeo);this.skal=new j(u,h(!1,"skal")),this.hytt=new j(p,h(!0,"skal")),this.ruta=new j(p,h(!0,"ruta")),this.ruta.renderOrder=4,this.deck=e.DORR?new j(Lh("deck",gx),this.lack):new ut,this.body.add(this.skal,this.hytt,this.ruta,this.deck),this.lackM=(f,m,v)=>{let d=vo(this.sheets,this.U,f,m,v,e);return m.includes("ruta")||(this.lacks.push(d),d.color.copy(this.lack.color),d.metalness=this.lack.metalness),d},this.U.uOpp={value:[0,0,0,0,0,0]},this.U.uNag={value:0},this.oppet={dorr:0,motor:0,bak:0},this.gang=[],(e.luckor||[]).forEach((f,m)=>(f.sidor||(f.typ==="sida"?[1,-1]:[0])).forEach(v=>{let d=new ut,_=new ut,g=new ut,y=[f.nav[0],f.nav[1],(v||0)*f.nav[2]];d.position.set(...y),_.position.set(-y[0],-y[1],-y[2]),_.add(g),d.add(_),this.body.add(d),this.gang.push({l:f,i:m,s:v,o:d,inre:_,fast:g,n:y,delar:null})})),this.motG=new ut,this.rum={motor:new ut,bak:new ut},this.rum.motor.add(this.motG),this.rum.motor.visible=this.rum.bak.visible=!1,this.body.add(this.rum.motor,this.rum.bak),this.hv=new ut,(e.huvPa?this.pa(e.huvPa).parent:this.body).add(this.hv),this.ray=new so;{let f=this.body,m=this.fast=new ut;this.body=m,this.fixed(),this.body=f,oe(m),f.add(m)}this.gang.forEach(f=>f.fast.children.length&&oe(f.fast)),this.inside(),this.utrymmen(),["motor","bak"].forEach(f=>{let m=this.rum[f],v=new ut;[...m.children].forEach(d=>{d!==this.motG&&v.add(d)}),v.children.length&&m.add(oe(v))}),this.lampor(),["parts","arch","wheels","taket","framl","pipes","kjol","susp"].forEach(f=>{this[f]=new ut,(f==="wheels"||f==="susp"?this.root:this.body).add(this[f])}),this.neon=[-1,1].map(f=>{let m=new j(new sr(.014,1.6,4,10),new _n({toneMapped:!1}));return m.rotation.z=Math.PI/2,m.position.set(0,e.kantY-.055,f*.8),this.body.add(m),m}),this.key={},this.mitt=[0,1],this.spin=[],this.st={}}pa(t,e){let n=this.gang.find(i=>i.l.g===t&&(!e||i.s===e));return n?n.fast:this.body}get motP(){return[-1.17,.31,0,.98]}utrymmen(){let t=this.rum.motor,e=this.rum.bak,n=it({color:"#15171b",roughness:.85});t.add(E(D(1.16,.02,.96,.01,n),-1.18,.25,0),E(D(.02,.6,.96,.01,n),-.62,.55,0),E(D(.02,.45,.96,.01,n),-1.77,.48,0));for(let i of[-1,1])t.add(E(D(1.14,.42,.02,.01,n),-1.18,.46,i*.475));t.add(Wt([P(-1.42,.66,-.45),P(-1.42,.76,-.2),P(-1.42,.76,.2),P(-1.42,.66,.45)],.015,X.krom,16)),e.add(E(D(.72,.02,.84,.01,n),1.6,.36,0),E(D(.02,.34,.9,.01,n),1.25,.52,0));for(let i of[-1,1])e.add(E(D(.72,.22,.02,.01,n),1.6,.46,i*.42));this.packning(e,[[1.44,.465,-.16,.28,.17,.44,"#7a4a28"],[1.45,.455,.26,.26,.15,.24,"#2f5fae"]]),e.add(E(ie(.085,it({color:"#e8473c",roughness:.5}),24,16),1.74,.455,.16))}packning(t,e){let n=this.spM||(this.spM=it({color:"#e9b62a",metalness:.8,roughness:.3}));e.forEach(([i,r,o,a,l,c,h])=>{t.add(E(D(a,l,c,.035,it({color:h,roughness:.65,clearcoat:.15})),i,r,o));for(let u of[-.3,.3])t.add(E(D(a+.008,l+.008,.022,.02,n),i,r,o+u*c));t.add(E(D(.05,.018,.09,.008,n),i,r+l/2+.012,o))})}motorn(t){let e=this.motG,[n,i,r,o]=this.motP;e.clear();let a=Dl(t);a.scale.setScalar(o),e.add(a),this.flakt=a.userData.flakt,e.position.set(n,i,r),this.motY=i}lucka(t,e){this.oppet[t]=e,this.stall()}stall(){let t=0,e=this.oppet;for(let n of this.gang){let i=e[n.l.g]||0;this.U.uOpp.value[n.i]=i,i>0&&(t=1,n.delar||this.klipp(n)),n.delar&&n.delar.forEach(r=>{r.visible=i>0&&(!r.userData.hytt||this.hytt.visible)}),(this.c&&this.c.sp_dorr==="sax"&&n.l.sax||n.l.vrid)(n.o,i,n.s,n.n)}this.U.uNag.value=t,this.rum.motor.visible=e.motor>0,this.rum.bak.visible=e.bak>0}klipp(t){let e=t.l,n=e.p.map(h=>h[0]),i=e.p.map(h=>h[1]),r=[Math.min(...n)-.06,Math.max(...n)+.06,Math.min(...i)-.06,Math.max(...i)+.06],o=(h,u)=>h>r[0]&&h<r[1]&&u>r[2]&&u<r[3],a=e.typ==="sida"?(h,u,p)=>p*t.s>.4&&o(h,u):e.typ==="topp"?(h,u,p)=>u>e.lim-.06&&o(h,Math.abs(p)):(h,u,p)=>h<e.lim+.06&&o(Math.abs(p),u),l=h=>{let u="lucka"+this.F.namn+t.i+t.s+h.uuid;return Ul[u]||(Ul[u]=(()=>{let p=h.attributes.position,f=h.index.array,m=[];for(let d=0;d<f.length;d+=3)[0,1,2].some(_=>a(p.getX(f[d+_]),p.getY(f[d+_]),p.getZ(f[d+_])))&&m.push(f[d],f[d+1],f[d+2]);let v=new Pe;return v.setAttribute("position",p),v.setAttribute("normal",h.attributes.normal),v.setIndex(m),v})())};t.delar=[];let c=(h,u,p,f)=>{let m=l(h);if(!m.index||!m.index.count)return;let v=new j(m,this.lackM(u,p,[t.i,t.s]));p.includes("ruta")&&(v.renderOrder=4),v.userData.hytt=f,v.frustumCulled=!1,t.inre.add(v),t.delar.push(v)};c(this.skal.geometry,!1,"lucka"),c(this.hytt.geometry,!0,"lucka",!0),c(this.hytt.geometry,!0,"luckaruta",!0),this.glas&&c(this.skal.geometry,!1,"luckaruta")}hit(t,e){this.ray.set(P(...t),P(...e).normalize());let n=this.ray.intersectObject(this.skal,!1)[0];return n?n.point:P(...t)}fixed(){let t=this.body;for(let e of[-1,1]){let n=ie(1,this.lack);n.scale.set(.085,.052,.098),n.position.set(.72,.895,e*.955),n.rotation.y=e*.22;let i=ie(1,X.krom,24,14);i.scale.set(.012,.042,.082),i.position.set(.644,.895,e*.955),i.rotation.y=e*.22,this.pa("dorr",e).add(n,i,Wt([P(.82,.79,e*.76),P(.78,.845,e*.83),P(.73,.875,e*.92)],.02,X.svart,12));for(let r=0;r<4;r++){let o=.43+r*.075,a=-.8-r*.012,l=ln(.02,.2-r*.012,.012,X.kol,0,0);l.scale.z=3,t.add(E(l,a,o,e*(this.F.sideZ(a,o)-.004)))}}}inside(){let t=this.inre=new ut,e=it({color:"#15171b",roughness:.8}),n=it({color:"#2a2e35",roughness:.55,clearcoat:.2}),i=it({color:"#b3261e",roughness:.6});this.body.add(t),t.add(E(D(1.5,.05,1.36,.02,e),.1,.19,0),E(D(.08,.52,1.36,.02,e),-.6,.46,0));let r=D(.34,.2,1.3,.08,e);t.add(E(r,.8,.7,0)),t.add(E(D(.95,.16,.22,.05,e),.12,.28,0));for(let c of[-.36,.36]){let h=new ut,u=D(.5,.13,.44,.06,n),p=D(.15,.6,.42,.07,n),f=D(.1,.16,.22,.05,n);p.rotation.z=.3,f.rotation.z=.26,h.add(E(u,.02,.33,0),E(p,-.3,.6,0),E(f,-.4,.945,0));for(let m of[-.19,.19]){let v=D(.18,.44,.05,.06,i);v.rotation.z=.3,h.add(E(v,-.26,.58,m))}h.position.z=c,t.add(h)}let o=new j(new xe(.135,.016,10,32),X.svart);o.rotation.set(0,Math.PI/2,0),o.rotation.z=0;let a=new ut;a.add(o,E(D(.03,.05,.26,.01,X.svart),0,0,0)),a.rotation.z=-.42,t.add(E(a,.48,.72,-.36));let l=this.forare=Oi();l.position.z=-.36,oe(t),t.add(l)}lampplats(){let t=[];for(let e of[-1,1])t.push(["ind",.1,.022,[3,.475,e*.62],[-1,0,0],.5,"#ff9a20"],["ind",.13,.026,[-3,.625,e*.6],[1,0,0],.5,"#ff9a20"],["rev",.1,.03,[-3,.56,e*.42],[1,0,0],.55,"#ffffff"],["dimF",.07,.05,[3,.27,e*.53],[-1,0,0],.6,"#fff0b0"]);return t.push(["dimR",.16,.03,[-3,.33,0],[1,0,0],.6,"#ff2a18"]),t}get spegelBlink(){return[.775,.905,1.04]}get skenF(){return[2.02,.6,.62]}get skenB(){return[-2.34,.73,.58]}lampor(){let t=this.L={ind:Nl("#8a4a10","#ff8a10"),rev:Nl("#cfd6de","#ffffff"),dimF:Nl("#d8dde0","#fff2c0"),dimR:Nl("#5a0c0a","#ff1a10")},e=this.body;this.fl={ind:[],rev:[],dimF:[],dimR:[]};let n=(a,l,c,h,u,p,f)=>{let m=this.hit(h,u),v=D(.02,c,l,c*.4,t[a]);v.position.copy(m),v.rotation.y=u[2]?Math.atan2(-u[0],-u[2])-Math.PI/2:0,e.add(v);let d=Ms(f,p);d.position.copy(m).add(P(...u).normalize().multiplyScalar(-.05)),e.add(d),this.fl[a].push(d)};this.lampplats().forEach(a=>n(...a));let[i,r,o]=this.spegelBlink;for(let a of[-1,1])(this.F.spegelPa?this.pa("dorr",a):e).add(E(D(.05,.018,.012,.008,t.ind),i,r,a*o));this.fram=[-1,1].map(a=>{let l=Ms("#eaf4ff",.75);return e.add(E(l,this.skenF[0],this.skenF[1],a*this.skenF[2])),l}),this.bak=[-1,1].map(a=>{let l=Ms("#ff2418",.8);return e.add(E(l,this.skenB[0],this.skenB[1],a*this.skenB[2])),l})}arken(t,e){_x(t,e)}set(t,e){e=e||{},this.c=t,this.st=e;let n=new ee(ux[t.color]||t.color),i=n.r*.3+n.g*.6+n.b*.1;this.lacks.forEach(x=>{x.color.copy(n),x.metalness=i>.6?.08:this.metall});let{WX:r,WR:o,ARCH:a}=this.F,l=this.K=(x,T,I)=>{T=JSON.stringify(T),this.key[x]!==T&&(this.key[x]=T,I())},c=e.lights&&e.lights!=="av",h=t.sp_tak==="cab";l("ark",[t.livery,t.sp_tak==="glas",t.head,t.tail,t.engine,t.sp_front,t.sp_monster,t.sp_farg2,t.sp_nr,t.sp_modell==="led"],()=>{let x=this.sheets;Object.values(x).forEach(T=>T.clear()),this.arken(x,t),Object.values(x).forEach(T=>T.done())});let u=fx[t.wheels],p=(1+(t.wsize||0)*.1)*(u==="terrang"?1.08:1),f=o.map(x=>x*p),m=t.height||0,v=m>0?m*.075:m*.028,d=a.map((x,T)=>Math.min(x+.035,Math.max(x,f[T]+.035))),_=Math.max(v,...f.map((x,T)=>2*x-(o[T]+d[T]-.015)+(m>0?v:0)*(p>1.05?1:0)));this.lift=p>1.02&&!this.F.fri?_:v,this.body.position.y=this.lift;let g=this.F.fri||this.lift>.05,y=this.hjulM;if(this.susp.visible=g,l("hjul",[u,p],()=>{this.wheels.clear(),this.spin=[],r.forEach((x,T)=>{let I=[u,f[T],y[T][1]].join();Ih.has(I)||Ih.set(I,[oe(gr(u,f[T],y[T][1],px[u],X.svart)),oe(gf(f[T]))]);let[R,U]=Ih.get(I);for(let G of[-1,1]){let N=R.clone(),V=new ut;V.add(N,U.clone()),V.position.set(x,f[T],G*y[T][0]),G<0&&(V.rotation.y=Math.PI),this.wheels.add(V),this.spin.push([N,G])}})}),l("hus",d,()=>{this.hjulhus(d),oe(this.arch)}),l("fjader",[g,this.lift,f],()=>{this.susp.clear(),g&&(this.fjadring(f,d),oe(this.susp))}),l("delar",[t.wing,t.hood,t.sp_kapa,t.sp_modell],()=>{this.parts.clear(),this.vinge(t.wing),oe(this.parts);let x=this.parts;this.parts=this.hv,this.hv.clear(),this.huv(t.hood),this.parts=x,oe(this.hv)}),this.egna(t,e,l),l("ror",t.engine,()=>{this.pipes.clear(),this.avgas(t.engine),oe(this.pipes)}),l("taklampa",[t.roof,h],()=>{this.taket.clear(),this.tl=null,this.takdel(t.roof,h),oe(this.taket)}),l("lyktor",[t.head,t.head==="pop"&&c],()=>{this.framl.clear(),this.lyktor(t.head,c),oe(this.framl)}),l("motor",t.engine,()=>this.motorn(t.engine)),this.U.uCab.value=h?1:0,this.deck.visible=h,this.F.DORR&&this.deck.isMesh){let x=h?this.pa("motor").parent:this.body;this.deck.parent!==x&&x.add(this.deck)}if(this.stall(),this.forare.visible=!!e.drive||h,this.bage)this.bage.visible=h;else if(h){this.bage=new ut;for(let x of[-.34,.34])this.bage.add(Wt([P(-.62,.82,x-.16),P(-.62,1,x-.15),P(-.63,1.07,x),P(-.62,1,x+.15),P(-.62,.82,x+.16)],.02,X.krom,30));this.body.add(this.bage)}this.U.uTxt.value=["racing","polis","taxi"].includes(t.livery)?1:0;let M=e.lights==="hel";this.U.uLit.value=c?M?5:3:.1,this.U.uLitR.value=c?2.6:.28,this.fram.forEach(x=>{x.visible=c,x.scale.setScalar(M?.8:.5)}),this.bak.forEach(x=>{x.visible=c}),this.lyktM&&(this.lyktM.emissiveIntensity=c?M?4:2.6:.05),this.xM&&(this.xM.emissiveIntensity=c?3:.05);let S=(x,T)=>{this.L[x].emissiveIntensity=T?4:0,this.fl[x].forEach(I=>{I.visible=!!T})};S("dimF",e.fogF),S("dimR",e.fogR),this.blink(e);let b=t.neon&&t.neon!=="ingen"&&e.neon!==!1?dx[t.neon]:null;this.neonCol=b,this.neon.forEach(x=>{x.visible=!!b,b&&x.material.color.set(b).lerp(new ee("#fff"),.45)})}blink(t){let e=(n,i)=>{this.L[n].emissiveIntensity=i?5:0,this.fl[n].forEach(r=>{r.visible=!!i})};e("ind",t.ind),e("rev",t.rev),this.tl&&this.tl.forEach(([n,i,r])=>{let o=t.roof&&(r==="s"||r===(t.fas?"b":"a"));n.emissiveIntensity=o?r==="s"&&n.emissiveMap?.85:r==="s"&&!i?.55:this.c.roof==="gult"?1.6:3:.12,i&&(i.visible=!!o)})}dirt(t){this.U.uMud.value.forEach((e,n)=>{let i=t[n];i?e.set(i[0],i[1],i[2],i[3]):e.w=0})}rulla(t){this.spin.forEach(([e,n])=>{e.rotation.z=-t*n}),(this.slapSpin||[]).forEach(([e,n])=>{e.rotation.z=-t*(this.slapK||1.2)*n})}egna(t,e,n){n("kjol",[t.sp_kjol],()=>{this.kjol.clear(),this.kjolar(t.sp_kjol),oe(this.kjol)})}hjulhus(t){let e=this.arch,{WX:n,WR:i,sideZ:r,kantY:o}=this.F;e.clear(),this.U.uA0.value.set(n[0],i[0],t[0]),this.U.uA1.value.set(n[1],i[1],t[1]);let a=new qi({color:"#0a0b0c",roughness:1,side:Ie}),l=new _n({color:"#050506",side:Ie});n.forEach((c,h)=>{for(let u of[-1,1]){{let d=t[h]+.012,_=Math.asin(Math.max(-1,(o-i[h])/d)),g=new an;g.absarc(0,0,d,_,Math.PI-_,!1),g.closePath(),e.add(E(new j(new jr(g,30),l),c,i[h],u*.5))}let p=[];for(let d=0;d<=44;d++){let _=-.42+(Math.PI+.84)*d/44,g=c+Math.cos(_)*t[h],y=i[h]+Math.sin(_)*t[h];y>o&&p.push(P(g,y,u*(r(g,y)-.003)))}e.add(new j(new xn(new un(p),80,.0085,8),this.lack));let f=[],m=[];p.forEach((d,_)=>{if(f.push(d.x,d.y,d.z,d.x,d.y,u*.5),_){let g=(_-1)*2;m.push(g,g+1,g+2,g+1,g+3,g+2)}});let v=new Pe;v.setAttribute("position",new jt(f,3)),v.setIndex(m),v.computeVertexNormals(),e.add(new j(v,a))}})}fjadring(t,e){let{WX:n,WR:i}=this.F,r=it({color:"#f28a1e",roughness:.3,metalness:.4,clearcoat:1});n.forEach((o,a)=>{let l=t[a]*.9,c=i[a]+e[a]+this.lift-.02,h=c-l;for(let u of[-1,1]){let p=[];for(let v=0;v<=90;v++){let d=v/90*6.283*6;p.push(P(o+Math.cos(d)*.06,l+h*v/90,u*.6+Math.sin(d)*.06))}this.susp.add(new j(new xn(new un(p),150,.013,7),r));let f=new j(new _e(.03,.03,h,16),X.alu);this.susp.add(E(f,o,l+h/2,u*.6));let m=new j(new _e(.035,.035,.34,14),X.svart);m.rotation.x=Math.PI/2,this.susp.add(E(m,o,t[a],u*.58))}})}vinge(t,e,n){let i=new ut,r=this.lack,o=X.kol;if(this.parts.add(i),i.position.set(e||0,n||0,0),t==="lapp"){let l=ln(1.35,.22,.028,r,.16,-.05);l.rotation.z=-.12,i.add(E(l,-2.09,.905,0))}let a=(l,c,h,u,p)=>{for(let f of[-1,1])i.add(Ce([[l-h,c-u],[l+h*.75,c-u*.7],[l+h,c+u*.3],[l+h*.6,c+u],[l-h*.9,c+u*1.05]],f*p,.012,r,.004))};if(t==="hog"){let l=ln(1.62,.3,.042,r,.1,.05);l.rotation.z=-.1,i.add(E(l,-2,1.16,0));for(let c of[-1,1])i.add(Ce([[-1.98,.84],[-1.78,.86],[-1.9,1.02,-1.92,1.15],[-2.06,1.15],[-2.08,1,-1.98,.84]],c*.5,.016,o));a(-2,1.165,.17,.06,.815)}if(t==="dubbel"){for(let[l,c,h]of[[1.12,.3,-2],[1.27,.17,-2.1]]){let u=ln(1.62,c,.034,l>1.2?o:r,.14,0);u.rotation.z=-.14,i.add(E(u,h,l,0))}for(let l of[-1,1])i.add(Ce([[-1.98,.84],[-1.78,.86],[-1.94,1.11],[-2.06,1.11]],l*.46,.016,o));a(-2.03,1.18,.19,.13,.815)}if(t==="gt"){let l=ln(1.86,.33,.045,o,.12,.03);l.rotation.z=-.12,i.add(E(l,-2.12,1.36,0));for(let c of[-1,1])i.add(Ce([[-1.72,.86],[-1.56,.88],[-1.72,1.2,-1.98,1.44],[-2.08,1.48,-2.14,1.4],[-2.08,1.375],[-1.84,1.2,-1.72,.86]],c*.42,.018,X.alu));a(-2.13,1.37,.2,.12,.935)}}huv(t,e,n,i){let r=new ut,o=this.F.topY;if(e=e||0,n=n||0,i=i||0,this.parts.add(r),t==="scoop"){let a=new j(new tn(1,40,20,0,6.283,0,1.571),this.lack);r.position.set(e,n,0),r.rotation.z=0,a.scale.set(.34,.1,.21),a.rotation.z=-.18+i,r.add(E(a,1.42,.685,0));let l=ie(1,X.inre,28,14);l.scale.set(.05,.042,.155),r.add(E(l,1.725,.672,0));for(let c of[.66,.684])r.add(E(D(.012,.006,.27,.002,X.krom),1.772,c,0))}if(t==="kupol"){let a=new j(new tn(1,48,22,0,6.283,0,1.571),this.lack);r.position.set(e,n,0),a.scale.set(.48,.1,.34),a.rotation.z=-.16+i,r.add(E(a,1.42,.672,0));for(let l of[-1,1])r.add(Wt([P(1.05,.765,l*.1),P(1.35,.778,l*.11),P(1.65,.715,l*.1)],.008,X.krom,20))}if(t==="ventiler")for(let a of[-1,1])for(let l=0;l<4;l++){let c=1.62+e-l*.1,h=ln(.26,.075,.012,X.kol,.1,0);h.rotation.z=.16+i,h.rotation.y=a*.15,r.add(E(h,c,o(c,.3)+.012,a*.3))}}kjolar(t){let e=this.kjol,n=t==="farg"?this.lack:X.kol,i=t==="race",r=i?.1:.125;e.add(_r(i?[[1.7,.84],[2.12,.88,2.4,.66],[2.62,.38,2.64,0],[2.62,-.38,2.4,-.66],[2.12,-.88,1.7,-.84]]:[[1.7,.8],[2.1,.82,2.32,.62],[2.5,.36,2.52,0],[2.5,-.36,2.32,-.62],[2.1,-.82,1.7,-.8]],r,.018,n));let o=i?.07:0;for(let a of[-1,1])if(e.add(_r([[-.9,a*.86],[.92,a*.86],[.9,a*(.93+o),.8,a*(.945+o)],[-.75,a*(.955+o)],[-.88,a*(.95+o),-.9,a*.86]],r-.007,.022,n)),i){e.add(Ce([[-.86,.1],[-.62,.1],[-.8,.26],[-.88,.27]],a*1.015,.012,n,.003));for(let l of[1,1])e.add(Wt([P(2.3,.13,a*.42),P(2.27,.26,a*.42)],.008,X.alu,6));e.add(ln(.22,.2,.014,n,.15,0)),e.children[e.children.length-1].position.set(2.02,.36,a*.93),e.children[e.children.length-1].rotation.z=.25}e.add(_r([[-1.75,-.72],[-2.27-o,-.7],[-2.27-o,.7],[-1.75,.72]],.19-o*.4,.016,n));for(let a=-3;a<=3;a++)e.add(Ce([[-2.29-o,.3],[-1.8,.22],[-1.8,.14],[-2.27-o,.18-o*.5]],a*.17,.008,i?X.alu:X.kol,.002))}avgas(t){let e={el:0,v6:1,v8:2,v12:4,diesel:1}[t],n=t==="diesel"?1.5:e===4?.8:1;({0:[],1:[0],2:[-.13,.13],4:[-.26,-.15,.15,.26]})[e].forEach(r=>{let o=Ze([[.045,-.08],[.052,.07],[.056,.075],[.052,.08],[.044,.06],[.04,-.06]],t==="diesel"?X.alu:X.krom,40);o.rotation.set(0,0,Math.PI/2),o.scale.set(n,1,n),this.pipes.add(E(o,-2.31,.43,r));let a=new j(new On(.043*n,24),X.inre);a.rotation.y=-Math.PI/2,this.pipes.add(E(a,-2.365,.43,r))})}takPlats(t,e){return e?[-.62,1.075]:[-.12,1.158]}takdel(t,e){let n=this.taket,[i,r]=this.takPlats(t,e),o=this.tl=[],a=(c,h,u,p)=>n.add(E(c,i+h,r+u,p));if(t==="inget")return;let l=(c,h,u,p)=>{let f=new be({color:c,roughness:.12,clearcoat:1,emissive:h,emissiveIntensity:.12});return o.push([f,p,u]),f};if(t==="blaljus"&&(a(D(.16,.025,1.02,.01,X.svart),0,.015,0),[[-1,"a"],[1,"b"]].forEach(([c,h])=>{let u=Ms("#3a80ff",1.5),p=D(.2,.085,.42,.04,l("#123c9c","#1e6bff",h,u));a(p,0,.07,c*.27),a(u,.05,.09,c*.3)}),a(D(.19,.075,.1,.02,X.alu),0,.065,0)),t==="gult"){let c=Ms("#ffa020",1.5),h=new j(new sr(.075,.06,10,28),l("#c25a08","#ff8a10","a",c));a(Ze([[0,.03],[.1,.03],[.115,0],[.115,-.01]].reverse(),X.svart,36),0,.012,0),n.children[0].rotation.set(0,0,0),a(h,0,.1,0),a(c,0,.12,0)}if(t==="ramp"&&(a(Wt([P(0,-.03,-.5),P(0,.06,-.48),P(0,.07,0),P(0,.06,.48),P(0,-.03,.5)],.016,X.svart,40),0,0,0),[-.36,-.12,.12,.36].forEach(c=>{let h=Ms("#fff3c8",.9),u=new j(new _e(.088,.062,.1,32),X.svart);u.rotation.z=-Math.PI/2,a(u,.03,.135,c);let p=new j(new xe(.083,.009,10,36),X.krom);p.rotation.y=Math.PI/2,a(p,.082,.135,c);let f=ie(1,l("#dfe4e8","#fff6d8","s",h),28,14);f.scale.set(.022,.078,.078),a(f,.08,.135,c),a(h,.13,.135,c)})),t==="box"){let c=new tn(1,48,28),h=c.attributes.position,u=(f,m)=>Math.sign(f)*Math.abs(f)**m;for(let f=0;f<h.count;f++)h.setXYZ(f,u(h.getX(f),.55)*(h.getX(f)>0?.62:.56),u(h.getY(f),.7)*.13*(1-Math.max(0,h.getX(f))*.35),u(h.getZ(f),.5)*.36);c.computeVertexNormals(),a(new j(c,it({color:"#15181c",roughness:.25,metalness:.2,clearcoat:1})),-.05,.17,0);let p=new j(new xe(1,.012,6,60),X.alu);p.rotation.x=Math.PI/2,p.scale.set(.56,.37,.5),a(p,-.06,.155,0);for(let f of[-.3,.28])a(D(.05,.03,1,.01,X.alu),f,.02,0)}if(t==="taxi"){let c=sn(256,96),h=c.getContext("2d");h.fillStyle="#ffc51c",h.fillRect(0,0,256,96),h.fillStyle="#15171b",h.font="900 72px Arial, sans-serif",h.textAlign="center",h.textBaseline="middle",h.fillText("TAXI",128,52);let u=new Qe(c);u.colorSpace=Ue;let p=Ms("#ffb820",.9),f=new be({map:u,emissiveMap:u,emissive:"#ffffff",emissiveIntensity:.12,roughness:.3,clearcoat:1}),m=it({color:"#ffc51c",roughness:.3,clearcoat:1,emissive:"#ffc51c",emissiveIntensity:.12});o.push([f,p,"s"],[m,null,"s"]),a(D(.18,.16,.56,.05,m),0,.105,0);for(let v of[-1,1]){let d=new j(new kn(.44,.125),f);d.rotation.y=v*Math.PI/2,a(d,v*.1035,.105,0)}a(D(.1,.03,.5,.01,X.svart),0,.015,0),a(p,0,.12,0)}}lyktor(t,e){let n=this.framl;if(this.lyktM=null,!["rund","dubbel","pop"].includes(t))return;let i=this.lyktM=new be({color:"#e9eef2",roughness:.12,metalness:.1,clearcoat:1,emissive:"#fff4d8",emissiveIntensity:.05}),r=this.F.topY,o=(a,l,c,h)=>{let u=r(a,l),p=P(-(r(a+.02,l)-r(a-.02,l))/.04,1,-(r(a,l+.02)-r(a,l-.02))/.04*1).normalize().lerp(P(1,0,0),h).normalize(),f=new ut;f.position.set(a,u,l),f.quaternion.setFromUnitVectors(P(0,0,1),p);let m=new j(new xe(c,c*.14,12,40),X.krom),v=ie(1,i,32,18),d=new j(new _e(c*1.05,c*1.15,c*1.4,36),this.lack);v.scale.set(c*.95,c*.95,c*.38),d.rotation.x=Math.PI/2,d.position.z=-c*.72,f.add(m,v,d),n.add(f)};for(let a of[-1,1])if(t==="rund"&&o(1.9,a*.665,.115,.55),t==="dubbel"&&(o(1.99,a*.6,.075,.55),o(1.8,a*.705,.075,.5)),t==="pop"&&e){let l=D(.24,.17,.34,.04,this.lack),c=r(1.72,.58);n.add(E(l,1.72,c+.055,a*.585));for(let h of[-.075,.075]){let u=ie(1,i,28,14);u.scale.set(.03,.058,.058),n.add(E(u,1.838,c+.065,a*.585+h))}n.add(E(D(.012,.145,.31,.03,X.svart),1.836,c+.06,a*.585))}}};function oi(s,t,e,n,i,r,o){let[a,l]=s.map(e,n);s.g.fillStyle=r,s.g.font=`900 ${i}px Arial, sans-serif`,s.g.textAlign="center",s.g.textBaseline="middle",o&&(s.g.lineWidth=o,s.g.strokeStyle="#fff",s.g.lineJoin="round",s.g.strokeText(t,a,l)),s.g.fillText(t,a,l)}function Bi(s,t,e){let n=s.side,i=s.top,r=s.front,o=s.rear,a=oi,l=-2.6,c=2.8,h=(v,d,_,g)=>{let[y,M]=i.map(d,0);i.g.save(),i.g.translate(y,M),i.g.rotate(Math.PI/2),i.g.scale(1,-1),i.g.fillStyle=g,i.g.font=`900 ${_}px Arial, sans-serif`,i.g.textAlign="center",i.g.textBaseline="middle",i.g.fillText(v,0,0),i.g.restore()},u=(v,d,_)=>{i.fill([[l,v],[c,v],[c,d],[l,d]],_),[r,o].forEach(g=>g.fill([[v,0],[d,0],[d,2],[v,2]],_))},[p,f]=e.rad||[.2,.11],m=e.rb||.3;if(t==="racing"){for(let _ of[-p,p])u(_-f,_+f,"#f6f7f9");if(e.utanText)return;let[v,d]=n.map(e.tx,e.ty);n.g.fillStyle="#f6f7f9",n.g.beginPath(),n.g.arc(v,d,e.px*.66,0,7),n.g.fill(),a(n,"7",e.tx,e.ty-.005,e.px,"#14161a")}if(t==="flammor"){let[v,d,_,g]=e.fl,y=S=>S.map((b,x)=>x%2?b*_+g:b*v+d),M=(S,b,x)=>{let T=n.g.createLinearGradient(n.map(2.3,0)[0],0,n.map(-.9,0)[0],0);T.addColorStop(0,b),T.addColorStop(1,x),n.g.fillStyle=T;let I=[[2.4,.16+S],[2.4,.75-S]];[[1.7,.74,.72,.7],[1.2,.62,.95,.6],[.6,.6,-.05,.66],[.6,.54,.55,.49],[.2,.5,-.62,.5],[.2,.42,.42,.39],[.1,.34,-.35,.3],[.6,.26,1,.19]].forEach(R=>I.push([R[0],R[1]-S*.5,R[2]+S*2.4,R[3]])),n.path(I.map(y))(n.g),n.g.fill()};M(0,"#ff7a00","#e01800"),M(.035,"#ffb800","#ff6a00");for(let S of[-1,1]){let b=(x,T)=>i.fill([[2.65,S*(.1+x)],[2.65,S],[1.5,S*.9,.95+x*3,S*.78],[1.5,S*.74,1.65,S*.66],[1.2+x*2,S*.6,.75+x*5,S*.48],[1.5,S*.46,1.75,S*.36],[1.5,S*.28,1.2+x*3,S*(.16+x)],[1.9,S*(.14+x),2.65,S*(.1+x)]].map(I=>I.map((R,U)=>U%2?R:R+(e.hfl||0))),T);b(0,"#f04800"),b(.035,"#ffa800")}r.fill([[-1,0],[-.1,0],[-.1,2],[-1,2]],"#ffa800"),r.fill([[1,0],[.1,0],[.1,2],[1,2]],"#ffa800")}if(t==="polis"){for(let v=0;v<17;v++)for(let d=0;d<2;d++){let _=e.tx+(v-8.5)*.28,g=e.by+d*.1;n.fill([[_,g],[_+.28,g],[_+.28,g+.1],[_,g+.1]],(v+d)%2?"#1553b8":"#ffdf1c")}e.utanText||a(n,"POLIS",e.tx,e.tty||e.ty-.055,e.px,"#0d3f96",8),h("POLIS",e.hx,e.opx||92,"#0d3f96")}if(t==="taxi"){for(let v=0;v<48;v++)for(let d=0;d<2;d++){let _=e.tx+(v-24)*.1,g=e.by+.03+d*.05;(v+d)%2&&n.fill([[_,g],[_+.1,g],[_+.1,g+.05],[_,g+.05]],"#15171b")}e.utanText||a(n,"TAXI",e.tx,e.tty||e.ty-.05,e.px*1.04,"#15171b",8),h("TAXI",e.hx,e.opx||100,"#15171b")}if(t==="rand"){let v=e.by-.1;n.fill([[l,v],[c,v],[c,v+.17],[l,v+.17]],"#f6f7f9"),n.fill([[l,v+.04],[c,v+.04],[c,v+.075],[l,v+.075]],"#17191d"),u(-m,m,"#f6f7f9");for(let d of[-m*1.2,m*1.2])i.fill([[l,d-.022],[c,d-.022],[c,d+.022],[l,d+.022]],"#17191d")}}var ki={el:["EL","#12a3a0"],v6:["V6","#e06c10"],v8:["V8","#d3201c"],v12:["V12","#7a35c8"],diesel:["D","#39424d"]};function _x(s,t){let e=s.side,n=s.top,i=s.front,r=s.rear,o="#070b10",a="rgba(0,0,0,.92)",l=oi;Bi(s,t.livery,{tx:.1,ty:.47,px:96,by:.53,hx:1.45,fl:[1,0,1,0]});let c=[[.86,.815],[.62,1,.22,1.085],[-.1,1.115,-.42,1.085],[-.5,.92,-.5,.835],[.2,.8,.86,.815]],h=[[-.56,.84],[-.555,.95,-.5,1.07],[-.85,1.02,-1.18,.925],[-1,.855,-.56,.84]];e.fill(c,o,Ye),e.fill(h,o,re),[c,h].forEach(g=>e.line(g,"#050607",.022,Qt,!0)),e.line([[-.53,.83],[-.535,.95,-.47,1.09]],"#050607",.055,Qt),e.line([[.93,.8],[.99,.55,.86,.25],[.8,.2,.7,.195],[-.42,.195],[-.6,.3,-.6,.52],[-.58,.72,-.5,.83]],a,.011,Re),e.line([[-.42,.7],[-.24,.705]],"rgba(0,0,0,.75)",.03,Qt),e.line([[-.415,.703],[-.245,.708]],"#c9ced4",.01),e.fill([[-.6,.74],[-.7,.56,-.7,.3],[-.92,.3],[-.98,.52,-.9,.7],[-.76,.78,-.6,.74]],"#030404",Qt),e.line([[-.6,.74],[-.7,.56,-.7,.3]],"rgba(255,255,255,.35)",.006),e.line([[-1.92,.5],[-2.3,.51]],a,.009,Re);{let[g,y]=ki[t.engine],[M,S]=e.map(-1.96,.6);e.g.fillStyle="#f4f6f8",e.g.beginPath(),e.g.roundRect(M-44,S-17,88,34,9),e.g.fill(),l(e,g,-1.96,.598,30,y),l(r,g,0,.6,1,y)}let u=t.head,p=g=>[[1.88,g*.74],[1.7,g*.8,1.55,g*.8],[1.7,g*.66,1.98,g*.56],[2.12,g*.54,2.16,g*.6],[2.04,g*.7,1.88,g*.74]],f=["rund","dubbel","pop"].includes(u);f||(e.fill([[1.8,.555],[1.98,.52,2.13,.425],[2.02,.43,1.84,.5]],"#06080a",re),e.line([[1.86,.515],[1.98,.487,2.09,.437]],u==="ogon"?"#fff0c0":"#ffffff",.012,Ht));for(let g of[-1,1]){if(u==="pop"&&n.line([[1.6,g*.42],[1.6,g*.75],[1.84,g*.75],[1.84,g*.42]],a,.009,Re,!0),f||n.fill(u==="ogon"?[[1.9,g*.78],[1.7,g*.83,1.5,g*.8],[1.66,g*.56,1.94,g*.42],[2.12,g*.46,2.17,g*.6],[2.06,g*.74,1.9,g*.78]]:p(g),"#06080a",re),u==="ogon"&&(n.fill([[1.88,g*.745],[1.74,g*.79,1.58,g*.785],[1.76,g*.68,2.1,g*.6],[2.02,g*.72,1.88,g*.745]],"#fff2cc",Ht),n.line([[1.54,g*.77],[1.72,g*.585,1.98,g*.46]],"#ff9a20",.01,Ht)),u==="smal"&&n.line([[1.62,g*.775],[1.8,g*.7,2.1,g*.585]],"#ffffff",.017,Ht),u==="matris"){n.line([[1.6,g*.782],[1.78,g*.735,1.94,g*.715]],"#dcecff",.008,Ht);for(let y=0;y<6;y++)for(let M=0;M<2;M++){let S=1.74+y*.058,b=g*(.715-y*.021-M*.042);n.fill([[S,b-.013],[S+.034,b-.013],[S+.034,b+.013],[S,b+.013]],"#f4faff",Ht)}}if(u==="smal"){let[y,M]=n.map(1.93,g*.655);[0,1].forEach(S=>{let b=y-S*44,x=M-g*S*14;n.g.fillStyle="#39424c",n.g.beginPath(),n.g.arc(b,x,17,0,7),n.g.fill(),n.g.fillStyle="#eef6ff",n.k.fillStyle=Ht,[n.g,n.k].forEach(T=>{T.beginPath(),T.arc(b,x,10,0,7),T.fill()})})}}let m=[[1.1,-.63],[1.2,0,1.1,.63],[.7,.6,.3,.5],[.36,0,.3,-.5],[.7,-.6,1.1,-.63]];if(n.fill(m,o,Ye),n.line(m,"#050607",.022,Qt,!0),t.sp_tak==="glas"){let g=[[.24,-.45],[.29,0,.24,.45],[-.45,.43],[-.45,-.43]];n.fill(g,o,Ye),n.line(g,"#050607",.022,Qt,!0)}n.fill([[-.7,-.41],[-.7,.41],[-1.62,.3],[-1.7,0,-1.62,-.3]],"#050709",re);for(let g=0;g<5;g++){let y=-.86-g*.155,M=.385-g*.018;n.fill([[y,-M],[y+.035,0,y,M],[y-.07,M-.01],[y-.035,0,y-.07,-M+.01]],"#16181c",Qt),n.line([[y,-M],[y+.035,0,y,M]],"rgba(255,255,255,.28)",.006)}for(let g of[-1,1])n.line([[1.22,g*.66],[1.55,g*.6,1.86,g*.43],[1.95,g*.3,1.99,0]],a,.01,Re),n.line([[-1,g*.74],[-1.6,g*.72,-1.98,g*.66]],a,.01,Re);n.line([[-1.98,-.66],[-2.02,0,-1.98,.66]],a,.01,Re),i.fill([[-.34,.235],[.34,.235],[.4,.35],[-.4,.35]],"#040506",Qt);for(let g=0;g<4;g++)i.line([[-.37,.257+g*.026],[.37,.257+g*.026]],"#2a2f36",.006);i.line([[-.4,.358],[.4,.358]],"#c9ced4",.007);for(let g of[-1,1])i.fill([[g*.44,.21],[g*.58,.23],[g*.6,.32],[g*.48,.345]],"#040506",Qt);let v=t.tail,d="#ff1a14",_=(g,y,M)=>{let[S,b]=r.map(g,y);[[M,"#ff1a14",Ht],[M*.62,"#2a0305",re],[M*.3,"#ff1a14",Ht]].forEach(([x,T,I])=>{r.g.fillStyle=T,r.k.fillStyle=I,[r.g,r.k].forEach(R=>{R.beginPath(),R.arc(S,b,x,0,7),R.fill()})})};if(v==="stav"||v==="list"){if(r.fill([[-.9,.67],[.9,.67],[.88,.79],[-.88,.79]],"#120204",re),v==="stav")r.line([[-.84,.73],[.84,.73]],d,.026,Ht);else for(let g of[-1,1])r.line([[g*.84,.75],[g*.36,.75]],d,.02,Ht),r.line([[g*.84,.712],[g*.52,.712]],d,.014,Ht);e.fill([[-2.3,.76],[-1.93,.765],[-1.9,.72],[-2.3,.69]],"#2a0305",re),e.line([[-2.3,.73],[-1.95,.742]],d,.016,Ht)}if(v==="cirklar"){r.fill([[-.86,.655],[.86,.655],[.86,.8],[-.86,.8]],"#07080a",re);for(let g of[-1,1])_(g*.72,.727,32),_(g*.52,.727,32)}if(v==="rund")for(let g of[-1,1])_(g*.66,.725,44);if(v==="trekant")for(let g of[-1,1])r.fill([[g*.88,.64],[g*.88,.81],[g*.42,.8]],"#1a0304",re),r.line([[g*.84,.675],[g*.84,.785],[g*.53,.782]],d,.024,Ht,!0);r.fill([[-.8,.24],[.8,.24],[.74,.5],[.5,.53,.42,.53],[-.42,.53],[-.5,.53,-.74,.5]],"#0a0b0d",Qt),r.fill([[-.26,.555],[.26,.555],[.26,.645],[-.26,.645]],"#f3f5f7"),l(r,"BUS 777",0,.6,38,"#15171b")}Hn.VY={hel:[.62,.14,[0,.56,0],9],head:[.95,.16,[1.85,.52,.3],4.2],tail:[-2.15,.14,[-2.1,.66,.1],4.9],hood:[1,.42,[1.35,.66,0],4.7],roof:[.72,.2,[-.05,1.05,0],5.2],wing:[-2.45,.2,[-1.8,1,0],5.6],wheels:[.2,.05,[1.34,.36,.8],2.6],sp_tak:[.75,.3,[-.1,.92,0],6.4],sp_dorr:[.55,.12,[.2,.86,0],9.2],sp_kjol:[.7,.06,[.6,.32,.5],7.2]};Hn.LUCKVY={dorr:[.55,.16],motor:[-2.35,.42],bak:[.95,.4]};Hn.kon=[2.42,.52,.6];var xx=[-1.4,1.4],vx=[.4,.4],yx=[.47,.47],Mx=-2.55,Sx=2.75,bx=2,Tx=1.1,wx=[-2.2,-2,-1.4,-.7,0,.7,1.4,1.9,2.16,2.28],Mf={y0:[.42,.36,.31,.29,.29,.29,.31,.33,.37,.42],z0:[.72,.76,.76,.78,.78,.78,.76,.76,.72,.66],y1:[.48,.43,.4,.37,.37,.37,.4,.42,.45,.48],z1:[.86,.915,.945,.925,.925,.925,.945,.925,.87,.79],y2:[.74,.74,.74,.72,.72,.72,.74,.72,.72,.72],z2:[.895,.95,.985,.955,.95,.955,.985,.955,.9,.82],y3:[1.09,1.09,1.085,1.075,1.07,1.065,1.06,1.03,.99,.95],z3:[.9,.955,.985,.975,.97,.97,.98,.945,.885,.8],y4:[1.15,1.155,1.15,1.145,1.14,1.135,1.13,1.1,1.055,1.01],z4:[.86,.915,.945,.94,.935,.93,.925,.885,.82,.74],y5:[1.17,1.175,1.17,1.165,1.16,1.155,1.145,1.115,1.07,1.02],z5:[.6,.62,.64,.64,.64,.64,.62,.6,.56,.5],y6:[1.18,1.185,1.18,1.175,1.17,1.175,1.17,1.14,1.09,1.035]},Ge={};for(let s in Mf)Ge[s]=Be(wx,Mf[s]);var Dh=s=>yn([[Ge.y0(s),0],[Ge.y0(s),Ge.z0(s)*.6],[Ge.y0(s),Ge.z0(s)],[Ge.y1(s),Ge.z1(s)],[Ge.y2(s),Ge.z2(s)],[Ge.y3(s)-.1,Ge.z3(s)-.004],[Ge.y3(s),Ge.z3(s)+.008],[Ge.y3(s)+.012,Ge.z3(s)],[Ge.y4(s),Ge.z4(s)],[Ge.y4(s)+.006,Ge.z4(s)-.05],[Ge.y5(s),Ge.z5(s)],[Ge.y6(s),Ge.z5(s)*.45],[Ge.y6(s),0]],76),Ax=(s,t)=>Ui(Dh(s),t),bf=(s,t)=>Fi(Dh(s),t),rn=(s,t,e,n,i,r,o,a,l)=>{let c=n<.6?1-o*(n/.6)**2.4:(1-o)*(1-(n-.6)/.4),h=r*(n<.6?Math.sin(n/.6*Math.PI/2):1);return s.map(u=>{let p=i+(u[0]-i)*c,f=u[1]*c;return[p,f,t+e*(h+a*Math.min(1,n*1.7)*(1-Math.min(1,(f/.8)**2)))+l*(p-i)*Math.min(1,n*1.7)]})},Wn=(s,t,e,n,i,r,o,a)=>{let l=[];if(r)for(let c=0;c<n;c++)l.push(-100-c);for(let c=0;c<=e;c++)l.push(s+(t-s)*c/e);if(o)for(let c=0;c<n;c++)l.push(100+c);return Si(l,c=>Math.abs(c)<50?i(c):c<0?r(i(s),1-(-c-100)/n):o(i(t),(c-99)/n),a)},Ex=()=>Wn(-2.2,2.28,170,14,Dh,(s,t)=>rn(s,-2.2,-1,t,.76,.055,.1,.02,.015),(s,t)=>rn(s,2.28,1,t,.7,.085,.13,.055,-.05),76),Nh=[-2.17,-1.95,-1.4,-.6,.1,.36,.62,.95,1.24],Rx=Be(Nh,[1.72,1.765,1.8,1.815,1.795,1.755,1.62,1.37,1.13]),Sf=Be(Nh,[.83,.87,.9,.905,.9,.9,.885,.86,.82]),Cx=Be(Nh,[.68,.715,.735,.745,.735,.73,.72,.72,.72]),Px=s=>{let t=bf(s,Math.min(Sf(s),.9))-.05,e=Rx(s),n=Sf(s),i=Cx(s),r=Math.max(.02,e-t);return yn([[t,n+.015],[t+r*.2,n],[t+r*.5,n-(n-i)*.36],[t+r*.8,i+.05],[e-.06,i+.012],[e-.018,i-.05],[e-.003,i*.72],[e,i*.35],[e,0]],52)},Ix=()=>Wn(-2.17,1.24,130,12,Px,(s,t)=>rn(s,-2.17,-1,t,1.13,.088,.07,.02,.13),null,52),Lx={namn:"suv",WX:xx,WR:vx,ARCH:yx,X0:Mx,X1:Sx,Y1:bx,Z1:Tx,DORR:null,huvPa:"motor",spegelPa:1,luckor:[{g:"dorr",typ:"sida",z:.715,p:[[1,.52],[1.035,.8],[1.03,1.17],[.8,1.46],[.47,1.69],[.14,1.735],[-.325,1.735],[-.325,.47],[.88,.47]],nav:[1.02,.8,.92],vrid:(s,t,e)=>s.rotation.set(0,e*1.05*t,0)},{g:"dorr",typ:"sida",z:.715,p:[[-.326,1.735],[-.326,.47],[-.86,.47],[-.96,.6],[-1.09,.92],[-1.235,1],[-1.235,1.73]],nav:[-.33,.8,.95],vrid:(s,t,e)=>s.rotation.set(0,e*.95*t,0)},{g:"motor",typ:"topp",lim:.97,p:[[1.335,-.1],[1.335,.8],[1.75,.795],[2.05,.72],[2.2,.62],[2.255,.35],[2.262,-.1]],nav:[1.335,1.165,0],vrid:(s,t)=>s.rotation.set(0,0,1*t)},{g:"bak",typ:"bak",lim:-2.12,p:[[-.1,.68],[.71,.68],[.71,1.16],[.68,1.45],[.6,1.7],[-.1,1.7]],nav:[-2.16,1.71,0],vrid:(s,t)=>s.rotation.set(0,0,-1.55*t)}],txt:[.3,.74,.5,.18],emb:[-2,.92,.12,.045],hyttBak:-2.172,fram:2.284,bak:-2.204,botten:.4,ler:1,kantY:.33,kupe:"if(vP.x < .98 && vP.x > -2.08 && abs(vP.z) < .82 && n.y > .3 && vP.y > .98) discard;",topY:bf,sideZ:Ax,bodyGeo:Ex,cabGeo:Ix};var ai=class extends Hn{get F(){return Lx}get metall(){return .12}arken(t,e){Dx(t,e)}fixed(){let t=this.body,e=it({color:"#191b1f",roughness:.62,clearcoat:.15});for(let i of[-1,1]){let r=D(.1,.15,.21,.05,this.lack);r.rotation.y=i*.16;let o=D(.012,.12,.18,.02,X.krom);o.rotation.y=i*.16,this.pa("dorr",i).add(E(r,.93,1.275,i*1.03),E(o,.874,1.275,i*1.03),Wt([P(.98,1.18,i*.87),P(.96,1.2,i*.93),P(.94,1.23,i*.98)],.024,X.svart,10)),t.add(Wt([P(-1.92,1.775,i*.69),P(-1.84,1.855,i*.69),P(-1.6,1.868,i*.695),P(-.6,1.882,i*.7),P(-.05,1.872,i*.695),P(.12,1.85,i*.69),P(.2,1.782,i*.685)],.021,X.alu,60));for(let a of[-1.2,-.55])t.add(E(D(.09,.09,.035,.015,X.svart),a,1.835,i*.7));t.add(E(D(1.72,.055,.14,.02,e),0,.345,i*.95));for(let a=0;a<9;a++)t.add(E(D(.1,.008,.09,.003,X.alu),-.72+a*.18,.375,i*.965))}t.add(E(D(.1,.13,1,.04,X.alu),2.36,.455,0),E(D(.08,.12,1,.04,X.alu),-2.25,.46,0));for(let i of[-.45,.45]){let r=new j(new xe(.045,.013,8,24),it({color:"#d3201c",roughness:.3,clearcoat:1}));r.rotation.y=Math.PI/2-.4,t.add(E(r,2.46,.56,i))}let n=new j(new gi(.035,.11,4),X.svart);n.scale.set(1.9,1,.5),t.add(E(n,-1.86,1.81,0))}hjulhus(t){super.hjulhus(t);let{WX:e,WR:n,sideZ:i,kantY:r}=this.F,o=this.F.flareTopp||1.06,a=this.breddM||(this.breddM=it({color:"#191b1f",roughness:.6,clearcoat:.15,side:Ie}));e.forEach((l,c)=>{for(let h of[-1,1]){let u=[],p=[];for(let v=0;v<=56;v++){let d=-.36+(Math.PI+.72)*v/56,_=Math.cos(d),g=Math.sin(d);if([[t[c]-.004,-.03],[t[c]-.002,.03],[t[c]+.016,.044],[t[c]+.06,.04],[t[c]+.085,.022],[t[c]+.09,-.012]].forEach(([y,M])=>{let S=l+_*y,b=Math.max(r+.005,n[c]+g*y);u.push(S,b,h*(i(S,Math.min(o,b))+M))}),v)for(let y=0;y<5;y++){let M=v*6+y,S=M-6;p.push(S,M,S+1,S+1,M,M+1)}}let m=new Pe;m.setAttribute("position",new jt(u,3)),m.setIndex(p),m.computeVertexNormals(),this.arch.add(new j(m,a))}})}get motP(){return[1.76,.56,0,.88]}utrymmen(){let t=this.rum.motor,e=this.rum.bak,n=it({color:"#15171b",roughness:.85}),i=this.F.namn==="pickup"?.07:0,r=1.77+i;t.add(E(D(.96,.02,1.5,.01,n),r,.52+i,0),E(D(.03,.6,1.56,.01,n),1.3+i*2,.82+i,0),E(D(.05,.4,1.1,.015,X.svart),2.21+i*.5,.76+i,0));for(let c=0;c<7;c++)t.add(E(D(.008,.36,.012,.003,X.alu),2.18+i*.5,.76+i,-.45+c*.15));for(let c of[-1,1])t.add(E(D(.94,.03,.2,.012,n),r,.93+i,c*.7));if(t.add(E(D(.26,.2,.17,.02,it({color:"#20242a",roughness:.5})),1.5+i,1.02+i*.8,.62),E(D(.265,.03,.175,.01,it({color:"#e8473c",roughness:.4})),1.5+i,1.115+i*.8,.62),E(D(.18,.16,.16,.04,it({color:"#e9eef0",roughness:.3,transparent:!1})),1.52+i,1.01+i*.8,-.62),E(new j(new _e(.035,.035,.03,20),it({color:"#2f6fd6",roughness:.4})),1.52+i,1.1+i*.8,-.62),E(new j(new _e(.03,.03,.03,20),it({color:"#f5c02e",roughness:.4})),1.95+i,1+i*.8,.6),Wt([P(2.17,1+i*.6,.3),P(2.05,1.05+i*.6,.32),P(1.98,.98+i,.2)],.025,X.gummi,16)),i)return;e.add(E(D(.62,.02,1.4,.01,n),-1.8,.665,0)),this.packning(e,[[-1.74,.83,-.38,.34,.3,.52,"#7a4a28"],[-1.72,.78,.22,.3,.2,.46,"#2f5fae"],[-1.72,.95,.22,.24,.13,.34,"#43a55a"]]);let o=it({color:"#f4f6f8",roughness:.5}),a=it({color:"#17191d",roughness:.6}),l=ie(.115,o,28,18);e.add(E(l,-2,.79,.56));for(let c=0;c<9;c++){let h=c*2.4,u=1-c/4.2,p=Math.sqrt(Math.max(0,1-u*u)),f=ie(.034,a,10,8);e.add(E(f,-2+Math.cos(h)*p*.092,.79+u*.092,.56+Math.sin(h)*p*.092))}}inside(){let t=this.inre=new ut,e=it({color:"#15171b",roughness:.8}),n=it({color:"#3a3027",roughness:.55,clearcoat:.2}),i=it({color:"#5a4a3b",roughness:.55});this.body.add(t),t.add(E(D(3.1,.05,1.56,.02,e),-.52,.52,0),E(D(.4,.3,1.56,.1,e),.98,1.06,0),E(D(1,.16,.22,.05,e),.25,.74,0),E(D(.05,.13,.22,.02,it({color:"#101a2a",roughness:.1,emissive:"#1c4f8a",emissiveIntensity:.5})),.775,1.13,0));let r=(p,f,m)=>{let v=new ut,d=D(.16,.6,m,.07,n),_=D(.1,.15,Math.min(m,.26),.05,n),g=D(.1,.46,m*.7,.04,i);d.rotation.z=g.rotation.z=.16,_.rotation.z=.12,v.add(E(D(.52,.15,m,.06,n),.04,.8,0),E(d,-.25,1.1,0),E(_,-.33,1.47,0),E(g,-.17,1.09,0)),v.position.set(p,0,f),t.add(v)};for(let p of[-.38,.38])r(.22,p,.46);for(let p of[-.46,0,.46])r(-.78,p,.42);let o=new ut,a=new j(new xe(.16,.018,10,32),X.svart);a.rotation.y=Math.PI/2,o.add(a,D(.03,.06,.3,.01,X.svart)),o.rotation.z=-.42,t.add(E(o,.7,1.17,-.38)),oe(t);let l=this.forare=new ut,c=Oi("#e6b48c","#3a2418","#3f8f5a",!1),h=Oi("#f0c8a0","#d9a13a","#e8473c",!1,!1),u=Oi("#c98a5e","#1c1614","#f5c02e",!1,!1);c.position.set(.24,.64,-.38),h.scale.setScalar(.84),h.position.set(-.76,.74,.46),u.scale.setScalar(.84),u.position.set(-.76,.72,-.46),l.add(c,h,u),t.add(l)}lampplats(){let t=[];for(let e of[-1,1])t.push(["ind",.12,.03,[3.2,.7,e*.66],[-1,0,0],.5,"#ff9a20"],["ind",.1,.045,[-3.2,.93,e*.77],[1,0,0],.5,"#ff9a20"],["rev",.1,.04,[-3.2,.865,e*.77],[1,0,0],.55,"#ffffff"],["dimF",.1,.055,[3.2,.54,e*.6],[-1,0,0],.6,"#fff0b0"]);return t.push(["dimR",.16,.035,[-3.2,.57,-.45],[1,0,0],.6,"#ff2a18"]),t}get spegelBlink(){return[.985,1.275,1.07]}get skenF(){return[2.52,.87,.6]}get skenB(){return[-2.36,1.02,.74]}takPlats(t){return t==="box"?[-.85,1.86]:[.08,1.803]}vinge(t){if(t==="lapp"){let e=ln(1.42,.34,.04,this.lack,.06,.03);e.rotation.z=.02,this.parts.add(E(e,-2.16,1.765,0));return}super.vinge(t,.02,.885)}huv(t){t!=="standard"&&super.huv(t,.28,.475,.07)}egna(t,e,n){n("kjol",[t.sp_last,t.sp_bak,t.sp_front,t.sp_snorkel,t.roof==="box",t.head==="offroad",t.color],()=>{let i=this.kjol;i.clear(),this.last(t,i);let r=this.resG||(this.resG=new ut);r.parent||this.pa("bak").parent.add(r),r.clear(),this.reserv(t.sp_bak,r),oe(r),this.front(t.sp_front,i),t.sp_snorkel==="ja"&&this.snorkel(i),oe(i)})}last(t,e){if(t.sp_last!=="ingen")for(let i of[-1.45,-.35])e.add(E(D(.07,.035,1.52,.012,X.alu),i,1.89,0));if(t.sp_last==="box"){let i=new tn(1,56,32),r=i.attributes.position,o=(c,h)=>Math.sign(c)*Math.abs(c)**h;for(let c=0;c<r.count;c++)r.setXYZ(c,o(r.getX(c),.5)*(r.getX(c)>0?.98:.88),o(r.getY(c),.65)*.19*(1-Math.max(0,r.getX(c))*.4),o(r.getZ(c),.42)*(t.roof==="box"?.3:.43));i.computeVertexNormals();let a=t.roof==="box"?-.38:0,l=t.roof==="box"?.31:.44;e.add(E(new j(i,it({color:"#1a1d22",roughness:.22,metalness:.25,clearcoat:1})),-.9,1.89+.215,a)),e.add(Wt([P(-1.77,1.89+.19,a+l*.7),P(-1.4,1.89+.19,a+l),P(-.6,1.89+.19,a+l),P(-.1,1.89+.175,a+l*.82),P(.05,1.89+.165,a)],.009,X.alu,50));for(let c of[-1.35,-.55])e.add(E(D(.09,.05,.02,.008,X.krom),c,1.89+.17,a+l+.005))}t.sp_last==="cyklar"&&[["#f0720c",.36],["#0fa3a3",-.36]].forEach(([i,r],o)=>{let a=this.cykel(i);a.position.set(o?-.95:-.85,1.89+.02,r),o&&(a.rotation.y=Math.PI),e.add(a)})}cykel(t){let e=new ut,n=it({color:t,roughness:.25,metalness:.3,clearcoat:1}),i=.315,r=X.svart,o=P(-.5,i,0),a=P(.52,i,0),l=P(-.06,.29,0),c=P(-.2,.8,0),h=P(.33,.82,0),u=(f,m,v,d)=>{let _=f.distanceTo(m),g=new j(new _e(v,v,_,10),d);g.position.copy(f).add(m).multiplyScalar(.5),g.quaternion.setFromUnitVectors(P(0,1,0),m.clone().sub(f).normalize()),e.add(g)};for(let f of[o,a]){let m=new j(new xe(i-.02,.024,10,40),X.gummi),v=new j(new xe(i-.045,.009,6,40),X.alu);e.add(E(m,f.x,f.y,0),E(v,f.x,f.y,0));for(let _=0;_<9;_++){let g=_/9*Math.PI;u(P(f.x+Math.cos(g)*(i-.05),f.y+Math.sin(g)*(i-.05),0),P(f.x-Math.cos(g)*(i-.05),f.y-Math.sin(g)*(i-.05),0),.0025,X.alu)}let d=new j(new _e(.022,.022,.09,12),X.alu);d.rotation.x=Math.PI/2,e.add(E(d,f.x,f.y,0))}u(l,c,.018,n),u(l,P(.36,.7,0),.022,n),u(P(-.18,.73,0),h,.02,n);for(let f of[-.035,.035])u(P(-.5,i,f),P(-.05,.29,f*.5),.01,n),u(P(-.5,i,f),P(-.17,.72,f*.4),.009,n),u(P(.52,i,f),P(.36,.68,f),.013,r);u(P(.38,.66,0),P(.31,.92,0),.016,r),u(P(.31,.91,-.26),P(.31,.91,.26),.012,r),e.add(E(D(.24,.04,.1,.02,r),-.22,.83,0));let p=new j(new xe(.075,.012,8,28),r);return e.add(E(p,-.06,.29,.045)),u(P(-.06,.29,.06),P(.06,.18,.06),.01,r),u(P(-.06,.29,-.06),P(-.18,.4,-.06),.01,r),e}reserv(t,e){if(t==="ingen"||!t)return;let n=-2.42,i=.98,r=new ut;if(e.add(E(D(.16,.3,.3,.04,X.svart),-2.3,i,0)),t==="hjul")r.add(gr("terrang",.37,.24,"#9aa3ad",X.svart));else{r.add(Ze([[0,.135],[.26,.13],[.345,.1],[.375,.05],[.385,-.1]].reverse(),this.lack,64));let o=Ze([[.24,.134],[.255,.138],[.27,.1315]].reverse(),X.krom,64);r.add(o,Ze([[.365,-.12],[.372,-.02]].reverse(),X.gummi,48))}r.position.set(n,i,0),r.rotation.y=-Math.PI/2,e.add(r)}front(t,e){if(t==="ingen"||!t)return;let n=X.svart,i=2.56;for(let r of[-1,1])e.add(Wt([P(2.36,.52,r*.3),P(i,.56,r*.32),P(i+.02,.85,r*.33),P(i-.01,1.04,r*.32),P(i-.02,1.075,r*.25),P(i-.02,1.08,0)],.032,n,40),Wt([P(i+.01,.6,r*.32),P(i-.01,.62,r*.6),P(i-.08,.74,r*.82),P(i-.13,.92,r*.8),P(i-.06,.985,r*.58),P(i,.95,r*.33)],.022,n,40));if(e.add(Wt([P(i+.015,.74,-.33),P(i+.03,.74,0),P(i+.015,.74,.33)],.024,n,12)),e.add(Ce([[i-.03,.4],[i+.02,.42],[i+.04,.58],[i,.62],[i-.05,.6]],0,.84,X.alu,.008)),t==="vinsch"){let r=new j(new _e(.062,.062,.34,24),it({color:"#3a3027",roughness:.7}));r.rotation.x=Math.PI/2,e.add(E(D(.16,.15,.62,.03,n),i+.02,.655,0),E(r,i+.085,.665,0));for(let a=0;a<11;a++){let l=new j(new xe(.064,.01,6,24),X.alu);e.add(E(l,i+.085,.665,-.14+a*.028))}for(let a of[-.24,.24])e.add(E(Ze([[0,.03],[.07,.03],[.078,.015],[.078,-.05]].reverse(),it({color:"#d3201c",roughness:.3,clearcoat:1}),28),i+.085,.665,a));e.add(Wt([P(i+.14,.64,.02),P(i+.16,.56,.02),P(i+.15,.52,.02)],.009,X.alu,10));let o=new j(new xe(.036,.012,8,24,4.6),it({color:"#d3201c",roughness:.3,clearcoat:1}));o.rotation.z=2.4,e.add(E(o,i+.15,.475,.02))}}snorkel(t){let e=it({color:"#1c1f24",roughness:.5,clearcoat:.3}),n=.975;t.add(Wt([P(1.3,1.02,n-.02),P(1.28,1.13,n-.01),P(1.2,1.2,n-.03),P(1.02,1.36,.915),P(.62,1.68,.845),P(.45,1.82,.825),P(.42,1.95,.82)],.038,e,60)),t.add(E(D(.2,.12,.05,.03,e),1.31,1.02,n-.01));let i=D(.19,.15,.13,.04,e);t.add(E(i,.455,2.01,.82));for(let r=0;r<4;r++)t.add(E(D(.012,.012,.1,.004,X.alu),.555,1.965+r*.03,.82));for(let[r,o,a]of[[1.02,1.36,.915],[.62,1.68,.845]])t.add(E(D(.06,.035,.09,.01,X.alu),r,o,a-.02))}lyktor(t,e){let n=this.framl;this.lyktM=this.xM=null;let i=()=>new be({color:"#e9eef2",roughness:.12,metalness:.1,clearcoat:1,emissive:"#fff4d8",emissiveIntensity:.05}),r=(o,a,l,c,h,u)=>{let p=new ut,f=new j(new xe(c,c*.13,12,44),u?X.svart:X.krom),m=ie(1,h,32,18),v=new j(new _e(c*1.06,c*.8,c*1.1,36),X.svart);m.scale.set(c*.95,c*.95,c*.34),v.rotation.x=Math.PI/2,v.position.z=-c*.55,p.add(f,m,v),p.position.set(o,a,l),p.rotation.y=Math.PI/2,n.add(p)};if(t==="rund"){this.lyktM=i();for(let o of[-1,1])r(this.hit([3.2,.87,o*.6],[-1,0,0]).x+.015,.87,o*.6,.125,this.lyktM)}if(t==="offroad"){let o=this.xM=i();n.add(Wt([P(2.4,.66,-.52),P(2.5,.67,-.45),P(2.53,.67,0),P(2.5,.67,.45),P(2.4,.66,.52)],.018,X.svart,30));for(let a of[-.36,-.12,.12,.36])r(2.56,.755,a,.078,o,!0)}}};function Dx(s,t){let e=s.side,n=s.top,i=s.front,r=s.rear,o="#070b10",a="rgba(0,0,0,.92)",l="#15171a",c=t.livery;Bi(s,c,{tx:.3,ty:.74,tty:.74,px:96,by:.88,hx:1.72,hfl:.25,fl:[1,.18,1,.28]}),e.fill([[-2.55,0],[2.75,0],[2.75,.5],[2,.49],[1.8,.44],[-1.8,.44],[-2,.49],[-2.55,.5]],l,Qt),e.line([[-.92,.452],[.92,.452]],"rgba(255,255,255,.25)",.006);let h=[[1.13,1.19],[.8,1.5,.47,1.695],[.36,1.735,.12,1.74],[-1.93,1.715],[-2.1,1.69,-2.09,1.55],[-2.17,1.22],[-2,1.185],[1.13,1.19]];e.fill(h,"#07080a",re),e.line(h,"#050607",.03,Qt,!0),[[[.98,1.225],[.74,1.46,.44,1.655],[.34,1.695,.16,1.698],[-.27,1.7],[-.27,1.225]],[[-.38,1.225],[-.38,1.7],[-1.1,1.695],[-1.16,1.6,-1.18,1.225]],[[-1.29,1.225],[-1.27,1.6,-1.21,1.69],[-1.86,1.672],[-1.98,1.64,-2.03,1.24]]].forEach(g=>e.fill(g,o,Ye)),e.line([[-2.1,1.195],[1.08,1.195]],"#c9ced4",.012);let u=(g,y,M)=>e.line(M||[[g,1.18],[g,.5],[g-.04,.46,g-.1,.46],[y+.1,.46],[y+.03,.46,y,.55],[y,1.18]],a,.012,Re);e.line([[1.02,1.18],[1.04,.8,.92,.52],[.88,.46,.8,.46],[-.24,.46],[-.325,.46,-.325,.55],[-.325,1.18]],a,.012,Re),e.line([[-.325,.55],[-.325,.46,-.42,.46],[-.86,.46],[-.94,.56,-1,.72],[-1.1,.95,-1.23,1],[-1.235,1.18]],a,.012,Re);for(let g of[-.14,-1.06])e.line([[g-.06,1.02],[g+.13,1.022]],"rgba(0,0,0,.7)",.04,Qt),e.line([[g-.055,1.024],[g+.125,1.026]],"#c9ced4",.014);e.line([[1.86,1.03],[1.92,.8,1.9,.52]],a,.009,Re),e.line([[-1.92,1.1],[-1.95,.8,-1.93,.52]],a,.009,Re);{let[g,y]=ki[t.engine],[M,S]=e.map(-2,.92);e.g.fillStyle="#f4f6f8",e.g.beginPath(),e.g.roundRect(M-40,S-16,80,32,8),e.g.fill(),oi(e,g,-2,.918,28,y)}let p=[[1.235,-.74],[1.3,0,1.235,.74],[.88,.73,.46,.655],[.5,0,.46,-.655],[.88,-.73,1.235,-.74]];n.fill(p,o,Ye),n.line(p,"#050607",.035,Qt,!0);{let g=[[.18,-.5],[.21,0,.18,.5],[-.55,.5],[-.55,-.5]];n.fill(g,o,re),n.line(g,"#050607",.02,Qt,!0)}for(let g of[-1,1])n.line([[1.34,g*.8],[1.75,g*.8,2.1,g*.7],[2.24,g*.6,2.27,0]],a,.012,Re),n.line([[1.4,g*.42],[1.8,g*.44,2.2,g*.38]],"rgba(0,0,0,.35)",.01),n.line([[-1.8,g*.28],[0,g*.3]],"rgba(0,0,0,.28)",.01);n.fill([[1.28,-.62],[1.33,0,1.28,.62],[1.36,.62],[1.41,0,1.36,-.62]],"#0a0b0d",Qt),i.fill([[-1.1,0],[1.1,0],[1.1,.6],[.62,.6],[.5,.66],[-.5,.66],[-.62,.6],[-1.1,.6]],l,Qt),i.fill([[-.86,.785],[.86,.785],[.86,.95],[-.86,.95]],"#0a0c0f",re),i.fill([[-.4,.48],[.4,.48],[.44,.6],[-.44,.6]],"#030405",Qt);for(let g=0;g<4;g++)i.line([[-.38,.5+g*.028],[.38,.5+g*.028]],"#2d323a",.008);for(let g of[-1,1])i.fill([[g*.5,.49],[g*.72,.5],[g*.72,.585],[g*.5,.585]],"#050607",Qt);let f=t.head,m="#ffffff";f!=="rund"&&i.line([[-.42,.868],[.42,.868]],"#eef6ff",.01,Ht);for(let g of[-1,1]){let y=(M,S,b,x,T,I)=>i.fill([[g*M,b],[g*S,b],[g*S,x],[g*M,x]],T,I);if(f==="fyrkant"||f==="offroad"){y(.48,.84,.8,.94,"#1c2229",re),i.line([[g*.495,.812],[g*.745,.812],[g*.745,.928],[g*.495,.928]],m,.016,Ht,!0);for(let M of[.565,.675]){let[S,b]=i.map(g*M,.87);[[30,"#4a545f",re],[20,m,Ht]].forEach(([x,T,I])=>{i.g.fillStyle=T,i.k.fillStyle=I,[i.g,i.k].forEach(R=>{R.beginPath(),R.arc(S,b,x*.8,0,7),R.fill()})})}}if(f==="matris")for(let M=0;M<6;M++)for(let S=0;S<3;S++)y(.5+M*.042,.532+M*.042,.812+S*.042,.842+S*.042,m,Ht);f==="smal"&&(i.line([[g*.46,.905],[g*.765,.925]],m,.022,Ht),i.line([[g*.6,.835],[g*.755,.84]],m,.012,Ht),i.line([[g*.765,.925],[g*.75,.81]],m,.014,Ht))}f!=="rund"&&(e.fill([[2.19,.8],[2.4,.8],[2.4,.945],[2.16,.95]],"#0a0c0f",re),e.line([[2.2,.925],[2.4,.925]],m,.014,Ht)),r.fill([[-1.1,0],[1.1,0],[1.1,.6],[.66,.6],[.58,.66],[-.58,.66],[-.66,.6],[-1.1,.6]],l,Qt);let v=[[-.66,1.24],[.66,1.24],[.68,1.26],[.58,1.64],[.5,1.67,.4,1.67],[-.4,1.67],[-.5,1.67,-.58,1.64],[-.68,1.26]];r.fill([[-.84,1.18],[.84,1.18],[.66,1.72],[-.66,1.72]],"#07080a",re),r.fill(v,o,Ye),r.line(v,"#050607",.02,Qt,!0),r.line([[-.7,1.16],[-.7,.68],[.7,.68],[.7,1.16]],a,.01,Re),r.fill([[-.17,.665],[.17,.665],[.17,.7],[-.17,.7]],"#c9ced4"),r.fill([[-.26,.74],[.26,.74],[.26,.84],[-.26,.84]],"#f3f5f7"),oi(r,"BUS 717",0,.79,42,"#15171b"),r.line([[-.4,1.1],[.4,1.1]],"rgba(255,255,255,.0)",.01);let d="#ff1a14",_=t.tail;for(let g of[-1,1]){let y=(M,S,b,x,T,I)=>r.fill([[g*M,b],[g*S,b],[g*S,x],[g*M,x]],T,I);if(_!=="stav"&&y(.715,.95,.83,1.14,"#1a0304",re),_==="fyrkant"&&(r.line([[g*.735,.985],[g*.83,.985],[g*.83,1.115],[g*.735,1.115]],d,.02,Ht,!0),y(.758,.808,1.02,1.08,d,Ht)),_==="stack")for(let M=0;M<4;M++)y(.73,.835,.972+M*.042,1+M*.042,d,Ht);_==="list"&&(r.line([[g*.82,1.12],[g*.82,.975]],d,.022,Ht),r.line([[g*.82,1.12],[g*.74,1.12]],d,.018,Ht),r.line([[g*.765,1.075],[g*.765,.975]],d,.012,Ht))}if(_==="stav"){r.fill([[-.86,.98],[.86,.98],[.86,1.13],[-.86,1.13]],"#120204",re),r.line([[-.82,1.06],[.82,1.06]],d,.028,Ht);for(let g of[-1,1])r.line([[g*.82,1.1],[g*.82,.9]],d,.02,Ht)}e.fill([[-2.4,.86],[-2.14,.86],[-2.12,1.13],[-2.4,1.13]],"#1a0304",re),e.line([[-2.17,.98],[-2.16,1.11]],d,.016,Ht)}ai.VY={hel:[.62,.12,[0,.88,0],10.6],head:[1,.1,[2.1,.85,.25],4.6],tail:[-2.2,.1,[-2.1,.98,.1],5],hood:[.95,.36,[1.6,1.08,0],5],roof:[.72,.2,[-.35,1.68,0],6.6],wing:[-2.45,.16,[-1.7,1.72,0],6.6],wheels:[.2,.05,[1.4,.42,.85],2.9],sp_last:[.72,.22,[-.75,2,0],7.4],sp_bak:[-2.2,.14,[-2,.98,0],6],sp_front:[.95,.1,[2.2,.72,.1],5],sp_snorkel:[.55,.14,[.9,1.42,.5],6.2]};ai.LUCKVY={dorr:[.55,.12],motor:[.95,.42],bak:[-2.25,.16]};ai.kon=[2.62,.84,.6];var Nx=[-1.5,1.5],Ux=[.415,.415],Fx=[.49,.49],Ox=-2.8,Bx=2.8,kx=2,zx=1.12,Gx=[-2.36,-2.1,-1.5,-.8,-.3,.2,.8,1.5,1.98,2.2,2.3],Tf={y0:[.46,.42,.38,.37,.36,.36,.36,.38,.4,.43,.46],z0:[.74,.78,.78,.8,.8,.8,.8,.78,.76,.72,.68],y1:[.52,.5,.47,.44,.43,.43,.43,.47,.48,.5,.52],z1:[.9,.94,.96,.95,.945,.945,.945,.965,.94,.89,.82],y2:[.8,.8,.8,.79,.79,.79,.79,.8,.79,.78,.78],z2:[.935,.97,.995,.975,.965,.965,.97,1,.965,.915,.85],y3:[1.12,1.12,1.12,1.12,1.12,1.12,1.12,1.12,1.1,1.07,1.04],z3:[.935,.97,.985,.98,.975,.975,.98,.99,.95,.9,.84],y4:[1.215,1.215,1.215,1.215,1.215,1.215,1.215,1.21,1.175,1.14,1.11],z4:[.91,.945,.95,.95,.945,.94,.93,.92,.88,.835,.78],y5:[1.225,1.225,1.225,1.225,1.225,1.23,1.24,1.24,1.2,1.155,1.12],z5:[.6,.62,.64,.64,.64,.64,.64,.6,.58,.56,.5],y6:[1.225,1.225,1.225,1.225,1.23,1.245,1.265,1.265,1.225,1.175,1.135]},Fe={};for(let s in Tf)Fe[s]=Be(Gx,Tf[s]);var Uh=s=>yn([[Fe.y0(s),0],[Fe.y0(s),Fe.z0(s)*.6],[Fe.y0(s),Fe.z0(s)],[Fe.y1(s),Fe.z1(s)],[Fe.y2(s),Fe.z2(s)],[Fe.y3(s)-.1,Fe.z3(s)-.002],[Fe.y3(s),Fe.z3(s)+.01],[Fe.y3(s)+.014,Fe.z3(s)+.002],[Fe.y4(s)-.02,Fe.z4(s)+.012],[Fe.y4(s),Fe.z4(s)],[Fe.y4(s)+.008,Fe.z4(s)-.05],[Fe.y5(s),Fe.z5(s)],[Fe.y6(s),Fe.z5(s)*.45],[Fe.y6(s),0]],78),Vx=(s,t)=>Ui(Uh(s),t),Af=(s,t)=>Fi(Uh(s),t),Hx=()=>Wn(-2.36,2.3,176,14,Uh,(s,t)=>rn(s,-2.36,-1,t,.82,.045,.06,.008,0),(s,t)=>rn(s,2.3,1,t,.8,.085,.11,.05,-.04),78),Fh=[-.27,-.12,.2,.5,.68,.94,1.2,1.36],Wx=Be(Fh,[1.745,1.79,1.81,1.785,1.72,1.52,1.32,1.2]),wf=Be(Fh,[.875,.89,.9,.895,.885,.865,.84,.81]),Xx=Be(Fh,[.7,.725,.735,.73,.725,.72,.72,.72]),qx=s=>{let t=Af(s,Math.min(wf(s),.9))-.05,e=Wx(s),n=wf(s),i=Xx(s),r=Math.max(.02,e-t);return yn([[t,n+.015],[t+r*.2,n],[t+r*.5,n-(n-i)*.36],[t+r*.8,i+.05],[e-.06,i+.012],[e-.018,i-.05],[e-.003,i*.72],[e,i*.35],[e,0]],52)},Yx=()=>Wn(-.27,1.36,110,12,qx,(s,t)=>rn(s,-.27,-1,t,1.17,.05,.07,.012,.04),null,52),Zx={namn:"pickup",WX:Nx,WR:Ux,ARCH:Fx,X0:Ox,X1:Bx,Y1:kx,Z1:zx,DORR:null,huvPa:"motor",spegelPa:1,luckor:[{g:"dorr",typ:"sida",z:.705,p:[[1.1,.6],[1.15,.9],[1.15,1.26],[.94,1.52],[.66,1.7],[.36,1.755],[-.15,1.755],[-.205,1.6],[-.205,.54],[.96,.54]],nav:[1.12,.8,.92],vrid:(s,t,e)=>s.rotation.set(0,e*1.05*t,0)},{g:"motor",typ:"topp",lim:1,p:[[1.46,-.1],[1.46,.8],[1.86,.8],[2.1,.72],[2.25,.6],[2.285,.3],[2.29,-.1]],nav:[1.46,1.25,0],vrid:(s,t)=>s.rotation.set(0,0,1*t)},{g:"bak",typ:"bak",lim:-2.3,p:[[-.1,.725],[.735,.725],[.735,1.4],[-.1,1.4]],nav:[-2.36,.725,0],vrid:(s,t)=>s.rotation.set(0,0,1.5*t)}],txt:[.36,.8,.52,.18],emb:[-.62,1,.12,.045],hyttBak:-.272,fram:2.304,bak:-2.364,botten:.47,ler:1,kantY:.39,kupe:"if(abs(vP.z) < .815 && n.y > .3 && vP.y > 1.02 && (vP.x < 1.10 && vP.x > -.17 || vP.x < -.40 && vP.x > -2.30)) discard;",topY:Af,sideZ:Vx,bodyGeo:Hx,cabGeo:Yx},Jn=(s,t)=>it({color:s,roughness:t??.3,clearcoat:1}),Mo=-2.66,Ss=.47,Xn=(s,t,e,n,i,r)=>{let o=new j(new _e(n,n,t.distanceTo(e),r||12),i);return o.position.copy(t).add(e).multiplyScalar(.5),o.quaternion.setFromUnitVectors(P(0,1,0),e.clone().sub(t).normalize()),s.add(o),o},cn=(s,t,e,n)=>{let i=ie(1,s);return i.scale.set(t,e,n),i},bs=class extends ai{get F(){return Zx}arken(t,e){$x(t,e)}fixed(){let t=this.body,e=it({color:"#191b1f",roughness:.62,clearcoat:.15}),n=it({color:"#24272c",roughness:.7});for(let r of[-1,1]){let o=D(.12,.22,.2,.05,this.lack);o.rotation.y=r*.16;let a=D(.012,.18,.165,.02,X.krom);a.rotation.y=r*.16,this.pa("dorr",r).add(E(o,1.03,1.385,r*1.06),E(a,.963,1.385,r*1.06),Wt([P(1.1,1.26,r*.87),P(1.08,1.29,r*.94),P(1.05,1.33,r*1.01)],.026,e,10)),t.add(E(D(1.98,.035,.13,.014,e),-1.335,1.232,r*.885),E(D(1.94,.42,.03,.01,n),-1.35,1.02,r*.825),E(D(.78,.26,.2,.06,n),-1.5,.93,r*.74));for(let l of[-.6,-2.05]){let c=new j(new xe(.03,.008,8,18),X.krom);t.add(E(c,l,1.12,r*.8))}t.add(Wt([P(-.86,.4,r*.97),P(-.8,.385,r*1),P(.8,.385,r*1),P(.86,.4,r*.97)],.042,X.krom,40));for(let l of[-.3,.52])t.add(E(D(.26,.02,.1,.006,e),l,.43,r*1))}t.add(E(D(1.94,.03,1.66,.01,n),-1.35,.815,0),E(D(.03,.44,1.66,.01,n),-.395,1.02,0)),this.pa("bak").add(E(D(.03,.42,1.46,.01,n),-2.31,1.02,0),E(D(.07,.035,1.46,.014,e),-2.335,1.232,0));for(let r of[-1,1])t.add(E(D(.06,.42,.1,.01,n),-2.3,1.02,r*.78),E(D(.07,.035,.17,.014,e),-2.33,1.232,r*.815));for(let r=0;r<9;r++)t.add(E(D(1.88,.014,.05,.005,n),-1.35,.834,-.6+r*.15));let i=(r,o)=>{let a=[];for(let c=0;c<=12;c++){let h=-1+c/6;a.push(P(r-o*.16*Math.abs(h)**4,.6,h*.93))}let l=new j(new xn(new un(a),50,.105,14),X.krom);l.scale.y=1,t.add(l)};i(2.42,1),i(-2.44,-1),t.add(E(D(.08,.1,1.1,.03,e),2.44,.47,0),E(D(.14,.025,.62,.01,e),-2.46,.7,0)),t.add(E(D(.34,.06,.09,.02,e),-2.5,.41,0),E(ie(.036,X.krom),Mo,Ss,0)),Xn(t,P(Mo,.41,0),P(Mo,Ss,0),.018,X.krom);for(let r of[-.42,.42]){let o=new j(new xe(.045,.013,8,24),Jn("#d3201c"));o.rotation.y=Math.PI/2,t.add(E(o,2.54,.47,r))}}inside(){let t=this.inre=new ut,e=it({color:"#15171b",roughness:.8}),n=it({color:"#4a3a2c",roughness:.55,clearcoat:.2});this.body.add(t),t.add(E(D(1.3,.05,1.58,.02,e),.42,.56,0),E(D(.4,.3,1.56,.1,e),1.14,1.13,0),E(D(.05,.13,.22,.02,it({color:"#101a2a",roughness:.1,emissive:"#1c4f8a",emissiveIntensity:.5})),.935,1.2,0));for(let h of[-.4,.4]){let u=D(.15,.6,.58,.07,n),p=D(.1,.15,.28,.05,n);u.rotation.z=.12,p.rotation.z=.1,t.add(E(D(.5,.16,.6,.06,n),.4,.84,h),E(u,.13,1.14,h),E(p,.075,1.51,h))}let i=new ut,r=new j(new xe(.17,.018,10,32),X.svart);r.rotation.y=Math.PI/2,i.add(r,D(.03,.06,.32,.01,X.svart)),i.rotation.z=-.42,t.add(E(i,.88,1.24,-.4)),oe(t);let o=this.forare=new ut,a=Oi("#e6b48c","#8a5a2b","#b8452e",!1);a.position.set(.42,.59,-.4);let l=Ze([[0,.06],[.115,.045],[.128,0],[.128,-.01]].reverse(),Jn("#2f7d3a",.7),28);l.rotation.x=0;let c=D(.12,.015,.17,.007,Jn("#2f7d3a",.7));o.add(a,E(l,.315,1.565,-.4),E(c,.45,1.565,-.4)),t.add(o)}get motP(){return[1.86,.62,0,.9]}lampplats(){let t=[];for(let e of[-1,1])t.push(["ind",.16,.035,[3.2,.755,e*.64],[-1,0,0],.5,"#ff9a20"],["ind",.1,.045,[-3.2,.845,e*.84],[1,0,0],.5,"#ff9a20"],["rev",.1,.04,[-3.2,.785,e*.84],[1,0,0],.55,"#ffffff"],["dimF",.11,.06,[3.2,.6,e*.66],[-1,0,0],.6,"#fff0b0"]);return t.push(["dimR",.16,.035,[-3.2,.6,-.6],[1,0,0],.6,"#ff2a18"]),t}get spegelBlink(){return[1.1,1.385,1.1]}get skenF(){return[2.52,.95,.66]}get skenB(){return[-2.5,1.02,.84]}takPlats(t){return[.2,1.8]}vinge(t,e,n){let i=this.lv||(this.lv=new ut);i.parent||this.pa("bak").parent.add(i),i.clear();let r=this.c.sp_kapa==="kapa",o=r?1.79:1.225;if(t!=="ingen"){if(t==="lapp"){let a=ln(1.62,.24,.032,this.lack,.16,-.03);a.rotation.z=-.1,(r?this.parts:i).add(E(a,-2.36,o+.05,0));return}r||this.parts.add(E(D(.3,.05,1.84,.02,X.svart),-1.98,1.265,0)),Object.getPrototypeOf(ai.prototype).vinge.call(this,t,-.12,o-.8)}}avgas(t){super.avgas(t),this.pipes.position.set(-.16,-.09,.5),this.pipes.scale.setScalar(1)}huv(t){t!=="standard"&&Object.getPrototypeOf(ai.prototype).huv.call(this,t,.4,.565,.09)}egna(t,e,n){n("kjol",[t.sp_flak,t.sp_kapa,t.head==="offroad",t.color],()=>{let o=this.kjol;o.clear(),this.bM=null,t.sp_flak&&t.sp_flak!=="ingen"&&this["last_"+t.sp_flak](o,t.sp_kapa),t.sp_kapa==="kapa"&&this.kapa(o),t.sp_kapa==="bage"&&this.bagen(o),oe(o),this.glasas(o)}),this.slap||(this.slap=new ut,this.root.add(this.slap));let i=t.sp_slap&&t.sp_slap!=="ingen"?t.sp_slap:"";n("slap",[i,t.wheels,t.color],()=>{this.slap.clear(),this.slapSpin=[],i&&this.slapvagn(i,t)}),this.slap.position.set(Mo,Ss+Math.max(0,this.lift)*0,0),this.led=i?{h:-Mo,a:1.84}:null,this.mitt=i?[-1.72,1.64]:[0,1];let r=e.lights&&e.lights!=="av";this.bM&&(this.bM.emissiveIntensity=r?3:.12),this.sM&&(this.sM.emissiveIntensity=r?2.2:.15)}glasas(t){t.children.forEach(e=>{e.material&&e.material.transparent&&(e.renderOrder=4)})}get ruta2(){return this._r2||(this._r2=new be({color:"#0b141c",roughness:.03,clearcoat:1,transparent:!0,opacity:.45,envMapIntensity:1.4,depthWrite:!1}))}kapa(t){let e=this.lack,n=1.245;t.add(E(D(2.02,.09,1.72,.04,e),-1.345,1.765,0),E(D(2.02,.06,.05,.02,e),-1.345,n+.03,.875),E(D(2.02,.06,.05,.02,e),-1.345,n+.03,-.875));for(let o of[-1,1]){for(let[c,h]of[[-.385,.1],[-1.345,.06],[-2.305,.1]]){let u=D(h,.53,.045,.015,e);u.rotation.x=-o*.035,t.add(E(u,c,1.505,o*.855))}let a=D(1.86,.46,.012,.01,this.ruta2);a.rotation.x=-o*.035,t.add(E(a,-1.345,1.51,o*.857));let l=Wt([P(-2.25,1.83,o*.66),P(-2.15,1.86,o*.66),P(-.55,1.86,o*.66),P(-.45,1.83,o*.66)],.015,X.alu,40);t.add(l)}let r=D(.012,.46,1.58,.01,this.ruta2);t.add(E(r,-2.335,1.5,0),E(D(.05,.06,1.72,.02,e),-2.33,n+.03,0),E(D(.03,.035,.16,.01,X.krom),-2.36,n+.05,0));for(let o of[-.83,.83])t.add(E(D(.05,.5,.08,.02,e),-2.33,1.5,o))}bagen(t){let e=X.svart;for(let i of[-.52,-.66])t.add(Wt([P(i,1.24,-.86),P(i+.02,1.6,-.79),P(i+.03,1.8,-.7),P(i+.03,1.84,-.55),P(i+.03,1.84,.55),P(i+.03,1.8,.7),P(i+.02,1.6,.79),P(i,1.24,.86)],.034,e,70));for(let i of[-1,1])t.add(Wt([P(-.64,1.74,i*.74),P(-1,1.5,i*.82),P(-1.45,1.26,i*.87)],.028,e,24));let n=this.bM=new be({color:"#e9eef2",roughness:.12,clearcoat:1,emissive:"#fff4d8",emissiveIntensity:.12});for(let i of[-.36,.36])for(let r of[-.1,.1]){let o=new j(new _e(.085,.06,.1,28),e);o.rotation.z=-Math.PI/2,t.add(E(o,-.55,1.955,i+r));let a=cn(n,.02,.074,.074);t.add(E(a,-.5,1.955,i+r))}}last_timmer(t){let e=it({color:"#7a5230",roughness:.95}),n=sn(128,128),i=n.getContext("2d");i.fillStyle="#e3bd84",i.fillRect(0,0,128,128),i.strokeStyle="#b98a50",i.lineWidth=2;for(let c=8;c<62;c+=8)i.beginPath(),i.ellipse(64,64,c,c*.96,0,0,7),i.stroke();let r=new Qe(n);r.colorSpace=Ue;let o=it({map:r,roughness:.8}),a=0,l=(c,h,u)=>{let p=2.06+a%3*.1,f=-1.4-a%2*.07,m=new j(new _e(u,u*1.05,p,22,1,!0),e);m.rotation.z=Math.PI/2,t.add(E(m,f,c,h));for(let v of[-1,1]){let d=new j(new On(v<0?u*1.05:u,24),o);d.rotation.y=v*Math.PI/2,t.add(E(d,f+v*p/2,c,h))}a++};for(let c of[-.42,-.14,.14,.42])l(.975,c,.135);for(let c of[-.28,0,.28])l(1.215,c,.135);for(let c of[-.14,.14])l(1.45,c,.13);for(let c of[-.95,-1.85])t.add(Wt([P(c,1.2,-.8),P(c,1.36,-.44),P(c,1.59,-.17),P(c,1.6,.17),P(c,1.36,.44),P(c,1.2,.8)],.014,Jn("#f0720c",.6),40))}last_hund(t){let e=it({color:"#c07a3e",roughness:.85}),n=it({color:"#8a5428",roughness:.85}),i=it({color:"#f3e2cc",roughness:.85}),r=it({color:"#17110f",roughness:.2,clearcoat:1}),o=new ut,a=(c,h,u,p,f)=>{f&&(c.rotation.z=f),o.add(E(c,h,u,p))};a(cn(e,.2,.3,.17),0,.36,0,-.35),a(cn(i,.1,.2,.12),.13,.4,0,-.25),a(cn(e,.17,.15,.2),-.1,.14,0);for(let c of[-.09,.09])a(cn(e,.05,.22,.05),.17,.2,c),a(cn(i,.08,.04,.055),.2,.03,c),a(cn(e,.13,.055,.06),.04,.04,c*1.9);a(ie(.165,e),.12,.78,0),a(cn(i,.11,.075,.085),.26,.735,0),a(ie(.03,r,14,10),.365,.765,0);for(let c of[-1,1]){a(ie(.021,r,12,10),.255,.83,c*.065);let h=cn(n,.055,.14,.035);h.rotation.x=-c*.25,a(h,.07,.74,c*.165)}a(cn(it({color:"#e8607a",roughness:.5}),.05,.012,.035),.29,.672,0,-.5),o.add(Wt([P(-.2,.16,0),P(-.34,.26,.03),P(-.38,.42,.06)],.035,e,14));let l=new j(new xe(.12,.02,8,28),Jn("#d3201c"));l.rotation.x=Math.PI/2,l.rotation.y=.3,a(l,.06,.63,0),a(ie(.026,X.krom,12,10),.19,.585,0),o.position.set(-1.35,.83,.3),o.scale.setScalar(1.05),o.rotation.y=-.35,t.add(o)}last_surf(t,e){let n=sn(512,128),i=n.getContext("2d");i.fillStyle="#12a7a5",i.fillRect(0,0,512,128),i.fillStyle="#ffffff",i.fillRect(0,54,512,20),i.fillStyle="#ffc21e",i.fillRect(0,40,512,8),i.fillRect(0,80,512,8),i.fillStyle="#f4f6f8",i.fillRect(400,0,26,128);let r=new Qe(n);r.colorSpace=Ue;let o=it({map:r,roughness:.2,clearcoat:1}),a=new tn(1,60,24),l=a.attributes.position,c=a.attributes.uv;for(let p=0;p<l.count;p++){let f=l.getX(p),m=l.getY(p),v=l.getZ(p);l.setXYZ(p,f*1.25,m*.035+.1*Math.max(0,f)**3,v*.28*(1-.15*f)),c.setXY(p,f*.5+.5,v*.5+.5)}a.computeVertexNormals();let h=new ut;h.add(new j(a,o));for(let p of[-.1,0,.1])h.add(Ce([[-1.02,-.02],[-.86,-.02],[-1,-.15,-1.08,-.17]],p,.008,Jn("#0b5a59"),.003));h.position.set(-1.38,e==="kapa"?1.26:1.36,-.18),h.scale.setScalar(e==="kapa"?.74:1),h.rotation.set(.1,.16,.07),t.add(h);let u=h.clone();u.position.z+=.52,u.position.y-=.05,u.position.x-=.06,u.rotation.y=-.04,t.add(u)}last_cross(t,e){let n=new ut,i=Jn("#f0720c"),r=X.svart,o=.31,a=P(-.62,o,0),l=P(.66,o-.01,0);for(let[h,u]of[[a,.062],[l,.05]]){let p=new j(new xe(o-u,u,12,44),X.gummi);n.add(E(p,h.x,h.y,0));for(let m=0;m<24;m++){let v=m/24*6.283,d=D(.035,.025,u*1.5,.004,X.gummi);d.rotation.z=v+Math.PI/2,n.add(E(d,h.x+Math.cos(v)*o,h.y+Math.sin(v)*o,0))}let f=new j(new xe(o-u*2-.005,.012,8,36),X.alu);n.add(E(f,h.x,h.y,0));for(let m=0;m<9;m++){let v=m/9*Math.PI,d=o-u*2;Xn(n,P(h.x+Math.cos(v)*d,h.y+Math.sin(v)*d,0),P(h.x-Math.cos(v)*d,h.y-Math.sin(v)*d,0),.003,X.alu,6)}}n.add(E(D(.34,.26,.22,.05,it({color:"#5a626c",metalness:.8,roughness:.4})),0,.42,0),E(D(.16,.2,.16,.02,X.alu),.1,.62,0));for(let h=0;h<5;h++)n.add(E(D(.19,.01,.19,.003,r),.1,.56+h*.034,0));for(let h of[-.05,.05])Xn(n,P(-.62,o,h*1.6),P(-.12,.4,h),.022,X.alu),Xn(n,P(.66,o,h*1.8),P(.46,.95,h*1.5),.022,X.krom),Xn(n,P(-.15,.38,h),P(.44,.86,h*.5),.022,i),Xn(n,P(-.2,.72,h),P(.44,.86,h*.5),.018,i);n.add(Ce([[.4,.92],[.14,.95,-.02,.84],[-.1,.7,.16,.66],[.34,.66,.46,.76]],0,.24,i,.03),Ce([[.02,.86],[-.34,.88,-.62,.9],[-.64,.84,-.3,.78],[0,.76]],0,.17,r,.025),Ce([[-.46,.86],[-.7,.9,-1,1],[-.72,.82,-.46,.8]],0,.15,i,.012),Ce([[.4,.74],[.66,.78,1.04,.72],[.8,.84,.5,.84]],0,.13,i,.012));let c=Ce([[-.02,-.1],[.02,.1],[.03,.1],[0,-.1]],0,.2,Jn("#f4f6f8"),.01);c.rotation.z=.2,n.add(E(c,.56,.94,0)),Xn(n,P(.4,1.02,-.34),P(.4,1.02,.34),.014,r),Xn(n,P(.46,.95,0),P(.4,1.02,0),.02,r);for(let h of[-.3,.3])Xn(n,P(.4,1.02,h-.06),P(.4,1.02,h+.06),.021,i);n.add(Wt([P(.18,.54,.1),P(.24,.32,.14),P(-.08,.3,.15),P(-.4,.6,.13),P(-.62,.7,.12)],.028,X.krom,40)),n.position.set(-1.36,.83,0),n.scale.setScalar(e==="kapa"?.84:.98),n.rotation.x=.08,t.add(n),t.add(Wt([P(-.95,1.2,-.8),P(-1.02,1.55,0),P(-.95,1.2,.8)],.01,Jn("#ffc21e",.6),20))}last_gran(t,e){let n=new ut,i=[it({color:"#1f6b2c",roughness:.9,side:Ie}),it({color:"#2f8a3a",roughness:.9,side:Ie})],r=it({color:"#6b4226",roughness:.9});Xn(n,P(0,0,0),P(.4,0,0),.05,r);let o=9;for(let f=0;f<o;f++){let m=.28+f*.2,v=.5*(1-f/(o+.3))+.03,d=new gi(v,.4,28,3,!0),_=d.attributes.position;for(let y=0;y<_.count;y++){let M=Math.atan2(_.getZ(y),_.getX(y)),S=1+(Math.round(M/6.283*28)%2?.16:-.1)*(_.getY(y)<0?1:.3);_.setX(y,_.getX(y)*S),_.setZ(y,_.getZ(y)*S),_.setY(y,_.getY(y)-(Math.round(M/6.283*28)%2?.035:0))}d.computeVertexNormals();let g=new j(d,i[f%2]);g.rotation.z=-Math.PI/2,n.add(E(g,m+.12,0,0))}let a=["#e0261c","#1f5fd0","#ffc21e","#c23ad0"].map(f=>it({color:f,metalness:.4,roughness:.12,clearcoat:1})),l=new be({color:"#fff3c0",emissive:"#ffd860",emissiveIntensity:2.2});for(let f=0;f<44;f++){let m=f/44,v=f*2.4,d=.5*(1-m)+.05,_=.26+m*1.75;n.add(E(ie(f%2?.017:.042,f%2?l:a[(f>>1)%4],12,9),_,Math.cos(v)*d,Math.sin(v)*d))}let c=new an;for(let f=0;f<10;f++){let m=f/10*6.283,v=f%2?.06:.14;c[f?"lineTo":"moveTo"](Math.cos(m)*v,Math.sin(m)*v)}c.closePath();let h=new Pn(c,{depth:.03,bevelEnabled:!0,bevelSize:.01,bevelThickness:.015,bevelSegments:2}),u=new j(h,new be({color:"#ffc21e",metalness:.6,roughness:.2,emissive:"#ffb020",emissiveIntensity:.6}));n.add(E(u,2.26,0,0));let p=e==="kapa";n.position.set(-2.52,p?1.3:1.32,0),n.rotation.z=p?0:.2,n.scale.set(p?.86:1,p?.8:1,p?.9:1),t.add(n)}slapvagn(t,e){let n=this.slap,i=.34,r=-1.84,o=new ut,a=X.svart,l=it({color:"#8d97a3",metalness:.9,roughness:.38});n.add(o),o.add(E(D(.16,.07,.09,.02,a),-.02,.02,0));for(let p of[-1,1])Xn(o,P(-.06,0,p*.02),P(-.95,-.02,p*.52),.032,l);Xn(o,P(-.62,.02,0),P(-.62,-.24,0),.022,l);let c=new j(new xe(.055,.026,8,20),X.gummi);o.add(E(c,-.62,-.3,0));let h=it({color:"#191b1f",roughness:.6});for(let p of[-1,1]){let f=new _e(i+.075,i+.075,.27,32,1,!0,0,Math.PI),m=new j(f,it({color:"#191b1f",roughness:.6,side:Ie}));m.rotation.set(Math.PI/2,0,0),m.rotation.order="ZXY",m.rotation.set(Math.PI/2,Math.PI/2,0),m.position.set(r,i-Ss,p*.92),o.add(m);let v=yf[e.wheels],d=oe(gr(v==="terrang"?"vanliga":v,i,.2,v==="guld"?"#d9a637":"#c3c9d0",a)),_=new ut;_.add(d),_.position.set(r,i-Ss,p*.92),p<0&&(_.rotation.y=Math.PI),n.add(_),this.slapSpin.push([d,p])}Xn(o,P(r,i-Ss,-.85),P(r,i-Ss,.85),.035,a);let u=this.sM=new be({color:"#5a0c0a",emissive:"#ff1a10",emissiveIntensity:.15,roughness:.2,clearcoat:1});this[t==="bat"?"bat":"hast"](o,l,u),oe(o),this.glasas(o)}bat(t,e,n){for(let v of[-.5,.5])t.add(E(D(2.45,.07,.07,.015,e),-2.12,-.02,v));for(let v of[-1.05,-1.85,-2.75])t.add(E(D(.07,.06,1.05,.015,e),v,-.02,0));for(let v of[-.42,.42])t.add(E(D(.06,.06,.16,.015,n),-3.36,-.01,v));t.add(E(D(.05,.1,1.2,.015,X.svart),-3.33,-.02,0));let i=it({color:"#f2f4f6",roughness:.18,clearcoat:1}),r=Jn("#1f5fd0",.2),o=it({color:"#dfe4e8",roughness:.6,side:Ie}),a=[];for(let v=0;v<=50;v++)a.push(v/50);let l=v=>.8*Math.pow(Math.max(0,1-Math.pow(v,3.2)),.55),c=v=>Si(a,_=>{let g=Math.max(.004,l(_)-v),y=.1+.34*Math.pow(_,2.6)+v,M=.74+.1*_*_,S=-3.42+2.62*_+.1*_;return yn([[y,0],[y+.02,g*.45],[y+.14*(1-_*.3),g*.86],[y+(M-y)*.6,g*.97],[M,g]],20).map(b=>[b[0],b[1],S+(b[0]-y)*.35*_*_])},20),h=new j(c(0),i);h.material.side=Ie;let u=new j(c(.045),o);u.position.y=.012,t.add(h,u);let p=[];for(let v of[-1,1]){let d=[];for(let g=0;g<=40;g++){let y=g/40,M=.74+.1*y*y,S=.1+.34*Math.pow(y,2.6);d.push(P(-3.42+2.72*y+(M-S)*.35*y*y,M,v*Math.max(.004,l(y))))}t.add(new j(new xn(new un(d),90,.028,10),r));let _=d.map((g,y)=>{let M=y/40;return P(g.x-.02*M,g.y-.15,g.z+v*.004*(1-M))});t.add(new j(new xn(new un(_.slice(0,36)),80,.022,8),r))}t.add(E(D(.05,.58,1.52,.02,i),-3.4,.44,0),E(D(2,.04,1.3,.02,o),-2.45,.3,0),E(D(.95,.05,.95,.03,i),-1.32,.77,0));for(let v of[-.32,.32]){let d=it({color:"#1f5fd0",roughness:.6}),_=D(.1,.36,.42,.04,d);_.rotation.z=.12,t.add(E(D(.4,.14,.42,.05,d),-2.3,.52,v),E(_,-2.5,.7,v))}t.add(E(D(.4,.16,1.36,.05,it({color:"#1f5fd0",roughness:.6})),-3.1,.5,0));let f=D(.012,.3,1.15,.02,this.ruta2);f.rotation.z=.55,t.add(E(f,-1.78,.94,0)),t.add(Wt([P(-1.7,.8,-.6),P(-1.86,1.08,-.57),P(-1.86,1.09,.57),P(-1.7,.8,.6)],.014,X.krom,40));let m=new j(new xe(.13,.014,8,28),X.svart);m.rotation.y=Math.PI/2,m.rotation.order="ZYX",m.rotation.z=-.35,t.add(E(m,-1.98,.8,-.32)),t.add(Wt([P(-.98,.86,-.3),P(-.9,.98,-.24),P(-.76,1,0),P(-.9,.98,.24),P(-.98,.86,.3)],.014,X.krom,40)),t.add(E(D(.3,.36,.34,.09,X.svart),-3.62,.92,0),E(D(.305,.05,.345,.02,Jn("#d3201c")),-3.62,.86,0),E(D(.14,.6,.14,.04,X.svart),-3.58,.5,0),E(D(.3,.1,.07,.03,X.svart),-3.6,.19,0));for(let v=0;v<3;v++){let d=cn(X.alu,.02,.1,.04);d.rotation.x=v/3*6.283,d.position.set(-3.77,.19+Math.cos(v/3*6.283)*.07,Math.sin(v/3*6.283)*.07),t.add(d)}for(let v of[-1.5,-2.9])t.add(Wt([P(v,.02,-.84),P(v,.5,-.86),P(v,.84,-.76),P(v,.86,0),P(v,.84,.76),P(v,.5,.86),P(v,.02,.84)],.011,Jn("#f0720c",.6),50))}hast(t,e,n){let i=it({color:"#f2f4f6",roughness:.2,clearcoat:1}),r=-3.3,o=-.86,a=-.06,l=1.62,c=o-r,h=(r+o)/2,u=X.svart,p=.82;t.add(E(D(c,.08,1.66,.02,e),h,a,0),E(D(c+.02,.16,1.7,.07,i),h,l,0));for(let g of[-1,1]){let y=(S,b,x,T,I)=>t.add(E(D(b-S,T-x,.05,.012,I||i),(S+b)/2,(x+T)/2,g*p));y(r,o,0,.92),y(r,o,1.4,1.58),y(r,r+.14,.9,1.42),y(o-.14,o,.9,1.42),y(-2.36,-2.16,.9,1.42),t.add(E(D(c+.01,.16,.06,.012,this.lack),h,.64,g*(p+.004)));let M=D(c-.2,.5,.012,.02,this.ruta2);t.add(E(M,h,1.16,g*(p-.005))),t.add(E(D(.1,.03,.02,.008,X.krom),-1.2,.8,g*(p+.035)))}t.add(E(D(.05,1,1.6,.015,i),o,.46,0),E(D(.05,.22,1.6,.015,i),o,1.48,0),E(D(.012,.46,1.5,.01,this.ruta2),o+.01,1.17,0));for(let g of[-.78,.78])t.add(E(D(.05,.5,.09,.02,i),o,1.17,g));let f=D(.05,1.02,1.54,.02,it({color:"#c9ced4",roughness:.5,metalness:.3}));t.add(E(f,r-.01,.47,0));for(let g=0;g<6;g++)t.add(E(D(.02,.025,1.4,.008,u),r-.045,.1+g*.14,0));for(let g of[-.79,.79])t.add(E(D(.06,.6,.09,.02,i),r,1.26,g),E(D(.03,.16,.1,.02,n),r-.04,.24,g*.97));t.add(E(D(.05,.1,1.7,.02,u),r-.02,-.04,0));let m=it({color:"#7d4a24",roughness:.7}),v=it({color:"#2a1a12",roughness:.9}),d=it({color:"#f3ece2",roughness:.8}),_=(g,y,M)=>{let S=new ut,b=(x,T,I,R,U)=>{U&&(x.rotation.z=U),S.add(E(x,T,I,R||0))};b(cn(M,.62,.3,.25),-.55,.72,0),b(cn(M,.17,.4,.13),.02,.98,0,-.55),b(cn(M,.24,.12,.1),.3,1.24,0,-.42),b(cn(M,.1,.085,.085),.45,1.16,0,-.3),b(cn(d,.13,.03,.045),.33,1.325,0,-.45);for(let x of[-1,1]){b(ie(.02,X.krom,10,8),.28,1.305,x*.088),b(ie(.019,u,10,8),.283,1.305,x*.092);let T=new j(new gi(.035,.12,12),M);T.rotation.x=x*.2,b(T,.14,1.4,x*.055),b(ie(.012,u,8,6),.53,1.16,x*.035)}for(let x=0;x<7;x++)b(cn(v,.07,.09,.03),.11-x*.055,1.34-x*.085,0,-.5);for(let x of[-.95,-.18])for(let T of[-1,1])b(cn(M,.06,.32,.06),x,.3,T*.13);S.position.set(g,.02,y),S.scale.setScalar(.93),t.add(S)};_(-1.62,-.38,m),_(-1.7,.38,it({color:"#c9b39a",roughness:.7}))}lyktor(t,e){let n=this.framl;this.lyktM=this.xM=null;let i=()=>new be({color:"#e9eef2",roughness:.12,metalness:.1,clearcoat:1,emissive:"#fff4d8",emissiveIntensity:.05}),r=(a,l,c,h,u,p)=>{let f=new ut,m=new j(new xe(h,h*(p==="retro"?.2:.13),14,44),p==="svart"?X.svart:X.krom),v=ie(1,u,32,18),d=new j(new _e(h*1.06,h*.8,h*1.1,36),X.svart);v.scale.set(h*.95,h*.95,h*.34),d.rotation.x=Math.PI/2,d.position.z=-h*.55,f.add(m,v,d),f.position.set(a,l,c),f.rotation.y=Math.PI/2,n.add(f)},o=(a,l)=>this.hit([3.2,a,l],[-1,0,0]).x;if(t==="rund"){this.lyktM=i();for(let a of[-1,1])r(o(.95,a*.66)+.015,.95,a*.66,.125,this.lyktM)}if(t==="retro"){this.lyktM=i();for(let a of[-1,1]){r(o(.96,a*.65)+.02,.96,a*.65,.145,this.lyktM,"retro");let l=D(.1,.03,.3,.012,X.krom);n.add(E(l,o(1.09,a*.62)+.03,1.115,a*.63))}n.add(E(D(.05,.035,.9,.012,X.krom),2.445,1.04,0),E(D(.05,.035,.9,.012,X.krom),2.445,.87,0))}if(t==="offroad"){let a=this.xM=i();n.add(Wt([P(2.42,.74,-.6),P(2.54,.76,-.5),P(2.57,.76,0),P(2.54,.76,.5),P(2.42,.74,.6)],.02,X.svart,30));for(let l of[-.39,-.13,.13,.39])r(2.6,.86,l,.085,a,"svart")}}};function $x(s,t){let e=s.side,n=s.top,i=s.front,r=s.rear,o="#070b10",a="rgba(0,0,0,.92)",l="#15171a";Bi(s,t.livery,{tx:.36,ty:.8,px:96,by:.95,hx:1.86,hfl:.28,fl:[1,.24,1,.36]}),e.fill([[-2.8,0],[2.8,0],[2.8,.53],[2.05,.53],[1.9,.5],[-1.9,.5],[-2.05,.53],[-2.8,.53]],l,Qt);let c=[[1.16,1.275],[.92,1.5,.66,1.665],[.54,1.705,.36,1.71],[-.06,1.7],[-.13,1.69,-.13,1.62],[-.13,1.275]];e.fill(c,o,Ye),e.line(c,"#050607",.03,Qt,!0),e.line([[-.13,1.262],[1.17,1.262]],"#c9ced4",.012),e.fill([[.8,1.28],[.83,1.28],[.83,1.6],[.8,1.62]],"#0a0b0d",Qt),e.line([[1.14,1.25],[1.16,.9,1.02,.58],[.98,.53,.9,.53],[-.1,.53],[-.2,.53,-.2,.62],[-.2,1.25]],a,.012,Re),e.line([[-.09,1.075],[.12,1.077]],"rgba(0,0,0,.7)",.044,Qt),e.line([[-.085,1.079],[.115,1.081]],"#c9ced4",.015),e.fill([[-.345,.48],[-.315,.48],[-.315,1.24],[-.345,1.24]],"#030404",Qt),e.line([[1.98,1.13],[2.03,.85,2,.55]],a,.009,Re),e.line([[-2.2,1],[-2.22,.75,-2.2,.56]],a,.009,Re);{let[d,_]=e.map(-2.08,1.02);e.g.strokeStyle=a,e.k.strokeStyle=Re,[e.g,e.k].forEach(g=>{g.lineWidth=3,g.beginPath(),g.arc(d,_,30,0,7),g.stroke()})}e.line([[-2.4,.665],[-1.98,.665]],"rgba(0,0,0,.25)",.008),e.line([[-.93,.665],[.95,.665]],"rgba(0,0,0,.25)",.008);{let[d,_]=ki[t.engine],[g,y]=e.map(-.62,1);e.g.fillStyle="#f4f6f8",e.g.beginPath(),e.g.roundRect(g-40,y-16,80,32,8),e.g.fill(),oi(e,d,-.62,.998,28,_)}let h=[[1.335,-.74],[1.4,0,1.335,.74],[1.05,.73,.74,.655],[.78,0,.74,-.655],[1.05,-.73,1.335,-.74]];n.fill(h,o,Ye),n.line(h,"#050607",.035,Qt,!0);for(let d of[-1,1])n.line([[1.46,d*.82],[1.86,d*.82,2.16,d*.74],[2.3,d*.64,2.33,0]],a,.012,Re),n.line([[1.5,d*.4],[1.9,d*.42,2.28,d*.36]],"rgba(0,0,0,.35)",.01);n.fill([[1.4,-.62],[1.45,0,1.4,.62],[1.48,.62],[1.53,0,1.48,-.62]],"#0a0b0d",Qt),i.fill([[-1.12,0],[1.12,0],[1.12,.7],[-1.12,.7]],l,Qt),i.fill([[-.8,.805],[.8,.805],[.8,1.085],[-.8,1.085]],"#0a0c0f",re),i.line([[-.8,.805],[.8,.805],[.8,1.085],[-.8,1.085]],"#c9ced4",.014,null,!0);for(let d=0;d<5;d++)i.line([[-.46,.845+d*.052],[.46,.845+d*.052]],"#39414b",.016);let u=t.head,p="#fffaf0";for(let d of[-1,1]){let _=(y,M,S,b,x,T)=>i.fill([[d*y,S],[d*M,S],[d*M,b],[d*y,b]],x,T),g=(y,M,S,b)=>{_(y,M,S,b,"#e2e7ec",re),_(y+.02,M-.02,S+.02,b-.02,p,Ht);for(let x=1;x<4;x++)i.line([[d*(y+(M-y)*x/4),S+.02],[d*(y+(M-y)*x/4),b-.02]],"rgba(90,100,112,.55)",.006)};(u==="fyrkant"||u==="offroad")&&g(.52,.775,.83,1.06),u==="kvadrat"&&(g(.53,.775,.83,.935),g(.53,.775,.955,1.06))}let f=[[-.62,1.3],[.62,1.3],[.56,1.68],[-.56,1.68]];r.fill([[-.8,1.255],[.8,1.255],[.64,1.73],[-.64,1.73]],"#07080a",re),r.fill(f,o,Ye),r.line(f,"#050607",.02,Qt,!0),r.fill([[-1.12,0],[1.12,0],[1.12,.7],[-1.12,.7]],l,Qt),r.line([[-.74,1.2],[-.74,.72],[.74,.72],[.74,1.2]],a,.012,Re),r.fill([[-.13,1.1],[.13,1.1],[.13,1.16],[-.13,1.16]],"#0a0b0d",Qt),r.line([[-.1,1.13],[.1,1.13]],"#c9ced4",.014),r.line([[-.66,1.03],[.66,1.03]],"rgba(0,0,0,.28)",.01),r.line([[-.66,.8],[.66,.8]],"rgba(0,0,0,.28)",.01),r.fill([[-.26,.85],[.26,.85],[.26,.95],[-.26,.95]],"#f3f5f7"),oi(r,"BUS 727",0,.9,42,"#15171b");let m="#ff1a14",v=t.tail;for(let d of[-1,1]){let _=(y,M,S,b,x,T)=>r.fill([[d*y,S],[d*M,S],[d*M,b],[d*y,b]],x,T),g=(y,M)=>{let[S,b]=r.map(d*.835,y);[[M,m,Ht],[M*.62,"#2a0305",re],[M*.3,m,Ht]].forEach(([x,T,I])=>{r.g.fillStyle=T,r.k.fillStyle=I,[r.g,r.k].forEach(R=>{R.beginPath(),R.arc(S,b,x,0,7),R.fill()})})};if(_(.76,1,.75,1.18,"#1a0304",re),v==="fyrkant"&&(r.line([[d*.785,.9],[d*.885,.9],[d*.885,1.155],[d*.785,1.155]],m,.02,Ht,!0),_(.81,.86,.95,1.1,m,Ht)),v==="stack")for(let y=0;y<6;y++)_(.785,.89,.895+y*.045,.925+y*.045,m,Ht);v==="rund"&&g(1.03,27),v==="dubbel"&&(g(1.095,21),g(.965,21))}e.fill([[-2.55,.77],[-2.3,.77],[-2.3,1.17],[-2.55,1.17]],"#1a0304",re),e.line([[-2.335,.92],[-2.335,1.14]],m,.016,Ht)}bs.VY={hel:[.62,.12,[0,.88,0],11],head:[1,.1,[2.1,.92,.25],4.8],tail:[-2.2,.14,[-2.2,.98,.1],5],hood:[.95,.34,[1.75,1.18,0],5],roof:[.72,.18,[.1,1.72,0],5.8],wing:[-2.45,.18,[-1.8,1.45,0],7],wheels:[.2,.05,[1.5,.43,.85],3],sp_flak:[.85,.3,[-1.2,1.32,0],6.8],sp_kapa:[-2.55,.18,[-1.1,1.4,0],7.2],sp_slap:[.45,.12,[-2.9,.85,0],13.2]};bs.LUCKVY={dorr:[.55,.12],motor:[.95,.4],bak:[-2.25,.22]};bs.kon=[2.66,.93,.64];var Ef=[-1.684,1.684],Rf=[.375,.36],Jx=-2.6,Kx=3,jx=1.75,Qx=1.08,Oh=.95,kh=[-2.12,-1.9,-1.3,-.6,-.1,.35,.72,1.1,1.684,2.2,2.5,2.62],tv=Be(kh,[.27,.21,.13,.11,.11,.11,.12,.145,.225,.255,.245,.245]),ev=Be(kh,[.4,.46,.54,.625,.66,.665,.65,.615,.535,.43,.36,.33]),nv=Be(kh,[.075,.11,.22,.33,.35,.345,.31,.265,.185,.13,.105,.095]),zh=s=>{let t=tv(s),e=ev(s),n=nv(s),i=e-t;return yn([[t,0],[t,n*.55],[t+i*.04,n*.86],[t+i*.26,n*.98],[t+i*.55,n],[t+i*.8,n*.96],[e-i*.03,n*.8],[e,n*.5],[e,0]],40)},Bl=[-1.72,-1.3,-.8,-.3,.1,.4],iv=Be(Bl,[.21,.37,.57,.69,.73,.73]),sv=Be(Bl,[.37,.45,.53,.572,.585,.58]),rv=Be(Bl,[.15,.13,.12,.13,.15,.2]),ov=Be(Bl,[.02,.06,.13,.18,.19,.14]),Gh=s=>{let t=iv(s),e=sv(s),n=rv(s),i=ov(s),r=e-n;return yn([[n,0],[n,(t-i)*.7],[n,t-i],[n+r*.22,t-i*.92],[n+r*.46,t-i*.25],[n+r*.66,t],[e-r*.14,t],[e-r*.01,t-.045],[e+.004,t-.16],[e+.012,.2],[e,0]],56)},av=(s,t)=>Math.max(s>-2.12&&s<2.62?Ui(zh(s),t):0,s>-1.72&&s<.42?Ui(Gh(s),t):0),Ol=(s,t)=>Math.max(Fi(zh(s),t),s>-1.72&&s<.42?Fi(Gh(s),t):0),lv=()=>Il([Wn(-2.12,2.62,150,12,zh,(s,t)=>rn(s,-2.12,-1,t,.34,.04,.12,.01,0),(s,t)=>rn(s,2.62,1,t,.285,.1,.3,.02,0),40),Wn(-1.72,.4,70,10,Gh,(s,t)=>rn(s,-1.72,-1,t,.26,.06,.2,.01,0),(s,t)=>rn(s,.4,1,t,.4,.045,.1,.015,.1),56)]),kl=[-1.98,-1.6,-1.2,-.8,-.5,-.36],cv=Be(kl,[.5,.6,.73,.875,.975,1]),hv=Be(kl,[.34,.38,.42,.46,.48,.5]),uv=Be(kl,[.09,.16,.24,.3,.3,.26]),dv=Be(kl,[.04,.055,.075,.1,.115,.115]),fv=s=>{let t=hv(s),e=cv(s),n=e-t,i=uv(s),r=dv(s);return yn([[t,i],[t+n*.22,i*.93],[t+n*.46,(i+r)*.47],[t+n*.68,r*1.05],[t+n*.88,r],[e-n*.015,r*.72],[e,r*.3],[e,0]],40)},pv=()=>Wn(-1.98,-.36,80,10,fv,(s,t)=>rn(s,-1.98,-1,t,.42,.05,.2,.01,0),(s,t)=>rn(s,-.36,1,t,.78,.035,.07,.005,0),40),Bh={namn:"formel",fri:!0,alt:Oh,WX:Ef,WR:Rf,ARCH:[.1,.1],X0:Jx,X1:Kx,Y1:jx,Z1:Qx,DORR:null,txt:[-.34,.38,.68,.2],emb:[-.98,.7,.14,.05],hyttBak:-99,fram:2.625,bak:-2.125,botten:.165,ler:.48,lerZ:.07,kantY:.13,kupe:"if(vP.x > -.30 && vP.x < .60 && abs(vP.z) < .245 - max(0., vP.x - .30) * .42 && n.y > .3 && vP.y > .50) discard;",topY:Ol,sideZ:av,bodyGeo:lv,cabGeo:pv},Fl=(s,t)=>it({color:s,roughness:t??.25,clearcoat:1}),mv={mjuk:"#e8302a",medium:"#f5c02e",hard:"#f4f6f8",regn:"#2f8fe8"},xr=(s,t,e,n,i,r)=>{let o=new j(new _e(n,n,t.distanceTo(e),10),i);return o.position.copy(t).add(e).multiplyScalar(.5),o.quaternion.setFromUnitVectors(P(0,1,0),e.clone().sub(t).normalize()),r&&(o.scale.x=r),s.add(o),o},Ts=class extends Hn{constructor(t){super(t),this.neon.forEach(e=>{e.position.x=-.36,e.position.y=.07}),this.taket.position.set(-.7,.912,0),this.taket.scale.setScalar(.62),this.mitt=[.15,1.12],this.bakl=new ut,this.body.add(this.bakl)}get F(){return Bh}get metall(){return .2}get hjulM(){return[[.785,.37],[.8,.29]]}arken(t,e){gv(t,e)}set(t,e){this.farg2(t),super.set(t,e),this.mitt=[.15,1.12],this.forare.visible=!0,t.head==="ingen"&&this.fram.forEach(i=>{i.visible=!1});let n=e&&e.lights&&e.lights!=="av";this.bakM.emissiveIntensity=n?3.2:.35}farg2(t){if(t.sp_monster&&t.sp_monster!=="ingen")this.lack2.color.set(t.sp_farg2||"#f4f6f8"),this.lack2.metalness=.08;else{this.lacks.indexOf(this.lack2)<0&&this.lacks.push(this.lack2);return}let e=this.lacks.indexOf(this.lack2);e>=0&&this.lacks.splice(e,1)}fixed(){let t=this.body,e=X.kol,n=X.svart,i=this.lack2=it({color:"#d3201c",metalness:.2,roughness:.3,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.15});this.bakM=new be({color:"#8a120c",roughness:.25,clearcoat:1,emissive:"#ff1a10",emissiveIntensity:.35}),t.add(_r([[.62,.3],[.55,.62,.36,.78],[-1.02,.79],[-1.14,.76,-1.18,.56],[-1.95,.46],[-1.95,-.46],[-1.18,-.56],[-1.14,-.76,-1.02,-.79],[.36,-.78],[.55,-.62,.62,-.3]],.075,.022,e),E(D(2.5,.016,.28,.006,it({color:"#b98a52",roughness:.8})),-.55,.066,0));for(let u of[-1,1]){t.add(Ce([[.4,.09],[-.95,.09],[-.98,.135],[-.55,.15],[.2,.165],[.4,.2]],u*.782,.01,e,.002));for(let _=0;_<4;_++){let g=Ce([[.62,.1],[.46,.1],[.42,.4-_*.05],[.52,.38-_*.05]],0,.008,e,.002),y=new ut;y.add(g),y.rotation.y=-u*.22,t.add(E(y,.06,0,u*(.4+_*.09)))}let p=D(.02,.2,.34,.07,X.inre),f=D(.03,.225,.37,.085,this.lack);t.add(E(f,.446,.465,u*.515),E(p,.456,.465,u*.515));for(let _=0;_<3;_++)t.add(E(D(.012,.008,.31,.003,n),.468,.41+_*.055,u*.515));let m=ie(1,this.lack,24,16);m.scale.set(.075,.042,.1);let v=ie(1,X.krom,20,12);v.scale.set(.01,.034,.085),t.add(E(m,.58,.765,u*.6),E(v,.511,.765,u*.6)),xr(t,P(.56,.6,u*.3),P(.57,.745,u*.55),.01,n,1.8),xr(t,P(.42,.57,u*.56),P(.55,.735,u*.6),.009,n,1.8),t.add(Ce([[2.74,.075],[2.74,.15],[2.62,.27,2.4,.3],[2.24,.3],[2.24,.09],[2.36,.075]],u*.93,.016,i,.004),Ce([[2.62,.13],[2.4,.13],[2.38,.32],[2.6,.3]],u*.085,.014,n));let d=ln(.1,.46,.012,e,.1,0);t.add(E(d,2.48,.078,u*.965));for(let _ of[.12,.28,.44])t.add(Ce([[-1.86,.08],[-2.26,.2],[-2.26,.3],[-2.05,.26],[-1.86,.15]],u*_,.01,e,.002))}let r=_r([[-1.9,-.47],[-2.27,-.47],[-2.27,.47],[-1.9,.47]],0,.012,e),o=new ut;o.add(r),o.position.set(-1.9,.095,0),r.position.x=1.9,o.rotation.z=-.42,t.add(o,E(D(.035,.045,.98,.012,n),-2.255,.265,0));let a=(u,p,f,m,v,d)=>{let _=ln(f,m,.022,v,.12,-.05);_.rotation.z=-d,t.add(E(_,u,p,0))};a(2.6,.115,1.84,.24,e,.04),a(2.44,.15,1.84,.16,i,.2);for(let u of[-1,1])for(let[p,f,m,v]of[[2.345,.195,e,.34],[2.275,.24,this.lack,.44]]){let d=ln(.76,.11,.016,m,.12,0);d.rotation.z=-v,t.add(E(d,p,f,u*.54))}let l=it({color:"#1a1c20",roughness:.35,metalness:.3,clearcoat:.6});for(let u of[-1,1])t.add(Wt([P(.47,.905,0),P(.43,.915,u*.1),P(.28,.925,u*.215),P(.02,.915,u*.262),P(-.22,.875,u*.262),P(-.36,.79,u*.25),P(-.42,.66,u*.24)],.027,l,50));t.add(Wt([P(.7,.63,0),P(.62,.74,0),P(.53,.85,0),P(.45,.912,0)],.021,l,20));for(let u of[-1,1]){let p=[];for(let f of[-.3,-.15,0,.15,.3,.42,.52,.585]){let m=.245-Math.max(0,f-.3)*.42;p.push(P(f,Ol(f,m)+.004,u*m))}p.push(P(.605,Ol(.605,0)+.004,0)),t.add(Wt(p,.02,n,50)),t.add(E(D(.42,.1,.07,.03,it({color:"#22252a",roughness:.85})),-.09,.655,u*.215))}let c=ie(1,X.inre,28,18);c.scale.set(.016,.066,.082);let h=new j(new xe(.082,.011,10,40),e);h.rotation.y=Math.PI/2,h.scale.set(1,.82,1),t.add(E(c,-.322,.905,0),E(h,-.318,.905,0)),t.add(E(D(.012,.13,.012,.003,n),-.312,.905,0)),t.add(Ce([[-.92,.8],[-1.05,.84,-1.3,.84],[-1.88,.8],[-2,.6],[-1.96,.48],[-1.5,.58]],0,.014,i,.004));for(let u of[-1,1])t.add(E(D(.3,.05,.012,.02,X.inre),-1.48,.515,u*.165))}inside(){let t=this.inre=new ut,e=it({color:"#17191d",roughness:.8});this.body.add(t),t.add(E(D(.95,.03,.56,.01,e),.12,.2,0));let n=D(.12,.56,.4,.05,e);n.rotation.z=.42,t.add(E(n,-.16,.45,0));let i=new ut;i.add(D(.035,.12,.24,.03,X.svart),E(D(.012,.055,.1,.008,it({color:"#101a2a",emissive:"#39d0ff",emissiveIntensity:.8,roughness:.2})),-.022,.012,0));for(let[v,d,_]of[[-.03,.07,"#e8302a"],[-.03,-.07,"#43d05a"],[.03,.085,"#f5c02e"],[.03,-.085,"#2f8fe8"]])i.add(E(ie(.01,Fl(_),10,8),-.022,v,d));i.rotation.z=-.35,t.add(E(i,.4,.64,0)),oe(t);let r=this.forare=new ut;this.hj=Fl("#f5c02e",.16),this.hj2=Fl("#e8473c",.16);let o=it({color:"#e9edf1",roughness:.75}),a=it({color:"#20242a",roughness:.7}),l=ie(1,o);l.scale.set(.15,.18,.205),r.add(E(l,-.06,.56,0));for(let v of[-1,1])r.add(Wt([P(-.04,.62,v*.17),P(.16,.55,v*.2),P(.36,.64,v*.12)],.042,o,14),E(ie(.038,a,14,10),.385,.645,v*.115));let c=ie(.135,this.hj,40,28);c.scale.set(1.06,1.05,.95);let h=ie(1,this.hj,24,16);h.scale.set(.07,.06,.082);let u=new j(new tn(.1395,36,12,Math.PI-1.25,2.5,1.18,.5),it({color:"#0b0e14",roughness:.04,clearcoat:1,metalness:.3}));u.scale.set(1.06,1.05,.95);let p=new j(new tn(.1368,40,8,0,6.283,.52,.2),this.hj2);p.scale.set(1.06,1.05,.95);let f=new j(new tn(.1368,24,8,0,6.283,0,.22),this.hj2);f.scale.copy(p.scale);let m=new ut;m.add(c,E(h,.066,-.07,0),u,p,f),m.position.set(0,.805,0),m.rotation.z=-.06,r.add(m),oe(r),t.add(r)}lampplats(){let t=[];for(let e of[-1,1])t.push(["ind",.022,.07,[2.752,.115,e*.93],[-1,0,0],.45,"#ff9a20"],["ind",.09,.03,[-2.278,.265,e*.43],[1,0,0],.45,"#ff9a20"],["rev",.09,.03,[-2.278,.265,e*.27],[1,0,0],.5,"#ffffff"],["dimF",.08,.022,[2.728,.12,e*.52],[-1,0,0],.5,"#fff0b0"]);return t.push(["dimR",.2,.03,[-2.278,.265,0],[1,0,0],.55,"#ff2a18"]),t}hit(t,e){return Math.abs(t[0])>2.2?P(...t):super.hit(t,e)}get spegelBlink(){return[.6,.765,.7]}get skenF(){return[2.42,.345,.16]}get skenB(){return[-2.27,.36,.1]}hjulhus(){this.arch.clear(),this.U.uA0.value.set(-1.684,-9,.01),this.U.uA1.value.set(1.684,-9,.01)}fjadring(t){let e=this.susp,n=it({color:"#1b1d21",roughness:.4,metalness:.2,clearcoat:.5}),i=this.lift,r=it({color:"#f28a1e",roughness:.3,metalness:.4,clearcoat:1});Ef.forEach((o,a)=>{let l=a?[.485,.175]:[.45,.15],c=a?[.27,.165]:[.25,.16],h=a?.67:.62,u=a?.24:.3;for(let p of[-1,1]){for(let m of[-1,1])xr(e,P(o+m*u,l[0]+i,p*l[1]),P(o,t[a]+.11,p*h),.013,n,1.7),xr(e,P(o+m*u,c[0]+i,p*c[1]),P(o,t[a]-.12,p*h),.013,n,1.7);xr(e,P(o+(a?.05:.12),l[0]+i+.015,p*l[1]),P(o,t[a]-.1,p*(h-.03)),.011,n),xr(e,P(o-(a?.14:.2),(a?.4:.33)+i,p*.17),P(o-.12,t[a]+.02,p*h),.009,X.alu);let f=new j(new _e(t[a]*.5,t[a]*.46,.13,32),X.kol);if(f.rotation.x=p*Math.PI/2,e.add(E(f,o,t[a],p*(h+.03))),i>.05){let m=P(o+.02,l[0]+i+.02,p*(l[1]+.06)),v=P(o+.02,t[a]-.06,p*(h-.1)),d=[],_=v.clone().sub(m),g=P(1,0,0),y=_.clone().normalize().cross(g);for(let M=0;M<=110;M++){let S=M/110*6.283*8;d.push(m.clone().addScaledVector(_,M/110).addScaledVector(g,Math.cos(S)*.038).addScaledVector(y,Math.sin(S)*.038))}e.add(new j(new xn(new un(d),170,.01,6),r))}}})}egna(t,e,n){n("hjalm",t.sp_hjalm,()=>{let i=t.sp_hjalm||"#f5c02e";this.hj.color.set(i),this.hj2.color.set(i==="#e8473c"?"#2f6fd6":"#e8473c")}),n("dack",[this.key.hjul,t.sp_dack],()=>{let i=t.sp_dack||"mjuk",r=it({color:mv[i],roughness:.7}),o=it({color:"#3a3e45",roughness:.9});this.spin.forEach(([a],l)=>{let c=l>>1,h=JSON.parse(this.key.hjul)[1]*Rf[c],u=this.hjulM[c][1]/2;a.children.filter(m=>m.userData.ring).forEach(m=>a.remove(m));let p=new ut,f=u*1.043;if(p.userData.ring=1,p.add(Ze([[h*.835,f-.004],[h*.85,f+.002],[h*.905,f+.002],[h*.92,f-.006]].reverse(),r,80)),i==="regn")for(let m=0;m<30;m++)for(let v of[-1,1]){let d=m/30*6.283,_=new j(new Fn(.016,.006,u*.8),o);_.position.set(Math.cos(d)*h,Math.sin(d)*h,v*u*.45),_.rotation.set(0,0,d+Math.PI/2),_.rotateY(v*.5),p.add(_)}oe(p),p.userData.ring=1,a.add(p)})}),n("kjol",[t.sp_kamera],()=>{let i=this.kjol;if(i.clear(),t.sp_kamera==="ja"){i.add(E(D(.05,.07,.022,.008,X.svart),-.5,1,0),E(D(.1,.045,.26,.018,X.svart),-.49,1.045,0));for(let r of[-1,1]){i.add(E(D(.102,.047,.035,.015,Fl("#f5c02e")),-.49,1.045,r*.115));let o=ie(1,X.glas,16,10);o.scale.set(.012,.016,.016),i.add(E(o,-.44,1.047,r*.075))}oe(i)}}),n("bakl",t.tail,()=>{let i=this.bakl,r=X.svart,o=this.bakM,a=-2.19;if(i.clear(),i.add(E(D(.12,.085,.09,.02,r),-2.14,.345,0)),t.tail==="regn"){i.add(E(D(.03,.125,.125,.012,r),a,.37,0));for(let l=0;l<4;l++)for(let c=0;c<4;c++)i.add(E(D(.012,.021,.021,.004,o),a-.018,.328+l*.028,(c-1.5)*.028))}if(t.tail==="list"&&i.add(E(D(.03,.05,.54,.016,r),a,.37,0),E(D(.012,.02,.5,.007,o),a-.017,.37,0)),t.tail==="trekant"){i.add(Ce([[0,0],[.001,0],[.001,.001]],0,.001,r));let l=new an;l.moveTo(-.095,.06),l.lineTo(.095,.06),l.lineTo(0,-.085),l.closePath();let c=new ds;c.moveTo(-.05,.036),c.lineTo(0,-.04),c.lineTo(.05,.036),c.closePath();let h=new j(new Pn(l,{depth:.02,bevelEnabled:!0,bevelSize:.014,bevelThickness:.004,bevelSegments:2}),r);h.rotation.y=-Math.PI/2,i.add(E(h,a+.01,.385,0)),l.holes.push(c);let u=new j(new Pn(l,{depth:.012,bevelEnabled:!1}),o);u.rotation.y=-Math.PI/2,i.add(E(u,a-.012,.385,0))}oe(i)})}takPlats(){return[0,0]}takdel(t,e){super.takdel(t,e),t!=="inget"&&this.taket.add(E(D(.26,.08,.2,.03,X.svart),-.02,-.03,0))}vinge(t){let e=this.parts,n=this.lack,i=this.lack2,r=X.kol,o=(l,c,h,u,p,f,m)=>{let v=ln(l,c,m||.03,p,.16,0);v.rotation.z=-f,e.add(E(v,h,u,0))},a=(l,c)=>{for(let h of[-1,1])e.add(Ce([[-1.84,.44],[-1.74,.46],[l+.16,c-.12,l+.06,c],[l-.06,c],[l+.02,c-.16,-1.84,.44]],h*.05,.012,r,.003))};if(t==="lapp"){o(.92,.22,-2.12,.545,n,.1),o(.92,.1,-2.25,.585,r,.3,.016),e.add(E(D(.2,.06,.06,.02,r),-2.02,.5,0));for(let l of[-1,1])e.add(Ce([[-1.98,.5],[-2.3,.5],[-2.32,.64],[-2.05,.6]],l*.465,.012,i))}if(t==="hog"){a(-2.1,1.05),o(1.16,.32,-2.12,1.07,n,.1,.036);for(let l of[-1,1])e.add(Ce([[-1.94,1],[-1.93,1.09],[-2.3,1.17],[-2.32,1.02],[-2.1,.97]],l*.585,.014,i))}if(t==="dubbel"){a(-2.08,.98),o(1.06,.3,-2.08,.8,r,.08,.034),o(1.06,.28,-2.14,1.04,n,.12,.034);for(let l of[-1,1])e.add(Ce([[-1.9,.74],[-1.92,.9],[-1.99,1.1,-2.1,1.13],[-2.32,1.14],[-2.32,.74]],l*.535,.014,i))}if(t==="gt"){a(-2.1,.88),o(1,.36,-2.11,.885,n,.1,.036),o(1,.17,-2.32,.965,r,.52,.02),o(.98,.17,-2.2,.5,r,.25,.018),e.add(E(D(.1,.03,.035,.012,r),-2.26,.975,0));for(let l of[-1,1]){e.add(Ce([[-1.89,.8],[-1.9,.96],[-1.98,1.02,-2.1,1.03],[-2.42,1.04],[-2.43,.72],[-2.4,.56,-2.33,.5],[-2.3,.33],[-2.12,.33],[-2.1,.52,-1.98,.64]],l*.505,.016,i));for(let c=0;c<3;c++)e.add(E(D(.1,.01,.004,.002,X.inre),-2.34,.82-c*.035,l*.516))}}}huv(t){let e=this.parts;if(t==="scoop"){let n=new j(new tn(1,40,20,0,6.283,0,1.571),this.lack);n.scale.set(.24,.085,.125),n.rotation.z=-.12,e.add(E(n,1.02,.6,0));let i=ie(1,X.inre,24,14);i.scale.set(.035,.032,.085),e.add(E(i,1.215,.612,0),E(D(.01,.006,.15,.002,X.krom),1.248,.61,0))}if(t==="kupol"){let n=new j(new tn(1,44,20,0,6.283,0,1.571),this.lack);n.scale.set(.4,.075,.17),n.rotation.z=-.13,e.add(E(n,1.18,.585,0));for(let i of[-1,1])e.add(Wt([P(.9,.672,i*.055),P(1.15,.668,i*.06),P(1.42,.612,i*.05)],.006,X.krom,20))}if(t==="ventiler")for(let n of[-1,1])for(let i=0;i<6;i++){let r=.05-i*.125,o=.5-i*.012,a=ln(.24-i*.012,.085,.012,X.kol,.1,0);a.rotation.z=.24,e.add(E(a,r,Ol(r,o)+.014,n*o))}}avgas(t){let e={el:[],v6:[[.47,0]],v8:[[.47,-.052],[.47,.052]],v12:[[.445,-.046],[.445,.046],[.53,-.046],[.53,.046]],diesel:[[.48,0]]}[t],n={v12:.74,v8:.85,diesel:1.45}[t]||1.15;e.forEach(([i,r])=>{let o=Ze([[.04,-.16],[.047,.07],[.052,.076],[.047,.08],[.04,.06],[.036,-.12]],t==="diesel"?X.alu:X.krom,36);o.rotation.set(0,0,Math.PI/2),o.scale.set(n,1,n),this.pipes.add(E(o,-2.12,i,r));let a=new j(new On(.038*n,24),X.inre);a.rotation.y=-Math.PI/2,this.pipes.add(E(a,-2.175,i,r))})}lyktor(t){let e=this.framl;if(this.lyktM=null,t==="ingen")return;let n=this.lyktM=new be({color:"#e9eef2",roughness:.12,clearcoat:1,emissive:"#f4f8ff",emissiveIntensity:.05}),i=X.svart;if(t==="smal")for(let r of[-1,1]){let o=D(.26,.055,.06,.022,i),a=D(.17,.016,.012,.006,n),l=D(.014,.032,.042,.008,n);o.rotation.y=a.rotation.y=r*.1,o.rotation.z=a.rotation.z=-.14,e.add(E(o,2.26,.355,r*.142),E(a,2.27,.357,r*.174),E(l,2.392,.337,r*.132))}if(t==="stav"){e.add(E(D(.045,.042,.66,.016,i),2.58,.395,0),E(D(.012,.02,.62,.007,n),2.604,.395,0));for(let r of[-1,1])e.add(E(D(.03,.07,.014,.005,i),2.55,.35,r*.06))}}};function gv(s,t){let e=s.side,n=s.top,i=s.front,r=s.rear,o="rgba(0,0,0,.85)",a=t.sp_farg2||"#f4f6f8",l=t.sp_monster;if(l==="halv"&&(e.fill([[.12,0],[.46,1.75],[-2.6,1.75],[-2.6,0]],a),n.fill([[.25,-1.1],[.25,1.1],[-2.6,1.1],[-2.6,-1.1]],a),r.fill([[-1.1,0],[1.1,0],[1.1,1.7],[-1.1,1.7]],a),e.line([[.12,0],[.46,1.75]],"#111317",.016),n.line([[.25,-1.1],[.25,1.1]],"#111317",.016)),l==="pil"&&(e.fill([[2.8,.27],[1,.42],[.3,.4],[-2.3,.6],[-2.3,.4],[.3,.27],[1,.32],[2.8,.25]],a),e.fill([[-.36,.7],[-2.1,.52],[-2.1,.4],[-.36,.84]],a),n.fill([[2.75,0],[1.2,.1],[.55,.3],[.3,.62],[-1.75,.38],[-1.75,.2],[.1,.4],[.75,0],[.1,-.4],[-1.75,-.2],[-1.75,-.38],[.3,-.62],[.55,-.3],[1.2,-.1]],a)),l==="rand"){for(let[S,b]of[[.3,.37],[.42,.465]])e.fill([[2.8,S-.02],[.5,S+.05],[-2.4,S+.02],[-2.4,b+.02],[.5,b+.05],[2.8,b-.02]],a);e.fill([[-.3,.8],[-2.1,.47],[-2.1,.51],[-.3,.87]],a);for(let S of[-1,1])n.fill([[2.8,S*.03],[2.8,S*.06],[-2.4,S*.11],[-2.4,S*.05]],a),n.fill([[.5,S*.46],[.5,S*.56],[-1.8,S*.3],[-1.8,S*.22]],a);i.fill([[-.06,0],[-.03,0],[-.03,1],[-.06,1]],a),i.fill([[.06,0],[.03,0],[.03,1],[.06,1]],a)}Bi(s,t.livery,{tx:0,ty:.3,px:62,by:.42,hx:1.32,hfl:0,fl:[.95,-.05,.72,.04],rad:[.075,.03],rb:.085,opx:46,utanText:1}),e.line([[.72,.12],[.74,.66]],o,.008,Re),e.line([[1.98,.22],[2,.5]],o,.009,Re),n.line([[1.99,-.2],[1.99,.2]],o,.009,Re);for(let S=0;S<5;S++)e.line([[-.62-S*.07,.74],[-.66-S*.07,.64]],"#07080a",.018,Qt);for(let S of[-1,1])n.line([[.36,S*.3],[-.6,S*.32],[-1.6,S*.15]],"rgba(0,0,0,.45)",.008);e.fill([[-1.62,.4],[-1.78,.28],[-1.9,.28],[-1.75,.42]],"#050607",Qt);let c=e.c.width/e.w,[h,u,p,f]=Bh.emb,[m,v,d,_]=Bh.txt;for(let[S,b,x,T]of[[m,v,d,_],[h,u,p,f]]){let[I,R]=e.map(S-x-.02,b+T+.02),[U,G]=e.map(S+x+.02,b-T-.02),[,N]=e.map(S,b+T+.02+Oh);for(let V of[e.g,e.k])V.drawImage(V.canvas,I*c,R*c,(U-I)*c,(G-R)*c,I,N,U-I,G-R)}let g=(S,b,x)=>[0,1].forEach(T=>{let[I,R]=e.map(S,b+T*Oh);e.g.save(),e.g.translate(I,R),e.g.scale(T?-1:1,1.16),e.g.textAlign="center",e.g.textBaseline="middle",x(e.g),e.g.restore()}),y=t.sp_nr&&t.sp_nr!=="ingen"?t.sp_nr:"",M={polis:["POLIS","#0d3f96"],taxi:["TAXI","#15171b"]}[t.livery];if(M&&g(-.1,.32,S=>{S.font="900 62px Arial, sans-serif",S.lineWidth=7,S.lineJoin="round",S.strokeStyle="#fff",S.strokeText(M[0],0,0),S.fillStyle=M[1],S.fillText(M[0],0,0)}),y&&g(M?-.7:-.22,.43,S=>{S.fillStyle="#f6f7f9",S.beginPath(),S.arc(0,0,49,0,7),S.fill(),S.lineWidth=5,S.strokeStyle="#15171b",S.stroke(),S.fillStyle="#15171b",S.font=`900 ${y.length>1?56:72}px Arial, sans-serif`,S.fillText(y,0,3)}),y&&!M){let[S,b]=n.map(1.38,0);n.g.save(),n.g.translate(S,b),n.g.rotate(Math.PI/2),n.g.scale(1,-1),n.g.fillStyle="#f6f7f9",n.g.beginPath(),n.g.ellipse(0,0,50,46,0,0,7),n.g.fill(),n.g.fillStyle="#15171b",n.g.font=`900 ${y.length>1?54:70}px Arial, sans-serif`,n.g.textAlign="center",n.g.textBaseline="middle",n.g.fillText(y,0,4),n.g.restore()}{let[S,b]=ki[t.engine];g(h,u,x=>{x.fillStyle="#f4f6f8",x.beginPath(),x.roundRect(-36,-14,72,28,8),x.fill(),x.fillStyle=b,x.font="900 24px Arial, sans-serif",x.fillText(S,0,1)})}}Ts.VY={hel:[.66,.2,[0,.48,0],8.8],head:[.8,.26,[2.2,.3,.1],4.6],tail:[-1.8,.16,[-2.1,.48,0],3.7],hood:[.95,.42,[.85,.55,0],5.6],roof:[.72,.22,[-.35,.92,0],4.2],wing:[-2.35,.22,[-1.95,.72,0],5.2],wheels:[.2,.05,[1.684,.37,.8],2.7],sp_monster:[.62,.24,[.15,.48,0],9.4],sp_nr:[.3,.16,[-.1,.5,.5],4.6],sp_dack:[.24,.05,[1.684,.37,.8],2.7],sp_kamera:[.75,.24,[-.25,.92,0],3.4]};Ts.FLIK={tail:[-1.82,.14],engine:[-1.85,.2]};Ts.kon=[2.88,.33,.16];var Pf=[-1.336,1.336],_v=[.404,.404],xv=-2.5,vv=3,yv=3,Mv=1.2,ws=-2.16,vr=2.58,zl=.72,es=[1.5,.9,.3,-.3,-.9,-1.5],En={fram:.6,off:-3.22,hx:-2.44,hy:.55},Sv=[[.3,0],[.3,.6],[.3,.92],[.34,.985],[.62,1.012],[1.05,1.015],[1.45,1],[1.8,.97],[1.96,.94],[2.055,.86],[2.09,.62],[2.1,.3],[2.1,0]],If=s=>1-.035*Math.max(0,(s-1.7)/.88)**2-.02*Math.max(0,(-s-1.5)/.66)**2,So=s=>yn(Sv.map(t=>[t[0],t[1]*If(s)]),64),bv=[[1.95,0],[1.95,.6],[1.955,.92],[2.03,.985],[2.3,.975],[2.52,.955],[2.68,.92],[2.775,.84],[2.81,.6],[2.82,.3],[2.82,0]],Tv=s=>yn(bv.map(t=>[t[0],t[1]*If(s)]),48),Lf=(s,t)=>rn(s,ws,-1,t,1.2,.1,.09,.015,.015),Df=(s,t)=>Ui(So(s),t),wv=(s,t)=>Fi(So(s),t),Av=()=>Wn(ws,vr,96,14,So,Lf,(s,t)=>rn(s,vr,1,t,1.2,.15,.1,.05,-.095),64),Ev=()=>Wn(ws,vr-.07,60,12,Tv,(s,t)=>rn(s,ws,-1,t,2.36,.1,.16,.015,0),(s,t)=>rn(s,vr-.07,1,t,2.36,.13,.17,.05,-.1),48),Rv=()=>Wn(ws,En.fram,60,14,So,Lf,null,64),Cf={namn:"buss",skift:[1.825,2.445,2.4],WX:Pf,WR:_v,ARCH:[.47,.47],X0:xv,X1:vv,Y1:yv,Z1:Mv,DORR:null,luckor:[{g:"dorr",typ:"sida",sidor:[1],p:[[1.85,.375],[2.139,.375],[2.139,1.79],[1.85,1.79]],nav:[2,1,1],vrid:(s,t,e,n)=>s.position.set(n[0]-.27*Math.max(0,t-.25)/.75,n[1],n[2]+.075*Math.min(1,t*4))},{g:"dorr",typ:"sida",sidor:[1],p:[[2.141,.375],[2.43,.375],[2.43,1.79],[2.141,1.79]],nav:[2.3,1,1],vrid:(s,t,e,n)=>s.position.set(n[0]+.2*Math.max(0,t-.25)/.75,n[1],n[2]+.075*Math.min(1,t*4))},{g:"motor",typ:"bak",lim:-2.12,p:[[-.1,.52],[.7,.52],[.7,1.05],[-.1,1.05]],nav:[-2.24,1.055,0],vrid:(s,t)=>s.rotation.set(0,0,-1.35*t)}],txt:[.42,.66,.48,.13],emb:[-1.98,.84,.12,.05],hyttBak:ws-.004,hyttFram:vr-.066,fram:vr+.004,bak:ws-.004,botten:.33,ler:1,kantY:.305,kupe:"",topY:wv,sideZ:Df,bodyGeo:Av,cabGeo:Ev},Vh={},Nf=(s,t)=>Vh[s]||(Vh[s]=it({color:s,roughness:t||.8})),Mn=(s,t,e,n,i,r,o,a)=>{let l=ie(1,Nf(t),14,10);return l.scale.set(s*(r||1),s*(o||1),s*(a||1)),E(l,e,n,i)},Cv=["#f0c8a0","#c98a5e","#8a5a3a","#e6b48c"],Pv=["#4a2a16","#d9a13a","#1c1614","#a8481f","#8b8f96"],Uf=["#e8473c","#2f6fd6","#f5c02e","#43b55a","#9a5bd6","#2bb3b1"];function Iv(s){let t=new ut,e=Cv[s%4],n=Pv[s%5],i=Uf[s%6];t.add(Mn(.17,i,-.12,.62,0,.9,1.35,1.2),Mn(.125,e,-.08,.93,0),Mn(.134,n,-.105,.965,0,1,.92,1.02),Mn(.022,e,.05,.92,0));for(let r of[-1,1])t.add(Mn(.016,"#1a1214",.038,.945,r*.042));if(s%3===1)for(let r of[-1,1])t.add(Mn(.05,n,-.13,.92,r*.14,1,1.7,1));return s%4===2&&t.add(Mn(.13,i,-.1,1.035,0,1.05,.55,1.05),Mn(.035,"#f4f6f8",-.1,1.12,0)),t}function Lv(s){let t=s%6,e=new ut,n=["#e8943c","#8a5a2b","#f4f1ec","#6cc04a","#ffa9b8","#9c9cae"][t],i=["#fff1dc","#d9b083","#ffffff","#d3f0b8","#ff86a0","#d8d8e2"][t];if(e.add(Mn(.17,Uf[(s*5+1)%6],-.12,.62,0,.9,1.35,1.2),Mn(.145,n,-.08,.94,0),Mn(.07,i,.045,.9,0,.9,.75,1.1)),t!==3&&e.add(Mn(.022,t===4?"#c4506e":"#1a1214",.105,.915,0,.8,.8,1.2)),t!==3)for(let o of[-1,1])e.add(Mn(.018,"#1a1214",.048,.985,o*.055));let r=(o,a,l,c,h,u,p)=>{for(let f of[-1,1])e.add(Mn(p||.05,u||n,-.1,.94+o,f*a,l,c,h))};if(t===0)for(let o of[-1,1]){let a=new j(new gi(.05,.12,10),Nf(n));a.rotation.x=o*.25,e.add(E(a,-.09,1.1,o*.085))}if(t===1&&r(.125,.105,.6,1,1),t===2&&r(.24,.055,.5,2.6,.75),t===3){r(.135,.075,1,1,1);for(let o of[-1,1])e.add(Mn(.028,"#ffffff",-.062,1.085,o*.075),Mn(.016,"#1a1214",-.038,1.088,o*.075))}return t===4&&r(.12,.09,.5,.9,.8),t===5&&r(-.01,.145,.8,1.8,.55,"#6e6e80"),e}var As=class extends Hn{constructor(t){super(t),this.U.uTx={value:.42},this.U.uNo={value:1};let e=this.glas=new j(this.skal.geometry,vo(this.sheets,this.U,!1,"ruta",0,Cf));e.renderOrder=4,this.body.add(e),this.slap=new ut,this.slap.position.set(En.hx,En.hy,0),this.inre2=new ut,this.inre2.position.set(En.off-En.hx,-En.hy,0),this.slap.add(this.inre2),this.body.add(this.slap),this.slapK=1,this.slapSpin=[],this.vg=new ut,this.pass=new ut,this.body.add(this.pass),this.upp=new ut,this.upp.position.y=zl,this.body.add(this.upp),this.bakre=[this.rum.motor,this.gang.find(n=>n.l.g==="motor").o].concat(this.body.children.filter(n=>(n.isSprite||n.isMesh&&n.material&&Object.values(this.L).includes(n.material))&&n.position.x<-2)),this.klimat()}get F(){return Cf}get metall(){return .12}get zoom(){return .9}get hjulM(){return[[.865,.3],[.865,.27]]}arken(t,e){Dv(t,e)}set(t,e){let n=t.sp_modell,i=n==="led",r=n==="dubbel";this.dub=r,this.ledd=i,super.set(t,e),this.hytt.visible=this.ruta.visible=this.upp.visible=r,this.slap.visible=i,this.led=i?{h:-En.hx,a:En.hx-(Pf[0]+En.off)}:null,this.avx=i?En.off:0,this.mitt=i?[-1.37,1.56,0]:r?[.22,1.1,.34,1.2]:[.22,1.04,0];let o=i?this.inre2:this.body;[...this.bakre,this.pipes,this.vg].forEach(l=>{l.parent!==o&&o.add(l)}),this.taket.position.y=this.ac.position.y=r?zl:0,this.U.uTx.value=i?.03:.42,this.U.uNo.value=i||t.livery==="flammor"?0:1;let a=!!(e&&e.natt&&e.drive);this.innM.emissiveIntensity=a?2.2:.55,a!==this._natt&&(this._natt=a,[...Object.values(Vh),this.stM].forEach(l=>{l.emissive.copy(l.color),l.emissiveIntensity=a?.32:0}))}fixed(){let t=this.body,e=X.svart;for(let n of[-1,1]){t.add(Wt([P(2.6,1.9,n*.8),P(2.8,1.93,n*.93),P(2.95,1.84,n*1.04),P(2.96,1.66,n*1.07)],.022,e,24),E(D(.09,.36,.19,.05,e),2.95,1.47,n*1.075),E(D(.012,.31,.15,.03,X.krom),2.902,1.47,n*1.075)),t.add(E(D(.02,.02,.02,.004,e),2.75,1,n*.3));let i=this.hit([4,1.1,n*.52],[-1,0,0]),r=this.hit([4,1.44,n*.1],[-1,0,0]);t.add(Wt([P(i.x+.015,1.03,n*.45),P(i.x+.02,1.1,n*.43),P(r.x+.02,1.44,n*.06)],.01,e,12))}t.add(E(D(.05,.05,1.1,.02,X.krom),2.735,.575,0))}klimat(){let t=this.ac=new ut,e=it({color:"#d5dae0",roughness:.4,clearcoat:.3});this.body.add(t);let n=D(1.35,.15,1,.06,e);t.add(E(n,-.85,2.15,0));for(let i=0;i<9;i++)t.add(E(D(.05,.012,.72,.004,X.inre),-.42-i*.108,2.226,0));for(let i of[-1,1])for(let r=0;r<8;r++)t.add(E(D(.06,.06,.008,.003,X.inre),-.46-r*.108,2.15,i*.5));t.add(E(D(.5,.035,.56,.015,e),.72,2.11,0)),oe(t)}inside(){let t=this.inre=new ut,e=it({color:"#2a2e35",roughness:.85}),n=it({color:"#2f5fae",roughness:.75}),i=it({color:"#f5c02e",roughness:.35,clearcoat:.6}),r=this.innM=new be({color:"#fff6e0",emissive:"#ffeac0",emissiveIntensity:.55});this.body.add(t);let o=(y,M,S,b)=>{let x=D(.09,.46,.34,.04,n),T=D(.07,.1,.22,.03,n);x.rotation.z=.12,y.add(E(D(.34,.1,.34,.04,n),M+.02,b+.34,S),E(x,M-.17,b+.6,S),E(T,M-.205,b+.87,S))},a=(y,M,S,b)=>{for(let x of M)for(let T of[-1,1])for(let I of b||[.4,.76])o(y,x,T*I,S)};this.satsa=a,this.stM=n,t.add(E(D(4.5,.04,.96,.01,e),.15,.46,0),E(D(.6,.04,1.92,.01,e),2.14,.455,0),E(D(1.55,.04,1.92,.01,e),0,.455,0)),a(t,es.slice(1),.6);for(let y of[1.62,.62,-.6,-1.8])for(let M of[-1,1])t.add(Wt([P(y,.48,M*.2),P(y,1.96,M*.2)],.016,i,4));for(let y of[-1,1])t.add(Wt([P(-2,1.86,y*.24),P(1.8,1.86,y*.24)],.013,i,6),E(D(4,.02,.1,.008,r),0,2.045,y*.5));t.add(E(D(.34,.42,1.72,.08,e),2.44,.78,0),E(D(.1,.52,.46,.05,n),1.78,1.1,-.5),E(D(.42,.12,.46,.05,n),1.98,.86,-.5),E(D(.03,1,.75,.01,e),1.6,.98,-.55));let l=new ut,c=new j(new xe(.2,.018,10,32),X.svart);c.rotation.y=Math.PI/2,l.add(c,D(.03,.06,.38,.01,X.svart)),l.rotation.z=-.95,t.add(E(l,2.3,1.1,-.5)),oe(t);let h=this.forare=new ut,u=Oi("#e6b48c","#4a2a16","#27406e",!1),p=it({color:"#1c2f57",roughness:.6}),f=new j(new _e(.145,.125,.07,26),p),m=D(.13,.012,.18,.006,X.svart);u.scale.setScalar(1.05),u.position.set(1.93,.62,-.5),h.add(u,E(f,1.82,1.69,-.5),E(m,1.965,1.66,-.5)),t.add(h);let v=(y,M)=>{let S=sn(y,M),b=new Qe(S);return b.colorSpace=Ue,b.anisotropy=4,{c:S,t:b,m:new _n({map:b,toneMapped:!1})}};this.sk={lang:v(640,96),kort:v(160,96)};let d=(y,M,S,b,x,T,I,R,U)=>{let G=new ut;G.add(E(D(y+.03,M+.03,.03,.012,X.svart),0,0,-.014),E(new j(new kn(y,M),S),0,0,.0045)),G.rotation.order="YXZ",G.rotation.set(R,I,0),G.position.set(b,x,T),U.add(G)},_=this.hit([4,1.855,0],[-1,0,0]);d(1.1,.165,this.sk.lang.m,_.x+.008,1.855,0,Math.PI/2,-.1,this.body);for(let y of[-1,1])d(1,.15,this.sk.lang.m,.92,1.855,y*(Df(.92,1.855)+.012),y>0?0:Math.PI,-.13,this.body);this.bakS=new ut;let g=this.hit([-4,1.7,0],[1,0,0]);d(.27,.16,this.sk.kort.m,g.x-.012,1.855,0,-Math.PI/2,0,this.bakS),this.body.add(this.bakS)}skylta(t){let e={1:"Centrum",4:"Stranden",7:"Zoo",12:"Lekparken",23:"Flygplatsen",99:"Specialtur"},n=(i,r)=>{let o=i.c.getContext("2d"),a=i.c.width;o.fillStyle="#0c0b09",o.fillRect(0,0,a,96),o.fillStyle="#ffae1a",o.font="800 74px Arial, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(r,a/2,52,a-24),o.fillStyle="rgba(0,0,0,.38)";for(let l=0;l<a;l+=6)o.fillRect(l,0,1.6,96);for(let l=0;l<96;l+=6)o.fillRect(0,l,a,1.6);i.t.needsUpdate=!0};n(this.sk.lang,t+" "+(e[t]||"")),n(this.sk.kort,t)}get motP(){return[-1.93,.4,0,.8]}utrymmen(){let t=this.rum.motor,e=it({color:"#15171b",roughness:.85});t.add(E(D(.62,.02,1.4,.01,e),-1.92,.385,0),E(D(.02,.62,1.4,.01,e),-1.6,.7,0),E(D(.62,.02,1.4,.01,e),-1.92,1.005,0));for(let n of[-1,1])t.add(E(D(.62,.62,.02,.01,e),-1.92,.7,n*.7));t.add(E(D(.22,.22,.16,.02,it({color:"#20242a",roughness:.5})),-2.05,.51,.54),E(D(.225,.03,.165,.01,it({color:"#e8473c",roughness:.4})),-2.05,.625,.54),E(new j(new _e(.09,.09,.3,28),it({color:"#e9eef0",roughness:.3})),-2.02,.56,-.52))}lampplats(){let t=[];for(let e of[-1,1])t.push(["ind",.13,.035,[4,.595,e*.76],[-1,0,0],.55,"#ff9a20"],["ind",.11,.04,[-4,.7,e*.85],[1,0,0],.5,"#ff9a20"],["rev",.11,.036,[-4,.645,e*.85],[1,0,0],.55,"#ffffff"],["dimF",.1,.05,[4,.5,e*.74],[-1,0,0],.6,"#fff0b0"]);return t.push(["dimR",.16,.035,[-4,.52,.62],[1,0,0],.6,"#ff2a18"]),t}get spegelBlink(){return[2.99,1.33,1.08]}get skenF(){return[2.84,.745,.72]}get skenB(){return[-2.36,.93,.86]}egna(t,e,n){let i=t.sp_modell;n("skylt",t.sp_skylt,()=>this.skylta(t.sp_skylt||"4")),this.bakre&&!this.bakre.includes(this.bakS)&&this.bakre.push(this.bakS),n("pass",[t.sp_pass,i],()=>{let r=t.sp_pass==="djur"?Lv:Iv,o=!t.sp_pass||t.sp_pass==="tom",a=(u,p,f,m,v)=>{if(o)return;let d=m;for(let _ of p)for(let g of[1,-1]){let y=r(d++);y.scale.setScalar(v),y.position.set(_+.11,f,g*.72),u.add(y)}},l=this.pass;l.clear(),a(l,es.slice(1),.61,1,.98),oe(l);let c=this.upp;c.clear(),i==="dubbel"&&(this.satsa(c,es,.86,[.34,.7]),c.add(E(D(4.4,.02,1.7,.01,it({color:"#2a2e35",roughness:.85})),.1,1.41,0),E(D(3.8,.015,.1,.006,this.innM),0,2.05,0)),a(c,es,.83,4,.92),oe(c));let h=this.inre2;if(this.slapP&&h.remove(this.slapP),this.slapP=null,i==="led"){let u=this.slapP=new ut;this.satsa(u,es.slice(2),.6);let p=it({color:"#2a2e35",roughness:.85});u.add(E(D(2.7,.04,.96,.01,p),-.78,.46,0),E(D(1.3,.04,1.92,.01,p),-.12,.455,0),E(D(2.5,.02,.1,.008,this.innM),-.8,2.045,.5),E(D(2.5,.02,.1,.008,this.innM),-.8,2.045,-.5)),a(u,es.slice(2),.61,3,.98),oe(u),h.add(u)}}),n("led",[i,this.key.hjul,this.key.hus,this.lift],()=>{let r=this.inre2;if(this.ldel&&r.remove(this.ldel),this.bal&&this.slap.remove(this.bal),this.ldel=this.bal=null,this.slapSpin=[],i!=="led")return;let o=this.ldel=new ut,a=this.sg||(this.sg=Rv()),l=new j(a,this.glas.material);l.renderOrder=4,o.add(new j(a,this.skal.material),l);{let m=this.arch,v=this.arch=new ut;this.hjulhus(this._ra),this.arch=m;let d=new $n;[...v.children].forEach(_=>{d.setFromObject(_).max.x>0&&v.remove(_)}),oe(v),o.add(v)}this.wheels.children.slice(0,2).forEach((m,v)=>{let d=m.clone();d.position.y-=this.lift,o.add(d),this.slapSpin.push([d.children[0],v?1:-1])}),r.add(o);let c=-2.13-En.hx,h=En.fram+En.off-.05-En.hx,u=24,p=[];for(let m=0;m<=u;m++)p.push(h+(c-h)*m/u);let f=Si(p,(m,v)=>So(0).map(d=>{let _=v%2?.985:.925;return[1.2+(d[0]-1.2)*_-En.hy,d[1]*_]}),64);this.bal=new j(f,this.balM||(this.balM=it({color:"#23262b",roughness:.85,side:Ie}))),this.slap.add(this.bal)})}hjulhus(t){this._ra=t,super.hjulhus(t)}takPlats(){return[1.52,2.095]}vinge(t){let e=this.parts,n=this.parts=new ut;super.vinge(t,.02,1.215+(this.dub?zl:0)),this.parts=e,oe(n),this.vg.clear(),this.vg.add(n)}huv(t){if(t==="standard")return;let e=this.parts.children.length;super.huv(t,t==="ventiler"?-.7:-.62,1.425,.17),this.dub&&this.parts.children.slice(e).forEach(n=>{n.position.y+=zl})}avgas(t){super.avgas(t),this.pipes.position.set(.03,-.075,.3),this.pipes.scale.setScalar(1)}lyktor(t){let e=this.framl;if(this.lyktM=null,t!=="rund"&&t!=="retro")return;let n=this.lyktM=new be({color:"#e9eef2",roughness:.12,clearcoat:1,emissive:"#fff4d8",emissiveIntensity:.05}),i=t==="rund"?.115:.135;for(let r of[-1,1]){let o=new ut,a=ie(1,n,32,18),l=new j(new _e(i*1.06,i*.8,i*.9,36),X.svart),c=this.hit([4,.76,r*.72],[-1,0,0]);a.scale.set(i*.95,i*.95,i*.34),l.rotation.x=Math.PI/2,l.position.z=-i*.45,o.add(new j(new xe(i,i*(t==="retro"?.2:.12),14,44),X.krom),a,l),o.position.set(c.x+.015,.76,r*.72),o.rotation.y=Math.PI/2-r*.1,e.add(o),t==="retro"&&e.add(E(D(.09,.028,.3,.012,X.krom),c.x+.02,.915,r*.71))}if(t==="retro")for(let r of[.7,.82])e.add(E(D(.03,.028,.95,.012,X.krom),2.755-(r-.7)*.1,r,0))}static mini(t,e){return t.sp_modell==="led"&&!(e==="hel"||e==="sp_modell"||e==="livery")?Object.assign({},t,{sp_modell:"vanlig"}):t}};function Dv(s,t){let e=s.side,n=s.top,i=s.front,r=s.rear,o="#070b10",a="rgba(0,0,0,.85)",l="#1b1e22",c=t.sp_modell==="led",h=(d,_,g,y,M,S,b,x)=>{let T=S;d.fill([[_+T,y],[g-T,y],[g,y,g,y+T],[g,M-T],[g,M,g-T,M],[_+T,M],[_,M,_,M-T],[_,y+T],[_,y,_+T,y]],b,x)};Bi(s,t.livery,{tx:c?.03:.42,ty:.68,tty:.655,px:84,by:.77,hx:.25,fl:[1,.12,.95,.28]}),e.fill([[-2.5,1.005],[3,1.005],[3,1.055],[-2.5,1.055]],"#f4f6f8"),e.fill([[-2.5,0],[3,0],[3,.47],[-2.5,.47]],l,Qt),e.line([[-2.5,.478],[3,.478]],"#aab1ba",.01);for(let d of[-.72,-.12,.56])e.line([[d,.5],[d,.985]],"rgba(0,0,0,.35)",.006);e.line([[-1.92,.5],[-1.92,.985]],a,.007,Re);for(let d=0;d<4;d++)e.line([[-2.12,.56+d*.035],[-1.98,.56+d*.035]],"#0a0b0d",.012,Qt);e.fill([[-2.6,1.1],[1.84,1.1],[1.84,1.765],[-2.6,1.765]],"#08090b",re);for(let d of es)h(e,d-.272,d+.272,1.135,1.735,.05,o,Ye);h(e,-2.1,-1.8,1.135,1.735,.05,o,Ye),h(e,1.835,2.445,.36,1.8,.03,"#0b0c0f",Qt);for(let[d,_]of[[1.862,2.128],[2.152,2.418]])h(e,d,_,.4,1.775,.03,"#16181c",Qt),h(e,d+.035,_-.035,.52,1.74,.04,o,Ye);e.line([[2.112,.95],[2.112,1.25]],"#f5c02e",.014),e.line([[2.168,.95],[2.168,1.25]],"#f5c02e",.014),e.fill([[2.44,1],[3,1],[3,1.8],[2.44,1.8]],"#08090b",re),e.fill([[-2.6,2.1],[3,2.1],[3,2.6],[-2.6,2.6]],"#08090b",re);for(let d of[...es,2.12])h(e,d-.272,d+.272,2.13,2.572,.05,o,Ye);h(e,-2.1,-1.8,2.13,2.572,.05,o,Ye),e.line([[-2.5,2.01],[3,2.01]],"rgba(0,0,0,.35)",.008);{let[d,_]=ki[t.engine],[g,y]=e.map(-1.98,.84);e.g.fillStyle="#f4f6f8",e.g.beginPath(),e.g.roundRect(g-40,y-16,80,32,8),e.g.fill(),oi(e,d,-1.98,.838,28,_)}n.line([[-1.9,-.86],[2.3,-.86]],"rgba(0,0,0,.25)",.008),n.line([[-1.9,.86],[2.3,.86]],"rgba(0,0,0,.25)",.008),i.fill([[-1.2,0],[1.2,0],[1.2,.47],[-1.2,.47]],l,Qt),i.fill([[-1.2,.985],[1.2,.985],[1.2,1.985],[-1.2,1.985]],"#08090b",re),h(i,-.86,.86,1.03,1.755,.09,o,Ye),i.fill([[-.4,.635],[.4,.635],[.4,.8],[-.4,.8]],"#0a0c0f",Qt);for(let d=0;d<4;d++)i.line([[-.37,.66+d*.038],[.37,.66+d*.038]],"#3a424c",.012);i.fill([[-.24,.355],[.24,.355],[.24,.445],[-.24,.445]],"#f3f5f7");{let[d,_]=i.map(0,.4);i.g.save(),i.g.translate(d,_),i.g.scale(-1,1),i.g.fillStyle="#15171b",i.g.font="900 38px Arial, sans-serif",i.g.textAlign="center",i.g.textBaseline="middle",i.g.fillText("BUS 747",0,0),i.g.restore()}i.fill([[-1.2,2.1],[1.2,2.1],[1.2,2.62],[-1.2,2.62]],"#08090b",re),h(i,-.8,.8,2.135,2.585,.08,o,Ye);let u=t.head,p="#fffdf4";for(let d of[-1,1]){let _=(g,y,M,S,b,x)=>i.fill([[d*g,M],[d*y,M],[d*y,S],[d*g,S]],b,x);if(u!=="rund"&&u!=="retro"&&_(.52,.94,.645,.865,"#0a0c0f",re),u==="fyrkant"){_(.56,.87,.675,.835,"#39424c",re),_(.58,.85,.693,.817,p,Ht);for(let g=1;g<4;g++)i.line([[d*(.58+g*.0675),.69],[d*(.58+g*.0675),.82]],"rgba(80,90,100,.6)",.006)}if(u==="kvadrat")for(let g of[.555,.725])_(g,g+.145,.685,.83,"#39424c",re),_(g+.016,g+.129,.7,.815,p,Ht);if(u==="smal"){i.line([[d*.56,.83],[d*.89,.835]],p,.022,Ht),i.line([[d*.89,.835],[d*.87,.69]],p,.018,Ht);for(let g of[.62,.74])_(g,g+.07,.69,.76,p,Ht)}}r.fill([[-1.2,0],[1.2,0],[1.2,.47],[-1.2,.47]],l,Qt),r.fill([[-1.2,1.1],[1.2,1.1],[1.2,1.97],[-1.2,1.97]],"#08090b",re),h(r,-.8,.8,1.15,1.74,.08,o,Ye),r.line([[-.7,1.05],[-.7,.52],[.7,.52],[.7,1.05]],a,.01,Re,!0);for(let d=0;d<5;d++)r.line([[-.5,.57+d*.036],[.5,.57+d*.036]],"#0a0b0d",.018,Qt);r.fill([[-.26,.82],[.26,.82],[.26,.92],[-.26,.92]],"#f3f5f7"),oi(r,"BUS 747",0,.87,42,"#15171b"),r.fill([[-1.2,2.1],[1.2,2.1],[1.2,2.62],[-1.2,2.62]],"#08090b",re),h(r,-.8,.8,2.135,2.585,.08,o,Ye);let f="#ff1a14",m=t.tail,v=(d,_,g,y)=>{let[M,S]=r.map(d,_);[[g,y||f,Ht],[g*.62,"#2a0305",re],[g*.34,y||f,Ht]].forEach(([b,x,T])=>{r.g.fillStyle=x,r.k.fillStyle=T,[r.g,r.k].forEach(I=>{I.beginPath(),I.arc(M,S,b,0,7),I.fill()})})};for(let d of[-1,1]){let _=(g,y,M,S,b,x)=>r.fill([[d*g,M],[d*y,M],[d*y,S],[d*g,S]],b,x);_(.755,.945,.755,1.09,"#1a0304",re),m==="fyrkant"&&(r.line([[d*.785,.8],[d*.91,.8],[d*.91,1.055],[d*.785,1.055]],f,.02,Ht,!0),_(.82,.875,.86,.995,f,Ht)),m==="torn"&&[[1.035,f],[.925,"#ff8a10"],[.815,"#ffffff"]].forEach(([g,y])=>{let[M,S]=r.map(d*.85,g);r.g.fillStyle=y,r.k.fillStyle=Ht,[r.g,r.k].forEach(b=>{b.beginPath(),b.arc(M,S,20,0,7),b.fill()})}),m==="rund"&&v(d*.85,.925,36),m==="dubbel"&&(v(d*.85,1.005,30),v(d*.85,.84,30))}}As.VY={hel:[.62,.12,[0,1.06,0],11.4],head:[1,.06,[2.4,.9,.2],5],tail:[-2.2,.08,[-2.1,.98,.1],5.4],hood:[.75,.42,[.7,2.1,0],5.6],roof:[.72,.2,[1.45,2.12,0],5.4],wing:[-2.45,.2,[-1.8,2.3,0],6.4],wheels:[.2,.05,[1.336,.43,.85],2.9],sp_skylt:[.22,.05,[.92,1.76,.9],3.7],sp_pass:[.42,.06,[.1,1.42,.8],6]};As.LUCKVY={dorr:[.5,.08],motor:[-2,.16]};As.kon=[2.98,.75,.7];var ns={sport:Hn,suv:ai,lastbil:bs,buss:As,formel:Ts};function Nv(s){let t=new us,e=(h,u,p,f,m,v,d,_)=>{let g=new j(new Fn(h,u,p),new _n({color:new ee(_||"#ffffff").multiplyScalar(d)}));g.position.set(f,m,v),t.add(g)},n=s==="ute",i=s==="natt"?.25:1,[r,o,a,l]=n?[".09,.13,.05",".22,.30,.14",".95,1.05,1.15",".20,.42,.85"]:[".10,.105,.115",".2,.21,.23",".62,.68,.76",".16,.18,.21"],c=new j(new Fn(24,10,24),new zn({side:dn,uniforms:{k:{value:s==="natt"?.12:n?1.25:1}},vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 p; uniform float k; void main(){ float y = p.y / 5.; vec3 c = y < -.2 ? mix(vec3(${r}), vec3(${o}), smoothstep(-1., -.2, y)) : mix(vec3(${a}), vec3(${l}), smoothstep(-.2, .5, y)); gl_FragColor = vec4(c * k, 1.); }`}));return c.position.y=3.9,t.add(c),n?(e(2.6,.1,2.6,5,8.4,5,60,"#fff4dc"),e(9,.1,3,-3,8.4,-2,3.2),e(5,.1,2,3,8,7,2.4)):(e(9,.1,1.1,0,7.6,0,13*i),e(9,.1,.5,0,6.6,4.4,10*i),e(9,.1,.5,0,6.6,-4.4,10*i),e(.1,2.6,5,11,3.2,3,3.2*i,"#dfeaff"),e(.1,2.6,5,-11,3.2,-2,1.4*i,"#f4f6ff"),e(7,1.4,.1,-1,3.4,11.4,2.6*i),e(7,1.4,.1,2,3.4,-11.4,2.2*i)),t}var Hh=(s,t,e)=>{let n=sn(s,t),i=n.getContext("2d");return e(i,s,t),new Qe(n)},Vl=(s,t,e,n,i)=>{let r=new j(new kn(s,t),e);return r.rotation.x=-Math.PI/2,r.position.y=n,r.renderOrder=i,r},Ut=null,Ff=!1;function Uv(){if(Ut||Ff)return Ut;let s;try{s=new Rl({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return Ff=!0,null}s.toneMapping=oo,s.toneMappingExposure=.92,s.setClearColor(0,0),s.autoClear=!0,s.domElement.className="bg-gl",s.setPixelRatio(1),s.setSize(640,420,!1);let t=new fr(s),e={};for(let r of["verk","ute","natt"])e[r]=t.fromScene(Nv(r),.012).texture;t.dispose();let n=Hh(256,140,(r,o,a)=>{for(let l=0;l<26;l++){let c=l/25;r.fillStyle=`rgba(6,8,12,${.012+c*.062})`,r.beginPath(),r.roundRect(4+c*26,4+c*26,o-8-c*52,a-8-c*52,30-c*12),r.fill()}}),i=Hh(256,128,(r,o,a)=>{r.translate(o/2,a/2),r.scale(o/2,a/2);let l=r.createRadialGradient(0,0,0,0,0,1);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.55,"rgba(255,255,255,.55)"),l.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=l,r.fillRect(-1,-1,2,2)});return Ut={R:s,env:e,sk:n,nt:i,tum:{},ko:[],kopior:new Map,scen:null},Ut}var Hl=class{constructor(t,e){this.s=new us,this.vag=new ut,this.s.add(this.vag),this.bil=new ns[e](t),this.vag.add(this.bil.root),this.sol=new ar("#ffffff",1.1),this.sol.position.set(3,7,5),this.s.add(this.sol),this.sk=Vl(5.7,3.1,new _n({map:Ut.sk,transparent:!0,depthWrite:!1,toneMapped:!1}),.006,2),this.ne=Vl(6.4,3.9,new _n({map:Ut.nt,transparent:!0,depthWrite:!1,blending:Ji,toneMapped:!1}),.008,3),this.nl=new io("#fff",0,4),this.nl.position.set(0,.06,0),this.vag.add(this.sk,this.ne,this.nl)}set(t,e,n){this.bil.set(t,e),this.sk.scale.x=1+(this.bil.mitt[1]-1)*.95,this.sk.position.x=this.bil.mitt[0],this.s.environment=Ut.env[n],this.s.environmentIntensity=n==="natt"?.9:1,this.sol.intensity={verk:1.1,ute:2.2,natt:.3}[n];let i=this.bil.neonCol;this.ne.visible=!!i,this.nl.intensity=i?4:0,i&&(this.ne.material.color.set(i),this.ne.material.opacity=n==="natt"?.9:.75,this.nl.color.set(i))}},Gl={color:[.62,.13],livery:[.62,.13],special:[.62,.16],roof:[.75,.24],wing:[-2.42,.2],hood:[1,.3],head:[1.02,.16],tail:[-2.25,.12],wheels:[.28,.06],engine:[-2.35,.12],neon:[.62,.14],chassi:[.42,.06]},Rn=new hn(20,1.5,.5,60),Fv=(s,t,e,n)=>[s,e,n,...["color","livery","roof","wing","hood","head","tail","wheels","engine","neon","height","wsize"].map(i=>t[i]),...Object.keys(t).filter(i=>i.startsWith("sp_")).sort().map(i=>i+t[i]),(t.dirt||[]).map(i=>Math.round(i*4)).join("")].join("|"),Wh=(s,t)=>(s.dirt||[]).map((e,n)=>t&&t[n]?[...t[n],e]:null);function Ov(s){if(s.motor)return Bv(s);let{duk:t,typ:e,vy:n,lys:i}=s,r=ns[e].mini?ns[e].mini(s.c,n):s.c,o=t.width,a=t.height,l=Fv(e,r,n,i)+o+a,c=t.getContext("2d");if(Ut.kopior.has(l)){c.drawImage(Ut.kopior.get(l),0,0);return}let h=Ut.tum[e]||(Ut.tum[e]=new Hl(.5,e)),u=ns[e].VY,p=Ut.R,f=h.bil;h.set(r,{lights:i||"av"},"verk"),f.dirt(Wh(r,s.fl)),f.lucka("dorr",n==="sp_dorr"?1:0),f.slap&&(f.slap.visible=!u[n]||n==="hel"||n==="sp_slap"||n==="sp_modell"||e==="buss"&&f.ledd);let[m,v,d,_]=u[n]||u.hel,g=!u[n]||n==="hel",y=g?[d[0]+f.mitt[0],d[1]+(f.mitt[2]||0),d[2]]:d,M=g?_*(f.mitt[3]||1+(f.mitt[1]-1)*.95):_,S=n==="wheels"?0:f.lift;Rn.aspect=o/a,Rn.clearViewOffset(),Rn.updateProjectionMatrix();let b=M*Math.max(1,1.45/Rn.aspect);Rn.position.set(y[0]+Math.sin(m)*Math.cos(v)*b,y[1]+S+Math.sin(v)*b,y[2]+Math.cos(m)*Math.cos(v)*b),Rn.lookAt(y[0],y[1]+S,y[2]);let x=p.getSize(new ot);(x.x<o||x.y<a)&&(p.setSize(Math.max(x.x,o),Math.max(x.y,a),!1),Ut.scen&&(Ut.scen.storlek=""));let T=p.getSize(new ot).y;p.setViewport(0,0,o,a),p.setScissor(0,0,o,a),p.setScissorTest(!0),p.render(h.s,Rn),c.clearRect(0,0,o,a),c.drawImage(p.domElement,0,T-a,o,a,0,0,o,a),p.setScissorTest(!1);let I=sn(o,a);I.getContext("2d").drawImage(t,0,0),Ut.kopior.size>60&&Ut.kopior.delete(Ut.kopior.keys().next().value),Ut.kopior.set(l,I),Ut.scen&&(Ut.scen.smuts=!0)}function Bv(s){let{duk:t,motor:e}=s,n=t.width,i=t.height,r=t.getContext("2d"),o="motor"+e+n+i,a=Ut.R;if(Ut.kopior.has(o)){r.drawImage(Ut.kopior.get(o),0,0);return}let l=new us,c=Dl(e),h=new ar("#ffffff",1.6);h.position.set(2,5,4),l.environment=Ut.env.verk,l.environmentIntensity=1.15,l.add(c,h);let u=Vl(1.15,.8,new _n({map:Ut.sk,transparent:!0,depthWrite:!1,toneMapped:!1}),.001,2);l.add(u);let p=new $n().setFromObject(c),f=p.getCenter(new B),m=.8,v=.36,d=Math.max(p.max.y*2.9,(p.max.x-p.min.x)*2.35)+.15;Rn.aspect=n/i,Rn.clearViewOffset(),Rn.near=.1,Rn.updateProjectionMatrix(),Rn.position.set(f.x+Math.sin(m)*Math.cos(v)*d,f.y+Math.sin(v)*d,f.z+Math.cos(m)*Math.cos(v)*d),Rn.lookAt(f.x,f.y-.01,f.z);let _=a.getSize(new ot);(_.x<n||_.y<i)&&(a.setSize(Math.max(_.x,n),Math.max(_.y,i),!1),Ut.scen&&(Ut.scen.storlek=""));let g=a.getSize(new ot).y;a.setViewport(0,0,n,i),a.setScissor(0,0,n,i),a.setScissorTest(!0),a.render(l,Rn),Rn.near=.5,r.clearRect(0,0,n,i),r.drawImage(a.domElement,0,g-i,n,i,0,0,n,i),a.setScissorTest(!1);let y=sn(n,i);y.getContext("2d").drawImage(t,0,0),Ut.kopior.set(o,y),Ut.scen&&(Ut.scen.smuts=!0)}function Of(){Ut&&Ut.ko.length&&!Ut.gar&&(Ut.gar=requestAnimationFrame(function s(){if(!Ut)return;let t=performance.now();for(;Ut.ko.length&&performance.now()-t<14;){let e=Ut.ko.shift();if(e.duk.isConnected||!e.vantat){if(!e.duk.isConnected){e.vantat=1,Ut.ko.push(e);break}Ov(e)}}Ut.scen&&Ut.scen.rita(),Ut.gar=Ut.ko.length?requestAnimationFrame(s):0}))}var Bf={typer:Object.keys(ns),kan(s){return!Bf.typer.includes(s)||window.HLK_INTE3D?!1:!!Uv()},miniatyr(s,t,e,n,i){let r=sn(300,e==="hel"?174:190);return r.className="bg-mini3",Ut.ko.push({duk:r,typ:s,c:JSON.parse(JSON.stringify(t)),vy:e||"hel",lys:n,fl:i}),Of(),r},motorbild(s){let t=sn(320,220);return t.className="bg-mini3",Ut.ko.push({duk:t,motor:s}),Of(),t},scen(s,t){t=t||"sport";let e=ns[t].kon,n=new Hl(1,t),i=Ut.R,r=new hn(24,1,.5,80),o=new ps(-1,1,1,-1,-50,50),a=-.25,l=.1,c=Gl.color,h=null,u="verk",p=null,f=null,m={},v=null,d=new An(4,4,{samples:0,type:Vn}),_=Hh(512,512,(F,k)=>{let J=F.createRadialGradient(k/2,k/2,10,k/2,k/2,k/2);J.addColorStop(0,"#c3ccd6"),J.addColorStop(.6,"#97a2af"),J.addColorStop(1,"#78838f"),F.fillStyle=J,F.fillRect(0,0,k,k),F.strokeStyle="rgba(255,255,255,.10)",F.lineWidth=1;for(let W=20;W<k/2;W+=5)F.beginPath(),F.arc(k/2,k/2,W,0,7),F.stroke();F.strokeStyle="#f2b91e",F.lineWidth=9,F.beginPath(),F.arc(k/2,k/2,k/2-13,0,7),F.stroke(),F.strokeStyle="#1d232b";for(let W=0;W<36;W++)F.beginPath(),F.arc(k/2,k/2,k/2-13,W/36*6.283,W/36*6.283+.087),F.stroke()});_.colorSpace=Ue,_.anisotropy=8;let g=new _n({map:_}),y={value:new ot(1,1)},M={value:1};g.onBeforeCompile=F=>{F.uniforms.sp={value:d.texture},F.uniforms.res=y,F.uniforms.mork=M,F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D sp; uniform vec2 res; uniform float mork;`).replace("#include <opaque_fragment>",`vec4 q = texture2D(sp, gl_FragCoord.xy / res) * .5; vec2 e = 1.6 / res; q += texture2D(sp, gl_FragCoord.xy / res + e * vec2(2., 1.)) * .25 + texture2D(sp, gl_FragCoord.xy / res - e * vec2(2., 1.)) * .25; outgoingLight = outgoingLight * mork * (1. - q.a * .34) + q.rgb * .34;
#include <opaque_fragment>`)};let S=new ut,b=new j(new On(2.62,96),g),x=new j(new _e(2.62,2.68,.1,96,1,!0),new qi({color:"#8b96a3",metalness:.9,roughness:.3}));b.rotation.x=-Math.PI/2,x.position.y=-.05;let T=Vl(7.4,6.4,new _n({map:Ut.nt,color:"#0a0d12",transparent:!0,opacity:.5,depthWrite:!1,toneMapped:!1}),-.1,0);S.add(b,x,T),n.s.add(S);let I=[-1,1].map(F=>{let k=new _e(.05,.75,3.4,28,1,!0);k.rotateZ(Math.PI/2),k.translate(1.7,0,0);let J={k:{value:1}},W=new j(k,new zn({uniforms:J,transparent:!0,depthWrite:!1,side:Ie,blending:Ji,vertexShader:"varying float x; void main(){ x = position.x / 3.4; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying float x; uniform float k; void main(){ gl_FragColor = vec4(1., .95, .78, k * pow(1. - clamp(x, 0., 1.), 1.6) * smoothstep(0., .06, x) * .15); }"}));return W.position.set(e[0],e[1],F*e[2]),W.renderOrder=5,n.bil.body.add(W),W});s.prepend(i.domElement);let R=F=>{u!=="verk"||F.target.closest("button")||(h=[F.clientX,F.clientY,a,l,F.pointerId],c=null)},U=F=>{!h||F.pointerId!==h[4]||(a=h[2]-(F.clientX-h[0])*.009,l=Math.max(.03,Math.min(.42,h[3]+(F.clientY-h[1])*.004)),H.smuts=!0)},G=()=>{h=null};s.addEventListener("pointerdown",R),window.addEventListener("pointermove",U),window.addEventListener("pointerup",G),window.addEventListener("pointercancel",G);let N={dorr:0,motor:0,bak:0},V=0,H={smuts:!0,storlek:"",bil:n.bil,oppna(F,k,J){N[F]=k?1:0;let W=ns[t].LUCKVY;k&&J!==!1&&W&&W[F]&&H.flik(null,W[F])},varv(F){V=F},satt(F,k,J){f=F,m=k,v=J||v;let W=u==="kor"&&m.natt;n.set(f,m,u==="kor"?W?"natt":"ute":"verk"),u!=="kor"&&(n.vag.position.x=u==="verk"?-n.bil.mitt[0]:0,S.scale.set(n.bil.mitt[1],1,n.bil.mitt[1]),n.bil.slap&&(n.bil.slap.rotation.z=0)),n.bil.dirt(Wh(f,v));let nt=m.lights&&m.lights!=="av";I.forEach(ht=>{ht.visible=nt&&u!=="kor"&&f.head!=="ingen",ht.material.uniforms.k.value=m.lights==="hel"?1.5:.8,ht.scale.set(m.lights==="hel"?1.25:.8,1,1),ht.rotation.z=m.lights==="hel"?0:-.1}),m.natt&&u==="kor"&&(n.s.environmentIntensity=1.4),H.smuts=!0},lage(F){if(u=F,F!=="verk")for(let k in N)N[k]=0,n.bil.oppet[k]&&n.bil.lucka(k,0);S.visible=F==="verk",n.sk.visible=!0,F==="verk"&&(n.vag.matrixAutoUpdate=!0,n.vag.position.set(0,0,0),n.vag.rotation.set(0,0,0),n.vag.scale.setScalar(1),c=c||Gl.color),H.smuts=!0},flik(F,k){c=k||(ns[t].FLIK||{})[F]||Gl[F]||Gl.color,Math.abs(c[0]-a)>Math.PI&&(a+=Math.sign(c[0]-a)*2*Math.PI),H.smuts=!0},vy(F,k){a=F,l=k,c=null,H.smuts=!0},matt(F){p=F,H.smuts=!0},smutsa(F){n.bil.dirt(Wh({dirt:F},v)),H.smuts=!0},blink(F){Object.assign(m,F),n.bil.blink(m),H.smuts=!0},skaka(F){n.bil.body.position.y=n.bil.lift+F/89,n.bil.oppet.motor&&(n.bil.motG.position.y=n.bil.motY+F/60,n.bil.motG.rotation.x=F/90),H.smuts=!0},rulla(F){n.bil.rulla(F),H.smuts=!0},slap(F){n.bil.slap&&(n.bil.slap.rotation.z=F)},vag(F,k,J,W,nt,ht,vt){let K=n.vag;K.matrixAutoUpdate=!1;let xt=new we,Ct=new we;xt.makeTranslation(F,ht-k,0).multiply(Ct.makeRotationZ(-J)).multiply(Ct.makeRotationX(.09)).multiply(Ct.makeRotationY(-.3)).multiply(Ct.makeScale(W/Math.cos(.3),W/Math.cos(.3),W/Math.cos(.3))),K.matrix.copy(xt),K.matrixWorldNeedsUpdate=!0,o.left=0,o.right=nt,o.top=ht,o.bottom=0,o.near=-900,o.far=900,o.position.set(0,0,0),o.updateProjectionMatrix(),H.smuts=!0},punkt(F){let k=new B(...F).applyMatrix4(n.bil.body.matrixWorld).project(r);return p?[(k.x*.5+.5)*p.w,(.5-k.y*.5)*p.h]:[0,0]},steg(F){for(let k in N){let J=n.bil.oppet[k];if(J!==N[k]){let W=F*1.6,nt=N[k]>J?Math.min(1,J+W):Math.max(0,J-W);n.bil.oppet[k]=nt;let ht=Object.assign({},n.bil.oppet);for(let vt in ht)n.bil.oppet[vt]=ht[vt]>=1?1:ht[vt]*ht[vt]*(3-2*ht[vt]);n.bil.stall(),Object.assign(n.bil.oppet,ht),H.smuts=!0}}if(V>40&&n.bil.oppet.motor&&n.bil.flakt&&(n.bil.flakt.rotation.x-=F*Math.min(26,4+V/160),H.smuts=!0),H.smuts&&F>0&&(Ut.trog=(Ut.trog||0)*.97+(F>.04?.03:0),Ut.trog>.6&&(Ut.kval||0)<3&&(Ut.kval=(Ut.kval||0)+1,Ut.trog=0)),c&&u==="verk"){let k=c[0]-a,J=c[1]-l;if(Math.abs(k)+Math.abs(J)>.002){let W=Math.min(1,F*5);a+=k*W,l+=J*W,H.smuts=!0}}H.rita()},rita(){if(!H.smuts||!p||!f||s.isConnected===!1)return;H.smuts=!1;let F=Ut.kval||0,k=Math.min([u==="kor"?1.5:2,1.35,1,1][F],window.devicePixelRatio||1),J=Math.max(2,Math.round(p.w*k)),W=Math.max(2,Math.round(p.h*k)),nt=J+"x"+W;if(H.storlek!==nt&&(H.storlek=nt,i.setSize(J,W,!1),d.setSize(Math.ceil(J/2),Math.ceil(W/2)),y.value.set(J,W)),i.setViewport(0,0,J,W),u==="kor"){i.render(n.s,o);return}let ht=u==="tvatt"?0:a,vt=u==="tvatt"?.035:l,Yt=89*p.u*(u==="tvatt"?1:.94*(n.bil.zoom||1)),K=p.h/(2*Yt*Math.tan(r.fov*Math.PI/360));r.aspect=p.w/p.h,r.position.set(Math.sin(ht)*Math.cos(vt)*K,.5+Math.sin(vt)*K,Math.cos(ht)*Math.cos(vt)*K),r.lookAt(0,.5,0);let xt=u==="tvatt"?p.my:Math.min(p.my,p.h-Yt*(2.95*n.bil.mitt[1]*Math.sin(vt)+.26));if(r.setViewOffset(p.w,p.h,p.w/2-p.mx,p.h/2-(xt-.5*Yt),p.w,p.h),r.updateMatrixWorld(),S.visible&&F>2)i.setRenderTarget(d),i.clear(),i.setRenderTarget(null);else if(S.visible){let Ct=n.vag,kt=[S,n.sk,n.ne,...I],Tt=kt.map(Ot=>Ot.visible);kt.forEach(Ot=>{Ot.visible=!1}),Ct.scale.y=-1,i.setRenderTarget(d),i.setViewport(0,0,d.width,d.height),i.clear(),i.render(n.s,r),i.setRenderTarget(null),Ct.scale.y=1,kt.forEach((Ot,Le)=>{Ot.visible=Tt[Le]}),i.setViewport(0,0,J,W),M.value=1}i.render(n.s,r)},slut(){s.removeEventListener("pointerdown",R),window.removeEventListener("pointermove",U),window.removeEventListener("pointerup",G),window.removeEventListener("pointercancel",G),i.domElement.remove(),d.dispose(),Ut&&Ut.scen===H&&(Ut.scen=null)},info:()=>i.info.render};return Ut.scen=H,H},slut(){if(!Ut)return;let s=Ut.R;Ut.ko.length=0,cancelAnimationFrame(Ut.gar||0),Ut=null;try{s.dispose(),s.forceContextLoss()}catch{}}};window.BIL3D=Bf;})();
