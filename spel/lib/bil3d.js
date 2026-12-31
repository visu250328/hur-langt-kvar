(()=>{var jf=0,wh=1,Qf=2;var Do=1,td=2,Ir=3,Ni=0,wn=1,Ee=2,ks=0,Lr=1,ci=2,Ah=3,Eh=4,ed=5;var Bs=100,nd=101,id=102,sd=103,rd=104,od=200,ad=201,ld=202,cd=203,Ch=204,Rh=205,hd=206,ud=207,fd=208,dd=209,pd=210,md=211,gd=212,_d=213,xd=214,Fa=0,Oa=1,ka=2,dr=3,Ba=4,za=5,Ga=6,Va=7,vl=0,vd=1,yd=2,Ui=0,Ph=1,Ih=2,Lh=3,Dh=4,Nh=5,Uh=6,No=7;var Fh=300,$i=301,fs=302,Uo=303,Fo=304,pr=1e3,Ci=1001,Ha=1002,tn=1003,yl=1004;var Oh=1005;var Fn=1006,Md=1007;var Ji=1008;var qn=1009,kh=1010,Bh=1011,Dr=1012,Ml=1013,yi=1014,zn=1015,jn=1016,bl=1017,Sl=1018,zs=1020,zh=35902,Gh=35899,Vh=1021,Hh=1022,Mi=1023,Pi=1026,Fi=1027,Tl=1028,wl=1029,ds=1030,Al=1031;var El=1033,Oo=33776,ko=33777,Bo=33778,zo=33779,Cl=35840,Rl=35841,Pl=35842,Il=35843,Ll=36196,Dl=37492,Nl=37496,Ul=37488,Fl=37489,Go=37490,Ol=37491,kl=37808,Bl=37809,zl=37810,Gl=37811,Vl=37812,Hl=37813,Wl=37814,Xl=37815,ql=37816,Yl=37817,Zl=37818,$l=37819,Jl=37820,Kl=37821,jl=36492,Ql=36494,tc=36495,ec=36283,nc=36284,Vo=36285,ic=36286;var to=2300,Wa=2301,Na=2302,uh=2303,fh=2400,dh=2401,ph=2402;var bd=3200;var Ho=0,Sd=1,Ki="",Se="srgb",eo="srgb-linear",no="linear",De="srgb";var Ua=7680;var Td=519,wd=512,Ad=513,Ed=514,Wh=515,Cd=516,Rd=517,Xh=518,qh=519,Yh=35044;var Zh="300 es",ri=2e3,mr=2001;function gp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var _p={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(_p.Float16Array=Float16Array);function xp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function io(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Pd(){let s=io("canvas");return s.style.display="block",s}var af={},gr=null;function so(...s){let t="THREE."+s.shift();gr?gr("log",t,...s):console.log(t,...s)}function Id(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function ee(...s){s=Id(s);let t="THREE."+s.shift();if(gr)gr("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Qt(...s){s=Id(s);let t="THREE."+s.shift();if(gr)gr("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function oi(...s){let t=s.join(" ");t in af||(af[t]=!0,ee(...s))}function Ld(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Dd={[Fa]:Fa,[ka]:Ga,[Ba]:Ba,[dr]:za,[Oa]:Oa,[Ga]:ka,[Va]:Va,[za]:dr},Ii=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},Rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Fc=Math.PI/180,ro=180/Math.PI;function ps(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Rn[s&255]+Rn[s>>8&255]+Rn[s>>16&255]+Rn[s>>24&255]+"-"+Rn[t&255]+Rn[t>>8&255]+"-"+Rn[t>>16&15|64]+Rn[t>>24&255]+"-"+Rn[e&63|128]+Rn[e>>8&255]+"-"+Rn[e>>16&255]+Rn[e>>24&255]+Rn[n&255]+Rn[n>>8&255]+Rn[n>>16&255]+Rn[n>>24&255]).toLowerCase()}function de(s,t,e){return Math.max(t,Math.min(e,s))}function vp(s,t){return(s%t+t)%t}function Oc(s,t,e){return(1-e)*s+e*t}function sc(s){return Math.pow(2,Math.floor(Math.log2(s)))}function rc(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nd(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=rc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Ud(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=rc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var tu=class tu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};tu.prototype.isVector2=!0;var lt=tu,Wn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(u!==v||l!==f||c!==p||h!==g){let m=l*f+c*p+h*g+u*v;m<0&&(f=-f,p=-p,g=-g,v=-v,m=-m);let _=1-a;if(m<.9995){let d=Math.acos(m),x=Math.sin(d);_=Math.sin(_*d)/x,a=Math.sin(a*d)/x,l=l*_+f*a,c=c*_+p*a,h=h*_+g*a,u=u*_+v*a}else{l=l*_+f*a,c=c*_+p*a,h=h*_+g*a,u=u*_+v*a;let d=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=d,c*=d,h*=d,u*=d}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*p-c*f,t[e+1]=l*g+h*f+c*u-a*p,t[e+2]=c*g+h*p+a*f-l*u,t[e+3]=h*g-a*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),f=l(n/2),p=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:ee("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-i)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(i+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},eu=class eu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(lf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(lf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return kc.copy(this).projectOnVector(t),this.sub(kc)}reflect(t){return this.sub(kc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(de(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};eu.prototype.isVector3=!0;var F=eu,kc=new F,lf=new Wn,nu=class nu{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],v=i[0],m=i[3],_=i[6],d=i[1],x=i[4],y=i[7],b=i[2],S=i[5],M=i[8];return r[0]=o*v+a*d+l*b,r[3]=o*m+a*x+l*S,r[6]=o*_+a*y+l*M,r[1]=c*v+h*d+u*b,r[4]=c*m+h*x+u*S,r[7]=c*_+h*y+u*M,r[2]=f*v+p*d+g*b,r[5]=f*m+p*x+g*S,r[8]=f*_+p*y+g*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,g=e*u+n*f+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(i*c-h*n)*v,t[2]=(a*n-i*o)*v,t[3]=f*v,t[4]=(h*e-i*l)*v,t[5]=(i*r-a*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bc.makeScale(t,e)),this}rotate(t){return oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bc.makeRotation(-t)),this}translate(t,e){return oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};nu.prototype.isMatrix3=!0;var oe=nu,Bc=new oe,cf=new oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),hf=new oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function yp(){let s={enabled:!0,workingColorSpace:eo,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===De&&(i.r=Xi(i.r),i.g=Xi(i.g),i.b=Xi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===De&&(i.r=fr(i.r),i.g=fr(i.g),i.b=fr(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ki?no:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[eo]:{primaries:t,whitePoint:n,transfer:no,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:t,whitePoint:n,transfer:De,toXYZ:cf,fromXYZ:hf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}}),s}var be=yp();function Xi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function fr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Zs,Xa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Zs===void 0&&(Zs=io("canvas")),Zs.width=t.width,Zs.height=t.height;let i=Zs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Zs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=io("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Xi(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xi(e[n]/255)*255):e[n]=Xi(e[n]);return{data:e,width:t.width,height:t.height}}else return ee("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Mp=0,_r=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Mp++}),this.uuid=ps(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(zc(i[o].image)):r.push(zc(i[o]))}else r=zc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function zc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Xa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(ee("Texture: Unable to serialize Texture."),{})}var bp=0,Gc=new F,On=class s extends Ii{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=Ci,i=Ci,r=Fn,o=Ji,a=Mi,l=qn,c=s.DEFAULT_ANISOTROPY,h=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bp++}),this.uuid=ps(),this.name="",this.source=new _r(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new lt(0,0),this.repeat=new lt(1,1),this.center=new lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gc).x}get height(){return this.source.getSize(Gc).y}get depth(){return this.source.getSize(Gc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ee(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ee(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pr:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case Ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pr:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case Ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Fh;On.DEFAULT_ANISOTROPY=1;var iu=class iu{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=de(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],_=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,y=(p+1)/2,b=(_+1)/2,S=(h+f)/4,M=(u+v)/4,T=(g+m)/4;return x>y&&x>b?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=S/n,r=M/n):y>b?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=S/i,r=T/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=M/r,i=T/r),this.set(n,i,r,e),this}let d=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(d)<.001&&(d=1),this.x=(m-g)/d,this.y=(u-v)/d,this.z=(f-h)/d,this.w=Math.acos((c+p+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(de(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};iu.prototype.isVector4=!0;var Oe=iu,qa=class extends Ii{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Oe(0,0,t,e),this.scissorTest=!1,this.viewport=new Oe(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new On({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new _r(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},kn=class extends qa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},oo=class extends On{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ya=class extends On{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=tn,this.minFilter=tn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var xl=class xl{constructor(t,e,n,i,r,o,a,l,c,h,u,f,p,g,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,f,p,g,v,m)}set(t,e,n,i,r,o,a,l,c,h,u,f,p,g,v,m){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=f,_[3]=p,_[7]=g,_[11]=v,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/$s.setFromMatrixColumn(t,0).length(),r=1/$s.setFromMatrixColumn(t,1).length(),o=1/$s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,g=c*h,v=c*u;e[0]=f+v*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,g=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,p=o*u,g=a*h,v=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*l,p=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sp,t,Tp)}lookAt(t,e,n){let i=this.elements;return Zn.subVectors(t,e),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),es.crossVectors(n,Zn),es.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),es.crossVectors(n,Zn)),es.normalize(),Qo.crossVectors(Zn,es),i[0]=es.x,i[4]=Qo.x,i[8]=Zn.x,i[1]=es.y,i[5]=Qo.y,i[9]=Zn.y,i[2]=es.z,i[6]=Qo.z,i[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],_=n[14],d=n[3],x=n[7],y=n[11],b=n[15],S=i[0],M=i[4],T=i[8],R=i[12],P=i[1],N=i[5],V=i[9],O=i[13],X=i[2],q=i[6],et=i[10],W=i[14],z=i[3],H=i[7],Q=i[11],ot=i[15];return r[0]=o*S+a*P+l*X+c*z,r[4]=o*M+a*N+l*q+c*H,r[8]=o*T+a*V+l*et+c*Q,r[12]=o*R+a*O+l*W+c*ot,r[1]=h*S+u*P+f*X+p*z,r[5]=h*M+u*N+f*q+p*H,r[9]=h*T+u*V+f*et+p*Q,r[13]=h*R+u*O+f*W+p*ot,r[2]=g*S+v*P+m*X+_*z,r[6]=g*M+v*N+m*q+_*H,r[10]=g*T+v*V+m*et+_*Q,r[14]=g*R+v*O+m*W+_*ot,r[3]=d*S+x*P+y*X+b*z,r[7]=d*M+x*N+y*q+b*H,r[11]=d*T+x*V+y*et+b*Q,r[15]=d*R+x*O+y*W+b*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],v=t[7],m=t[11],_=t[15],d=l*p-c*f,x=a*p-c*u,y=a*f-l*u,b=o*p-c*h,S=o*f-l*h,M=o*u-a*h;return e*(v*d-m*x+_*y)-n*(g*d-m*b+_*S)+i*(g*x-v*b+_*M)-r*(g*y-v*S+m*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],v=t[13],m=t[14],_=t[15],d=e*a-n*o,x=e*l-i*o,y=e*c-r*o,b=n*l-i*a,S=n*c-r*a,M=i*c-r*l,T=h*v-u*g,R=h*m-f*g,P=h*_-p*g,N=u*m-f*v,V=u*_-p*v,O=f*_-p*m,X=d*O-x*V+y*N+b*P-S*R+M*T;if(X===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/X;return t[0]=(a*O-l*V+c*N)*q,t[1]=(i*V-n*O-r*N)*q,t[2]=(v*M-m*S+_*b)*q,t[3]=(f*S-u*M-p*b)*q,t[4]=(l*P-o*O-c*R)*q,t[5]=(e*O-i*P+r*R)*q,t[6]=(m*y-g*M-_*x)*q,t[7]=(h*M-f*y+p*x)*q,t[8]=(o*V-a*P+c*T)*q,t[9]=(n*P-e*V-r*T)*q,t[10]=(g*S-v*y+_*d)*q,t[11]=(u*y-h*S-p*d)*q,t[12]=(a*R-o*N-l*T)*q,t[13]=(e*N-n*R+i*T)*q,t[14]=(v*x-g*b-m*d)*q,t[15]=(h*b-u*x+f*d)*q,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,g=r*u,v=o*h,m=o*u,_=a*u,d=l*c,x=l*h,y=l*u,b=n.x,S=n.y,M=n.z;return i[0]=(1-(v+_))*b,i[1]=(p+y)*b,i[2]=(g-x)*b,i[3]=0,i[4]=(p-y)*S,i[5]=(1-(f+_))*S,i[6]=(m+d)*S,i[7]=0,i[8]=(g+x)*M,i[9]=(m-d)*M,i[10]=(1-(f+v))*M,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=$s.set(i[0],i[1],i[2]).length(),a=$s.set(i[4],i[5],i[6]).length(),l=$s.set(i[8],i[9],i[10]).length();r<0&&(o=-o),mi.copy(this);let c=1/o,h=1/a,u=1/l;return mi.elements[0]*=c,mi.elements[1]*=c,mi.elements[2]*=c,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=u,mi.elements[9]*=u,mi.elements[10]*=u,e.setFromRotationMatrix(mi),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=ri,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),f=(e+t)/(e-t),p=(n+i)/(n-i),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===ri)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===mr)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ri,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),f=-(e+t)/(e-t),p=-(n+i)/(n-i),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===ri)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===mr)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};xl.prototype.isMatrix4=!0;var we=xl,$s=new F,mi=new we,Sp=new F(0,0,0),Tp=new F(1,1,1),es=new F,Qo=new F,Zn=new F,uf=new we,ff=new Wn,ai=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:ee("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return uf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ff.setFromEuler(this),this.setFromQuaternion(ff,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wp=0,df=new F,Js=new Wn,zi=new we,ta=new F,Gr=new F,Ap=new F,Ep=new Wn,pf=new F(1,0,0),mf=new F(0,1,0),gf=new F(0,0,1),_f={type:"added"},Cp={type:"removed"},Ks={type:"childadded",child:null},Vc={type:"childremoved",child:null},Hc=!0,Wc=!0,ln=class s extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new F,e=new ai,n=new Wn,i=new F(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new we},normalMatrix:{value:new oe}}),this.matrix=new we,this.matrixWorld=new we,this.matrixAutoUpdate=Hc,this.matrixWorldAutoUpdate=Wc,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.multiply(Js),this}rotateOnWorldAxis(t,e){return Js.setFromAxisAngle(t,e),this.quaternion.premultiply(Js),this}rotateX(t){return this.rotateOnAxis(pf,t)}rotateY(t){return this.rotateOnAxis(mf,t)}rotateZ(t){return this.rotateOnAxis(gf,t)}translateOnAxis(t,e){return df.copy(t).applyQuaternion(this.quaternion),this.position.add(df.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(pf,t)}translateY(t){return this.translateOnAxis(mf,t)}translateZ(t){return this.translateOnAxis(gf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ta.copy(t):ta.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Gr,ta,this.up):zi.lookAt(ta,Gr,this.up),this.quaternion.setFromRotationMatrix(zi),i&&(zi.extractRotation(i.matrixWorld),Js.setFromRotationMatrix(zi),this.quaternion.premultiply(Js.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_f),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null):Qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cp),Vc.child=t,this.dispatchEvent(Vc),Vc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_f),Ks.child=t,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,t,Ap),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,Ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Wc=t}};ln.DEFAULT_UP=new F(0,1,0);var tt=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rp={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),_=this._getHandJoint(c,v);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new tt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Fd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},As={h:0,s:0,l:0};function Xc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=be.workingColorSpace){return this.r=t,this.g=e,this.b=n,be.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=be.workingColorSpace){if(t=vp(t,1),e=de(e,0,1),n=de(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Xc(o,r,t+1/3),this.g=Xc(o,r,t),this.b=Xc(o,r,t-1/3)}return be.colorSpaceToWorking(this,i),this}setStyle(t,e=Se){function n(r){r!==void 0&&parseFloat(r)<1&&ee("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ee("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ee("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){let n=Fd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ee("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xi(t.r),this.g=Xi(t.g),this.b=Xi(t.b),this}copyLinearToSRGB(t){return this.r=fr(t.r),this.g=fr(t.g),this.b=fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return be.workingToColorSpace(Pn.copy(this),t),Math.round(de(Pn.r*255,0,255))*65536+Math.round(de(Pn.g*255,0,255))*256+Math.round(de(Pn.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.workingToColorSpace(Pn.copy(this),e);let n=Pn.r,i=Pn.g,r=Pn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=be.workingColorSpace){return be.workingToColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=Se){be.workingToColorSpace(Pn.copy(this),t);let e=Pn.r,n=Pn.g,i=Pn.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(As),gi.s===0&&(gi.h=As.h),As.s===0&&(As.h=gi.h);let n=Oc(gi.h,As.h,e),i=Oc(gi.s,As.s,e),r=Oc(gi.l,As.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new Kt;Kt.NAMES=Fd;var ao=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Kt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},qi=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_i=new F,Gi=new F,qc=new F,Vi=new F,js=new F,Qs=new F,xf=new F,Yc=new F,Zc=new F,$c=new F,Jc=new Oe,Kc=new Oe,jc=new Oe,yr=class s{constructor(t=new F,e=new F,n=new F){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),_i.subVectors(t,e),i.cross(_i);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){_i.subVectors(i,e),Gi.subVectors(n,e),qc.subVectors(t,e);let o=_i.dot(_i),a=_i.dot(Gi),l=_i.dot(qc),c=Gi.dot(Gi),h=Gi.dot(qc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,g=(o*h-a*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vi.x),l.addScaledVector(o,Vi.y),l.addScaledVector(a,Vi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Jc.setScalar(0),Kc.setScalar(0),jc.setScalar(0),Jc.fromBufferAttribute(t,e),Kc.fromBufferAttribute(t,n),jc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Jc,r.x),o.addScaledVector(Kc,r.y),o.addScaledVector(jc,r.z),o}static isFrontFacing(t,e,n,i){return _i.subVectors(n,e),Gi.subVectors(t,e),_i.cross(Gi).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),_i.cross(Gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;js.subVectors(i,n),Qs.subVectors(r,n),Yc.subVectors(t,n);let l=js.dot(Yc),c=Qs.dot(Yc);if(l<=0&&c<=0)return e.copy(n);Zc.subVectors(t,i);let h=js.dot(Zc),u=Qs.dot(Zc);if(h>=0&&u<=h)return e.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(js,o);$c.subVectors(t,r);let p=js.dot($c),g=Qs.dot($c);if(g>=0&&p<=g)return e.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Qs,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return xf.subVectors(r,i),a=(u-h)/(u-h+(p-g)),e.copy(i).addScaledVector(xf,a);let _=1/(m+v+f);return o=v*_,a=f*_,e.copy(n).addScaledVector(js,o).addScaledVector(Qs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xn=class{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,xi):xi.fromBufferAttribute(r,o),xi.applyMatrix4(t.matrixWorld),this.expandByPoint(xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ea.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ea.copy(n.boundingBox)),ea.applyMatrix4(t.matrixWorld),this.union(ea)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,xi),xi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Vr),na.subVectors(this.max,Vr),tr.subVectors(t.a,Vr),er.subVectors(t.b,Vr),nr.subVectors(t.c,Vr),!Qc(Pp,tr,er,nr,na)))return!1;ns.subVectors(er,tr),is.subVectors(nr,er),Es.subVectors(tr,nr);let e=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Es.z,Es.y,ns.z,0,-ns.x,is.z,0,-is.x,Es.z,0,-Es.x,-ns.y,ns.x,0,-is.y,is.x,0,-Es.y,Es.x,0];return Qc(e,tr,er,nr,na)?(ia.crossVectors(ns,is),e=[ia.x,ia.y,ia.z],Qc(e,tr,er,nr,na)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hi=[new F,new F,new F,new F,new F,new F,new F,new F],xi=new F,ea=new Xn,tr=new F,er=new F,nr=new F,ns=new F,is=new F,Es=new F,Vr=new F,na=new F,ia=new F,Cs=new F,Pp=[1,0,0,0,1,0,0,0,1];function Qc(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Cs.fromArray(s,r);let a=i.x*Math.abs(Cs.x)+i.y*Math.abs(Cs.y)+i.z*Math.abs(Cs.z),l=t.dot(Cs),c=e.dot(Cs),h=n.dot(Cs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var pn=new F,sa=new lt,Ip=0,Hn=class extends Ii{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ip++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yh,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=t!==void 0?rc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sa.fromBufferAttribute(this,e),sa.applyMatrix3(t),this.setXY(e,sa.x,sa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ud(t,this.array)}};var Mr=class extends Hn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var br=class extends Hn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends Hn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Lp=new Xn,Hr=new F,th=new F,Li=class{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Lp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hr.subVectors(t,this.center);let e=Hr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Hr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(th.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hr.copy(t.center).add(th)),this.expandByPoint(Hr.copy(t.center).sub(th))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Dp=0,si=new we,eh=new ln,ir=new F,$n=new Xn,Wr=new Xn,Ai=new F,ra=new F,oa=new F,Ae=class s extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gp(t)?br:Mr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new oe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,n){return si.makeTranslation(t,e,n),this.applyMatrix4(si),this}scale(t,e,n){return si.makeScale(t,e,n),this.applyMatrix4(si),this}lookAt(t){return eh.lookAt(t),eh.updateMatrix(),this.applyMatrix4(eh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ir).negate(),this.translate(ir.x,ir.y,ir.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new $t(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&ee("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];$n.setFromBufferAttribute(r),this.morphTargetsRelative?(ra.addVectors(this.boundingBox.min,$n.min),oa.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(ra),this.boundingBox.expandByPoint(oa)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Wr.setFromBufferAttribute(a),this.morphTargetsRelative?(ra.addVectors($n.min,Wr.min),oa.addVectors($n.max,Wr.max),$n.expandByPoint(ra),$n.expandByPoint(oa)):($n.expandByPoint(Wr.min),$n.expandByPoint(Wr.max))}$n.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Ai.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ai));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ai.fromBufferAttribute(a,c),l&&(ir.fromBufferAttribute(t,c),Ai.add(ir)),i=Math.max(i,n.distanceToSquared(Ai))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Hn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new F,l[R]=new F;let h=new F,u=new F,f=new F,p=new lt,g=new lt,v=new lt,m=new F,_=new F;function d(R,P,N){c[R]=c[P]=c[N]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,N),p.fromBufferAttribute(r,R),g.fromBufferAttribute(r,P),v.fromBufferAttribute(r,N),u.sub(h),f.sub(h),g.sub(p),v.sub(p);let V=1/(g.x*v.y-v.x*g.y);isFinite(V)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-g.y).multiplyScalar(V),_.copy(f).multiplyScalar(g.x).addScaledVector(u,-v.x).multiplyScalar(V),a[R].add(m),a[P].add(m),a[N].add(m),l[R].add(_),l[P].add(_),l[N].add(_))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,P=x.length;R<P;++R){let N=x[R],V=N.start,O=N.count;for(let X=V,q=Math.min(t.count,V+O);X<q;X+=3)d(t.getX(X+0),t.getX(X+1),t.getX(X+2))}let y=new F,b=new F,S=new F,M=new F;function T(R){S.fromBufferAttribute(i,R),M.copy(S);let P=a[R];y.copy(P),y.sub(S.multiplyScalar(S.dot(P))).normalize(),y.lengthSq()===0&&(Math.abs(M.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(M,y).normalize()),b.crossVectors(M,P);let V=b.dot(l[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,V)}for(let R=0,P=n.count;R<P;++R)c[R]&&T(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Hn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ai.fromBufferAttribute(t,e),Ai.normalize(),t.setXYZ(e,Ai.x,Ai.y,Ai.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?p=l[v]*a.data.stride+a.offset:p=l[v]*h;for(let _=0;_<h;_++)f[g++]=c[p++]}return new Hn(f,h,u)}if(this.index===null)return ee("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},lo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Yh,this.updateRanges=[],this.version=0,this.uuid=ps()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=vf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=vf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=ps()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var Un=new F,Sr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?rc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyMatrix4(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.applyNormalMatrix(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Un.fromBufferAttribute(this,e),Un.transformDirection(t),this.setXYZ(e,Un.x,Un.y,Un.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){so("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Hn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){so("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ud(t,this.data.array)}},nh=new F,Np=new F,Up=new oe,vi=class{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=nh.subVectors(n,e).cross(Np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(nh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Up.getNormalMatrix(t),i=this.coplanarPoint(nh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Fp=0,li=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ps(),this.name="",this.type="Material",this.blending=Lr,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ch,this.blendDst=Rh,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=dr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Td,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ua,this.stencilZFail=Ua,this.stencilZPass=Ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ee(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){ee(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new vi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new lt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},rs=class extends li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},sr,Xr=new F,rr=new F,or=new F,ar=new lt,qr=new lt,Od=new we,aa=new F,Yr=new F,la=new F,yf=new lt,ih=new lt,Mf=new lt,Is=class extends ln{constructor(t=new rs){if(super(),this.isSprite=!0,this.type="Sprite",sr===void 0){sr=new Ae;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new lo(e,5);sr.setIndex([0,1,2,0,2,3]),sr.setAttribute("position",new Sr(n,3,0,!1)),sr.setAttribute("uv",new Sr(n,2,3,!1))}this.geometry=sr,this.material=t,this.center=new lt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),rr.setFromMatrixScale(this.matrixWorld),Od.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),or.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rr.multiplyScalar(-or.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;ca(aa.set(-.5,-.5,0),or,o,rr,i,r),ca(Yr.set(.5,-.5,0),or,o,rr,i,r),ca(la.set(.5,.5,0),or,o,rr,i,r),yf.set(0,0),ih.set(1,0),Mf.set(1,1);let a=t.ray.intersectTriangle(aa,Yr,la,!1,Xr);if(a===null&&(ca(Yr.set(-.5,.5,0),or,o,rr,i,r),ih.set(0,1),a=t.ray.intersectTriangle(aa,la,Yr,!1,Xr),a===null))return;let l=t.ray.origin.distanceTo(Xr);l<t.near||l>t.far||e.push({distance:l,point:Xr.clone(),uv:yr.getInterpolation(Xr,aa,Yr,la,yf,ih,Mf,new lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ca(s,t,e,n,i,r){ar.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(qr.x=r*ar.x-i*ar.y,qr.y=i*ar.x+r*ar.y):qr.copy(ar),s.copy(t),s.x+=qr.x,s.y+=qr.y,s.applyMatrix4(Od)}var Wi=new F,sh=new F,ha=new F,ua=new F,Ls=class{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wi.copy(this.origin).addScaledVector(this.direction,e),Wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){sh.copy(t).add(e).multiplyScalar(.5),ha.copy(e).sub(t).normalize(),ua.copy(this.origin).sub(sh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ha),a=ua.dot(this.direction),l=-ua.dot(ha),c=ua.lengthSq(),h=Math.abs(1-o*o),u,f,p,g;if(h>0)if(u=o*l-a,f=o*a-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(sh).addScaledVector(ha,f),p}intersectSphere(t,e){if(t.radius<0)return null;Wi.subVectors(t.center,this.origin);let n=Wi.dot(this.direction),i=Wi.dot(Wi)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,i=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,i=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Wi)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,p=t.z-o.z,g=e.x-o.x,v=e.y-o.y,m=e.z-o.z,_=n.x-o.x,d=n.y-o.y,x=n.z-o.z,y=Math.abs(l),b=Math.abs(c),S=Math.abs(h),M,T,R,P,N,V,O,X,q,et,W,z;if(y>=b&&y>=S?(R=l,V=u,q=g,z=_,l>=0?(M=c,T=h,P=f,N=p,O=v,X=m,et=d,W=x):(M=h,T=c,P=p,N=f,O=m,X=v,et=x,W=d)):b>=S?(R=c,V=f,q=v,z=d,c>=0?(M=h,T=l,P=p,N=u,O=m,X=g,et=x,W=_):(M=l,T=h,P=u,N=p,O=g,X=m,et=_,W=x)):(R=h,V=p,q=m,z=x,h>=0?(M=l,T=c,P=u,N=f,O=g,X=v,et=_,W=d):(M=c,T=l,P=f,N=u,O=v,X=g,et=d,W=_)),R===0)return null;let H=M/R,Q=T/R,ot=1/R,At=P-H*V,Ft=N-Q*V,j=O-H*q,vt=X-Q*q,Lt=et-H*z,Xt=W-Q*z,pt=Lt*vt-Xt*j,qt=At*Xt-Ft*Lt,ze=j*Ft-vt*At;if(i){if(pt<0||qt<0||ze<0)return null}else if((pt<0||qt<0||ze<0)&&(pt>0||qt>0||ze>0))return null;let Yt=pt+qt+ze;if(Yt===0)return null;let he=ot*(pt*V+qt*q+ze*z);return(Yt>0?he<0:he>0)?null:this.at(he/Yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cn=class extends li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bf=new we,Rs=new Ls,fa=new Li,Sf=new F,da=new F,pa=new F,ma=new F,Tf=new F,wf=new F,Af=new F,ga=new lt,_a=new lt,xa=new lt,rh=new Oe,va=new Oe,Ef=new F,ya=new F,k=class extends ln{constructor(t=new Ae,e=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){va.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(rh.fromBufferAttribute(o[c],e),a?va.addScaledVector(rh,u):va.addScaledVector(rh.sub(n),u))}n.add(va)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(r),Rs.copy(t.ray).recast(t.near),!(fa.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(fa,Sf)===null||Rs.origin.distanceToSquared(Sf)>(t.far-t.near)**2))&&(bf.copy(r).invert(),Rs.copy(t.ray).applyMatrix4(bf),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Rs)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],_=o[m.materialIndex],d=Math.max(m.start,p.start),x=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=d,b=x;y<b;y+=3){let S=a.getX(y),M=a.getX(y+1),T=a.getX(y+2);i=Ma(this,_,t,n,c,h,u,S,M,T),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,_=v;m<_;m+=3){let d=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);i=Ma(this,o,t,n,c,h,u,d,x,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],_=o[m.materialIndex],d=Math.max(m.start,p.start),x=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=d,b=x;y<b;y+=3){let S=y,M=y+1,T=y+2;i=Ma(this,_,t,n,c,h,u,S,M,T),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,_=v;m<_;m+=3){let d=m,x=m+1,y=m+2;i=Ma(this,o,t,n,c,h,u,d,x,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}};function Op(s,t,e,n,i,r,o,a){let l;if(t.side===wn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Ni,a),l===null)return null;ya.copy(a),ya.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(ya);return c<e.near||c>e.far?null:{distance:c,point:ya.clone(),object:s}}function Ma(s,t,e,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,da),s.getVertexAttribute("position",l,pa),s.getVertexAttribute("position",c,ma);let h=Op(s,t,e,n,da,pa,ma,Ef);if(h){let u=new F;yr.getBarycoord(Ef,da,pa,ma,u),i&&(s.getVertexAttribute("uv",a,ga),s.getVertexAttribute("uv",l,_a),s.getVertexAttribute("uv",c,xa),h.uv=new lt().addScaledVector(ga,u.x).addScaledVector(_a,u.y).addScaledVector(xa,u.z)),r&&(s.getVertexAttribute("uv1",a,ga),s.getVertexAttribute("uv1",l,_a),s.getVertexAttribute("uv1",c,xa),h.uv1=new lt().addScaledVector(ga,u.x).addScaledVector(_a,u.y).addScaledVector(xa,u.z)),o&&(s.getVertexAttribute("normal",a,Tf),s.getVertexAttribute("normal",l,wf),s.getVertexAttribute("normal",c,Af),h.normal=new F().addScaledVector(Tf,u.x).addScaledVector(wf,u.y).addScaledVector(Af,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new F,materialIndex:0};yr.getNormal(da,pa,ma,f.normal),h.face=f,h.barycoord=u}return h}var co=class extends On{constructor(t=null,e=1,n=1,i,r,o,a,l,c=tn,h=tn,u,f){super(null,o,a,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tr=class extends Hn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},lr=new we,Cf=new we,ba=[],Rf=new Xn,kp=new we,Zr=new k,$r=new Li,ho=class extends k{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Tr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,kp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),Rf.copy(t.boundingBox).applyMatrix4(lr),this.boundingBox.union(Rf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,lr),$r.copy(t.boundingSphere).applyMatrix4(lr),this.boundingSphere.union($r)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Zr.geometry=this.geometry,Zr.material=this.material,Zr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),t.ray.intersectsSphere($r)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,lr),Cf.multiplyMatrices(n,lr),Zr.matrixWorld=Cf,Zr.raycast(t,ba);for(let o=0,a=ba.length;o<a;o++){let l=ba[o];l.instanceId=r,l.object=this,e.push(l)}ba.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Tr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new co(new Float32Array(i*this.count),i,this.count,Tl,zn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ps=new Li,Bp=new lt(.5,.5),Sa=new F,os=class{constructor(t=new vi,e=new vi,n=new vi,i=new vi,r=new vi,o=new vi){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],g=r[8],v=r[9],m=r[10],_=r[11],d=r[12],x=r[13],y=r[14],b=r[15];if(i[0].setComponents(c-o,p-h,_-g,b-d).normalize(),i[1].setComponents(c+o,p+h,_+g,b+d).normalize(),i[2].setComponents(c+a,p+u,_+v,b+x).normalize(),i[3].setComponents(c-a,p-u,_-v,b-x).normalize(),n)i[4].setComponents(l,f,m,y).normalize(),i[5].setComponents(c-l,p-f,_-m,b-y).normalize();else if(i[4].setComponents(c-l,p-f,_-m,b-y).normalize(),e===ri)i[5].setComponents(c+l,p+f,_+m,b+y).normalize();else if(e===mr)i[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(t){Ps.center.set(0,0,0);let e=Bp.distanceTo(t.center);return Ps.radius=.7071067811865476+e,Ps.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Sa.x=i.normal.x>0?t.max.x:t.min.x,Sa.y=i.normal.y>0?t.max.y:t.min.y,Sa.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Pf=new we,Za=class s{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];Pf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new os),n[i].setFromProjectionMatrix(Pf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new os),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var wr=class extends li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},$a=new F,Ja=new F,If=new we,Jr=new Ls,Ta=new Li,oh=new F,Lf=new F,Ka=class extends ln{constructor(t=new Ae,e=new wr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)$a.fromBufferAttribute(e,i-1),Ja.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=$a.distanceTo(Ja);t.setAttribute("lineDistance",new $t(n,1))}else ee("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(i),Ta.radius+=r,t.ray.intersectsSphere(Ta)===!1)return;If.copy(i).invert(),Jr.copy(t.ray).applyMatrix4(If);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=c){let _=h.getX(v),d=h.getX(v+1),x=wa(this,t,Jr,l,_,d,v);x&&e.push(x)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(p),_=wa(this,t,Jr,l,v,m,g-1);_&&e.push(_)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=c){let _=wa(this,t,Jr,l,v,v+1,v);_&&e.push(_)}if(this.isLineLoop){let v=wa(this,t,Jr,l,g-1,p,g-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function wa(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if($a.fromBufferAttribute(a,i),Ja.fromBufferAttribute(a,r),e.distanceSqToSegment($a,Ja,oh,Lf)>n)return;oh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(oh);if(!(c<t.near||c>t.far))return{distance:c,point:Lf.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var Df=new F,Nf=new F,uo=class extends Ka{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Df.fromBufferAttribute(e,i),Nf.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Df.distanceTo(Nf);t.setAttribute("lineDistance",new $t(n,1))}else ee("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ar=class extends li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Uf=new we,mh=new Ls,Aa=new Li,Ea=new F,fo=class extends ln{constructor(t=new Ae,e=new Ar){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Aa.copy(n.boundingSphere),Aa.applyMatrix4(i),Aa.radius+=r,t.ray.intersectsSphere(Aa)===!1)return;Uf.copy(i).invert(),mh.copy(t.ray).applyMatrix4(Uf);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=f,v=p;g<v;g++){let m=c.getX(g);Ea.fromBufferAttribute(u,m),Ff(Ea,m,l,i,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=f,v=p;g<v;g++)Ea.fromBufferAttribute(u,g),Ff(Ea,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ff(s,t,e,n,i,r,o){let a=mh.distanceSqToPoint(s);if(a<e){let l=new F;mh.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var po=class extends On{constructor(t=[],e=$i,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ne=class extends On{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yi=class extends On{constructor(t,e,n=yi,i,r,o,a=tn,l=tn,c,h=Pi,u=1){if(h!==Pi&&h!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _r(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},mo=class extends Yi{constructor(t,e=yi,n=$i,i,r,o=tn,a=tn,l,c=Pi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},go=class extends On{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Tn=class s extends Ae{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function g(v,m,_,d,x,y,b,S,M,T,R){let P=y/M,N=b/T,V=y/2,O=b/2,X=S/2,q=M+1,et=T+1,W=0,z=0,H=new F;for(let Q=0;Q<et;Q++){let ot=Q*N-O;for(let At=0;At<q;At++){let Ft=At*P-V;H[v]=Ft*d,H[m]=ot*x,H[_]=X,c.push(H.x,H.y,H.z),H[v]=0,H[m]=0,H[_]=S>0?1:-1,h.push(H.x,H.y,H.z),u.push(At/M),u.push(1-Q/T),W+=1}}for(let Q=0;Q<T;Q++)for(let ot=0;ot<M;ot++){let At=f+ot+q*Q,Ft=f+ot+q*(Q+1),j=f+(ot+1)+q*(Q+1),vt=f+(ot+1)+q*Q;l.push(At,Ft,vt),l.push(Ft,j,vt),z+=6}a.addGroup(p,z,R),p+=z,f+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},as=class s extends Ae{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,p=2*u+f,g=n*2+r,v=i+1,m=new F,_=new F;for(let d=0;d<=g;d++){let x=0,y=0,b=0,S=0;if(d<=n){let R=d/n,P=R*Math.PI/2;y=-h-t*Math.cos(P),b=t*Math.sin(P),S=-t*Math.cos(P),x=R*u}else if(d<=n+r){let R=(d-n)/r;y=-h+R*e,b=t,S=0,x=u+R*f}else{let R=(d-n-r)/n,P=R*Math.PI/2;y=h+t*Math.sin(P),b=t*Math.cos(P),S=t*Math.sin(P),x=u+f+R*u}let M=Math.max(0,Math.min(1,x/p)),T=0;d===0?T=-.5/i:d===g&&(T=.5/i);for(let R=0;R<=i;R++){let P=R/i,N=P*Math.PI*2,V=Math.sin(N),O=Math.cos(N);_.x=-b*O,_.y=y,_.z=b*V,a.push(_.x,_.y,_.z),m.set(-b*O,S,b*V),m.normalize(),l.push(m.x,m.y,m.z),c.push(P+T,M)}if(d>0){let R=(d-1)*v;for(let P=0;P<i;P++){let N=R+P,V=R+P+1,O=d*v+P,X=d*v+P+1;o.push(N,V,O),o.push(V,X,O)}}}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},en=class s extends Ae{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new F,h=new lt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*i;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(a,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ut=class s extends Ae{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,v=[],m=n/2,_=0;d(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(p,2));function d(){let y=new F,b=new F,S=0,M=(e-t)/n;for(let T=0;T<=r;T++){let R=[],P=T/r,N=P*(e-t)+t;for(let V=0;V<=i;V++){let O=V/i,X=O*l+a,q=Math.sin(X),et=Math.cos(X);b.x=N*q,b.y=-P*n+m,b.z=N*et,u.push(b.x,b.y,b.z),y.set(q,M,et).normalize(),f.push(y.x,y.y,y.z),p.push(O,1-P),R.push(g++)}v.push(R)}for(let T=0;T<i;T++)for(let R=0;R<r;R++){let P=v[R][T],N=v[R+1][T],V=v[R+1][T+1],O=v[R][T+1];(t>0||R!==0)&&(h.push(P,N,O),S+=3),(e>0||R!==r-1)&&(h.push(N,V,O),S+=3)}c.addGroup(_,S,0),_+=S}function x(y){let b=g,S=new lt,M=new F,T=0,R=y===!0?t:e,P=y===!0?1:-1;for(let V=1;V<=i;V++)u.push(0,m*P,0),f.push(0,P,0),p.push(.5,.5),g++;let N=g;for(let V=0;V<=i;V++){let X=V/i*l+a,q=Math.cos(X),et=Math.sin(X);M.x=R*et,M.y=m*P,M.z=R*q,u.push(M.x,M.y,M.z),f.push(0,P,0),S.x=q*.5+.5,S.y=et*.5*P+.5,p.push(S.x,S.y),g++}for(let V=0;V<i;V++){let O=b+V,X=N+V;y===!0?h.push(X,X+1,O):h.push(X+1,X,O),T+=3}c.addGroup(_,T,y===!0?1:2),_+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},In=class s extends Ut{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ja=class s extends Ae{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(d){let x=new F,y=new F,b=new F;for(let S=0;S<e.length;S+=3)p(e[S+0],x),p(e[S+1],y),p(e[S+2],b),l(x,y,b,d)}function l(d,x,y,b){let S=b+1,M=[];for(let T=0;T<=S;T++){M[T]=[];let R=d.clone().lerp(y,T/S),P=x.clone().lerp(y,T/S),N=S-T;for(let V=0;V<=N;V++)V===0&&T===S?M[T][V]=R:M[T][V]=R.clone().lerp(P,V/N)}for(let T=0;T<S;T++)for(let R=0;R<2*(S-T)-1;R++){let P=Math.floor(R/2);R%2===0?(f(M[T][P+1]),f(M[T+1][P]),f(M[T][P])):(f(M[T][P+1]),f(M[T+1][P+1]),f(M[T+1][P]))}}function c(d){let x=new F;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(d),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function h(){let d=new F;for(let x=0;x<r.length;x+=3){d.x=r[x+0],d.y=r[x+1],d.z=r[x+2];let y=m(d)/2/Math.PI+.5,b=_(d)/Math.PI+.5;o.push(y,1-b)}g(),u()}function u(){for(let d=0;d<o.length;d+=6){let x=o[d+0],y=o[d+2],b=o[d+4],S=Math.max(x,y,b),M=Math.min(x,y,b);S>.9&&M<.1&&(x<.2&&(o[d+0]+=1),y<.2&&(o[d+2]+=1),b<.2&&(o[d+4]+=1))}}function f(d){r.push(d.x,d.y,d.z)}function p(d,x){let y=d*3;x.x=t[y+0],x.y=t[y+1],x.z=t[y+2]}function g(){let d=new F,x=new F,y=new F,b=new F,S=new lt,M=new lt,T=new lt;for(let R=0,P=0;R<r.length;R+=9,P+=6){d.set(r[R+0],r[R+1],r[R+2]),x.set(r[R+3],r[R+4],r[R+5]),y.set(r[R+6],r[R+7],r[R+8]),S.set(o[P+0],o[P+1]),M.set(o[P+2],o[P+3]),T.set(o[P+4],o[P+5]),b.copy(d).add(x).add(y).divideScalar(3);let N=m(b);v(S,P+0,d,N),v(M,P+2,x,N),v(T,P+4,y,N)}}function v(d,x,y,b){b<0&&d.x===1&&(o[x]=d.x-1),y.x===0&&y.z===0&&(o[x]=b/2/Math.PI+.5)}function m(d){return Math.atan2(d.z,-d.x)}function _(d){return Math.atan2(-d.y,Math.sqrt(d.x*d.x+d.z*d.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ee("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,p=(o-h)/f;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new lt:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new F,i=[],r=[],o=[],a=new F,l=new we;for(let p=0;p<=t;p++){let g=p/t;i[p]=this.getTangentAt(g,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(de(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(de(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Er=class extends Jn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new lt){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Qa=class extends Er{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $h(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,i(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var Of=new F,kf=new F,ah=new $h,lh=new $h,ch=new $h,je=class extends Jn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new F){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(kf.subVectors(i[0],i[1]).add(i[0]),c=kf);let u=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Of.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Of),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),ah.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),lh.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),ch.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(ah.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),lh.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),ch.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(ah.calc(l),lh.calc(l),ch.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new F().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Bf(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function zp(s,t){let e=1-s;return e*e*t}function Gp(s,t){return 2*(1-s)*s*t}function Vp(s,t){return s*s*t}function jr(s,t,e,n){return zp(s,t)+Gp(s,e)+Vp(s,n)}function Hp(s,t){let e=1-s;return e*e*e*t}function Wp(s,t){let e=1-s;return 3*e*e*s*t}function Xp(s,t){return 3*(1-s)*s*s*t}function qp(s,t){return s*s*s*t}function Qr(s,t,e,n,i){return Hp(s,t)+Wp(s,e)+Xp(s,n)+qp(s,i)}var _o=class extends Jn{constructor(t=new lt,e=new lt,n=new lt,i=new lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new lt){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(t,i.x,r.x,o.x,a.x),Qr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},tl=class extends Jn{constructor(t=new F,e=new F,n=new F,i=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new F){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Qr(t,i.x,r.x,o.x,a.x),Qr(t,i.y,r.y,o.y,a.y),Qr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xo=class extends Jn{constructor(t=new lt,e=new lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends Jn{constructor(t=new F,e=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new F){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new F){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends Jn{constructor(t=new lt,e=new lt,n=new lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new lt){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(jr(t,i.x,r.x,o.x),jr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends Jn{constructor(t=new F,e=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new F){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(jr(t,i.x,r.x,o.x),jr(t,i.y,r.y,o.y),jr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mo=class extends Jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new lt){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(Bf(a,l.x,c.x,h.x,u.x),Bf(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new lt().fromArray(i))}return this}},nl=Object.freeze({__proto__:null,ArcCurve:Qa,CatmullRomCurve3:je,CubicBezierCurve:_o,CubicBezierCurve3:tl,EllipseCurve:Er,LineCurve:xo,LineCurve3:el,QuadraticBezierCurve:vo,QuadraticBezierCurve3:yo,SplineCurve:Mo}),il=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new nl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Zi=class extends il{constructor(t){super(),this.type="Path",this.currentPoint=new lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new xo(this.currentPoint.clone(),new lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new vo(this.currentPoint.clone(),new lt(t,e),new lt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new _o(this.currentPoint.clone(),new lt(t,e),new lt(n,i),new lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Mo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new Er(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$e=class extends Zi{constructor(t){super(t),this.uuid=ps(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Zi().fromJSON(i))}return this}};function Yp(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=kd(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=jp(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,u=l;for(let f=e;f<i;f+=e){let p=s[f],g=s[f+1];p<a&&(a=p),g<l&&(l=g),p>h&&(h=p),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return bo(r,o,e,a,l,c,0),o}function kd(s,t,e,n,i){let r;if(i===cm(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=zf(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=zf(o/n|0,s[o],s[o+1],r);return r&&Cr(r,r.next)&&(To(r),r=r.next),r}function Ds(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Cr(e,e.next)||Qe(e.prev,e,e.next)===0)){if(To(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function bo(s,t,e,n,i,r,o){if(!s)return;!o&&r&&im(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?$p(s,n,i,r):Zp(s)){t.push(l.i,s.i,c.i),To(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Jp(Ds(s),t),bo(s,t,e,n,i,r,2)):o===2&&Kp(s,t,e,n,i,r):bo(Ds(s),t,e,n,i,r,1);break}}}function Zp(s){let t=s.prev,e=s,n=s.next;if(Qe(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),f=Math.max(i,r,o),p=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=p&&Kr(i,a,r,l,o,c,g.x,g.y)&&Qe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function $p(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Qe(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,f=o.y,p=Math.min(a,l,c),g=Math.min(h,u,f),v=Math.max(a,l,c),m=Math.max(h,u,f),_=gh(p,g,t,e,n),d=gh(v,m,t,e,n),x=s.prevZ,y=s.nextZ;for(;x&&x.z>=_&&y&&y.z<=d;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Kr(a,h,l,u,c,f,x.x,x.y)&&Qe(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&Kr(a,h,l,u,c,f,y.x,y.y)&&Qe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=_;){if(x.x>=p&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Kr(a,h,l,u,c,f,x.x,x.y)&&Qe(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=d;){if(y.x>=p&&y.x<=v&&y.y>=g&&y.y<=m&&y!==i&&y!==o&&Kr(a,h,l,u,c,f,y.x,y.y)&&Qe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Jp(s,t){let e=s;do{let n=e.prev,i=e.next.next;!Cr(n,i)&&zd(n,e,e.next,i)&&So(n,i)&&So(i,n)&&(t.push(n.i,e.i,i.i),To(e),To(e.next),e=s=i),e=e.next}while(e!==s);return Ds(e)}function Kp(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&om(o,a)){let l=Gd(o,a);o=Ds(o,o.next),l=Ds(l,l.next),bo(o,t,e,n,i,r,0),bo(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function jp(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=kd(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(rm(c))}i.sort(Qp);for(let r=0;r<i.length;r++)e=tm(i[r],e);return e}function Qp(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function tm(s,t){let e=em(s,t);if(!e)return t;let n=Gd(e,s);return Ds(n,n.next),Ds(e,e.next)}function em(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(Cr(s,e))return e;do{if(Cr(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Bd(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);So(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&nm(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function nm(s,t){return Qe(s.prev,s,t.prev)<0&&Qe(t.next,s,s.next)<0}function im(s,t,e,n){let i=s;do i.z===0&&(i.z=gh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,sm(i)}function sm(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function gh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function rm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Bd(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Kr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&Bd(s,t,e,n,i,r,o,a)}function om(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!am(s,t)&&(So(s,t)&&So(t,s)&&lm(s,t)&&(Qe(s.prev,s,t.prev)||Qe(s,t.prev,t))||Cr(s,t)&&Qe(s.prev,s,s.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Cr(s,t){return s.x===t.x&&s.y===t.y}function zd(s,t,e,n){let i=Ra(Qe(s,t,e)),r=Ra(Qe(s,t,n)),o=Ra(Qe(e,n,s)),a=Ra(Qe(e,n,t));return!!(i!==r&&o!==a||i===0&&Ca(s,e,t)||r===0&&Ca(s,n,t)||o===0&&Ca(e,s,n)||a===0&&Ca(e,t,n))}function Ca(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Ra(s){return s>0?1:s<0?-1:0}function am(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&zd(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function So(s,t){return Qe(s.prev,s,s.next)<0?Qe(s,t,s.next)>=0&&Qe(s,s.prev,t)>=0:Qe(s,t,s.prev)<0||Qe(s,s.next,t)<0}function lm(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Gd(s,t){let e=_h(s.i,s.x,s.y),n=_h(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function zf(s,t,e,n){let i=_h(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function To(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function _h(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function cm(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var xh=class{static triangulate(t,e,n=2){return Yp(t,e,n)}},Ri=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Gf(t),Vf(n,t);let o=t.length;e.forEach(Gf);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,Vf(n,e[l]);let a=xh.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Gf(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Vf(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var hn=class s extends Ae{constructor(t=new $e([new lt(.5,.5),new lt(-.5,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new $t(i,3)),this.setAttribute("uv",new $t(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,d=e.UVGenerator!==void 0?e.UVGenerator:hm,x,y=!1,b,S,M,T;if(_){x=_.getSpacedPoints(h),y=!0,f=!1;let at=_.isCatmullRomCurve3?_.closed:!1;b=_.computeFrenetFrames(h,at),S=new F,M=new F,T=new F}f||(m=0,p=0,g=0,v=0);let R=a.extractPoints(c),P=R.shape,N=R.holes;!Ri.isClockWise(P)&&(P=P.reverse());for(let at=0,_t=N.length;at<_t;at++){let dt=N[at];Ri.isClockWise(dt)&&(N[at]=dt.reverse())}function O(at){let dt=10000000000000001e-36,Ot=at[0];for(let St=1;St<=at.length;St++){let ae=St%at.length,Zt=at[ae],ge=Zt.x-Ot.x,ye=Zt.y-Ot.y,Pe=ge*ge+ye*ye,G=Math.max(Math.abs(Zt.x),Math.abs(Zt.y),Math.abs(Ot.x),Math.abs(Ot.y)),fn=dt*G*G;if(Pe<=fn){at.splice(ae,1),St--;continue}Ot=Zt}}O(P),N.forEach(O);let X=N.length,q=P;for(let at=0;at<X;at++){let _t=N[at];P=P.concat(_t)}function et(at,_t,dt){return _t||Qt("ExtrudeGeometry: vec does not exist"),at.clone().addScaledVector(_t,dt)}let W=P.length;function z(at,_t,dt){let Ot,St,ae,Zt=at.x-_t.x,ge=at.y-_t.y,ye=dt.x-at.x,Pe=dt.y-at.y,G=Zt*Zt+ge*ge,fn=Zt*Pe-ge*ye;if(Math.abs(fn)>Number.EPSILON){let _e=Math.sqrt(G),Ge=Math.sqrt(ye*ye+Pe*Pe),mt=_t.x-ge/_e,on=_t.y+Zt/_e,te=dt.x-Pe/Ge,re=dt.y+ye/Ge,L=((te-mt)*Pe-(re-on)*ye)/(Zt*Pe-ge*ye);Ot=mt+Zt*L-at.x,St=on+ge*L-at.y;let E=Ot*Ot+St*St;if(E<=2)return new lt(Ot,St);ae=Math.sqrt(E/2)}else{let _e=!1;Zt>Number.EPSILON?ye>Number.EPSILON&&(_e=!0):Zt<-Number.EPSILON?ye<-Number.EPSILON&&(_e=!0):Math.sign(ge)===Math.sign(Pe)&&(_e=!0),_e?(Ot=-ge,St=Zt,ae=Math.sqrt(G)):(Ot=Zt,St=ge,ae=Math.sqrt(G/2))}return new lt(Ot/ae,St/ae)}let H=[];for(let at=0,_t=q.length,dt=_t-1,Ot=at+1;at<_t;at++,dt++,Ot++)dt===_t&&(dt=0),Ot===_t&&(Ot=0),H[at]=z(q[at],q[dt],q[Ot]);let Q=[],ot,At=H.concat();for(let at=0,_t=X;at<_t;at++){let dt=N[at];ot=[];for(let Ot=0,St=dt.length,ae=St-1,Zt=Ot+1;Ot<St;Ot++,ae++,Zt++)ae===St&&(ae=0),Zt===St&&(Zt=0),ot[Ot]=z(dt[Ot],dt[ae],dt[Zt]);Q.push(ot),At=At.concat(ot)}let Ft;if(m===0)Ft=Ri.triangulateShape(q,N);else{let at=[],_t=[];for(let dt=0;dt<m;dt++){let Ot=dt/m,St=p*Math.cos(Ot*Math.PI/2),ae=g*Math.sin(Ot*Math.PI/2)+v;for(let Zt=0,ge=q.length;Zt<ge;Zt++){let ye=et(q[Zt],H[Zt],ae);qt(ye.x,ye.y,-St),Ot===0&&at.push(ye)}for(let Zt=0,ge=X;Zt<ge;Zt++){let ye=N[Zt];ot=Q[Zt];let Pe=[];for(let G=0,fn=ye.length;G<fn;G++){let _e=et(ye[G],ot[G],ae);qt(_e.x,_e.y,-St),Ot===0&&Pe.push(_e)}Ot===0&&_t.push(Pe)}}Ft=Ri.triangulateShape(at,_t)}let j=Ft.length,vt=g+v;for(let at=0;at<W;at++){let _t=f?et(P[at],At[at],vt):P[at];y?(M.copy(b.normals[0]).multiplyScalar(_t.x),S.copy(b.binormals[0]).multiplyScalar(_t.y),T.copy(x[0]).add(M).add(S),qt(T.x,T.y,T.z)):qt(_t.x,_t.y,0)}for(let at=1;at<=h;at++)for(let _t=0;_t<W;_t++){let dt=f?et(P[_t],At[_t],vt):P[_t];y?(M.copy(b.normals[at]).multiplyScalar(dt.x),S.copy(b.binormals[at]).multiplyScalar(dt.y),T.copy(x[at]).add(M).add(S),qt(T.x,T.y,T.z)):qt(dt.x,dt.y,u/h*at)}for(let at=m-1;at>=0;at--){let _t=at/m,dt=p*Math.cos(_t*Math.PI/2),Ot=g*Math.sin(_t*Math.PI/2)+v;for(let St=0,ae=q.length;St<ae;St++){let Zt=et(q[St],H[St],Ot);qt(Zt.x,Zt.y,u+dt)}for(let St=0,ae=N.length;St<ae;St++){let Zt=N[St];ot=Q[St];for(let ge=0,ye=Zt.length;ge<ye;ge++){let Pe=et(Zt[ge],ot[ge],Ot);y?qt(Pe.x,Pe.y+x[h-1].y,x[h-1].x+dt):qt(Pe.x,Pe.y,u+dt)}}}Lt(),Xt();function Lt(){let at=i.length/3;if(f){let _t=0,dt=W*_t;for(let Ot=0;Ot<j;Ot++){let St=Ft[Ot];ze(St[2]+dt,St[1]+dt,St[0]+dt)}_t=h+m*2,dt=W*_t;for(let Ot=0;Ot<j;Ot++){let St=Ft[Ot];ze(St[0]+dt,St[1]+dt,St[2]+dt)}}else{for(let _t=0;_t<j;_t++){let dt=Ft[_t];ze(dt[2],dt[1],dt[0])}for(let _t=0;_t<j;_t++){let dt=Ft[_t];ze(dt[0]+W*h,dt[1]+W*h,dt[2]+W*h)}}n.addGroup(at,i.length/3-at,0)}function Xt(){let at=i.length/3,_t=0;pt(q,_t),_t+=q.length;for(let dt=0,Ot=N.length;dt<Ot;dt++){let St=N[dt];pt(St,_t),_t+=St.length}n.addGroup(at,i.length/3-at,1)}function pt(at,_t){let dt=at.length;for(;--dt>=0;){let Ot=dt,St=dt-1;St<0&&(St=at.length-1);for(let ae=0,Zt=h+m*2;ae<Zt;ae++){let ge=W*ae,ye=W*(ae+1),Pe=_t+Ot+ge,G=_t+St+ge,fn=_t+St+ye,_e=_t+Ot+ye;Yt(Pe,G,fn,_e)}}}function qt(at,_t,dt){l.push(at),l.push(_t),l.push(dt)}function ze(at,_t,dt){he(at),he(_t),he(dt);let Ot=i.length/3,St=d.generateTopUV(n,i,Ot-3,Ot-2,Ot-1);Ce(St[0]),Ce(St[1]),Ce(St[2])}function Yt(at,_t,dt,Ot){he(at),he(_t),he(Ot),he(_t),he(dt),he(Ot);let St=i.length/3,ae=d.generateSideWallUV(n,i,St-6,St-3,St-2,St-1);Ce(ae[0]),Ce(ae[1]),Ce(ae[3]),Ce(ae[1]),Ce(ae[2]),Ce(ae[3])}function he(at){i.push(l[at*3+0]),i.push(l[at*3+1]),i.push(l[at*3+2])}function Ce(at){r.push(at.x),r.push(at.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return um(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new nl[i.type]().fromJSON(i)),new s(n,t.options)}},hm={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new lt(r,o),new lt(a,l),new lt(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[i*3],p=t[i*3+1],g=t[i*3+2],v=t[r*3],m=t[r*3+1],_=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new lt(o,1-l),new lt(c,1-u),new lt(f,1-g),new lt(v,1-_)]:[new lt(a,1-l),new lt(h,1-u),new lt(p,1-g),new lt(m,1-_)]}};function um(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var wo=class s extends ja{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ao=class s extends Ae{constructor(t=[new lt(0,-.5),new lt(.5,0),new lt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=de(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new F,f=new lt,p=new F,g=new F,v=new F,m=0,_=0;for(let d=0;d<=t.length-1;d++)switch(d){case 0:m=t[d+1].x-t[d].x,_=t[d+1].y-t[d].y,p.x=_*1,p.y=-m,p.z=_*0,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[d+1].x-t[d].x,_=t[d+1].y-t[d].y,p.x=_*1,p.y=-m,p.z=_*0,g.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(g)}for(let d=0;d<=e;d++){let x=n+d*h*i,y=Math.sin(x),b=Math.cos(x);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*b,o.push(u.x,u.y,u.z),f.x=d/e,f.y=S/(t.length-1),a.push(f.x,f.y);let M=l[3*S+0]*y,T=l[3*S+1],R=l[3*S+0]*b;c.push(M,T,R)}}for(let d=0;d<e;d++)for(let x=0;x<t.length-1;x++){let y=x+d*t.length,b=y,S=y+t.length,M=y+t.length+1,T=y+1;r.push(b,S,T),r.push(M,T,S)}this.setIndex(r),this.setAttribute("position",new $t(o,3)),this.setAttribute("uv",new $t(a,2)),this.setAttribute("normal",new $t(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var gn=class s extends Ae{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,f=e/l,p=[],g=[],v=[],m=[];for(let _=0;_<h;_++){let d=_*f-o;for(let x=0;x<c;x++){let y=x*u-r;g.push(y,-d,0),v.push(0,0,1),m.push(x/a),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let d=0;d<a;d++){let x=d+c*_,y=d+c*(_+1),b=d+1+c*(_+1),S=d+1+c*_;p.push(x,y,S),p.push(y,b,S)}this.setIndex(p),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var Eo=class s extends Ae{constructor(t=new $e([new lt(0,.5),new lt(-.5,-.5),new lt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new $t(i,3)),this.setAttribute("normal",new $t(r,3)),this.setAttribute("uv",new $t(o,2));function c(h){let u=i.length/3,f=h.extractPoints(e),p=f.shape,g=f.holes;Ri.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,_=g.length;m<_;m++){let d=g[m];Ri.isClockWise(d)===!0&&(g[m]=d.reverse())}let v=Ri.triangulateShape(p,g);for(let m=0,_=g.length;m<_;m++){let d=g[m];p=p.concat(d)}for(let m=0,_=p.length;m<_;m++){let d=p[m];i.push(d.x,d.y,0),r.push(0,0,1),o.push(d.x,d.y)}for(let m=0,_=v.length;m<_;m++){let d=v[m],x=d[0]+u,y=d[1]+u,b=d[2]+u;n.push(x,y,b),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return fm(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function fm(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Ue=class s extends Ae{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,f=new F,p=[],g=[],v=[],m=[];for(let _=0;_<=n;_++){let d=[],x=_/n,y=o+x*a,b=t*Math.cos(y),S=Math.sqrt(t*t-b*b),M=0;_===0&&o===0?M=.5/e:_===n&&l===Math.PI&&(M=-.5/e);for(let T=0;T<=e;T++){let R=T/e,P=i+R*r;u.x=-S*Math.cos(P),u.y=b,u.z=S*Math.sin(P),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(R+M,1-x),d.push(c++)}h.push(d)}for(let _=0;_<n;_++)for(let d=0;d<e;d++){let x=h[_][d+1],y=h[_][d],b=h[_+1][d],S=h[_+1][d+1];(_!==0||o>0)&&p.push(x,y,S),(_!==n-1||l<Math.PI)&&p.push(y,b,S)}this.setIndex(p),this.setAttribute("position",new $t(g,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Jt=class s extends Ae{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],f=new F,p=new F,g=new F;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let _=0;_<=i;_++){let d=_/i*r;p.x=(t+e*Math.cos(m))*Math.cos(d),p.y=(t+e*Math.cos(m))*Math.sin(d),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),f.x=t*Math.cos(d),f.y=t*Math.sin(d),g.subVectors(p,f).normalize(),h.push(g.x,g.y,g.z),u.push(_/i),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){let _=(i+1)*v+m-1,d=(i+1)*(v-1)+m-1,x=(i+1)*(v-1)+m,y=(i+1)*v+m;l.push(_,d,y),l.push(d,x,y)}this.setIndex(l),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var nn=class s extends Ae{constructor(t=new yo(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new lt,h=new F,u=[],f=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(p,2));function v(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),d(),_()}function m(x){h=t.getPointAt(x/e,h);let y=o.normals[x],b=o.binormals[x];for(let S=0;S<=i;S++){let M=S/i*Math.PI*2,T=Math.sin(M),R=-Math.cos(M);l.x=R*y.x+T*b.x,l.y=R*y.y+T*b.y,l.z=R*y.z+T*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function _(){for(let x=1;x<=e;x++)for(let y=1;y<=i;y++){let b=(i+1)*(x-1)+(y-1),S=(i+1)*x+(y-1),M=(i+1)*x+y,T=(i+1)*(x-1)+y;g.push(b,S,T),g.push(S,M,T)}}function d(){for(let x=0;x<=e;x++)for(let y=0;y<=i;y++)c.x=x/e,c.y=y/i,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new nl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Gs(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(Hf(i))i.isRenderTargetTexture?(ee("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(Hf(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Ln(s){let t={};for(let e=0;e<s.length;e++){let n=Gs(s[e]);for(let i in n)t[i]=n[i]}return t}function Hf(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function dm(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Jh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:be.workingColorSpace}var Vd={clone:Gs,merge:Ln},pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pm,this.fragmentShader=mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=dm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Kt().setHex(i.value);break;case"v2":this.uniforms[n].value=new lt().fromArray(i.value);break;case"v3":this.uniforms[n].value=new F().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Oe().fromArray(i.value);break;case"m3":this.uniforms[n].value=new oe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new we().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},sl=class extends Bn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Di=class extends li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Kt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},le=class extends Di{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new lt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Kt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Kt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Kt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return de(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Co=class extends li{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=vl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},rl=class extends li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ol=class extends li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function cr(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Pa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ls=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},al=class extends ls{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fh,endingEnd:fh}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case dh:r=t,a=2*e-n;break;case ph:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case dh:o=t,l=2*n-e;break;case ph:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(i-e),v=g*g,m=v*g,_=-f*m+2*f*v-f*g,d=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,x=(-1-p)*m+(1.5+p)*v+.5*g,y=p*m-p*v;for(let b=0;b!==a;++b)r[b]=_*o[h+b]+d*o[c+b]+x*o[l+b]+y*o[u+b];return r}},ll=class extends ls{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},cl=class extends ls{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},hl=class extends ls{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(i-e),v=1-g;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*g;return r}let f=a*2,p=t-1;for(let g=0;g!==a;++g){let v=o[c+g],m=o[l+g],_=p*f+g*2,d=u[_],x=u[_+1],y=t*f+g*2,b=h[y],S=h[y+1],M=_m(n,e,d,b,i);r[g]=Hd(M,v,x,S,m)}return r}};function Hd(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function gm(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function _m(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=Hd(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=gm(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Kn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cr(e,this.TimeBufferType),this.values=cr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:cr(t.times,Array),values:cr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),Pa(t.settings)&&(n.settings={inTangents:cr(t.settings.inTangents,Array),outTangents:cr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new hl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case to:e=this.InterpolantFactoryMethodDiscrete;break;case Wa:e=this.InterpolantFactoryMethodLinear;break;case Na:e=this.InterpolantFactoryMethodSmooth;break;case uh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ee("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return to;case this.InterpolantFactoryMethodLinear:return Wa;case this.InterpolantFactoryMethodSmooth:return Na;case this.InterpolantFactoryMethodBezier:return uh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;Pa(this.settings)&&(Wf(this.settings.inTangents,t),Wf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;Pa(this.settings)&&(Xf(this.settings.inTangents,t),Xf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Qt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Qt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Qt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&xp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Qt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Na,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[p+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,Pa(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function Wf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function Xf(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=Wa;var cs=class extends Kn{constructor(t,e,n){super(t,e,n)}};cs.prototype.ValueTypeName="bool";cs.prototype.ValueBufferType=Array;cs.prototype.DefaultInterpolation=to;cs.prototype.InterpolantFactoryMethodLinear=void 0;cs.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends Kn{constructor(t,e,n,i){super(t,e,n,i)}};ul.prototype.ValueTypeName="color";var fl=class extends Kn{constructor(t,e,n,i){super(t,e,n,i)}};fl.prototype.ValueTypeName="number";var dl=class extends ls{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Wn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ro=class extends Kn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new dl(this.times,this.values,this.getValueSize(),t)}};Ro.prototype.ValueTypeName="quaternion";Ro.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends Kn{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=to;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Kn{constructor(t,e,n,i){super(t,e,n,i)}};pl.prototype.ValueTypeName="vector";var ml=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Wd=new ml,gl=class{constructor(t){this.manager=t!==void 0?t:Wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ns=class extends ln{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Po=class extends Ns{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},hh=new we,qf=new F,Yf=new F,Rr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new lt(512,512),this.mapType=qn,this.map=null,this.mapPass=null,this.matrix=new we,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new os,this._frameExtents=new lt(1,1),this._viewportCount=1,this._viewports=[new Oe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;qf.setFromMatrixPosition(t.matrixWorld),e.position.copy(qf),Yf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Yf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){hh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(hh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===mr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(hh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ia=new F,La=new Wn,Ei=new F,Io=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new we,this.projectionMatrix=new we,this.projectionMatrixInverse=new we,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ia,La,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,Ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ia,La,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ia,La,Ei.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},ss=new F,Zf=new lt,$f=new lt,mn=class extends Io{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ro*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Fc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ro*2*Math.atan(Math.tan(Fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,Zf,$f),e.subVectors($f,Zf)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Fc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},vh=class extends Rr{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=ro*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Lo=class extends Ns{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new vh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},yh=class extends Rr{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}},Us=class extends Ns{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new yh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Fs=class extends Io{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mh=class extends Rr{constructor(){super(new Fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},us=class extends Ns{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Mh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var hr=-90,ur=1,Pr=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new mn(hr,ur,t,e);i.layers=this.layers,this.add(i);let r=new mn(hr,ur,t,e);r.layers=this.layers,this.add(r);let o=new mn(hr,ur,t,e);o.layers=this.layers,this.add(o);let a=new mn(hr,ur,t,e);a.layers=this.layers,this.add(a);let l=new mn(hr,ur,t,e);l.layers=this.layers,this.add(l);let c=new mn(hr,ur,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,i),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},_l=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Kh="\\[\\]\\.:\\/",xm=new RegExp("["+Kh+"]","g"),jh="[^"+Kh+"]",vm="[^"+Kh.replace("\\.","")+"]",ym=/((?:WC+[\/:])*)/.source.replace("WC",jh),Mm=/(WCOD+)?/.source.replace("WCOD",vm),bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jh),Sm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jh),Tm=new RegExp("^"+ym+Mm+bm+Sm+"$"),wm=["material","materials","bones","map"],Da=["__proto__","constructor","prototype"],bh=class{constructor(t,e,n){let i=n||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ze=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(xm,"")}static parseTrackName(t){let e=Tm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);wm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ee("PropertyBinding: No target node found for track: "+this.path+".");return}if(Da.includes(n)||Da.includes(e.objectIndex)||Da.includes(i)||Da.includes(r)){Qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;Qt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=bh;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fy=new Float32Array(1);var Jf=new we,Os=class{constructor(t,e,n=0,i=1/0){this.ray=new Ls(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Jf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jf),this}intersectObject(t,e=!0,n=[]){return Sh(t,this,n,e),n.sort(Kf),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)Sh(t[i],this,n,e);return n.sort(Kf),n}};function Kf(s,t){return s.distance-t.distance}function Sh(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Sh(r[o],t,e,!0)}}var su=class su{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};su.prototype.isMatrix2=!0;var Th=su;function Qh(s,t,e,n){let i=Am(n);switch(e){case Vh:return s*t;case Tl:return s*t/i.components*i.byteLength;case wl:return s*t/i.components*i.byteLength;case ds:return s*t*2/i.components*i.byteLength;case Al:return s*t*2/i.components*i.byteLength;case Hh:return s*t*3/i.components*i.byteLength;case Mi:return s*t*4/i.components*i.byteLength;case El:return s*t*4/i.components*i.byteLength;case Oo:case ko:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Bo:case zo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Rl:case Il:return Math.max(s,16)*Math.max(t,8)/4;case Cl:case Pl:return Math.max(s,8)*Math.max(t,8)/2;case Ll:case Dl:case Ul:case Fl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Nl:case Go:case Ol:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case kl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case zl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Hl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ql:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case $l:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case jl:case Ql:case tc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ec:case nc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Vo:case ic:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Am(s){switch(s){case qn:case kh:return{byteLength:1,components:1};case Dr:case Bh:case jn:return{byteLength:2,components:1};case bl:case Sl:return{byteLength:2,components:4};case yi:case Ml:case zn:return{byteLength:4,components:1};case zh:case Gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ee("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function f0(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Lm(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,p=s.createBuffer();s.bindBuffer(c,p),s.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=s.HALF_FLOAT;else if(h instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=s.SHORT;else if(h instanceof Uint32Array)g=s.UNSIGNED_INT;else if(h instanceof Int32Array)g=s.INT;else if(h instanceof Int8Array)g=s.BYTE;else if(h instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,u);else{f.sort(i);let p=0;for(let g=1;g<f.length;g++){let v=f[p],m=f[g];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++p,f[p]=m)}f.length=p+1;for(let g=0,v=f.length;g<v;g++){let m=f[g];s.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nm=`#ifdef USE_ALPHAHASH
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
#endif`,Um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bm=`#ifdef USE_AOMAP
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
#endif`,zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gm=`#ifdef USE_BATCHING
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
#endif`,Vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qm=`#ifdef USE_IRIDESCENCE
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
#endif`,Ym=`#ifdef USE_BUMPMAP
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,t1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,e1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,n1=`#define PI 3.141592653589793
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
} // validated`,i1=`vec3 transformedNormal = objectNormal;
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
#endif`,s1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,r1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,o1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,a1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,l1="gl_FragColor = linearToOutputTexel( gl_FragColor );",c1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h1=`#ifdef USE_ENVMAP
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
#endif`,u1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,f1=`#ifdef USE_ENVMAP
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
#endif`,d1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,p1=`#ifdef USE_ENVMAP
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
#endif`,m1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,g1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,x1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,v1=`#ifdef USE_GRADIENTMAP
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
}`,y1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,M1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,S1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,T1=`#ifdef USE_ANISOTROPY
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
#endif`,w1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,A1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,E1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,C1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,R1=`PhysicalMaterial material;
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
#endif`,P1=`uniform sampler2D dfgLUT;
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
}`,I1=`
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
#endif`,L1=`#if defined( RE_IndirectDiffuse )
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
#endif`,D1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,U1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,F1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,B1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,z1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,V1=`#if defined( USE_POINTS_UV )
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
#endif`,H1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,W1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,X1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,q1=`#if defined( USE_MORPHCOLORS )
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
#endif`,Y1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z1=`#ifdef USE_MORPHTARGETS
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
#endif`,$1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,K1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,j1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,eg=`#ifdef USE_NORMALMAP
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
#endif`,ng=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ag=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ug=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_g=`float getShadowMask() {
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
}`,xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vg=`#ifdef USE_SKINNING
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
#endif`,yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,bg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ag=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dg=`uniform sampler2D t2D;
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
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`uniform float backgroundBlurriness;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`#include <common>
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
}`,Bg=`#if DEPTH_PACKING == 3200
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
}`,zg=`#define DISTANCE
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
}`,Gg=`#define DISTANCE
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wg=`uniform float scale;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,qg=`#include <common>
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#define LAMBERT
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
}`,$g=`#define LAMBERT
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
}`,Jg=`#define MATCAP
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
}`,Kg=`#define MATCAP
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
}`,jg=`#define NORMAL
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
}`,Qg=`#define NORMAL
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
}`,t2=`#define PHONG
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
}`,e2=`#define PHONG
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
}`,n2=`#define STANDARD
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
}`,i2=`#define STANDARD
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
}`,s2=`#define TOON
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
}`,r2=`#define TOON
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
}`,o2=`uniform float size;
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
}`,a2=`uniform vec3 diffuse;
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
}`,l2=`#include <common>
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
}`,c2=`uniform vec3 color;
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
}`,h2=`uniform float rotation;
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
}`,u2=`uniform vec3 diffuse;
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
}`,pe={alphahash_fragment:Dm,alphahash_pars_fragment:Nm,alphamap_fragment:Um,alphamap_pars_fragment:Fm,alphatest_fragment:Om,alphatest_pars_fragment:km,aomap_fragment:Bm,aomap_pars_fragment:zm,batching_pars_vertex:Gm,batching_vertex:Vm,begin_vertex:Hm,beginnormal_vertex:Wm,bsdfs:Xm,iridescence_fragment:qm,bumpmap_pars_fragment:Ym,clipping_planes_fragment:Zm,clipping_planes_pars_fragment:$m,clipping_planes_pars_vertex:Jm,clipping_planes_vertex:Km,color_fragment:jm,color_pars_fragment:Qm,color_pars_vertex:t1,color_vertex:e1,common:n1,defaultnormal_vertex:i1,displacementmap_pars_vertex:s1,displacementmap_vertex:r1,emissivemap_fragment:o1,emissivemap_pars_fragment:a1,colorspace_fragment:l1,colorspace_pars_fragment:c1,envmap_fragment:h1,envmap_common_pars_fragment:u1,envmap_pars_fragment:f1,envmap_pars_vertex:d1,envmap_physical_pars_fragment:T1,envmap_vertex:p1,fog_vertex:m1,fog_pars_vertex:g1,fog_fragment:_1,fog_pars_fragment:x1,gradientmap_pars_fragment:v1,lightmap_pars_fragment:y1,lights_lambert_fragment:M1,lights_lambert_pars_fragment:b1,lights_pars_begin:S1,lights_toon_fragment:w1,lights_toon_pars_fragment:A1,lights_phong_fragment:E1,lights_phong_pars_fragment:C1,lights_physical_fragment:R1,lights_physical_pars_fragment:P1,lights_fragment_begin:I1,lights_fragment_maps:L1,lights_fragment_end:D1,lightprobes_pars_fragment:N1,logdepthbuf_fragment:U1,logdepthbuf_pars_fragment:F1,logdepthbuf_pars_vertex:O1,logdepthbuf_vertex:k1,map_fragment:B1,map_pars_fragment:z1,map_particle_fragment:G1,map_particle_pars_fragment:V1,metalnessmap_fragment:H1,metalnessmap_pars_fragment:W1,morphinstance_vertex:X1,morphcolor_vertex:q1,morphnormal_vertex:Y1,morphtarget_pars_vertex:Z1,morphtarget_vertex:$1,normal_fragment_begin:J1,normal_fragment_maps:K1,normal_pars_fragment:j1,normal_pars_vertex:Q1,normal_vertex:tg,normalmap_pars_fragment:eg,clearcoat_normal_fragment_begin:ng,clearcoat_normal_fragment_maps:ig,clearcoat_pars_fragment:sg,iridescence_pars_fragment:rg,opaque_fragment:og,packing:ag,premultiplied_alpha_fragment:lg,project_vertex:cg,dithering_fragment:hg,dithering_pars_fragment:ug,roughnessmap_fragment:fg,roughnessmap_pars_fragment:dg,shadowmap_pars_fragment:pg,shadowmap_pars_vertex:mg,shadowmap_vertex:gg,shadowmask_pars_fragment:_g,skinbase_vertex:xg,skinning_pars_vertex:vg,skinning_vertex:yg,skinnormal_vertex:Mg,specularmap_fragment:bg,specularmap_pars_fragment:Sg,tonemapping_fragment:Tg,tonemapping_pars_fragment:wg,transmission_fragment:Ag,transmission_pars_fragment:Eg,uv_pars_fragment:Cg,uv_pars_vertex:Rg,uv_vertex:Pg,worldpos_vertex:Ig,background_vert:Lg,background_frag:Dg,backgroundCube_vert:Ng,backgroundCube_frag:Ug,cube_vert:Fg,cube_frag:Og,depth_vert:kg,depth_frag:Bg,distance_vert:zg,distance_frag:Gg,equirect_vert:Vg,equirect_frag:Hg,linedashed_vert:Wg,linedashed_frag:Xg,meshbasic_vert:qg,meshbasic_frag:Yg,meshlambert_vert:Zg,meshlambert_frag:$g,meshmatcap_vert:Jg,meshmatcap_frag:Kg,meshnormal_vert:jg,meshnormal_frag:Qg,meshphong_vert:t2,meshphong_frag:e2,meshphysical_vert:n2,meshphysical_frag:i2,meshtoon_vert:s2,meshtoon_frag:r2,points_vert:o2,points_frag:a2,shadow_vert:l2,shadow_frag:c2,sprite_vert:h2,sprite_frag:u2},qo=class extends kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new po(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Tn(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:ks});r.uniforms.tEquirect.value=e;let o=new k(i,r),a=e.minFilter;return e.minFilter===Ji&&(e.minFilter=Fn),new Pr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},lc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Pr(1,10,null),this._boxMesh=new k(new Tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===$i||t.mapping===fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=qd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function cc(s,t,e){return new qo(s,{minFilter:Ji,generateMipmaps:t,type:jn,colorSpace:eo,depthBuffer:e})}function Fr(s,t,e){return new Bn({name:s,uniforms:t,vertexShader:pe.cube_vert,fragmentShader:e,side:wn,blending:ks,depthTest:!1,depthWrite:!1})}function Xd(s){return Fr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qd(s){return Fr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var f2=256,Yd=256,d2=512,au=class{constructor(t){this._cubeMapGenerator=new lc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(sc(6/r),16),f2),a=Math.min(2*o,Yd),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=cc(o,!1,!1),n.texture.minFilter=Fn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=p2());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===$i||t.mapping===fs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(sc(i),Yd),d2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=cc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function p2(){return Fr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Pt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},envMapRotation:{value:new oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},ki={basic:{uniforms:Ln([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Ln([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Kt(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Ln([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Ln([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Ln([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Ln([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Ln([Pt.points,Pt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Ln([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Ln([Pt.common,Pt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Ln([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Ln([Pt.sprite,Pt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new oe}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:Ln([Pt.common,Pt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:Ln([Pt.lights,Pt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};ki.physical={uniforms:Ln([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};var oc={r:0,b:0,g:0},m2=new we,d0=new oe;d0.set(-1,0,0,0,1,0,0,0,1);function g2(s,t,e,n,i,r){let o=new Kt(0),a=i===!0?0:1,l,c,h=null,u=0,f=null,p=new WeakMap,g=null;function v(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let M=S.mapping;(M===$i||M===fs||M===Uo||M===Fo)&&b.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(b):S=t.get(S)}return S}function m(b){let S=b.background,M=p.get(b);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},p.set(b,M));let T=b.backgroundBlurriness;if(M.texture!==S||M.version!==S.pmremVersion||M.blurriness!==T){let R=S.image;if(!(R&&(S.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new au(s)),M.renderTarget=g.fromTexture(S,T,M.renderTarget),M.texture!==S&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),S.addEventListener("dispose",M.onTextureDispose),M.texture=S),M.version=S.pmremVersion,M.blurriness=T}return M.renderTarget.texture}function _(b){let S=!1,M=v(b);M===null?x(o,a):M&&M.isColor&&(x(M,1),S=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function d(b,S){let M=v(S);M&&M.isCubeTexture?(c===void 0&&(c=new k(new Tn(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:Gs(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,R,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=M,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(m2.makeRotationFromEuler(S.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(d0),c.material.toneMapped=be.getTransfer(M.colorSpace)!==De,(h!==M||u!==M.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=M,u=M.version,f=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new k(new gn(2,2),new Bn({name:"BackgroundMaterial",uniforms:Gs(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=be.getTransfer(M.colorSpace)!==De,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||u!==M.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=M,u=M.version,f=s.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function x(b,S){b.getRGB(oc,Jh(s)),e.buffers.color.setClear(oc.r,oc.g,oc.b,S,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(b,S=1){o.set(b),a=S,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(b){a=b,x(o,a)},render:_,addToRenderList:d,dispose:y}}function _2(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(N,V,O,X,q){let et=!1,W=u(N,X,O,V);r!==W&&(r=W,c(r.object)),et=p(N,X,O,q),et&&g(N,X,O,q),q!==null&&t.update(q,s.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,y(N,V,O,X),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function h(N){return s.deleteVertexArray(N)}function u(N,V,O,X){let q=X.wireframe===!0,et=n[V.id];et===void 0&&(et={},n[V.id]=et);let W=N.isInstancedMesh===!0?N.id:0,z=et[W];z===void 0&&(z={},et[W]=z);let H=z[O.id];H===void 0&&(H={},z[O.id]=H);let Q=H[q];return Q===void 0&&(Q=f(l()),H[q]=Q),Q}function f(N){let V=[],O=[],X=[];for(let q=0;q<e;q++)V[q]=0,O[q]=0,X[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:O,attributeDivisors:X,object:N,attributes:{},index:null}}function p(N,V,O,X){let q=r.attributes,et=V.attributes,W=0,z=O.getAttributes();for(let H in z)if(z[H].location>=0){let ot=q[H],At=et[H];if(At===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(At=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(At=N.instanceColor)),ot===void 0||ot.attribute!==At||At&&ot.data!==At.data)return!0;W++}return r.attributesNum!==W||r.index!==X}function g(N,V,O,X){let q={},et=V.attributes,W=0,z=O.getAttributes();for(let H in z)if(z[H].location>=0){let ot=et[H];ot===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(ot=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(ot=N.instanceColor));let At={};At.attribute=ot,ot&&ot.data&&(At.data=ot.data),q[H]=At,W++}r.attributes=q,r.attributesNum=W,r.index=X}function v(){let N=r.newAttributes;for(let V=0,O=N.length;V<O;V++)N[V]=0}function m(N){_(N,0)}function _(N,V){let O=r.newAttributes,X=r.enabledAttributes,q=r.attributeDivisors;O[N]=1,X[N]===0&&(s.enableVertexAttribArray(N),X[N]=1),q[N]!==V&&(s.vertexAttribDivisor(N,V),q[N]=V)}function d(){let N=r.newAttributes,V=r.enabledAttributes;for(let O=0,X=V.length;O<X;O++)V[O]!==N[O]&&(s.disableVertexAttribArray(O),V[O]=0)}function x(N,V,O,X,q,et,W){W===!0?s.vertexAttribIPointer(N,V,O,q,et):s.vertexAttribPointer(N,V,O,X,q,et)}function y(N,V,O,X){v();let q=X.attributes,et=O.getAttributes(),W=V.defaultAttributeValues;for(let z in et){let H=et[z];if(H.location>=0){let Q=q[z];if(Q===void 0&&(z==="instanceMatrix"&&N.instanceMatrix&&(Q=N.instanceMatrix),z==="instanceColor"&&N.instanceColor&&(Q=N.instanceColor)),Q!==void 0){let ot=Q.normalized,At=Q.itemSize,Ft=t.get(Q);if(Ft===void 0)continue;let j=Ft.buffer,vt=Ft.type,Lt=Ft.bytesPerElement,Xt=vt===s.INT||vt===s.UNSIGNED_INT||Q.gpuType===Ml;if(Q.isInterleavedBufferAttribute){let pt=Q.data,qt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,ze=Q.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let Yt=0;Yt<H.locationSize;Yt++)_(H.location+Yt,pt.meshPerAttribute);N.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Yt=0;Yt<H.locationSize;Yt++)m(H.location+Yt);s.bindBuffer(s.ARRAY_BUFFER,j);for(let Yt=0;Yt<H.locationSize;Yt++)x(H.location+Yt,At/H.locationSize,vt,ot,qt*Lt,(ze+At/H.locationSize*Yt)*Lt,Xt)}else{if(Q.isInstancedBufferAttribute){for(let pt=0;pt<H.locationSize;pt++)_(H.location+pt,Q.meshPerAttribute);N.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let pt=0;pt<H.locationSize;pt++)m(H.location+pt);s.bindBuffer(s.ARRAY_BUFFER,j);for(let pt=0;pt<H.locationSize;pt++)x(H.location+pt,At/H.locationSize,vt,ot,At*Lt,At/H.locationSize*pt*Lt,Xt)}}else if(W!==void 0){let ot=W[z];if(ot!==void 0)switch(ot.length){case 2:s.vertexAttrib2fv(H.location,ot);break;case 3:s.vertexAttrib3fv(H.location,ot);break;case 4:s.vertexAttrib4fv(H.location,ot);break;default:s.vertexAttrib1fv(H.location,ot)}}}}d()}function b(){R();for(let N in n){let V=n[N];for(let O in V){let X=V[O];for(let q in X){let et=X[q];for(let W in et)h(et[W].object),delete et[W];delete X[q]}}delete n[N]}}function S(N){if(n[N.id]===void 0)return;let V=n[N.id];for(let O in V){let X=V[O];for(let q in X){let et=X[q];for(let W in et)h(et[W].object),delete et[W];delete X[q]}}delete n[N.id]}function M(N){for(let V in n){let O=n[V];for(let X in O){let q=O[X];if(q[N.id]===void 0)continue;let et=q[N.id];for(let W in et)h(et[W].object),delete et[W];delete q[N.id]}}}function T(N){for(let V in n){let O=n[V],X=N.isInstancedMesh===!0?N.id:0,q=O[X];if(q!==void 0){for(let et in q){let W=q[et];for(let z in W)h(W[z].object),delete W[z];delete q[et]}delete O[X],Object.keys(O).length===0&&delete n[V]}}}function R(){P(),o=!0,r!==i&&(r=i,c(r.object))}function P(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:R,resetDefaultState:P,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:m,disableUnusedAttributes:d}}function x2(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function v2(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(M){return!(M!==Mi&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(M){let T=M===jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==qn&&M!==zn&&!T&&n.convert(M)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ee("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&ee("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&ee("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),d=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=s.getParameter(s.MAX_SAMPLES),S=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:d,maxVaryings:x,maxFragmentUniforms:y,maxSamples:b,samples:S}}function y2(s){let t=this,e=null,n=0,i=!1,r=!1,o=new vi,a=new oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||i;return i=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,_=s.get(u);if(!i||g===null||g.length===0||r&&!m)r?h(null):c();else{let d=r?0:n,x=d*4,y=_.clippingState||null;l.value=y,y=h(g,f,x,p);for(let b=0;b!==x;++b)y[b]=e[b];_.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=d}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let _=p+v*4,d=f.matrixWorldInverse;a.getNormalMatrix(d),(m===null||m.length<_)&&(m=new Float32Array(_));for(let x=0,y=p;x!==v;++x,y+=4)o.copy(u[x]).applyMatrix4(d,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Zd=256,M2=3,b2=20,p0=256,m0=16,S2=3,T2=new F,w2=new Kt,ms=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new lc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=T2}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(w2));let m=new Pr(n,i,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Zd,sc(t))}_fromTexture(t,e){t.mapping===$i||t.mapping===fs?this._setSize(t.image.length===0?Zd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=cc(t,!1,!1),n=Math.log2(t)-M2;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=A2(),this._integrationMaterial=E2());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/m0);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-S2)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(p0*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=C2());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function A2(){return Fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${p0}u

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
	`)}function E2(){return Fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:m0}},`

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
	`)}function C2(){return Fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${b2}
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
	`)}function R2(s){let t=new WeakMap,e=new WeakMap,n=null;function i(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Uo||p===Fo)if(t.has(f)){let g=t.get(f).texture;return a(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let v=new qo(g.height);return v.fromEquirectangularTexture(s,f),t.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,g=p===Uo||p===Fo,v=p===$i||p===fs;if(g||v){let m=e.get(f),_=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return n===null&&(n=new ms(s)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let d=f.image;return g&&d&&d.height>0||v&&d&&l(d)?(n===null&&(n=new ms(s)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,p){return p===Uo?f.mapping=$i:p===Fo&&(f.mapping=fs),f}function l(f){let p=0,g=6;for(let v=0;v<g;v++)f[v]!==void 0&&p++;return p===g}function c(f){let p=f.target;p.removeEventListener("dispose",c);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function P2(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&oi("WebGLRenderer: "+n+" extension not supported."),i}}}function I2(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(g=>delete i[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",a),delete i[g.id],o.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return i[v.id]!==void 0||(v.addEventListener("dispose",a),i[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let m in v)t.update(v[m],s.ARRAY_BUFFER)}function u(g){let v=g.index,m=g.attributes.position,_=0;if(m===void 0)return;let d=v!==null?v.count:m.count-1,x=m.count>=65535?br:Mr,y=new x(Math.ceil(d/3)*6,1),b=y.array;if(v!==null){let M=v.array;_=v.version;for(let T=0,R=0;T<d;T+=3){let P=M[T+0],N=M[T+1],V=M[T+2];b[R++]=P,b[R++]=N,b[R++]=N,b[R++]=V,b[R++]=V,b[R++]=P}}else{_=m.version;for(let M=0,T=0;M<d;M+=3){let R=M+0,P=M+1,N=M+2;b[T++]=R,b[T++]=P,b[T++]=P,b[T++]=N,b[T++]=N,b[T++]=R}}y.version=_;let S=r.get(g);S&&t.remove(S),r.set(g,y)}function f(g){let v=r.get(g);if(v){let m=g.index;m!==null&&v.version<m.version&&u(g)}else u(g);return r.get(g)}function p(){for(let g in i){let v=i[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function L2(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){s.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,p){p!==0&&(s.drawElementsInstanced(n,f,r,u*o,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let v=0;for(let m=0;m<p;m++)v+=f[m];e.update(v,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function D2(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Qt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function N2(s,t,e){let n=new WeakMap,i=new Oe;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let R=function(){M.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],d=a.morphAttributes.color||[],x=0;p===!0&&(x=1),g===!0&&(x=2),v===!0&&(x=3);let y=a.attributes.position.count*x,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*b*4*u),M=new oo(S,y,b,u);M.type=zn,M.needsUpdate=!0;let T=x*4;for(let P=0;P<u;P++){let N=m[P],V=_[P],O=d[P],X=y*b*4*P;for(let q=0;q<N.count;q++){let et=q*T;p===!0&&(i.fromBufferAttribute(N,q),S[X+et+0]=i.x,S[X+et+1]=i.y,S[X+et+2]=i.z,S[X+et+3]=0),g===!0&&(i.fromBufferAttribute(V,q),S[X+et+4]=i.x,S[X+et+5]=i.y,S[X+et+6]=i.z,S[X+et+7]=0),v===!0&&(i.fromBufferAttribute(O,q),S[X+et+8]=i.x,S[X+et+9]=i.y,S[X+et+10]=i.z,S[X+et+11]=O.itemSize===4?i.w:1)}}f={count:u,texture:M,size:new lt(y,b)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function U2(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var F2={[Ph]:"LINEAR_TONE_MAPPING",[Ih]:"REINHARD_TONE_MAPPING",[Lh]:"CINEON_TONE_MAPPING",[Dh]:"ACES_FILMIC_TONE_MAPPING",[Uh]:"AGX_TONE_MAPPING",[No]:"NEUTRAL_TONE_MAPPING",[Nh]:"CUSTOM_TONE_MAPPING"};function O2(s,t,e,n,i,r){let o=new kn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ae;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));let u=new sl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new k(h,u),p=new Fs(-1,1,1,-1,0,1),g=null,v=null,m=!1,_,d=null,x=[],y=!1,b=performance.now();this.setSize=function(S,M){o.setSize(S,M),a!==null&&a.setSize(S,M),l!==null&&l.setSize(S,M);for(let T=0;T<x.length;T++){let R=x[T];R.setSize&&R.setSize(S,M)}},this.setEffects=function(S){x=S,y=x.length>0&&x[0].isRenderPass===!0;let M=o.width,T=o.height;x.length>0&&a===null&&(a=new kn(M,T,{type:jn,depthBuffer:!1,stencilBuffer:!1}),l=new kn(M,T,{type:jn,depthBuffer:!1,stencilBuffer:!1}));let R=i===!0&&x.some(P=>P.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new Yi(M,T),r===!0&&(c.format=Fi,c.type=zs)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let P=0;P<x.length;P++){let N=x[P];N.setSize&&N.setSize(M,T),R&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(S,M){if(m||S.toneMapping===Ui&&x.length===0)return!1;if(d=M,M!==null){let T=M.width,R=M.height;(o.width!==T||o.height!==R)&&this.setSize(T,R)}return y===!1&&S.setRenderTarget(o),_=S.toneMapping,S.toneMapping=Ui,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=_,m=!0;let M=performance.now(),T=(M-b)/1e3;b=M;let R=o,P=a;for(let N=0;N<x.length;N++){let V=x[N];V.enabled!==!1&&(V.render(S,P,R,T),V.needsSwap!==!1&&(R=P,P=P===a?l:a))}if(g!==S.outputColorSpace||v!==S.toneMapping){g=S.outputColorSpace,v=S.toneMapping,u.defines={},be.getTransfer(g)===De&&(u.defines.SRGB_TRANSFER="");let N=F2[v];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,S.setRenderTarget(d),S.render(f,p),d=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var g0=new On,_0=new Yi(1,1),x0=new mo(1),v0=new oo,y0=new Ya,M0=new po,$d=[],Jd=[],Kd=new Float32Array(16),jd=new Float32Array(9),Qd=new Float32Array(4);function Or(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=$d[i];if(r===void 0&&(r=new Float32Array(i),$d[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function vn(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function yn(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function hc(s,t){let e=Jd[t];e===void 0&&(e=new Int32Array(t),Jd[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function k2(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function B2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;s.uniform2fv(this.addr,t),yn(e,t)}}function z2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(vn(e,t))return;s.uniform3fv(this.addr,t),yn(e,t)}}function G2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;s.uniform4fv(this.addr,t),yn(e,t)}}function V2(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),yn(e,t)}else{if(vn(e,n))return;Qd.set(n),s.uniformMatrix2fv(this.addr,!1,Qd),yn(e,n)}}function H2(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),yn(e,t)}else{if(vn(e,n))return;jd.set(n),s.uniformMatrix3fv(this.addr,!1,jd),yn(e,n)}}function W2(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(vn(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),yn(e,t)}else{if(vn(e,n))return;Kd.set(n),s.uniformMatrix4fv(this.addr,!1,Kd),yn(e,n)}}function X2(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function q2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;s.uniform2iv(this.addr,t),yn(e,t)}}function Y2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;s.uniform3iv(this.addr,t),yn(e,t)}}function Z2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;s.uniform4iv(this.addr,t),yn(e,t)}}function $2(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function J2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(vn(e,t))return;s.uniform2uiv(this.addr,t),yn(e,t)}}function K2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(vn(e,t))return;s.uniform3uiv(this.addr,t),yn(e,t)}}function j2(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(vn(e,t))return;s.uniform4uiv(this.addr,t),yn(e,t)}}function uc(s){return s.version===0&&(s.compareFunction=qh,s.needsUpdate=!0),s}function Q2(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=uc(_0):r=g0,e.setTexture2D(t||r,i)}function t_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||y0,i)}function e_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=uc(x0):r=M0,e.setTextureCube(t||r,i)}function n_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||v0,i)}function i_(s){switch(s){case 5126:return k2;case 35664:return B2;case 35665:return z2;case 35666:return G2;case 35674:return V2;case 35675:return H2;case 35676:return W2;case 5124:case 35670:return X2;case 35667:case 35671:return q2;case 35668:case 35672:return Y2;case 35669:case 35673:return Z2;case 5125:return $2;case 36294:return J2;case 36295:return K2;case 36296:return j2;case 35678:case 36198:case 36298:case 36306:case 35682:return Q2;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return e_;case 36289:case 36303:case 36311:case 36292:return n_}}function s_(s,t){s.uniform1fv(this.addr,t)}function r_(s,t){let e=Or(t,this.size,2);s.uniform2fv(this.addr,e)}function o_(s,t){let e=Or(t,this.size,3);s.uniform3fv(this.addr,e)}function a_(s,t){let e=Or(t,this.size,4);s.uniform4fv(this.addr,e)}function l_(s,t){let e=Or(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function c_(s,t){let e=Or(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function h_(s,t){let e=Or(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function u_(s,t){s.uniform1iv(this.addr,t)}function f_(s,t){s.uniform2iv(this.addr,t)}function d_(s,t){s.uniform3iv(this.addr,t)}function p_(s,t){s.uniform4iv(this.addr,t)}function m_(s,t){s.uniform1uiv(this.addr,t)}function g_(s,t){s.uniform2uiv(this.addr,t)}function __(s,t){s.uniform3uiv(this.addr,t)}function x_(s,t){s.uniform4uiv(this.addr,t)}function v_(s,t,e){let n=this.cache,i=t.length,r=hc(e,i);vn(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=uc(_0):o=g0;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function y_(s,t,e){let n=this.cache,i=t.length,r=hc(e,i);vn(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||y0,r[o])}function M_(s,t,e){let n=this.cache,i=t.length,r=hc(e,i);vn(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=uc(x0):o=M0;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function b_(s,t,e){let n=this.cache,i=t.length,r=hc(e,i);vn(n,r)||(s.uniform1iv(this.addr,r),yn(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||v0,r[o])}function S_(s){switch(s){case 5126:return s_;case 35664:return r_;case 35665:return o_;case 35666:return a_;case 35674:return l_;case 35675:return c_;case 35676:return h_;case 5124:case 35670:return u_;case 35667:case 35671:return f_;case 35668:case 35672:return d_;case 35669:case 35673:return p_;case 5125:return m_;case 36294:return g_;case 36295:return __;case 36296:return x_;case 35678:case 36198:case 36298:case 36306:case 35682:return v_;case 35679:case 36299:case 36307:return y_;case 35680:case 36300:case 36308:case 36293:return M_;case 36289:case 36303:case 36311:case 36292:return b_}}var lu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=i_(e.type)}},cu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S_(e.type)}},hu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},ru=/(\w+)(\])?(\[|\.)?/g;function t0(s,t){s.seq.push(t),s.map[t.id]=t}function T_(s,t,e){let n=s.name,i=n.length;for(ru.lastIndex=0;;){let r=ru.exec(n),o=ru.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){t0(e,c===void 0?new lu(a,s,t):new cu(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new hu(a),t0(e,u)),e=u}}}var Nr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);T_(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function e0(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var w_=37297,A_=0;function E_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var n0=new oe;function C_(s){be._getMatrix(n0,be.workingColorSpace,s);let t=`mat3( ${n0.elements.map(e=>e.toFixed(4))} )`;switch(be.getTransfer(s)){case no:return[t,"LinearTransferOETF"];case De:return[t,"sRGBTransferOETF"];default:return ee("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function i0(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+E_(s.getShaderSource(t),a)}else return r}function R_(s,t){let e=C_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var P_={[Ph]:"Linear",[Ih]:"Reinhard",[Lh]:"Cineon",[Dh]:"ACESFilmic",[Uh]:"AgX",[No]:"Neutral",[Nh]:"Custom"};function I_(s,t){let e=P_[t];return e===void 0?(ee("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ac=new F;function L_(){be.getLuminanceCoefficients(ac);let s=ac.x.toFixed(4),t=ac.y.toFixed(4),e=ac.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function N_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function U_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Xo(s){return s!==""}function s0(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function r0(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var F_=/^[ \t]*#include +<([\w\d./]+)>/gm;function uu(s){return s.replace(F_,O_)}function O_(s,t){let e=pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return uu(e)}var k_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function o0(s){return s.replace(k_,B_)}function B_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function a0(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var z_={[Do]:"SHADOWMAP_TYPE_PCF",[Ir]:"SHADOWMAP_TYPE_VSM"};function G_(s){return z_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var V_={[fs]:"ENVMAP_MODE_REFRACTION"};function H_(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":V_[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var W_={[vl]:"ENVMAP_BLENDING_MULTIPLY",[vd]:"ENVMAP_BLENDING_MIX",[yd]:"ENVMAP_BLENDING_ADD"};function X_(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":W_[s.combine]||"ENVMAP_BLENDING_NONE"}function q_(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=G_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=H_(e),u=X_(e),f=D_(e),p=N_(r),g=i.createProgram(),v,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Xo).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Xo).join(`
`),m.length>0&&(m+=`
`)):(v=[a0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),m=[a0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?pe.tonemapping_pars_fragment:"",e.toneMapping!==Ui?I_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,R_("linearToOutputTexel",e.outputColorSpace),L_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xo).join(`
`)),o=uu(o),o=s0(o,e),o=r0(o,e),a=uu(a),a=s0(a,e),a=r0(a,e),o=o0(o),a=o0(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===Zh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let d=_+v+o,x=_+m+a,y=e0(i,i.VERTEX_SHADER,d),b=e0(i,i.FRAGMENT_SHADER,x);i.attachShader(g,y),i.attachShader(g,b),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function S(P){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(g)||"",V=i.getShaderInfoLog(y)||"",O=i.getShaderInfoLog(b)||"",X=N.trim(),q=V.trim(),et=O.trim(),W=!0,z=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(W=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,y,b);else{let H=i0(i,y,"vertex"),Q=i0(i,b,"fragment");Qt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+X+`
`+H+`
`+Q)}else X!==""?ee("WebGLProgram: Program Info Log:",X):(q===""||et==="")&&(z=!1);z&&(P.diagnostics={runnable:W,programLog:X,vertexShader:{log:q,prefix:v},fragmentShader:{log:et,prefix:m}})}i.deleteShader(y),i.deleteShader(b),M=new Nr(i,g),T=U_(i,g)}let M;this.getUniforms=function(){return M===void 0&&S(this),M};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=i.getProgramParameter(g,w_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=A_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=b,this}var Y_=0,fu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new du(t),e.set(t,n)),n}},du=class{constructor(t){this.id=Y_++,this.code=t,this.usedTimes=0}};function Z_(s){return s===ds||s===Go||s===Vo}function $_(s,t,e,n,i,r){let o=new xr,a=new fu,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,T,R,P,N,V){let O=P.fog,X=N.geometry,q=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?P.environment:null,et=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,W=t.get(M.envMap||q,et),z=f[M.type],H=n.precision;M.precision!==null&&(H=n.getMaxPrecision(M.precision),H!==M.precision&&ee("WebGLProgram.getParameters:",M.precision,"not supported, using",H,"instead."));let Q=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ot=Q!==void 0?Q.length:0,At=0;X.morphAttributes.position!==void 0&&(At=1),X.morphAttributes.normal!==void 0&&(At=2),X.morphAttributes.color!==void 0&&(At=3);let Ft,j,vt,Lt;if(z){let Rt=ki[z];Ft=Rt.vertexShader,j=Rt.fragmentShader}else{Ft=M.vertexShader,j=M.fragmentShader;let Rt=a.getVertexShaderStage(M),fe=a.getFragmentShaderStage(M);a.update(M,Rt,fe),vt=Rt.id,Lt=fe.id}let Xt=s.getRenderTarget(),pt=s.state.buffers.depth.getReversed(),qt=N.isInstancedMesh===!0,ze=N.isBatchedMesh===!0,Yt=!!M.map,he=!!M.matcap,Ce=!!W,at=Ce&&W.isPMREMTexture===!0,_t=!!M.aoMap,dt=!!M.lightMap,Ot=!!M.bumpMap&&M.wireframe===!1,St=!!M.normalMap,ae=!!M.displacementMap,Zt=!!M.emissiveMap,ge=!!M.metalnessMap,ye=!!M.roughnessMap,Pe=M.anisotropy>0,G=M.clearcoat>0,fn=M.diffuseRoughness>0,_e=M.dispersion>0,Ge=M.retroreflectivity>0,mt=M.iridescence>0,on=M.sheen>0,te=M.transmission>0,re=Pe&&!!M.anisotropyMap,L=G&&!!M.clearcoatMap,E=G&&!!M.clearcoatNormalMap,Y=G&&!!M.clearcoatRoughnessMap,ct=fn&&!!M.diffuseRoughnessMap,rt=mt&&!!M.iridescenceMap,gt=mt&&!!M.iridescenceThicknessMap,yt=on&&!!M.sheenColorMap,it=on&&!!M.sheenRoughnessMap,st=!!M.specularMap,xt=!!M.specularColorMap,kt=!!M.specularIntensityMap,U=te&&!!M.transmissionMap,nt=te&&!!M.thicknessMap,ht=!!M.gradientMap,ft=!!M.alphaMap,Tt=M.alphaTest>0,Ct=!!M.alphaHash,ie=!!M.extensions,ut=Ui;M.toneMapped&&(Xt===null||Xt.isXRRenderTarget===!0)&&(ut=s.toneMapping);let ue=at?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,Ht={shaderID:z,shaderType:M.type,shaderName:M.name,vertexShader:Ft,fragmentShader:j,defines:M.defines,customVertexShaderID:vt,customFragmentShaderID:Lt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:H,batching:ze,batchingColor:ze&&N._colorsTexture!==null,instancing:qt,instancingColor:qt&&N.instanceColor!==null,instancingMorph:qt&&N.morphTexture!==null,outputColorSpace:Xt===null?s.outputColorSpace:Xt.isXRRenderTarget===!0?Xt.texture.colorSpace:be.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Yt,matcap:he,envMap:Ce,envMapMode:Ce&&W.mapping,envMapPMREM:at,envMapMaxLod:at?ue.length-1:null,envMapSize:at?ue[0].width:null,aoMap:_t,lightMap:dt,bumpMap:Ot,normalMap:St,displacementMap:ae,emissiveMap:Zt,normalMapObjectSpace:St&&M.normalMapType===Sd,normalMapTangentSpace:St&&M.normalMapType===Ho,packedNormalMap:St&&M.normalMapType===Ho&&Z_(M.normalMap.format),metalnessMap:ge,roughnessMap:ye,anisotropy:Pe,anisotropyMap:re,clearcoat:G,clearcoatMap:L,clearcoatNormalMap:E,clearcoatRoughnessMap:Y,diffuseRoughness:fn,diffuseRoughnessMap:ct,dispersion:_e,retroreflection:Ge,iridescence:mt,iridescenceMap:rt,iridescenceThicknessMap:gt,sheen:on,sheenColorMap:yt,sheenRoughnessMap:it,specularMap:st,specularColorMap:xt,specularIntensityMap:kt,transmission:te,transmissionMap:U,thicknessMap:nt,gradientMap:ht,opaque:M.transparent===!1&&M.blending===Lr&&M.alphaToCoverage===!1,alphaMap:ft,alphaTest:Tt,alphaHash:Ct,combine:M.combine,mapUv:Yt&&p(M.map.channel),aoMapUv:_t&&p(M.aoMap.channel),lightMapUv:dt&&p(M.lightMap.channel),bumpMapUv:Ot&&p(M.bumpMap.channel),normalMapUv:St&&p(M.normalMap.channel),displacementMapUv:ae&&p(M.displacementMap.channel),emissiveMapUv:Zt&&p(M.emissiveMap.channel),metalnessMapUv:ge&&p(M.metalnessMap.channel),roughnessMapUv:ye&&p(M.roughnessMap.channel),anisotropyMapUv:re&&p(M.anisotropyMap.channel),clearcoatMapUv:L&&p(M.clearcoatMap.channel),clearcoatNormalMapUv:E&&p(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&p(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&p(M.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&p(M.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&p(M.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&p(M.sheenColorMap.channel),sheenRoughnessMapUv:it&&p(M.sheenRoughnessMap.channel),specularMapUv:st&&p(M.specularMap.channel),specularColorMapUv:xt&&p(M.specularColorMap.channel),specularIntensityMapUv:kt&&p(M.specularIntensityMap.channel),transmissionMapUv:U&&p(M.transmissionMap.channel),thicknessMapUv:nt&&p(M.thicknessMap.channel),alphaMapUv:ft&&p(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(St||Pe),vertexNormals:!!X.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!X.attributes.uv&&(Yt||ft),fog:!!O,useFog:M.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||X.attributes.normal===void 0&&St===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:X.attributes.position!==void 0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:At,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ut,decodeVideoTexture:Yt&&M.map.isVideoTexture===!0&&be.getTransfer(M.map.colorSpace)===De,decodeVideoTextureEmissive:Zt&&M.emissiveMap.isVideoTexture===!0&&be.getTransfer(M.emissiveMap.colorSpace)===De,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ee,flipSided:M.side===wn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ie&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ie&&M.extensions.multiDraw===!0||ze)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ht.vertexUv1s=l.has(1),Ht.vertexUv2s=l.has(2),Ht.vertexUv3s=l.has(3),l.clear(),Ht}function v(M){let T=[];if(M.shaderID?T.push(M.shaderID):(T.push(M.customVertexShaderID),T.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)T.push(R),T.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(m(T,M),_(T,M)),T.push(M.customProgramCacheKey),T.join()}function m(M,T){M.push(T.precision),M.push(T.outputColorSpace),M.push(T.envMapMode),M.push(T.envMapPMREM),M.push(T.envMapMaxLod),M.push(T.envMapSize),M.push(T.mapUv),M.push(T.alphaMapUv),M.push(T.lightMapUv),M.push(T.aoMapUv),M.push(T.bumpMapUv),M.push(T.normalMapUv),M.push(T.displacementMapUv),M.push(T.emissiveMapUv),M.push(T.metalnessMapUv),M.push(T.roughnessMapUv),M.push(T.anisotropyMapUv),M.push(T.clearcoatMapUv),M.push(T.clearcoatNormalMapUv),M.push(T.clearcoatRoughnessMapUv),M.push(T.diffuseRoughnessMapUv),M.push(T.iridescenceMapUv),M.push(T.iridescenceThicknessMapUv),M.push(T.sheenColorMapUv),M.push(T.sheenRoughnessMapUv),M.push(T.specularMapUv),M.push(T.specularColorMapUv),M.push(T.specularIntensityMapUv),M.push(T.transmissionMapUv),M.push(T.thicknessMapUv),M.push(T.combine),M.push(T.fogExp2),M.push(T.sizeAttenuation),M.push(T.morphTargetsCount),M.push(T.numSunLights),M.push(T.numDirLights),M.push(T.numPointLights),M.push(T.numSpotLights),M.push(T.numSpotLightMaps),M.push(T.numHemiLights),M.push(T.numRectAreaLights),M.push(T.numSunLightShadows),M.push(T.numDirLightShadows),M.push(T.numPointLightShadows),M.push(T.numSpotLightShadows),M.push(T.numSpotLightShadowsWithMaps),M.push(T.numLightProbeGrids),M.push(T.shadowMapType),M.push(T.toneMapping),M.push(T.numClippingPlanes),M.push(T.numClipIntersection),M.push(T.depthPacking)}function _(M,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),M.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),M.push(o.mask)}function d(M){let T=f[M.type],R;if(T){let P=ki[T];R=Vd.clone(P.uniforms)}else R=M.uniforms;return R}function x(M,T){let R=h.get(T);return R!==void 0?++R.usedTimes:(R=new q_(s,T,M,i),c.push(R),h.set(T,R)),R}function y(M){if(--M.usedTimes===0){let T=c.indexOf(M);c[T]=c[c.length-1],c.pop(),h.delete(M.cacheKey),M.destroy()}}function b(M){a.remove(M)}function S(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:d,acquireProgram:x,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:S}}function J_(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function K_(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function l0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function c0(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function a(f,p,g,v,m,_){let d=s[t];return d===void 0?(d={id:f.id,object:f,geometry:p,material:g,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:_},s[t]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=g,d.materialVariant=o(f),d.groupOrder=v,d.renderOrder=f.renderOrder,d.z=m,d.group=_),t++,d}function l(f,p,g,v,m,_,d){d.reversedDepth===!0&&(m=-m);let x=a(f,p,g,v,m,_);g.transmission>0?n.push(x):g.transparent===!0?i.push(x):e.push(x)}function c(f,p,g,v,m,_){let d=a(f,p,g,v,m,_);g.transmission>0?n.unshift(d):g.transparent===!0?i.unshift(d):e.unshift(d)}function h(f,p){e.length>1&&e.sort(f||K_),n.length>1&&n.sort(p||l0),i.length>1&&i.sort(p||l0)}function u(){for(let f=t,p=s.length;f<p;f++){let g=s[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function j_(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new c0,s.set(n,[o])):i>=r.length?(o=new c0,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Q_(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new F,color:new Kt};break;case"SpotLight":e={position:new F,direction:new F,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new F,halfWidth:new F,halfHeight:new F};break}return s[t.id]=e,e}}}function tx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var ex=0;function nx(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function ix(s){let t=new Q_,e=tx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new F,r=new we,o=new we;function a(c){let h=0,u=0,f=0,p=0,g=0,v=0,m=0,_=0,d=0,x=0,y=0,b=0,S=0,M=0,T=0,R=0;c.sort(nx);for(let N=0,V=c.length;N<V;N++){let O=c[N],X=O.color,q=O.intensity,et=O.distance,W=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===ds?W=O.shadow.map.texture:W=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)h+=X.r*q,u+=X.g*q,f+=X.b*q;else if(O.isSunLight){let z=t.get(O);if(z.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let H=O.shadow,Q=e.get(O);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[g]=Q,n.sunShadowMap[g]=W;let ot=H.getViewportCount();for(let At=0;At<ot;At++)n.sunShadowMatrix[v+At]=H.getMatrix(At),n.sunShadowCascade[v+At]=H._cascadeData[At];v+=ot,g++}n.sun[p]=z,p++}else if(O.isDirectionalLight){let z=t.get(O);if(z.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let H=O.shadow,Q=e.get(O);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize=H.mapSize,n.directionalShadow[m]=Q,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=O.shadow.matrix,b++}n.directional[m]=z,m++}else if(O.isSpotLight){let z=t.get(O);z.position.setFromMatrixPosition(O.matrixWorld),z.color.copy(X).multiplyScalar(q),z.distance=et,z.coneCos=Math.cos(O.angle),z.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),z.decay=O.decay,n.spot[d]=z;let H=O.shadow;if(O.map&&(n.spotLightMap[T]=O.map,T++,H.updateMatrices(O),O.castShadow&&R++),n.spotLightMatrix[d]=H.matrix,O.castShadow){let Q=e.get(O);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize=H.mapSize,n.spotShadow[d]=Q,n.spotShadowMap[d]=W,M++}d++}else if(O.isRectAreaLight){let z=t.get(O);z.color.copy(X).multiplyScalar(q),z.halfWidth.set(O.width*.5,0,0),z.halfHeight.set(0,O.height*.5,0),n.rectArea[x]=z,x++}else if(O.isPointLight){let z=t.get(O);if(z.color.copy(O.color).multiplyScalar(O.intensity),z.distance=O.distance,z.decay=O.decay,O.castShadow){let H=O.shadow,Q=e.get(O);Q.shadowIntensity=H.intensity,Q.shadowBias=H.bias,Q.shadowNormalBias=H.normalBias,Q.shadowRadius=H.radius,Q.shadowMapSize=H.mapSize,Q.shadowCameraNear=H.camera.near,Q.shadowCameraFar=H.camera.far,n.pointShadow[_]=Q,n.pointShadowMap[_]=W,n.pointShadowMatrix[_]=O.shadow.matrix,S++}n.point[_]=z,_++}else if(O.isHemisphereLight){let z=t.get(O);z.skyColor.copy(O.color).multiplyScalar(q),z.groundColor.copy(O.groundColor).multiplyScalar(q),n.hemi[y]=z,y++}}x>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pt.LTC_FLOAT_1,n.rectAreaLTC2=Pt.LTC_FLOAT_2):(n.rectAreaLTC1=Pt.LTC_HALF_1,n.rectAreaLTC2=Pt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.sunLength!==p||P.directionalLength!==m||P.pointLength!==_||P.spotLength!==d||P.rectAreaLength!==x||P.hemiLength!==y||P.numSunShadows!==g||P.numDirectionalShadows!==b||P.numPointShadows!==S||P.numSpotShadows!==M||P.numSpotMaps!==T)&&(n.sun.length=p,n.directional.length=m,n.spot.length=d,n.rectArea.length=x,n.point.length=_,n.hemi.length=y,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+T-R,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=R,P.sunLength=p,P.directionalLength=m,P.pointLength=_,P.spotLength=d,P.rectAreaLength=x,P.hemiLength=y,P.numSunShadows=g,P.numDirectionalShadows=b,P.numPointShadows=S,P.numSpotShadows=M,P.numSpotMaps=T,n.version=ex++)}function l(c,h){let u=0,f=0,p=0,g=0,v=0,m=0,_=h.matrixWorldInverse;for(let d=0,x=c.length;d<x;d++){let y=c[d];if(y.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(_),u++}else if(y.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(_),f++}else if(y.isSpotLight){let b=n.spot[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(_),b.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(i),b.direction.transformDirection(_),g++}else if(y.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(_),o.identity(),r.copy(y.matrixWorld),r.premultiply(_),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let b=n.point[p];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(_),p++}else if(y.isHemisphereLight){let b=n.hemi[m];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:n}}function h0(s){let t=new ix(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),i.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function sx(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new h0(s),t.set(i,[a])):r>=o.length?(a=new h0(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ox=`uniform sampler2D shadow_pass;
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
}`,ax=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],lx=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],u0=new we,Wo=new F,ou=new F;function cx(s,t,e){let n=new os,i=new lt,r=new lt,o=new Oe,a=new rl,l=new ol,c={},h=e.maxTextureSize,u={[Ni]:wn,[wn]:Ni,[Ee]:Ee},f=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:rx,fragmentShader:ox}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Ae;g.setAttribute("position",new Hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new k(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Do;let _=this.type;this.render=function(S,M,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===td&&(ee("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Do);let R=s.getRenderTarget(),P=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),V=s.state;V.setBlending(ks),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let O=_!==this.type;O&&M.traverse(function(X){X.material&&(Array.isArray(X.material)?X.material.forEach(q=>q.needsUpdate=!0):X.material.needsUpdate=!0)});for(let X=0,q=S.length;X<q;X++){let et=S[X],W=et.shadow;if(W===void 0){ee("WebGLShadowMap:",et,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);let z=W.getFrameExtents();i.multiply(z),r.copy(W.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/z.x),i.x=r.x*z.x,W.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/z.y),i.y=r.y*z.y,W.mapSize.y=r.y));let H=s.state.buffers.depth.getReversed();if(W.camera._reversedDepth=H,W.map===null||O===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Ir){if(et.isPointLight){ee("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new kn(i.x,i.y,{format:ds,type:jn,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),W.map.texture.name=et.name+".shadowMap",W.map.depthTexture=new Yi(i.x,i.y,zn),W.map.depthTexture.name=et.name+".shadowMapDepth",W.map.depthTexture.format=Pi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=tn,W.map.depthTexture.magFilter=tn}else et.isPointLight?(W.map=new qo(i.x),W.map.depthTexture=new mo(i.x,yi)):(W.map=new kn(i.x,i.y),W.map.depthTexture=new Yi(i.x,i.y,yi)),W.map.depthTexture.name=et.name+".shadowMap",W.map.depthTexture.format=Pi,this.type===Do?(W.map.depthTexture.compareFunction=H?Xh:Wh,W.map.depthTexture.minFilter=Fn,W.map.depthTexture.magFilter=Fn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=tn,W.map.depthTexture.magFilter=tn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==i.x||W.map.height!==i.y)&&W.map.setSize(i.x,i.y);let Q=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();et.isPointLight!==!0&&W.updateMatrices(et,T);let ot=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:T.layers;for(let At=0;At<Q;At++){let Ft=W.getCamera(At);if(et.isPointLight){let j=W.camera,vt=W.matrix,Lt=et.distance||j.far;Lt!==j.far&&(j.far=Lt,j.updateProjectionMatrix()),Wo.setFromMatrixPosition(et.matrixWorld),j.position.copy(Wo),ou.copy(j.position),ou.add(ax[At]),j.up.copy(lx[At]),j.lookAt(ou),j.updateMatrixWorld(),vt.makeTranslation(-Wo.x,-Wo.y,-Wo.z),u0.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),W._frustum.setFromProjectionMatrix(u0,j.coordinateSystem,j.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)s.setRenderTarget(W.map,At),s.clear();else{At===0&&(s.setRenderTarget(W.map),s.clear());let j=W.getViewport(At);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),V.viewport(o)}n=W.getFrustum(At),y(M,T,Ft,et,ot,this.type)}W.isPointLightShadow!==!0&&this.type===Ir&&d(W,T),W.needsUpdate=!1}_=this.type,m.needsUpdate=!1,s.setRenderTarget(R,P,N)};function d(S,M){let T=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new kn(i.x,i.y,{format:ds,type:jn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(M,null,T,f,v,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(M,null,T,p,v,null)}function x(S,M,T,R){let P=null,N=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(N!==void 0)P=N;else if(P=T.isPointLight===!0?l:a,s.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let V=P.uuid,O=M.uuid,X=c[V];X===void 0&&(X={},c[V]=X);let q=X[O];q===void 0&&(q=P.clone(),X[O]=q,M.addEventListener("dispose",b)),P=q}if(P.visible=M.visible,P.wireframe=M.wireframe,R===Ir?P.side=M.shadowSide!==null?M.shadowSide:M.side:P.side=M.shadowSide!==null?M.shadowSide:u[M.side],P.alphaMap=M.alphaMap,P.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,P.map=M.map,P.clipShadows=M.clipShadows,P.clippingPlanes=M.clippingPlanes,P.clipIntersection=M.clipIntersection,P.displacementMap=M.displacementMap,P.displacementScale=M.displacementScale,P.displacementBias=M.displacementBias,P.wireframeLinewidth=M.wireframeLinewidth,P.linewidth=M.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let V=s.properties.get(P);V.light=T}return P}function y(S,M,T,R,P,N){if(S.visible===!1)return;if(S.layers.test(P)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&N===Ir)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let X=t.update(S),q=S.material;if(Array.isArray(q)){let et=X.groups;for(let W=0,z=et.length;W<z;W++){let H=et[W],Q=q[H.materialIndex];if(Q&&Q.visible){let ot=x(S,Q,R,N);S.onBeforeShadow(s,S,M,T,X,ot,H),s.renderBufferDirect(T,null,X,ot,S,H),S.onAfterShadow(s,S,M,T,X,ot,H)}}}else if(q.visible){let et=x(S,q,R,N);S.onBeforeShadow(s,S,M,T,X,et,null),s.renderBufferDirect(T,null,X,et,S,null),S.onAfterShadow(s,S,M,T,X,et,null)}}let O=S.children;for(let X=0,q=O.length;X<q;X++)y(O[X],M,T,R,P,N)}function b(S){S.target.removeEventListener("dispose",b);for(let T in c){let R=c[T],P=S.target.uuid;P in R&&(R[P].dispose(),delete R[P])}}}function hx(s,t){function e(){let U=!1,nt=new Oe,ht=null,ft=new Oe(0,0,0,0);return{setMask:function(Tt){ht!==Tt&&!U&&(s.colorMask(Tt,Tt,Tt,Tt),ht=Tt)},setLocked:function(Tt){U=Tt},setClear:function(Tt,Ct,ie,ut,ue){ue===!0&&(Tt*=ut,Ct*=ut,ie*=ut),nt.set(Tt,Ct,ie,ut),ft.equals(nt)===!1&&(s.clearColor(Tt,Ct,ie,ut),ft.copy(nt))},reset:function(){U=!1,ht=null,ft.set(-1,0,0,0)}}}function n(){let U=!1,nt=!1,ht=null,ft=null,Tt=null;return{setReversed:function(Ct){if(nt!==Ct){let ie=t.get("EXT_clip_control");Ct?ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.ZERO_TO_ONE_EXT):ie.clipControlEXT(ie.LOWER_LEFT_EXT,ie.NEGATIVE_ONE_TO_ONE_EXT),nt=Ct;let ut=Tt;Tt=null,this.setClear(ut)}},getReversed:function(){return nt},setTest:function(Ct){Ct?pt(s.DEPTH_TEST):qt(s.DEPTH_TEST)},setMask:function(Ct){ht!==Ct&&!U&&(s.depthMask(Ct),ht=Ct)},setFunc:function(Ct){if(nt&&(Ct=Dd[Ct]),ft!==Ct){switch(Ct){case Fa:s.depthFunc(s.NEVER);break;case Oa:s.depthFunc(s.ALWAYS);break;case ka:s.depthFunc(s.LESS);break;case dr:s.depthFunc(s.LEQUAL);break;case Ba:s.depthFunc(s.EQUAL);break;case za:s.depthFunc(s.GEQUAL);break;case Ga:s.depthFunc(s.GREATER);break;case Va:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ft=Ct}},setLocked:function(Ct){U=Ct},setClear:function(Ct){Tt!==Ct&&(Tt=Ct,nt&&(Ct=1-Ct),s.clearDepth(Ct))},reset:function(){U=!1,ht=null,ft=null,Tt=null,nt=!1}}}function i(){let U=!1,nt=null,ht=null,ft=null,Tt=null,Ct=null,ie=null,ut=null,ue=null;return{setTest:function(Ht){U||(Ht?pt(s.STENCIL_TEST):qt(s.STENCIL_TEST))},setMask:function(Ht){nt!==Ht&&!U&&(s.stencilMask(Ht),nt=Ht)},setFunc:function(Ht,Rt,fe){(ht!==Ht||ft!==Rt||Tt!==fe)&&(s.stencilFunc(Ht,Rt,fe),ht=Ht,ft=Rt,Tt=fe)},setOp:function(Ht,Rt,fe){(Ct!==Ht||ie!==Rt||ut!==fe)&&(s.stencilOp(Ht,Rt,fe),Ct=Ht,ie=Rt,ut=fe)},setLocked:function(Ht){U=Ht},setClear:function(Ht){ue!==Ht&&(s.clearStencil(Ht),ue=Ht)},reset:function(){U=!1,nt=null,ht=null,ft=null,Tt=null,Ct=null,ie=null,ut=null,ue=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},u={},f={},p=new WeakMap,g=[],v=null,m=!1,_=null,d=null,x=null,y=null,b=null,S=null,M=null,T=new Kt(0,0,0),R=0,P=!1,N=null,V=null,O=null,X=null,q=null,et=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,z=0,H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(H)[1]),W=z>=1):H.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),W=z>=2);let Q=null,ot={},At=s.getParameter(s.SCISSOR_BOX),Ft=s.getParameter(s.VIEWPORT),j=new Oe().fromArray(At),vt=new Oe().fromArray(Ft);function Lt(U,nt,ht,ft){let Tt=new Uint8Array(4),Ct=s.createTexture();s.bindTexture(U,Ct),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ie=0;ie<ht;ie++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(nt,0,s.RGBA,1,1,ft,0,s.RGBA,s.UNSIGNED_BYTE,Tt):s.texImage2D(nt+ie,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Tt);return Ct}let Xt={};Xt[s.TEXTURE_2D]=Lt(s.TEXTURE_2D,s.TEXTURE_2D,1),Xt[s.TEXTURE_CUBE_MAP]=Lt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xt[s.TEXTURE_2D_ARRAY]=Lt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Xt[s.TEXTURE_3D]=Lt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(s.DEPTH_TEST),o.setFunc(dr),St(!1),ae(wh),pt(s.CULL_FACE),dt(ks);function pt(U){h[U]!==!0&&(s.enable(U),h[U]=!0)}function qt(U){h[U]!==!1&&(s.disable(U),h[U]=!1)}function ze(U,nt){return U===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===nt&&f[s.READ_FRAMEBUFFER]===nt?!1:(s.bindFramebuffer(s.FRAMEBUFFER,nt),f[s.DRAW_FRAMEBUFFER]=nt,f[s.READ_FRAMEBUFFER]=nt,!0):f[U]===nt?!1:(s.bindFramebuffer(U,nt),f[U]=nt,!0)}function Yt(U){return U===s.FRAMEBUFFER&&(U=s.DRAW_FRAMEBUFFER),f[U]||null}function he(U,nt){let ht=g,ft=!1;if(U){ht=p.get(nt),ht===void 0&&(ht=[],p.set(nt,ht));let Tt=U.textures;if(ht.length!==Tt.length||ht[0]!==s.COLOR_ATTACHMENT0){for(let Ct=0,ie=Tt.length;Ct<ie;Ct++)ht[Ct]=s.COLOR_ATTACHMENT0+Ct;ht.length=Tt.length,ft=!0}}else ht[0]!==s.BACK&&(ht[0]=s.BACK,ft=!0);ft&&s.drawBuffers(ht)}function Ce(U){return v!==U?(s.useProgram(U),v=U,!0):!1}let at={[Bs]:s.FUNC_ADD,[nd]:s.FUNC_SUBTRACT,[id]:s.FUNC_REVERSE_SUBTRACT};at[sd]=s.MIN,at[rd]=s.MAX;let _t={[od]:s.ZERO,[ad]:s.ONE,[ld]:s.SRC_COLOR,[Ch]:s.SRC_ALPHA,[pd]:s.SRC_ALPHA_SATURATE,[fd]:s.DST_COLOR,[hd]:s.DST_ALPHA,[cd]:s.ONE_MINUS_SRC_COLOR,[Rh]:s.ONE_MINUS_SRC_ALPHA,[dd]:s.ONE_MINUS_DST_COLOR,[ud]:s.ONE_MINUS_DST_ALPHA,[md]:s.CONSTANT_COLOR,[gd]:s.ONE_MINUS_CONSTANT_COLOR,[_d]:s.CONSTANT_ALPHA,[xd]:s.ONE_MINUS_CONSTANT_ALPHA};function dt(U,nt,ht,ft,Tt,Ct,ie,ut,ue,Ht){if(U===ks){m===!0&&(qt(s.BLEND),m=!1);return}if(m===!1&&(pt(s.BLEND),m=!0),U!==ed){if(U!==_||Ht!==P){if((d!==Bs||b!==Bs)&&(s.blendEquation(s.FUNC_ADD),d=Bs,b=Bs),Ht)switch(U){case Lr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ci:s.blendFunc(s.ONE,s.ONE);break;case Ah:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Eh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Qt("WebGLState: Invalid blending: ",U);break}else switch(U){case Lr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ci:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Ah:Qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eh:Qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qt("WebGLState: Invalid blending: ",U);break}x=null,y=null,S=null,M=null,T.set(0,0,0),R=0,_=U,P=Ht}return}Tt=Tt||nt,Ct=Ct||ht,ie=ie||ft,(nt!==d||Tt!==b)&&(s.blendEquationSeparate(at[nt],at[Tt]),d=nt,b=Tt),(ht!==x||ft!==y||Ct!==S||ie!==M)&&(s.blendFuncSeparate(_t[ht],_t[ft],_t[Ct],_t[ie]),x=ht,y=ft,S=Ct,M=ie),(ut.equals(T)===!1||ue!==R)&&(s.blendColor(ut.r,ut.g,ut.b,ue),T.copy(ut),R=ue),_=U,P=!1}function Ot(U,nt){U.side===Ee?qt(s.CULL_FACE):pt(s.CULL_FACE);let ht=U.side===wn;nt&&(ht=!ht),St(ht),U.blending===Lr&&U.transparent===!1?dt(ks):dt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),r.setMask(U.colorWrite);let ft=U.stencilWrite;a.setTest(ft),ft&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ge(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?pt(s.SAMPLE_ALPHA_TO_COVERAGE):qt(s.SAMPLE_ALPHA_TO_COVERAGE)}function St(U){N!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),N=U)}function ae(U){U!==jf?(pt(s.CULL_FACE),U!==V&&(U===wh?s.cullFace(s.BACK):U===Qf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):qt(s.CULL_FACE),V=U}function Zt(U){U!==O&&(W&&s.lineWidth(U),O=U)}function ge(U,nt,ht){U?(pt(s.POLYGON_OFFSET_FILL),(X!==nt||q!==ht)&&(X=nt,q=ht,o.getReversed()&&(nt=-nt,ht=-ht),s.polygonOffset(nt,ht))):qt(s.POLYGON_OFFSET_FILL)}function ye(U){U?pt(s.SCISSOR_TEST):qt(s.SCISSOR_TEST)}function Pe(U){U===void 0&&(U=s.TEXTURE0+et-1),Q!==U&&(s.activeTexture(U),Q=U)}function G(U,nt,ht){ht===void 0&&(Q===null?ht=s.TEXTURE0+et-1:ht=Q);let ft=ot[ht];ft===void 0&&(ft={type:void 0,texture:void 0},ot[ht]=ft),(ft.type!==U||ft.texture!==nt)&&(Q!==ht&&(s.activeTexture(ht),Q=ht),s.bindTexture(U,nt||Xt[U]),ft.type=U,ft.texture=nt)}function fn(){let U=ot[Q];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function _e(){try{s.compressedTexImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function Ge(){try{s.compressedTexImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function mt(){try{s.texSubImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function on(){try{s.texSubImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function te(){try{s.compressedTexSubImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function re(){try{s.compressedTexSubImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function L(){try{s.texStorage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function E(){try{s.texStorage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function Y(){try{s.texImage2D(...arguments)}catch(U){Qt("WebGLState:",U)}}function ct(){try{s.texImage3D(...arguments)}catch(U){Qt("WebGLState:",U)}}function rt(U){return u[U]!==void 0?u[U]:s.getParameter(U)}function gt(U,nt){u[U]!==nt&&(s.pixelStorei(U,nt),u[U]=nt)}function yt(U){j.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),j.copy(U))}function it(U){vt.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),vt.copy(U))}function st(U,nt){let ht=c.get(nt);ht===void 0&&(ht=new WeakMap,c.set(nt,ht));let ft=ht.get(U);ft===void 0&&(ft=s.getUniformBlockIndex(nt,U.name),s.uniformBlockBinding(nt,ft,ft),ht.set(U,ft))}function xt(U,nt,ht){let Tt=c.get(nt).get(U);l[Tt]!==ht&&(s.bindBufferBase(s.UNIFORM_BUFFER,Tt,ht),l[Tt]=ht)}function kt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},Q=null,ot={},f={},l={},p=new WeakMap,g=[],v=null,m=!1,_=null,d=null,x=null,y=null,b=null,S=null,M=null,T=new Kt(0,0,0),R=0,P=!1,N=null,V=null,O=null,X=null,q=null,j.set(0,0,s.canvas.width,s.canvas.height),vt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:pt,disable:qt,bindFramebuffer:ze,getBoundFramebuffer:Yt,drawBuffers:he,useProgram:Ce,setBlending:dt,setMaterial:Ot,setFlipSided:St,setCullFace:ae,setLineWidth:Zt,setPolygonOffset:ge,setScissorTest:ye,activeTexture:Pe,bindTexture:G,unbindTexture:fn,compressedTexImage2D:_e,compressedTexImage3D:Ge,texImage2D:Y,texImage3D:ct,pixelStorei:gt,getParameter:rt,updateUBOMapping:st,uniformBlockBinding:xt,texStorage2D:L,texStorage3D:E,texSubImage2D:mt,texSubImage3D:on,compressedTexSubImage2D:te,compressedTexSubImage3D:re,scissor:yt,viewport:it,reset:kt}}function ux(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new lt,h=new WeakMap,u=new Set,f,p=new WeakMap,g=new Set,v=new FinalizationRegistry(L=>g.delete(L)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(L,E){return m?new OffscreenCanvas(L,E):io("canvas")}function d(L,E,Y){let ct=1,rt=re(L);if((rt.width>Y||rt.height>Y)&&(ct=Y/Math.max(rt.width,rt.height)),ct<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let gt=Math.floor(ct*rt.width),yt=Math.floor(ct*rt.height);f===void 0&&(f=_(gt,yt));let it=E?_(gt,yt):f;return it.width=gt,it.height=yt,it.getContext("2d").drawImage(L,0,0,gt,yt),ee("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+gt+"x"+yt+")."),it}else return"data"in L&&ee("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),L;return L}function x(L){return L.type===zn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:L.generateMipmaps}function y(L){s.generateMipmap(L)}function b(L){return L.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?s.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function S(L,E,Y,ct,rt,gt=!1){if(L!==null){if(s[L]!==void 0)return s[L];ee("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let yt;ct&&(yt=t.get("EXT_texture_norm16"),yt||ee("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=E;if(E===s.RED&&(Y===s.FLOAT&&(it=s.R32F),Y===s.HALF_FLOAT&&(it=s.R16F),Y===s.UNSIGNED_BYTE&&(it=s.R8),Y===s.UNSIGNED_SHORT&&yt&&(it=yt.R16_EXT),Y===s.SHORT&&yt&&(it=yt.R16_SNORM_EXT)),E===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(it=s.R8UI),Y===s.UNSIGNED_SHORT&&(it=s.R16UI),Y===s.UNSIGNED_INT&&(it=s.R32UI),Y===s.BYTE&&(it=s.R8I),Y===s.SHORT&&(it=s.R16I),Y===s.INT&&(it=s.R32I)),E===s.RG&&(Y===s.FLOAT&&(it=s.RG32F),Y===s.HALF_FLOAT&&(it=s.RG16F),Y===s.UNSIGNED_BYTE&&(it=s.RG8),Y===s.UNSIGNED_SHORT&&yt&&(it=yt.RG16_EXT),Y===s.SHORT&&yt&&(it=yt.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(it=s.RG8UI),Y===s.UNSIGNED_SHORT&&(it=s.RG16UI),Y===s.UNSIGNED_INT&&(it=s.RG32UI),Y===s.BYTE&&(it=s.RG8I),Y===s.SHORT&&(it=s.RG16I),Y===s.INT&&(it=s.RG32I)),E===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(it=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(it=s.RGB16UI),Y===s.UNSIGNED_INT&&(it=s.RGB32UI),Y===s.BYTE&&(it=s.RGB8I),Y===s.SHORT&&(it=s.RGB16I),Y===s.INT&&(it=s.RGB32I)),E===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(it=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(it=s.RGBA16UI),Y===s.UNSIGNED_INT&&(it=s.RGBA32UI),Y===s.BYTE&&(it=s.RGBA8I),Y===s.SHORT&&(it=s.RGBA16I),Y===s.INT&&(it=s.RGBA32I)),E===s.RGB&&(Y===s.UNSIGNED_SHORT&&yt&&(it=yt.RGB16_EXT),Y===s.SHORT&&yt&&(it=yt.RGB16_SNORM_EXT),Y===s.UNSIGNED_INT_5_9_9_9_REV&&(it=s.RGB9_E5),Y===s.UNSIGNED_INT_10F_11F_11F_REV&&(it=s.R11F_G11F_B10F)),E===s.RGBA){let st=gt?no:be.getTransfer(rt);Y===s.FLOAT&&(it=s.RGBA32F),Y===s.HALF_FLOAT&&(it=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(it=st===De?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT&&yt&&(it=yt.RGBA16_EXT),Y===s.SHORT&&yt&&(it=yt.RGBA16_SNORM_EXT),Y===s.UNSIGNED_SHORT_4_4_4_4&&(it=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(it=s.RGB5_A1)}return(it===s.R16F||it===s.R32F||it===s.RG16F||it===s.RG32F||it===s.RGBA16F||it===s.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function M(L,E){let Y;return L?E===null||E===yi||E===zs?Y=s.DEPTH24_STENCIL8:E===zn?Y=s.DEPTH32F_STENCIL8:E===Dr&&(Y=s.DEPTH24_STENCIL8,ee("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===yi||E===zs?Y=s.DEPTH_COMPONENT24:E===zn?Y=s.DEPTH_COMPONENT32F:E===Dr&&(Y=s.DEPTH_COMPONENT16),Y}function T(L,E){return x(L)===!0||L.isFramebufferTexture&&L.minFilter!==tn&&L.minFilter!==Fn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function R(L){let E=new WeakRef(L);n.get(L).__ref=E,g.add(E),v.register(L,E,E)}function P(L){let E=n.get(L).__ref;E!==void 0&&(g.delete(E),v.unregister(E))}function N(L){O(L.target)}function V(L){X(L.target)}function O(L){L.removeEventListener("dispose",N),P(L),et(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&u.delete(L)}function X(L){L.removeEventListener("dispose",V),P(L),z(L)}function q(){for(let L of g){let E=L.deref();E!==void 0&&(E.isRenderTarget===!0?X(E):O(E))}g.clear(),u.clear()}function et(L){let E=n.get(L);if(E.__webglInit===void 0)return;let Y=L.source,ct=p.get(Y);if(ct){let rt=ct[E.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&W(L),Object.keys(ct).length===0&&p.delete(Y)}n.remove(L)}function W(L){let E=n.get(L);s.deleteTexture(E.__webglTexture);let Y=L.source,ct=p.get(Y);delete ct[E.__cacheKey],o.memory.textures--}function z(L){let E=n.get(L);E.__depthDisposeCallback&&E.__depthDisposeCallback();let Y=L.depthTexture;if(Y&&Y.renderTarget===L&&O(Y),L.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(E.__webglFramebuffer[rt]))for(let gt=0;gt<E.__webglFramebuffer[rt].length;gt++)s.deleteFramebuffer(E.__webglFramebuffer[rt][gt]);else s.deleteFramebuffer(E.__webglFramebuffer[rt]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[rt])}else{if(Array.isArray(E.__webglFramebuffer))for(let rt=0;rt<E.__webglFramebuffer.length;rt++)s.deleteFramebuffer(E.__webglFramebuffer[rt]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let rt=0;rt<E.__webglColorRenderbuffer.length;rt++)E.__webglColorRenderbuffer[rt]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[rt]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ct=L.textures;for(let rt=0,gt=ct.length;rt<gt;rt++){let yt=n.get(ct[rt]);yt.__webglTexture&&(s.deleteTexture(yt.__webglTexture),o.memory.textures--),n.remove(ct[rt])}n.remove(L)}let H=0;function Q(){H=0}function ot(){return H}function At(L){H=L}function Ft(){let L=H;return L>=i.maxTextures&&ee("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+i.maxTextures),H+=1,L}function j(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.mipmapsAutoUpdate),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function vt(L,E){let Y=n.get(L);if(L.isVideoTexture&&on(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){let ct=L.image;if(ct===null)ee("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)ee("WebGLRenderer: Texture marked for update but image is incomplete");else{dt(Y,L,E);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+E)}function Lt(L,E){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){dt(Y,L,E);return}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+E)}function Xt(L,E){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){dt(Y,L,E);return}e.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+E)}function pt(L,E){let Y=n.get(L);if(L.version>0&&Y.__version!==L.version){Ot(Y,L,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+E)}let qt={[pr]:s.REPEAT,[Ci]:s.CLAMP_TO_EDGE,[Ha]:s.MIRRORED_REPEAT},ze={[tn]:s.NEAREST,[yl]:s.NEAREST_MIPMAP_NEAREST,[Oh]:s.NEAREST_MIPMAP_LINEAR,[Fn]:s.LINEAR,[Md]:s.LINEAR_MIPMAP_NEAREST,[Ji]:s.LINEAR_MIPMAP_LINEAR},Yt={[wd]:s.NEVER,[qh]:s.ALWAYS,[Ad]:s.LESS,[Wh]:s.LEQUAL,[Ed]:s.EQUAL,[Xh]:s.GEQUAL,[Cd]:s.GREATER,[Rd]:s.NOTEQUAL};function he(L,E){let Y=E.magFilter,ct=E.minFilter;if(E.type===zn&&E.format!==Pi&&E.format!==Fi&&t.has("OES_texture_float_linear")===!1&&((Y!==tn||ct!==tn&&ct!==yl)&&oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=tn,ct=ct!==tn&&ct!==Fn&&E.mipmaps.length>0?yl:tn),s.texParameteri(L,s.TEXTURE_WRAP_S,qt[E.wrapS]),s.texParameteri(L,s.TEXTURE_WRAP_T,qt[E.wrapT]),(L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY)&&s.texParameteri(L,s.TEXTURE_WRAP_R,qt[E.wrapR]),s.texParameteri(L,s.TEXTURE_MAG_FILTER,ze[Y]),s.texParameteri(L,s.TEXTURE_MIN_FILTER,ze[ct]),E.compareFunction&&(s.texParameteri(L,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(L,s.TEXTURE_COMPARE_FUNC,Yt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===tn||E.minFilter!==Oh&&E.minFilter!==Ji||E.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");s.texParameterf(L,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ce(L,E){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",N),R(E));let ct=E.source,rt=p.get(ct);rt===void 0&&(rt={},p.set(ct,rt));let gt=j(E);if(gt!==L.__cacheKey){rt[gt]===void 0&&(rt[gt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),rt[gt].usedTimes++;let yt=rt[L.__cacheKey];yt!==void 0&&(rt[L.__cacheKey].usedTimes--,yt.usedTimes===0&&W(E)),L.__cacheKey=gt,L.__webglTexture=rt[gt].texture}return Y}function at(L,E,Y){return Math.floor(Math.floor(L/Y)/E)}function _t(L,E,Y,ct){let gt=L.updateRanges;if(gt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,Y,ct,E.data);else{gt.sort((kt,U)=>kt.start-U.start);let yt=0;for(let kt=1;kt<gt.length;kt++){let U=gt[yt],nt=gt[kt],ht=U.start+U.count,ft=at(nt.start,E.width,4),Tt=at(U.start,E.width,4);nt.start<=ht+1&&ft===Tt&&at(nt.start+nt.count-1,E.width,4)===ft?U.count=Math.max(U.count,nt.start+nt.count-U.start):(++yt,gt[yt]=nt)}gt.length=yt+1;let it=e.getParameter(s.UNPACK_ROW_LENGTH),st=e.getParameter(s.UNPACK_SKIP_PIXELS),xt=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let kt=0,U=gt.length;kt<U;kt++){let nt=gt[kt],ht=Math.floor(nt.start/4),ft=Math.ceil(nt.count/4),Tt=ht%E.width,Ct=Math.floor(ht/E.width),ie=ft,ut=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(s.TEXTURE_2D,0,Tt,Ct,ie,ut,Y,ct,E.data)}L.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,it),e.pixelStorei(s.UNPACK_SKIP_PIXELS,st),e.pixelStorei(s.UNPACK_SKIP_ROWS,xt)}}function dt(L,E,Y){let ct=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ct=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ct=s.TEXTURE_3D);let rt=Ce(L,E),gt=E.source;e.bindTexture(ct,L.__webglTexture,s.TEXTURE0+Y);let yt=n.get(gt);if(gt.version!==yt.__version||rt===!0){if(e.activeTexture(s.TEXTURE0+Y),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ut=be.getPrimaries(be.workingColorSpace),ue=E.colorSpace===Ki?null:be.getPrimaries(E.colorSpace),Ht=E.colorSpace===Ki||ut===ue?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht)}e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let st=d(E.image,!1,i.maxTextureSize);st=te(E,st);let xt=r.convert(E.format,E.colorSpace),kt=r.convert(E.type),U=S(E.internalFormat,xt,kt,E.normalized,E.colorSpace,E.isVideoTexture);he(ct,E);let nt,ht=E.mipmaps,ft=E.isVideoTexture!==!0,Tt=yt.__version===void 0||rt===!0,Ct=gt.dataReady,ie=T(E,st);if(E.isDepthTexture)U=M(E.format===Fi,E.type),Tt&&(ft?e.texStorage2D(s.TEXTURE_2D,1,U,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,U,st.width,st.height,0,xt,kt,null));else if(E.isDataTexture)if(ht.length>0){ft&&Tt&&e.texStorage2D(s.TEXTURE_2D,ie,U,ht[0].width,ht[0].height);for(let ut=0,ue=ht.length;ut<ue;ut++)nt=ht[ut],ft?Ct&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,nt.width,nt.height,xt,kt,nt.data):e.texImage2D(s.TEXTURE_2D,ut,U,nt.width,nt.height,0,xt,kt,nt.data);E.generateMipmaps=!1}else ft?(Tt&&e.texStorage2D(s.TEXTURE_2D,ie,U,st.width,st.height),Ct&&_t(E,st,xt,kt)):e.texImage2D(s.TEXTURE_2D,0,U,st.width,st.height,0,xt,kt,st.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ft&&Tt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ie,U,ht[0].width,ht[0].height,st.depth);for(let ut=0,ue=ht.length;ut<ue;ut++)if(nt=ht[ut],E.format!==Mi)if(xt!==null)if(ft){if(Ct)if(E.layerUpdates.size>0){let Ht=Qh(nt.width,nt.height,E.format,E.type);for(let Rt of E.layerUpdates){let fe=nt.data.subarray(Rt*Ht/nt.data.BYTES_PER_ELEMENT,(Rt+1)*Ht/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,Rt,nt.width,nt.height,1,xt,fe)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,nt.width,nt.height,st.depth,xt,nt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ut,U,nt.width,nt.height,st.depth,0,nt.data,0,0);else ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?Ct&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ut,0,0,0,nt.width,nt.height,st.depth,xt,kt,nt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ut,U,nt.width,nt.height,st.depth,0,xt,kt,nt.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ft&&Tt&&e.texStorage2D(s.TEXTURE_2D,ie,U,ht[0].width,ht[0].height);for(let ut=0,ue=ht.length;ut<ue;ut++)nt=ht[ut],E.format!==Mi?xt!==null?ft?Ct&&e.compressedTexSubImage2D(s.TEXTURE_2D,ut,0,0,nt.width,nt.height,xt,nt.data):e.compressedTexImage2D(s.TEXTURE_2D,ut,U,nt.width,nt.height,0,nt.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?Ct&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,nt.width,nt.height,xt,kt,nt.data):e.texImage2D(s.TEXTURE_2D,ut,U,nt.width,nt.height,0,xt,kt,nt.data)}else if(E.isDataArrayTexture)if(ft){if(Tt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ie,U,st.width,st.height,st.depth),Ct)if(E.layerUpdates.size>0){let ut=Qh(st.width,st.height,E.format,E.type);for(let ue of E.layerUpdates){let Ht=st.data.subarray(ue*ut/st.data.BYTES_PER_ELEMENT,(ue+1)*ut/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ue,st.width,st.height,1,xt,kt,Ht)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,xt,kt,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,U,st.width,st.height,st.depth,0,xt,kt,st.data);else if(E.isData3DTexture)ft?(Tt&&e.texStorage3D(s.TEXTURE_3D,ie,U,st.width,st.height,st.depth),Ct&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,xt,kt,st.data)):e.texImage3D(s.TEXTURE_3D,0,U,st.width,st.height,st.depth,0,xt,kt,st.data);else if(E.isFramebufferTexture){if(Tt)if(ft)e.texStorage2D(s.TEXTURE_2D,ie,U,st.width,st.height);else{let ut=st.width,ue=st.height;for(let Ht=0;Ht<ie;Ht++)e.texImage2D(s.TEXTURE_2D,Ht,U,ut,ue,0,xt,kt,null),ut>>=1,ue>>=1}}else if(E.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ut=s.canvas;if(ut.getAttribute("content")!=="drawable"&&ut.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==ut){ut.appendChild(st),u.add(E),ut.onpaint=fe=>{let dn=fe.changedElements;for(let di of u)dn.includes(di.image)&&(di.needsUpdate=!0)},ut.requestPaint();return}let ue;try{ue=ut.getElementImageDefaultSize(st)}catch(fe){if(fe.name!=="InvalidStateError")throw fe;ut.requestPaint();return}let Ht=Math.ceil(ue.width),Rt=Math.ceil(ue.height);if(Ht===0||Rt===0)return;(Tt||L.__width!==Ht||L.__height!==Rt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Ht,Rt,0,s.RGBA,s.UNSIGNED_BYTE,null),L.__width=Ht,L.__height=Rt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,st,{width:Ht,height:Rt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ht.length>0){if(ft&&Tt){let ut=re(ht[0]);e.texStorage2D(s.TEXTURE_2D,ie,U,ut.width,ut.height)}for(let ut=0,ue=ht.length;ut<ue;ut++)nt=ht[ut],ft?Ct&&e.texSubImage2D(s.TEXTURE_2D,ut,0,0,xt,kt,nt):e.texImage2D(s.TEXTURE_2D,ut,U,xt,kt,nt);E.generateMipmaps=!1}else if(ft){if(Tt){let ut=re(st);e.texStorage2D(s.TEXTURE_2D,ie,U,ut.width,ut.height)}Ct&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,xt,kt,st)}else e.texImage2D(s.TEXTURE_2D,0,U,xt,kt,st);x(E)&&E.mipmapsAutoUpdate===!0&&y(ct),yt.__version=gt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Ot(L,E,Y){if(E.image.length!==6)return;let ct=Ce(L,E),rt=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,L.__webglTexture,s.TEXTURE0+Y);let gt=n.get(rt);if(rt.version!==gt.__version||ct===!0){e.activeTexture(s.TEXTURE0+Y);let yt=be.getPrimaries(be.workingColorSpace),it=E.colorSpace===Ki?null:be.getPrimaries(E.colorSpace),st=E.colorSpace===Ki||yt===it?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let xt=E.isCompressedTexture||E.image[0].isCompressedTexture,kt=E.image[0]&&E.image[0].isDataTexture,U=[];for(let Rt=0;Rt<6;Rt++)!xt&&!kt?U[Rt]=d(E.image[Rt],!0,i.maxCubemapSize):U[Rt]=kt?E.image[Rt].image:E.image[Rt],U[Rt]=te(E,U[Rt]);let nt=U[0],ht=r.convert(E.format,E.colorSpace),ft=r.convert(E.type),Tt=S(E.internalFormat,ht,ft,E.normalized,E.colorSpace),Ct=E.isVideoTexture!==!0,ie=gt.__version===void 0||ct===!0,ut=rt.dataReady,ue=T(E,nt);he(s.TEXTURE_CUBE_MAP,E);let Ht;if(E.isDepthTexture){if(Tt=M(E.format===Fi,E.type),ie)if(Ct)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,Tt,nt.width,nt.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Tt,nt.width,nt.height,0,ht,ft,null)}else if(xt){Ct&&ie&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ue,Tt,nt.width,nt.height);for(let Rt=0;Rt<6;Rt++){Ht=U[Rt].mipmaps;for(let fe=0;fe<Ht.length;fe++){let dn=Ht[fe];E.format!==Mi?ht!==null?Ct?ut&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe,0,0,dn.width,dn.height,ht,dn.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe,Tt,dn.width,dn.height,0,dn.data):ee("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe,0,0,dn.width,dn.height,ht,ft,dn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe,Tt,dn.width,dn.height,0,ht,ft,dn.data)}}}else{if(Ht=E.mipmaps,Ct&&ie){Ht.length>0&&ue++;let Rt=re(U[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ue,Tt,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(kt){Ct?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,U[Rt].width,U[Rt].height,ht,ft,U[Rt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Tt,U[Rt].width,U[Rt].height,0,ht,ft,U[Rt].data);for(let fe=0;fe<Ht.length;fe++){let di=Ht[fe].image[Rt].image;Ct?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe+1,0,0,di.width,di.height,ht,ft,di.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe+1,Tt,di.width,di.height,0,ht,ft,di.data)}}else{Ct?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,ht,ft,U[Rt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Tt,ht,ft,U[Rt]);for(let fe=0;fe<Ht.length;fe++){let dn=Ht[fe];Ct?ut&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe+1,0,0,ht,ft,dn.image[Rt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,fe+1,Tt,ht,ft,dn.image[Rt])}}}x(E)&&E.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),gt.__version=rt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function St(L,E,Y,ct,rt,gt){let yt=r.convert(Y.format,Y.colorSpace),it=r.convert(Y.type),st=S(Y.internalFormat,yt,it,Y.normalized,Y.colorSpace),xt=n.get(E),kt=n.get(Y);if(kt.__renderTarget=E,!xt.__hasExternalTextures){let U=Math.max(1,E.width>>gt),nt=Math.max(1,E.height>>gt);rt===s.TEXTURE_3D||rt===s.TEXTURE_2D_ARRAY?e.texImage3D(rt,gt,st,U,nt,E.depth,0,yt,it,null):e.texImage2D(rt,gt,st,U,nt,0,yt,it,null)}e.bindFramebuffer(s.FRAMEBUFFER,L),mt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ct,rt,kt.__webglTexture,0,Ge(E)):(rt===s.TEXTURE_2D||rt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ct,rt,kt.__webglTexture,gt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ae(L,E,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,L),E.depthBuffer){let ct=E.depthTexture,rt=ct&&ct.isDepthTexture?ct.type:null,gt=M(E.stencilBuffer,rt),yt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;mt(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ge(E),gt,E.width,E.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge(E),gt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,gt,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,L)}else{let ct=E.textures;for(let rt=0;rt<ct.length;rt++){let gt=ct[rt],yt=r.convert(gt.format,gt.colorSpace),it=r.convert(gt.type),st=S(gt.internalFormat,yt,it,gt.normalized,gt.colorSpace);mt(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ge(E),st,E.width,E.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge(E),st,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,st,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Zt(L,E,Y){let ct=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(E.depthTexture);rt.__renderTarget=E;let gt=ct?E.depthTexture.image[0]:E.depthTexture.image;(!rt.__webglTexture||gt.width!==E.width||gt.height!==E.height)&&(gt.width=E.width,gt.height=E.height,E.depthTexture.needsUpdate=!0),ct?pt(E.depthTexture,0):vt(E.depthTexture,0);let yt=rt.__webglTexture,it=Ge(E),st=ct?s.TEXTURE_CUBE_MAP_POSITIVE_X+Y:s.TEXTURE_2D,xt=E.depthTexture.format===Fi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===Pi)mt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,st,yt,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,xt,st,yt,0);else if(E.depthTexture.format===Fi)mt(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,xt,st,yt,0,it):s.framebufferTexture2D(s.FRAMEBUFFER,xt,st,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ge(L){let E=n.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let ct=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ct){let rt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ct.removeEventListener("dispose",rt)};ct.addEventListener("dispose",rt),E.__depthDisposeCallback=rt}E.__boundDepthTexture=ct}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(Y)for(let ct=0;ct<6;ct++)Zt(E.__webglFramebuffer[ct],L,ct);else L.texture.mipmaps.length>0?Zt(E.__webglFramebuffer[0],L,0):Zt(E.__webglFramebuffer,L,0);else if(Y){E.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[ct]),E.__webglDepthbuffer[ct]===void 0)E.__webglDepthbuffer[ct]=s.createRenderbuffer(),ae(E.__webglDepthbuffer[ct],L,!1);else{let rt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=E.__webglDepthbuffer[ct];s.bindRenderbuffer(s.RENDERBUFFER,gt),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,gt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),ae(E.__webglDepthbuffer,L,!1);else{let rt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,gt),s.framebufferRenderbuffer(s.FRAMEBUFFER,rt,s.RENDERBUFFER,gt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ye(L,E,Y){let ct=n.get(L);E!==void 0&&St(ct.__webglFramebuffer,L,L.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&ge(L)}function Pe(L){let E=L.texture,Y=n.get(L),ct=n.get(E);L.addEventListener("dispose",V),R(L);let rt=L.textures,gt=L.isWebGLCubeRenderTarget===!0,yt=rt.length>1;if(yt||(ct.__webglTexture===void 0&&(ct.__webglTexture=s.createTexture()),ct.__version=E.version,o.memory.textures++),gt){Y.__webglFramebuffer=[];for(let it=0;it<6;it++)if(E.mipmaps.length>0){Y.__webglFramebuffer[it]=[];for(let st=0;st<E.mipmaps.length;st++)Y.__webglFramebuffer[it][st]=s.createFramebuffer()}else Y.__webglFramebuffer[it]=s.createFramebuffer()}else{if(E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let it=0;it<E.mipmaps.length;it++)Y.__webglFramebuffer[it]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(yt)for(let it=0,st=rt.length;it<st;it++){let xt=n.get(rt[it]);xt.__webglTexture===void 0&&(xt.__webglTexture=s.createTexture(),o.memory.textures++)}if(L.samples>0&&mt(L)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let it=0;it<rt.length;it++){let st=rt[it];Y.__webglColorRenderbuffer[it]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[it]);let xt=r.convert(st.format,st.colorSpace),kt=r.convert(st.type),U=S(st.internalFormat,xt,kt,st.normalized,st.colorSpace,L.isXRRenderTarget===!0),nt=Ge(L);s.renderbufferStorageMultisample(s.RENDERBUFFER,nt,U,L.width,L.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+it,s.RENDERBUFFER,Y.__webglColorRenderbuffer[it])}s.bindRenderbuffer(s.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),ae(Y.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(gt){e.bindTexture(s.TEXTURE_CUBE_MAP,ct.__webglTexture),he(s.TEXTURE_CUBE_MAP,E);for(let it=0;it<6;it++)if(E.mipmaps.length>0)for(let st=0;st<E.mipmaps.length;st++)St(Y.__webglFramebuffer[it][st],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else St(Y.__webglFramebuffer[it],L,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);x(E)?y(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let it=0,st=rt.length;it<st;it++){let xt=rt[it],kt=n.get(xt),U=s.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(U=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(U,kt.__webglTexture),he(U,xt),St(Y.__webglFramebuffer,L,xt,s.COLOR_ATTACHMENT0+it,U,0),x(xt)&&y(U)}e.unbindTexture()}else{let it=s.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(it=L.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(it,ct.__webglTexture),he(it,E),E.mipmaps.length>0)for(let st=0;st<E.mipmaps.length;st++)St(Y.__webglFramebuffer[st],L,E,s.COLOR_ATTACHMENT0,it,st);else St(Y.__webglFramebuffer,L,E,s.COLOR_ATTACHMENT0,it,0);x(E)?y(it):E.mipmaps.length>0&&s.texParameteri(it,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&ge(L)}function G(L){let E=L.textures;for(let Y=0,ct=E.length;Y<ct;Y++){let rt=E[Y];if(x(rt)&&rt.mipmapsAutoUpdate===!0){let gt=b(L),yt=n.get(rt).__webglTexture;e.bindTexture(gt,yt),y(gt),e.unbindTexture()}}}let fn=[];function _e(L){if(L.samples>0){if(mt(L)===!1){let E=L.textures,Y=L.width,ct=L.height,rt=s.COLOR_BUFFER_BIT,gt=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=n.get(L),it=E.length>1;if(it)for(let xt=0;xt<E.length;xt++)e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let xt=0;xt<E.length;xt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(rt|=s.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(rt|=s.STENCIL_BUFFER_BIT)),it){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);let kt=n.get(E[xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,kt,0)}s.blitFramebuffer(0,0,Y,ct,0,0,Y,ct,rt,s.NEAREST),l===!0&&(fn.length=0,fn.push(s.COLOR_ATTACHMENT0+xt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&fn.push(gt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,fn))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),it)for(let xt=0;xt<E.length;xt++){e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,yt.__webglColorRenderbuffer[xt]);let kt=n.get(E[xt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,kt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let E=L.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Ge(L){return Math.min(i.maxSamples,L.samples)}function mt(L){let E=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function on(L){let E=o.render.frame;h.get(L)!==E&&(h.set(L,E),L.update())}function te(L,E){let Y=L.colorSpace,ct=L.format,rt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==eo&&Y!==Ki&&(be.getTransfer(Y)===De?(ct!==Mi||rt!==qn)&&ee("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qt("WebGLTextures: Unsupported texture color space:",Y)),E}function re(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Ft,this.resetTextureUnits=Q,this.getTextureUnits=ot,this.setTextureUnits=At,this.setTexture2D=vt,this.setTexture2DArray=Lt,this.setTexture3D=Xt,this.setTextureCube=pt,this.rebindTextures=ye,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=St,this.useMultisampledRTT=mt,this.dispose=q}function fx(s,t){function e(n,i=Ki){let r,o=be.getTransfer(i);if(n===qn)return s.UNSIGNED_BYTE;if(n===bl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Sl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===zh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Gh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===kh)return s.BYTE;if(n===Bh)return s.SHORT;if(n===Dr)return s.UNSIGNED_SHORT;if(n===Ml)return s.INT;if(n===yi)return s.UNSIGNED_INT;if(n===zn)return s.FLOAT;if(n===jn)return s.HALF_FLOAT;if(n===Vh)return s.ALPHA;if(n===Hh)return s.RGB;if(n===Mi)return s.RGBA;if(n===Pi)return s.DEPTH_COMPONENT;if(n===Fi)return s.DEPTH_STENCIL;if(n===Tl)return s.RED;if(n===wl)return s.RED_INTEGER;if(n===ds)return s.RG;if(n===Al)return s.RG_INTEGER;if(n===El)return s.RGBA_INTEGER;if(n===Oo||n===ko||n===Bo||n===zo)if(o===De)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Cl||n===Rl||n===Pl||n===Il)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Go||n===Ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ll||n===Dl)return o===De?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Nl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ul)return r.COMPRESSED_R11_EAC;if(n===Fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Go)return r.COMPRESSED_RG11_EAC;if(n===Ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kl||n===Bl||n===zl||n===Gl||n===Vl||n===Hl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===$l||n===Jl||n===Kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Bl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Hl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$l)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Jl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return o===De?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jl||n===Ql||n===tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===jl)return o===De?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===nc||n===Vo||n===ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var dx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,px=`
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

}`,pu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new go(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Bn({vertexShader:dx,fragmentShader:px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new k(new gn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},mu=class extends Ii{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,v=typeof XRWebGLBinding<"u",m=new pu,_={},d=e.getContextAttributes(),x=null,y=null,b=[],S=[],M=new lt,T=null,R=null,P=new mn;P.viewport=new Oe;let N=new mn;N.viewport=new Oe;let V=[P,N],O=new _l,X=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let vt=b[j];return vt===void 0&&(vt=new vr,b[j]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(j){let vt=b[j];return vt===void 0&&(vt=new vr,b[j]=vt),vt.getGripSpace()},this.getHand=function(j){let vt=b[j];return vt===void 0&&(vt=new vr,b[j]=vt),vt.getHandSpace()};function et(j){let vt=S.indexOf(j.inputSource);if(vt===-1)return;let Lt=b[vt];Lt!==void 0&&(Lt.update(j.inputSource,j.frame,c||o),Lt.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){i.removeEventListener("select",et),i.removeEventListener("selectstart",et),i.removeEventListener("selectend",et),i.removeEventListener("squeeze",et),i.removeEventListener("squeezestart",et),i.removeEventListener("squeezeend",et),i.removeEventListener("end",W),i.removeEventListener("inputsourceschange",z);for(let j=0;j<b.length;j++){let vt=S[j];vt!==null&&(S[j]=null,b[j].disconnect(vt))}X=null,q=null,m.reset();for(let j in _)delete _[j];if(t.setRenderTarget(x),p=null,f=null,u=null,i=null,y=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(M.width,M.height,!1),R!==null){let j=R.camera;j.fov=R.fov,j.zoom=R.zoom,j.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&ee("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&ee("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(x=t.getRenderTarget(),i.addEventListener("select",et),i.addEventListener("selectstart",et),i.addEventListener("selectend",et),i.addEventListener("squeeze",et),i.addEventListener("squeezestart",et),i.addEventListener("squeezeend",et),i.addEventListener("end",W),i.addEventListener("inputsourceschange",z),d.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(M),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,Xt=null,pt=null;d.depth&&(pt=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=d.stencil?Fi:Pi,Xt=d.stencil?zs:yi);let qt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(qt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new kn(f.textureWidth,f.textureHeight,{format:Mi,type:qn,depthTexture:new Yi(f.textureWidth,f.textureHeight,Xt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Lt={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,Lt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new kn(p.framebufferWidth,p.framebufferHeight,{format:Mi,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Ft.setContext(i),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(j){for(let vt=0;vt<j.removed.length;vt++){let Lt=j.removed[vt],Xt=S.indexOf(Lt);Xt>=0&&(S[Xt]=null,b[Xt].disconnect(Lt))}for(let vt=0;vt<j.added.length;vt++){let Lt=j.added[vt],Xt=S.indexOf(Lt);if(Xt===-1){for(let qt=0;qt<b.length;qt++)if(qt>=S.length){S.push(Lt),Xt=qt;break}else if(S[qt]===null){S[qt]=Lt,Xt=qt;break}if(Xt===-1)break}let pt=b[Xt];pt&&pt.connect(Lt)}}function H(j,vt){vt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(vt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let vt=j.near,Lt=j.far;m.texture!==null&&(m.depthNear>0&&(vt=m.depthNear),m.depthFar>0&&(Lt=m.depthFar)),O.near=N.near=P.near=vt,O.far=N.far=P.far=Lt,(X!==O.near||q!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),X=O.near,q=O.far),O.layers.mask=j.layers.mask|6,P.layers.mask=O.layers.mask&-5,N.layers.mask=O.layers.mask&-3;let Xt=j.parent,pt=O.cameras;H(O,Xt);for(let qt=0;qt<pt.length;qt++)H(pt[qt],Xt);O.projectionMatrix.copy(P.projectionMatrix),O.projectionMatrixInverse.copy(P.projectionMatrixInverse),R===null&&j.isPerspectiveCamera&&(R={camera:j,fov:j.fov,zoom:j.zoom}),Q(j,O,Xt)};function Q(j,vt,Lt){Lt===null?j.matrix.copy(vt.matrixWorld):(j.matrix.copy(Lt.matrixWorld),j.matrix.invert(),j.matrix.multiply(vt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(vt.projectionMatrix),j.projectionMatrixInverse.copy(vt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ro*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(j){return _[j]};let ot=null;function At(j,vt){if(h=vt.getViewerPose(c||o),g=vt,h!==null){let Lt=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let Xt=!1;Lt.length!==O.cameras.length&&(O.cameras.length=0,Xt=!0);for(let Yt=0;Yt<Lt.length;Yt++){let he=Lt[Yt],Ce=null;if(p!==null)Ce=p.getViewport(he);else{let _t=u.getViewSubImage(f,he);Ce=_t.viewport,Yt===0&&(t.setRenderTargetTextures(y,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(y))}let at=V[Yt];at===void 0&&(at=new mn,at.layers.enable(Yt),at.viewport=new Oe,V[Yt]=at),at.matrix.fromArray(he.transform.matrix),at.matrix.decompose(at.position,at.quaternion,at.scale),at.projectionMatrix.fromArray(he.projectionMatrix),at.projectionMatrixInverse.copy(at.projectionMatrix).invert(),at.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),Yt===0&&(O.matrix.copy(at.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Xt===!0&&O.cameras.push(at)}let pt=i.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Yt=u.getDepthInformation(Lt[0]);Yt&&Yt.isValid&&Yt.texture&&m.init(Yt,i.renderState)}if(pt&&pt.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Yt=0;Yt<Lt.length;Yt++){let he=Lt[Yt].camera;if(he){let Ce=_[he];Ce||(Ce=new go,_[he]=Ce);let at=u.getCameraImage(he);Ce.sourceTexture=at}}}}for(let Lt=0;Lt<b.length;Lt++){let Xt=S[Lt],pt=b[Lt];Xt!==null&&pt!==void 0&&pt.update(Xt,vt,c||o)}ot&&ot(j,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),g=null}let Ft=new f0;Ft.setAnimationLoop(At),this.setAnimationLoop=function(j){ot=j},this.dispose=function(){}}},mx=new we,b0=new oe;b0.set(-1,0,0,0,1,0,0,0,1);function gx(s,t){function e(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,Jh(s)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function i(m,_,d,x,y){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),u(m,_)):_.isMeshPhongMaterial?(r(m,_),h(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),f(m,_),_.isMeshPhysicalMaterial&&p(m,_,y)):_.isMeshMatcapMaterial?(r(m,_),g(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),v(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&a(m,_)):_.isPointsMaterial?l(m,_,d,x):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,e(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===wn&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,e(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===wn&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,e(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,e(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let d=t.get(_),x=d.envMap,y=d.envMapRotation;x&&(m.envMap.value=x,m.envMapRotation.value.setFromMatrix4(mx.makeRotationFromEuler(y)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(b0),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform))}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,d,x){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*d,m.scale.value=x*.5,_.map&&(m.map.value=_.map,e(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,e(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,e(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function u(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function f(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function p(m,_,d){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===wn&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=d.texture,m.transmissionSamplerSize.value.set(d.width,d.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,_){_.matcap&&(m.matcap.value=_.matcap)}function v(m,_){let d=t.get(_).light;m.referencePosition.value.setFromMatrixPosition(d.matrixWorld),m.nearDistance.value=d.shadow.camera.near,m.farDistance.value=d.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function _x(s,t,e,n){let i={},r={};function o(d,x){let y=x.program;n.uniformBlockBinding(d,y,i[d.id])}function a(d,x){let y=i[d.id];y===void 0&&(g(d),y=l(d),i[d.id]=y,d.addEventListener("dispose",m));let b=x.program;n.updateUBOMapping(d,b);let S=t.render.frame;r[d.id]!==S&&(c(d),r[d.id]=S)}function l(d){let x=s.createBuffer(),y=d.__size,b=d.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,y,b),s.bindBuffer(s.UNIFORM_BUFFER,null),x}function c(d){let x=i[d.id],y=d.uniforms,b=d.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let S=0,M=y.length;S<M;S++){let T=y[S];if(Array.isArray(T))for(let R=0,P=T.length;R<P;R++)h(T[R],S,R,b);else h(T,S,0,b)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(d,x,y,b){if(f(d,x,y,b)===!0){let S=d.__offset,M=d.value;if(Array.isArray(M)){let T=0;for(let R=0;R<M.length;R++){let P=M[R],N=v(P,!0);u(P,d.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(M,d.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,S,d.__data)}}function u(d,x,y){typeof d=="number"||typeof d=="boolean"?x[y]=d:d.isMatrix3?(x[y]=d.elements[0],x[y+1]=d.elements[1],x[y+2]=d.elements[2],x[y+3]=0,x[y+4]=d.elements[3],x[y+5]=d.elements[4],x[y+6]=d.elements[5],x[y+7]=0,x[y+8]=d.elements[6],x[y+9]=d.elements[7],x[y+10]=d.elements[8],x[y+11]=0):ArrayBuffer.isView(d)?x.set(d.subarray(0,x.length-y),y):d.toArray(x,y)}function f(d,x,y,b){let S=d.value,M=x+"_"+y;if(Array.isArray(S)){b[M]===void 0&&(b[M]=[]);let T=b[M],R=!1;for(let P=0;P<S.length;P++)p(S[P],T,P)===!0&&(R=!0);return R}return p(S,b,M)}function p(d,x,y){if(x[y]===void 0)return typeof d=="number"||typeof d=="boolean"?x[y]=d:ArrayBuffer.isView(d)?x[y]=d.slice():x[y]=d.clone(),!0;{let b=x[y];if(typeof d=="number"||typeof d=="boolean"){if(b!==d)return x[y]=d,!0}else{if(ArrayBuffer.isView(d))return!0;if(b.equals(d)===!1)return b.copy(d),!0}}return!1}function g(d){let x=d.uniforms,y=0,b=16;for(let M=0,T=x.length;M<T;M++){let R=Array.isArray(x[M])?x[M]:[x[M]];for(let P=0,N=R.length;P<N;P++){let V=R[P],O=Array.isArray(V.value)?V.value:[V.value],X=Array.isArray(x[M])||Array.isArray(V.value),q=y;for(let W=0,z=O.length;W<z;W++){let H=O[W],Q=v(H,X),ot=y%b,At=ot%Q.boundary,Ft=ot+At;y+=At,Ft!==0&&b-Ft<Q.storage&&(y+=b-Ft),W===0&&(q=y),y+=Q.storage}let et=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new et((y-q)/Float32Array.BYTES_PER_ELEMENT),V.__offset=q}}let S=y%b;return S>0&&(y+=b-S),d.__size=y,d.__cache={},this}function v(d,x){let y={boundary:0,storage:0};return typeof d=="number"||typeof d=="boolean"?(y.boundary=4,y.storage=4):d.isVector2?(y.boundary=8,y.storage=8):d.isVector3||d.isColor?(y.boundary=16,y.storage=12):d.isVector4?(y.boundary=16,y.storage=16):d.isMatrix3?(y.boundary=16,y.storage=48):d.isMatrix4?(y.boundary=16,y.storage=64):d.isTexture?ee("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(d)?(y.boundary=16,y.storage=d.byteLength):ee("WebGLRenderer: Unsupported uniform value type.",d),x===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(d){let x=d.target;x.removeEventListener("dispose",m),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function _(){for(let d in i)s.deleteBuffer(i[d]);i={},r={}}return{bind:o,update:a,dispose:_}}var xx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function vx(){return Oi===null&&(Oi=new co(xx,16,16,ds,jn),Oi.name="DFG_LUT",Oi.minFilter=Fn,Oi.magFilter=Fn,Oi.wrapS=Ci,Oi.wrapT=Ci,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var Ur=class{constructor(t={}){let{canvas:e=Pd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=qn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let v=p,m=new Set([El,Al,wl]),_=new Set([qn,yi,Dr,zs,bl,Sl]),d=new Uint32Array(4),x=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,S=null,M=[],T=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ui,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,N=!1,V=null,O=null,X=null,q=null;this._outputColorSpace=Se;let et=0,W=0,z=null,H=-1,Q=null,ot=new Oe,At=new Oe,Ft=null,j=new Kt(0),vt=0,Lt=e.width,Xt=e.height,pt=1,qt=null,ze=null,Yt=new Oe(0,0,Lt,Xt),he=new Oe(0,0,Lt,Xt),Ce=!1,at=new os,_t=new Za,dt=!1,Ot=!1,St=new we,ae=new F,Zt=new Oe,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function Pe(){return z===null?pt:1}let G=n;function fn(C,B){return e.getContext(C,B)}let _e,Ge,mt,on,te,re,L,E,Y,ct,rt,gt,yt,it,st,xt,kt,U,nt,ht,ft,Tt,Ct;try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ue,!1),e.addEventListener("webglcontextrestored",Ht,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),G===null){let B="webgl2";if(G=fn(B,C),G===null)throw fn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ie()}catch(C){throw e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Qt("WebGLRenderer: "+C.message),C}function ie(){_e=new P2(G),_e.init(),ft=new fx(G,_e),Ge=new v2(G,_e,t,ft),mt=new hx(G,_e),Ge.reversedDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),O=G.createFramebuffer(),X=G.createFramebuffer(),q=G.createFramebuffer(),on=new D2(G),te=new J_,re=new ux(G,_e,mt,te,Ge,ft,on),L=new R2(P),E=new Lm(G),Tt=new _2(G,E),Y=new I2(G,E,on,Tt),ct=new U2(G,Y,E,Tt,on),U=new N2(G,Ge,re),st=new y2(te),rt=new $_(P,L,_e,Ge,Tt,st),gt=new gx(P,te),yt=new j_,it=new sx(_e),kt=new g2(P,L,mt,ct,g,l),xt=new cx(P,ct,Ge),Ct=new _x(G,on,Ge,mt),nt=new x2(G,_e,on),ht=new L2(G,_e,on),on.programs=rt.programs,P.capabilities=Ge,P.extensions=_e,P.properties=te,P.renderLists=yt,P.shadowMap=xt,P.state=mt,P.info=on}v!==qn&&(R=new O2(v,e.width,e.height,a,i,r));let ut=new mu(P,G);this.xr=ut,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let C=_e.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=_e.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(C){C===void 0||C===pt||(pt=C,this.setSize(Lt,Xt,!1))},this.getSize=function(C){return C.set(Lt,Xt)},this.setSize=function(C,B,K=!0){if(ut.isPresenting){ee("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=C,Xt=B,e.width=Math.floor(C*pt),e.height=Math.floor(B*pt),K===!0&&(e.style.width=C+"px",e.style.height=B+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(Lt*pt,Xt*pt).floor()},this.setDrawingBufferSize=function(C,B,K){Lt=C,Xt=B,pt=K,e.width=Math.floor(C*K),e.height=Math.floor(B*K),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,C,B)},this.setEffects=function(C){if(v===qn){Qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let B=0;B<C.length;B++)if(C[B].isOutputPass===!0){ee("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ot)},this.getViewport=function(C){return C.copy(Yt)},this.setViewport=function(C,B,K,Z){C.isVector4?Yt.set(C.x,C.y,C.z,C.w):Yt.set(C,B,K,Z),mt.viewport(ot.copy(Yt).multiplyScalar(Pe()).round())},this.getScissor=function(C){return C.copy(he)},this.setScissor=function(C,B,K,Z){C.isVector4?he.set(C.x,C.y,C.z,C.w):he.set(C,B,K,Z),mt.scissor(At.copy(he).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(C){mt.setScissorTest(Ce=C)},this.setOpaqueSort=function(C){qt=C},this.setTransparentSort=function(C){ze=C},this.getClearColor=function(C){return C.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(C=!0,B=!0,K=!0){let Z=0;if(C){let J=!1;if(z!==null){let Mt=z.texture.format;J=m.has(Mt)}if(J){let Mt=z.texture.type,zt=_.has(Mt),bt=kt.getClearColor(),Dt=kt.getClearAlpha(),jt=bt.r,se=bt.g,Me=bt.b;zt?(d[0]=jt,d[1]=se,d[2]=Me,d[3]=Dt,G.clearBufferuiv(G.COLOR,0,d)):(x[0]=jt,x[1]=se,x[2]=Me,x[3]=Dt,G.clearBufferiv(G.COLOR,0,x))}else Z|=G.COLOR_BUFFER_BIT}B&&(Z|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(Z|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&G.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),V=C},this.dispose=function(){e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",Ht,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),R!==null&&R.dispose(),kt.dispose(),yt.dispose(),it.dispose(),re.dispose(),te.dispose(),L.dispose(),ct.dispose(),Y.dispose(),Tt.dispose(),Ct.dispose(),rt.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",Ju),ut.removeEventListener("sessionend",Ku),Ss.stop()};function ue(C){C.preventDefault(),so("WebGLRenderer: Context Lost."),N=!0}function Ht(){so("WebGLRenderer: Context Restored."),N=!1;let C=on.autoReset,B=xt.enabled,K=xt.autoUpdate,Z=xt.needsUpdate,J=xt.type;ie(),on.autoReset=C,xt.enabled=B,xt.autoUpdate=K,xt.needsUpdate=Z,xt.type=J}function Rt(C){Qt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function fe(C){let B=C.target;B.removeEventListener("dispose",fe),dn(B)}function dn(C){di(C),te.remove(C)}function di(C){let B=te.get(C).programs;B!==void 0&&(B.forEach(function(K){rt.releaseProgram(K)}),(C.isShaderMaterial||C.isNodeMaterial)&&rt.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,K,Z,J,Mt){B===null&&(B=ge);let zt=J.isMesh&&J.matrixWorld.determinantAffine()<0,bt=dp(C,B,K,Z,J);mt.setMaterial(Z,zt);let Dt=K.index,jt=1;if(Z.wireframe===!0){if(Dt=Y.getWireframeAttribute(K),Dt===void 0)return;jt=2}let se=K.drawRange,Me=K.attributes.position,Vt=se.start*jt,xe=(se.start+se.count)*jt;Mt!==null&&(Vt=Math.max(Vt,Mt.start*jt),xe=Math.min(xe,(Mt.start+Mt.count)*jt)),Dt!==null?(Vt=Math.max(Vt,0),xe=Math.min(xe,Dt.count)):Me!=null&&(Vt=Math.max(Vt,0),xe=Math.min(xe,Me.count));let an=xe-Vt;if(an<0||an===1/0)return;Tt.setup(J,Z,bt,K,Dt);let Xe,Ve=nt;if(Dt!==null&&(Xe=E.get(Dt),Ve=ht,Ve.setIndex(Xe)),J.isMesh)Z.wireframe===!0?(mt.setLineWidth(Z.wireframeLinewidth*Pe()),Ve.setMode(G.LINES)):Ve.setMode(G.TRIANGLES);else if(J.isLine){let En=Z.linewidth;En===void 0&&(En=1),mt.setLineWidth(En*Pe()),J.isLineSegments?Ve.setMode(G.LINES):J.isLineLoop?Ve.setMode(G.LINE_LOOP):Ve.setMode(G.LINE_STRIP)}else J.isPoints?Ve.setMode(G.POINTS):J.isSprite&&Ve.setMode(G.TRIANGLES);if(J.isBatchedMesh)if(_e.get("WEBGL_multi_draw"))Ve.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let En=J._multiDrawStarts,Gt=J._multiDrawCounts,Nn=J._multiDrawCount,Ie=Dt?E.get(Dt).bytesPerElement:1,Ts=te.get(Z).currentProgram.getUniforms();for(let Cn=0;Cn<Nn;Cn++)Ts.setValue(G,"_gl_DrawID",Cn),Ve.render(En[Cn]/Ie,Gt[Cn])}else if(J.isInstancedMesh)Ve.renderInstances(Vt,an,J.count);else if(K.isInstancedBufferGeometry){let En=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Gt=Math.min(K.instanceCount,En);Ve.renderInstances(Vt,an,Gt)}else Ve.render(Vt,an)};function $u(C,B,K,Z){V!==null&&C.isNodeMaterial&&V.setObject(Z,C),dt===!0&&st.setState(C,K,!1),C.transparent===!0&&C.side===Ee&&C.forceSinglePass===!1?(C.side=wn,C.needsUpdate=!0,zr(C,B,Z),C.side=Ni,C.needsUpdate=!0,zr(C,B,Z),C.side=Ee):zr(C,B,Z)}this.compile=function(C,B,K=null){K===null&&(K=C),V!==null&&V.renderStart(C,B,K),S=it.get(K),S.init(B),T.push(S),K.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),C!==K&&C.traverseVisible(function(J){J.isLight&&J.layers.test(B.layers)&&(S.pushLight(J),J.castShadow&&S.pushShadow(J))}),S.setupLights(),V!==null&&V.updateLights(S.state.lightsArray),Ot=this.localClippingEnabled,dt=st.init(this.clippingPlanes,Ot),dt===!0&&st.setGlobalState(this.clippingPlanes,B),V!==null&&xt.render(S.state.shadowsArray,K,B);let Z=new Set;return C.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Mt=J.material;if(Mt)if(Array.isArray(Mt))for(let zt=0;zt<Mt.length;zt++){let bt=Mt[zt];$u(bt,K,B,J),Z.add(bt)}else $u(Mt,K,B,J),Z.add(Mt)}),S=T.pop(),V!==null&&V.renderEnd(),Z},this.compileAsync=function(C,B,K=null){let Z=this.compile(C,B,K);return new Promise(J=>{function Mt(){if(Z.forEach(function(zt){let Dt=te.get(zt).currentProgram;(Dt===void 0||Dt.isReady())&&Z.delete(zt)}),Z.size===0){J(C);return}setTimeout(Mt,10)}_e.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let Nc=null;function up(C){Nc&&Nc(C)}function Ju(){Ss.stop()}function Ku(){Ss.start()}let Ss=new f0;Ss.setAnimationLoop(up),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(C){Nc=C,ut.setAnimationLoop(C),C===null?Ss.stop():Ss.start()},ut.addEventListener("sessionstart",Ju),ut.addEventListener("sessionend",Ku),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){Qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;V!==null&&V.renderStart(C,B);let K=ut.enabled===!0&&ut.isPresenting===!0,Z=R!==null&&(z===null||K)&&R.begin(P,z);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(B),B=ut.getCamera()),C.isScene===!0&&C.onBeforeRender(P,C,B,z),S=it.get(C,T.length),S.init(B),S.state.textureUnits=re.getTextureUnits(),T.push(S),St.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?_t.setFromArrayCamera(B):at.setFromProjectionMatrix(St,ri,B.reversedDepth),Ot=this.localClippingEnabled,dt=st.init(this.clippingPlanes,Ot),b=yt.get(C,M.length),b.init(),M.push(b),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let zt=P.xr.getDepthSensingMesh();zt!==null&&Uc(zt,B,-1/0,P.sortObjects)}Uc(C,B,0,P.sortObjects),b.finish(),V!==null&&V.updateLights(S.state.lightsArray),P.sortObjects===!0&&b.sort(qt,ze),ye=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,ye&&kt.addToRenderList(b,C),this.info.autoReset===!0&&this.info.reset(),dt===!0&&st.beginShadows();let J=S.state.shadowsArray;if(xt.render(J,C,B),dt===!0&&st.endShadows(),(Z&&R.hasRenderPass())===!1){let zt=b.opaque,bt=b.transmissive;if(S.setupLights(),B.isArrayCamera){let Dt=B.cameras;if(bt.length>0)for(let jt=0,se=Dt.length;jt<se;jt++){let Me=Dt[jt];Qu(zt,bt,C,Me)}ye&&kt.render(C);for(let jt=0,se=Dt.length;jt<se;jt++){let Me=Dt[jt];ju(b,C,Me,Me.viewport)}}else bt.length>0&&Qu(zt,bt,C,B),ye&&kt.render(C),ju(b,C,B)}z!==null&&W===0&&(re.updateMultisampleRenderTarget(z),re.updateRenderTargetMipmap(z)),Z&&R.end(P),C.isScene===!0&&C.onAfterRender(P,C,B),Tt.resetDefaultState(),H=-1,Q=null,T.pop(),T.length>0?(S=T[T.length-1],re.setTextureUnits(S.state.textureUnits),dt===!0&&st.setGlobalState(P.clippingPlanes,S.state.camera)):S=null,M.pop(),M.length>0?b=M[M.length-1]:b=null,V!==null&&V.renderEnd()};function Uc(C,B,K,Z){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){let zt=B.isArrayCamera?_t:at;if(!C.frustumCulled||C.intersectsFrustum(zt)){Z&&Zt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(St);let bt=ct.update(C),Dt=C.material;Dt.visible&&b.push(C,bt,Dt,K,Zt.z,null,B)}}else if(C.isMesh||C.isLine||C.isPoints){let zt=B.isArrayCamera?_t:at;if(!C.frustumCulled||C.intersectsFrustum(zt)){let bt=ct.update(C),Dt=C.material;if(Z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Zt.copy(C.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Zt.copy(bt.boundingSphere.center)),Zt.applyMatrix4(C.matrixWorld).applyMatrix4(St)),Array.isArray(Dt)){let jt=bt.groups;for(let se=0,Me=jt.length;se<Me;se++){let Vt=jt[se],xe=Dt[Vt.materialIndex];xe&&xe.visible&&b.push(C,bt,xe,K,Zt.z,Vt,B)}}else Dt.visible&&b.push(C,bt,Dt,K,Zt.z,null,B)}}}let Mt=C.children;for(let zt=0,bt=Mt.length;zt<bt;zt++)Uc(Mt[zt],B,K,Z)}function ju(C,B,K,Z){let{opaque:J,transmissive:Mt,transparent:zt}=C;S.setupLightsView(K),dt===!0&&st.setGlobalState(P.clippingPlanes,K),Z&&mt.viewport(ot.copy(Z)),J.length>0&&Ko(J,B,K),Mt.length>0&&Ko(Mt,B,K),zt.length>0&&Ko(zt,B,K),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Qu(C,B,K,Z){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[Z.id]===void 0){let Vt=_e.has("EXT_color_buffer_half_float")||_e.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[Z.id]=new kn(1,1,{generateMipmaps:!0,type:Vt?jn:qn,minFilter:Ji,samples:Math.max(4,Ge.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:be.workingColorSpace})}let Mt=S.state.transmissionRenderTarget[Z.id],zt=Z.viewport||ot;Mt.setSize(zt.z*P.transmissionResolutionScale,zt.w*P.transmissionResolutionScale);let bt=P.getRenderTarget(),Dt=P.getActiveCubeFace(),jt=P.getActiveMipmapLevel();P.setRenderTarget(Mt),P.getClearColor(j),vt=P.getClearAlpha(),vt<1&&P.setClearColor(16777215,.5),P.clear(),ye&&kt.render(K);let se=P.toneMapping;P.toneMapping=Ui;let Me=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),S.setupLightsView(Z),dt===!0&&st.setGlobalState(P.clippingPlanes,Z),Ko(C,K,Z),re.updateMultisampleRenderTarget(Mt),re.updateRenderTargetMipmap(Mt),_e.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let xe=0,an=B.length;xe<an;xe++){let Xe=B[xe],{object:Ve,geometry:En,material:Gt,group:Nn}=Xe;if(Gt.side===Ee&&Ve.layers.test(Z.layers)){let Ie=Gt.side;Gt.side=wn,Gt.needsUpdate=!0,tf(Ve,K,Z,En,Gt,Nn),Gt.side=Ie,Gt.needsUpdate=!0,Vt=!0}}Vt===!0&&(re.updateMultisampleRenderTarget(Mt),re.updateRenderTargetMipmap(Mt))}P.setRenderTarget(bt,Dt,jt),P.setClearColor(j,vt),Me!==void 0&&(Z.viewport=Me),P.toneMapping=se}function Ko(C,B,K){let Z=B.isScene===!0?B.overrideMaterial:null;for(let J=0,Mt=C.length;J<Mt;J++){let zt=C[J],{object:bt,geometry:Dt,group:jt}=zt,se=zt.material;se.allowOverride===!0&&Z!==null&&(se=Z),bt.layers.test(K.layers)&&tf(bt,B,K,Dt,se,jt)}}function tf(C,B,K,Z,J,Mt){V!==null&&J.isNodeMaterial&&V.setObject(C,J),C.onBeforeRender(P,B,K,Z,J,Mt),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(P,B,K,Z,C,Mt),J.transparent===!0&&J.side===Ee&&J.forceSinglePass===!1?(J.side=wn,J.needsUpdate=!0,P.renderBufferDirect(K,B,Z,J,C,Mt),J.side=Ni,J.needsUpdate=!0,P.renderBufferDirect(K,B,Z,J,C,Mt),J.side=Ee):P.renderBufferDirect(K,B,Z,J,C,Mt),C.onAfterRender(P,B,K,Z,J,Mt)}function ef(C){let B=0;for(let K of C)K.texture!==null&&B++;return B}function zr(C,B,K){B.isScene!==!0&&(B=ge);let Z=te.get(C),J=S.state.lights,Mt=S.state.shadowsArray,zt=J.state.version,bt=rt.getParameters(C,J.state,Mt,B,K,S.state.lightProbeGridArray),Dt=rt.getProgramCacheKey(bt),jt=Z.programs;Z.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?B.environment:null,Z.fog=B.fog;let se=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Z.envMap=L.get(C.envMap||Z.environment,se),Z.envMapRotation=Z.environment!==null&&C.envMap===null?B.environmentRotation:C.envMapRotation,jt===void 0&&(C.addEventListener("dispose",fe),jt=new Map,Z.programs=jt,Z.programVariants=new Map);let Me=jt.get(Dt);if(Me!==void 0){if(Z.currentProgram===Me&&Z.lightsStateVersion===zt)return sf(C,bt),Me}else bt.uniforms=rt.getUniforms(C),V!==null&&C.isNodeMaterial&&V.build(C,K,bt),C.onBeforeCompile(bt,P),Me=rt.acquireProgram(bt,Dt),jt.set(Dt,Me),Z.uniforms=bt.uniforms;let Vt=Z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Vt.clippingPlanes=st.uniform),sf(C,bt),Z.needsLights=mp(C),Z.lightsStateVersion=zt,Z.needsLights&&(Vt.ambientLightColor.value=J.state.ambient,Vt.sunLights.value=J.state.sun,Vt.sunLightShadows.value=J.state.sunShadow,Vt.directionalLights.value=J.state.directional,Vt.directionalLightShadows.value=J.state.directionalShadow,Vt.spotLights.value=J.state.spot,Vt.spotLightShadows.value=J.state.spotShadow,Vt.rectAreaLights.value=J.state.rectArea,Vt.ltc_1.value=J.state.rectAreaLTC1,Vt.ltc_2.value=J.state.rectAreaLTC2,Vt.pointLights.value=J.state.point,Vt.pointLightShadows.value=J.state.pointShadow,Vt.hemisphereLights.value=J.state.hemi,Vt.sunShadowMatrix.value=J.state.sunShadowMatrix,Vt.sunShadowCascade.value=J.state.sunShadowCascade,Vt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Vt.spotLightMatrix.value=J.state.spotLightMatrix,Vt.spotLightMap.value=J.state.spotLightMap,Vt.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=ef(S.state.lightProbeGridArray),Z.currentProgram=Me,Z.uniformsList=null,Me}function fp(C,B,K,Z,J){let Mt=te.get(C),zt=Mt.currentProgram.id+","+Z+","+J,bt=Mt.programVariants.get(zt);return bt===void 0?(bt=zr(C,B,K),Mt.programVariants.set(zt,bt)):(Mt.currentProgram=bt,Mt.uniformsList=null,Mt.outputColorSpace=Z,Mt.toneMapping=J),bt}function nf(C){if(C.uniformsList===null){let B=C.currentProgram.getUniforms();C.uniformsList=Nr.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function sf(C,B){let K=te.get(C);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function dp(C,B,K,Z,J){B.isScene!==!0&&(B=ge),re.resetTextureUnits();let Mt=B.fog,zt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?B.environment:null,bt=z===null?P.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:be.workingColorSpace,Dt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,jt=L.get(Z.envMap||zt,Dt),se=Z.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Me=!!K.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Vt=!!K.morphAttributes.position,xe=!!K.morphAttributes.normal,an=!!K.morphAttributes.color,Xe=Ui;Z.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Xe=P.toneMapping);let Ve=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,En=Ve!==void 0?Ve.length:0,Gt=te.get(Z),Nn=S.state.lights;if(dt===!0&&(Ot===!0||C!==Q)){let Ye=C===Q&&Z.id===H;st.setState(Z,C,Ye)}let Ie=!1,Ts=!1;Z.version===Gt.__version?Gt.needsLights&&Gt.lightsStateVersion!==Nn.state.version||J.isBatchedMesh&&Gt.batching===!1||!J.isBatchedMesh&&Gt.batching===!0||J.isBatchedMesh&&Gt.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Gt.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Gt.instancing===!1||!J.isInstancedMesh&&Gt.instancing===!0||J.isSkinnedMesh&&Gt.skinning===!1||!J.isSkinnedMesh&&Gt.skinning===!0||J.isInstancedMesh&&Gt.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Gt.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Gt.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Gt.instancingMorph===!1&&J.morphTexture!==null||Gt.envMap!==jt||Z.fog===!0&&Gt.fog!==Mt||Gt.numClippingPlanes!==void 0&&(Gt.numClippingPlanes!==st.numPlanes||Gt.numIntersection!==st.numIntersection)||Gt.vertexAlphas!==se||Gt.vertexTangents!==Me||Gt.morphTargets!==Vt||Gt.morphNormals!==xe||Gt.morphColors!==an||Gt.morphTargetsCount!==En||Gt.numLightProbeGrids!==ef(S.state.lightProbeGridArray)?Ie=!0:(Gt.outputColorSpace!==bt||Gt.toneMapping!==Xe)&&(Ts=!0):(Ie=!0,Gt.__version=Z.version);let Cn=Gt.currentProgram;(Ie===!0||Ts===!0)&&(Cn=Ts===!0?fp(Z,B,J,bt,Xe):zr(Z,B,J),V&&Z.isNodeMaterial&&V.onUpdateProgram(Z,Cn,Gt));let jo=!1,ts=!1,ws=!1,Re=Cn.getUniforms(),bn=Gt.uniforms;if(mt.useProgram(Cn.program)&&(jo=!0,ts=!0,ws=!0),Z.id!==H&&(H=Z.id,ts=!0),jo||Q!==C){mt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Re.setValue(G,"projectionMatrix",C.projectionMatrix),Re.setValue(G,"viewMatrix",C.matrixWorldInverse);let xn=Re.map.cameraPosition;xn!==void 0&&xn.setValue(G,ae.setFromMatrixPosition(C.matrixWorld)),Ge.logarithmicDepthBuffer&&Re.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Re.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),Q!==C&&(Q=C,ts=!0,ws=!0)}if(Gt.needsLights&&(Nn.state.sunShadowMap.length>0&&Re.setValue(G,"sunShadowMap",Nn.state.sunShadowMap,re),Nn.state.directionalShadowMap.length>0&&Re.setValue(G,"directionalShadowMap",Nn.state.directionalShadowMap,re),Nn.state.spotShadowMap.length>0&&Re.setValue(G,"spotShadowMap",Nn.state.spotShadowMap,re),Nn.state.pointShadowMap.length>0&&Re.setValue(G,"pointShadowMap",Nn.state.pointShadowMap,re)),J.isSkinnedMesh){Re.setOptional(G,J,"bindMatrix"),Re.setOptional(G,J,"bindMatrixInverse");let Ye=J.skeleton;Ye&&(Ye.boneTexture===null&&Ye.computeBoneTexture(),Re.setValue(G,"boneTexture",Ye.boneTexture,re))}J.isBatchedMesh&&(Re.setOptional(G,J,"batchingTexture"),Re.setValue(G,"batchingTexture",J._matricesTexture,re),Re.setOptional(G,J,"batchingIdTexture"),Re.setValue(G,"batchingIdTexture",J._indirectTexture,re),Re.setOptional(G,J,"batchingColorTexture"),J._colorsTexture!==null&&Re.setValue(G,"batchingColorTexture",J._colorsTexture,re));let pi=K.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&U.update(J,K,Cn),(ts||Gt.receiveShadow!==J.receiveShadow)&&(Gt.receiveShadow=J.receiveShadow,Re.setValue(G,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&B.environment!==null&&(bn.envMapIntensity.value=B.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=vx()),ts){if(Re.setValue(G,"toneMappingExposure",P.toneMappingExposure),Gt.needsLights&&pp(bn,ws),Mt&&Z.fog===!0&&gt.refreshFogUniforms(bn,Mt),gt.refreshMaterialUniforms(bn,Z,pt,Xt,S.state.transmissionRenderTarget[C.id]),Gt.needsLights&&Gt.numLightProbeGrids>0){let Ye=y,xn=0;for(let wi of S.state.lightProbeGridArray)wi.texture!==null&&(Ye.textures[xn]=wi.texture,Ye.min[xn]=wi.boundingBox.min,Ye.max[xn]=wi.boundingBox.max,Ye.resolution[xn]=wi.resolution,Ye.intensity[xn]=wi.intensity,xn++);for(let wi in Ye)Ye[wi].length=xn;bn.probesSH.value=Ye.textures,bn.probesMin.value=Ye.min,bn.probesMax.value=Ye.max,bn.probesResolution.value=Ye.resolution,bn.probesIntensity.value=Ye.intensity}Nr.upload(G,nf(Gt),bn,re)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Nr.upload(G,nf(Gt),bn,re),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Re.setValue(G,"center",J.center),Re.setValue(G,"modelViewMatrix",J.modelViewMatrix),Re.setValue(G,"normalMatrix",J.normalMatrix),Re.setValue(G,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let Ye=Z.uniformsGroups;for(let xn=0,wi=Ye.length;xn<wi;xn++){let of=Ye[xn];Ct.update(of,Cn),Ct.bind(of,Cn)}}return Cn}function pp(C,B){C.ambientLightColor.needsUpdate=B,C.sunLights.needsUpdate=B,C.sunLightShadows.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function mp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(C,B,K){let Z=te.get(C);Z.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),te.get(C.texture).__webglTexture=B,te.get(C.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:K,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,B){let K=te.get(C);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(C,B=0,K=0){z=C,et=B,W=K;let Z=null,J=!1,Mt=!1;if(C){let bt=te.get(C);if(bt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(G.FRAMEBUFFER,bt.__webglFramebuffer),ot.copy(C.viewport),At.copy(C.scissor),Ft=C.scissorTest,mt.viewport(ot),mt.scissor(At),mt.setScissorTest(Ft),H=-1;return}else if(bt.__webglFramebuffer===void 0)re.setupRenderTarget(C);else if(bt.__hasExternalTextures)re.rebindTextures(C,te.get(C.texture).__webglTexture,te.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let se=C.depthTexture;if(bt.__boundDepthTexture!==se){if(se!==null&&te.has(se)&&(C.width!==se.image.width||C.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(C)}}let Dt=C.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(Mt=!0);let jt=te.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(jt[B])?Z=jt[B][K]:Z=jt[B],J=!0):C.samples>0&&re.useMultisampledRTT(C)===!1?Z=te.get(C).__webglMultisampledFramebuffer:Array.isArray(jt)?Z=jt[K]:Z=jt,ot.copy(C.viewport),At.copy(C.scissor),Ft=C.scissorTest}else ot.copy(Yt).multiplyScalar(pt).round(),At.copy(he).multiplyScalar(pt).round(),Ft=Ce;if(K!==0&&(Z=O),mt.bindFramebuffer(G.FRAMEBUFFER,Z)&&mt.drawBuffers(C,Z),mt.viewport(ot),mt.scissor(At),mt.setScissorTest(Ft),J){let bt=te.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+B,bt.__webglTexture,K)}else if(Mt){let bt=B;for(let Dt=0;Dt<C.textures.length;Dt++){let jt=te.get(C.textures[Dt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Dt,jt.__webglTexture,K,bt)}}else if(C!==null&&K!==0){let bt=te.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,bt.__webglTexture,K)}H=-1};function rf(C){let B=te.get(C);return(B.__readFormat!==C.format||B.__readType!==C.type)&&(B.__readFormat=C.format,B.__readType=C.type,B.__formatReadable=Ge.textureFormatReadable(C.format),B.__typeReadable=Ge.textureTypeReadable(C.type)),B}this.readRenderTargetPixels=function(C,B,K,Z,J,Mt,zt,bt=0){if(!(C&&C.isWebGLRenderTarget)){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=te.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&zt!==void 0&&(Dt=Dt[zt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt){let jt=mt.getBoundFramebuffer(G.READ_FRAMEBUFFER);mt.bindFramebuffer(G.READ_FRAMEBUFFER,Dt);try{let se=C.textures[bt],Me=se.format,Vt=se.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+bt);let xe=rf(se);if(xe.__formatReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){Qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-Z&&K>=0&&K<=C.height-J&&G.readPixels(B,K,Z,J,ft.convert(Me),ft.convert(Vt),Mt)}finally{mt.bindFramebuffer(G.READ_FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(C,B,K,Z,J,Mt,zt,bt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=te.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&zt!==void 0&&(Dt=Dt[zt]),Array.isArray(Dt)&&(Dt=Dt[0]),Dt)if(B>=0&&B<=C.width-Z&&K>=0&&K<=C.height-J){let jt=mt.getBoundFramebuffer(G.READ_FRAMEBUFFER);mt.bindFramebuffer(G.READ_FRAMEBUFFER,Dt);let se=C.textures[bt],Me=se.format,Vt=se.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+bt);let xe=rf(se);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let an=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,an),G.bufferData(G.PIXEL_PACK_BUFFER,Mt.byteLength,G.STREAM_READ),G.readPixels(B,K,Z,J,ft.convert(Me),ft.convert(Vt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(G.READ_FRAMEBUFFER,jt);let Xe=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Ld(G,Xe,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,an),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Mt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(an),G.deleteSync(Xe),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,B=null,K=0){let Z=Math.pow(2,-K),J=Math.floor(C.image.width*Z),Mt=Math.floor(C.image.height*Z),zt=B!==null?B.x:0,bt=B!==null?B.y:0;re.setTexture2D(C,0),mt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,K,0,0,zt,bt,J,Mt),mt.unbindTexture()},this.copyTextureToTexture=function(C,B,K=null,Z=null,J=0,Mt=0){let zt,bt,Dt,jt,se,Me,Vt,xe,an,Xe=C.isCompressedTexture?C.mipmaps[Mt]:C.image;if(K!==null)zt=K.max.x-K.min.x,bt=K.max.y-K.min.y,Dt=K.isBox3?K.max.z-K.min.z:1,jt=K.min.x,se=K.min.y,Me=K.isBox3?K.min.z:0;else{let Re=Math.pow(2,-J);zt=Math.floor(C.width*Re),bt=Math.floor(C.height*Re),C.isDataArrayTexture?Dt=Xe.depth:C.isData3DTexture?Dt=Math.floor(Xe.depth*Re):Dt=1,jt=0,se=0,Me=0}Z!==null?(Vt=Z.x,xe=Z.y,an=Z.z):(Vt=0,xe=0,an=0);let Ve=ft.convert(B.format),En=ft.convert(B.type),Gt;B.isData3DTexture?(re.setTexture3D(B,0),Gt=G.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(re.setTexture2DArray(B,0),Gt=G.TEXTURE_2D_ARRAY):(re.setTexture2D(B,0),Gt=G.TEXTURE_2D),mt.activeTexture(G.TEXTURE0),mt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,B.flipY),mt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),mt.pixelStorei(G.UNPACK_ALIGNMENT,B.unpackAlignment);let Nn=mt.getParameter(G.UNPACK_ROW_LENGTH),Ie=mt.getParameter(G.UNPACK_IMAGE_HEIGHT),Ts=mt.getParameter(G.UNPACK_SKIP_PIXELS),Cn=mt.getParameter(G.UNPACK_SKIP_ROWS),jo=mt.getParameter(G.UNPACK_SKIP_IMAGES);mt.pixelStorei(G.UNPACK_ROW_LENGTH,Xe.width),mt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Xe.height),mt.pixelStorei(G.UNPACK_SKIP_PIXELS,jt),mt.pixelStorei(G.UNPACK_SKIP_ROWS,se),mt.pixelStorei(G.UNPACK_SKIP_IMAGES,Me);let ts=C.isDataArrayTexture||C.isData3DTexture,ws=B.isDataArrayTexture||B.isData3DTexture;if(C.isDepthTexture){let Re=te.get(C),bn=te.get(B),pi=te.get(Re.__renderTarget),Ye=te.get(bn.__renderTarget);mt.bindFramebuffer(G.READ_FRAMEBUFFER,pi.__webglFramebuffer),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ye.__webglFramebuffer);for(let xn=0;xn<Dt;xn++)ts&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,te.get(C).__webglTexture,J,Me+xn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,te.get(B).__webglTexture,Mt,an+xn)),G.blitFramebuffer(jt,se,jt+zt,se+bt,Vt,xe,Vt+zt,xe+bt,G.DEPTH_BUFFER_BIT,G.NEAREST);mt.bindFramebuffer(G.READ_FRAMEBUFFER,null),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(J!==0||C.isRenderTargetTexture||te.has(C)){let Re=te.get(C),bn=te.get(B);mt.bindFramebuffer(G.READ_FRAMEBUFFER,X),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,q);for(let pi=0;pi<Dt;pi++)ts?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Re.__webglTexture,J,Me+pi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Re.__webglTexture,J),ws?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,bn.__webglTexture,Mt,an+pi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,bn.__webglTexture,Mt),J!==0?G.blitFramebuffer(jt,se,jt+zt,se+bt,Vt,xe,Vt+zt,xe+bt,G.COLOR_BUFFER_BIT,G.NEAREST):ws?G.copyTexSubImage3D(Gt,Mt,Vt,xe,an+pi,jt,se,zt,bt):G.copyTexSubImage2D(Gt,Mt,Vt,xe,jt,se,zt,bt);mt.bindFramebuffer(G.READ_FRAMEBUFFER,null),mt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ws?C.isDataTexture||C.isData3DTexture?G.texSubImage3D(Gt,Mt,Vt,xe,an,zt,bt,Dt,Ve,En,Xe.data):B.isCompressedArrayTexture?G.compressedTexSubImage3D(Gt,Mt,Vt,xe,an,Xe.width,Xe.height,Dt,Ve,Xe.data):G.texSubImage3D(Gt,Mt,Vt,xe,an,zt,bt,Dt,Ve,En,Xe):C.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Mt,Vt,xe,zt,bt,Ve,En,Xe.data):C.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Mt,Vt,xe,Xe.width,Xe.height,Ve,Xe.data):G.texSubImage2D(G.TEXTURE_2D,Mt,Vt,xe,zt,bt,Ve,En,Xe);mt.pixelStorei(G.UNPACK_ROW_LENGTH,Nn),mt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ie),mt.pixelStorei(G.UNPACK_SKIP_PIXELS,Ts),mt.pixelStorei(G.UNPACK_SKIP_ROWS,Cn),mt.pixelStorei(G.UNPACK_SKIP_IMAGES,jo),Mt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&G.generateMipmap(Gt),mt.unbindTexture()},this.initRenderTarget=function(C){te.get(C).__webglFramebuffer===void 0&&re.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?re.setTextureCube(C,0):C.isData3DTexture?re.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?re.setTexture2DArray(C,0):re.setTexture2D(C,0),mt.unbindTexture()},this.resetState=function(){et=0,W=0,z=null,mt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=be._getDrawingBufferColorSpace(t),e.unpackColorSpace=be._getUnpackColorSpace()}};function fc(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Ae;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){let u=s[h],f=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==s[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,u=[];for(let f=0;f<s.length;++f){let p=s[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=s[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=S0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let v=0;v<o[h].length;++v)p.push(o[h][v][f]);let g=S0(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function S0(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?zn:h.gpuType;if(i===-1&&(i=u),i!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Hn(o,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<e;g++){let v=h.getComponent(f,g);a.setComponent(f+u,g,v)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var yx=new Float64Array(1),Eb=new Int32Array(yx.buffer);var Mx=(s,t,e)=>Math.max(t,Math.min(e,s));function Le(s,t){let e=s.length,n=[],i=[];for(let r=0;r<e-1;r++)n[r]=(t[r+1]-t[r])/(s[r+1]-s[r]);i[0]=n[0],i[e-1]=n[e-2];for(let r=1;r<e-1;r++)i[r]=n[r-1]*n[r]<=0?0:2/(1/n[r-1]+1/n[r]);return r=>{r=Mx(r,s[0],s[e-1]);let o=0;for(;o<e-2&&r>s[o+1];)o++;let a=s[o+1]-s[o],l=(r-s[o])/a,c=l*l,h=c*l;return(2*h-3*c+1)*t[o]+(h-2*c+l)*a*i[o]+(-2*h+3*c)*t[o+1]+(h-c)*a*i[o+1]}}function un(s,t){let e=[s[0],s[0],...s,s[s.length-1],s[s.length-1]],n=e.length-3,i=[];for(let r=0;r<=t;r++){let o=r/t*n,a=Math.min(n-1,Math.floor(o)),l=o-a,c=(1-l)**3/6,h=(3*l**3-6*l*l+4)/6,u=(-3*l**3+3*l*l+3*l+1)/6,f=l**3/6;i.push([0,1].map(p=>c*e[a][p]+h*e[a+1][p]+u*e[a+2][p]+f*e[a+3][p]))}return i}function ui(s,t,e){let n=[],i=[],r=s.length,o=2*e+1;s.forEach((l,c)=>{let h=t(l,c);for(let u=0;u<o;u++){let f=u<=e?h[u]:h[2*e-u];n.push(f[2]==null?l:f[2],f[0],u<=e?f[1]:-f[1])}});for(let l=0;l<r-1;l++)for(let c=0;c<o-1;c++){let h=l*o+c,u=h+1,f=h+o,p=f+1;i.push(h,f,u,u,f,p)}let a=new Ae;return a.setAttribute("position",new $t(n,3)),a.setIndex(i),a.computeVertexNormals(),a}var bx=[-1.33,1.34],Sx=[.35,.335],Tx=[.394,.376],wx=[-2.2,-1.95,-1.33,-.75,-.15,.5,1.34,1.78,2.08,2.24],T0={y0:[.27,.17,.13,.11,.11,.11,.12,.13,.15,.17],z0:[.66,.74,.72,.74,.74,.74,.72,.7,.62,.52],y1:[.34,.25,.19,.17,.17,.17,.19,.19,.19,.2],z1:[.8,.9,.955,.9,.875,.885,.945,.91,.8,.66],y2:[.5,.48,.46,.4,.36,.36,.44,.4,.34,.3],z2:[.86,.945,.99,.92,.865,.87,.965,.935,.82,.66],y3:[.7,.7,.69,.67,.62,.59,.63,.55,.46,.4],z3:[.88,.955,1,.985,.945,.92,.97,.92,.79,.62],y4:[.83,.87,.9,.84,.76,.72,.795,.7,.56,.47],z4:[.8,.85,.87,.87,.87,.85,.825,.78,.66,.5],y5:[.865,.885,.875,.83,.77,.73,.73,.62,.515,.45],z5:[.52,.55,.58,.62,.66,.66,.55,.5,.42,.3],y6:[.87,.885,.88,.84,.79,.75,.725,.635,.535,.465]},sn={};for(let s in T0)sn[s]=Le(wx,T0[s]);function dc(s){return un([[sn.y0(s),0],[sn.y0(s),sn.z0(s)*.6],[sn.y0(s),sn.z0(s)],[sn.y1(s),sn.z1(s)],[sn.y2(s),sn.z2(s)],[sn.y3(s),sn.z3(s)],[sn.y3(s)+.012,sn.z3(s)-.004],[sn.y4(s),sn.z4(s)],[sn.y4(s)+.004,sn.z4(s)-.05],[sn.y5(s),sn.z5(s)],[sn.y6(s),sn.z5(s)*.45],[sn.y6(s),0]],72)}function Ax(s,t){let e=dc(s),n=0;for(let i=0;i<e.length-1;i++){let r=e[i],o=e[i+1];(r[0]-t)*(o[0]-t)<=0&&r[0]!==o[0]&&(n=Math.max(n,r[1]+(o[1]-r[1])*(t-r[0])/(o[0]-r[0])))}return n}function E0(s,t){t=Math.abs(t);let e=dc(s),n=0;for(let i=0;i<e.length-1;i++){let r=e[i],o=e[i+1];(r[1]-t)*(o[1]-t)<=0&&r[1]!==o[1]&&(n=Math.max(n,r[0]+(o[0]-r[0])*(t-r[1])/(o[1]-r[1])))}return n}function Ex(){let s=[];for(let i=0;i<=170;i++)s.push(-2.2+4.44*i/170);let e=12,n=[];for(let i=0;i<e;i++)n.push(-100-i);s.forEach(i=>n.push(i));for(let i=0;i<e;i++)n.push(100+i);return ui(n,i=>{if(Math.abs(i)<50)return dc(i);let r=i<0,o=Math.abs(i)-100,a=r?-2.2:2.24,l=r?1-o/e:(o+1)/e,c=dc(a),h=r?.56:.3,u=r?.07:.15,f=l<.55?1-.2*(l/.55)**2.2:.8*(1-(l-.55)/.45),p=u*(l<.55?.72*Math.sin(l/.55*Math.PI/2):.72+.28*Math.sin((l-.55)/.45*Math.PI/2));return c.map(g=>{let v=h+(g[0]-h)*f,m=g[1]*f;return[v,m,a+(r?-1:1)*(p+(r?.05:.13)*l*1*(1-Math.min(1,(g[1]*f/.66)**2))*Math.min(1,l*2)-(r?.1*(v-.56)*-1*l:.1*(v-.3)*l))]})},72)}var gu=[-2,-1.55,-1,-.5,-.05,.35,.72,1,1.14],Cx=Le(gu,[.84,.955,1.075,1.145,1.162,1.125,.995,.82,.7]),w0=Le(gu,[.46,.6,.72,.775,.785,.775,.745,.7,.62]),Rx=Le(gu,[.26,.36,.46,.53,.555,.55,.52,.5,.46]);function _u(s){let t=E0(s,Math.min(w0(s),.8))-.07,e=Cx(s),n=w0(s),i=Rx(s),r=Math.max(.02,e-t);return un([[t,n+.02],[t+r*.22,n],[t+r*.5,n-(n-i)*.28],[t+r*.8,i+.055],[e-.035,i],[e-.008,i*.72],[e,i*.35],[e,0]],48)}var Px=()=>{let s=[];for(let t=0;t<=120;t++)s.push(-2+3.14*t/120);return ui(s,t=>_u(t),48)},Ix=-2.4,Lx=2.65,Dx=1.3,Nx=1.08,Be=(s,t)=>{let e=document.createElement("canvas");return e.width=s,e.height=t,e},Vs=class{constructor(t,e,n,i){i=i||1,this.c=Be(t*i,e*i),this.m=Be(t*i,e*i),this.g=this.c.getContext("2d"),this.k=this.m.getContext("2d"),this.g.scale(i,i),this.k.scale(i,i),this.w=t,this.h=e,this.map=n,this.tc=new Ne(this.c),this.tc.colorSpace=Se,this.tm=new Ne(this.m),[this.tc,this.tm].forEach(r=>{r.anisotropy=8,r.generateMipmaps=!0,r.minFilter=Ji})}clear(){this.g.clearRect(0,0,this.w,this.h),this.k.globalCompositeOperation="source-over",this.k.fillStyle="#000",this.k.fillRect(0,0,this.w,this.h)}path(t,e){return i=>{i.beginPath(),t.forEach((r,o)=>{let a=(r.map,r),l=this.map(a[0],a[1]);if(!o)i.moveTo(...l);else if(a.length===4){let c=this.map(a[2],a[3]);i.quadraticCurveTo(...l,...c)}else i.lineTo(...l)}),e!==!1&&i.closePath()}}fill(t,e,n){let i=this.path(t);i(this.g),this.g.fillStyle=e,this.g.fill(),n&&(i(this.k),this.k.fillStyle=n,this.k.fill())}line(t,e,n,i,r){let o=this.path(t,!!r),a=n*this.w/(this.span||5.05);[[this.g,e],[this.k,i]].forEach(([l,c])=>{c&&(o(l),l.strokeStyle=c,l.lineWidth=a,l.lineJoin=l.lineCap="round",l.stroke())})}done(){this.tc.needsUpdate=this.tm.needsUpdate=!0}},Wt="#ff0000",It="#00ff00",Et="#0000ff",ce="#009900",Fe="#ff00ff",A0=[[.8,.2],[.9,.32],[.95,.52],[.93,.8],[.62,.985],[.26,1.083],[-.1,1.118],[-.49,1.095],[-.535,.95],[-.52,.83],[-.58,.7],[-.605,.52],[-.56,.3],[-.42,.2]];function Hs(s,t,e,n,i,r){let{X0:o,X1:a,Y1:l,Z1:c}=r,h=r.luckor||[],[u,f,p,g]=r.txt,[v,m,_,d]=r.emb,x=n.includes("ruta"),y=n.startsWith("lucka"),b=T=>T.toFixed(4),S=x?new le({color:"#0b141c",metalness:0,roughness:.03,clearcoat:1,clearcoatRoughness:.02,transparent:!0,opacity:.52,envMapIntensity:1.5,side:Ni,depthWrite:!1}):new le({color:"#d3201c",metalness:.35,roughness:.34,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.15,side:Ee});S.customProgramCacheKey=()=>r.namn+e+n;let M={uLid:{value:i?i[0]:0},uSid:{value:i?i[1]:0}};return S.onBeforeCompile=T=>{Object.assign(T.uniforms,t,M,{sC:{value:s.side.tc},sM:{value:s.side.tm},tC:{value:s.top.tc},tM:{value:s.top.tm},fC:{value:s.front.tc},fM:{value:s.front.tm},rC:{value:s.rear.tc},rM:{value:s.rear.tm}}),T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP = position; vO = normal;`),T.fragmentShader=T.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vO; uniform sampler2D sC, sM, tC, tM, fC, fM, rC, rM; uniform float uLit, uLitR, uDoor, uCab, uTxt${r.skift?", uTx, uNo":""}; uniform vec3 uA0, uA1; uniform vec4 uMud[12]; vec4 gM; vec4 gC; float gMud;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y); }
uniform float uOpp[10]; uniform float uNag; uniform int uLid; uniform float uSid;
${h.map((R,P)=>`bool lu${P}(vec3 p){ ${R.typ==="sida"?`if(${R.sidor?"p.z":"abs(p.z)"} < ${b(R.z||.5)}) return false; vec2 q = p.xy;`:R.typ==="topp"?`if(p.y < ${b(R.lim)}) return false; vec2 q = vec2(p.x, abs(p.z));`:R.typ==="fram"?`if(p.x < ${b(R.lim)}) return false; vec2 q = vec2(abs(p.z), p.y);`:`if(p.x > ${b(R.lim)}) return false; vec2 q = vec2(abs(p.z), p.y);`} vec2 v[${R.p.length}]; ${R.p.map((N,V)=>`v[${V}] = vec2(${b(N[0])}, ${b(N[1])});`).join(" ")} bool c = false; for(int i = 0, j = ${R.p.length-1}; i < ${R.p.length}; j = i++){ if((v[i].y > q.y) != (v[j].y > q.y) && q.x < (v[j].x - v[i].x) * (q.y - v[i].y) / (v[j].y - v[i].y) + v[i].x) c = !c; } return c; }`).join(`
`)}
int lucka(vec3 p){ ${h.map((R,P)=>`if(lu${P}(p)) return ${P};`).join(" ")} return -1; }`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
${e?"":"if(abs(vP.z) > .52 && (length(vP.xy - uA0.xy) < uA0.z || length(vP.xy - uA1.xy) < uA1.z)) discard;"}
{ vec3 n = normalize(vO), a = abs(n); vec2 us = vec2((vP.x - ${b(o)}) / ${b(a-o)}, vP.y / ${b(l)}), ut = vec2(us.x, (vP.z + ${b(c)}) / ${b(2*c)}), uf = vec2(ut.y, us.y); ${r.alt||r.skift?"vec2 ux = dFdx(us), uy = dFdy(us);":""}
  // Text och siffror ska g\xE5 att l\xE4sa fr\xE5n b\xE5da sidorna
  ${r.alt?`if(vP.z < 0. && (abs(vP.x - (${b(u)})) < ${b(p)} && abs(vP.y - ${b(f)}) < ${b(g)} || abs(vP.x - (${b(v)})) < ${b(_)} && abs(vP.y - ${b(m)}) < ${b(d)})) us.y += ${b(r.alt/l)};`:`if(vP.z < 0.){ ${r.skift?`if(uNo > .5 && vP.x > ${b(r.skift[0])} && vP.x < ${b(r.skift[1])} && vP.y < 1.95) us.x -= ${b(r.skift[2]/(a-o))};`:""} if(uTxt > .5 && abs(vP.x - ${r.skift?"uTx":`(${b(u)})`}) < ${b(p)} && abs(vP.y - ${b(f)}) < ${b(g)}) us.x = (${r.skift?"2. * uTx":b(2*u)} - vP.x - (${b(o)})) / ${b(a-o)}; if(abs(vP.x - (${b(v)})) < ${b(_)} && abs(vP.y - ${b(m)}) < ${b(d)}) us.x = (${b(2*v)} - vP.x - (${b(o)})) / ${b(a-o)}; }`}
  ${e?`if(vP.x < ${b(r.hyttBak)}){ gC = texture2D(rC, uf); gM = texture2D(rM, uf); } ${r.hyttFram?`else if(vP.x > ${b(r.hyttFram)}){ gC = texture2D(fC, uf); gM = texture2D(fM, uf); }`:""} else if(a.z > .5){ ${r.alt||r.skift?"gC = texture2DGradEXT(sC, us, ux, uy); gM = texture2DGradEXT(sM, us, ux, uy);":"gC = texture2D(sC, us); gM = texture2D(sM, us);"} } else { gC = texture2D(tC, ut); gM = texture2D(tM, ut); }`:`if(vP.x > ${b(r.fram)}){ gC = texture2D(fC, uf); gM = texture2D(fM, uf); } else if(vP.x < ${b(r.bak)}){ gC = texture2D(rC, uf); gM = texture2D(rM, uf); } else if(${r.fri?"n.y > a.z * .85 || -n.y > a.z * 4.":"a.y > a.z * .85"}){ gC = texture2D(tC, ut); gM = texture2D(tM, ut); if(vP.y < ${b(r.botten)}){ gC = vec4(.02, .02, .02, 1.); gM = vec4(0., 1., 0., 1.); } } else { ${r.alt||r.skift?"gC = texture2DGradEXT(sC, us, ux, uy); gM = texture2DGradEXT(sM, us, ux, uy);":"gC = texture2D(sC, us); gM = texture2D(sM, us);"} }`}
  bool ruta = gM.r > .5 && gM.b > .5; if(ruta) gM.b = 0.;
  
  ${y?"if(vP.z * uSid < 0. || lucka(vP) != uLid) discard;":h.length?"if(uNag > .5){ int lu = lucka(vP); if(lu >= 0 && uOpp[lu] > .001) discard; }":""} ${x?"if(!ruta) discard;":"if(ruta) discard;"}
  ${e?"if(uCab > .5 && (vP.x < .36 || a.z > .5 && ruta || a.z > .5 && vP.x < .55)) discard;":y?"":r.kupe}
  gMud = 0.; ${x?"":`for(int i = 0; i < 12; i++){ if(uMud[i].w < .02) continue; float q = length((vP.xy - uMud[i].xy) * vec2(1., 1.25)) / uMud[i].z; gMud = max(gMud, uMud[i].w * smoothstep(1.35, .75, q + (vn(vP.xy * 17. + float(i) * 7.) - .5) * .9 + (vn(vP.xy * 60.) - .5) * .35)); } gMud *= step(${b(r.lerZ||.35)}, abs(vP.z)) * smoothstep(${b(r.ler+.2)}, ${b(r.ler)}, vP.y);`} }`).replace("#include <color_fragment>",`#include <color_fragment>
${x?"":`diffuseColor.rgb = mix(diffuseColor.rgb, gC.rgb, gC.a); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.098, .056, .029) * (.7 + .6 * vn(vP.xy * 45.)), gMud); if(!gl_FrontFacing) diffuseColor.rgb = ${y?"vec3(.04, .043, .05)":"vec3(.012, .013, .015)"};`}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${x?"":"roughnessFactor = mix(mix(roughnessFactor, .05, gM.r), .62, gM.g); roughnessFactor = mix(roughnessFactor, .8, gMud); if(!gl_FrontFacing) roughnessFactor = .95;"}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
${x?"":"metalnessFactor = mix(mix(metalnessFactor, .0, gM.r), .0, max(gM.g, gMud)); if(!gl_FrontFacing) metalnessFactor = 0.;"}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${x?"":"totalEmissiveRadiance += gC.rgb * gM.b * (vP.x < 0. ? uLitR : uLit) * (1. - gMud);"}`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
${x?"":"material.clearcoat *= (1. - gM.g * .85) * (1. - gMud * .92) * (gl_FrontFacing ? 1. : 0.);"}`)},S}var $=s=>new le(s),D={kol:null,svart:$({color:"#0b0c0e",roughness:.5,metalness:.1}),gummi:$({color:"#121314",roughness:.86}),krom:$({color:"#f2f4f7",metalness:1,roughness:.07}),alu:$({color:"#c9ced4",metalness:1,roughness:.24}),skiva:$({color:"#8b9097",metalness:1,roughness:.38}),ok:$({color:"#d81f16",roughness:.3,clearcoat:1}),glas:$({color:"#0a1016",roughness:.03,metalness:0,clearcoat:1}),inre:$({color:"#08090a",roughness:.95})};{let s=Be(64,64),t=s.getContext("2d");t.fillStyle="#14161a",t.fillRect(0,0,64,64);for(let n=0;n<8;n++)for(let i=0;i<8;i++){let r=(i+n)%4<2,o=t.createLinearGradient(i*8,n*8,r?i*8+8:i*8,r?n*8:n*8+8);o.addColorStop(0,r?"#3a3e45":"#1a1c20"),o.addColorStop(1,r?"#24272c":"#0c0d0f"),t.fillStyle=o,t.fillRect(i*8,n*8,8,8)}let e=new Ne(s);e.wrapS=e.wrapT=pr,e.repeat.set(9,9),e.colorSpace=Se,e.anisotropy=8,D.kol=$({map:e,roughness:.5,metalness:.1,clearcoat:.45,clearcoatRoughness:.12,envMapIntensity:.55})}var ke=(s,t,e)=>{let n=new k(new Ao(s.map(i=>new lt(i[0],i[1])),e||72),t);return n.rotation.x=Math.PI/2,n};function Yo(s,t,e,n){let i=new hn(s,{depth:t,bevelEnabled:!0,bevelThickness:e,bevelSize:e,bevelSegments:3,curveSegments:10});return new k(i,n)}function gs(s,t,e,n,i){let r=new tt,o=t*(s==="terrang"?.62:.745),a=e/2,l=D.gummi;if(r.add(ke([[o-.008,-a*.86],[o+.012,-a*.98],[o+(t-o)*.55,-a*1.04],[t-.022,-a*.95],[t-.004,-a*.8],[t,-a*.6],[t,a*.6],[t-.004,a*.8],[t-.022,a*.95],[o+(t-o)*.55,a*1.04],[o+.012,a*.98],[o-.008,a*.86]],l,96)),s==="terrang"){let m=new Tn(.052,.03,e*.42);for(let _=0;_<26;_++)for(let d of[-1,1]){let x=new k(m,l),y=(_+(d>0?.5:0))/26*6.283;x.position.set(Math.cos(y)*(t+.006),Math.sin(y)*(t+.006),d*e*.27),x.rotation.z=y+Math.PI/2,r.add(x)}}else for(let m of[-.5,-.17,.17,.5]){let _=ke([[t+6e-4,m*e-.004],[t+.0012,m*e],[t+6e-4,m*e+.004]],D.inre,72);r.add(_)}let c=$({color:n,metalness:.95,roughness:.2,clearcoat:.6,clearcoatRoughness:.1});r.add(ke([[o,a*.9],[o-.012,a*.94],[o-.024,a*.84],[o-.034,a*.5],[o-.05,-a*.7],[o-.01,-a*.9]].reverse(),c,96)),c.side=Ee;let h={sport:5,vanliga:10,terrang:6,guld:7,stjarna:5}[s],u=a*.42,f=[],p=(m,_,d,x)=>{let y=new $e;return y.moveTo(.03,-m),y.quadraticCurveTo(d*.5,-m*x,d,-_),y.lineTo(d,_),y.quadraticCurveTo(d*.5,m*x,.03,m),y};for(let m=0;m<h;m++){let _=m/h*6.283+Math.PI/2,d=(x,y,b,S)=>{let M=Yo(x,b,.006,c);M.rotation.z=_+y,M.position.z=S;let T=M.geometry.attributes.position;for(let R=0;R<T.count;R++){let P=Math.hypot(T.getX(R),T.getY(R));T.setZ(R,T.getZ(R)-(s==="terrang"?0:.055*(1-P/o)**2)+.02*(P/o)**2)}M.geometry.computeVertexNormals(),r.add(M)};s==="sport"?(d(p(.024,.013,o-.02,.55),-.17,.026,u),d(p(.024,.013,o-.02,.55),.17,.026,u)):s==="vanliga"?d(p(.016,.016,o-.02,.75),0,.03,u):s==="terrang"?d(p(.05,.034,o-.02,.8),0,.034,u):s==="guld"?(d(p(.02,.009,o-.02,.7),-.1,.022,u),d(p(.02,.009,o-.02,.7),.1,.022,u),d(p(.012,.006,o-.04,.8),0,.016,u-.01)):d(p(.085,.02,o-.02,.62),0,.03,u)}let g=ke([[0,.012],[.026,.012],[.034,.004],[.036,-.03]].reverse(),i,40);g.position.z=u+.012-(s==="terrang"?0:.03),r.add(g);let v=ke([[.034,0],[.062,-.004],[.066,-.05]].reverse(),c,40);v.position.z=u+.01-(s==="terrang"?0:.03),r.add(v);for(let m=0;m<5;m++){let _=new k(new Ut(.007,.008,.014,6),D.krom),d=m/5*6.283+.3;_.rotation.x=Math.PI/2,_.position.set(Math.cos(d)*.05,Math.sin(d)*.05,u+.008-(s==="terrang"?0:.022)),r.add(_)}return r}function pc(s){let t=new tt,e=s*.55,n=ke([[.05,.012],[e,.012],[e,-.012],[.05,-.012]].reverse(),D.skiva);t.add(n);for(let o=0;o<48;o++){let a=new k(new en(.0048,8),D.inre),l=o/16*6.283+o%3*.13,c=e*(.62+o%3*.14);a.position.set(Math.cos(l)*c,Math.sin(l)*c,.0128),t.add(a)}let i=new $e;i.absarc(0,0,e+.016,-.52,.52,!1),i.absarc(0,0,e*.62,.46,-.46,!0);let r=Yo(i,.04,.009,D.ok);return r.position.z=-.008,r.rotation.z=Math.PI*.82,t.add(r),t.position.z=0,t}function _n(s,t,e,n,i,r){let l=[],c=[];for(let p=0;p<=40;p++){let g=-s/2+s*p/40,v=Math.abs(g)/(s/2);for(let m=0;m<=22;m++){let _=m/22*6.283,d=Math.cos(_)*t/2,x=.35+.65*(d/t+.5);l.push(d-(r||0)*v*v,Math.sin(_)*e/2*x+(i||0)*(.5-d/t)**2*.5,g)}}for(let p=0;p<40;p++)for(let g=0;g<22;g++){let v=p*23+g,m=v+1,_=v+22+1,d=_+1;c.push(v,_,m,m,_,d)}let h=new Ae;h.setAttribute("position",new $t(l,3));let u=[];for(let p=0;p<l.length;p+=3)u.push(l[p]*1.2,l[p+2]*1.2);return h.setAttribute("uv",new $t(u,2)),h.setIndex(c),h.computeVertexNormals(),new k(h,n)}var xu=s=>{let t=new $e;return s.forEach((e,n)=>n?e.length===4?t.quadraticCurveTo(...e):t.lineTo(...e):t.moveTo(...e)),t};function me(s,t,e,n,i){let r=Yo(xu(s),e,i??.004,n),o=r.geometry.attributes.position,a=r.geometry.attributes.uv;for(let l=0;l<o.count;l++)a.setXY(l,o.getX(l)*1.2,o.getY(l)*1.2);return r.position.z=t-e/2,r}var C0={namn:"sport",WX:bx,WR:Sx,ARCH:Tx,X0:Ix,X1:Lx,Y1:Dx,Z1:Nx,DORR:A0,huvPa:"bak",spegelPa:1,luckor:[{g:"dorr",typ:"sida",p:A0,nav:[.93,.55,.88],vrid:(s,t,e)=>s.rotation.set(0,e*1.02*t,0),sax:(s,t,e)=>{s.rotation.order="YXZ",s.rotation.set(e*.16*t,e*.18*t,-1.08*t)}},{g:"motor",typ:"topp",lim:.72,p:[[-.66,-.1],[-.66,.45],[-1.2,.43],[-1.68,.36],[-1.75,.2],[-1.75,-.1]],nav:[-.66,1.075,0],vrid:(s,t)=>s.rotation.set(0,0,-.8*t)},{g:"bak",typ:"topp",lim:.44,p:[[1.24,-.1],[1.24,.56],[1.5,.45],[1.6,.4],[1.86,.37],[1.94,.24],[1.97,-.1]],nav:[1.24,.755,0],vrid:(s,t)=>s.rotation.set(0,0,.95*t)}],txt:[.1,.47,.44,.19],emb:[-1.96,.6,.13,.045],hyttBak:-99,fram:2.236,bak:-2.196,botten:.3,ler:.75,kantY:.17,kupe:"if(vP.x < .74 && vP.x > -.56 && abs(vP.z) < .69 - max(0., vP.x - .45) * .3 && n.y > .3 && vP.y > .55) discard;",topY:E0,sideZ:Ax,bodyGeo:Ex,cabGeo:Px},Qn=(s,t)=>{let e=0;for(let n=0;n<s.length-1;n++){let i=s[n],r=s[n+1];(i[0]-t)*(r[0]-t)<=0&&i[0]!==r[0]&&(e=Math.max(e,i[1]+(r[1]-i[1])*(t-i[0])/(r[0]-i[0])))}return e},ti=(s,t)=>{t=Math.abs(t);let e=0;for(let n=0;n<s.length-1;n++){let i=s[n],r=s[n+1];(i[1]-t)*(r[1]-t)<=0&&i[1]!==r[1]&&(e=Math.max(e,i[0]+(r[0]-i[0])*(t-i[1])/(r[1]-i[1])))}return e};var vu={el:"#0fb5ae",v6:"#1b1e23",v8:"#c9ced4",v12:"#c5151b",diesel:"#f2b30c",r6:"#d3201c"},R0={r6:"TURBO",v6:"V6",v8:"V8",v12:"V12",diesel:"DIESEL"},Ux=()=>$({color:"#9aa2ab",metalness:.85,roughness:.42}),Fx=()=>$({color:"#1d2025",roughness:.55,metalness:.3,clearcoat:.3}),Ws=s=>$({color:s,roughness:.22,metalness:.15,clearcoat:1}),Te=(s,t,e,n,i)=>{let r=new k(new Ut(i??s,s,t,28),e);return n==="x"&&(r.rotation.z=-Math.PI/2),n==="z"&&(r.rotation.x=Math.PI/2),r};function P0(s,t,e,n){let i=Be(256,64),r=i.getContext("2d");r.fillStyle="#f4f6f8",r.font="italic 900 58px Arial, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(s,128,35,240);let o=new Ne(i);o.colorSpace=Se,o.anisotropy=4;let a=new k(new gn(e,n),new le({map:o,transparent:!0,roughness:.2,metalness:.5,depthWrite:!1}));return a.renderOrder=3,a}function yu(s,t,e){let n=new tt;n.add(Te(.035,.04,D.svart,"x"));for(let i=0;i<t;i++){let r=new tt,o=I(.008,s-.03,.055,.004,e);o.rotation.y=.55,o.position.y=s/2+.015,r.add(o),r.rotation.x=i/t*6.283,n.add(r)}return Bt(n)}function mc(s){let t=new tt,e=new tt,n=D.krom,i=D.alu,r=Fx(),o=s==="v8"?Ws("#ee5a0e"):Ux(),a=s==="v8"?D.krom:s==="v12"?$({color:vu.v12,roughness:.62,clearcoat:.25}):Ws(vu[s]);t.add(e);let l=null,c=(u,f)=>{let p=[];[[.135,0,.068],[.3,-.115,.038],[.355,.1,.042]].forEach(([m,_,d])=>{e.add(w(Te(d,.03,r,"x"),u,m,_),w(Te(d*.55,.036,i,"x"),u,m,_))}),[[.062,0],[.1,-.066],[.3,-.158],[.342,-.118],[.4,.085],[.372,.144],[.11,.07]].forEach(([m,_])=>p.push(A(u+.002,m,_)));let v=new je(p,!0,"catmullrom",.25);e.add(new k(new nn(v,60,.009,6,!0),D.gummi))};if(s==="el"){let f=$({color:vu.el,metalness:.75,roughness:.28,clearcoat:.6}),p=new le({color:"#7fe9ff",emissive:"#18c8ff",emissiveIntensity:2.4}),g=Ws("#ff7a10");e.add(w(Te(.165,.4,f,"x"),0,.21,0));for(let d=0;d<13;d++)e.add(w(Te(.183,.012,f,"x"),-.165+d*.0275,.21,0));for(let d of[-1,1])e.add(w(Te(.178,.045,i,"x"),d*(.4/2+.02),.21,0),w(Te(.135,.03,r,"x"),d*(.4/2+.045),.21,0));let v=new k(new Jt(.15,.012,12,60),p);v.rotation.y=Math.PI/2,e.add(w(v,.4/2+.048,.21,0));for(let d=0;d<8;d++){let x=d/8*6.283;e.add(w(Te(.009,.02,n,"x"),.4/2+.052,.21+Math.cos(x)*.118,Math.sin(x)*.118))}e.add(w(Te(.032,.16,n,"x"),.4/2+.1,.21,0),w(I(.17,.27,.3,.05,i),-.4/2-.1,.2,0),w(I(.44,.03,.32,.01,r),0,.018,0));for(let d of[-.14,.14])for(let x of[-.12,.12])e.add(w(I(.05,.08,.03,.01,r),d,.055,x));e.add(w(I(.32,.085,.24,.025,r),-.02,.435,0),w(I(.29,.012,.21,.015,i),-.02,.482,0));let m=new $e;[[.02,.055],[-.032,-.008],[-.004,-.008],[-.02,-.055],[.034,.012],[.006,.012]].forEach((d,x)=>x?m.lineTo(...d):m.moveTo(...d));let _=new k(new hn(m,{depth:.008,bevelEnabled:!1}),new le({color:"#ffd21e",emissive:"#ffb400",emissiveIntensity:1.3}));_.rotation.x=-Math.PI/2,_.rotation.z=-Math.PI/2,_.scale.setScalar(1.5),e.add(w(_,-.02,.488,0));for(let d=0;d<3;d++)e.add(wt([A(.13,.44,-.06+d*.06),A(.22,.45,-.06+d*.06),A(.265,.37,-.055+d*.055),A(.215,.3,-.05+d*.05)],.017,g,24));l=yu(.1,7,i),l.position.set(.4/2+.15,.21,0)}else if(s==="diesel"||s==="r6"){let g=s==="r6";if(e.add(w(I(.66*.86,.09,.19,.03,r),0,.055,0),w(I(.66,.27,.23,.025,g?o:a),0,.235,0),w(I(.66,.075,.25,.012,o),0,.405,0),w(I(.66-.03,.07,.17,.03,g?a:r),0,.47,0)),g){e.add(w(Te(.062,.66*.84,i,"x"),.02,.47,.235),w(Te(.066,.02,n,"x"),.3,.47,.235),w(Te(.066,.02,n,"x"),-.26,.47,.235));for(let y=0;y<6;y++)e.add(wt([A((y-2.5)*.1,.4,.11),A((y-2.5)*.1,.42,.17),A((y-2.5)*.1,.455,.2)],.024,i,12));let x=$({color:"#a0522a",metalness:.7,roughness:.45});e.add(w(new k(new Jt(.06,.034,16,40),x),.16,.5,-.235),w(new k(new Jt(.064,.032,16,40),i),.16,.5,-.14),w(Te(.042,.11,r,"z"),.16,.5,-.185),w(Te(.05,.05,n,"z"),.16,.5,-.095)),e.add(wt([A(.22,.52,-.14),A(.36,.52,-.12),A(.42,.47,0),A(.41,.46,.14),A(.34,.47,.235)],.036,n,50));for(let y of[-.25,-.15,-.05,.05,.15,.25])e.add(w(Te(.016,.03,r),y,.515,0))}for(let x=0;x<7;x++)e.add(w(I(.018,.24,.245,.006,g?o:a),-.66/2+.035+x*.0985,.235,0));let v=P0(R0[s],"",.3,.065);v.rotation.x=-Math.PI/2,e.add(w(v,0,.5065,0)),e.add(w(Te(.016,.66-.06,n,"x"),0,.44,.135));for(let x=0;x<6;x++){let y=(x-2.5)*.1;e.add(wt([A(y,.44,.135),A(y+.012,.5,.15),A(y+.006,.535,.1),A(y,.5,.055)],.0075,n,20),w(Te(.015,.05,i),y,.5,.055),w(Te(.02,.014,a),y,.515,.055)),e.add(wt([A(y,.4,-.12),A(y,.4,-.17),A(y*.8-.02,.385,-.195)],.022,$({color:"#8a4a2a",metalness:.6,roughness:.5}),12))}let m=$({color:"#a0522a",metalness:.7,roughness:.45});e.add(w(Te(.032,.66*.78,m,"x"),-.03,.385,-.2));let _=new k(new Jt(.062,.036,16,40),m);e.add(w(_,-.08,.5,-.235));let d=new k(new Jt(.066,.034,16,40),i);e.add(w(d,-.08,.5,-.135),w(Te(.045,.12,r,"z"),-.08,.5,-.185),w(Te(.05,.05,i,"z"),-.08,.5,-.09)),e.add(wt([A(-.01,.53,-.135),A(.14,.58,-.12),A(.3,.55,-.08),A(.35,.45,-.06),A(.33,.4,-.02)],.034,r,40)),e.add(w(Te(.055,.15,Ws("#e8473c")),.18,.2,.155)),c(.66/2+.025,.66),l=yu(.185,9,Ws("#e9c02a")),l.position.set(.66/2+.085,.27,0)}else{let u={v6:3,v8:4,v12:6}[s],f={v6:.125,v8:.115,v12:.098}[s],p={v6:.52,v8:.7,v12:.52}[s],g=u*f+.06;e.add(w(I(g*.82,.085,.18,.03,r),0,.05,0),w(I(g,.15,.25,.02,o),0,.165,0),w(I(g*.7,.012,.19,.004,n),0,.093,0));let v=(x,y,b,S)=>A(y,.17+b*Math.cos(p)-S*Math.sin(p),x*(b*Math.sin(p)+S*Math.cos(p))),m=(x,y,b,S,M)=>{x.rotation.x=y*p;let T=v(y,b,S,M);return x.position.copy(T),e.add(x),x},_=x=>(x-(u-1)/2)*f,d=s==="v8"?n:s==="v12"?$({color:"#d9a637",metalness:1,roughness:.2}):$({color:"#b46a3c",metalness:.9,roughness:.3});for(let x of[-1,1]){m(I(g,.19,.155,.012,o),x,0,.125,0),m(I(g,.055,.175,.01,i),x,0,.245,0),m(I(g-.015,.062,.15,.026,a),x,0,.3,0);for(let b=0;b<4;b++)m(I(g-.07,.008,.008,.003,n),x,0,.333,-.045+b*.03);for(let b=0;b<2;b++)for(let S of[-1,1])m(Te(.009,.014,n),x,S*(g/2-.03),.333,b?.058:-.058);let y=P0(R0[s],"",.15,.045);y.rotation.order="XYZ",y.rotation.set(-Math.PI/2+x*p,0,x>0?0:Math.PI),y.position.copy(v(x,0,.339,0)),e.add(y);for(let b=0;b<u;b++){let S=_(b)+x*.008,M=v(x,S,.235,.085),T=v(x,S,.225,.15);e.add(wt([M,T,A(S-.02,T.y-.09,T.z+x*.015),A(S*.55-g*.22,.075,x*(.225+b%2*.02))],.0185,d,26)),m(Te(.013,.03,r),x,S,.285,.08),e.add(wt([v(x,S,.3,.085),v(x,S+.01,.345,.1),v(x,S*.8,.37,.03),A(S*.4-.02,.44,x*.055)],.0055,Ws(s==="v12"?"#2f6fd6":s==="v8"?"#1c1f24":"#e01f1a"),24))}e.add(w(Te(.034,g*.7,d,"x"),-g*.3,.068,x*.235))}if(s==="v6"){e.add(w(Te(.058,g*1.02,i,"x"),0,.5,-.155),w(Te(.062,.02,n,"x"),g*.46,.5,-.155),w(Te(.062,.02,n,"x"),-g*.46,.5,-.155));for(let x=0;x<6;x++){let y=(x-2.5)*g*.155;e.add(wt([A(y,.515,-.12),A(y,.592,-.06),A(y,.61,.02),A(y,.56,.095),A(y,.47,.115),A(y,.39,.075)],.0235,n,34),w(Te(.031,.014,i),y,.425,.092))}e.add(wt([A(g*.5,.5,-.155),A(g*.62,.5,-.15),A(g*.7,.47,-.08),A(g*.7,.42,.03)],.038,r,24),w(Te(.062,.1,Ws("#c5151b"),"z"),g*.7,.41,.09),w(Te(.066,.015,n,"z"),g*.7,.41,.145))}if(s==="v8"){e.add(w(I(g*.86,.05,.19,.012,i),0,.39,0),w(I(g*.72,.115,.185,.05,o),-.01,.468,0));for(let y=0;y<9;y++)e.add(w(I(.01,.125,.195,.05,i),-.165+y*.039,.468,0));e.add(w(Te(.062,.05,n,"x"),g*.42,.468,0),w(Te(.05,.028,r,"x"),g*.5,.468,0)),e.add(w(I(.2,.03,.17,.01,i),-.02,.54,0),w(I(.235,.085,.215,.03,n),-.015,.595,0),w(I(.03,.07,.195,.02,D.inre),.096,.597,0));for(let y of[-.062,0,.062]){let b=Te(.027,.006,a,"x");b.rotation.z-=.5,e.add(w(b,.108,.597,y))}let x=[];[[.52,.06],[.52,-.06],[.12,-.066],[.12,.066]].forEach(([y,b])=>x.push(A(g/2+.022,y,b))),e.add(new k(new nn(new je(x,!0,"catmullrom",.15),60,.012,6,!0),D.gummi))}if(s==="v12")for(let x=0;x<6;x++)for(let y of[-1,1]){let b=ke([[.021,0],[.022,.055],[.028,.085],[.042,.103],[.046,.106],[.041,.1035],[.026,.084],[.019,.055],[.019,0]],n,30);b.rotation.set(0,0,0);let S=new tt;S.add(b,w(Te(.0185,.004,D.inre),0,.05,0),w(Te(.03,.022,i),0,-.008,0)),S.position.set(_(x),.415,y*.052),S.rotation.x=y*.1,e.add(S),x||e.add(w(I(g*.92,.028,.05,.01,o),0,.392,y*.052))}c(g/2+.022,g),l=yu(.115,7,s==="v12"?n:i),l.position.set(g/2+.07,.135,0)}let h=e.children.filter(u=>u.material&&u.material.map&&u.material.transparent);return h.forEach(u=>e.remove(u)),Bt(e),h.forEach(u=>e.add(u)),t.add(l),t.userData.flakt=l,t}var Ox={"#e8473c":"#d3201c","#f28a2e":"#f0720c","#f5c02e":"#f4b90e","#43b55a":"#1c9a4e","#2bb3b1":"#0fa3a3","#2f6fd6":"#1f5fd0","#1f2f5c":"#14244f","#9a5bd6":"#7a35c8","#ff8fb7":"#f0609a","#f4f6f8":"#f2f4f6","#b9bec6":"#aab2bb","#2a2a2a":"#17191d"},kx={bla:"#1e7bff",lila:"#b030ff",gron:"#22ff78",rosa:"#ff40b0",rod:"#ff2030"},L0={standard:"vanliga",sport:"sport",offroad:"terrang",guld:"guld",stjarna:"stjarna"},Bx={standard:"vanliga",sport:"sport",offroad:"terrang",guld:"guld",stjarna:"stjarna"},I0={vanliga:"#c3c9d0",sport:"#aeb5bd",terrang:"#3a3e44",guld:"#d9a637",stjarna:"#d5dbe2"},A=(s,t,e)=>new F(s,t,e),I=(s,t,e,n,i)=>{let r=new $e,o=s/2,a=t/2;n=Math.min(n,o*.98,a*.98),r.moveTo(-o+n,-a),r.lineTo(o-n,-a),r.quadraticCurveTo(o,-a,o,-a+n),r.lineTo(o,a-n),r.quadraticCurveTo(o,a,o-n,a),r.lineTo(-o+n,a),r.quadraticCurveTo(-o,a,-o,a-n),r.lineTo(-o,-a+n),r.quadraticCurveTo(-o,-a,-o+n,-a);let l=Math.min(n*.5,.012),c=Yo(r,e-l*2,l,i);return c.geometry.translate(0,0,-e/2+l),c},wt=(s,t,e,n)=>new k(new nn(new je(s),n||24,t,10),e),ne=(s,t,e,n)=>new k(new Ue(s,e||28,n||18),t),w=(s,t,e,n)=>(s.position.set(t,e,n),s);function ji(s,t,e,n){let i=new hn(xu(s),{depth:e,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:20}),r=i.attributes.position,o=i.attributes.uv;for(let l=0;l<r.count;l++)o.setXY(l,r.getX(l)*1.2,r.getY(l)*1.2);let a=new k(i,n);return a.rotation.x=Math.PI/2,a.position.y=t+e,a}var gc=(s,t)=>new le({color:s,roughness:.18,clearcoat:1,emissive:t,emissiveIntensity:0}),Mu=null;function zx(){if(!Mu){let s=Be(128,128),t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.2,"rgba(255,255,255,.55)"),e.addColorStop(.5,"rgba(255,255,255,.14)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Mu=new Ne(s)}return Mu}var ei=(s,t)=>{let e=new Is(new rs({map:zx(),color:s,transparent:!0,depthWrite:!1,blending:ci,toneMapped:!1}));return e.scale.set(t,t,1),e.visible=!1,e.renderOrder=6,e};function Bt(s){let t=new Map,e=[];s.updateMatrixWorld(!0);let n=s.matrixWorld.clone().invert();return s.traverse(i=>{if(i!==s)if(i.isMesh){let r=t.get(i.material)||[],o=(i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone()).applyMatrix4(n.clone().multiply(i.matrixWorld));if(i.matrixWorld.determinant()<0)for(let a of["position","normal","uv"]){let l=o.attributes[a];if(l)for(let c=0;c<l.count;c+=3)for(let h=0;h<l.itemSize;h++){let u=l.getComponent(c+1,h);l.setComponent(c+1,h,l.getComponent(c+2,h)),l.setComponent(c+2,h,u)}}for(let a of Object.keys(o.attributes))a==="position"||a==="normal"||a==="uv"&&i.material.map||o.deleteAttribute(a);o.morphAttributes={},r.push(o),t.set(i.material,r)}else i.isSprite&&e.push(i)}),s.clear(),t.forEach((i,r)=>s.add(new k(i.length>1?fc(i):i[0],r))),e.forEach(i=>s.add(i)),s}function bi(s,t,e,n,i){let r=new tt,o=$({color:s||"#e6b48c",roughness:.6}),a=$({color:t||"#4a2a16",roughness:.85}),l=$({color:e||"#2f6fd6",roughness:.8}),c=ne(1,l),h=ne(.115,o),u=new k(new Ue(.123,28,14,0,6.283,0,1.35),a),f=$({color:"#1a1214",roughness:.3});if(c.scale.set(.15,.24,.2),c.rotation.z=.2,u.rotation.z=.55,r.add(w(c,-.16,.6,0),w(h,-.1,.905,0),w(u,-.108,.915,0),w(ne(.02,o,12,8),.012,.895,0)),n!==!1)r.add(w(I(.03,.038,.19,.012,$({color:"#07080a",roughness:.05,clearcoat:1})),-.005,.925,0));else for(let p of[-.042,.042])r.add(w(ne(.014,f,10,8),.006,.925,p));if(i!==!1)for(let p of[-.13,.13])r.add(wt([A(-.12,.72,p*1.4),A(.12,.6,p*1.6),A(.44,.76,p)],.037,l,14),w(ne(.04,o,14,10),.46,.77,p));return Bt(r)}var bu=new Map,_c={},Su=(s,t)=>_c[s]||(_c[s]=t()),Gx=()=>{let s=[];for(let t=0;t<=60;t++)s.push(-2+1.44*t/60);return ui(s,t=>{let e=_u(t),n=Math.max(0,(t+1.55)/1),i=Math.max(0,(t+.66)/.1),r=.955-n*0-i*i*.13;return e.map(o=>{let a=.055*Math.exp(-(((Math.abs(o[1])-.34)/.15)**2))*Math.min(1,n*1.6)*(1-i);return[Math.min(o[0],r+a),o[1]]})},48)},An=class{get F(){return C0}get metall(){return .35}get hjulM(){return[[.81,.31],[.815,.25]]}constructor(t){let e=this.F,{X0:n,X1:i,Y1:r,Z1:o}=e;this.root=new tt,this.body=new tt,this.root.add(this.body);let a=2048/(i-n),l=Math.round(552*r/1.3),c=Math.round(616*r/1.3);this.sheets={side:new Vs(2048,l,(p,g)=>[(p-n)*a,(1-g/r)*l],t),top:new Vs(2048,912,(p,g)=>[(p-n)*a,(1-(g+o)/(2*o))*912],t),front:new Vs(1024,c,(p,g)=>[(p+o)/(2*o)*1024,(1-g/r)*c],t),rear:new Vs(1024,c,(p,g)=>[(p+o)/(2*o)*1024,(1-g/r)*c],t)},this.sheets.front.span=this.sheets.rear.span=2.16,this.U={uLit:{value:.06},uLitR:{value:.1},uDoor:{value:0},uCab:{value:0},uTxt:{value:0},uA0:{value:A()},uA1:{value:A()},uMud:{value:Array.from({length:12},()=>new Oe(0,0,.2,0))}};let h=(p,g,v)=>{let m=Hs(this.sheets,this.U,p,g,v,e);return g.includes("ruta")||this.lacks.push(m),m};this.lack=$({color:"#d3201c",metalness:.35,roughness:.34,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.15}),this.lacks=[this.lack];let u=Su(e.namn+"k",e.bodyGeo),f=Su(e.namn+"h",e.cabGeo);this.skal=new k(u,h(!1,"skal")),this.hytt=new k(f,h(!0,"skal")),this.ruta=new k(f,h(!0,"ruta")),this.ruta.renderOrder=4,this.deck=e.DORR?new k(Su("deck",Gx),this.lack):new tt,this.body.add(this.skal,this.hytt,this.ruta,this.deck),this.lackM=(p,g,v)=>{let m=Hs(this.sheets,this.U,p,g,v,e);return g.includes("ruta")||(this.lacks.push(m),m.color.copy(this.lack.color),m.metalness=this.lack.metalness),m},this.U.uOpp={value:Array(10).fill(0)},this.U.uNag={value:0},this.oppet={dorr:0,motor:0,bak:0,stege:0},this.gang=[],(e.luckor||[]).forEach((p,g)=>(p.sidor||(p.typ==="sida"?[1,-1]:[0])).forEach(v=>{let m=new tt,_=new tt,d=new tt,x=[p.nav[0],p.nav[1],(v||0)*p.nav[2]];m.position.set(...x),_.position.set(-x[0],-x[1],-x[2]),_.add(d),m.add(_),this.body.add(m),this.gang.push({l:p,i:g,s:v,o:m,inre:_,fast:d,n:x,delar:null})})),this.motG=new tt,this.rum={motor:new tt,bak:new tt},this.rum.motor.add(this.motG),this.rum.motor.visible=this.rum.bak.visible=!1,this.body.add(this.rum.motor,this.rum.bak),this.hv=new tt,(e.huvPa?this.pa(e.huvPa).parent:this.body).add(this.hv),this.ray=new Os;{let p=this.body,g=this.fast=new tt;this.body=g,this.fixed(),this.body=p,Bt(g),p.add(g)}this.gang.forEach(p=>p.fast.children.length&&Bt(p.fast)),this.inside(),this.utrymmen(),["motor","bak"].forEach(p=>{let g=this.rum[p],v=new tt;[...g.children].forEach(m=>{m!==this.motG&&v.add(m)}),v.children.length&&g.add(Bt(v))}),this.lampor(),["parts","arch","wheels","taket","framl","pipes","kjol","susp"].forEach(p=>{this[p]=new tt,(p==="wheels"||p==="susp"?this.root:this.body).add(this[p])}),this.neon=[-1,1].map(p=>{let g=new k(new as(.014,1.6,4,10),new cn({toneMapped:!1}));return g.rotation.z=Math.PI/2,g.position.set(0,e.kantY-.055,p*.8),this.body.add(g),g}),this.key={},this.mitt=[0,1],this.spin=[],this.st={}}pa(t,e){let n=this.gang.find(i=>i.l.g===t&&(!e||i.s===e));return n?n.fast:this.body}get motP(){return[-1.17,.31,0,.98]}utrymmen(){let t=this.rum.motor,e=this.rum.bak,n=$({color:"#15171b",roughness:.85});t.add(w(I(1.16,.02,.96,.01,n),-1.18,.25,0),w(I(.02,.6,.96,.01,n),-.62,.55,0),w(I(.02,.45,.96,.01,n),-1.77,.48,0));for(let i of[-1,1])t.add(w(I(1.14,.42,.02,.01,n),-1.18,.46,i*.475));t.add(wt([A(-1.42,.66,-.45),A(-1.42,.76,-.2),A(-1.42,.76,.2),A(-1.42,.66,.45)],.015,D.krom,16)),e.add(w(I(.72,.02,.84,.01,n),1.6,.36,0),w(I(.02,.34,.9,.01,n),1.25,.52,0));for(let i of[-1,1])e.add(w(I(.72,.22,.02,.01,n),1.6,.46,i*.42));this.packning(e,[[1.44,.465,-.16,.28,.17,.44,"#7a4a28"],[1.45,.455,.26,.26,.15,.24,"#2f5fae"]]),e.add(w(ne(.085,$({color:"#e8473c",roughness:.5}),24,16),1.74,.455,.16))}packning(t,e){let n=this.spM||(this.spM=$({color:"#e9b62a",metalness:.8,roughness:.3}));e.forEach(([i,r,o,a,l,c,h])=>{t.add(w(I(a,l,c,.035,$({color:h,roughness:.65,clearcoat:.15})),i,r,o));for(let u of[-.3,.3])t.add(w(I(a+.008,l+.008,.022,.02,n),i,r,o+u*c));t.add(w(I(.05,.018,.09,.008,n),i,r+l/2+.012,o))})}motorn(t){let e=this.motG,[n,i,r,o]=this.motP;e.clear();let a=mc(t);a.scale.setScalar(o),e.add(a),this.flakt=a.userData.flakt,e.position.set(n,i,r),this.motY=i}lucka(t,e){this.oppet[t]=e,this.stall()}stall(){let t=0,e=this.oppet;for(let n of this.gang){let i=e[n.l.g]||0;this.U.uOpp.value[n.i]=i,i>0&&(t=1,n.delar||this.klipp(n)),n.delar&&n.delar.forEach(r=>{r.visible=i>0&&(!r.userData.hytt||this.hytt.visible)}),(this.c&&this.c.sp_dorr==="sax"&&n.l.sax||n.l.vrid)(n.o,i,n.s,n.n)}this.U.uNag.value=t,this.rum.motor.visible=e.motor>0,this.rum.bak.visible=e.bak>0}klipp(t){let e=t.l,n=e.p.map(h=>h[0]),i=e.p.map(h=>h[1]),r=[Math.min(...n)-.06,Math.max(...n)+.06,Math.min(...i)-.06,Math.max(...i)+.06],o=(h,u)=>h>r[0]&&h<r[1]&&u>r[2]&&u<r[3],a=e.typ==="sida"?(h,u,f)=>f*t.s>.4&&o(h,u):e.typ==="topp"?(h,u,f)=>u>e.lim-.06&&o(h,Math.abs(f)):e.typ==="fram"?(h,u,f)=>h>e.lim-.06&&o(Math.abs(f),u):(h,u,f)=>h<e.lim+.06&&o(Math.abs(f),u),l=h=>{let u="lucka"+this.F.namn+t.i+t.s+h.uuid;return _c[u]||(_c[u]=(()=>{let f=h.attributes.position,p=h.index.array,g=[];for(let m=0;m<p.length;m+=3)[0,1,2].some(_=>a(f.getX(p[m+_]),f.getY(p[m+_]),f.getZ(p[m+_])))&&g.push(p[m],p[m+1],p[m+2]);let v=new Ae;return v.setAttribute("position",f),v.setAttribute("normal",h.attributes.normal),v.setIndex(g),v})())};t.delar=[];let c=(h,u,f,p)=>{let g=l(h);if(!g.index||!g.index.count)return;let v=new k(g,this.lackM(u,f,[t.i,t.s]));f.includes("ruta")&&(v.renderOrder=4),v.userData.hytt=p,v.frustumCulled=!1,t.inre.add(v),t.delar.push(v)};c(this.skal.geometry,!1,"lucka"),c(this.hytt.geometry,!0,"lucka",!0),c(this.hytt.geometry,!0,"luckaruta",!0),this.glas&&c(this.skal.geometry,!1,"luckaruta")}hit(t,e){this.ray.set(A(...t),A(...e).normalize());let n=this.ray.intersectObject(this.form0||(this.form0=new k(this.skal.geometry,new cn({side:Ee}))),!1)[0];return n?n.point:A(...t)}fixed(){let t=this.body;for(let e of[-1,1]){let n=ne(1,this.lack);n.scale.set(.085,.052,.098),n.position.set(.72,.895,e*.955),n.rotation.y=e*.22;let i=ne(1,D.krom,24,14);i.scale.set(.012,.042,.082),i.position.set(.644,.895,e*.955),i.rotation.y=e*.22,this.pa("dorr",e).add(n,i,wt([A(.82,.79,e*.76),A(.78,.845,e*.83),A(.73,.875,e*.92)],.02,D.svart,12));for(let r=0;r<4;r++){let o=.43+r*.075,a=-.8-r*.012,l=_n(.02,.2-r*.012,.012,D.kol,0,0);l.scale.z=3,t.add(w(l,a,o,e*(this.F.sideZ(a,o)-.004)))}}}inside(){let t=this.inre=new tt,e=$({color:"#15171b",roughness:.8}),n=$({color:"#2a2e35",roughness:.55,clearcoat:.2}),i=$({color:"#b3261e",roughness:.6});this.body.add(t),t.add(w(I(1.5,.05,1.36,.02,e),.1,.19,0),w(I(.08,.52,1.36,.02,e),-.6,.46,0));let r=I(.34,.2,1.3,.08,e);t.add(w(r,.8,.7,0)),t.add(w(I(.95,.16,.22,.05,e),.12,.28,0));for(let c of[-.36,.36]){let h=new tt,u=I(.5,.13,.44,.06,n),f=I(.15,.6,.42,.07,n),p=I(.1,.16,.22,.05,n);f.rotation.z=.3,p.rotation.z=.26,h.add(w(u,.02,.33,0),w(f,-.3,.6,0),w(p,-.4,.945,0));for(let g of[-.19,.19]){let v=I(.18,.44,.05,.06,i);v.rotation.z=.3,h.add(w(v,-.26,.58,g))}h.position.z=c,t.add(h)}let o=new k(new Jt(.135,.016,10,32),D.svart);o.rotation.set(0,Math.PI/2,0),o.rotation.z=0;let a=new tt;a.add(o,w(I(.03,.05,.26,.01,D.svart),0,0,0)),a.rotation.z=-.42,t.add(w(a,.48,.72,-.36));let l=this.forare=bi();l.position.z=-.36,Bt(t),t.add(l)}lampplats(){let t=[];for(let e of[-1,1])t.push(["ind",.1,.022,[3,.475,e*.62],[-1,0,0],.5,"#ff9a20"],["ind",.13,.026,[-3,.625,e*.6],[1,0,0],.5,"#ff9a20"],["rev",.1,.03,[-3,.56,e*.42],[1,0,0],.55,"#ffffff"],["dimF",.07,.05,[3,.27,e*.53],[-1,0,0],.6,"#fff0b0"]);return t.push(["dimR",.16,.03,[-3,.33,0],[1,0,0],.6,"#ff2a18"]),t}get spegelBlink(){return[.775,.905,1.04]}get skenF(){return[2.02,.6,.62]}get skenB(){return[-2.34,.73,.58]}lampor(){let t=this.L={ind:gc("#8a4a10","#ff8a10"),rev:gc("#cfd6de","#ffffff"),dimF:gc("#d8dde0","#fff2c0"),dimR:gc("#5a0c0a","#ff1a10")},e=this.body;this.fl={ind:[],rev:[],dimF:[],dimR:[]};let n=(a,l,c,h,u,f,p)=>{let g=this.hit(h,u),v=I(.02,c,l,c*.4,t[a]);v.position.copy(g),v.rotation.y=u[2]?Math.atan2(-u[0],-u[2])-Math.PI/2:0,e.add(v);let m=ei(p,f);m.position.copy(g).add(A(...u).normalize().multiplyScalar(-.05)),e.add(m),this.fl[a].push(m)};this.lampplats().forEach(a=>n(...a));let[i,r,o]=this.spegelBlink;for(let a of[-1,1])(this.F.spegelPa?this.pa("dorr",a):e).add(w(I(.05,.018,.012,.008,t.ind),i,r,a*o));this.fram=[-1,1].map(a=>{let l=ei("#eaf4ff",.75);return e.add(w(l,this.skenF[0],this.skenF[1],a*this.skenF[2])),l}),this.bak=[-1,1].map(a=>{let l=ei("#ff2418",.8);return e.add(w(l,this.skenB[0],this.skenB[1],a*this.skenB[2])),l})}arken(t,e){Vx(t,e)}set(t,e){e=e||{},this.c=t,this.st=e;let n=new Kt(Ox[t.color]||t.color),i=n.r*.3+n.g*.6+n.b*.1;this.lacks.forEach(T=>{T.color.copy(n),T.metalness=i>.6?.08:this.metall});let{WX:r,WR:o,ARCH:a}=this.F,l=this.K=(T,R,P)=>{R=JSON.stringify(R),this.key[T]!==R&&(this.key[T]=R,P())},c=e.lights&&e.lights!=="av",h=t.sp_tak==="cab";l("ark",[t.sp_film,t.sp_rand,t.livery,t.sp_tak==="glas",t.head,t.tail,t.engine,t.sp_front,t.sp_monster,t.sp_farg2,t.sp_nr,t.sp_modell==="led",t.sp_mal],()=>{let T=this.sheets;Object.values(T).forEach(R=>R.clear()),this.arken(T,t),Object.values(T).forEach(R=>R.done())});let u=Bx[t.wheels],f=(1+(t.wsize||0)*.1)*(u==="terrang"?1.08:1),p=this.F.HR,g=p?p.map(T=>T*(1+(t.wsize||0)*.07)):o.map(T=>T*f),v=t.height||0,m=p?v*.1:v>0?v*.075:v*.028,_=p?a:a.map((T,R)=>Math.min(T+.035,Math.max(T,g[R]+.035))),d=Math.max(m,...g.map((T,R)=>2*T-(o[R]+_[R]-.015)+(v>0?m:0)*(f>1.05?1:0)));this.lift=p?this.F.bas+m+g[0]-p[0]:f>1.02&&!this.F.fri?d:m,this.body.position.y=this.lift;let x=this.F.fri||this.lift>.05,y=this.hjulM;if(this.susp.visible=x,l("hjul",[u,f,p&&t.sp_fjad],()=>{this.wheels.clear(),this.spin=[],r.forEach((T,R)=>{let P=[p?"m"+t.sp_fjad:"",u,g[R],y[R][1]].join();bu.has(P)||bu.set(P,p?this.jattehjul(u,g[R],y[R][1],I0[u]):[Bt(gs(u,g[R],y[R][1],I0[u],D.svart)),Bt(pc(g[R]))]);let[N,V]=bu.get(P);for(let O of[-1,1]){let X=N.clone(),q=new tt;q.add(X,V.clone()),q.position.set(T,g[R],O*y[R][0]),O<0&&(q.rotation.y=Math.PI),this.wheels.add(q),this.spin.push([X,O])}})}),l("hus",_,()=>{this.hjulhus(_),Bt(this.arch)}),l("fjader",[x,this.lift,g,t.sp_fjad],()=>{this.susp.clear(),x&&(this.fjadring(g,_),Bt(this.susp))}),l("delar",[t.wing,t.hood,t.sp_kapa,t.sp_modell,p&&t.engine],()=>{this.parts.clear(),this.vinge(t.wing),Bt(this.parts);let T=this.parts;this.parts=this.hv,this.hv.clear(),this.huv(t.hood),this.parts=T,Bt(this.hv)}),this.egna(t,e,l),l("ror",[t.engine,t.sp_ror],()=>{this.pipes.clear(),this.avgas(t.engine),Bt(this.pipes)}),l("taklampa",[t.roof,h],()=>{this.taket.clear(),this.tl=null,this.takdel(t.roof,h),Bt(this.taket)}),this.popMal=t.head==="pop"&&c?1:0,l("lyktor",[t.head,t.sp_mal],()=>{this.framl.clear(),this.pop=null,this.popK=0,this.lyktor(t.head,c),this.pop||Bt(this.framl)}),this.pop&&!this.popMjuk&&this.popUp(this.popMal),l("motor",t.engine,()=>this.motorn(t.engine)),this.U.uCab.value=h?1:0,this.deck.visible=h,this.F.DORR&&this.deck.isMesh){let T=h?this.pa("motor").parent:this.body;this.deck.parent!==T&&T.add(this.deck)}if(this.stall(),this.forare.visible=!!e.drive||h,this.bage)this.bage.visible=h;else if(h){this.bage=new tt;for(let T of[-.34,.34])this.bage.add(wt([A(-.62,.82,T-.16),A(-.62,1,T-.15),A(-.63,1.07,T),A(-.62,1,T+.15),A(-.62,.82,T+.16)],.02,D.krom,30));this.body.add(this.bage)}this.U.uTxt.value=["racing","polis","taxi"].includes(t.livery)?1:0;let b=e.lights==="hel";this.U.uLit.value=c?b?5:3:.1,this.U.uLitR.value=c?2.6:.28,this.fram.forEach(T=>{T.visible=c,T.scale.setScalar(b?.8:.5)}),this.bak.forEach(T=>{T.visible=c}),this.lyktM&&(this.lyktM.emissiveIntensity=c?b?4:2.6:.05),this.popLjus(),this.xM&&(this.xM.emissiveIntensity=c?3:.05);let S=(T,R)=>{this.L[T].emissiveIntensity=R?4:0,this.fl[T].forEach(P=>{P.visible=!!R})};S("dimF",e.fogF),S("dimR",e.fogR),this.blink(e);let M=t.neon&&t.neon!=="ingen"&&e.neon!==!1?kx[t.neon]:null;this.neonCol=M,this.neon.forEach(T=>{T.visible=!!M,M&&T.material.color.set(M).lerp(new Kt("#fff"),.45)})}blink(t){let e=(n,i)=>{this.L[n].emissiveIntensity=i?5:0,this.fl[n].forEach(r=>{r.visible=!!i})};e("ind",t.ind),e("rev",t.rev),this.tl&&this.tl.forEach(([n,i,r])=>{let o=t.roof&&(r==="s"||r===(t.fas?"b":"a"));n.emissiveIntensity=o?r==="s"&&n.emissiveMap?.85:r==="s"&&!i?.55:this.c.roof==="gult"?1.6:3:.12,i&&(i.visible=!!o)})}dirt(t){this.U.uMud.value.forEach((e,n)=>{let i=t[n];i?e.set(i[0],i[1],i[2],i[3]):e.w=0})}rulla(t){this.spin.forEach(([e,n])=>{e.rotation.z=-t*n}),(this.slapSpin||[]).forEach(([e,n])=>{e.rotation.z=-t*(this.slapK||1.2)*n})}egna(t,e,n){n("kjol",[t.sp_kjol],()=>{this.kjol.clear(),this.kjolar(t.sp_kjol),Bt(this.kjol)})}hjulhus(t){let e=this.arch,{WX:n,WR:i,sideZ:r,kantY:o}=this.F;e.clear(),this.U.uA0.value.set(n[0],i[0],t[0]),this.U.uA1.value.set(n[1],i[1],t[1]);let a=new Di({color:"#0a0b0c",roughness:1,side:Ee}),l=new cn({color:"#050506",side:Ee});n.forEach((c,h)=>{for(let u of[-1,1]){{let m=t[h]+.012,_=Math.asin(Math.max(-1,(o-i[h])/m)),d=new $e;d.absarc(0,0,m,_,Math.PI-_,!1),d.closePath(),e.add(w(new k(new Eo(d,30),l),c,i[h],u*.5))}let f=[];for(let m=0;m<=44;m++){let _=-.42+(Math.PI+.84)*m/44,d=c+Math.cos(_)*t[h],x=i[h]+Math.sin(_)*t[h];x>o&&f.push(A(d,x,u*(r(d,x)-.003)))}e.add(new k(new nn(new je(f),80,.0085,8),this.lack));let p=[],g=[];f.forEach((m,_)=>{if(p.push(m.x,m.y,m.z,m.x,m.y,u*.5),_){let d=(_-1)*2;g.push(d,d+1,d+2,d+1,d+3,d+2)}});let v=new Ae;v.setAttribute("position",new $t(p,3)),v.setIndex(g),v.computeVertexNormals(),e.add(new k(v,a))}})}fjadring(t,e){let{WX:n,WR:i}=this.F,r=$({color:"#f28a1e",roughness:.3,metalness:.4,clearcoat:1});n.forEach((o,a)=>{let l=t[a]*.9,c=i[a]+e[a]+this.lift-.02,h=c-l;for(let u of[-1,1]){let f=[];for(let v=0;v<=90;v++){let m=v/90*6.283*6;f.push(A(o+Math.cos(m)*.06,l+h*v/90,u*.6+Math.sin(m)*.06))}this.susp.add(new k(new nn(new je(f),150,.013,7),r));let p=new k(new Ut(.03,.03,h,16),D.alu);this.susp.add(w(p,o,l+h/2,u*.6));let g=new k(new Ut(.035,.035,.34,14),D.svart);g.rotation.x=Math.PI/2,this.susp.add(w(g,o,t[a],u*.58))}})}vinge(t,e,n){let i=new tt,r=this.lack,o=D.kol;if(this.parts.add(i),i.position.set(e||0,n||0,0),t==="lapp"){let l=_n(1.35,.22,.028,r,.16,-.05);l.rotation.z=-.12,i.add(w(l,-2.09,.905,0))}let a=(l,c,h,u,f)=>{for(let p of[-1,1])i.add(me([[l-h,c-u],[l+h*.75,c-u*.7],[l+h,c+u*.3],[l+h*.6,c+u],[l-h*.9,c+u*1.05]],p*f,.012,r,.004))};if(t==="hog"){let l=_n(1.62,.3,.042,r,.1,.05);l.rotation.z=-.1,i.add(w(l,-2,1.16,0));for(let c of[-1,1])i.add(me([[-1.98,.84],[-1.78,.86],[-1.9,1.02,-1.92,1.15],[-2.06,1.15],[-2.08,1,-1.98,.84]],c*.5,.016,o));a(-2,1.165,.17,.06,.815)}if(t==="dubbel"){for(let[l,c,h]of[[1.12,.3,-2],[1.27,.17,-2.1]]){let u=_n(1.62,c,.034,l>1.2?o:r,.14,0);u.rotation.z=-.14,i.add(w(u,h,l,0))}for(let l of[-1,1])i.add(me([[-1.98,.84],[-1.78,.86],[-1.94,1.11],[-2.06,1.11]],l*.46,.016,o));a(-2.03,1.18,.19,.13,.815)}if(t==="gt"){let l=_n(1.86,.33,.045,o,.12,.03);l.rotation.z=-.12,i.add(w(l,-2.12,1.36,0));for(let c of[-1,1])i.add(me([[-1.72,.86],[-1.56,.88],[-1.72,1.2,-1.98,1.44],[-2.08,1.48,-2.14,1.4],[-2.08,1.375],[-1.84,1.2,-1.72,.86]],c*.42,.018,D.alu));a(-2.13,1.37,.2,.12,.935)}}huv(t,e,n,i){let r=new tt,o=this.F.topY;if(e=e||0,n=n||0,i=i||0,this.parts.add(r),t==="scoop"){let a=new k(new Ue(1,40,20,0,6.283,0,1.571),this.lack);r.position.set(e,n,0),r.rotation.z=0,a.scale.set(.34,.1,.21),a.rotation.z=-.18+i,r.add(w(a,1.42,.685,0));let l=ne(1,D.inre,28,14);l.scale.set(.05,.042,.155),r.add(w(l,1.725,.672,0));for(let c of[.66,.684])r.add(w(I(.012,.006,.27,.002,D.krom),1.772,c,0))}if(t==="kupol"){let a=new k(new Ue(1,48,22,0,6.283,0,1.571),this.lack);r.position.set(e,n,0),a.scale.set(.48,.1,.34),a.rotation.z=-.16+i,r.add(w(a,1.42,.672,0));for(let l of[-1,1])r.add(wt([A(1.05,.765,l*.1),A(1.35,.778,l*.11),A(1.65,.715,l*.1)],.008,D.krom,20))}if(t==="ventiler")for(let a of[-1,1])for(let l=0;l<4;l++){let c=1.62+e-l*.1,h=_n(.26,.075,.012,D.kol,.1,0);h.rotation.z=.16+i,h.rotation.y=a*.15,r.add(w(h,c,o(c,.3)+.012,a*.3))}}kjolar(t){let e=this.kjol,n=t==="farg"?this.lack:D.kol,i=t==="race",r=i?.1:.125;e.add(ji(i?[[1.7,.84],[2.12,.88,2.4,.66],[2.62,.38,2.64,0],[2.62,-.38,2.4,-.66],[2.12,-.88,1.7,-.84]]:[[1.7,.8],[2.1,.82,2.32,.62],[2.5,.36,2.52,0],[2.5,-.36,2.32,-.62],[2.1,-.82,1.7,-.8]],r,.018,n));let o=i?.07:0;for(let a of[-1,1])if(e.add(ji([[-.9,a*.86],[.92,a*.86],[.9,a*(.93+o),.8,a*(.945+o)],[-.75,a*(.955+o)],[-.88,a*(.95+o),-.9,a*.86]],r-.007,.022,n)),i){e.add(me([[-.86,.1],[-.62,.1],[-.8,.26],[-.88,.27]],a*1.015,.012,n,.003));for(let l of[1,1])e.add(wt([A(2.3,.13,a*.42),A(2.27,.26,a*.42)],.008,D.alu,6));e.add(_n(.22,.2,.014,n,.15,0)),e.children[e.children.length-1].position.set(2.02,.36,a*.93),e.children[e.children.length-1].rotation.z=.25}e.add(ji([[-1.75,-.72],[-2.27-o,-.7],[-2.27-o,.7],[-1.75,.72]],.19-o*.4,.016,n));for(let a=-3;a<=3;a++)e.add(me([[-2.29-o,.3],[-1.8,.22],[-1.8,.14],[-2.27-o,.18-o*.5]],a*.17,.008,i?D.alu:D.kol,.002))}avgas(t){let e={el:0,v6:1,v8:2,v12:4,diesel:1,r6:1}[t],n=t==="diesel"?1.5:e===4?.8:1;({0:[],1:[0],2:[-.13,.13],4:[-.26,-.15,.15,.26]})[e].forEach(r=>{let o=ke([[.045,-.08],[.052,.07],[.056,.075],[.052,.08],[.044,.06],[.04,-.06]],t==="diesel"?D.alu:D.krom,40);o.rotation.set(0,0,Math.PI/2),o.scale.set(n,1,n),this.pipes.add(w(o,-2.31,.43,r));let a=new k(new en(.043*n,24),D.inre);a.rotation.y=-Math.PI/2,this.pipes.add(w(a,-2.365,.43,r))})}takPlats(t,e){return e?[-.62,1.075]:[-.12,1.158]}takdel(t,e){let n=this.taket,[i,r]=this.takPlats(t,e),o=this.tl=[],a=(c,h,u,f)=>n.add(w(c,i+h,r+u,f));if(t==="inget")return;let l=(c,h,u,f)=>{let p=new le({color:c,roughness:.12,clearcoat:1,emissive:h,emissiveIntensity:.12});return o.push([p,f,u]),p};if(t==="blaljus"&&(a(I(.16,.025,1.02,.01,D.svart),0,.015,0),[[-1,"a"],[1,"b"]].forEach(([c,h])=>{let u=ei("#3a80ff",1.5),f=I(.2,.085,.42,.04,l("#123c9c","#1e6bff",h,u));a(f,0,.07,c*.27),a(u,.05,.09,c*.3)}),a(I(.19,.075,.1,.02,D.alu),0,.065,0)),t==="gult"){let c=ei("#ffa020",1.5),h=new k(new as(.075,.06,10,28),l("#c25a08","#ff8a10","a",c));a(ke([[0,.03],[.1,.03],[.115,0],[.115,-.01]].reverse(),D.svart,36),0,.012,0),n.children[0].rotation.set(0,0,0),a(h,0,.1,0),a(c,0,.12,0)}if(t==="ramp"&&(a(wt([A(0,-.03,-.5),A(0,.06,-.48),A(0,.07,0),A(0,.06,.48),A(0,-.03,.5)],.016,D.svart,40),0,0,0),[-.36,-.12,.12,.36].forEach(c=>{let h=ei("#fff3c8",.9),u=new k(new Ut(.088,.062,.1,32),D.svart);u.rotation.z=-Math.PI/2,a(u,.03,.135,c);let f=new k(new Jt(.083,.009,10,36),D.krom);f.rotation.y=Math.PI/2,a(f,.082,.135,c);let p=ne(1,l("#dfe4e8","#fff6d8","s",h),28,14);p.scale.set(.022,.078,.078),a(p,.08,.135,c),a(h,.13,.135,c)})),t==="box"){let c=new Ue(1,48,28),h=c.attributes.position,u=(p,g)=>Math.sign(p)*Math.abs(p)**g;for(let p=0;p<h.count;p++)h.setXYZ(p,u(h.getX(p),.55)*(h.getX(p)>0?.62:.56),u(h.getY(p),.7)*.13*(1-Math.max(0,h.getX(p))*.35),u(h.getZ(p),.5)*.36);c.computeVertexNormals(),a(new k(c,$({color:"#15181c",roughness:.25,metalness:.2,clearcoat:1})),-.05,.17,0);let f=new k(new Jt(1,.012,6,60),D.alu);f.rotation.x=Math.PI/2,f.scale.set(.56,.37,.5),a(f,-.06,.155,0);for(let p of[-.3,.28])a(I(.05,.03,1,.01,D.alu),p,.02,0)}if(t==="taxi"){let c=Be(256,96),h=c.getContext("2d");h.fillStyle="#ffc51c",h.fillRect(0,0,256,96),h.fillStyle="#15171b",h.font="900 72px Arial, sans-serif",h.textAlign="center",h.textBaseline="middle",h.fillText("TAXI",128,52);let u=new Ne(c);u.colorSpace=Se;let f=ei("#ffb820",.9),p=new le({map:u,emissiveMap:u,emissive:"#ffffff",emissiveIntensity:.12,roughness:.3,clearcoat:1}),g=$({color:"#ffc51c",roughness:.3,clearcoat:1,emissive:"#ffc51c",emissiveIntensity:.12});o.push([p,f,"s"],[g,null,"s"]),a(I(.18,.16,.56,.05,g),0,.105,0);for(let v of[-1,1]){let m=new k(new gn(.44,.125),p);m.rotation.y=v*Math.PI/2,a(m,v*.1035,.105,0)}a(I(.1,.03,.5,.01,D.svart),0,.015,0),a(f,0,.12,0)}}popLykta(t,e,n,i,r,o,a){let l=t(e,i),c=t(e+r,i),h=.15,u=c-l-.05,f=new tt;f.position.set(e,l+.003,n*i);let p=new $e;p.moveTo(.012,-.05),p.lineTo(.012,-.012),p.quadraticCurveTo(r*.5,h*.66,r-.03,h-.014),p.quadraticCurveTo(r-.012,h-.012,r-.012,h-.035),p.lineTo(r-.012,u),p.closePath();let g=new hn(p,{depth:o-.024,bevelEnabled:!0,bevelSize:.012,bevelThickness:.012,bevelSegments:4,curveSegments:14});g.translate(0,0,-(o-.024)/2),f.add(new k(g,this.lack));let v=(h+u)/2+.022,m=Math.min(.145,h-u-.05);f.add(w(I(.012,m,o-.05,.022,D.svart),r+.001,v,0));for(let _ of[-1,1]){let d=Math.min(.056,m*.44),x=ne(1,a,30,16),y=new k(new Jt(d,d*.13,10,36),D.krom);x.scale.set(.026,d*.94,d*.94),y.rotation.y=Math.PI/2,f.add(w(x,r+.007,v,_*o*.222),w(y,r+.01,v,_*o*.222))}Bt(f),this.popPos=[e+r+.03,l+v,i],(this.pop=this.pop||[]).push(f),this.popA=Math.atan2(h,r)+Math.atan2(l-c,r)+.03,this.framl.add(f)}popUp(t){this.popK=t,this.pop&&this.pop.forEach(e=>{e.visible=t>.004,e.rotation.z=-this.popA*(1-t*t*(3-2*t))})}popSteg(t){if(!this.pop||!this.popMjuk||this.popK===this.popMal)return!1;let e=t/.55;return this.popUp(this.popMal>this.popK?Math.min(1,this.popK+e):Math.max(0,this.popK-e)),this.popLjus(),!0}popLjus(){let t=this.pop?this.popPos:this.skenF,e=!this.pop||this.popMal&&this.popK>.75;this.fram.forEach((n,i)=>{n.position.set(t[0],t[1],(i?1:-1)*t[2]),e?this.pop&&(n.visible=!0):n.visible=!1}),this.pop&&this.lyktM&&(this.lyktM.emissiveIntensity=this.popMal&&this.popK>.75?this.st.lights==="hel"?4:2.6:.05)}lyktor(t,e){let n=this.framl;if(this.lyktM=null,!["rund","dubbel","pop"].includes(t))return;let i=this.lyktM=new le({color:"#e9eef2",roughness:.12,metalness:.1,clearcoat:1,emissive:"#fff4d8",emissiveIntensity:.05}),r=this.F.topY,o=(a,l,c,h)=>{let u=r(a,l),f=A(-(r(a+.02,l)-r(a-.02,l))/.04,1,-(r(a,l+.02)-r(a,l-.02))/.04*1).normalize().lerp(A(1,0,0),h).normalize(),p=new tt;p.position.set(a,u,l),p.quaternion.setFromUnitVectors(A(0,0,1),f);let g=new k(new Jt(c,c*.14,12,40),D.krom),v=ne(1,i,32,18),m=new k(new Ut(c*1.05,c*1.15,c*1.4,36),this.lack);v.scale.set(c*.95,c*.95,c*.38),m.rotation.x=Math.PI/2,m.position.z=-c*.72,p.add(g,v,m),n.add(p)};for(let a of[-1,1])t==="rund"&&o(1.9,a*.665,.115,.55),t==="dubbel"&&(o(1.99,a*.6,.075,.55),o(1.8,a*.705,.075,.5)),t==="pop"&&this.popLykta(r,1.6,a,.585,.25,.34,i);this.popUp(this.popMal&&this.popMjuk?this.popK:this.popMal)}};function Mn(s,t,e,n,i,r,o){let[a,l]=s.map(e,n);s.g.fillStyle=r,s.g.font=`900 ${i}px Arial, sans-serif`,s.g.textAlign="center",s.g.textBaseline="middle",o&&(s.g.lineWidth=o,s.g.strokeStyle="#fff",s.g.lineJoin="round",s.g.strokeText(t,a,l)),s.g.fillText(t,a,l)}function ni(s,t,e){let n=s.side,i=s.top,r=s.front,o=s.rear,a=Mn,l=-2.6,c=2.8,h=(v,m,_,d)=>{let[x,y]=i.map(m,0);i.g.save(),i.g.translate(x,y),i.g.rotate(Math.PI/2),i.g.scale(1,-1),i.g.fillStyle=d,i.g.font=`900 ${_}px Arial, sans-serif`,i.g.textAlign="center",i.g.textBaseline="middle",i.g.fillText(v,0,0),i.g.restore()},u=(v,m,_)=>{i.fill([[l,v],[c,v],[c,m],[l,m]],_),[r,o].forEach(d=>d.fill([[v,0],[m,0],[m,2],[v,2]],_))},[f,p]=e.rad||[.2,.11],g=e.rb||.3;if(t==="racing"){for(let _ of[-f,f])u(_-p,_+p,"#f6f7f9");if(e.utanText)return;let[v,m]=n.map(e.tx,e.ty);n.g.fillStyle="#f6f7f9",n.g.beginPath(),n.g.arc(v,m,e.px*.66,0,7),n.g.fill(),a(n,"7",e.tx,e.ty-.005,e.px,"#14161a")}if(t==="flammor"){let[v,m,_,d]=e.fl,x=b=>b.map((S,M)=>M%2?S*_+d:S*v+m),y=(b,S,M)=>{let T=n.g.createLinearGradient(n.map(2.3,0)[0],0,n.map(-.9,0)[0],0);T.addColorStop(0,S),T.addColorStop(1,M),n.g.fillStyle=T;let R=[[2.4,.16+b],[2.4,.75-b]];[[1.7,.74,.72,.7],[1.2,.62,.95,.6],[.6,.6,-.05,.66],[.6,.54,.55,.49],[.2,.5,-.62,.5],[.2,.42,.42,.39],[.1,.34,-.35,.3],[.6,.26,1,.19]].forEach(P=>R.push([P[0],P[1]-b*.5,P[2]+b*2.4,P[3]])),n.path(R.map(x))(n.g),n.g.fill()};y(0,"#ff7a00","#e01800"),y(.035,"#ffb800","#ff6a00");for(let b of[-1,1]){let S=(M,T)=>i.fill([[2.65,b*(.1+M)],[2.65,b],[1.5,b*.9,.95+M*3,b*.78],[1.5,b*.74,1.65,b*.66],[1.2+M*2,b*.6,.75+M*5,b*.48],[1.5,b*.46,1.75,b*.36],[1.5,b*.28,1.2+M*3,b*(.16+M)],[1.9,b*(.14+M),2.65,b*(.1+M)]].map(R=>R.map((P,N)=>N%2?P:P+(e.hfl||0))),T);S(0,"#f04800"),S(.035,"#ffa800")}r.fill([[-1,0],[-.1,0],[-.1,2],[-1,2]],"#ffa800"),r.fill([[1,0],[.1,0],[.1,2],[1,2]],"#ffa800")}if(t==="polis"){for(let v=0;v<17;v++)for(let m=0;m<2;m++){let _=e.tx+(v-8.5)*.28,d=e.by+m*.1;n.fill([[_,d],[_+.28,d],[_+.28,d+.1],[_,d+.1]],(v+m)%2?"#1553b8":"#ffdf1c")}e.utanText||a(n,"POLIS",e.tx,e.tty||e.ty-.055,e.px,"#0d3f96",8),h("POLIS",e.hx,e.opx||92,"#0d3f96")}if(t==="taxi"){for(let v=0;v<48;v++)for(let m=0;m<2;m++){let _=e.tx+(v-24)*.1,d=e.by+.03+m*.05;(v+m)%2&&n.fill([[_,d],[_+.1,d],[_+.1,d+.05],[_,d+.05]],"#15171b")}e.utanText||a(n,"TAXI",e.tx,e.tty||e.ty-.05,e.px*1.04,"#15171b",8),h("TAXI",e.hx,e.opx||100,"#15171b")}if(t==="rand"){let v=e.by-.1;n.fill([[l,v],[c,v],[c,v+.17],[l,v+.17]],"#f6f7f9"),n.fill([[l,v+.04],[c,v+.04],[c,v+.075],[l,v+.075]],"#17191d"),u(-g,g,"#f6f7f9");for(let m of[-g*1.2,g*1.2])i.fill([[l,m-.022],[c,m-.022],[c,m+.022],[l,m+.022]],"#17191d")}}var ii={el:["EL","#12a3a0"],v6:["V6","#e06c10"],v8:["V8","#d3201c"],v12:["V12","#7a35c8"],diesel:["D","#39424d"],r6:["R6","#d3201c"]};function Vx(s,t){let e=s.side,n=s.top,i=s.front,r=s.rear,o="#070b10",a="rgba(0,0,0,.92)",l=Mn;ni(s,t.livery,{tx:.1,ty:.47,px:96,by:.53,hx:1.45,fl:[1,0,1,0]});let c=[[.86,.815],[.62,1,.22,1.085],[-.1,1.115,-.42,1.085],[-.5,.92,-.5,.835],[.2,.8,.86,.815]],h=[[-.56,.84],[-.555,.95,-.5,1.07],[-.85,1.02,-1.18,.925],[-1,.855,-.56,.84]];e.fill(c,o,Fe),e.fill(h,o,Wt),[c,h].forEach(d=>e.line(d,"#050607",.022,It,!0)),e.line([[-.53,.83],[-.535,.95,-.47,1.09]],"#050607",.055,It),e.line([[.93,.8],[.99,.55,.86,.25],[.8,.2,.7,.195],[-.42,.195],[-.6,.3,-.6,.52],[-.58,.72,-.5,.83]],a,.011,ce),e.line([[-.42,.7],[-.24,.705]],"rgba(0,0,0,.75)",.03,It),e.line([[-.415,.703],[-.245,.708]],"#c9ced4",.01),e.fill([[-.6,.74],[-.7,.56,-.7,.3],[-.92,.3],[-.98,.52,-.9,.7],[-.76,.78,-.6,.74]],"#030404",It),e.line([[-.6,.74],[-.7,.56,-.7,.3]],"rgba(255,255,255,.35)",.006),e.line([[-1.92,.5],[-2.3,.51]],a,.009,ce);{let[d,x]=ii[t.engine],[y,b]=e.map(-1.96,.6);e.g.fillStyle="#f4f6f8",e.g.beginPath(),e.g.roundRect(y-44,b-17,88,34,9),e.g.fill(),l(e,d,-1.96,.598,30,x),l(r,d,0,.6,1,x)}let u=t.head,f=d=>[[1.88,d*.74],[1.7,d*.8,1.55,d*.8],[1.7,d*.66,1.98,d*.56],[2.12,d*.54,2.16,d*.6],[2.04,d*.7,1.88,d*.74]],p=["rund","dubbel","pop"].includes(u);p||(e.fill([[1.8,.555],[1.98,.52,2.13,.425],[2.02,.43,1.84,.5]],"#06080a",Wt),e.line([[1.86,.515],[1.98,.487,2.09,.437]],u==="ogon"?"#fff0c0":"#ffffff",.012,Et));for(let d of[-1,1]){if(u==="pop"&&n.line([[1.6,d*.42],[1.6,d*.75],[1.84,d*.75],[1.84,d*.42]],a,.009,ce,!0),p||n.fill(u==="ogon"?[[1.9,d*.78],[1.7,d*.83,1.5,d*.8],[1.66,d*.56,1.94,d*.42],[2.12,d*.46,2.17,d*.6],[2.06,d*.74,1.9,d*.78]]:f(d),"#06080a",Wt),u==="ogon"&&(n.fill([[1.88,d*.745],[1.74,d*.79,1.58,d*.785],[1.76,d*.68,2.1,d*.6],[2.02,d*.72,1.88,d*.745]],"#fff2cc",Et),n.line([[1.54,d*.77],[1.72,d*.585,1.98,d*.46]],"#ff9a20",.01,Et)),u==="smal"&&n.line([[1.62,d*.775],[1.8,d*.7,2.1,d*.585]],"#ffffff",.017,Et),u==="matris"){n.line([[1.6,d*.782],[1.78,d*.735,1.94,d*.715]],"#dcecff",.008,Et);for(let x=0;x<6;x++)for(let y=0;y<2;y++){let b=1.74+x*.058,S=d*(.715-x*.021-y*.042);n.fill([[b,S-.013],[b+.034,S-.013],[b+.034,S+.013],[b,S+.013]],"#f4faff",Et)}}if(u==="smal"){let[x,y]=n.map(1.93,d*.655);[0,1].forEach(b=>{let S=x-b*44,M=y-d*b*14;n.g.fillStyle="#39424c",n.g.beginPath(),n.g.arc(S,M,17,0,7),n.g.fill(),n.g.fillStyle="#eef6ff",n.k.fillStyle=Et,[n.g,n.k].forEach(T=>{T.beginPath(),T.arc(S,M,10,0,7),T.fill()})})}}let g=[[1.1,-.63],[1.2,0,1.1,.63],[.7,.6,.3,.5],[.36,0,.3,-.5],[.7,-.6,1.1,-.63]];if(n.fill(g,o,Fe),n.line(g,"#050607",.022,It,!0),t.sp_tak==="glas"){let d=[[.24,-.45],[.29,0,.24,.45],[-.45,.43],[-.45,-.43]];n.fill(d,o,Fe),n.line(d,"#050607",.022,It,!0)}n.fill([[-.7,-.41],[-.7,.41],[-1.62,.3],[-1.7,0,-1.62,-.3]],"#050709",Wt);for(let d=0;d<5;d++){let x=-.86-d*.155,y=.385-d*.018;n.fill([[x,-y],[x+.035,0,x,y],[x-.07,y-.01],[x-.035,0,x-.07,-y+.01]],"#16181c",It),n.line([[x,-y],[x+.035,0,x,y]],"rgba(255,255,255,.28)",.006)}for(let d of[-1,1])n.line([[1.22,d*.66],[1.55,d*.6,1.86,d*.43],[1.95,d*.3,1.99,0]],a,.01,ce),n.line([[-1,d*.74],[-1.6,d*.72,-1.98,d*.66]],a,.01,ce);n.line([[-1.98,-.66],[-2.02,0,-1.98,.66]],a,.01,ce),i.fill([[-.34,.235],[.34,.235],[.4,.35],[-.4,.35]],"#040506",It);for(let d=0;d<4;d++)i.line([[-.37,.257+d*.026],[.37,.257+d*.026]],"#2a2f36",.006);i.line([[-.4,.358],[.4,.358]],"#c9ced4",.007);for(let d of[-1,1])i.fill([[d*.44,.21],[d*.58,.23],[d*.6,.32],[d*.48,.345]],"#040506",It);let v=t.tail,m="#ff1a14",_=(d,x,y)=>{let[b,S]=r.map(d,x);[[y,"#ff1a14",Et],[y*.62,"#2a0305",Wt],[y*.3,"#ff1a14",Et]].forEach(([M,T,R])=>{r.g.fillStyle=T,r.k.fillStyle=R,[r.g,r.k].forEach(P=>{P.beginPath(),P.arc(b,S,M,0,7),P.fill()})})};if(v==="stav"||v==="list"){if(r.fill([[-.9,.67],[.9,.67],[.88,.79],[-.88,.79]],"#120204",Wt),v==="stav")r.line([[-.84,.73],[.84,.73]],m,.026,Et);else for(let d of[-1,1])r.line([[d*.84,.75],[d*.36,.75]],m,.02,Et),r.line([[d*.84,.712],[d*.52,.712]],m,.014,Et);e.fill([[-2.3,.76],[-1.93,.765],[-1.9,.72],[-2.3,.69]],"#2a0305",Wt),e.line([[-2.3,.73],[-1.95,.742]],m,.016,Et)}if(v==="cirklar"){r.fill([[-.86,.655],[.86,.655],[.86,.8],[-.86,.8]],"#07080a",Wt);for(let d of[-1,1])_(d*.72,.727,32),_(d*.52,.727,32)}if(v==="rund")for(let d of[-1,1])_(d*.66,.725,44);if(v==="trekant")for(let d of[-1,1])r.fill([[d*.88,.64],[d*.88,.81],[d*.42,.8]],"#1a0304",Wt),r.line([[d*.84,.675],[d*.84,.785],[d*.53,.782]],m,.024,Et,!0);r.fill([[-.8,.24],[.8,.24],[.74,.5],[.5,.53,.42,.53],[-.42,.53],[-.5,.53,-.74,.5]],"#0a0b0d",It),r.fill([[-.26,.555],[.26,.555],[.26,.645],[-.26,.645]],"#f3f5f7"),l(r,"BUS 777",0,.6,38,"#15171b")}An.VY={hel:[.62,.14,[0,.56,0],9],head:[.95,.16,[1.85,.52,.3],4.2],tail:[-2.15,.14,[-2.1,.66,.1],4.9],hood:[1,.42,[1.35,.66,0],4.7],roof:[.72,.2,[-.05,1.05,0],5.2],wing:[-2.45,.2,[-1.8,1,0],5.6],wheels:[.2,.05,[1.34,.36,.8],2.6],sp_tak:[.75,.3,[-.1,.92,0],6.4],sp_dorr:[.55,.12,[.2,.86,0],9.2],sp_kjol:[.7,.06,[.6,.32,.5],7.2]};An.LUCKVY={dorr:[.55,.16],motor:[-2.35,.42],bak:[.95,.4]};An.kon=[2.42,.52,.6];var Hx=[-1.4,1.4],Wx=[.4,.4],Xx=[.47,.47],qx=-2.55,Yx=2.75,Zx=2,$x=1.1,Jx=[-2.2,-2,-1.4,-.7,0,.7,1.4,1.9,2.16,2.28],D0={y0:[.42,.36,.31,.29,.29,.29,.31,.33,.37,.42],z0:[.72,.76,.76,.78,.78,.78,.76,.76,.72,.66],y1:[.48,.43,.4,.37,.37,.37,.4,.42,.45,.48],z1:[.86,.915,.945,.925,.925,.925,.945,.925,.87,.79],y2:[.74,.74,.74,.72,.72,.72,.74,.72,.72,.72],z2:[.895,.95,.985,.955,.95,.955,.985,.955,.9,.82],y3:[1.09,1.09,1.085,1.075,1.07,1.065,1.06,1.03,.99,.95],z3:[.9,.955,.985,.975,.97,.97,.98,.945,.885,.8],y4:[1.15,1.155,1.15,1.145,1.14,1.135,1.13,1.1,1.055,1.01],z4:[.86,.915,.945,.94,.935,.93,.925,.885,.82,.74],y5:[1.17,1.175,1.17,1.165,1.16,1.155,1.145,1.115,1.07,1.02],z5:[.6,.62,.64,.64,.64,.64,.62,.6,.56,.5],y6:[1.18,1.185,1.18,1.175,1.17,1.175,1.17,1.14,1.09,1.035]},Je={};for(let s in D0)Je[s]=Le(Jx,D0[s]);var Tu=s=>un([[Je.y0(s),0],[Je.y0(s),Je.z0(s)*.6],[Je.y0(s),Je.z0(s)],[Je.y1(s),Je.z1(s)],[Je.y2(s),Je.z2(s)],[Je.y3(s)-.1,Je.z3(s)-.004],[Je.y3(s),Je.z3(s)+.008],[Je.y3(s)+.012,Je.z3(s)],[Je.y4(s),Je.z4(s)],[Je.y4(s)+.006,Je.z4(s)-.05],[Je.y5(s),Je.z5(s)],[Je.y6(s),Je.z5(s)*.45],[Je.y6(s),0]],76),Kx=(s,t)=>Qn(Tu(s),t),U0=(s,t)=>ti(Tu(s),t),Ke=(s,t,e,n,i,r,o,a,l)=>{let c=n<.6?1-o*(n/.6)**2.4:(1-o)*(1-(n-.6)/.4),h=r*(n<.6?Math.sin(n/.6*Math.PI/2):1);return s.map(u=>{let f=i+(u[0]-i)*c,p=u[1]*c;return[f,p,t+e*(h+a*Math.min(1,n*1.7)*(1-Math.min(1,(p/.8)**2)))+l*(f-i)*Math.min(1,n*1.7)]})},Sn=(s,t,e,n,i,r,o,a)=>{let l=[];if(r)for(let c=0;c<n;c++)l.push(-100-c);for(let c=0;c<=e;c++)l.push(s+(t-s)*c/e);if(o)for(let c=0;c<n;c++)l.push(100+c);return ui(l,c=>Math.abs(c)<50?i(c):c<0?r(i(s),1-(-c-100)/n):o(i(t),(c-99)/n),a)},jx=()=>Sn(-2.2,2.28,170,14,Tu,(s,t)=>Ke(s,-2.2,-1,t,.76,.055,.1,.02,.015),(s,t)=>Ke(s,2.28,1,t,.7,.085,.13,.055,-.05),76),wu=[-2.17,-1.95,-1.4,-.6,.1,.36,.62,.95,1.24],Qx=Le(wu,[1.72,1.765,1.8,1.815,1.795,1.755,1.62,1.37,1.13]),N0=Le(wu,[.83,.87,.9,.905,.9,.9,.885,.86,.82]),tv=Le(wu,[.68,.715,.735,.745,.735,.73,.72,.72,.72]),ev=s=>{let t=U0(s,Math.min(N0(s),.9))-.05,e=Qx(s),n=N0(s),i=tv(s),r=Math.max(.02,e-t);return un([[t,n+.015],[t+r*.2,n],[t+r*.5,n-(n-i)*.36],[t+r*.8,i+.05],[e-.06,i+.012],[e-.018,i-.05],[e-.003,i*.72],[e,i*.35],[e,0]],52)},nv=()=>Sn(-2.17,1.24,130,12,ev,(s,t)=>Ke(s,-2.17,-1,t,1.13,.088,.07,.02,.13),null,52),iv={namn:"suv",WX:Hx,WR:Wx,ARCH:Xx,X0:qx,X1:Yx,Y1:Zx,Z1:$x,DORR:null,huvPa:"motor",spegelPa:1,luckor:[{g:"dorr",typ:"sida",z:.715,p:[[1,.52],[1.035,.8],[1.03,1.17],[.8,1.46],[.47,1.69],[.14,1.735],[-.325,1.735],[-.325,.47],[.88,.47]],nav:[1.02,.8,.92],vrid:(s,t,e)=>s.rotation.set(0,e*1.05*t,0)},{g:"dorr",typ:"sida",z:.715,p:[[-.326,1.735],[-.326,.47],[-.86,.47],[-.96,.6],[-1.09,.92],[-1.235,1],[-1.235,1.73]],nav:[-.33,.8,.95],vrid:(s,t,e)=>s.rotation.set(0,e*.95*t,0)},{g:"motor",typ:"topp",lim:.97,p:[[1.335,-.1],[1.335,.8],[1.75,.795],[2.05,.72],[2.2,.62],[2.255,.35],[2.262,-.1]],nav:[1.335,1.165,0],vrid:(s,t)=>s.rotation.set(0,0,1*t)},{g:"bak",typ:"bak",lim:-2.12,p:[[-.1,.68],[.71,.68],[.71,1.16],[.68,1.45],[.6,1.7],[-.1,1.7]],nav:[-2.16,1.71,0],vrid:(s,t)=>s.rotation.set(0,0,-1.55*t)}],txt:[.3,.74,.5,.18],emb:[-2,.92,.12,.045],hyttBak:-2.172,fram:2.284,bak:-2.204,botten:.4,ler:1,kantY:.33,kupe:"if(vP.x < .98 && vP.x > -2.08 && abs(vP.z) < .82 && n.y > .3 && vP.y > .98) discard;",topY:U0,sideZ:Kx,bodyGeo:jx,cabGeo:nv};var Yn=class extends An{get F(){return iv}get metall(){return .12}arken(t,e){sv(t,e)}fixed(){let t=this.body,e=$({color:"#191b1f",roughness:.62,clearcoat:.15});for(let i of[-1,1]){let r=I(.1,.15,.21,.05,this.lack);r.rotation.y=i*.16;let o=I(.012,.12,.18,.02,D.krom);o.rotation.y=i*.16,this.pa("dorr",i).add(w(r,.93,1.275,i*1.03),w(o,.874,1.275,i*1.03),wt([A(.98,1.18,i*.87),A(.96,1.2,i*.93),A(.94,1.23,i*.98)],.024,D.svart,10)),t.add(wt([A(-1.92,1.775,i*.69),A(-1.84,1.855,i*.69),A(-1.6,1.868,i*.695),A(-.6,1.882,i*.7),A(-.05,1.872,i*.695),A(.12,1.85,i*.69),A(.2,1.782,i*.685)],.021,D.alu,60));for(let a of[-1.2,-.55])t.add(w(I(.09,.09,.035,.015,D.svart),a,1.835,i*.7));t.add(w(I(1.72,.055,.14,.02,e),0,.345,i*.95));for(let a=0;a<9;a++)t.add(w(I(.1,.008,.09,.003,D.alu),-.72+a*.18,.375,i*.965))}t.add(w(I(.1,.13,1,.04,D.alu),2.36,.455,0),w(I(.08,.12,1,.04,D.alu),-2.25,.46,0));for(let i of[-.45,.45]){let r=new k(new Jt(.045,.013,8,24),$({color:"#d3201c",roughness:.3,clearcoat:1}));r.rotation.y=Math.PI/2-.4,t.add(w(r,2.46,.56,i))}let n=new k(new In(.035,.11,4),D.svart);n.scale.set(1.9,1,.5),t.add(w(n,-1.86,1.81,0))}hjulhus(t){super.hjulhus(t);let{WX:e,WR:n,sideZ:i,kantY:r}=this.F,o=this.F.flareTopp||1.06,a=this.breddM||(this.breddM=$({color:"#191b1f",roughness:.6,clearcoat:.15,side:Ee}));e.forEach((l,c)=>{for(let h of[-1,1]){let u=[],f=[];for(let v=0;v<=56;v++){let m=-.36+(Math.PI+.72)*v/56,_=Math.cos(m),d=Math.sin(m);if([[t[c]-.004,-.03],[t[c]-.002,.03],[t[c]+.016,.044],[t[c]+.06,.04],[t[c]+.085,.022],[t[c]+.09,-.012]].forEach(([x,y])=>{let b=l+_*x,S=Math.max(r+.005,n[c]+d*x);u.push(b,S,h*(i(b,Math.min(o,S))+y))}),v)for(let x=0;x<5;x++){let y=v*6+x,b=y-6;f.push(b,y,b+1,b+1,y,y+1)}}let g=new Ae;g.setAttribute("position",new $t(u,3)),g.setIndex(f),g.computeVertexNormals(),this.arch.add(new k(g,a))}})}get motP(){return[1.76,.56,0,.88]}utrymmen(){let t=this.rum.motor,e=this.rum.bak,n=$({color:"#15171b",roughness:.85}),i=this.F.pick?.07:0,r=1.77+i;t.add(w(I(.96,.02,1.5,.01,n),r,.52+i,0),w(I(.03,.6,1.56,.01,n),1.3+i*2,.82+i,0),w(I(.05,.4,1.1,.015,D.svart),2.21+i*.5,.76+i,0));for(let c=0;c<7;c++)t.add(w(I(.008,.36,.012,.003,D.alu),2.18+i*.5,.76+i,-.45+c*.15));for(let c of[-1,1])t.add(w(I(.94,.03,.2,.012,n),r,.93+i,c*.7));if(t.add(w(I(.26,.2,.17,.02,$({color:"#20242a",roughness:.5})),1.5+i,1.02+i*.8,.62),w(I(.265,.03,.175,.01,$({color:"#e8473c",roughness:.4})),1.5+i,1.115+i*.8,.62),w(I(.18,.16,.16,.04,$({color:"#e9eef0",roughness:.3,transparent:!1})),1.52+i,1.01+i*.8,-.62),w(new k(new Ut(.035,.035,.03,20),$({color:"#2f6fd6",roughness:.4})),1.52+i,1.1+i*.8,-.62),w(new k(new Ut(.03,.03,.03,20),$({color:"#f5c02e",roughness:.4})),1.95+i,1+i*.8,.6),wt([A(2.17,1+i*.6,.3),A(2.05,1.05+i*.6,.32),A(1.98,.98+i,.2)],.025,D.gummi,16)),i)return;e.add(w(I(.62,.02,1.4,.01,n),-1.8,.665,0)),this.packning(e,[[-1.74,.83,-.38,.34,.3,.52,"#7a4a28"],[-1.72,.78,.22,.3,.2,.46,"#2f5fae"],[-1.72,.95,.22,.24,.13,.34,"#43a55a"]]);let o=$({color:"#f4f6f8",roughness:.5}),a=$({color:"#17191d",roughness:.6}),l=ne(.115,o,28,18);e.add(w(l,-2,.79,.56));for(let c=0;c<9;c++){let h=c*2.4,u=1-c/4.2,f=Math.sqrt(Math.max(0,1-u*u)),p=ne(.034,a,10,8);e.add(w(p,-2+Math.cos(h)*f*.092,.79+u*.092,.56+Math.sin(h)*f*.092))}}inside(){let t=this.inre=new tt,e=$({color:"#15171b",roughness:.8}),n=$({color:"#3a3027",roughness:.55,clearcoat:.2}),i=$({color:"#5a4a3b",roughness:.55});this.body.add(t),t.add(w(I(3.1,.05,1.56,.02,e),-.52,.52,0),w(I(.4,.3,1.56,.1,e),.98,1.06,0),w(I(1,.16,.22,.05,e),.25,.74,0),w(I(.05,.13,.22,.02,$({color:"#101a2a",roughness:.1,emissive:"#1c4f8a",emissiveIntensity:.5})),.775,1.13,0));let r=(f,p,g)=>{let v=new tt,m=I(.16,.6,g,.07,n),_=I(.1,.15,Math.min(g,.26),.05,n),d=I(.1,.46,g*.7,.04,i);m.rotation.z=d.rotation.z=.16,_.rotation.z=.12,v.add(w(I(.52,.15,g,.06,n),.04,.8,0),w(m,-.25,1.1,0),w(_,-.33,1.47,0),w(d,-.17,1.09,0)),v.position.set(f,0,p),t.add(v)};for(let f of[-.38,.38])r(.22,f,.46);for(let f of[-.46,0,.46])r(-.78,f,.42);let o=new tt,a=new k(new Jt(.16,.018,10,32),D.svart);a.rotation.y=Math.PI/2,o.add(a,I(.03,.06,.3,.01,D.svart)),o.rotation.z=-.42,t.add(w(o,.7,1.17,-.38)),Bt(t);let l=this.forare=new tt,c=bi("#e6b48c","#3a2418","#3f8f5a",!1),h=bi("#f0c8a0","#d9a13a","#e8473c",!1,!1),u=bi("#c98a5e","#1c1614","#f5c02e",!1,!1);c.position.set(.24,.64,-.38),h.scale.setScalar(.84),h.position.set(-.76,.74,.46),u.scale.setScalar(.84),u.position.set(-.76,.72,-.46),l.add(c,h,u),t.add(l)}lampplats(){let t=[];for(let e of[-1,1])t.push(["ind",.12,.03,[3.2,.7,e*.66],[-1,0,0],.5,"#ff9a20"],["ind",.1,.045,[-3.2,.93,e*.77],[1,0,0],.5,"#ff9a20"],["rev",.1,.04,[-3.2,.865,e*.77],[1,0,0],.55,"#ffffff"],["dimF",.1,.055,[3.2,.54,e*.6],[-1,0,0],.6,"#fff0b0"]);return t.push(["dimR",.16,.035,[-3.2,.57,-.45],[1,0,0],.6,"#ff2a18"]),t}get spegelBlink(){return[.985,1.275,1.07]}get skenF(){return[2.52,.87,.6]}get skenB(){return[-2.36,1.02,.74]}takPlats(t){return t==="box"?[-.85,1.86]:[.08,1.803]}vinge(t){if(t==="lapp"){let e=_n(1.42,.34,.04,this.lack,.06,.03);e.rotation.z=.02,this.parts.add(w(e,-2.16,1.765,0));return}super.vinge(t,.02,.885)}huv(t){t!=="standard"&&super.huv(t,.28,.475,.07)}egna(t,e,n){n("kjol",[t.sp_last,t.sp_bak,t.sp_front,t.sp_snorkel,t.roof==="box",t.head==="offroad",t.color],()=>{let i=this.kjol;i.clear(),this.last(t,i);let r=this.resG||(this.resG=new tt);r.parent||this.pa("bak").parent.add(r),r.clear(),this.reserv(t.sp_bak,r),Bt(r),this.front(t.sp_front,i),t.sp_snorkel==="ja"&&this.snorkel(i),Bt(i)})}last(t,e){if(t.sp_last!=="ingen")for(let i of[-1.45,-.35])e.add(w(I(.07,.035,1.52,.012,D.alu),i,1.89,0));if(t.sp_last==="box"){let i=new Ue(1,56,32),r=i.attributes.position,o=(c,h)=>Math.sign(c)*Math.abs(c)**h;for(let c=0;c<r.count;c++)r.setXYZ(c,o(r.getX(c),.5)*(r.getX(c)>0?.98:.88),o(r.getY(c),.65)*.19*(1-Math.max(0,r.getX(c))*.4),o(r.getZ(c),.42)*(t.roof==="box"?.3:.43));i.computeVertexNormals();let a=t.roof==="box"?-.38:0,l=t.roof==="box"?.31:.44;e.add(w(new k(i,$({color:"#1a1d22",roughness:.22,metalness:.25,clearcoat:1})),-.9,1.89+.215,a)),e.add(wt([A(-1.77,1.89+.19,a+l*.7),A(-1.4,1.89+.19,a+l),A(-.6,1.89+.19,a+l),A(-.1,1.89+.175,a+l*.82),A(.05,1.89+.165,a)],.009,D.alu,50));for(let c of[-1.35,-.55])e.add(w(I(.09,.05,.02,.008,D.krom),c,1.89+.17,a+l+.005))}t.sp_last==="cyklar"&&[["#f0720c",.36],["#0fa3a3",-.36]].forEach(([i,r],o)=>{let a=this.cykel(i);a.position.set(o?-.95:-.85,1.89+.02,r),o&&(a.rotation.y=Math.PI),e.add(a)})}cykel(t){let e=new tt,n=$({color:t,roughness:.25,metalness:.3,clearcoat:1}),i=.315,r=D.svart,o=A(-.5,i,0),a=A(.52,i,0),l=A(-.06,.29,0),c=A(-.2,.8,0),h=A(.33,.82,0),u=(p,g,v,m)=>{let _=p.distanceTo(g),d=new k(new Ut(v,v,_,10),m);d.position.copy(p).add(g).multiplyScalar(.5),d.quaternion.setFromUnitVectors(A(0,1,0),g.clone().sub(p).normalize()),e.add(d)};for(let p of[o,a]){let g=new k(new Jt(i-.02,.024,10,40),D.gummi),v=new k(new Jt(i-.045,.009,6,40),D.alu);e.add(w(g,p.x,p.y,0),w(v,p.x,p.y,0));for(let _=0;_<9;_++){let d=_/9*Math.PI;u(A(p.x+Math.cos(d)*(i-.05),p.y+Math.sin(d)*(i-.05),0),A(p.x-Math.cos(d)*(i-.05),p.y-Math.sin(d)*(i-.05),0),.0025,D.alu)}let m=new k(new Ut(.022,.022,.09,12),D.alu);m.rotation.x=Math.PI/2,e.add(w(m,p.x,p.y,0))}u(l,c,.018,n),u(l,A(.36,.7,0),.022,n),u(A(-.18,.73,0),h,.02,n);for(let p of[-.035,.035])u(A(-.5,i,p),A(-.05,.29,p*.5),.01,n),u(A(-.5,i,p),A(-.17,.72,p*.4),.009,n),u(A(.52,i,p),A(.36,.68,p),.013,r);u(A(.38,.66,0),A(.31,.92,0),.016,r),u(A(.31,.91,-.26),A(.31,.91,.26),.012,r),e.add(w(I(.24,.04,.1,.02,r),-.22,.83,0));let f=new k(new Jt(.075,.012,8,28),r);return e.add(w(f,-.06,.29,.045)),u(A(-.06,.29,.06),A(.06,.18,.06),.01,r),u(A(-.06,.29,-.06),A(-.18,.4,-.06),.01,r),e}reserv(t,e){if(t==="ingen"||!t)return;let n=-2.42,i=.98,r=new tt;if(e.add(w(I(.16,.3,.3,.04,D.svart),-2.3,i,0)),t==="hjul")r.add(gs("terrang",.37,.24,"#9aa3ad",D.svart));else{r.add(ke([[0,.135],[.26,.13],[.345,.1],[.375,.05],[.385,-.1]].reverse(),this.lack,64));let o=ke([[.24,.134],[.255,.138],[.27,.1315]].reverse(),D.krom,64);r.add(o,ke([[.365,-.12],[.372,-.02]].reverse(),D.gummi,48))}r.position.set(n,i,0),r.rotation.y=-Math.PI/2,e.add(r)}front(t,e){if(t==="ingen"||!t)return;let n=D.svart,i=2.56;for(let r of[-1,1])e.add(wt([A(2.36,.52,r*.3),A(i,.56,r*.32),A(i+.02,.85,r*.33),A(i-.01,1.04,r*.32),A(i-.02,1.075,r*.25),A(i-.02,1.08,0)],.032,n,40),wt([A(i+.01,.6,r*.32),A(i-.01,.62,r*.6),A(i-.08,.74,r*.82),A(i-.13,.92,r*.8),A(i-.06,.985,r*.58),A(i,.95,r*.33)],.022,n,40));if(e.add(wt([A(i+.015,.74,-.33),A(i+.03,.74,0),A(i+.015,.74,.33)],.024,n,12)),e.add(me([[i-.03,.4],[i+.02,.42],[i+.04,.58],[i,.62],[i-.05,.6]],0,.84,D.alu,.008)),t==="vinsch"){let r=new k(new Ut(.062,.062,.34,24),$({color:"#3a3027",roughness:.7}));r.rotation.x=Math.PI/2,e.add(w(I(.16,.15,.62,.03,n),i+.02,.655,0),w(r,i+.085,.665,0));for(let a=0;a<11;a++){let l=new k(new Jt(.064,.01,6,24),D.alu);e.add(w(l,i+.085,.665,-.14+a*.028))}for(let a of[-.24,.24])e.add(w(ke([[0,.03],[.07,.03],[.078,.015],[.078,-.05]].reverse(),$({color:"#d3201c",roughness:.3,clearcoat:1}),28),i+.085,.665,a));e.add(wt([A(i+.14,.64,.02),A(i+.16,.56,.02),A(i+.15,.52,.02)],.009,D.alu,10));let o=new k(new Jt(.036,.012,8,24,4.6),$({color:"#d3201c",roughness:.3,clearcoat:1}));o.rotation.z=2.4,e.add(w(o,i+.15,.475,.02))}}snorkel(t){let e=$({color:"#1c1f24",roughness:.5,clearcoat:.3}),n=.975;t.add(wt([A(1.3,1.02,n-.02),A(1.28,1.13,n-.01),A(1.2,1.2,n-.03),A(1.02,1.36,.915),A(.62,1.68,.845),A(.45,1.82,.825),A(.42,1.95,.82)],.038,e,60)),t.add(w(I(.2,.12,.05,.03,e),1.31,1.02,n-.01));let i=I(.19,.15,.13,.04,e);t.add(w(i,.455,2.01,.82));for(let r=0;r<4;r++)t.add(w(I(.012,.012,.1,.004,D.alu),.555,1.965+r*.03,.82));for(let[r,o,a]of[[1.02,1.36,.915],[.62,1.68,.845]])t.add(w(I(.06,.035,.09,.01,D.alu),r,o,a-.02))}lyktor(t,e){let n=this.framl;this.lyktM=this.xM=null;let i=()=>new le({color:"#e9eef2",roughness:.12,metalness:.1,clearcoat:1,emissive:"#fff4d8",emissiveIntensity:.05}),r=(o,a,l,c,h,u)=>{let f=new tt,p=new k(new Jt(c,c*.13,12,44),u?D.svart:D.krom),g=ne(1,h,32,18),v=new k(new Ut(c*1.06,c*.8,c*1.1,36),D.svart);g.scale.set(c*.95,c*.95,c*.34),v.rotation.x=Math.PI/2,v.position.z=-c*.55,f.add(p,g,v),f.position.set(o,a,l),f.rotation.y=Math.PI/2,n.add(f)};if(t==="rund"){this.lyktM=i();for(let o of[-1,1])r(this.hit([3.2,.87,o*.6],[-1,0,0]).x+.015,.87,o*.6,.125,this.lyktM)}if(t==="offroad"){let o=this.xM=i();n.add(wt([A(2.4,.66,-.52),A(2.5,.67,-.45),A(2.53,.67,0),A(2.5,.67,.45),A(2.4,.66,.52)],.018,D.svart,30));for(let a of[-.36,-.12,.12,.36])r(2.56,.755,a,.078,o,!0)}}};function sv(s,t){let e=s.side,n=s.top,i=s.front,r=s.rear,o="#070b10",a="rgba(0,0,0,.92)",l="#15171a",c=t.livery;ni(s,c,{tx:.3,ty:.74,tty:.74,px:96,by:.88,hx:1.72,hfl:.25,fl:[1,.18,1,.28]}),e.fill([[-2.55,0],[2.75,0],[2.75,.5],[2,.49],[1.8,.44],[-1.8,.44],[-2,.49],[-2.55,.5]],l,It),e.line([[-.92,.452],[.92,.452]],"rgba(255,255,255,.25)",.006);let h=[[1.13,1.19],[.8,1.5,.47,1.695],[.36,1.735,.12,1.74],[-1.93,1.715],[-2.1,1.69,-2.09,1.55],[-2.17,1.22],[-2,1.185],[1.13,1.19]];e.fill(h,"#07080a",Wt),e.line(h,"#050607",.03,It,!0),[[[.98,1.225],[.74,1.46,.44,1.655],[.34,1.695,.16,1.698],[-.27,1.7],[-.27,1.225]],[[-.38,1.225],[-.38,1.7],[-1.1,1.695],[-1.16,1.6,-1.18,1.225]],[[-1.29,1.225],[-1.27,1.6,-1.21,1.69],[-1.86,1.672],[-1.98,1.64,-2.03,1.24]]].forEach(d=>e.fill(d,o,Fe)),e.line([[-2.1,1.195],[1.08,1.195]],"#c9ced4",.012);let u=(d,x,y)=>e.line(y||[[d,1.18],[d,.5],[d-.04,.46,d-.1,.46],[x+.1,.46],[x+.03,.46,x,.55],[x,1.18]],a,.012,ce);e.line([[1.02,1.18],[1.04,.8,.92,.52],[.88,.46,.8,.46],[-.24,.46],[-.325,.46,-.325,.55],[-.325,1.18]],a,.012,ce),e.line([[-.325,.55],[-.325,.46,-.42,.46],[-.86,.46],[-.94,.56,-1,.72],[-1.1,.95,-1.23,1],[-1.235,1.18]],a,.012,ce);for(let d of[-.14,-1.06])e.line([[d-.06,1.02],[d+.13,1.022]],"rgba(0,0,0,.7)",.04,It),e.line([[d-.055,1.024],[d+.125,1.026]],"#c9ced4",.014);e.line([[1.86,1.03],[1.92,.8,1.9,.52]],a,.009,ce),e.line([[-1.92,1.1],[-1.95,.8,-1.93,.52]],a,.009,ce);{let[d,x]=ii[t.engine],[y,b]=e.map(-2,.92);e.g.fillStyle="#f4f6f8",e.g.beginPath(),e.g.roundRect(y-40,b-16,80,32,8),e.g.fill(),Mn(e,d,-2,.918,28,x)}let f=[[1.235,-.74],[1.3,0,1.235,.74],[.88,.73,.46,.655],[.5,0,.46,-.655],[.88,-.73,1.235,-.74]];n.fill(f,o,Fe),n.line(f,"#050607",.035,It,!0);{let d=[[.18,-.5],[.21,0,.18,.5],[-.55,.5],[-.55,-.5]];n.fill(d,o,Wt),n.line(d,"#050607",.02,It,!0)}for(let d of[-1,1])n.line([[1.34,d*.8],[1.75,d*.8,2.1,d*.7],[2.24,d*.6,2.27,0]],a,.012,ce),n.line([[1.4,d*.42],[1.8,d*.44,2.2,d*.38]],"rgba(0,0,0,.35)",.01),n.line([[-1.8,d*.28],[0,d*.3]],"rgba(0,0,0,.28)",.01);n.fill([[1.28,-.62],[1.33,0,1.28,.62],[1.36,.62],[1.41,0,1.36,-.62]],"#0a0b0d",It),i.fill([[-1.1,0],[1.1,0],[1.1,.6],[.62,.6],[.5,.66],[-.5,.66],[-.62,.6],[-1.1,.6]],l,It),i.fill([[-.86,.785],[.86,.785],[.86,.95],[-.86,.95]],"#0a0c0f",Wt),i.fill([[-.4,.48],[.4,.48],[.44,.6],[-.44,.6]],"#030405",It);for(let d=0;d<4;d++)i.line([[-.38,.5+d*.028],[.38,.5+d*.028]],"#2d323a",.008);for(let d of[-1,1])i.fill([[d*.5,.49],[d*.72,.5],[d*.72,.585],[d*.5,.585]],"#050607",It);let p=t.head,g="#ffffff";p!=="rund"&&i.line([[-.42,.868],[.42,.868]],"#eef6ff",.01,Et);for(let d of[-1,1]){let x=(y,b,S,M,T,R)=>i.fill([[d*y,S],[d*b,S],[d*b,M],[d*y,M]],T,R);if(p==="fyrkant"||p==="offroad"){x(.48,.84,.8,.94,"#1c2229",Wt),i.line([[d*.495,.812],[d*.745,.812],[d*.745,.928],[d*.495,.928]],g,.016,Et,!0);for(let y of[.565,.675]){let[b,S]=i.map(d*y,.87);[[30,"#4a545f",Wt],[20,g,Et]].forEach(([M,T,R])=>{i.g.fillStyle=T,i.k.fillStyle=R,[i.g,i.k].forEach(P=>{P.beginPath(),P.arc(b,S,M*.8,0,7),P.fill()})})}}if(p==="matris")for(let y=0;y<6;y++)for(let b=0;b<3;b++)x(.5+y*.042,.532+y*.042,.812+b*.042,.842+b*.042,g,Et);p==="smal"&&(i.line([[d*.46,.905],[d*.765,.925]],g,.022,Et),i.line([[d*.6,.835],[d*.755,.84]],g,.012,Et),i.line([[d*.765,.925],[d*.75,.81]],g,.014,Et))}p!=="rund"&&(e.fill([[2.19,.8],[2.4,.8],[2.4,.945],[2.16,.95]],"#0a0c0f",Wt),e.line([[2.2,.925],[2.4,.925]],g,.014,Et)),r.fill([[-1.1,0],[1.1,0],[1.1,.6],[.66,.6],[.58,.66],[-.58,.66],[-.66,.6],[-1.1,.6]],l,It);let v=[[-.66,1.24],[.66,1.24],[.68,1.26],[.58,1.64],[.5,1.67,.4,1.67],[-.4,1.67],[-.5,1.67,-.58,1.64],[-.68,1.26]];r.fill([[-.84,1.18],[.84,1.18],[.66,1.72],[-.66,1.72]],"#07080a",Wt),r.fill(v,o,Fe),r.line(v,"#050607",.02,It,!0),r.line([[-.7,1.16],[-.7,.68],[.7,.68],[.7,1.16]],a,.01,ce),r.fill([[-.17,.665],[.17,.665],[.17,.7],[-.17,.7]],"#c9ced4"),r.fill([[-.26,.74],[.26,.74],[.26,.84],[-.26,.84]],"#f3f5f7"),Mn(r,"BUS 717",0,.79,42,"#15171b"),r.line([[-.4,1.1],[.4,1.1]],"rgba(255,255,255,.0)",.01);let m="#ff1a14",_=t.tail;for(let d of[-1,1]){let x=(y,b,S,M,T,R)=>r.fill([[d*y,S],[d*b,S],[d*b,M],[d*y,M]],T,R);if(_!=="stav"&&x(.715,.95,.83,1.14,"#1a0304",Wt),_==="fyrkant"&&(r.line([[d*.735,.985],[d*.83,.985],[d*.83,1.115],[d*.735,1.115]],m,.02,Et,!0),x(.758,.808,1.02,1.08,m,Et)),_==="stack")for(let y=0;y<4;y++)x(.73,.835,.972+y*.042,1+y*.042,m,Et);_==="list"&&(r.line([[d*.82,1.12],[d*.82,.975]],m,.022,Et),r.line([[d*.82,1.12],[d*.74,1.12]],m,.018,Et),r.line([[d*.765,1.075],[d*.765,.975]],m,.012,Et))}if(_==="stav"){r.fill([[-.86,.98],[.86,.98],[.86,1.13],[-.86,1.13]],"#120204",Wt),r.line([[-.82,1.06],[.82,1.06]],m,.028,Et);for(let d of[-1,1])r.line([[d*.82,1.1],[d*.82,.9]],m,.02,Et)}e.fill([[-2.4,.86],[-2.14,.86],[-2.12,1.13],[-2.4,1.13]],"#1a0304",Wt),e.line([[-2.17,.98],[-2.16,1.11]],m,.016,Et)}Yn.VY={hel:[.62,.12,[0,.88,0],10.6],head:[1,.1,[2.1,.85,.25],4.6],tail:[-2.2,.1,[-2.1,.98,.1],5],hood:[.95,.36,[1.6,1.08,0],5],roof:[.72,.2,[-.35,1.68,0],6.6],wing:[-2.45,.16,[-1.7,1.72,0],6.6],wheels:[.2,.05,[1.4,.42,.85],2.9],sp_last:[.72,.22,[-.75,2,0],7.4],sp_bak:[-2.2,.14,[-2,.98,0],6],sp_front:[.95,.1,[2.2,.72,.1],5],sp_snorkel:[.55,.14,[.9,1.42,.5],6.2]};Yn.LUCKVY={dorr:[.55,.12],motor:[.95,.42],bak:[-2.25,.16]};Yn.kon=[2.62,.84,.6];var rv=[-1.5,1.5],ov=[.415,.415],av=[.49,.49],lv=-2.8,cv=2.8,hv=2,uv=1.12,fv=[-2.36,-2.1,-1.5,-.8,-.3,.2,.8,1.5,1.98,2.2,2.3],F0={y0:[.46,.42,.38,.37,.36,.36,.36,.38,.4,.43,.46],z0:[.74,.78,.78,.8,.8,.8,.8,.78,.76,.72,.68],y1:[.52,.5,.47,.44,.43,.43,.43,.47,.48,.5,.52],z1:[.9,.94,.96,.95,.945,.945,.945,.965,.94,.89,.82],y2:[.8,.8,.8,.79,.79,.79,.79,.8,.79,.78,.78],z2:[.935,.97,.995,.975,.965,.965,.97,1,.965,.915,.85],y3:[1.12,1.12,1.12,1.12,1.12,1.12,1.12,1.12,1.1,1.07,1.04],z3:[.935,.97,.985,.98,.975,.975,.98,.99,.95,.9,.84],y4:[1.215,1.215,1.215,1.215,1.215,1.215,1.215,1.21,1.175,1.14,1.11],z4:[.91,.945,.95,.95,.945,.94,.93,.92,.88,.835,.78],y5:[1.225,1.225,1.225,1.225,1.225,1.23,1.24,1.24,1.2,1.155,1.12],z5:[.6,.62,.64,.64,.64,.64,.64,.6,.58,.56,.5],y6:[1.225,1.225,1.225,1.225,1.23,1.245,1.265,1.265,1.225,1.175,1.135]},He={};for(let s in F0)He[s]=Le(fv,F0[s]);var Au=s=>un([[He.y0(s),0],[He.y0(s),He.z0(s)*.6],[He.y0(s),He.z0(s)],[He.y1(s),He.z1(s)],[He.y2(s),He.z2(s)],[He.y3(s)-.1,He.z3(s)-.002],[He.y3(s),He.z3(s)+.01],[He.y3(s)+.014,He.z3(s)+.002],[He.y4(s)-.02,He.z4(s)+.012],[He.y4(s),He.z4(s)],[He.y4(s)+.008,He.z4(s)-.05],[He.y5(s),He.z5(s)],[He.y6(s),He.z5(s)*.45],[He.y6(s),0]],78),dv=(s,t)=>Qn(Au(s),t),k0=(s,t)=>ti(Au(s),t),pv=()=>Sn(-2.36,2.3,176,14,Au,(s,t)=>Ke(s,-2.36,-1,t,.82,.045,.06,.008,0),(s,t)=>Ke(s,2.3,1,t,.8,.085,.11,.05,-.04),78),Eu=[-.27,-.12,.2,.5,.68,.94,1.2,1.36],mv=Le(Eu,[1.745,1.79,1.81,1.785,1.72,1.52,1.32,1.2]),O0=Le(Eu,[.875,.89,.9,.895,.885,.865,.84,.81]),gv=Le(Eu,[.7,.725,.735,.73,.725,.72,.72,.72]),_v=s=>{let t=k0(s,Math.min(O0(s),.9))-.05,e=mv(s),n=O0(s),i=gv(s),r=Math.max(.02,e-t);return un([[t,n+.015],[t+r*.2,n],[t+r*.5,n-(n-i)*.36],[t+r*.8,i+.05],[e-.06,i+.012],[e-.018,i-.05],[e-.003,i*.72],[e,i*.35],[e,0]],52)},xv=()=>Sn(-.27,1.36,110,12,_v,(s,t)=>Ke(s,-.27,-1,t,1.17,.05,.07,.012,.04),null,52),xc={namn:"pickup",pick:1,WX:rv,WR:ov,ARCH:av,X0:lv,X1:cv,Y1:hv,Z1:uv,DORR:null,huvPa:"motor",spegelPa:1,luckor:[{g:"dorr",typ:"sida",z:.705,p:[[1.1,.6],[1.15,.9],[1.15,1.26],[.94,1.52],[.66,1.7],[.36,1.755],[-.15,1.755],[-.205,1.6],[-.205,.54],[.96,.54]],nav:[1.12,.8,.92],vrid:(s,t,e)=>s.rotation.set(0,e*1.05*t,0)},{g:"motor",typ:"topp",lim:1,p:[[1.46,-.1],[1.46,.8],[1.86,.8],[2.1,.72],[2.25,.6],[2.285,.3],[2.29,-.1]],nav:[1.46,1.25,0],vrid:(s,t)=>s.rotation.set(0,0,1*t)},{g:"bak",typ:"bak",lim:-2.3,p:[[-.1,.725],[.735,.725],[.735,1.4],[-.1,1.4]],nav:[-2.36,.725,0],vrid:(s,t)=>s.rotation.set(0,0,1.5*t)}],txt:[.36,.8,.52,.18],emb:[-.62,1,.12,.045],hyttBak:-.272,fram:2.304,bak:-2.364,botten:.47,ler:1,kantY:.39,kupe:"if(abs(vP.z) < .815 && n.y > .3 && vP.y > 1.02 && (vP.x < 1.10 && vP.x > -.17 || vP.x < -.40 && vP.x > -2.30)) discard;",topY:k0,sideZ:dv,bodyGeo:pv,cabGeo:xv},ve=(s,t)=>$({color:s,roughness:t??.3,clearcoat:1}),Zo=-2.66,Xs=.47,rn=(s,t,e,n,i,r)=>{let o=new k(new Ut(n,n,t.distanceTo(e),r||12),i);return o.position.copy(t).add(e).multiplyScalar(.5),o.quaternion.setFromUnitVectors(A(0,1,0),e.clone().sub(t).normalize()),s.add(o),o},qe=(s,t,e,n)=>{let i=ne(1,s);return i.scale.set(t,e,n),i},Bi=class extends Yn{get F(){return xc}arken(t,e){Cu(t,e)}fixed(){let t=this.body,e=$({color:"#191b1f",roughness:.62,clearcoat:.15}),n=$({color:"#24272c",roughness:.7});for(let r of[-1,1]){let o=I(.12,.22,.2,.05,this.lack);o.rotation.y=r*.16;let a=I(.012,.18,.165,.02,D.krom);a.rotation.y=r*.16,this.pa("dorr",r).add(w(o,1.03,1.385,r*1.06),w(a,.963,1.385,r*1.06),wt([A(1.1,1.26,r*.87),A(1.08,1.29,r*.94),A(1.05,1.33,r*1.01)],.026,e,10)),t.add(w(I(1.98,.035,.13,.014,e),-1.335,1.232,r*.885),w(I(1.94,.42,.03,.01,n),-1.35,1.02,r*.825),w(I(.78,.26,.2,.06,n),-1.5,.93,r*.74));for(let l of[-.6,-2.05]){let c=new k(new Jt(.03,.008,8,18),D.krom);t.add(w(c,l,1.12,r*.8))}t.add(wt([A(-.86,.4,r*.97),A(-.8,.385,r*1),A(.8,.385,r*1),A(.86,.4,r*.97)],.042,D.krom,40));for(let l of[-.3,.52])t.add(w(I(.26,.02,.1,.006,e),l,.43,r*1))}t.add(w(I(1.94,.03,1.66,.01,n),-1.35,.815,0),w(I(.03,.44,1.66,.01,n),-.395,1.02,0)),this.pa("bak").add(w(I(.03,.42,1.46,.01,n),-2.31,1.02,0),w(I(.07,.035,1.46,.014,e),-2.335,1.232,0));for(let r of[-1,1])t.add(w(I(.06,.42,.1,.01,n),-2.3,1.02,r*.78),w(I(.07,.035,.17,.014,e),-2.33,1.232,r*.815));for(let r=0;r<9;r++)t.add(w(I(1.88,.014,.05,.005,n),-1.35,.834,-.6+r*.15));let i=(r,o)=>{let a=[];for(let c=0;c<=12;c++){let h=-1+c/6;a.push(A(r-o*.16*Math.abs(h)**4,.6,h*.93))}let l=new k(new nn(new je(a),50,.105,14),D.krom);l.scale.y=1,t.add(l)};i(2.42,1),i(-2.44,-1),t.add(w(I(.08,.1,1.1,.03,e),2.44,.47,0),w(I(.14,.025,.62,.01,e),-2.46,.7,0)),t.add(w(I(.34,.06,.09,.02,e),-2.5,.41,0),w(ne(.036,D.krom),Zo,Xs,0)),rn(t,A(Zo,.41,0),A(Zo,Xs,0),.018,D.krom);for(let r of[-.42,.42]){let o=new k(new Jt(.045,.013,8,24),ve("#d3201c"));o.rotation.y=Math.PI/2,t.add(w(o,2.54,.47,r))}}inside(){let t=this.inre=new tt,e=$({color:"#15171b",roughness:.8}),n=$({color:"#4a3a2c",roughness:.55,clearcoat:.2});this.body.add(t),t.add(w(I(1.3,.05,1.58,.02,e),.42,.56,0),w(I(.4,.3,1.56,.1,e),1.14,1.13,0),w(I(.05,.13,.22,.02,$({color:"#101a2a",roughness:.1,emissive:"#1c4f8a",emissiveIntensity:.5})),.935,1.2,0));for(let h of[-.4,.4]){let u=I(.15,.6,.58,.07,n),f=I(.1,.15,.28,.05,n);u.rotation.z=.12,f.rotation.z=.1,t.add(w(I(.5,.16,.6,.06,n),.4,.84,h),w(u,.13,1.14,h),w(f,.075,1.51,h))}let i=new tt,r=new k(new Jt(.17,.018,10,32),D.svart);r.rotation.y=Math.PI/2,i.add(r,I(.03,.06,.32,.01,D.svart)),i.rotation.z=-.42,t.add(w(i,.88,1.24,-.4)),Bt(t);let o=this.forare=new tt,a=bi("#e6b48c","#8a5a2b","#b8452e",!1);a.position.set(.42,.59,-.4);let l=ke([[0,.06],[.115,.045],[.128,0],[.128,-.01]].reverse(),ve("#2f7d3a",.7),28);l.rotation.x=0;let c=I(.12,.015,.17,.007,ve("#2f7d3a",.7));o.add(a,w(l,.315,1.565,-.4),w(c,.45,1.565,-.4)),t.add(o)}get motP(){return[1.86,.62,0,.9]}lampplats(){let t=[];for(let e of[-1,1])t.push(["ind",.16,.035,[3.2,.755,e*.64],[-1,0,0],.5,"#ff9a20"],["ind",.1,.045,[-3.2,.845,e*.84],[1,0,0],.5,"#ff9a20"],["rev",.1,.04,[-3.2,.785,e*.84],[1,0,0],.55,"#ffffff"],["dimF",.11,.06,[3.2,.6,e*.66],[-1,0,0],.6,"#fff0b0"]);return t.push(["dimR",.16,.035,[-3.2,.6,-.6],[1,0,0],.6,"#ff2a18"]),t}get spegelBlink(){return[1.1,1.385,1.1]}get skenF(){return[2.52,.95,.66]}get skenB(){return[-2.5,1.02,.84]}takPlats(t){return[.2,1.8]}vinge(t,e,n){let i=this.lv||(this.lv=new tt);i.parent||this.pa("bak").parent.add(i),i.clear();let r=this.c.sp_kapa==="kapa",o=r?1.79:1.225;if(t!=="ingen"){if(t==="lapp"){let a=_n(1.62,.24,.032,this.lack,.16,-.03);a.rotation.z=-.1,(r?this.parts:i).add(w(a,-2.36,o+.05,0));return}r||this.parts.add(w(I(.3,.05,1.84,.02,D.svart),-1.98,1.265,0)),Object.getPrototypeOf(Yn.prototype).vinge.call(this,t,-.12,o-.8)}}avgas(t){super.avgas(t),this.pipes.position.set(-.16,-.09,.5),this.pipes.scale.setScalar(1)}huv(t){t!=="standard"&&Object.getPrototypeOf(Yn.prototype).huv.call(this,t,.4,.565,.09)}egna(t,e,n){n("kjol",[t.sp_flak,t.sp_kapa,t.head==="offroad",t.color],()=>{let o=this.kjol;o.clear(),this.bM=null,t.sp_flak&&t.sp_flak!=="ingen"&&this["last_"+t.sp_flak](o,t.sp_kapa),t.sp_kapa==="kapa"&&this.kapa(o),t.sp_kapa==="bage"&&this.bagen(o),Bt(o),this.glasas(o)}),this.slap||(this.slap=new tt,this.root.add(this.slap));let i=t.sp_slap&&t.sp_slap!=="ingen"?t.sp_slap:"";n("slap",[i,t.wheels,t.color],()=>{this.slap.clear(),this.slapSpin=[],i&&this.slapvagn(i,t)}),this.slap.position.set(Zo,Xs+Math.max(0,this.lift)*0,0),this.led=i?{h:-Zo,a:1.84}:null,this.mitt=i?[-1.72,1.64]:[0,1];let r=e.lights&&e.lights!=="av";this.bM&&(this.bM.emissiveIntensity=r?3:.12),this.sM&&(this.sM.emissiveIntensity=r?2.2:.15)}glasas(t){t.children.forEach(e=>{e.material&&e.material.transparent&&(e.renderOrder=4)})}get ruta2(){return this._r2||(this._r2=new le({color:"#0b141c",roughness:.03,clearcoat:1,transparent:!0,opacity:.45,envMapIntensity:1.4,depthWrite:!1}))}kapa(t){let e=this.lack,n=1.245;t.add(w(I(2.02,.09,1.72,.04,e),-1.345,1.765,0),w(I(2.02,.06,.05,.02,e),-1.345,n+.03,.875),w(I(2.02,.06,.05,.02,e),-1.345,n+.03,-.875));for(let o of[-1,1]){for(let[c,h]of[[-.385,.1],[-1.345,.06],[-2.305,.1]]){let u=I(h,.53,.045,.015,e);u.rotation.x=-o*.035,t.add(w(u,c,1.505,o*.855))}let a=I(1.86,.46,.012,.01,this.ruta2);a.rotation.x=-o*.035,t.add(w(a,-1.345,1.51,o*.857));let l=wt([A(-2.25,1.83,o*.66),A(-2.15,1.86,o*.66),A(-.55,1.86,o*.66),A(-.45,1.83,o*.66)],.015,D.alu,40);t.add(l)}let r=I(.012,.46,1.58,.01,this.ruta2);t.add(w(r,-2.335,1.5,0),w(I(.05,.06,1.72,.02,e),-2.33,n+.03,0),w(I(.03,.035,.16,.01,D.krom),-2.36,n+.05,0));for(let o of[-.83,.83])t.add(w(I(.05,.5,.08,.02,e),-2.33,1.5,o))}bagen(t){let e=D.svart;for(let i of[-.52,-.66])t.add(wt([A(i,1.24,-.86),A(i+.02,1.6,-.79),A(i+.03,1.8,-.7),A(i+.03,1.84,-.55),A(i+.03,1.84,.55),A(i+.03,1.8,.7),A(i+.02,1.6,.79),A(i,1.24,.86)],.034,e,70));for(let i of[-1,1])t.add(wt([A(-.64,1.74,i*.74),A(-1,1.5,i*.82),A(-1.45,1.26,i*.87)],.028,e,24));let n=this.bM=new le({color:"#e9eef2",roughness:.12,clearcoat:1,emissive:"#fff4d8",emissiveIntensity:.12});for(let i of[-.36,.36])for(let r of[-.1,.1]){let o=new k(new Ut(.085,.06,.1,28),e);o.rotation.z=-Math.PI/2,t.add(w(o,-.55,1.955,i+r));let a=qe(n,.02,.074,.074);t.add(w(a,-.5,1.955,i+r))}}last_timmer(t){let e=$({color:"#7a5230",roughness:.95}),n=Be(128,128),i=n.getContext("2d");i.fillStyle="#e3bd84",i.fillRect(0,0,128,128),i.strokeStyle="#b98a50",i.lineWidth=2;for(let c=8;c<62;c+=8)i.beginPath(),i.ellipse(64,64,c,c*.96,0,0,7),i.stroke();let r=new Ne(n);r.colorSpace=Se;let o=$({map:r,roughness:.8}),a=0,l=(c,h,u)=>{let f=2.06+a%3*.1,p=-1.4-a%2*.07,g=new k(new Ut(u,u*1.05,f,22,1,!0),e);g.rotation.z=Math.PI/2,t.add(w(g,p,c,h));for(let v of[-1,1]){let m=new k(new en(v<0?u*1.05:u,24),o);m.rotation.y=v*Math.PI/2,t.add(w(m,p+v*f/2,c,h))}a++};for(let c of[-.42,-.14,.14,.42])l(.975,c,.135);for(let c of[-.28,0,.28])l(1.215,c,.135);for(let c of[-.14,.14])l(1.45,c,.13);for(let c of[-.95,-1.85])t.add(wt([A(c,1.2,-.8),A(c,1.36,-.44),A(c,1.59,-.17),A(c,1.6,.17),A(c,1.36,.44),A(c,1.2,.8)],.014,ve("#f0720c",.6),40))}last_hund(t){let e=$({color:"#c07a3e",roughness:.85}),n=$({color:"#8a5428",roughness:.85}),i=$({color:"#f3e2cc",roughness:.85}),r=$({color:"#17110f",roughness:.2,clearcoat:1}),o=new tt,a=(c,h,u,f,p)=>{p&&(c.rotation.z=p),o.add(w(c,h,u,f))};a(qe(e,.2,.3,.17),0,.36,0,-.35),a(qe(i,.1,.2,.12),.13,.4,0,-.25),a(qe(e,.17,.15,.2),-.1,.14,0);for(let c of[-.09,.09])a(qe(e,.05,.22,.05),.17,.2,c),a(qe(i,.08,.04,.055),.2,.03,c),a(qe(e,.13,.055,.06),.04,.04,c*1.9);a(ne(.165,e),.12,.78,0),a(qe(i,.11,.075,.085),.26,.735,0),a(ne(.03,r,14,10),.365,.765,0);for(let c of[-1,1]){a(ne(.021,r,12,10),.255,.83,c*.065);let h=qe(n,.055,.14,.035);h.rotation.x=-c*.25,a(h,.07,.74,c*.165)}a(qe($({color:"#e8607a",roughness:.5}),.05,.012,.035),.29,.672,0,-.5),o.add(wt([A(-.2,.16,0),A(-.34,.26,.03),A(-.38,.42,.06)],.035,e,14));let l=new k(new Jt(.12,.02,8,28),ve("#d3201c"));l.rotation.x=Math.PI/2,l.rotation.y=.3,a(l,.06,.63,0),a(ne(.026,D.krom,12,10),.19,.585,0),o.position.set(-1.35,.83,.3),o.scale.setScalar(1.05),o.rotation.y=-.35,t.add(o)}last_surf(t,e){let n=Be(512,128),i=n.getContext("2d");i.fillStyle="#12a7a5",i.fillRect(0,0,512,128),i.fillStyle="#ffffff",i.fillRect(0,54,512,20),i.fillStyle="#ffc21e",i.fillRect(0,40,512,8),i.fillRect(0,80,512,8),i.fillStyle="#f4f6f8",i.fillRect(400,0,26,128);let r=new Ne(n);r.colorSpace=Se;let o=$({map:r,roughness:.2,clearcoat:1}),a=new Ue(1,60,24),l=a.attributes.position,c=a.attributes.uv;for(let f=0;f<l.count;f++){let p=l.getX(f),g=l.getY(f),v=l.getZ(f);l.setXYZ(f,p*1.25,g*.035+.1*Math.max(0,p)**3,v*.28*(1-.15*p)),c.setXY(f,p*.5+.5,v*.5+.5)}a.computeVertexNormals();let h=new tt;h.add(new k(a,o));for(let f of[-.1,0,.1])h.add(me([[-1.02,-.02],[-.86,-.02],[-1,-.15,-1.08,-.17]],f,.008,ve("#0b5a59"),.003));h.position.set(-1.38,e==="kapa"?1.26:1.36,-.18),h.scale.setScalar(e==="kapa"?.74:1),h.rotation.set(.1,.16,.07),t.add(h);let u=h.clone();u.position.z+=.52,u.position.y-=.05,u.position.x-=.06,u.rotation.y=-.04,t.add(u)}last_cross(t,e){let n=new tt,i=ve("#f0720c"),r=D.svart,o=.31,a=A(-.62,o,0),l=A(.66,o-.01,0);for(let[h,u]of[[a,.062],[l,.05]]){let f=new k(new Jt(o-u,u,12,44),D.gummi);n.add(w(f,h.x,h.y,0));for(let g=0;g<24;g++){let v=g/24*6.283,m=I(.035,.025,u*1.5,.004,D.gummi);m.rotation.z=v+Math.PI/2,n.add(w(m,h.x+Math.cos(v)*o,h.y+Math.sin(v)*o,0))}let p=new k(new Jt(o-u*2-.005,.012,8,36),D.alu);n.add(w(p,h.x,h.y,0));for(let g=0;g<9;g++){let v=g/9*Math.PI,m=o-u*2;rn(n,A(h.x+Math.cos(v)*m,h.y+Math.sin(v)*m,0),A(h.x-Math.cos(v)*m,h.y-Math.sin(v)*m,0),.003,D.alu,6)}}n.add(w(I(.34,.26,.22,.05,$({color:"#5a626c",metalness:.8,roughness:.4})),0,.42,0),w(I(.16,.2,.16,.02,D.alu),.1,.62,0));for(let h=0;h<5;h++)n.add(w(I(.19,.01,.19,.003,r),.1,.56+h*.034,0));for(let h of[-.05,.05])rn(n,A(-.62,o,h*1.6),A(-.12,.4,h),.022,D.alu),rn(n,A(.66,o,h*1.8),A(.46,.95,h*1.5),.022,D.krom),rn(n,A(-.15,.38,h),A(.44,.86,h*.5),.022,i),rn(n,A(-.2,.72,h),A(.44,.86,h*.5),.018,i);n.add(me([[.4,.92],[.14,.95,-.02,.84],[-.1,.7,.16,.66],[.34,.66,.46,.76]],0,.24,i,.03),me([[.02,.86],[-.34,.88,-.62,.9],[-.64,.84,-.3,.78],[0,.76]],0,.17,r,.025),me([[-.46,.86],[-.7,.9,-1,1],[-.72,.82,-.46,.8]],0,.15,i,.012),me([[.4,.74],[.66,.78,1.04,.72],[.8,.84,.5,.84]],0,.13,i,.012));let c=me([[-.02,-.1],[.02,.1],[.03,.1],[0,-.1]],0,.2,ve("#f4f6f8"),.01);c.rotation.z=.2,n.add(w(c,.56,.94,0)),rn(n,A(.4,1.02,-.34),A(.4,1.02,.34),.014,r),rn(n,A(.46,.95,0),A(.4,1.02,0),.02,r);for(let h of[-.3,.3])rn(n,A(.4,1.02,h-.06),A(.4,1.02,h+.06),.021,i);n.add(wt([A(.18,.54,.1),A(.24,.32,.14),A(-.08,.3,.15),A(-.4,.6,.13),A(-.62,.7,.12)],.028,D.krom,40)),n.position.set(-1.36,.83,0),n.scale.setScalar(e==="kapa"?.84:.98),n.rotation.x=.08,t.add(n),t.add(wt([A(-.95,1.2,-.8),A(-1.02,1.55,0),A(-.95,1.2,.8)],.01,ve("#ffc21e",.6),20))}last_gran(t,e){let n=new tt,i=[$({color:"#1f6b2c",roughness:.9,side:Ee}),$({color:"#2f8a3a",roughness:.9,side:Ee})],r=$({color:"#6b4226",roughness:.9});rn(n,A(0,0,0),A(.4,0,0),.05,r);let o=9;for(let p=0;p<o;p++){let g=.28+p*.2,v=.5*(1-p/(o+.3))+.03,m=new In(v,.4,28,3,!0),_=m.attributes.position;for(let x=0;x<_.count;x++){let y=Math.atan2(_.getZ(x),_.getX(x)),b=1+(Math.round(y/6.283*28)%2?.16:-.1)*(_.getY(x)<0?1:.3);_.setX(x,_.getX(x)*b),_.setZ(x,_.getZ(x)*b),_.setY(x,_.getY(x)-(Math.round(y/6.283*28)%2?.035:0))}m.computeVertexNormals();let d=new k(m,i[p%2]);d.rotation.z=-Math.PI/2,n.add(w(d,g+.12,0,0))}let a=["#e0261c","#1f5fd0","#ffc21e","#c23ad0"].map(p=>$({color:p,metalness:.4,roughness:.12,clearcoat:1})),l=new le({color:"#fff3c0",emissive:"#ffd860",emissiveIntensity:2.2});for(let p=0;p<44;p++){let g=p/44,v=p*2.4,m=.5*(1-g)+.05,_=.26+g*1.75;n.add(w(ne(p%2?.017:.042,p%2?l:a[(p>>1)%4],12,9),_,Math.cos(v)*m,Math.sin(v)*m))}let c=new $e;for(let p=0;p<10;p++){let g=p/10*6.283,v=p%2?.06:.14;c[p?"lineTo":"moveTo"](Math.cos(g)*v,Math.sin(g)*v)}c.closePath();let h=new hn(c,{depth:.03,bevelEnabled:!0,bevelSize:.01,bevelThickness:.015,bevelSegments:2}),u=new k(h,new le({color:"#ffc21e",metalness:.6,roughness:.2,emissive:"#ffb020",emissiveIntensity:.6}));n.add(w(u,2.26,0,0));let f=e==="kapa";n.position.set(-2.52,f?1.3:1.32,0),n.rotation.z=f?0:.2,n.scale.set(f?.86:1,f?.8:1,f?.9:1),t.add(n)}slapvagn(t,e){let n=this.slap,i=.34,r=-1.84,o=new tt,a=D.svart,l=$({color:"#8d97a3",metalness:.9,roughness:.38});n.add(o),o.add(w(I(.16,.07,.09,.02,a),-.02,.02,0));for(let f of[-1,1])rn(o,A(-.06,0,f*.02),A(-.95,-.02,f*.52),.032,l);rn(o,A(-.62,.02,0),A(-.62,-.24,0),.022,l);let c=new k(new Jt(.055,.026,8,20),D.gummi);o.add(w(c,-.62,-.3,0));let h=$({color:"#191b1f",roughness:.6});for(let f of[-1,1]){let p=new Ut(i+.075,i+.075,.27,32,1,!0,0,Math.PI),g=new k(p,$({color:"#191b1f",roughness:.6,side:Ee}));g.rotation.set(Math.PI/2,0,0),g.rotation.order="ZXY",g.rotation.set(Math.PI/2,Math.PI/2,0),g.position.set(r,i-Xs,f*.92),o.add(g);let v=L0[e.wheels],m=Bt(gs(v==="terrang"?"vanliga":v,i,.2,v==="guld"?"#d9a637":"#c3c9d0",a)),_=new tt;_.add(m),_.position.set(r,i-Xs,f*.92),f<0&&(_.rotation.y=Math.PI),n.add(_),this.slapSpin.push([m,f])}rn(o,A(r,i-Xs,-.85),A(r,i-Xs,.85),.035,a);let u=this.sM=new le({color:"#5a0c0a",emissive:"#ff1a10",emissiveIntensity:.15,roughness:.2,clearcoat:1});this[t==="bat"?"bat":"hast"](o,l,u),Bt(o),this.glasas(o)}bat(t,e,n){for(let v of[-.5,.5])t.add(w(I(2.45,.07,.07,.015,e),-2.12,-.02,v));for(let v of[-1.05,-1.85,-2.75])t.add(w(I(.07,.06,1.05,.015,e),v,-.02,0));for(let v of[-.42,.42])t.add(w(I(.06,.06,.16,.015,n),-3.36,-.01,v));t.add(w(I(.05,.1,1.2,.015,D.svart),-3.33,-.02,0));let i=$({color:"#f2f4f6",roughness:.18,clearcoat:1}),r=ve("#1f5fd0",.2),o=$({color:"#dfe4e8",roughness:.6,side:Ee}),a=[];for(let v=0;v<=50;v++)a.push(v/50);let l=v=>.8*Math.pow(Math.max(0,1-Math.pow(v,3.2)),.55),c=v=>ui(a,_=>{let d=Math.max(.004,l(_)-v),x=.1+.34*Math.pow(_,2.6)+v,y=.74+.1*_*_,b=-3.42+2.62*_+.1*_;return un([[x,0],[x+.02,d*.45],[x+.14*(1-_*.3),d*.86],[x+(y-x)*.6,d*.97],[y,d]],20).map(S=>[S[0],S[1],b+(S[0]-x)*.35*_*_])},20),h=new k(c(0),i);h.material.side=Ee;let u=new k(c(.045),o);u.position.y=.012,t.add(h,u);let f=[];for(let v of[-1,1]){let m=[];for(let d=0;d<=40;d++){let x=d/40,y=.74+.1*x*x,b=.1+.34*Math.pow(x,2.6);m.push(A(-3.42+2.72*x+(y-b)*.35*x*x,y,v*Math.max(.004,l(x))))}t.add(new k(new nn(new je(m),90,.028,10),r));let _=m.map((d,x)=>{let y=x/40;return A(d.x-.02*y,d.y-.15,d.z+v*.004*(1-y))});t.add(new k(new nn(new je(_.slice(0,36)),80,.022,8),r))}t.add(w(I(.05,.58,1.52,.02,i),-3.4,.44,0),w(I(2,.04,1.3,.02,o),-2.45,.3,0),w(I(.95,.05,.95,.03,i),-1.32,.77,0));for(let v of[-.32,.32]){let m=$({color:"#1f5fd0",roughness:.6}),_=I(.1,.36,.42,.04,m);_.rotation.z=.12,t.add(w(I(.4,.14,.42,.05,m),-2.3,.52,v),w(_,-2.5,.7,v))}t.add(w(I(.4,.16,1.36,.05,$({color:"#1f5fd0",roughness:.6})),-3.1,.5,0));let p=I(.012,.3,1.15,.02,this.ruta2);p.rotation.z=.55,t.add(w(p,-1.78,.94,0)),t.add(wt([A(-1.7,.8,-.6),A(-1.86,1.08,-.57),A(-1.86,1.09,.57),A(-1.7,.8,.6)],.014,D.krom,40));let g=new k(new Jt(.13,.014,8,28),D.svart);g.rotation.y=Math.PI/2,g.rotation.order="ZYX",g.rotation.z=-.35,t.add(w(g,-1.98,.8,-.32)),t.add(wt([A(-.98,.86,-.3),A(-.9,.98,-.24),A(-.76,1,0),A(-.9,.98,.24),A(-.98,.86,.3)],.014,D.krom,40)),t.add(w(I(.3,.36,.34,.09,D.svart),-3.62,.92,0),w(I(.305,.05,.345,.02,ve("#d3201c")),-3.62,.86,0),w(I(.14,.6,.14,.04,D.svart),-3.58,.5,0),w(I(.3,.1,.07,.03,D.svart),-3.6,.19,0));for(let v=0;v<3;v++){let m=qe(D.alu,.02,.1,.04);m.rotation.x=v/3*6.283,m.position.set(-3.77,.19+Math.cos(v/3*6.283)*.07,Math.sin(v/3*6.283)*.07),t.add(m)}for(let v of[-1.5,-2.9])t.add(wt([A(v,.02,-.84),A(v,.5,-.86),A(v,.84,-.76),A(v,.86,0),A(v,.84,.76),A(v,.5,.86),A(v,.02,.84)],.011,ve("#f0720c",.6),50))}hast(t,e,n){let i=$({color:"#f2f4f6",roughness:.2,clearcoat:1}),r=-3.3,o=-.86,a=-.06,l=1.62,c=o-r,h=(r+o)/2,u=D.svart,f=.82;t.add(w(I(c,.08,1.66,.02,e),h,a,0),w(I(c+.02,.16,1.7,.07,i),h,l,0));for(let d of[-1,1]){let x=(b,S,M,T,R)=>t.add(w(I(S-b,T-M,.05,.012,R||i),(b+S)/2,(M+T)/2,d*f));x(r,o,0,.92),x(r,o,1.4,1.58),x(r,r+.14,.9,1.42),x(o-.14,o,.9,1.42),x(-2.36,-2.16,.9,1.42),t.add(w(I(c+.01,.16,.06,.012,this.lack),h,.64,d*(f+.004)));let y=I(c-.2,.5,.012,.02,this.ruta2);t.add(w(y,h,1.16,d*(f-.005))),t.add(w(I(.1,.03,.02,.008,D.krom),-1.2,.8,d*(f+.035)))}t.add(w(I(.05,1,1.6,.015,i),o,.46,0),w(I(.05,.22,1.6,.015,i),o,1.48,0),w(I(.012,.46,1.5,.01,this.ruta2),o+.01,1.17,0));for(let d of[-.78,.78])t.add(w(I(.05,.5,.09,.02,i),o,1.17,d));let p=I(.05,1.02,1.54,.02,$({color:"#c9ced4",roughness:.5,metalness:.3}));t.add(w(p,r-.01,.47,0));for(let d=0;d<6;d++)t.add(w(I(.02,.025,1.4,.008,u),r-.045,.1+d*.14,0));for(let d of[-.79,.79])t.add(w(I(.06,.6,.09,.02,i),r,1.26,d),w(I(.03,.16,.1,.02,n),r-.04,.24,d*.97));t.add(w(I(.05,.1,1.7,.02,u),r-.02,-.04,0));let g=$({color:"#7d4a24",roughness:.7}),v=$({color:"#2a1a12",roughness:.9}),m=$({color:"#f3ece2",roughness:.8}),_=(d,x,y)=>{let b=new tt,S=(M,T,R,P,N)=>{N&&(M.rotation.z=N),b.add(w(M,T,R,P||0))};S(qe(y,.62,.3,.25),-.55,.72,0),S(qe(y,.17,.4,.13),.02,.98,0,-.55),S(qe(y,.24,.12,.1),.3,1.24,0,-.42),S(qe(y,.1,.085,.085),.45,1.16,0,-.3),S(qe(m,.13,.03,.045),.33,1.325,0,-.45);for(let M of[-1,1]){S(ne(.02,D.krom,10,8),.28,1.305,M*.088),S(ne(.019,u,10,8),.283,1.305,M*.092);let T=new k(new In(.035,.12,12),y);T.rotation.x=M*.2,S(T,.14,1.4,M*.055),S(ne(.012,u,8,6),.53,1.16,M*.035)}for(let M=0;M<7;M++)S(qe(v,.07,.09,.03),.11-M*.055,1.34-M*.085,0,-.5);for(let M of[-.95,-.18])for(let T of[-1,1])S(qe(y,.06,.32,.06),M,.3,T*.13);b.position.set(d,.02,x),b.scale.setScalar(.93),t.add(b)};_(-1.62,-.38,g),_(-1.7,.38,$({color:"#c9b39a",roughness:.7}))}lyktor(t,e){let n=this.framl;this.lyktM=this.xM=null;let i=()=>new le({color:"#e9eef2",roughness:.12,metalness:.1,clearcoat:1,emissive:"#fff4d8",emissiveIntensity:.05}),r=(a,l,c,h,u,f)=>{let p=new tt,g=new k(new Jt(h,h*(f==="retro"?.2:.13),14,44),f==="svart"?D.svart:D.krom),v=ne(1,u,32,18),m=new k(new Ut(h*1.06,h*.8,h*1.1,36),D.svart);v.scale.set(h*.95,h*.95,h*.34),m.rotation.x=Math.PI/2,m.position.z=-h*.55,p.add(g,v,m),p.position.set(a,l,c),p.rotation.y=Math.PI/2,n.add(p)},o=(a,l)=>this.hit([3.2,a,l],[-1,0,0]).x;if(t==="rund"){this.lyktM=i();for(let a of[-1,1])r(o(.95,a*.66)+.015,.95,a*.66,.125,this.lyktM)}if(t==="retro"){this.lyktM=i();for(let a of[-1,1]){r(o(.96,a*.65)+.02,.96,a*.65,.145,this.lyktM,"retro");let l=I(.1,.03,.3,.012,D.krom);n.add(w(l,o(1.09,a*.62)+.03,1.115,a*.63))}n.add(w(I(.05,.035,.9,.012,D.krom),2.445,1.04,0),w(I(.05,.035,.9,.012,D.krom),2.445,.87,0))}if(t==="offroad"){let a=this.xM=i();n.add(wt([A(2.42,.74,-.6),A(2.54,.76,-.5),A(2.57,.76,0),A(2.54,.76,.5),A(2.42,.74,.6)],.02,D.svart,30));for(let l of[-.39,-.13,.13,.39])r(2.6,.86,l,.085,a,"svart")}}};function Cu(s,t,e){e=e||{};let n=s.side,i=s.top,r=s.front,o=s.rear,a="#070b10",l="rgba(0,0,0,.92)",c="#15171a";ni(s,t.livery,{tx:.36,ty:.8,px:96,by:.95,hx:1.86,hfl:.28,fl:[1,.24,1,.36]}),e.fore&&e.fore(),n.fill([[-2.8,0],[2.8,0],[2.8,.53],[2.05,.53],[1.9,.5],[-1.9,.5],[-2.05,.53],[-2.8,.53]],c,It);let h=[[1.16,1.275],[.92,1.5,.66,1.665],[.54,1.705,.36,1.71],[-.06,1.7],[-.13,1.69,-.13,1.62],[-.13,1.275]];n.fill(h,a,Fe),n.line(h,"#050607",.03,It,!0),n.line([[-.13,1.262],[1.17,1.262]],"#c9ced4",.012),n.fill([[.8,1.28],[.83,1.28],[.83,1.6],[.8,1.62]],"#0a0b0d",It),n.line([[1.14,1.25],[1.16,.9,1.02,.58],[.98,.53,.9,.53],[-.1,.53],[-.2,.53,-.2,.62],[-.2,1.25]],l,.012,ce),n.line([[-.09,1.075],[.12,1.077]],"rgba(0,0,0,.7)",.044,It),n.line([[-.085,1.079],[.115,1.081]],"#c9ced4",.015),n.fill([[-.345,.48],[-.315,.48],[-.315,1.24],[-.345,1.24]],"#030404",It),n.line([[1.98,1.13],[2.03,.85,2,.55]],l,.009,ce),n.line([[-2.2,1],[-2.22,.75,-2.2,.56]],l,.009,ce);{let[_,d]=n.map(-2.08,1.02);n.g.strokeStyle=l,n.k.strokeStyle=ce,[n.g,n.k].forEach(x=>{x.lineWidth=3,x.beginPath(),x.arc(_,d,30,0,7),x.stroke()})}n.line([[-2.4,.665],[-1.98,.665]],"rgba(0,0,0,.25)",.008),n.line([[-.93,.665],[.95,.665]],"rgba(0,0,0,.25)",.008);{let[_,d]=ii[t.engine],[x,y]=n.map(-.62,1);n.g.fillStyle="#f4f6f8",n.g.beginPath(),n.g.roundRect(x-40,y-16,80,32,8),n.g.fill(),Mn(n,_,-.62,.998,28,d)}let u=[[1.335,-.74],[1.4,0,1.335,.74],[1.05,.73,.74,.655],[.78,0,.74,-.655],[1.05,-.73,1.335,-.74]];i.fill(u,a,Fe),i.line(u,"#050607",.035,It,!0);for(let _ of[-1,1])i.line([[1.46,_*.82],[1.86,_*.82,2.16,_*.74],[2.3,_*.64,2.33,0]],l,.012,ce),i.line([[1.5,_*.4],[1.9,_*.42,2.28,_*.36]],"rgba(0,0,0,.35)",.01);if(i.fill([[1.4,-.62],[1.45,0,1.4,.62],[1.48,.62],[1.53,0,1.48,-.62]],"#0a0b0d",It),r.fill([[-1.12,0],[1.12,0],[1.12,.7],[-1.12,.7]],c,It),!e.mun){r.fill([[-.8,.805],[.8,.805],[.8,1.085],[-.8,1.085]],"#0a0c0f",Wt),r.line([[-.8,.805],[.8,.805],[.8,1.085],[-.8,1.085]],"#c9ced4",.014,null,!0);for(let _=0;_<5;_++)r.line([[-.46,.845+_*.052],[.46,.845+_*.052]],"#39414b",.016)}let f=t.head,p="#fffaf0";for(let _ of[-1,1]){let d=(y,b,S,M,T,R)=>r.fill([[_*y,S],[_*b,S],[_*b,M],[_*y,M]],T,R),x=(y,b,S,M)=>{d(y,b,S,M,"#e2e7ec",Wt),d(y+.02,b-.02,S+.02,M-.02,p,Et);for(let T=1;T<4;T++)r.line([[_*(y+(b-y)*T/4),S+.02],[_*(y+(b-y)*T/4),M-.02]],"rgba(90,100,112,.55)",.006)};(f==="fyrkant"||f==="offroad")&&x(.52,.775,.83,1.06),f==="kvadrat"&&(x(.53,.775,.83,.935),x(.53,.775,.955,1.06))}let g=[[-.62,1.3],[.62,1.3],[.56,1.68],[-.56,1.68]];o.fill([[-.8,1.255],[.8,1.255],[.64,1.73],[-.64,1.73]],"#07080a",Wt),o.fill(g,a,Fe),o.line(g,"#050607",.02,It,!0),o.fill([[-1.12,0],[1.12,0],[1.12,.7],[-1.12,.7]],c,It),o.line([[-.74,1.2],[-.74,.72],[.74,.72],[.74,1.2]],l,.012,ce),o.fill([[-.13,1.1],[.13,1.1],[.13,1.16],[-.13,1.16]],"#0a0b0d",It),o.line([[-.1,1.13],[.1,1.13]],"#c9ced4",.014),o.line([[-.66,1.03],[.66,1.03]],"rgba(0,0,0,.28)",.01),o.line([[-.66,.8],[.66,.8]],"rgba(0,0,0,.28)",.01),o.fill([[-.26,.85],[.26,.85],[.26,.95],[-.26,.95]],"#f3f5f7"),Mn(o,"BUS 727",0,.9,42,"#15171b");let v="#ff1a14",m=t.tail;for(let _ of[-1,1]){let d=(y,b,S,M,T,R)=>o.fill([[_*y,S],[_*b,S],[_*b,M],[_*y,M]],T,R),x=(y,b)=>{let[S,M]=o.map(_*.835,y);[[b,v,Et],[b*.62,"#2a0305",Wt],[b*.3,v,Et]].forEach(([T,R,P])=>{o.g.fillStyle=R,o.k.fillStyle=P,[o.g,o.k].forEach(N=>{N.beginPath(),N.arc(S,M,T,0,7),N.fill()})})};if(d(.76,1,.75,1.18,"#1a0304",Wt),m==="fyrkant"&&(o.line([[_*.785,.9],[_*.885,.9],[_*.885,1.155],[_*.785,1.155]],v,.02,Et,!0),d(.81,.86,.95,1.1,v,Et)),m==="stack")for(let y=0;y<6;y++)d(.785,.89,.895+y*.045,.925+y*.045,v,Et);m==="rund"&&x(1.03,27),m==="dubbel"&&(x(1.095,21),x(.965,21))}n.fill([[-2.55,.77],[-2.3,.77],[-2.3,1.17],[-2.55,1.17]],"#1a0304",Wt),n.line([[-2.335,.92],[-2.335,1.14]],v,.016,Et),e.efter&&e.efter()}Bi.VY={hel:[.62,.12,[0,.88,0],11],head:[1,.1,[2.1,.92,.25],4.8],tail:[-2.2,.14,[-2.2,.98,.1],5],hood:[.95,.34,[1.75,1.18,0],5],roof:[.72,.18,[.1,1.72,0],5.8],wing:[-2.45,.18,[-1.8,1.45,0],7],wheels:[.2,.05,[1.5,.43,.85],3],sp_flak:[.85,.3,[-1.2,1.32,0],6.8],sp_kapa:[-2.55,.18,[-1.1,1.4,0],7.2],sp_slap:[.45,.12,[-2.9,.85,0],13.2]};Bi.LUCKVY={dorr:[.55,.12],motor:[.95,.4],bak:[-2.25,.22]};Bi.kon=[2.66,.93,.64];var vv=Object.assign({},xc,{namn:"monster",ARCH:[.62,.62],HR:[.8,.8],bas:.92,flareTopp:1.12,luckor:xc.luckor.filter(s=>s.g!=="bak"),kupe:"if(n.y < -.4 && vP.y < .62) discard; if(abs(vP.z) < .815 && n.y > .3 && vP.y > 1.02 && vP.x < 1.10 && vP.x > -.17) discard;"}),Ru=$({color:"#efe6d0",roughness:.38,clearcoat:.6}),yv=$({color:"#8c1622",roughness:.35,clearcoat:.8}),Pu=$({color:"#fdfaf0",roughness:.2,clearcoat:1}),G0=Object.getPrototypeOf(Yn.prototype),B0=null,Mc=(s,t,e)=>s[0]+s[1]*Math.min(1,Math.abs(t)/e)**2,vc=null,Iu={};function Lu(s){if(s)return B0||(B0=(()=>{let t=Be(64,160),e=t.getContext("2d");for(let i=0;i<34;i++){let r=i/33,o=146-r*128,a=24*Math.sin(Math.PI*Math.min(1,.3+r*.7))*(1-r*.45),l=e.createRadialGradient(32,o,0,32,o,a+1),c=r<.35?"235,250,255":r<.65?"110,200,255":"60,90,255";l.addColorStop(0,`rgba(${c},${.36-r*.18})`),l.addColorStop(1,`rgba(${c},0)`),e.fillStyle=l,e.fillRect(0,0,64,160)}let n=new Ne(t);return n.colorSpace=Se,n})());if(!vc){let t=Be(64,160),e=t.getContext("2d");for(let n=0;n<34;n++){let i=n/33,r=142-i*124,o=26*Math.sin(Math.PI*Math.min(1,.28+i*.74))*(1-i*.35),a=e.createRadialGradient(32,r,0,32,r,o+1),l=i<.3?"190,225,255":i<.6?"255,226,120":"255,120,24";a.addColorStop(0,`rgba(${l},${.34-i*.16})`),a.addColorStop(1,`rgba(${l},0)`),e.fillStyle=a,e.fillRect(0,0,64,160)}vc=new Ne(t),vc.colorSpace=Se}return vc}function Mv(s){if(Iu[s])return Iu[s];let[t,e,n,i]={haj:["#f4f8fa","#2c3640","#0a0d10",1],drake:["#fff0a8","#ffb300","#c23a00"],tiger:["#fff6c8","#a8d818","#3e7a08"],skelett:["#1a0406","#ff3a1a","#8a0000",1],ingen:["#fffbe8","#ffc21e","#c25a00"]}[s],r=Be(512,256),o=r.getContext("2d");o.fillStyle=t,o.fillRect(0,0,512,256);let a=o.createRadialGradient(256,128,4,256,128,54);a.addColorStop(0,e),a.addColorStop(.7,e),a.addColorStop(1,n),o.fillStyle=a,o.beginPath(),o.ellipse(256,128,52,52,0,0,7),o.fill(),o.strokeStyle=n,o.lineWidth=2;for(let c=0;c<28;c++){let h=c/28*6.283;o.beginPath(),o.moveTo(256+Math.cos(h)*18,128+Math.sin(h)*18),o.lineTo(256+Math.cos(h)*48,128+Math.sin(h)*48),o.stroke()}o.fillStyle="#050506",o.beginPath(),o.ellipse(256,128,i?24:9,i?24:42,0,0,7),o.fill(),o.fillStyle="#fff",o.beginPath(),o.arc(240,106,9,0,7),o.fill();let l=new Ne(r);return l.colorSpace=Se,Iu[s]=l}var _s=class extends Bi{get F(){return vv}get metall(){return .25}get hjulM(){let t=.66*(1+(this.c&&this.c.wsize||0)*.07),e=[1.03+t/2,t];return[e,e]}arken(t,e){let n=e.sp_mal&&e.sp_mal!=="ingen"?e.sp_mal:"";Cu(t,e,{mun:!!n,fore:()=>n&&Sv[n](t,e),efter:()=>n&&bv(t,e)})}fixed(){let t=this.body,e=$({color:"#191b1f",roughness:.62,clearcoat:.15});for(let n of[-1,1]){let i=I(.12,.2,.19,.05,this.lack);i.rotation.y=n*.16;let r=I(.012,.16,.155,.02,D.krom);r.rotation.y=n*.16,this.pa("dorr",n).add(w(i,1.03,1.375,n*1.05),w(r,.963,1.375,n*1.05),wt([A(1.1,1.26,n*.87),A(1.08,1.29,n*.94),A(1.05,1.33,n*1)],.026,e,10))}t.add(w(I(1.9,.05,1.7,.02,this.lack),-1.345,1.232,0),w(I(1.62,.05,1.1,.02,this.lack),-1.32,1.262,0));for(let n of[-1,1])for(let i of[-.6,-1.35,-2.1])t.add(w(new k(new Ut(.018,.018,.012,12),D.krom),i,1.262,n*.74));for(let n of[-1,1])this.pa("motor").add(w(new k(new Ut(.022,.022,.03,14),D.krom),2.1,1.17,n*.55));t.add(w(I(.1,.1,.5,.03,e),-2.38,.52,0))}inside(){super.inside();let t=this.ramG=new tt,e=$({color:"#1a1d22",roughness:.55,metalness:.3,clearcoat:.3});this.ramM=ve("#f5c02e",.28),this.fjG=new tt,this.root.add(t,this.fjG),t.add(this.inre);let n=new tt,i=(r,o,a)=>rn(n,A(...r),A(...o),a||.038,this.ramM,10);for(let r of[-1,1]){let o=r*.46,a=r*.4;i([-2.15,.52,o],[2.12,.52,o],.044),i([-.85,.02,a],[.85,.02,a],.044),i([-.85,.02,a],[-1.55,.52,o]),i([.85,.02,a],[1.55,.52,o]);for(let l of[-.55,.55])i([l,.02,a],[l,.52,o]);i([-.55,.02,a],[0,.52,o],.028),i([.55,.02,a],[0,.52,o],.028),i([-2.15,.52,o],[-2,.92,r*.6]),i([-2,.92,r*.6],[-.4,.92,r*.62]),i([-1.55,.52,o],[-1.2,.92,r*.6],.028),i([-1.2,.92,r*.6],[-.75,.52,o],.028),i([-.35,.92,r*.62],[-.35,1.66,r*.6]),i([-.35,1.66,r*.6],[.5,1.66,r*.6]),i([.5,1.66,r*.6],[1.08,1.18,r*.66]),i([1.08,1.18,r*.66],[1.22,.52,o]),i([2.12,.52,o],[2.05,.9,r*.56]),i([2.05,.9,r*.56],[1.22,1,r*.6],.03);for(let l of[-1.5,1.5])i([l,.92,r*.6],[l,1.02,r*.8],.034)}for(let[r,o,a]of[[-2.15,.52,.46],[2.12,.52,.46],[-.85,.02,.4],[.85,.02,.4],[-2,.92,.6],[-.35,.92,.62],[-.35,1.66,.6],[.5,1.66,.6]])i([r,o,-a],[r,o,a]);i([-.35,.92,-.62],[-.35,1.66,.6],.028),n.add(w(I(.5,.32,.36,.06,D.alu),0,.2,0),w(I(1.62,.02,.74,.01,e),0,-.03,0),w(I(.46,.34,.8,.07,$({color:"#c4261a",roughness:.4,clearcoat:.6})),-1.62,.72,0),w(I(.08,.4,.9,.02,e),-.72,.74,0));for(let r=0;r<8;r++)n.add(w(I(.012,.36,.018,.004,D.alu),-.768,.74,-.38+r*.108));for(let r of[-.2,.2])n.add(w(new k(new Ut(.05,.05,.03,18),D.krom),-1.62,.905,r));Bt(n),t.add(n)}utrymmen(){let t=this.rum.motor,e=$({color:"#15171b",roughness:.85});this.ramG.add(t),t.add(w(I(.03,.56,1.3,.01,e),1.36,.92,0),w(I(.05,.36,.96,.015,D.svart),2.2,.86,0));for(let n=0;n<7;n++)t.add(w(I(.008,.32,.012,.003,D.alu),2.17,.86,-.42+n*.14))}get motP(){return[1.8,.6,0,1]}lampplats(){let t=[];for(let e of[-1,1])t.push(["ind",.06,.1,[3.2,.74,e*.815],[-1,0,0],.5,"#ff9a20"],["ind",.1,.045,[-3.2,.845,e*.84],[1,0,0],.5,"#ff9a20"],["rev",.1,.04,[-3.2,.785,e*.84],[1,0,0],.55,"#ffffff"],["dimF",.06,.06,[3.2,.62,e*.8],[-1,0,0],.6,"#fff0b0"]);return t.push(["dimR",.16,.035,[-3.2,.62,-.6],[1,0,0],.6,"#ff2a18"]),t}get spegelBlink(){return[1.1,1.375,1.09]}get skenF(){return[2.56,1.08,.55]}jattehjul(t,e,n,i){let r=new tt,o=e*.47,a=n/2,l=D.gummi,c=1.5,h=gs(t,o/c/(t==="terrang"?.62:.745),n*.98/c,t==="terrang"?"#cfd5dc":i,D.svart);h.scale.setScalar(c),r.add(h);let u=e-.055,f=[[o-.01,-a*.8],[o+.02,-a*.99],[o+(u-o)*.35,-a*1.05],[o+(u-o)*.72,-a*1.03],[u-.05,-a*.93],[u,-a*.74],[u+.006,0],[u,a*.74],[u-.05,a*.93],[o+(u-o)*.72,a*1.03],[o+(u-o)*.35,a*1.05],[o+.02,a*.99],[o-.01,a*.8]];r.add(ke(f,l,84));let p=19,g=I(.085,.085,n*.6,.018,l).geometry,v=I(.1,.16,.075,.02,l).geometry;for(let d=0;d<p;d++)for(let x of[-1,1]){let y=(d+(x>0?.5:0))/p*6.283,b=new tt,S=new k(g,l),M=new k(v,l);S.rotation.x=x*.06,S.rotation.y=x*-.42,S.position.set(0,e-.042,x*n*.255),M.position.set(-x*0-.055,e-.125,x*a*.98),M.rotation.x=x*-.22,b.add(S,M),b.rotation.z=y,r.add(b)}for(let d of[-1,1])for(let x of[.42,.6]){let y=new k(new Jt(o+(u-o)*x,.006,6,72),l);r.add(w(y,0,0,d*a*1.05))}let m=new k(new Jt(o-.004,.02,10,72),this.ringM(this.c.sp_fjad));r.add(w(m,0,0,a*1));for(let d=0;d<20;d++){let x=d/20*6.283,y=new k(new Ut(.01,.01,.026,6),D.krom);y.rotation.x=Math.PI/2,r.add(w(y,Math.cos(x)*(o-.004),Math.sin(x)*(o-.004),a*1+.018))}let _=ke([[0,.1],[.07,.1],[.095,.08],[.105,0],[.105,-.1]].reverse(),D.krom,36);return r.add(w(_,0,0,a*.42)),[Bt(r),Bt(pc(o*1.15))]}ringM(t){let e=this._rm||(this._rm={});return e[t]||(e[t]=ve(t||"#f5c02e",.28))}fjadring(t){let e=this.susp,n=this.fjG,i=this.ringM(this.c.sp_fjad),r=$({color:"#22262c",roughness:.5,metalness:.4,clearcoat:.3}),o=this.lift,a=t[0],l=this.hjulM[0][0]-this.hjulM[0][1]*.3;this.ramM.color.copy(i.color),n.clear();for(let c of[-1,1]){let h=c*1.5,u=new k(new Ut(.095,.095,l*2,26),r);u.rotation.x=Math.PI/2,e.add(w(u,h,a,0));let f=qe(r,.25,.25,.21);e.add(w(f,h,a,0));let p=ke([[0,.05],[.12,.045],[.175,.01],[.185,-.03]].reverse(),D.krom,36);p.rotation.set(0,0,-c*Math.PI/2),e.add(w(p,h+c*.215,a,0));for(let m=0;m<8;m++){let _=m/8*6.283,d=new k(new Ut(.012,.012,.02,6),D.krom);d.rotation.z=Math.PI/2,e.add(w(d,h+c*.226,a+Math.cos(_)*.165,Math.sin(_)*.165))}for(let m of[-1,1]){let _=new k(new Ut(.17,.15,.16,28),r);_.rotation.x=Math.PI/2,e.add(w(_,h,a,m*(l-.16))),rn(e,A(h,a-.13,m*.62),A(c*.62,o+.02,m*.42),.036,i),rn(e,A(h,a+.14,m*.4),A(c*.72,o+.4,m*.46),.032,i);for(let d of[A(h,a-.13,m*.62),A(h,a+.14,m*.4)])e.add(w(ne(.055,D.krom,16,12),d.x,d.y,d.z));e.add(w(I(.16,.34,.05,.02,i),h,a,m*.62));for(let d of[-.17,.17]){let x=a+.06,y=o+1,b=y-x,S=m*.74,M=[],T=new k(new Ut(.03,.03,b,16),D.krom);n.add(w(T,h+d,b/2,S));let R=new k(new Ut(.052,.052,b*.42,18),r);n.add(w(R,h+d,b*.78,S));for(let P=0;P<=100;P++){let N=P/100*6.283*9;M.push(A(h+d+Math.cos(N)*.078,b*(.06+.86*P/100),S+Math.sin(N)*.078))}n.add(new k(new nn(new je(M),150,.0155,5),i));for(let P of[.05,.93])n.add(w(new k(new Ut(.098,.098,.025,22),r),h+d,b*P,S))}}rn(e,A(h-c*.22,a+.03,0),A(c*.27,o+.2,0),.048,D.alu,18);for(let m of[A(h-c*.24,a+.03,0),A(c*.29,o+.19,0)])e.add(w(ne(.075,r,18,14),m.x,m.y,m.z));let g=new k(new Ut(.034,.034,1,16),D.krom),v=new k(new Ut(.052,.052,.46,18),r);g.rotation.x=v.rotation.x=Math.PI/2,e.add(w(g,h+c*.22,a-.19,0),w(v,h+c*.22,a-.19,0))}this.fj0=a+.06,this.fjH=o+1-this.fj0,Bt(n),n.position.y=this.fj0}efter(t){this.gung=t,this.ramG.position.y=this.lift+t,this.fjG.scale.y=(this.fjH+t)/this.fjH,this.fall()}fall(){let t=this.oppet.bak||0,e=t*.46,n=-2.2,i=this.lift+(this.gung||0)+.5,r=this.tipp;r.rotation.z=e,r.position.set(n-(Math.cos(e)*n-Math.sin(e)*i),i-(Math.sin(e)*n+Math.cos(e)*i),0),this.zoom=1-.24*t}stall(){super.stall(),this.tipp||(this.tipp=new tt,this.root.add(this.tipp),this.tipp.add(this.body));let t=this.oppet.motor>0||this.oppet.bak>0;this.rum.motor.visible=t,this.fall()}set(t,e){this.c=t,super.set(t,e),this.mitt=[0,1.2,0,1,1.18],this.led=null,this.efter(0)}lyktor(t,e){if(t!=="ogon"){super.lyktor(t,e);return}this.xM=null;let n=this.framl,i=Mv(this.c.sp_mal||"ingen"),r=this.lyktM=new le({map:i,roughness:.08,clearcoat:1,emissive:"#ffffff",emissiveMap:i,emissiveIntensity:.05});for(let o of[-1,1]){let a=new tt,l=new k(new Ue(.165,40,28),r),c=new k(new Ue(.184,36,14,0,6.283,0,1.36),this.lack),h=new k(new Ue(.18,36,10,0,6.283,2.25,.89),this.lack);l.rotation.y=-o*.1,c.rotation.order="YXZ",c.rotation.set(-o*.52,0,.12),h.rotation.z=.12,a.add(l,c,h),a.position.set(2.325,1.125,o*.53),n.add(a)}}huv(t){if(this.c.engine!=="v8"){super.huv(t);return}let e=new tt,n=D.krom,i=D.alu;this.parts.add(e),e.position.set(1.78,1.21,0),e.add(w(I(.62,.05,.4,.02,D.svart),0,.01,0),w(I(.52,.17,.27,.06,i),0,.12,0));for(let l=0;l<12;l++)e.add(w(I(.012,.185,.285,.06,n),-.23+l*.042,.12,0));e.add(w(I(.4,.05,.24,.015,n),-.02,.225,0));let r=me([[-.24,.24],[.22,.24],[.3,.3],[.27,.43],[.1,.45,-.1,.41],[-.24,.34,-.24,.24]],0,.34,n,.02);e.add(r,w(I(.03,.115,.31,.02,D.inre),.285,.345,0));for(let l of[-.1,0,.1]){let c=new k(new Ut(.047,.047,.008,24),ve("#d3201c"));c.rotation.z=Math.PI/2-.35,e.add(w(c,.302,.345,l))}let o=[];[[.2,.06],[.2,-.06],[.05,-.1],[-.03,0],[.05,.1]].forEach(([l,c])=>o.push(A(.3,l,c))),e.add(new k(new nn(new je(o,!0,"catmullrom",.3),60,.016,6,!0),D.gummi));let a=new k(new Ut(.062,.062,.05,24),n);a.rotation.z=Math.PI/2,e.add(w(a,.29,.14,0))}avgas(t){let e=this.c.sp_ror||"bak";this.eld=[],this.eldG?this.eldG.clear():(this.eldG=new tt,this.body.add(this.eldG));let n=this.pipes;if(n.position.set(0,0,0),t==="el")return;if(e==="bak"){G0.avgas.call(this,t),n.position.set(-.05,.08,0);return}let i=(r,o,a,l,c,h,u)=>{let f=new Is(new rs({map:Lu(),transparent:!0,depthWrite:!1,blending:ci,toneMapped:!1})),p=ei("#ff8a20",.5);f.center.set(.5,.06),f.renderOrder=7,f.visible=!1,f.position.set(r,o,a),p.position.set(r,o+.06,a),this.eldG.add(f,p),this.eld.push([f,p,c,this.eld.length*1.7])};for(let r of[-1,1])if(e==="upp"){let a=r*.8;n.add(wt([A(-.45+.02,.62,r*.6),A(-.45,.8,r*.98),A(-.45,1.1,r*1.04),A(-.45,1.3,r*1.02),A(-.45,1.62,r*1),A(-.45,1.98,r*1),A(-.45-.08,2.14,r*1)],.062,D.krom,60));let l=new k(new en(.054,24),D.inre);l.rotation.x=-Math.PI/2,l.rotation.y=.4,n.add(w(l,-.45-.083,2.145,r*1));let c=new k(new Ut(.078,.078,.5,26,1,!0),D.alu);n.add(w(c,-.45,1.6,r*1));for(let h=0;h<6;h++)n.add(w(I(.012,.05,.05,.01,D.inre),-.45,1.42+h*.07,r*(1+.066)));for(let h of[1.32,1.86])n.add(w(new k(new Ut(.082,.082,.03,26),D.svart),-.45,h,r*1));n.add(w(I(.05,.04,.16,.01,D.svart),-.45,1.3,r*.93)),i(-.45-.08,2.15,r,r,.55)}else for(let o=0;o<4;o++){let a=1.42+o*.155,l=A(a+.03,1.1,r*.82),c=A(a-.02,1.25,r*.95),h=A(a-.13,1.5,r*1.07);n.add(wt([l,A(a+.02,1.17,r*.89),c,h],.036,D.krom,24));let u=new k(new en(.031,18),D.inre);u.quaternion.setFromUnitVectors(A(0,0,1),h.clone().sub(c).normalize()),n.add(w(u,h.x-.004,h.y+.006,h.z+r*.002)),i(h.x,h.y,h.z,r,.42)}}puls(t,e){if(!this.eld||!this.eld.length)return!1;let n=Math.max(0,Math.min(1,(t-.42)/.35)),i=this.eldPa;return this.eldPa=n>0,!n&&!i?!1:(this.et=(this.et||0)+e*22,this.eld.forEach(([r,o,a,l])=>{let c=n*(.62+.24*Math.sin(this.et+l*3)+.2*Math.sin(this.et*2.3+l));r.visible=o.visible=c>.05,r.scale.set(a*.42*(.7+c*.3),a*c*1.25,1),r.material.rotation=.16*Math.sin(this.et*.7+l)+.18,o.scale.setScalar(.25+c*.5)}),!0)}vinge(t){let e=this.lv||(this.lv=new tt);e.parent||this.body.add(e),super.vinge(t)}egna(t,e,n){n("kjol",[t.sp_mal,t.sp_topp,t.head,t.roof,t.color],()=>{let i=this.kjol;i.clear(),t.sp_mal&&t.sp_mal!=="ingen"&&this.kaft(i,t),t.sp_topp&&t.sp_topp!=="ingen"&&this["topp_"+t.sp_topp](i,t),Bt(i)})}kaft(t,e){let n=e.sp_mal,i=e.head==="ogon"?.72:.5,[r,o]=V0(n),a=(c,h)=>this.hit([3.2,c,h],[-1,0,0]).x,l=(c,h,u,f,p)=>{let g;if(n==="skelett"){g=I(.05,f,p*1.9,.018,Pu),g.position.y=-u*f/2;let v=new tt;v.add(g),g=v}else{let v=new In(p,f,18);v.translate(0,-f/2,0),v.rotateX(Math.PI),v.translate(0,-f,0);let m=v.attributes.position;for(let x=0;x<m.count;x++){let y=-m.getY(x)/f;m.setX(x,m.getX(x)*.62+(n==="haj"?0:.05*y*y))}v.computeVertexNormals();let _=new k(v,Pu),d=new tt;d.add(_),u<0&&(d.scale.y=-1),g=d}g.position.set(a(h-u*.04,c)+.012,h,c),g.rotation.y=-Math.atan2(c*.22,1),t.add(g)};for(let[c,h]of[[r,1],[o,-1]]){let u=[];for(let p=0;p<=28;p++){let g=-i+2*i*p/28,v=Mc(c,g,i);u.push(A(a(v,g)+.006,v,g))}t.add(new k(new nn(new je(u),70,.03,10),yv));let f={haj:h>0?13:12,drake:h>0?11:10,tiger:h>0?9:8,skelett:10}[n];for(let p=0;p<f;p++){let g=(p+.5)/f*2-1,v=g*i*.93,m=Math.abs(g),_={haj:.135,drake:.1,tiger:.085,skelett:.115}[n]*(1-m*.35),d=i*.86/f;n==="drake"&&Math.abs(m-.45)<.5/f+.02&&(_*=2.1),n==="tiger"&&Math.abs(m-.55)<.7/f&&(_*=2.6,d*=1.25),h<0&&(_*=n==="tiger"||n==="drake"?.72:.82),l(v,Mc(c,v,i),h,_,d)}}if(n==="drake"||n==="tiger"){let c=o[0]+.05,h=me([[-.02,0],[.12,.03,.26,-.02],[.34,-.1,.335,-.13],[.24,-.055,.1,-.025],[-.02,-.03]],0,n==="tiger"?.24:.15,$({color:"#e2445a",roughness:.3,clearcoat:1}),.012);t.add(w(h,a(c,0)-.03,c+.01,0))}if(n==="drake")for(let c of[-1,1]){let h=new k(new Jt(.045,.022,10,24),this.lack);h.rotation.y=Math.PI/2-c*.3,t.add(w(h,a(1.03,c*.16)+.01,1.03,c*.16),w(qe(D.inre,.02,.035,.035),a(1.03,c*.16)+.004,1.03,c*.16))}if(n==="tiger"){let c=qe($({color:"#e98a94",roughness:.35,clearcoat:.8}),.05,.055,.1);t.add(w(c,a(1.02,0)+.02,1.02,0));for(let h of[-1,1])for(let u=0;u<3;u++)t.add(wt([A(a(.97,h*.2)+.01,.985-u*.03,h*.2),A(2.52,.995-u*.05,h*.46),A(2.5,.99-u*.085,h*.78)],.0065,Pu,16));for(let h of[-1,1]){let u=new k(new Ue(.17,28,16),this.lack);u.scale.set(.32,1,.85),u.rotation.x=h*.35;let f=new k(new Ue(.12,24,14),$({color:"#f6b8a8",roughness:.7}));f.scale.set(.28,1,.8),f.rotation.x=h*.35,t.add(w(u,.52,1.8,h*.52),w(f,.565,1.81,h*.535))}}if(n==="skelett")for(let c of[-1,1])t.add(w(qe(D.inre,.03,.055,.032),a(1.03,c*.06)+.004,1.03,c*.055))}topp_fena(t,e){let n=me([[.62,0],[.4,.1,.16,.46],[-.02,.72,-.3,.8],[-.36,.815,-.345,.77],[-.27,.42,-.4,.06],[-.42,.02,-.46,0]],0,.05,this.lack,.028);n.position.set(-1.2,1.27,-.025),t.add(n),t.add(w(qe(this.lack,.58,.05,.12),-1.14,1.29,0));let i=me([[.24,0],[.1,.1,0,.25],[-.1,.29],[-.11,.1,-.14,0]],0,.03,this.lack,.018);if(i.position.set(-2.06,1.27,-.015),e.wing==="ingen"&&t.add(i),e.sp_mal==="haj"||!e.sp_mal||e.sp_mal==="ingen")for(let r of[-1,1]){let o=me([[.3,0],[.1,.12,-.1,.42],[-.24,.47],[-.2,.22,-.26,0]],0,.03,this.lack,.016);o.rotation.x=r*1.95,t.add(w(o,-.08,.86,r*.95))}}topp_horn(t){let e=$({color:"#2a211a",roughness:.3,clearcoat:1});for(let n of[-1,1]){let i=new je([A(.42,1.7,n*.56),A(.42,1.8,n*.8),A(.46,1.9,n*.98),A(.56,2.1,n*1.05),A(.72,2.3,n*.96)]),r=60,o=new nn(i,r,1,18,!1),a=o.attributes.position,l=new F;for(let p=0;p<=r;p++){i.getPointAt(p/r,l);let g=.098*Math.pow(1-p/r,.72)+.004+(p<34&&p%5===0?.007:0);for(let v=0;v<=18;v++){let m=p*19+v;a.setXYZ(m,l.x+(a.getX(m)-l.x)*g,l.y+(a.getY(m)-l.y)*g,l.z+(a.getZ(m)-l.z)*g)}}o.computeVertexNormals(),t.add(new k(o,Ru)),i.getPointAt(.86,l);let c=l.clone();i.getPointAt(1,l);let h=.098*Math.pow(.14,.72)+.008,u=new k(new Ut(.004,h,c.distanceTo(l)+.01,16),e);u.position.copy(c).add(l).multiplyScalar(.5),u.quaternion.setFromUnitVectors(A(0,1,0),l.clone().sub(c).normalize()),t.add(u);let f=new k(new Ut(.115,.125,.07,26),D.krom);f.rotation.x=n*1.05,t.add(w(f,.42,1.73,n*.63))}}topp_taggar(t,e){let n=(i,r,o,a,l)=>{let c=new In(a*.3,a,5),h=new k(c,Ru);h.scale.z=.5,h.rotation.z=l,t.add(w(h,i,r+a*.42,o))};[[2.12,1.14,.16],[-.58,1.27,.3],[-.9,1.27,.36],[-1.24,1.27,.36],[-1.58,1.27,.31],[-1.9,1.27,.25],[-2.16,1.26,.18]].forEach(([i,r,o])=>n(i,r,0,o,.34)),e.roof==="inget"&&[[.5,1.755,.2],[.24,1.79,.27],[-.04,1.78,.29]].forEach(([i,r,o])=>n(i,r,0,o,.34));for(let i of[-1,1])for(let[r,o]of[[-.75,.17],[-1.15,.2],[-1.55,.2],[-1.95,.17]])n(r,1.23,i*.82,o,.3)}topp_flaggor(t){let e=Be(256,160),n=e.getContext("2d");for(let o=0;o<5;o++)for(let a=0;a<8;a++)n.fillStyle=(a+o)%2?"#101216":"#f6f7f9",n.fillRect(a*32,o*32,32,32);let i=new Ne(e);i.colorSpace=Se,i.anisotropy=4;let r=$({map:i,roughness:.7,side:Ee});for(let o of[-1,1]){rn(t,A(-.62,1.22,o*.78),A(-.8,2.22,o*.86),.014,D.krom),t.add(w(ne(.028,ve("#f5c02e"),14,10),-.804,2.235,o*.862));let a=new gn(.8,.46,34,12),l=a.attributes.position;for(let c=0;c<l.count;c++){let h=l.getX(c)+.4;l.setXYZ(c,-h,l.getY(c)-h*.1-.04*h*h,Math.sin(h*8+l.getY(c)*2)*.075*h*1.3)}a.computeVertexNormals(),t.add(w(new k(a,r),-.765,1.98,o*.845))}}topp_vingar(t){let e=$({color:new Kt(this.lack.color).multiplyScalar(.62),roughness:.45,clearcoat:.5,side:Ee}),n=this.lack,i=[[.1,0],[.36,.5],[.16,1.02],[-.3,1.16],[-.86,.98],[-1.1,.62],[-1.02,.22]];for(let r of[-1,1]){let o=new tt,a=new $e;a.moveTo(.1,0),a.quadraticCurveTo(.4,.3,.36,.5),a.quadraticCurveTo(.34,.84,.16,1.02),a.quadraticCurveTo(-.12,.92,-.3,1.16),a.quadraticCurveTo(-.5,.82,-.86,.98),a.quadraticCurveTo(-.8,.62,-1.1,.62),a.quadraticCurveTo(-.8,.34,-1.02,.22),a.quadraticCurveTo(-.6,.1,-.3,0),a.closePath();let l=new hn(a,{depth:.012,bevelEnabled:!1,curveSegments:14}),c=l.attributes.position;for(let p=0;p<c.count;p++)c.setZ(p,c.getZ(p)+r*.22*c.getY(p)**2*.6);l.computeVertexNormals(),o.add(new k(l,e));let h=p=>r*.132*p*p+.006,u=A(.36,.5,h(.5));o.add(wt([A(-.02,0,0),A(.22,.24,h(.24)),u],.04,n,20)),i.slice(2).forEach(([p,g])=>o.add(wt([u,A((u.x+p)/2+.02,(u.y+g)/2+.07,h((u.y+g)/2+.07)),A(p,g,h(g))],.019,n,20)));let f=new k(new In(.034,.16,12),Ru);f.rotation.z=-.5,o.add(w(f,.42,.61,h(.55))),o.rotation.x=r*.62,o.position.set(-1.02,1.25,r*.7),t.add(o)}}},V0=s=>({haj:[[.955,-.11],[.545,.17]],drake:[[.925,-.02],[.56,.2]],tiger:[[.9,.03],[.555,.23]],skelett:[[.945,-.05],[.56,.16]]})[s],yc=s=>{for(let t of[-1,1])s(t)};function bv(s,t){let e=s.front,n=t.head==="ogon"?.72:.5,[i,r]=V0(t.sp_mal),o=[];for(let l=0;l<=24;l++){let c=-n+2*n*l/24;o.push([c,Mc(i,c,n)])}for(let l=24;l>=0;l--){let c=-n+2*n*l/24;o.push([c,Mc(r,c,n)])}e.fill(o,t.sp_mal==="skelett"?"#0a0506":"#2a0408",It);let a=o.map(([l,c])=>[l*.62,.73+(c-.73)*.55]);e.fill(a,"#120103",It)}var z0=(s,t,e,n,i)=>{let r=[[-2.8,.3]];for(let o=0;o<=90;o++){let a=-2.8+5.6*o/90;r.push([a,e+n*Math.sin(a*2.1+.8)+(i?o%2?.028:-.028:0)])}r.push([2.8,.3]),s.side.fill(r,t),[s.front,s.rear].forEach(o=>o.fill([[-1.12,.3],[1.12,.3],[1.12,e-.02],[.5,e+.03,0,e+.03],[-.5,e+.03,-1.12,e-.02]],t))},Sv={haj(s){let t=s.side,e=s.top,n=t.g.createLinearGradient(0,t.map(0,1.25)[1],0,t.map(0,.55)[1]);n.addColorStop(0,"rgba(6,16,30,.50)"),n.addColorStop(.6,"rgba(6,16,30,0)"),t.fill([[-2.8,.5],[2.8,.5],[2.8,1.9],[-2.8,1.9]],n),e.fill([[-2.8,-.42],[2.8,-.3],[2.8,.3],[-2.8,.42]],"rgba(6,16,30,.28)"),z0(s,"#eef3f6",.79,.045);for(let i=0;i<5;i++){let r=.86-i*.115;t.line([[r,1.1],[r-.1,.95,r-.02,.76]],"#0a1420",.026,null),t.line([[r-.016,1.09],[r-.116,.95,r-.036,.77]],"rgba(255,255,255,.35)",.008,null)}for(let i=0;i<46;i++){let r=Math.sin(i*91.7)*.5+.5,o=Math.sin(i*47.3+2)*.5+.5,[a,l]=t.map(-2.2+r*2.5,.9+o*.24);t.g.fillStyle="rgba(255,255,255,.13)",t.g.beginPath(),t.g.ellipse(a,l,5+o*7,3+r*4,0,0,7),t.g.fill()}t.line([[-.9,.93],[-.5,.97,-.15,.9]],"rgba(10,16,24,.55)",.012,null),t.line([[-1,.88],[-.6,.92,-.2,.84]],"rgba(10,16,24,.55)",.01,null)},drake(s){let t=s.side,e=s.top,n=(r,o,a,l,c,h,u,f)=>{let p=0;for(let g=l;g<=c;g+=u,p++)for(let v=o-h;v<=a+h;v+=h){let[m,_]=r.map(v+p%2*h/2,g),d=Math.abs(r.map(h,0)[0]-r.map(0,0)[0])*.56,x=Math.abs(r.map(0,u)[1]-r.map(0,0)[1])*1.55,y=r.g.createLinearGradient(m-d,0,m+d,0);y.addColorStop(0,"rgba(0,0,0,.42)"),y.addColorStop(.45,"rgba(0,0,0,.04)"),y.addColorStop(1,"rgba(255,255,255,.30)"),r.g.fillStyle=y,r.g.beginPath(),r.g.moveTo(m+d,_-x*.55),r.g.quadraticCurveTo(m-d*.4,_-x*.6,m-d,_),r.g.quadraticCurveTo(m-d*.4,_+x*.6,m+d,_+x*.55),r.g.closePath(),r.g.fill(),r.g.strokeStyle="rgba(0,0,0,.40)",r.g.lineWidth=2,r.g.stroke()}};n(t,-2.6,2.6,.6,1.28,.15,.072),n(e,-2.6,2.6,-1,1,.15,.085),[s.front,s.rear].forEach(r=>n(r,-1,1,.6,1.2,.14,.072));let i=t.g.createLinearGradient(0,t.map(0,.8)[1],0,t.map(0,.5)[1]);i.addColorStop(0,"#ffd45a"),i.addColorStop(1,"#d98a12"),t.fill([[-2.8,.3],[2.8,.3],[2.8,.7],[0,.76],[-2.8,.7]],i);for(let r=-2.7;r<2.7;r+=.16)t.line([[r,.5],[r-.05,.62,r,.755]],"rgba(110,50,0,.65)",.012,null);t.line([[-2.8,.7],[0,.76],[2.8,.7]],"rgba(70,30,0,.7)",.014,null)},tiger(s){let t=s.side,e=s.top,n="#14100e",i=(o,a,l,c,h)=>t.fill([[o-c,a],[o-c*.6+h,(a+l)/2,o+h*.4,l],[o+c*1.1+h,(a+l)/2,o+c,a]],n);[2,1.72,.92,.62,.34,.06,-.24,-.55,-.8,-2.18].forEach((o,a)=>{i(o,1.32,.84+a%3*.07,.052,a%2?.1:-.08),i(o+.14,.52,.74+a%2*.06,.045,a%2?-.08:.08)}),[[2.2,.1],[1.95,.3],[1.7,.5],[1.5,.3],[.42,.5],[.2,.4],[-.05,.5],[-.5,.5],[-.85,.4],[-1.2,.5],[-1.55,.4],[-1.9,.5]].forEach(([o,a],l)=>yc(c=>e.fill([[o-.05,c*1],[o+.1,c*.72,o+(l%2?.06:-.03),c*(.62-a*.8)],[o+.2,c*.7,o+.06,c*1]],n))),z0(s,"#fdf3e2",.62,.02,!0),yc(o=>{for(let a=0;a<3;a++)s.front.fill([[o*.95,1-a*.1],[o*.8,1-a*.1,o*.74,.97-a*.1],[o*.82,.955-a*.1,o*.95,.95-a*.1]],n)})},skelett(s){let t=s.side,e=s.top,n="#f3eddd",i="rgba(60,40,20,.55)",r=(l,c)=>{t.line(l,i,c+.022,null),t.line(l,n,c,null),t.line(l.map(h=>h.map((u,f)=>f%2?u+c*.22:u)),"rgba(255,255,255,.75)",c*.22,null)},o=t.g.createLinearGradient(0,t.map(0,1.3)[1],0,t.map(0,.5)[1]);o.addColorStop(0,"rgba(0,0,0,.10)"),o.addColorStop(1,"rgba(0,0,0,.50)"),t.fill([[-2.8,.5],[2.8,.5],[2.8,1.25],[-2.8,1.25]],o);for(let l=0;l<7;l++){let c=.8-l*.215;r([[c,1.17],[c+.16,.98,c-.02,.68+l*.012]],.066)}r([[.98,1.175],[-2.25,1.165]],.03);for(let l=0;l<16;l++){let c=.92-l*.205;t.fill([[c-.05,1.135],[c+.05,1.135],[c+.062,1.215],[c-.062,1.215]],n),t.line([[c-.05,1.135],[c+.05,1.135],[c+.062,1.215],[c-.062,1.215]],i,.008,null,!0)}r([[-2.22,1.03],[-2.12,.8]],.058);{let[l,c]=t.map(1.98,.98);t.g.fillStyle=n;for(let[h,u,f]of[[0,0,26],[26,22,18],[22,-24,18]])t.g.beginPath(),t.g.arc(l+h,c+u,f,0,7),t.g.fill()}let a=(l,c)=>{e.fill([[l-.05,-c],[l+.05,-c],[l+.065,0,l+.05,c],[l-.05,c],[l-.035,0,l-.05,-c]],n),e.line([[l-.05,-c],[l+.05,-c],[l+.065,0,l+.05,c],[l-.05,c]],i,.008,null,!0)};for(let l=0;l<4;l++)a(1.52+l*.19,.1+l%2*.02);for(let l=0;l<5;l++)a(-.12+l*.15,.11);for(let l=0;l<9;l++)a(-2.15+l*.2,.12);yc(l=>{for(let c=0;c<7;c++){let h=-2+c*.24;e.line([[h,l*.14],[h+.12,l*.45,h-.02,l*.78]],i,.07,null),e.line([[h,l*.14],[h+.12,l*.45,h-.02,l*.78]],n,.05,null)}}),yc(l=>s.front.line([[l*.2,1.1],[l*.5,1.16,l*.82,1.02]],n,.035,null))}};_s.VY={hel:[.62,.1,[0,.42,0],14.4],head:[1,.08,[2.1,.92,.2],5.2],tail:[-2.2,.12,[-2.2,.95,.1],5.4],hood:[.95,.3,[1.75,1.24,0],5.4],roof:[.72,.18,[.1,1.72,0],6],wing:[-2.45,.18,[-1.8,1.5,0],7.4],wheels:[.32,.06,[1.5,.8,1.35],5.6],sp_mal:[.95,.08,[1.35,.8,0],7],sp_topp:[.7,.16,[-.35,1.55,0],9],sp_ror:[.7,.16,[.55,1.45,.4],8.2],sp_fjad:[.62,.02,[0,0,0],11]};_s.LUCKVY={dorr:[.55,.1],motor:[.95,.32],bak:[.7,.07]};_s.FLIK={special:[.8,.1],chassi:[.42,.04]};_s.kon=[2.42,1.05,.6];Yn.VY.skrot=[1.3,.06,[0,.9,0],8];Bi.VY.skrot=[1.3,.06,[0,.9,0],8.4];G0.constructor.VY.skrot=[1.3,.06,[0,.6,0],7.4];var W0=[-1.336,1.336],Tv=[.404,.404],wv=-2.5,Av=3,Ev=3,Cv=1.2,qs=-2.16,kr=2.58,bc=.72,xs=[1.5,.9,.3,-.3,-.9,-1.5],Gn={fram:.6,off:-3.22,hx:-2.44,hy:.55},Rv=[[.3,0],[.3,.6],[.3,.92],[.34,.985],[.62,1.012],[1.05,1.015],[1.45,1],[1.8,.97],[1.96,.94],[2.055,.86],[2.09,.62],[2.1,.3],[2.1,0]],X0=s=>1-.035*Math.max(0,(s-1.7)/.88)**2-.02*Math.max(0,(-s-1.5)/.66)**2,$o=s=>un(Rv.map(t=>[t[0],t[1]*X0(s)]),64),Pv=[[1.95,0],[1.95,.6],[1.955,.92],[2.03,.985],[2.3,.975],[2.52,.955],[2.68,.92],[2.775,.84],[2.81,.6],[2.82,.3],[2.82,0]],Iv=s=>un(Pv.map(t=>[t[0],t[1]*X0(s)]),48),q0=(s,t)=>Ke(s,qs,-1,t,1.2,.1,.09,.015,.015),Y0=(s,t)=>Qn($o(s),t),Lv=(s,t)=>ti($o(s),t),Dv=()=>Sn(qs,kr,96,14,$o,q0,(s,t)=>Ke(s,kr,1,t,1.2,.15,.1,.05,-.095),64),Nv=()=>Sn(qs,kr-.07,60,12,Iv,(s,t)=>Ke(s,qs,-1,t,2.36,.1,.16,.015,0),(s,t)=>Ke(s,kr-.07,1,t,2.36,.13,.17,.05,-.1),48),Uv=()=>Sn(qs,Gn.fram,60,14,$o,q0,null,64),H0={namn:"buss",skift:[1.825,2.445,2.4],WX:W0,WR:Tv,ARCH:[.47,.47],X0:wv,X1:Av,Y1:Ev,Z1:Cv,DORR:null,luckor:[{g:"dorr",typ:"sida",sidor:[1],p:[[1.85,.375],[2.139,.375],[2.139,1.79],[1.85,1.79]],nav:[2,1,1],vrid:(s,t,e,n)=>s.position.set(n[0]-.27*Math.max(0,t-.25)/.75,n[1],n[2]+.075*Math.min(1,t*4))},{g:"dorr",typ:"sida",sidor:[1],p:[[2.141,.375],[2.43,.375],[2.43,1.79],[2.141,1.79]],nav:[2.3,1,1],vrid:(s,t,e,n)=>s.position.set(n[0]+.2*Math.max(0,t-.25)/.75,n[1],n[2]+.075*Math.min(1,t*4))},{g:"motor",typ:"bak",lim:-2.12,p:[[-.1,.52],[.7,.52],[.7,1.05],[-.1,1.05]],nav:[-2.24,1.055,0],vrid:(s,t)=>s.rotation.set(0,0,-1.35*t)}],txt:[.42,.66,.48,.13],emb:[-1.98,.84,.12,.05],hyttBak:qs-.004,hyttFram:kr-.066,fram:kr+.004,bak:qs-.004,botten:.33,ler:1,kantY:.305,kupe:"",topY:Lv,sideZ:Y0,bodyGeo:Dv,cabGeo:Nv},Du={},Z0=(s,t)=>Du[s]||(Du[s]=$({color:s,roughness:t||.8})),Dn=(s,t,e,n,i,r,o,a)=>{let l=ne(1,Z0(t),14,10);return l.scale.set(s*(r||1),s*(o||1),s*(a||1)),w(l,e,n,i)},Fv=["#f0c8a0","#c98a5e","#8a5a3a","#e6b48c"],Ov=["#4a2a16","#d9a13a","#1c1614","#a8481f","#8b8f96"],$0=["#e8473c","#2f6fd6","#f5c02e","#43b55a","#9a5bd6","#2bb3b1"];function Nu(s){let t=new tt,e=Fv[s%4],n=Ov[s%5],i=$0[s%6];t.add(Dn(.17,i,-.12,.62,0,.9,1.35,1.2),Dn(.125,e,-.08,.93,0),Dn(.134,n,-.105,.965,0,1,.92,1.02),Dn(.022,e,.05,.92,0));for(let r of[-1,1])t.add(Dn(.016,"#1a1214",.038,.945,r*.042));if(s%3===1)for(let r of[-1,1])t.add(Dn(.05,n,-.13,.92,r*.14,1,1.7,1));return s%4===2&&t.add(Dn(.13,i,-.1,1.035,0,1.05,.55,1.05),Dn(.035,"#f4f6f8",-.1,1.12,0)),t}function Uu(s){let t=s%6,e=new tt,n=["#e8943c","#8a5a2b","#f4f1ec","#6cc04a","#ffa9b8","#9c9cae"][t],i=["#fff1dc","#d9b083","#ffffff","#d3f0b8","#ff86a0","#d8d8e2"][t];if(e.add(Dn(.17,$0[(s*5+1)%6],-.12,.62,0,.9,1.35,1.2),Dn(.145,n,-.08,.94,0),Dn(.07,i,.045,.9,0,.9,.75,1.1)),t!==3&&e.add(Dn(.022,t===4?"#c4506e":"#1a1214",.105,.915,0,.8,.8,1.2)),t!==3)for(let o of[-1,1])e.add(Dn(.018,"#1a1214",.048,.985,o*.055));let r=(o,a,l,c,h,u,f)=>{for(let p of[-1,1])e.add(Dn(f||.05,u||n,-.1,.94+o,p*a,l,c,h))};if(t===0)for(let o of[-1,1]){let a=new k(new In(.05,.12,10),Z0(n));a.rotation.x=o*.25,e.add(w(a,-.09,1.1,o*.085))}if(t===1&&r(.125,.105,.6,1,1),t===2&&r(.24,.055,.5,2.6,.75),t===3){r(.135,.075,1,1,1);for(let o of[-1,1])e.add(Dn(.028,"#ffffff",-.062,1.085,o*.075),Dn(.016,"#1a1214",-.038,1.088,o*.075))}return t===4&&r(.12,.09,.5,.9,.8),t===5&&r(-.01,.145,.8,1.8,.55,"#6e6e80"),e}var Qi=class extends An{constructor(t){super(t),this.U.uTx={value:.42},this.U.uNo={value:1};let e=this.glas=new k(this.skal.geometry,Hs(this.sheets,this.U,!1,"ruta",0,H0));e.renderOrder=4,this.body.add(e),this.slap=new tt,this.slap.position.set(Gn.hx,Gn.hy,0),this.inre2=new tt,this.inre2.position.set(Gn.off-Gn.hx,-Gn.hy,0),this.slap.add(this.inre2),this.body.add(this.slap),this.slapK=1,this.slapSpin=[],this.vg=new tt,this.pass=new tt,this.body.add(this.pass),this.upp=new tt,this.upp.position.y=bc,this.body.add(this.upp),this.bakre=[this.rum.motor,this.gang.find(n=>n.l.g==="motor").o].concat(this.body.children.filter(n=>(n.isSprite||n.isMesh&&n.material&&Object.values(this.L).includes(n.material))&&n.position.x<-2)),this.klimat()}get F(){return H0}get metall(){return .12}get zoom(){return .9}get hjulM(){return[[.865,.3],[.865,.27]]}arken(t,e){kv(t,e)}set(t,e){let n=t.sp_modell,i=n==="led",r=n==="dubbel";this.dub=r,this.ledd=i,super.set(t,e),this.hytt.visible=this.ruta.visible=this.upp.visible=r,this.slap.visible=i,this.led=i?{h:-Gn.hx,a:Gn.hx-(W0[0]+Gn.off)}:null,this.avx=i?Gn.off:0,this.mitt=i?[-1.37,1.56,0]:r?[.22,1.1,.34,1.2]:[.22,1.04,0];let o=i?this.inre2:this.body;[...this.bakre,this.pipes,this.vg].forEach(l=>{l.parent!==o&&o.add(l)}),this.taket.position.y=this.ac.position.y=r?bc:0,this.U.uTx.value=i?.03:.42,this.U.uNo.value=i||t.livery==="flammor"?0:1;let a=!!(e&&e.natt&&e.drive);this.innM.emissiveIntensity=a?2.2:.55,a!==this._natt&&(this._natt=a,[...Object.values(Du),this.stM].forEach(l=>{l.emissive.copy(l.color),l.emissiveIntensity=a?.32:0}))}fixed(){let t=this.body,e=D.svart;for(let n of[-1,1]){t.add(wt([A(2.6,1.9,n*.8),A(2.8,1.93,n*.93),A(2.95,1.84,n*1.04),A(2.96,1.66,n*1.07)],.022,e,24),w(I(.09,.36,.19,.05,e),2.95,1.47,n*1.075),w(I(.012,.31,.15,.03,D.krom),2.902,1.47,n*1.075)),t.add(w(I(.02,.02,.02,.004,e),2.75,1,n*.3));let i=this.hit([4,1.1,n*.52],[-1,0,0]),r=this.hit([4,1.44,n*.1],[-1,0,0]);t.add(wt([A(i.x+.015,1.03,n*.45),A(i.x+.02,1.1,n*.43),A(r.x+.02,1.44,n*.06)],.01,e,12))}t.add(w(I(.05,.05,1.1,.02,D.krom),2.735,.575,0))}klimat(){let t=this.ac=new tt,e=$({color:"#d5dae0",roughness:.4,clearcoat:.3});this.body.add(t);let n=I(1.35,.15,1,.06,e);t.add(w(n,-.85,2.15,0));for(let i=0;i<9;i++)t.add(w(I(.05,.012,.72,.004,D.inre),-.42-i*.108,2.226,0));for(let i of[-1,1])for(let r=0;r<8;r++)t.add(w(I(.06,.06,.008,.003,D.inre),-.46-r*.108,2.15,i*.5));t.add(w(I(.5,.035,.56,.015,e),.72,2.11,0)),Bt(t)}inside(){let t=this.inre=new tt,e=$({color:"#2a2e35",roughness:.85}),n=$({color:"#2f5fae",roughness:.75}),i=$({color:"#f5c02e",roughness:.35,clearcoat:.6}),r=this.innM=new le({color:"#fff6e0",emissive:"#ffeac0",emissiveIntensity:.55});this.body.add(t);let o=(x,y,b,S)=>{let M=I(.09,.46,.34,.04,n),T=I(.07,.1,.22,.03,n);M.rotation.z=.12,x.add(w(I(.34,.1,.34,.04,n),y+.02,S+.34,b),w(M,y-.17,S+.6,b),w(T,y-.205,S+.87,b))},a=(x,y,b,S)=>{for(let M of y)for(let T of[-1,1])for(let R of S||[.4,.76])o(x,M,T*R,b)};this.satsa=a,this.stM=n,t.add(w(I(4.5,.04,.96,.01,e),.15,.46,0),w(I(.6,.04,1.92,.01,e),2.14,.455,0),w(I(1.55,.04,1.92,.01,e),0,.455,0)),a(t,xs.slice(1),.6);for(let x of[1.62,.62,-.6,-1.8])for(let y of[-1,1])t.add(wt([A(x,.48,y*.2),A(x,1.96,y*.2)],.016,i,4));for(let x of[-1,1])t.add(wt([A(-2,1.86,x*.24),A(1.8,1.86,x*.24)],.013,i,6),w(I(4,.02,.1,.008,r),0,2.045,x*.5));t.add(w(I(.34,.42,1.72,.08,e),2.44,.78,0),w(I(.1,.52,.46,.05,n),1.78,1.1,-.5),w(I(.42,.12,.46,.05,n),1.98,.86,-.5),w(I(.03,1,.75,.01,e),1.6,.98,-.55));let l=new tt,c=new k(new Jt(.2,.018,10,32),D.svart);c.rotation.y=Math.PI/2,l.add(c,I(.03,.06,.38,.01,D.svart)),l.rotation.z=-.95,t.add(w(l,2.3,1.1,-.5)),Bt(t);let h=this.forare=new tt,u=bi("#e6b48c","#4a2a16","#27406e",!1),f=$({color:"#1c2f57",roughness:.6}),p=new k(new Ut(.145,.125,.07,26),f),g=I(.13,.012,.18,.006,D.svart);u.scale.setScalar(1.05),u.position.set(1.93,.62,-.5),h.add(u,w(p,1.82,1.69,-.5),w(g,1.965,1.66,-.5)),t.add(h);let v=(x,y)=>{let b=Be(x,y),S=new Ne(b);return S.colorSpace=Se,S.anisotropy=4,{c:b,t:S,m:new cn({map:S,toneMapped:!1})}};this.sk={lang:v(640,96),kort:v(160,96)};let m=(x,y,b,S,M,T,R,P,N)=>{let V=new tt;V.add(w(I(x+.03,y+.03,.03,.012,D.svart),0,0,-.014),w(new k(new gn(x,y),b),0,0,.0045)),V.rotation.order="YXZ",V.rotation.set(P,R,0),V.position.set(S,M,T),N.add(V)},_=this.hit([4,1.855,0],[-1,0,0]);m(1.1,.165,this.sk.lang.m,_.x+.008,1.855,0,Math.PI/2,-.1,this.body);for(let x of[-1,1])m(1,.15,this.sk.lang.m,.92,1.855,x*(Y0(.92,1.855)+.012),x>0?0:Math.PI,-.13,this.body);this.bakS=new tt;let d=this.hit([-4,1.7,0],[1,0,0]);m(.27,.16,this.sk.kort.m,d.x-.012,1.855,0,-Math.PI/2,0,this.bakS),this.body.add(this.bakS)}skylta(t){let e={1:"Centrum",4:"Stranden",7:"Zoo",12:"Lekparken",23:"Flygplatsen",99:"Specialtur"},n=(i,r)=>{let o=i.c.getContext("2d"),a=i.c.width;o.fillStyle="#0c0b09",o.fillRect(0,0,a,96),o.fillStyle="#ffae1a",o.font="800 74px Arial, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(r,a/2,52,a-24),o.fillStyle="rgba(0,0,0,.38)";for(let l=0;l<a;l+=6)o.fillRect(l,0,1.6,96);for(let l=0;l<96;l+=6)o.fillRect(0,l,a,1.6);i.t.needsUpdate=!0};n(this.sk.lang,t+" "+(e[t]||"")),n(this.sk.kort,t)}get motP(){return[-1.93,.4,0,.8]}utrymmen(){let t=this.rum.motor,e=$({color:"#15171b",roughness:.85});t.add(w(I(.62,.02,1.4,.01,e),-1.92,.385,0),w(I(.02,.62,1.4,.01,e),-1.6,.7,0),w(I(.62,.02,1.4,.01,e),-1.92,1.005,0));for(let n of[-1,1])t.add(w(I(.62,.62,.02,.01,e),-1.92,.7,n*.7));t.add(w(I(.22,.22,.16,.02,$({color:"#20242a",roughness:.5})),-2.05,.51,.54),w(I(.225,.03,.165,.01,$({color:"#e8473c",roughness:.4})),-2.05,.625,.54),w(new k(new Ut(.09,.09,.3,28),$({color:"#e9eef0",roughness:.3})),-2.02,.56,-.52))}lampplats(){let t=[];for(let e of[-1,1])t.push(["ind",.13,.035,[4,.595,e*.76],[-1,0,0],.55,"#ff9a20"],["ind",.11,.04,[-4,.7,e*.85],[1,0,0],.5,"#ff9a20"],["rev",.11,.036,[-4,.645,e*.85],[1,0,0],.55,"#ffffff"],["dimF",.1,.05,[4,.5,e*.74],[-1,0,0],.6,"#fff0b0"]);return t.push(["dimR",.16,.035,[-4,.52,.62],[1,0,0],.6,"#ff2a18"]),t}get spegelBlink(){return[2.99,1.33,1.08]}get skenF(){return[2.84,.745,.72]}get skenB(){return[-2.36,.93,.86]}egna(t,e,n){let i=t.sp_modell;n("skylt",t.sp_skylt,()=>this.skylta(t.sp_skylt||"4")),this.bakre&&!this.bakre.includes(this.bakS)&&this.bakre.push(this.bakS),n("pass",[t.sp_pass,i],()=>{let r=t.sp_pass==="djur"?Uu:Nu,o=!t.sp_pass||t.sp_pass==="tom",a=(u,f,p,g,v)=>{if(o)return;let m=g;for(let _ of f)for(let d of[1,-1]){let x=r(m++);x.scale.setScalar(v),x.position.set(_+.11,p,d*.72),u.add(x)}},l=this.pass;l.clear(),a(l,xs.slice(1),.61,1,.98),Bt(l);let c=this.upp;c.clear(),i==="dubbel"&&(this.satsa(c,xs,.86,[.34,.7]),c.add(w(I(4.4,.02,1.7,.01,$({color:"#2a2e35",roughness:.85})),.1,1.41,0),w(I(3.8,.015,.1,.006,this.innM),0,2.05,0)),a(c,xs,.83,4,.92),Bt(c));let h=this.inre2;if(this.slapP&&h.remove(this.slapP),this.slapP=null,i==="led"){let u=this.slapP=new tt;this.satsa(u,xs.slice(2),.6);let f=$({color:"#2a2e35",roughness:.85});u.add(w(I(2.7,.04,.96,.01,f),-.78,.46,0),w(I(1.3,.04,1.92,.01,f),-.12,.455,0),w(I(2.5,.02,.1,.008,this.innM),-.8,2.045,.5),w(I(2.5,.02,.1,.008,this.innM),-.8,2.045,-.5)),a(u,xs.slice(2),.61,3,.98),Bt(u),h.add(u)}}),n("led",[i,this.key.hjul,this.key.hus,this.lift],()=>{let r=this.inre2;if(this.ldel&&r.remove(this.ldel),this.bal&&this.slap.remove(this.bal),this.ldel=this.bal=null,this.slapSpin=[],i!=="led")return;let o=this.ldel=new tt,a=this.sg||(this.sg=Uv()),l=new k(a,this.glas.material);l.renderOrder=4,o.add(new k(a,this.skal.material),l);{let g=this.arch,v=this.arch=new tt;this.hjulhus(this._ra),this.arch=g;let m=new Xn;[...v.children].forEach(_=>{m.setFromObject(_).max.x>0&&v.remove(_)}),Bt(v),o.add(v)}this.wheels.children.slice(0,2).forEach((g,v)=>{let m=g.clone();m.position.y-=this.lift,o.add(m),this.slapSpin.push([m.children[0],v?1:-1])}),r.add(o);let c=-2.13-Gn.hx,h=Gn.fram+Gn.off-.05-Gn.hx,u=24,f=[];for(let g=0;g<=u;g++)f.push(h+(c-h)*g/u);let p=ui(f,(g,v)=>$o(0).map(m=>{let _=v%2?.985:.925;return[1.2+(m[0]-1.2)*_-Gn.hy,m[1]*_]}),64);this.bal=new k(p,this.balM||(this.balM=$({color:"#23262b",roughness:.85,side:Ee}))),this.slap.add(this.bal)})}hjulhus(t){this._ra=t,super.hjulhus(t)}takPlats(){return[1.52,2.095]}vinge(t){let e=this.parts,n=this.parts=new tt;super.vinge(t,.02,1.215+(this.dub?bc:0)),this.parts=e,Bt(n),this.vg.clear(),this.vg.add(n)}huv(t){if(t==="standard")return;let e=this.parts.children.length;super.huv(t,t==="ventiler"?-.7:-.62,1.425,.17),this.dub&&this.parts.children.slice(e).forEach(n=>{n.position.y+=bc})}avgas(t){super.avgas(t),this.pipes.position.set(.03,-.075,.3),this.pipes.scale.setScalar(1)}lyktor(t){let e=this.framl;if(this.lyktM=null,t!=="rund"&&t!=="retro")return;let n=this.lyktM=new le({color:"#e9eef2",roughness:.12,clearcoat:1,emissive:"#fff4d8",emissiveIntensity:.05}),i=t==="rund"?.115:.135;for(let r of[-1,1]){let o=new tt,a=ne(1,n,32,18),l=new k(new Ut(i*1.06,i*.8,i*.9,36),D.svart),c=this.hit([4,.76,r*.72],[-1,0,0]);a.scale.set(i*.95,i*.95,i*.34),l.rotation.x=Math.PI/2,l.position.z=-i*.45,o.add(new k(new Jt(i,i*(t==="retro"?.2:.12),14,44),D.krom),a,l),o.position.set(c.x+.015,.76,r*.72),o.rotation.y=Math.PI/2-r*.1,e.add(o),t==="retro"&&e.add(w(I(.09,.028,.3,.012,D.krom),c.x+.02,.915,r*.71))}if(t==="retro")for(let r of[.7,.82])e.add(w(I(.03,.028,.95,.012,D.krom),2.755-(r-.7)*.1,r,0))}static mini(t,e){return t.sp_modell==="led"&&!(e==="hel"||e==="sp_modell"||e==="livery")?Object.assign({},t,{sp_modell:"vanlig"}):t}};function kv(s,t){let e=s.side,n=s.top,i=s.front,r=s.rear,o="#070b10",a="rgba(0,0,0,.85)",l="#1b1e22",c=t.sp_modell==="led",h=(m,_,d,x,y,b,S,M)=>{let T=b;m.fill([[_+T,x],[d-T,x],[d,x,d,x+T],[d,y-T],[d,y,d-T,y],[_+T,y],[_,y,_,y-T],[_,x+T],[_,x,_+T,x]],S,M)};ni(s,t.livery,{tx:c?.03:.42,ty:.68,tty:.655,px:84,by:.77,hx:.25,fl:[1,.12,.95,.28]}),e.fill([[-2.5,1.005],[3,1.005],[3,1.055],[-2.5,1.055]],"#f4f6f8"),e.fill([[-2.5,0],[3,0],[3,.47],[-2.5,.47]],l,It),e.line([[-2.5,.478],[3,.478]],"#aab1ba",.01);for(let m of[-.72,-.12,.56])e.line([[m,.5],[m,.985]],"rgba(0,0,0,.35)",.006);e.line([[-1.92,.5],[-1.92,.985]],a,.007,ce);for(let m=0;m<4;m++)e.line([[-2.12,.56+m*.035],[-1.98,.56+m*.035]],"#0a0b0d",.012,It);e.fill([[-2.6,1.1],[1.84,1.1],[1.84,1.765],[-2.6,1.765]],"#08090b",Wt);for(let m of xs)h(e,m-.272,m+.272,1.135,1.735,.05,o,Fe);h(e,-2.1,-1.8,1.135,1.735,.05,o,Fe),h(e,1.835,2.445,.36,1.8,.03,"#0b0c0f",It);for(let[m,_]of[[1.862,2.128],[2.152,2.418]])h(e,m,_,.4,1.775,.03,"#16181c",It),h(e,m+.035,_-.035,.52,1.74,.04,o,Fe);e.line([[2.112,.95],[2.112,1.25]],"#f5c02e",.014),e.line([[2.168,.95],[2.168,1.25]],"#f5c02e",.014),e.fill([[2.44,1],[3,1],[3,1.8],[2.44,1.8]],"#08090b",Wt),e.fill([[-2.6,2.1],[3,2.1],[3,2.6],[-2.6,2.6]],"#08090b",Wt);for(let m of[...xs,2.12])h(e,m-.272,m+.272,2.13,2.572,.05,o,Fe);h(e,-2.1,-1.8,2.13,2.572,.05,o,Fe),e.line([[-2.5,2.01],[3,2.01]],"rgba(0,0,0,.35)",.008);{let[m,_]=ii[t.engine],[d,x]=e.map(-1.98,.84);e.g.fillStyle="#f4f6f8",e.g.beginPath(),e.g.roundRect(d-40,x-16,80,32,8),e.g.fill(),Mn(e,m,-1.98,.838,28,_)}n.line([[-1.9,-.86],[2.3,-.86]],"rgba(0,0,0,.25)",.008),n.line([[-1.9,.86],[2.3,.86]],"rgba(0,0,0,.25)",.008),i.fill([[-1.2,0],[1.2,0],[1.2,.47],[-1.2,.47]],l,It),i.fill([[-1.2,.985],[1.2,.985],[1.2,1.985],[-1.2,1.985]],"#08090b",Wt),h(i,-.86,.86,1.03,1.755,.09,o,Fe),i.fill([[-.4,.635],[.4,.635],[.4,.8],[-.4,.8]],"#0a0c0f",It);for(let m=0;m<4;m++)i.line([[-.37,.66+m*.038],[.37,.66+m*.038]],"#3a424c",.012);i.fill([[-.24,.355],[.24,.355],[.24,.445],[-.24,.445]],"#f3f5f7");{let[m,_]=i.map(0,.4);i.g.save(),i.g.translate(m,_),i.g.scale(-1,1),i.g.fillStyle="#15171b",i.g.font="900 38px Arial, sans-serif",i.g.textAlign="center",i.g.textBaseline="middle",i.g.fillText("BUS 747",0,0),i.g.restore()}i.fill([[-1.2,2.1],[1.2,2.1],[1.2,2.62],[-1.2,2.62]],"#08090b",Wt),h(i,-.8,.8,2.135,2.585,.08,o,Fe);let u=t.head,f="#fffdf4";for(let m of[-1,1]){let _=(d,x,y,b,S,M)=>i.fill([[m*d,y],[m*x,y],[m*x,b],[m*d,b]],S,M);if(u!=="rund"&&u!=="retro"&&_(.52,.94,.645,.865,"#0a0c0f",Wt),u==="fyrkant"){_(.56,.87,.675,.835,"#39424c",Wt),_(.58,.85,.693,.817,f,Et);for(let d=1;d<4;d++)i.line([[m*(.58+d*.0675),.69],[m*(.58+d*.0675),.82]],"rgba(80,90,100,.6)",.006)}if(u==="kvadrat")for(let d of[.555,.725])_(d,d+.145,.685,.83,"#39424c",Wt),_(d+.016,d+.129,.7,.815,f,Et);if(u==="smal"){i.line([[m*.56,.83],[m*.89,.835]],f,.022,Et),i.line([[m*.89,.835],[m*.87,.69]],f,.018,Et);for(let d of[.62,.74])_(d,d+.07,.69,.76,f,Et)}}r.fill([[-1.2,0],[1.2,0],[1.2,.47],[-1.2,.47]],l,It),r.fill([[-1.2,1.1],[1.2,1.1],[1.2,1.97],[-1.2,1.97]],"#08090b",Wt),h(r,-.8,.8,1.15,1.74,.08,o,Fe),r.line([[-.7,1.05],[-.7,.52],[.7,.52],[.7,1.05]],a,.01,ce,!0);for(let m=0;m<5;m++)r.line([[-.5,.57+m*.036],[.5,.57+m*.036]],"#0a0b0d",.018,It);r.fill([[-.26,.82],[.26,.82],[.26,.92],[-.26,.92]],"#f3f5f7"),Mn(r,"BUS 747",0,.87,42,"#15171b"),r.fill([[-1.2,2.1],[1.2,2.1],[1.2,2.62],[-1.2,2.62]],"#08090b",Wt),h(r,-.8,.8,2.135,2.585,.08,o,Fe);let p="#ff1a14",g=t.tail,v=(m,_,d,x)=>{let[y,b]=r.map(m,_);[[d,x||p,Et],[d*.62,"#2a0305",Wt],[d*.34,x||p,Et]].forEach(([S,M,T])=>{r.g.fillStyle=M,r.k.fillStyle=T,[r.g,r.k].forEach(R=>{R.beginPath(),R.arc(y,b,S,0,7),R.fill()})})};for(let m of[-1,1]){let _=(d,x,y,b,S,M)=>r.fill([[m*d,y],[m*x,y],[m*x,b],[m*d,b]],S,M);_(.755,.945,.755,1.09,"#1a0304",Wt),g==="fyrkant"&&(r.line([[m*.785,.8],[m*.91,.8],[m*.91,1.055],[m*.785,1.055]],p,.02,Et,!0),_(.82,.875,.86,.995,p,Et)),g==="torn"&&[[1.035,p],[.925,"#ff8a10"],[.815,"#ffffff"]].forEach(([d,x])=>{let[y,b]=r.map(m*.85,d);r.g.fillStyle=x,r.k.fillStyle=Et,[r.g,r.k].forEach(S=>{S.beginPath(),S.arc(y,b,20,0,7),S.fill()})}),g==="rund"&&v(m*.85,.925,36),g==="dubbel"&&(v(m*.85,1.005,30),v(m*.85,.84,30))}}Qi.VY={hel:[.62,.12,[0,1.06,0],11.4],head:[1,.06,[2.4,.9,.2],5],tail:[-2.2,.08,[-2.1,.98,.1],5.4],hood:[.75,.42,[.7,2.1,0],5.6],roof:[.72,.2,[1.45,2.12,0],5.4],wing:[-2.45,.2,[-1.8,2.3,0],6.4],wheels:[.2,.05,[1.336,.43,.85],2.9],sp_skylt:[.22,.05,[.92,1.76,.9],3.7],sp_pass:[.42,.06,[.1,1.42,.8],6]};Qi.LUCKVY={dorr:[.5,.08],motor:[-2,.16]};Qi.kon=[2.98,.75,.7];var Bv=[-1.45,1.62],zv=[.44,.44],Gv=-3,Vv=3,Hv=2.6,Wv=1.2,Sc=-2.62,Fu=2.52,Si=.66,Xv=[[.44,0],[.44,.6],[.44,.94],[.48,1],[.7,1.02],[1.05,1.022],[1.45,1.02],[1.8,1.015],[2.02,1.005],[2.09,.955],[2.11,.72],[2.115,.3],[2.115,0]],qv=(s,t,e)=>{let n=Math.max(0,Math.min(1,(s-t)/(e-t)));return n*n*(3-2*n)},Ou=s=>{let t=qv(s,Si-.03,Si+.03),e=Math.exp(-(((s-Si)/.022)**2))*.03,n=1-.03*Math.max(0,(s-1.7)/.82)**2;return un(Xv.map(i=>[i[0]>1.2?1.2+(i[0]-1.2)*(1-.075*t)-e*(i[0]>2?1:0):i[0],i[1]*(1-.014*t)*n-(i[1]>.5?e:0)]),64)},Yv=(s,t)=>Qn(Ou(s),t),Zv=(s,t)=>ti(Ou(s),t),$v=()=>Sn(Sc,Fu,130,14,Ou,(s,t)=>Ke(s,Sc,-1,t,1.25,.07,.055,.008,0),(s,t)=>Ke(s,Fu,1,t,1.2,.13,.09,.05,-.075),64),Jv=()=>ui([.1,.2],()=>[[1,0],[1,.05],[1.05,.05],[1.05,0]],3),Tc=[[-.1,.56,.58,1.52],[-.86,-.18,.58,1.52],[-1.99,-.94,1.03,1.52],[-2.55,-2.05,.58,1.52]];var Kv=([s,t,e,n])=>({g:"bak",typ:"sida",z:.8,p:[[s,e],[t,e],[t,n],[s,n]],nav:[(s+t)/2,n,1],vrid:(i,r)=>{i.scale.set(1,1-.94*r,1)}}),J0={namn:"brand",WX:Bv,WR:zv,ARCH:[.52,.52],X0:Gv,X1:Vv,Y1:Hv,Z1:Wv,DORR:null,spegelPa:0,luckor:[{g:"dorr",typ:"sida",z:.8,p:[[2.385,.6],[2.385,1.9],[1.56,1.9],[1.56,.6]],nav:[2.385,1.2,.96],vrid:(s,t,e)=>s.rotation.set(0,e*1.1*t,0)},{g:"dorr",typ:"sida",z:.8,p:[[1.44,.56],[1.44,1.9],[.77,1.9],[.77,.56]],nav:[1.44,1.2,1],vrid:(s,t,e)=>s.rotation.set(0,e*1*t,0)},{g:"motor",typ:"fram",lim:2.5,p:[[-.1,.635],[.5,.635],[.5,1.115],[-.1,1.115]],nav:[2.7,1.115,0],vrid:(s,t)=>s.rotation.set(0,0,1.75*t)},...Tc.map(Kv),{g:"bak",typ:"bak",lim:-2.55,p:[[-.1,.62],[.6,.62],[.6,1.6],[-.1,1.6]],nav:[-2.68,1.6,0],vrid:(s,t)=>s.scale.set(1,1-.94*t,1)}],txt:[-1,1.925,1.1,.1],emb:[-2.3,1.925,.12,.05],hyttBak:-99,fram:Fu+.004,bak:Sc-.004,botten:.47,ler:1,kantY:.445,kupe:"",topY:Zv,sideZ:Yv,bodyGeo:$v,cabGeo:Jv},K0="#e8f03a",vs=class extends An{constructor(t){super(t);let e=this.glas=new k(this.skal.geometry,Hs(this.sheets,this.U,!1,"ruta",0,J0));e.renderOrder=4,this.body.add(e),this.hytt.visible=this.ruta.visible=!1}get F(){return J0}get metall(){return .12}get hjulM(){return[[.855,.33],[.875,.29]]}arken(t,e){jv(t,e)}set(t,e){this.c=t,super.set(t,e),this.hytt.visible=this.ruta.visible=!1,this.U.uTxt.value=1;let n=t.sp_stege==="vrid";this.mitt=[.02,1.12,0,n?1.06:1]}fixed(){let t=this.body,e=D.svart,n=$({color:"#aeb6bf",metalness:.7,roughness:.42}),i=ve("#f2f4f6",.25),r=ve("#f5c02e",.3);t.add(w(I(.26,.24,2.02,.07,i),2.68,.5,0),w(I(.05,.06,1.3,.02,e),2.8,.54,0),w(I(.2,.015,1.5,.006,n),2.69,.625,0));for(let o of[-.42,.42]){let a=new k(new Jt(.045,.014,8,24),ve("#d3201c"));a.rotation.y=Math.PI/2,t.add(w(a,2.84,.46,o))}for(let o of[-1,1]){t.add(wt([A(2.52,1.93,o*.88),A(2.72,1.96,o*1),A(2.8,1.86,o*1.1),A(2.8,1.68,o*1.12)],.02,e,24),w(I(.09,.36,.19,.05,e),2.79,1.5,o*1.125),w(I(.012,.31,.15,.03,D.krom),2.742,1.5,o*1.125));for(let c of[1.5,.715])t.add(wt([A(c,1.12,o*1),A(c,1.14,o*1.055),A(c,1.72,o*1.05),A(c,1.74,o*.995)],.015,r,20));this.pa("dorr",o).add(w(I(.16,.035,.03,.012,e),1.7,1.1,o*1.02)),t.add(w(I(.62,.05,.16,.015,n),1.07,.4,o*.94),w(I(1.7,.05,.12,.015,e),-.16,.42,o*.95),w(I(.52,.05,.12,.015,e),-2.3,.42,o*.95));let a=this.hit([4,1.25,o*.55],[-1,0,0]),l=this.hit([4,1.55,o*.14],[-1,0,0]);t.add(wt([A(a.x+.015,1.22,o*.48),A(a.x+.02,1.28,o*.45),A(l.x+.02,1.56,o*.08)],.01,e,12)),t.add(wt([A(.56,2.1,o*.94),A(.5,2.22,o*.94),A(-2.45,2.22,o*.94),A(-2.55,2.1,o*.94)],.018,D.alu,40));for(let c of[-.3,-1.1,-1.9])t.add(wt([A(c,2.08,o*.94),A(c,2.22,o*.94)],.014,D.alu,4))}t.add(w(I(2.9,.02,1.7,.008,$({color:"#7c858f",metalness:.6,roughness:.6})),-1,2.125,0));for(let o=0;o<24;o++)t.add(w(I(.02,.012,1.66,.004,n),.36-o*.12,2.138,0));for(let o of[.7,.92])t.add(wt([A(-2.7,.62,-o),A(-2.76,.7,-o),A(-2.76,2.18,-o),A(-2.62,2.3,-o),A(-2.4,2.28,-o)],.016,D.alu,40));for(let o=0;o<7;o++)rn(t,A(-2.76,.78+o*.22,-.7),A(-2.76,.78+o*.22,-.92),.012,D.alu,8);t.add(w(I(.16,.1,1.96,.03,i),-2.7,.5,0),w(I(.14,.012,1.5,.005,n),-2.7,.555,0))}inside(){let t=this.inre=new tt,e=$({color:"#22262c",roughness:.85}),n=$({color:"#3a4048",roughness:.7}),i=$({color:"#d3541c",roughness:.7});this.body.add(t),t.add(w(I(1.75,.04,1.9,.01,e),1.6,.99,0),w(I(.62,.04,1.88,.01,e),1.1,.62,0),w(I(.36,.32,1.76,.08,e),2.38,1.14,0),w(I(.04,1.2,1.86,.01,e),.73,1.35,0),w(I(.05,.16,.26,.02,$({color:"#101a2a",roughness:.1,emissive:"#1c7f4a",emissiveIntensity:.6})),2.19,1.3,.05),w(I(.06,.1,.1,.02,D.svart),2.19,1.28,.3));let r=(u,f,p)=>{let g=I(.1,.58,.42,.05,n),v=I(.08,.13,.24,.04,n),m=I(.012,.5,.05,.004,i);g.rotation.z=m.rotation.z=.1,t.add(w(I(.4,.12,.42,.05,n),u+.04,f,p),w(g,u-.17,f+.34,p),w(v,u-.2,f+.7,p),w(m,u-.108,f+.32,p+.1))};for(let u of[-.56,.56])r(1.86,1.1,u);for(let u of[-.62,0,.62])r(1.02,.92,u);let o=new tt,a=new k(new Jt(.17,.017,10,32),D.svart);a.rotation.y=Math.PI/2,o.add(a,I(.03,.06,.32,.01,D.svart)),o.rotation.z=-.75,t.add(w(o,2.18,1.4,-.56)),Bt(t);let l=this.forare=new tt,c=bi("#e6b48c","#4a2a16","#23272e",!1),h=this.hjalm("#f5c02e");c.scale.setScalar(.92),c.position.set(1.86,.82,-.56),h.position.set(1.768,1.665,-.56),l.add(c,h),t.add(l),this.folkG=new tt,this.body.add(this.folkG)}hjalm(t){let e=new tt,n=this.hm||(this.hm={}),i=n[t]||(n[t]=ve(t,.28)),r=new k(new Ue(.15,26,14,0,6.283,0,1.62),i),o=new k(new Ut(.17,.178,.016,28),i),a=new k(new Ue(.156,20,8,Math.PI-.8,1.6,1.25,.5),D.glas);return r.scale.set(1.08,1,.98),e.add(w(r,0,-.02,0),w(o,.01,-.028,0),w(a,.015,-.02,0),w(I(.26,.03,.025,.01,D.alu),0,.125,0)),e}get motP(){return[2.12,.5,0,.78]}utrymmen(){let t=this.rum.motor,e=this.rum.bak,n=$({color:"#15171b",roughness:.85}),i=$({color:"#aab2bb",metalness:.55,roughness:.5}),r={rod:ve("#d3201c",.3),gul:ve("#f5c02e",.3),bla:ve("#1f5fd0",.3),vit:ve("#f2f4f6",.3),or:ve("#f0720c",.4),svart:$({color:"#17191d",roughness:.7}),slang:$({color:"#e8c24a",roughness:.85}),slang2:$({color:"#c4382c",roughness:.85})},o=new le({color:"#ffffff",emissive:"#f4f8ff",emissiveIntensity:1.6});t.add(w(I(.8,.02,1.04,.01,n),2.16,.49,0),w(I(.02,.62,1.04,.01,n),1.78,.8,0),w(I(.84,.02,1.04,.01,n),2.16,1.125,0));for(let h of[-1,1])t.add(w(I(.84,.62,.02,.01,n),2.16,.8,h*.515));let a=(h,u,f,p,g)=>{let v=new k(new Ut(g??h,h,u,24),f);return p==="x"&&(v.rotation.z=Math.PI/2),p==="z"&&(v.rotation.x=Math.PI/2),v};for(let h of[-1,1]){let u=new tt,f=(v,m,_,d)=>(u.add(w(v,m,_,h*d)),v);Tc.forEach(([v,m,_,d])=>{let x=m-v,y=(v+m)/2,b=d-_;f(I(x+.02,b+.02,.02,.005,i),y,(_+d)/2,.46),f(I(x+.02,.02,.55,.005,i),y,_-.005,.73),f(I(x+.02,.02,.55,.005,i),y,d+.02,.73);for(let S of[v-.01,m+.01])f(I(.02,b+.02,.55,.005,i),S,(_+d)/2,.73);f(I(x-.06,.014,.03,.005,o),y,d-.002,.94)});let p=(v,m)=>{let[_,d]=Tc[v];f(I(d-_,.016,.46,.004,i),(_+d)/2,m,.7)},g=(v,m,_,d)=>{for(let x=0;x<4;x++){let y=new k(new Jt(_-x*.032,.016,8,36),d);y.scale.z=2.1,f(y,v,m,.84)}f(a(.028,.07,D.alu,"z"),v,m,.85)};p(0,1.05),g(.07,.78,.165,r.slang),g(.4,.78,.165,r.slang2),g(.07,1.24,.165,r.slang2);{let v=f(a(.026,.34,r.svart,"x"),.4,1.12,.8),m=f(a(.045,.09,r.rod,"x",.032),.56-.06,1.12,.8);f(a(.026,.3,D.krom,"x"),.39,1.24,.8),f(a(.05,.08,r.gul,"x",.034),.52-.02,1.24,.8),f(a(.026,.3,r.svart,"x"),.39,1.36,.8),f(a(.045,.08,r.bla,"x",.032),.5,1.36,.8)}p(1,1.08);for(let v=0;v<4;v++){let m=-.77+v*.115;f(a(.048,.32,r.gul),m,.77,.82),f(ne(.048,r.gul,16,10),m,.93,.82),f(a(.018,.05,D.krom),m,.985,.82),f(I(.05,.018,.018,.006,r.svart),m+.02,.99,.82)}f(a(.058,.32,r.rod),-.27,.77,.82),f(ne(.058,r.rod,16,10),-.27,.93,.82),f(a(.016,.06,r.svart),-.27,.99,.82),f(a(.014,.16,r.svart,null),-.22,.88,.87);{let v=f(a(.015,.56,r.or,"x"),-.52,1.2,.86),m=new k(new hn((()=>{let d=new $e;return d.moveTo(-.03,-.045),d.lineTo(.055,-.085),d.quadraticCurveTo(.085,0,.055,.085),d.lineTo(-.03,.045),d.closePath(),d})(),{depth:.02,bevelEnabled:!1}),D.krom);m.rotation.z=-Math.PI/2,f(m,-.77,1.17,.85);let _=f(a(.013,.52,r.bla,"x"),-.5,1.34,.86)}{let v=this.hjalm("#f2f4f6");v.scale.setScalar(.72),f(v,-.32,1.44,.74)}for(let v=0;v<3;v++){let m=-1.84+v*.2,_=f(a(.078,.26,r.or,null,.016),m,1.18,.82);f(I(.17,.02,.17,.02,r.or),m,1.045,.82),f(a(.056,.05,r.vit,null,.046),m,1.17,.82)}f(I(.4,.2,.28,.03,r.rod),-1.17,1.17,.78),f(I(.28,.12,.012,.01,r.svart),-1.17,1.17,.925);for(let v=0;v<5;v++)f(I(.24,.008,.006,.002,D.alu),-1.17,1.13+v*.02,.934);u.add(wt([A(-1.36,1.28,h*.7),A(-1.36,1.4,h*.7),A(-.98,1.4,h*.7),A(-.98,1.28,h*.7)],.013,r.svart,24)),p(3,1.06);for(let[v,m]of[[-2.42,r.bla],[-2.18,r.vit]])f(I(.19,.3,.2,.04,m),v,.75,.8),f(a(.026,.04,r.svart),v-.05,.92,.8),f(I(.08,.02,.03,.008,r.svart),v+.03,.925,.8);for(let v of[-2.42,-2.22])f(a(.045,.24,r.svart),v,1.2,.8),f(I(.15,.07,.09,.03,r.gul),v+.03,1.105,.8),f(a(.048,.03,r.gul),v,1.315,.8);Bt(u),e.add(u)}let l=new tt,c=(h,u,f,p)=>(l.add(w(h,u,f,p)),h);c(I(.02,.98,1.2,.005,i),-2.36,1.11,0),c(I(.3,.02,1.2,.005,i),-2.5,.615,0);for(let h of[-1,1])c(I(.3,.98,.02,.005,i),-2.5,1.11,h*.605);c(I(.3,.02,1.2,.005,i),-2.5,1.61,0),c(I(.06,.36,1,.03,r.svart),-2.41,1.38,0);for(let h=0;h<4;h++){let u=Be(96,96),f=u.getContext("2d");f.fillStyle="#f6f7f8",f.beginPath(),f.arc(48,48,46,0,7),f.fill(),f.strokeStyle="#20252b",f.lineWidth=3;for(let _=0;_<9;_++){let d=2.3+_*.59;f.beginPath(),f.moveTo(48+Math.cos(d)*32,48+Math.sin(d)*32),f.lineTo(48+Math.cos(d)*41,48+Math.sin(d)*41),f.stroke()}f.strokeStyle="#d3201c",f.lineWidth=5;let p=3+h*1.1;f.beginPath(),f.moveTo(48,48),f.lineTo(48+Math.cos(p)*34,48+Math.sin(p)*34),f.stroke();let g=new Ne(u);g.colorSpace=Se;let v=new k(new en(.072,28),new le({map:g,roughness:.2,clearcoat:1}));v.rotation.y=-Math.PI/2,c(v,-2.446,1.44,-.36+h*.24);let m=new k(new Jt(.074,.01,8,30),D.krom);m.rotation.y=Math.PI/2,c(m,-2.446,1.44,-.36+h*.24)}[r.rod,r.gul,r.bla,r.vit,r.or].forEach((h,u)=>{c(a(.012,.12,D.krom,"x"),-2.49,1.27,-.36+u*.18),c(ne(.03,h,16,12),-2.555,1.27,-.36+u*.18)});for(let h of[-.4,-.13,.14,.41])c(a(.062,.14,D.alu,"x"),-2.45,.92,h),c(a(.078,.04,D.krom,"x"),-2.53,.92,h),c(a(.05,.012,h<0?r.rod:r.bla,"x"),-2.555,.92,h);c(a(.125,.16,r.svart,"x"),-2.46,.74,0),c(a(.105,.02,D.krom,"x"),-2.55,.74,0);{let h=new k(new Jt(.1,.024,10,30),r.slang);h.rotation.y=Math.PI/2,c(h,-2.5,.74,-.42);let u=h.clone();c(u,-2.5,.74,.42)}c(I(1,.014,.01,.004,o),0,0,0).scale.set(.012,1,1),l.children[l.children.length-1].position.set(-2.52,1.594,0),Bt(l),e.add(l)}lampplats(){let t=[];for(let e of[-1,1])t.push(["ind",.13,.035,[4,.905,e*.78],[-1,0,0],.55,"#ff9a20"],["ind",.1,.045,[-4,.7,e*.83],[1,0,0],.5,"#ff9a20"],["rev",.1,.04,[-4,.635,e*.83],[1,0,0],.55,"#ffffff"]);return t.push(["dimR",.16,.035,[-4,1.72,0],[1,0,0],.6,"#ff2a18"]),t}lampor(){super.lampor();for(let t of[-1,1]){let e=I(.03,.07,.15,.02,this.L.dimF),n=ei("#fff0b0",.6);this.body.add(w(e,2.81,.46,t*.8),w(n,2.87,.46,t*.8)),this.fl.dimF.push(n)}}get spegelBlink(){return[2.83,1.36,1.12]}get skenF(){return[2.8,.76,.74]}get skenB(){return[-2.76,.92,.83]}takPlats(){return[2.18,1.995]}vinge(){}huv(){}avgas(t){super.avgas(t),this.pipes.position.set(-.4,-.09,.62),this.pipes.scale.setScalar(1)}lyktor(t){t!=="retro"&&Qi.prototype.lyktor.call(this,t)}egna(t,e,n){n("stege",t.sp_stege,()=>{this.stG&&this.body.remove(this.stG),this.stG=new tt,this.body.add(this.stG),this.vrid=null,t.sp_stege==="skjut"?this.skjutstege(this.stG):t.sp_stege==="vrid"?this.vridstege(this.stG):this.lador(this.stG)}),n("kanon",t.sp_kanon,()=>{let i=this.kjol;i.clear(),t.sp_kanon==="tak"&&this.kanon(i,1.28,1.99,.62,.34,1),t.sp_kanon==="stot"&&this.kanon(i,2.7,.62,0,.22,.78),Bt(i)}),n("folk",t.sp_folk,()=>{let i=this.folkG;if(i.clear(),t.sp_folk==="ingen")return;let r=t.sp_folk==="djur"?Uu:Nu,o=["#f5c02e","#f2f4f6","#d3201c","#f5c02e"];[[1.86,1.1,.56],[1.02,.92,-.62],[1.02,.92,0],[1.02,.92,.62]].forEach(([a,l,c],h)=>{let u=r(h+1),f=this.hjalm(o[h]);u.scale.setScalar(.92),u.position.set(a+.06,l-.3,c),f.scale.setScalar(.92),f.position.set(a+.06-.075,l-.3+.955,c),i.add(u,f)}),Bt(i)}),this.stall()}get munstycke(){return{tak:[1.96,2.48,.62],stot:[3.1,1,0]}[this.c&&this.c.sp_kanon]||[2.82,.95,0]}kanon(t,e,n,i,r,o){let a=new tt,l=ve("#d3201c"),c=(g,v,m,_)=>(a.add(w(g,v,m,_)),g),h=(g,v,m,_)=>new k(new Ut(g,v,m,26),_);c(h(.13,.16,.06,D.alu),0,.03,0),c(h(.075,.085,.2,l),0,.14,0),c(ne(.1,l,24,16),0,.26,0);for(let g of[-1,1]){let v=h(.045,.045,.06,D.krom);v.rotation.x=Math.PI/2,c(v,0,.27,g*.11)}let u=new tt,f=(g,v,m,_,d)=>{let x=h(g,v,m,_);x.rotation.z=-Math.PI/2,u.add(w(x,d,0,0))};f(.062,.07,.34,D.alu,.18),f(.082,.066,.1,D.krom,.38),f(.07,.078,.2,l,.52),f(.1,.072,.1,D.svart,.66),f(.082,.082,.012,D.inre,.706);let p=new k(new Jt(.085,.012,8,26),ve("#f5c02e"));p.rotation.x=.3,u.add(w(p,-.02,.13,0)),u.position.set(0,.27,0),u.rotation.z=r,a.add(u),a.position.set(e,n,i),a.scale.setScalar(o),t.add(a)}del(t,e,n,i,r){let o=new tt,a=(c,h,u)=>rn(o,A(...c),A(...h),u||r,i,7),l=Math.round(t/.26);for(let c of[-1,1]){a([0,0,c*e],[t,0,c*e],r*1.25),a([0,n,c*e*.96],[t,n,c*e*.96]);for(let h=0;h<l;h++){let u=h/l*t,f=(h+1)/l*t;a(h%2?[u,n,c*e*.96]:[u,0,c*e],h%2?[f,0,c*e]:[f,n,c*e*.96],r*.62)}}for(let c=0;c<=l;c++)a([c/l*t,0,-e],[c/l*t,0,e],r*.9);return Bt(o)}lador(t){let e=$({color:"#b9c0c8",metalness:.7,roughness:.38}),n=this.lack;for(let r of[-.52,.52]){t.add(w(I(1.9,.26,.52,.04,e),-.75,2.27,r));for(let o of[-1.35,-.75,-.15])t.add(w(I(.1,.05,.02,.008,D.krom),o,2.3,r+Math.sign(r)*.27))}let i=$({color:"#e8c24a",roughness:.85});for(let r=0;r<5;r++)for(let o of[-1,1])t.add(wt([A(-2.45,2.17+r%2*.05,o*(.08+r*.07)),A(-2,2.18+r%2*.05,o*(.1+r*.07)),A(-1.8,2.17,o*(.08+r*.07))],.028,i,14));Bt(t)}skjutstege(t){let e=$({color:"#c9ced4",metalness:.85,roughness:.3}),n=this.del(4.3,.24,.07,e,.02),i=this.del(3.6,.19,.06,e,.017);n.position.set(-2.55,2.36,.42),i.position.set(-2.35,2.45,.42);let r=this.del(3.4,.2,.06,e,.018);r.position.set(-2.45,2.36,-.44),t.add(n,i,r);let o=new tt;for(let a of[-2.1,.2])for(let l of[-.44,.42])o.add(w(I(.06,.22,.58,.015,D.svart),a,2.24,l));for(let a of[.18,.66])o.add(w(new k(new Ut(.05,.05,.05,20),ve("#d3201c")),-2.56,2.36,a));t.add(Bt(o))}vridstege(t){let e=$({color:"#d5dae0",metalness:.8,roughness:.28}),n=$({color:"#22262c",roughness:.5,metalness:.3,clearcoat:.3}),i=ve("#f5c02e",.3),r=this.vrid={},o=new tt,a=(d,x,y,b)=>new k(new Ut(d,x,y,48),b);o.add(w(a(.5,.54,.08,n),0,2.17,0),w(a(.44,.44,.03,D.alu),0,2.22,0)),o.position.x=-1.72,t.add(Bt(o));let l=r.slew=new tt;l.position.set(-1.72,2.23,0),t.add(l);let c=new tt;for(let d of[-1,1])c.add(w(I(.42,.34,.05,.03,this.lack),-.12,.16,d*.37),w(I(.3,.05,.16,.02,n),.16,.03,d*.3));c.add(w(I(.66,.05,.82,.02,n),0,.02,0),w(I(.16,.3,.26,.04,n),-.36,.16,.22),w(I(.02,.12,.18,.01,new le({color:"#10241c",emissive:"#28d07a",emissiveIntensity:.7})),-.45,.24,.22));let h=a(.045,.045,.84,D.krom);h.rotation.x=Math.PI/2,c.add(w(h,-.12,.24,0)),l.add(Bt(c));let u=r.elev=new tt;u.position.set(-.12,.24,0),l.add(u);let f=this.del(3.35,.3,.19,e,.021),p=r.d1=this.del(3.3,.245,.15,e,.018),g=r.d2=this.del(3.25,.195,.12,e,.016);p.position.y=.035,g.position.y=.06,u.add(f,p,g);let v=r.korg=new tt,m=new tt,_=(d,x,y)=>rn(m,A(...d),A(...x),y||.016,i,8);m.add(w(I(.54,.03,.86,.01,D.alu),.3,-.02,0));for(let d of[.24,.48])for(let x of[-.42,.42])_([.04,d,x],[.56,d,x]);for(let d of[.24,.48])for(let x of[.04,.56])_([x,d,-.42],[x,d,.42]);for(let d of[.04,.56])for(let x of[-.42,0,.42])_([d,0,x],[d,.48,x]);for(let d of[-1,1])m.add(w(I(.5,.2,.012,.01,this.lack),.3,.12,d*.425));m.add(w(I(.012,.2,.82,.01,this.lack),.565,.12,0));{let d=new tt;d.add(w(I(.1,.1,.1,.02,n),.56,.52,.22));let x=a(.035,.05,.26,ve("#d3201c"));x.rotation.z=-Math.PI/2,d.add(w(x,.7,.55,.22)),m.add(d)}v.add(Bt(m)),v.position.set(3.25,.02,0),g.add(v),r.cyl=new tt,r.yttre=a(.062,.062,1,n),r.inre=a(.036,.036,1,D.krom),r.cyl.add(r.yttre,r.inre),l.add(r.cyl)}stall(){super.stall();let t=this.vrid,e=this.oppet.stege||0;if(this.zoom=.93,!t)return;let n=(p,g)=>{let v=Math.max(0,Math.min(1,(e-p)/(g-p)));return v*v*(3-2*v)},i=n(0,.55),r=n(.18,.7),o=n(.4,1);t.slew.rotation.y=-.55*r;let a=t.elev.rotation.z=-.035+.8*i;t.d1.position.x=.1+.75*o,t.d2.position.x=.2+1.45*o,t.korg.rotation.z=-a;let l=A(.42,.06,0),c=A(-.12+Math.cos(a)*1.15,.24+Math.sin(a)*1.15-.02,0),h=c.clone().sub(l),u=h.length(),f=new Wn().setFromUnitVectors(A(0,1,0),h.clone().normalize());t.yttre.scale.y=.62,t.inre.scale.y=u,t.yttre.quaternion.copy(f),t.inre.quaternion.copy(f),t.yttre.position.copy(l).addScaledVector(h.clone().normalize(),.31),t.inre.position.copy(l).add(c).multiplyScalar(.5),this.zoom=.93-.48*n(.05,.95)}};function jv(s,t){let e=s.side,n=s.top,i=s.front,r=s.rear,o="#070b10",a="rgba(0,0,0,.85)",l="#1b1e22",c=t.sp_rand||"rut",h=(d,x,y,b,S,M,T,R)=>d.fill([[x+M,b],[y-M,b],[y,b,y,b+M],[y,S-M],[y,S,y-M,S],[x+M,S],[x,S,x,S-M],[x,b+M],[x,b,x+M,b]],T,R);t.livery!=="ingen"&&ni(s,t.livery,{tx:1.1,ty:.8,px:60,by:1,hx:1.3,fl:[.95,.15,1,.4],utanText:!0,opx:80});let u=(d,x,y,b)=>{let S=(x-d)/2;if(c==="rut"){e.fill([[y,d],[b,d],[b,x],[y,x]],K0);let M=.2;for(let T=-1;T*M+y<b;T++)for(let R=0;R<2;R++)if((T+R)%2===0){let P=Math.max(y,y+T*M),N=Math.min(b,y+(T+1)*M);N>P&&e.fill([[P,d+R*S],[N,d+R*S],[N,d+(R+1)*S],[P,d+(R+1)*S]],"#d3201c")}e.line([[y,d],[b,d]],"#f6f7f9",.014),e.line([[y,x],[b,x]],"#f6f7f9",.014)}if(c==="vit"&&(e.fill([[y,d],[b,d],[b,x],[y,x]],"#f6f7f9"),e.line([[y,d+.035],[b,d+.035]],"#1f5fd0",.02)),c==="retro")for(let M of[d+.02,x-.02])e.line([[y,M],[b,M]],"#5a3a08",.03),e.line([[y,M],[b,M]],"#f0c24a",.02);if(c==="eld"){let M=e.g.createLinearGradient(0,e.map(0,x)[1],0,e.map(0,d)[1]);M.addColorStop(0,"#ffe04a"),M.addColorStop(1,"#ff6a00");let T=[[y,d]],R=.17;for(let P=y;P<b;P+=R){let N=Math.sin(P*9.1)*.5+.5,V=Math.min(b,P+R);T.push([P+R*.1,d+S*.8,Math.min(b,P+R*.75),x-N*S*.5],[V-R*.1,d+S*.4,V,d+S*.25])}T.push([b,d]),e.fill(T,M)}};u(1.56,1.79,Sc-.1,Si-.02),u(.98,1.2,Si+.03,3),e.fill([[-3,0],[3,0],[3,.53],[-3,.53]],l,It),e.line([[-3,.536],[3,.536]],"#aab1ba",.01),e.fill([[Si-.022,.4],[Si+.022,.4],[Si+.022,2.2],[Si-.022,2.2]],"#050607",It);for(let[d,x,y,b]of Tc){e.fill([[d-.025,y-.02],[x+.025,y-.02],[x+.025,b+.025],[d-.025,b+.025]],"#0c0e11",It);let S=e.g.createLinearGradient(0,e.map(0,b)[1],0,e.map(0,y)[1]);S.addColorStop(0,"#dfe4e9"),S.addColorStop(.35,"#b4bcc5"),S.addColorStop(.6,"#d6dbe1"),S.addColorStop(1,"#8f98a3"),e.fill([[d,y],[x,y],[x,b],[d,b]],S);for(let M=y+.035;M<b-.01;M+=.035)e.line([[d,M],[x,M]],"rgba(40,48,58,.55)",.005),e.line([[d,M-.008],[x,M-.008]],"rgba(255,255,255,.55)",.004);e.fill([[d,y],[x,y],[x,y+.05],[d,y+.05]],"#6d7681"),e.line([[(d+x)/2-.12,y+.028],[(d+x)/2+.12,y+.028]],"#15181c",.018,It)}let f=(d,x,y)=>{e.line([[d,y],[d,1.87],[d+.03,1.9],[x-.03,1.9],[x,1.87],[x,y],[d,y]],a,.011,ce)};f(1.56,2.385,.6),f(.77,1.44,.56),e.fill([[.74,1.27],[3,1.27],[3,1.86],[.74,1.86]],"#08090b",Wt),h(e,.81,1.41,1.3,1.83,.05,o,Fe),e.fill([[1.61,1.3],[2.3,1.3],[2.33,1.36],[2.27,1.83],[1.61,1.83]],o,Fe),e.fill([[2.42,1.22],[3,1.22],[3,1.88],[2.42,1.88]],"#08090b",Wt),e.line([[.86,1.09],[1,1.09]],"#0a0b0d",.035,It);{let[d,x]=e.map(1.1,.8);for(let y of[e.g]){y.fillStyle="#f6f7f9",y.beginPath(),y.moveTo(d-38,x-42),y.quadraticCurveTo(d,x-54,d+38,x-42),y.quadraticCurveTo(d+42,x+18,d,x+50),y.quadraticCurveTo(d-42,x+18,d-38,x-42),y.fill(),y.strokeStyle="#d9a637",y.lineWidth=5,y.stroke();for(let[b,S]of[[1,"#e8380c"],[.58,"#ffc21e"]])y.fillStyle=S,y.beginPath(),y.moveTo(d,x+26),y.bezierCurveTo(d-32*b,x+24,d-28*b,x-4*b,d-8*b,x+26-58*b),y.quadraticCurveTo(d+2*b,x-6*b,d+10*b,x+26-40*b),y.bezierCurveTo(d+32*b,x,d+26*b,x+26,d,x+26),y.fill()}}Mn(e,"BRANDK\xC5REN",-1,1.922,62,c==="retro"?"#f0c24a":"#f6f7f9");{let[d,x]=ii[t.engine],[y,b]=e.map(-2.3,1.925);e.g.fillStyle="#f4f6f8",e.g.beginPath(),e.g.roundRect(y-36,b-15,72,30,8),e.g.fill(),Mn(e,d,-2.3,1.923,26,x)}n.line([[Si,-1.1],[Si,1.1]],"#050607",.04,It),h(n,1,1.6,-.32,.32,.05,"#0b0e12",Wt),i.fill([[-1.2,0],[1.2,0],[1.2,.6],[-1.2,.6]],l,It),i.fill([[-1.2,1.2],[1.2,1.2],[1.2,1.9],[-1.2,1.9]],"#08090b",Wt),h(i,-.89,.89,1.235,1.845,.09,o,Fe),i.line([[-.5,.635],[-.5,1.115],[.5,1.115],[.5,.635],[-.5,.635]],a,.01,ce,!0),h(i,-.44,.44,.67,.9,.03,"#0a0c0f",It);for(let d=0;d<6;d++)i.line([[-.41,.695+d*.037],[.41,.695+d*.037]],"#59626d",.013);{let[d,x]=i.map(0,1.005);i.g.save(),i.g.translate(d,x),i.g.scale(-1,1),i.g.fillStyle="#f6f7f9",i.g.font="900 74px Arial, sans-serif",i.g.textAlign="center",i.g.textBaseline="middle",i.g.fillText("BRAND",0,0),i.g.restore()}let p=t.head,g="#fffdf4";for(let d of[-1,1]){let x=(y,b,S,M,T,R)=>i.fill([[d*y,S],[d*b,S],[d*b,M],[d*y,M]],T,R);if(p!=="rund"&&x(.55,.95,.655,.865,"#0a0c0f",Wt),p==="fyrkant"){x(.59,.88,.68,.84,"#39424c",Wt),x(.61,.86,.697,.823,g,Et);for(let y=1;y<4;y++)i.line([[d*(.61+y*.0625),.69],[d*(.61+y*.0625),.83]],"rgba(80,90,100,.6)",.006)}if(p==="kvadrat")for(let y of[.575,.74])x(y,y+.145,.685,.835,"#39424c",Wt),x(y+.016,y+.129,.7,.82,g,Et);if(p==="smal"){i.line([[d*.58,.835],[d*.91,.84]],g,.022,Et),i.line([[d*.91,.84],[d*.89,.69]],g,.018,Et);for(let y of[.64,.76])x(y,y+.07,.69,.765,g,Et)}}r.fill([[-1.2,0],[1.2,0],[1.2,.53],[-1.2,.53]],l,It),r.g.save(),r.path([[-1,.6],[1,.6],[1,1.98],[-1,1.98]])(r.g),r.g.clip();for(let d of[-1,1])for(let x=0;x<16;x++){let y=-.2+x*.24;r.fill([[0,y+.9],[d*1.2,y-.3],[d*1.2,y-.18],[0,y+1.02]],c==="vit"?"#f6f7f9":K0)}r.g.restore(),h(r,-.64,.64,.59,1.63,.02,"#0c0e11",It);{let d=r.g.createLinearGradient(0,r.map(0,1.6)[1],0,r.map(0,.62)[1]);d.addColorStop(0,"#dfe4e9"),d.addColorStop(.4,"#b4bcc5"),d.addColorStop(1,"#8f98a3"),r.fill([[-.6,.62],[.6,.62],[.6,1.6],[-.6,1.6]],d)}for(let d=.66;d<1.59;d+=.036)r.line([[-.6,d],[.6,d]],"rgba(40,48,58,.55)",.005),r.line([[-.6,d-.009],[.6,d-.009]],"rgba(255,255,255,.5)",.004);r.line([[-.14,.65],[.14,.65]],"#15181c",.02,It),h(r,-.4,.4,1.79,1.95,.03,"#d3201c"),Mn(r,"112",0,1.868,66,"#f6f7f9");let v="#ff1a14",m=t.tail,_=(d,x,y)=>{let[b,S]=r.map(d,x);[[y,v,Et],[y*.62,"#2a0305",Wt],[y*.34,v,Et]].forEach(([M,T,R])=>{r.g.fillStyle=T,r.k.fillStyle=R,[r.g,r.k].forEach(P=>{P.beginPath(),P.arc(b,S,M,0,7),P.fill()})})};for(let d of[-1,1]){let x=(y,b,S,M,T,R)=>r.fill([[d*y,S],[d*b,S],[d*b,M],[d*y,M]],T,R);x(.73,.935,.58,1.1,"#1a0304",Wt),m==="fyrkant"&&(r.line([[d*.755,.77],[d*.91,.77],[d*.91,1.07],[d*.755,1.07]],v,.02,Et,!0),x(.8,.865,.83,1.01,v,Et)),m==="torn"&&[[1.045,v],[.935,"#ff8a10"],[.825,"#ffffff"]].forEach(([y,b])=>{let[S,M]=r.map(d*.833,y);r.g.fillStyle=b,r.k.fillStyle=Et,[r.g,r.k].forEach(T=>{T.beginPath(),T.arc(S,M,20,0,7),T.fill()})}),m==="rund"&&_(d*.833,.92,38),m==="dubbel"&&(_(d*.833,1.015,31),_(d*.833,.845,31))}}vs.VY={hel:[.62,.12,[0,1.12,0],13.4],head:[1,.06,[2.4,.92,.2],5.4],tail:[-2.2,.08,[-2.4,1.05,.1],6.2],roof:[.72,.2,[2,2,0],5.8],wheels:[.2,.05,[1.62,.46,.85],3.1],sp_stege:[.62,.1,[0,2.35,0],14.5],sp_kanon:[.85,.14,[2,1.75,.2],7.6],sp_rand:[.3,.06,[.2,1.25,.9],11.2],sp_folk:[.55,.06,[1.55,1.52,.8],5.4]};vs.LUCKVY={dorr:[.55,.08],motor:[1.05,.06],bak:[-.3,.08],stege:[.4,.06]};vs.FLIK={special:[.62,.12],engine:[1.05,.06]};vs.kon=[2.86,.76,.72];var np=[-1.33,1.33],ku=[.335,.335],Qv=-2.6,ty=2.7,ey=1.5,ny=1.1,iy=[-2.18,-1.95,-1.33,-.8,-.2,.45,.95,1.33,1.8,2.1,2.22],j0={y0:[.3,.24,.19,.17,.17,.17,.17,.18,.18,.19,.21],z0:[.74,.78,.78,.8,.8,.8,.8,.78,.78,.74,.7],y1:[.38,.31,.26,.23,.23,.23,.23,.25,.26,.27,.28],z1:[.845,.89,.92,.885,.87,.87,.88,.915,.89,.84,.78],y2:[.56,.53,.5,.46,.45,.45,.46,.49,.46,.44,.43],z2:[.875,.925,.955,.895,.875,.875,.89,.95,.925,.87,.81],y3:[.8,.8,.795,.775,.76,.745,.735,.725,.7,.67,.64],z3:[.885,.925,.95,.905,.885,.88,.89,.935,.912,.86,.8],y4:[.935,.94,.925,.905,.885,.87,.855,.835,.8,.75,.705],z4:[.835,.865,.885,.865,.85,.845,.84,.855,.83,.775,.715],y5:[.965,.972,.955,.93,.91,.9,.885,.865,.825,.77,.72],z5:[.6,.62,.62,.62,.62,.62,.6,.58,.56,.54,.5],y6:[.972,.98,.965,.935,.92,.92,.91,.89,.848,.788,.735]},We={};for(let s in j0)We[s]=Le(iy,j0[s]);var zu=s=>un([[We.y0(s),0],[We.y0(s),We.z0(s)*.6],[We.y0(s),We.z0(s)],[We.y1(s),We.z1(s)],[We.y2(s),We.z2(s)],[We.y3(s)-.07,We.z3(s)-.008],[We.y3(s),We.z3(s)+.01],[We.y3(s)+.012,We.z3(s)],[We.y4(s)-.015,We.z4(s)+.01],[We.y4(s),We.z4(s)],[We.y4(s)+.006,We.z4(s)-.05],[We.y5(s),We.z5(s)],[We.y6(s),We.z5(s)*.45],[We.y6(s),0]],76),Bu=(s,t)=>Qn(zu(s),t),wc=(s,t)=>ti(zu(s),t),sy=()=>Sn(-2.18,2.22,176,14,zu,(s,t)=>Ke(s,-2.18,-1,t,.62,.06,.07,.035,.02),(s,t)=>Ke(s,2.22,1,t,.43,.075,.09,.07,-.05),76),Gu=[-1.64,-1.36,-1.02,-.62,-.2,.14,.46,.82,1.08],ry=Le(Gu,[.985,1.095,1.225,1.305,1.325,1.305,1.195,1.015,.895]),Q0=Le(Gu,[.64,.725,.785,.805,.81,.81,.795,.77,.72]),oy=Le(Gu,[.47,.53,.565,.585,.6,.6,.59,.575,.55]),ay=s=>{let t=wc(s,Math.min(Q0(s),.84))-.06,e=ry(s),n=Q0(s),i=oy(s),r=Math.max(.02,e-t);return un([[t,n+.015],[t+r*.22,n],[t+r*.5,n-(n-i)*.34],[t+r*.8,i+.055],[e-.045,i+.01],[e-.014,i-.05],[e-.003,i*.7],[e,i*.35],[e,0]],50)},ly=()=>Sn(-1.64,1.08,120,1,ay,null,null,50),tp={namn:"tuner",WX:np,WR:ku,ARCH:[.385,.385],X0:Qv,X1:ty,Y1:ey,Z1:ny,DORR:null,huvPa:"motor",spegelPa:1,luckor:[{g:"dorr",typ:"sida",p:[[.93,.27],[.96,.5],[.96,.84],[.8,.95],[.5,1.115],[.2,1.24],[-.1,1.275],[-.5,1.262],[-.525,.95],[-.545,.6],[-.52,.27]],nav:[.95,.6,.88],vrid:(s,t,e)=>s.rotation.set(0,e*1.05*t,0)},{g:"motor",typ:"topp",lim:.58,p:[[1.075,-.1],[1.075,.7],[1.45,.72],[1.85,.69],[2.08,.62],[2.17,.4],[2.185,-.1]],nav:[1.075,.905,0],vrid:(s,t)=>s.rotation.set(0,0,.95*t)},{g:"bak",typ:"topp",lim:.85,p:[[-1.63,-.1],[-1.63,.6],[-1.8,.7],[-2.13,.7],[-2.155,.5],[-2.165,-.1]],nav:[-1.63,.985,0],vrid:(s,t)=>s.rotation.set(0,0,-.95*t)}],txt:[.2,.535,.66,.235],emb:[-.76,.82,.12,.045],hyttBak:-99,fram:2.224,bak:-2.184,botten:.28,ler:.75,kantY:.2,kupe:"if(vP.x < .96 && vP.x > -1.50 && abs(vP.z) < .70 && n.y > .3 && vP.y > .7) discard;",topY:wc,sideZ:Bu,bodyGeo:sy,cabGeo:ly},Ms=class extends An{get F(){return tp}get metall(){return .45}get hjulM(){return this.c&&this.c.sp_kit==="bred"?[[.865,.32],[.87,.3]]:[[.8,.27],[.8,.25]]}arken(t,e){cy(t,e)}set(t,e){this.c=t,this._kit!==t.sp_kit&&(this._kit=t.sp_kit,delete this.key.hjul),super.set(t,e);let n=t.sp_vinkel==="lut"?.15:t.sp_vinkel==="lite"?.06:0;this.wheels.children.forEach((i,r)=>{i.rotation.x=(r%2?-1:1)*n}),this.styr(this.st0||0),this.mitt=[0,1]}styr(t){this.st0=t,this.wheels.children.forEach((e,n)=>{n>1&&(e.rotation.y=(n%2?0:Math.PI)+t)})}fixed(){let t=this.body,e=D.svart,n=$({color:"#0a0c0f",roughness:.7});for(let o of[-1,1]){let a=I(.1,.105,.19,.04,this.lack);a.rotation.y=o*.16;let l=I(.012,.078,.155,.02,D.krom);l.rotation.y=o*.16,this.pa("dorr",o).add(w(a,.74,.985,o*.985),w(l,.684,.985,o*.985),w(I(.05,.03,.12,.01,e),.75,.95,o*.87))}let i=o=>this.hit([4,.33,o],[-1,0,0]).x;for(let o=0;o<9;o++)for(let a=0;a<6;a++){let l=-.42+a*.168;t.add(w(I(.02,.006,.162,.002,D.alu),i(l)+.004,.262+o*.0165,l))}for(let o of[-1,1])t.add(w(I(.05,.155,.055,.015,D.alu),i(o*.52)+.004,.33,o*.535));for(let o=0;o<34;o++){let a=-.48+o*.0291;t.add(w(I(.012,.135,.003,.001,D.krom),i(a)+.002,.328,a))}let r=new k(new Jt(.04,.012,10,24),ve("#d3201c"));r.rotation.y=Math.PI/2-.3,t.add(w(r,i(.62)+.02,.255,.63)),t.add(wt([A(-1.72,.97,.6),A(-1.8,1.16,.62),A(-1.86,1.34,.635)],.005,e,8));for(let o of[-.3,.22])t.add(wt([A(1.03,.925,o),A(.98,.955,o-.1),A(.93,.985,o-.38)],.007,e,8));for(let o of[-1,1])this.pa("motor").add(w(new k(new Ut(.018,.018,.016,14),D.krom),1.98,wc(1.98,.5)+.006,o*.5))}inside(){super.inside(),this.inre.position.set(-.06,.075,0);let e=new tt,n=ve("#e8473c",.3),i=(...o)=>e.add(wt(o.map(a=>A(...a)),.021,n,30));i([-.62,.22,-.62],[-.64,.8,-.66],[-.64,1.1,-.56],[-.64,1.185,-.4],[-.64,1.185,.4],[-.64,1.1,.56],[-.64,.8,.66],[-.62,.22,.62]);for(let o of[-1,1])i([-.64,1.13,o*.52],[-1,.92,o*.54],[-1.38,.66,o*.55]);i([-.64,1.13,-.5],[-.64,.3,.6]),i([-.64,.8,-.65],[-.64,.8,.65]),e.add(w(I(.95,.02,1.36,.01,$({color:"#15171b",roughness:.9})),-1.12,.8,0));let r=new le({color:"#0b1420",emissive:"#38c8ff",emissiveIntensity:1.4});for(let o=0;o<3;o++){let a=new k(new Ut(.034,.034,.05,22),D.svart),l=new k(new en(.027,20),r);a.rotation.z=Math.PI/2,l.rotation.y=-Math.PI/2,e.add(w(a,.66,.905,-.05+o*.08),w(l,.633,.905,-.05+o*.08))}Bt(e),this.body.add(e)}get motP(){return[1.53,.235,0,.86]}utrymmen(){let t=this.rum.motor,e=this.rum.bak,n=$({color:"#1a1d22",roughness:.8}),i=ve("#1f5fd0",.25),r=ve("#f5c02e",.35);t.add(w(I(1.06,.02,1.26,.01,n),1.6,.225,0),w(I(.02,.62,1.26,.01,n),1.07,.54,0),w(I(.05,.36,.98,.01,D.svart),2.13,.43,0));for(let c of[-1,1])t.add(w(I(1.06,.46,.02,.01,n),1.6,.46,c*.625),w(new k(new Ut(.075,.085,.07,26),D.alu),1.33,.755,c*.52),w(new k(new Ut(.035,.035,.03,18),r),1.33,.8,c*.52));t.add(wt([A(1.33,.8,-.52),A(1.33,.845,-.4),A(1.33,.845,.4),A(1.33,.8,.52)],.018,r,30)),t.add(w(I(.17,.16,.14,.02,n),1.2,.7,.5),w(I(.175,.025,.145,.01,ve("#d3201c")),1.2,.785,.5),w(I(.14,.14,.12,.03,$({color:"#e9eef0",roughness:.3})),1.9,.6,-.52),wt([A(2.08,.52,.36),A(1.98,.62,.42),A(1.82,.66,.4)],.036,D.krom,24),wt([A(2.08,.52,-.36),A(1.96,.6,-.44),A(1.8,.62,-.36)],.036,D.krom,24)),e.add(w(I(.58,.02,1.24,.01,n),-1.86,.56,0),w(I(.02,.4,1.24,.01,n),-1.6,.76,0));for(let c of[-1,1])e.add(w(I(.58,.4,.02,.01,n),-1.86,.76,c*.62));for(let c=0;c<2;c++){let h=new k(new as(.062,.36,8,24),i);h.rotation.x=Math.PI/2,e.add(w(h,-1.74-c*.17,.645,-.3));let u=new k(new Ut(.02,.02,.07,14),D.krom);u.rotation.x=Math.PI/2,e.add(w(u,-1.74-c*.17,.645,-.03));for(let f of[-.44,-.18]){let p=new k(new Jt(.066,.009,8,26),D.alu);e.add(w(p,-1.74-c*.17,.645,f))}}{let c=Be(128,64),h=c.getContext("2d");h.fillStyle="#f6f7f9",h.font="italic 900 46px Arial, sans-serif",h.textAlign="center",h.textBaseline="middle",h.fillText("NITRO",64,34,120);let u=new Ne(c);u.colorSpace=Se;let f=new k(new gn(.24,.1),new le({map:u,transparent:!0}));f.rotation.set(-Math.PI/2,0,-Math.PI/2),e.add(w(f,-1.74,.7085,-.31))}e.add(w(I(.46,.26,.5,.02,$({color:"#23262c",roughness:.9})),-1.86,.7,.3));let o=new k(new Ut(.17,.17,.02,40),D.svart),a=ke([[0,-.03],[.05,-.026],[.12,.008],[.15,.016],[.165,.006]].reverse(),$({color:"#30353d",roughness:.5}),40),l=new k(new Jt(.172,.01,10,44),new le({color:"#ff40b0",emissive:"#ff2aa8",emissiveIntensity:1.8}));a.rotation.x=-Math.PI/2,l.rotation.x=Math.PI/2,e.add(w(o,-1.86,.835,.3),w(a,-1.86,.85,.3),w(l,-1.86,.848,.3))}lampplats(){let t=[];for(let e of[-1,1])t.push(["ind",.1,.028,[4,.492,e*.62],[-1,0,0],.5,"#ff9a20"],["ind",.09,.03,[-4,.6,e*.7],[1,0,0],.5,"#ff9a20"],["rev",.09,.03,[-4,.6,e*.56],[1,0,0],.55,"#ffffff"],["dimF",.07,.05,[4,.3,e*.68],[-1,0,0],.6,"#fff0b0"]);return t.push(["dimR",.15,.028,[-4,.375,0],[1,0,0],.6,"#ff2a18"]),t}get spegelBlink(){return[.795,.99,1.02]}get skenF(){return[2.36,.605,.58]}get skenB(){return[-2.34,.76,.6]}takPlats(){return[-.22,1.318]}vinge(t){let e=this.lv||(this.lv=new tt);e.parent||this.pa("bak").parent.add(e),e.clear();let n=this.parts,i=this.parts=new tt;super.vinge(t,.02,.085),this.parts=n,Bt(i),e.add(i)}huv(t){t!=="standard"&&super.huv(t,.1,.205,.02)}avgas(t){let e=this.pipes,n=this.c.sp_ror||"grov",i=["#b9a27a","#8a6a9a","#3f6fd0"].map(o=>$({color:o,metalness:1,roughness:.18}));this.mynn=[];let r=(o,a,l,c,h,u)=>{let f=new tt,p=(v,m)=>{let _=ke(v,m,40);_.rotation.set(0,0,Math.PI/2),f.add(_)};p([[c*.92,-h],[c,-h*.9],[c,0]],D.krom),p([[c,0],[c*1.02,.05]],i[0]),p([[c*1.02,.05],[c*1.05,.09]],i[1]),p([[c*1.05,.09],[c*1.1,.13],[c*1.02,.135],[c*.9,.1],[c*.86,0]],i[2]);let g=new k(new en(c*.88,26),D.inre);g.rotation.y=-Math.PI/2,f.add(w(g,-.05,0,0)),f.position.set(o,a,l),f.rotation.z=-u,e.add(f),this.mynn.push([o-.13*Math.cos(u),a+.13*Math.sin(u),l,u])};if(n==="grov"&&r(-2.26,.335,.56,.078,.34,.1),n==="dubbel")for(let o of[-1,1])for(let a of[-.075,.075])r(-2.27,.315,o*.55+a,.052,.24,.03);if(n==="raket")for(let o of[-1,1])e.add(wt([A(-1.9,.24,o*.6),A(-2.25,.26,o*.62),A(-2.44,.42,o*.64),A(-2.62,.86,o*.66),A(-2.76,1.24,o*.67)],.044,D.krom,50)),r(-2.79,1.33,o*.672,.056,.1,1.22);this.eldG?this.eldG.clear():(this.eldG=new tt,this.body.add(this.eldG)),this.eld=this.mynn.map(([o,a,l,c],h)=>{let u=new tt,f=m=>{let _=new cn({map:Lu(m),transparent:!0,depthWrite:!1,blending:ci,side:Ee,toneMapped:!1}),d=new tt;for(let x of[0,1]){let y=new gn(.3,1);y.translate(0,.44,0),y.rotateZ(Math.PI/2),x&&y.rotateX(Math.PI/2);let b=new k(y,_);b.renderOrder=7,d.add(b)}return d.visible=!1,u.add(d),d},p=f(1),g=f(0),v=ei("#5ab0ff",.6);return u.add(v),u.position.set(o,a,l),u.rotation.z=-c,this.eldG.add(u),[p,g,v,h*1.9]})}bakhjul(t){this.spin.slice(0,2).forEach(([e,n])=>{e.rotation.z=-t*n})}puls(t,e){if(!this.eld)return!1;let n=this.nos?1:0;this.nk=(this.nk||0)+(n-(this.nk||0))*Math.min(1,e*10),this.vk===void 0&&(this.vk=0),t<this.vk-.012&&this.vk>.6&&!this.small&&(this.small=.38),this.vk=t,this.small>0&&(this.small=Math.max(0,this.small-e));let i=this.small>0&&Math.sin(this.small*62)>-.1?1:0,r=this.nk>.03||i>0;return!r&&!this.pa0?!1:(this.pa0=r,this.et=(this.et||0)+e*30,this.eld.forEach(([o,a,l,c])=>{let h=this.nk*(.85+.15*Math.sin(this.et+c)+.1*Math.sin(this.et*2.7+c));o.visible=h>.04,o.scale.set(h*1.05,.8+h*.3,.8+h*.3),a.visible=i>0,a.scale.set(.42+.1*Math.sin(this.et*3+c),.8,.8),l.visible=r,l.material.color.set(i&&h<.2?"#ff9a30":"#5ab0ff"),l.scale.setScalar(.35+h*.7+i*.25)}),!0)}hjulhus(t){this._ra=t,super.hjulhus(t)}egna(t,e,n){n("kjol",[t.sp_kit,this._ra],()=>{let i=this.kjol;i.clear();let r=t.sp_kit;r&&r!=="ingen"&&this.kit(i,r),Bt(i)})}kit(t,e){let n=e==="bred",i=this.lack,r=n?D.kol:i,o=2.4;if(t.add(ji([[1.76,.86],[2.12,.88,o-.08,.7],[o+.02,.42,o+(n?.09:.02),0],[o+.02,-.42,o-.08,-.7],[2.12,-.88,1.76,-.86]],.165,.02,r)),n)for(let c of[-1,1]){t.add(wt([A(2.36,.185,c*.36),A(2.33,.27,c*.36)],.007,D.alu,6));for(let[h,u]of[[.36,.22],[.27,.26]]){let f=_n(.16,u,.01,D.kol,.16,0);f.rotation.z=.24,f.rotation.y=-c*.25,t.add(w(f,2.02,h,c*.945))}}else t.add(me([[2.26,.19],[2.36,.19],[2.34,.25],[2.27,.25]],0,1,i,.012));for(let c of[-1,1])t.add(me([[-.93,.15],[.93,.15],[.93,.21],[.84,.255],[-.8,.275],[-.93,.33]],c*(n?.93:.9),.055,r,.012)),n&&t.add(w(I(1.8,.014,.16,.005,D.kol),0,.15,c*.98));t.add(ji([[-1.8,-.76],[-2.28,-.72],[-2.3,.72],[-1.8,.76]],.215,.016,r));for(let c=-3;c<=3;c++)t.add(me([[-2.31,.23],[-1.86,.19],[-1.86,.15],[-2.31,.13]],c*.17,.01,n?D.alu:D.kol,.002));if(!n)return;let a=this.lackD||(this.lackD=(()=>{let c=i.clone();return c.side=Ee,this.lacks.push(c),c.color.copy(i.color),c.metalness=i.metalness,c})()),l=this._ra||tp.ARCH;np.forEach((c,h)=>{for(let u of[-1,1]){let f=[],p=[];for(let _=0;_<=60;_++){let d=-.34+(Math.PI+.68)*_/60,x=Math.cos(d),y=Math.sin(d),b=.82+.18*Math.max(0,y);if([[l[h]-.012,-.03],[l[h]-.01,.072*b],[l[h]+.006,.092*b],[l[h]+.03,.092*b],[l[h]+.085,.066*b],[l[h]+.118,.024],[l[h]+.124,-.012]].forEach(([S,M])=>{let T=c+x*S,R=Math.max(.205,ku[h]+y*S);f.push(T,R,u*(Bu(T,Math.min(.775,R))+M))}),_)for(let S=0;S<6;S++){let M=_*7+S,T=M-7;p.push(T,M,T+1,T+1,M,M+1)}}let m=new Ae;m.setAttribute("position",new $t(f,3)),m.setIndex(p),m.computeVertexNormals(),t.add(new k(m,a));for(let _=0;_<9;_++){let d=.12+(Math.PI-.24)*_/8,x=l[h]+.096,y=c+Math.cos(d)*x,b=ku[h]+Math.sin(d)*x;t.add(w(qe(D.krom,.013,.013,.008),y,b,u*(Bu(y,Math.min(.775,b))+.056)))}}})}lyktor(t){if(this.lyktM=null,t!=="pop")return;let e=this.lyktM=new le({color:"#e9eef2",roughness:.12,clearcoat:1,emissive:"#fff4d8",emissiveIntensity:.05});for(let n of[-1,1])this.popLykta(wc,1.82,n,.56,.27,.34,e);this.popUp(this.popMjuk?this.popK:this.popMal)}},ys=s=>{for(let t of[-1,1])s(t)};function cy(s,t){let e=s.side,n=s.top,i=s.front,r=s.rear,o="#070b10",a="rgba(0,0,0,.92)",l=t.sp_film&&t.sp_film!=="ingen"?t.sp_film:"";ni(s,t.livery,{tx:.2,ty:.54,px:100,by:.56,hx:1.55,hfl:.1,fl:[1,.02,1.05,.05],rad:[.2,.1]}),l&&hy[l](s,t);let c=[[.86,.945],[.6,1.085,.22,1.225],[0,1.262,-.44,1.248],[-.5,1.24,-.5,1.2],[-.5,.965],[.2,.94,.86,.945]],h=[[-.575,.972],[-.575,1.232],[-.72,1.222,-.9,1.16],[-1.08,1.06,-1.16,1],[-1,.985,-.575,.972]];e.fill(c,o,Fe),e.fill(h,o,Fe),[c,h].forEach(x=>e.line(x,"#050607",.024,It,!0)),e.line([[-.537,.96],[-.537,1.25]],"#050607",.06,It),e.line([[.945,.84],[.965,.55,.9,.27],[.86,.245,.78,.245],[-.45,.245],[-.53,.26,-.535,.36],[-.545,.9]],a,.011,ce),e.line([[-.45,.8],[-.27,.797]],"rgba(0,0,0,.75)",.032,It),e.line([[-.445,.803],[-.275,.8]],"#c9ced4",.011),e.line([[2.02,.6],[1.96,.42,2,.2]],a,.009,ce),e.line([[-1.92,.62],[-1.95,.45,-1.9,.26]],a,.009,ce),e.fill([[.905,.56],[.955,.56],[.94,.67],[.89,.67]],"#050607",It);{let[x,y]=e.map(-1.42,.86);e.g.strokeStyle=a,e.k.strokeStyle=ce,[e.g,e.k].forEach(b=>{b.lineWidth=3,b.beginPath(),b.arc(x,y,24,0,7),b.stroke()})}{let[x,y]=ii[t.engine],[b,S]=e.map(-.76,.82);e.g.fillStyle="#f4f6f8",e.g.beginPath(),e.g.roundRect(b-36,S-15,72,30,8),e.g.fill(),Mn(e,x,-.76,.818,27,y)}e.fill([[2.1,.543],[2.6,.543],[2.6,.673],[2.08,.678]],"#06080a",Wt);let u=[[1.045,-.66],[1.125,0,1.045,.66],[.62,.625,.245,.545],[.3,0,.245,-.545],[.62,-.625,1.045,-.66]],f=[[-1.6,-.56],[-1.655,0,-1.6,.56],[-1.18,.56,-.76,.515],[-.7,0,-.76,-.515],[-1.18,-.56,-1.6,-.56]];for(let x of[u,f])n.fill(x,o,Fe),n.line(x,"#050607",.026,It,!0);ys(x=>{n.line([[1.09,x*.73],[1.5,x*.745,1.86,x*.71],[2.08,x*.64,2.18,x*.42]],a,.01,ce),n.line([[1.2,x*.34],[1.7,x*.36,2.12,x*.27]],"rgba(0,0,0,.30)",.01),n.line([[-1.64,x*.61],[-1.8,x*.72,-2.17,x*.72]],a,.01,ce)}),n.line([[2.18,-.42],[2.205,0,2.18,.42]],a,.01,ce),n.line([[1.09,-.73],[1.12,0,1.09,.73]],"#050607",.03,It);let p=i.map;i.map=(x,y)=>p(x,y>.447?y+.038:y),i.fill([[-.6,.245],[.6,.245],[.56,.43],[.5,.445,.4,.445],[-.4,.445],[-.5,.445,-.56,.43]],"#040506",It),ys(x=>i.fill([[x*.645,.25],[x*.77,.27],[x*.76,.4],[x*.66,.41]],"#040506",It)),i.fill([[-.3,.535],[.3,.535],[.32,.61],[-.32,.61]],"#06080a",It);for(let x=0;x<3;x++)i.line([[-.3,.552+x*.02],[.3,.552+x*.02]],"#454d57",.007);{let[x,y]=i.map(0,.573);i.g.fillStyle="#d3201c",i.g.beginPath(),i.g.moveTo(x,y+13),i.g.lineTo(x-15,y-12),i.g.lineTo(x+15,y-12),i.g.closePath(),i.g.fill()}i.fill([[-.2,.452],[.2,.452],[.2,.52],[-.2,.52]],"#f3f5f7");{let[x,y]=i.map(0,.485);i.g.save(),i.g.translate(x,y),i.g.scale(-1,1),i.g.fillStyle="#15171b",i.g.font="900 29px Arial, sans-serif",i.g.textAlign="center",i.g.textBaseline="middle",i.g.fillText("BUS 034",0,1),i.g.restore()}let g=t.head,v="#fffdf4";ys(x=>{let y=(S,M,T,R,P,N)=>i.fill([[x*S,T],[x*M,T],[x*M,R],[x*S,R]],P,N),b=(S,M,T,R)=>{let[P,N]=i.map(x*S,M);[[T*1.45,"#2c343d",Wt],[T,v,Et]].forEach(([V,O,X])=>{i.g.fillStyle=O,i.k.fillStyle=X,[i.g,i.k].forEach(q=>{q.beginPath(),q.arc(P,N,V,0,7),q.fill()})})};if(g==="pop"){y(.37,.72,.535,.6,"#0a0c0f",Wt),i.line([[x*.39,.567],[x*.7,.567]],"#ffb040",.014,Et),n.line([[1.82,x*.39],[1.82,x*.73],[2.09,x*.72],[2.09,x*.39]],a,.009,ce,!0);return}if(i.fill([[x*.345,.52],[x*.8,.505],[x*.8,.64],[x*.345,.622]],"#06080a",Wt),g==="fyrkant"&&(b(.66,.57,17),b(.5,.57,15),i.line([[x*.37,.532],[x*.76,.522]],"#dcecff",.006,Et)),g==="dubbel"&&(b(.655,.572,21),b(.475,.572,21)),g==="smal"&&(i.line([[x*.37,.6],[x*.78,.616]],v,.012,Et),i.line([[x*.37,.6],[x*.37,.54]],v,.012,Et),b(.6,.562,13)),g==="matris")for(let S=0;S<8;S++)for(let M=0;M<3;M++)y(.375+S*.049,.41+S*.049,.53+M*.029,.549+M*.029,"#f4faff",Et);g==="ogon"&&(b(.62,.556,18),b(.47,.55,14),i.fill([[x*.33,.565],[x*.33,.66],[x*.82,.66],[x*.82,.622]],"#0a0c0f",It),i.line([[x*.345,.567],[x*.8,.624]],"#ff9a20",.008,Et)),g!=="pop"&&e.line([[2.12,.613],[2.5,.613]],"#ff9a20",.02,Et)}),i.map=p;let m=t.tail,_="#ff1a14",d=(x,y,b)=>{let[S,M]=r.map(x,y);[[b*1.16,"#0a0b0d",It],[b,_,Et],[b*.64,"#3a0408",Wt],[b*.42,_,Et],[b*.16,"#ffd8d0",Et]].forEach(([T,R,P])=>{r.g.fillStyle=R,r.k.fillStyle=P,[r.g,r.k].forEach(N=>{N.beginPath(),N.arc(S,M,T,0,7),N.fill()})})};r.fill([[-.8,.2],[.8,.2],[.78,.37],[.7,.41],[-.7,.41],[-.78,.37]],"#0a0b0d",It),r.line([[-1,.485],[1,.485]],"rgba(0,0,0,.35)",.008),r.fill([[-.24,.515],[.24,.515],[.24,.605],[-.24,.605]],"#f3f5f7"),Mn(r,"BUS 034",0,.558,40,"#15171b"),r.line([[-.7,.655],[.7,.655]],a,.009,ce),m==="cirklar"&&ys(x=>{d(x*.655,.77,45),d(x*.435,.77,37)}),m==="rund"&&ys(x=>d(x*.62,.77,50)),(m==="stav"||m==="list")&&(r.fill([[-.79,.7],[.79,.7],[.78,.84],[-.78,.84]],"#120204",Wt),m==="stav"?r.line([[-.74,.77],[.74,.77]],_,.028,Et):ys(x=>{r.line([[x*.74,.805],[x*.36,.805],[x*.36,.735],[x*.74,.735]],_,.018,Et,!0)})),m==="trekant"&&ys(x=>{r.fill([[x*.79,.695],[x*.79,.85],[x*.36,.835]],"#1a0304",Wt),r.line([[x*.75,.735],[x*.75,.822],[x*.48,.815]],_,.022,Et,!0)}),Mn(r,"TURBO",0,.765,46,"rgba(246,247,249,.92)")}var Ti=(s,t,e,n)=>{let[i,r]=s.map(t,e);s.g.save(),s.g.translate(i,r),n(s.g),s.g.restore()},ep=(s,t,e)=>{s.rotate(e);for(let n=0;n<5;n++){s.save(),s.rotate(n*1.2566);let i=s.createLinearGradient(0,0,0,-t);i.addColorStop(0,"#ff6fa6"),i.addColorStop(.55,"#ffc2da"),i.addColorStop(1,"#fff1f6"),s.fillStyle=i,s.beginPath(),s.moveTo(0,0),s.bezierCurveTo(-t*.62,-t*.25,-t*.52,-t*.95,-t*.12,-t),s.lineTo(0,-t*.84),s.lineTo(t*.12,-t),s.bezierCurveTo(t*.52,-t*.95,t*.62,-t*.25,0,0),s.fill(),s.strokeStyle="rgba(210,60,120,.45)",s.lineWidth=t*.03,s.stroke(),s.restore()}s.strokeStyle="#d8326e",s.fillStyle="#ffd23f",s.lineWidth=t*.045;for(let n=0;n<9;n++){let i=n/9*6.283;s.beginPath(),s.moveTo(0,0),s.lineTo(Math.cos(i)*t*.34,Math.sin(i)*t*.34),s.stroke(),s.beginPath(),s.arc(Math.cos(i)*t*.36,Math.sin(i)*t*.36,t*.055,0,7),s.fill()}},hy={blixt(s){let t=s.side,e=s.top,n=[[2.3,.6],[.92,.74],[1.1,.6],[-.1,.74],[.14,.555],[-2.3,.66],[-.3,.42],[-.52,.555],[.62,.4],[.4,.545],[2.3,.44]],i=(o,a,l,c)=>{o.path(a)(o.g),o.g.lineJoin="miter",o.g.miterLimit=6,o.g.strokeStyle=c,o.g.lineWidth=l,o.g.stroke(),o.g.fillStyle=c,o.g.fill()};i(t,n,26,"rgba(16,18,24,.95)"),i(t,n,13,"#ff40b0");let r=t.g.createLinearGradient(t.map(2.3,0)[0],0,t.map(-2.3,0)[0],0);r.addColorStop(0,"#ffffff"),r.addColorStop(.5,"#7fe9ff"),r.addColorStop(1,"#18a8ff"),t.path(n)(t.g),t.g.fillStyle=r,t.g.fill(),ys(o=>{let a=[[2.2,o*.1],[1.55,o*.52],[1.66,o*.34],[1.08,o*.56],[1.4,o*.22],[1.3,o*.36],[1.9,o*.06]];i(e,a,18,"rgba(16,18,24,.95)"),i(e,a,9,"#ff40b0"),e.path(a)(e.g),e.g.fillStyle="#c9f4ff",e.g.fill()})},korsbar(s){let t=s.side,e=s.top,n=r=>{let o=Math.sin(r*127.1+31.7)*43758.5;return o-Math.floor(o)},i=(r,o,a)=>{o.forEach((l,c)=>{c&&r.line([o[c-1],l],"#3a2018",a*(1-c/o.length*.7),null)})};i(t,[[-2.3,.36],[-1.6,.56],[-.95,.52],[-.35,.66],[.25,.6],[.8,.72]],.036),i(t,[[-.95,.52],[-.6,.38],[-.2,.36]],.022),i(t,[[-.35,.66],[-.1,.8],[.3,.83]],.018),[[-2.02,.52,62],[-1.72,.72,44],[-.86,.58,70],[-.56,.4,46],[-.4,.7,58],[-.14,.37,40],[.04,.62,52],[.3,.8,36],[.42,.56,62],[.72,.73,44],[1.86,.6,48],[2,.4,38],[-.66,.74,34]].forEach(([r,o,a],l)=>Ti(t,r,o,c=>ep(c,a,l*1.7)));for(let r=0;r<40;r++)Ti(t,-2.1+n(r)*4.2,.28+n(r+50)*.55,o=>{o.rotate(n(r+9)*6),o.fillStyle=r%2?"#ffc2da":"#ff9cc2",o.beginPath(),o.ellipse(0,0,4+n(r+3)*6,2.5+n(r+5)*3,0,0,7),o.fill()});[[1.3,.42,64],[1.55,.18,84],[1.86,.4,50],[1.4,-.22,48],[1.96,-.1,60],[1.72,-.46,70],[-1.86,.3,60],[-1.95,-.16,74],[-.3,.28,60],[-.05,-.18,78],[-.45,-.3,44]].forEach(([r,o,a],l)=>Ti(e,r,o,c=>ep(c,a,l)))},vag(s){let t=s.side,e=s.top,n=(i,r,o,a,l)=>Ti(i,r,o,c=>{c.scale(a*l,a),c.fillStyle="#0f2f6e",c.beginPath(),c.moveTo(-150,90),c.bezierCurveTo(-130,-10,-60,-90,40,-96),c.bezierCurveTo(110,-98,128,-40,92,-22),c.bezierCurveTo(96,-52,62,-64,40,-44),c.bezierCurveTo(0,-8,40,60,150,90),c.closePath(),c.fill(),c.strokeStyle="#7cc8f4",c.lineWidth=7;for(let h=0;h<3;h++)c.beginPath(),c.moveTo(-120+h*26,88),c.bezierCurveTo(-100+h*26,10+h*8,-44+h*18,-58+h*16,26+h*4,-70+h*18),c.stroke();c.fillStyle="#ffffff",[[40,-98,15],[66,-96,17],[92,-84,17],[108,-62,16],[108,-38,14],[92,-20,12],[16,-98,12],[-6,-92,10],[120,-84,7],[130,-52,6],[84,-112,7]].forEach(([h,u,f])=>{c.beginPath(),c.arc(h,u,f,0,7),c.fill()})});t.fill([[-2.6,.15],[2.7,.15],[2.7,.36],[-2.6,.36]],"#0f2f6e");for(let i=0;i<40;i++)for(let r=0;r<2;r++){let[o,a]=t.map(-2.5+i*.13+r%2*.065,.33-r*.055);[[26,"#ffffff"],[21,"#1f6fc0"],[15,"#ffffff"],[10,"#1f6fc0"]].forEach(([l,c])=>{t.g.fillStyle=c,t.g.beginPath(),t.g.arc(o,a,l,Math.PI,0),t.g.fill()})}[[-1.75,.5,.95],[-.55,.53,1.12],[.45,.5,.92],[1.9,.47,.8]].forEach(([i,r,o])=>n(t,i,r,o,1)),Ti(t,-.02,.7,i=>{i.fillStyle="#e8261c",i.beginPath(),i.arc(0,0,40,0,7),i.fill()}),Ti(e,1.62,0,i=>{i.rotate(Math.PI/2),i.fillStyle="#e8261c",i.beginPath(),i.arc(0,0,92,0,7),i.fill()}),Ti(e,1.72,.02,i=>{i.rotate(-Math.PI/2),i.scale(1.25,1.25),i.translate(0,26)})},rymd(s){let t=n=>{let i=Math.sin(n*91.7+11.3)*43758.5;return i-Math.floor(i)};[[s.side,2048,s.side.h],[s.top,2048,912],[s.front,1024,s.front.h],[s.rear,1024,s.rear.h]].forEach(([n,i,r],o)=>{let a=n.g;a.fillStyle="#0b0a24",a.fillRect(0,0,i,r);for(let l=0;l<46;l++){let c=t(l+o*7)*i,h=t(l+60+o)*r,u=90+t(l+9)*190,f=["255,60,170","90,60,255","30,170,255","150,50,220"][l%4],p=a.createRadialGradient(c,h,0,c,h,u);p.addColorStop(0,`rgba(${f},.36)`),p.addColorStop(1,`rgba(${f},0)`),a.fillStyle=p,a.fillRect(c-u,h-u,u*2,u*2)}for(let l=0;l<420;l++)a.fillStyle=`rgba(255,255,255,${(.35+t(l+5)*.65).toFixed(2)})`,a.beginPath(),a.arc(t(l+o*31)*i,t(l+500+o)*r,.7+t(l+77)**6*5,0,7),a.fill()});let e=(n,i,r,o,a,l,c)=>Ti(n,i,r,h=>{let u=h.createRadialGradient(-o*.4,-o*.4,o*.1,0,0,o*1.05);u.addColorStop(0,a),u.addColorStop(1,l),c&&(h.strokeStyle="#ffd98a",h.lineWidth=o*.16,h.beginPath(),h.ellipse(0,0,o*1.7,o*.45,-.35,Math.PI,6.283),h.stroke()),h.fillStyle=u,h.beginPath(),h.arc(0,0,o,0,7),h.fill(),c&&(h.beginPath(),h.ellipse(0,0,o*1.7,o*.45,-.35,0,Math.PI),h.stroke())});e(s.side,.3,.56,58,"#ffe0a0","#c0562a",1),e(s.side,-.8,.5,34,"#bff0ff","#2a5ac0"),e(s.side,1.92,.46,30,"#ffc0e0","#a0308a"),e(s.top,1.55,.05,96,"#d8c0ff","#5a2ac0",1),e(s.top,-.2,-.12,60,"#ffe0a0","#c0562a"),e(s.top,-1.9,.3,48,"#b8ffe0","#1a8a7a")},klister(s){let t=s.side,e=s.top,n=(o,a,l,c,h,u,f,p,g)=>Ti(o,a,l,v=>{v.rotate(p||0),v.font=`${g||"italic 900"} ${f}px Arial, sans-serif`;let m=v.measureText(c).width+f*.7,_=f*1.32;v.fillStyle="#ffffff",v.beginPath(),v.roundRect(-m/2-5,-_/2-5,m+10,_+10,10),v.fill(),v.fillStyle=h,v.beginPath(),v.roundRect(-m/2,-_/2,m,_,7),v.fill(),v.fillStyle=u,v.textAlign="center",v.textBaseline="middle",v.fillText(c,0,f*.05)});n(t,.32,.655,"TURBO-TOMTEN","#d3201c","#ffffff",40,-.03),n(t,-.18,.515,"D\xC4CK-DISCO","#ffd21e","#15171b",36,.03),n(t,.46,.475,"SNABBKORV","#1f5fd0","#ffffff",34,.02),n(t,.1,.375,"BULLE RACING","#17191d","#ffd21e",33,-.02),n(t,.66,.345,"PRUTT 98","#1c9a4e","#ffffff",29,.05),n(t,-.3,.665,"VROOM","#ff40b0","#ffffff",30,-.08),Ti(t,-.34,.39,o=>{o.fillStyle="#ffd21e",o.strokeStyle="#ffffff",o.lineWidth=5,o.beginPath(),o.arc(0,0,25,0,7),o.fill(),o.stroke(),o.fillStyle="#15171b";for(let a of[-9,9])o.beginPath(),o.arc(a,-6,4,0,7),o.fill();o.strokeStyle="#15171b",o.lineWidth=4,o.beginPath(),o.arc(0,2,13,.2,2.94),o.stroke()});let i=Math.PI/2,r=(o,a,l,c,h,u,f)=>Ti(e,o,a,p=>{p.rotate(i),p.scale(1,-1),p.translate(0,0),n({g:p,map:()=>[0,0]},0,0,l,c,h,u,f)});r(1.86,.02,"DRIFT-KUNGEN","#17191d","#ffffff",58,.03),r(1.52,.2,"GLASS & GAS","#ff8fb7","#15171b",46,-.06),r(1.3,-.18,"NITRO","#1f5fd0","#ffffff",50,.08),r(-1.9,0,"HEJ D\xC5!","#ffd21e","#15171b",62,0)}};Ms.VY={hel:[.62,.13,[0,.62,0],9.2],head:[.95,.1,[2,.55,.25],4.3],tail:[-2.2,.1,[-2.1,.72,.08],4.6],hood:[.95,.36,[1.55,.84,0],4.9],roof:[.72,.2,[-.2,1.2,0],5.4],wing:[-2.45,.18,[-1.8,1.1,0],5.8],wheels:[.2,.05,[1.33,.36,.85],2.7],sp_kit:[.7,.08,[.7,.48,.4],7.4],sp_film:[.36,.1,[.1,.62,.6],8.6],sp_ror:[-2.35,.08,[-2.2,.7,.1],5],sp_vinkel:[1.35,.03,[1.6,.48,0],6.2],sp_rok:[-.8,.08,[-1.2,.55,.6],6]};Ms.LUCKVY={dorr:[.55,.14],motor:[.95,.36],bak:[-2.3,.3]};Ms.FLIK={special:[.62,.12],engine:[.95,.3]};Ms.kon=[2.34,.61,.58];var ip=[-1.684,1.684],sp=[.375,.36],uy=-2.6,fy=3,dy=1.75,py=1.08,Vu=.95,Wu=[-2.12,-1.9,-1.3,-.6,-.1,.35,.72,1.1,1.684,2.2,2.5,2.62],my=Le(Wu,[.27,.21,.13,.11,.11,.11,.12,.145,.225,.255,.245,.245]),gy=Le(Wu,[.4,.46,.54,.625,.66,.665,.65,.615,.535,.43,.36,.33]),_y=Le(Wu,[.075,.11,.22,.33,.35,.345,.31,.265,.185,.13,.105,.095]),Xu=s=>{let t=my(s),e=gy(s),n=_y(s),i=e-t;return un([[t,0],[t,n*.55],[t+i*.04,n*.86],[t+i*.26,n*.98],[t+i*.55,n],[t+i*.8,n*.96],[e-i*.03,n*.8],[e,n*.5],[e,0]],40)},Cc=[-1.72,-1.3,-.8,-.3,.1,.4],xy=Le(Cc,[.21,.37,.57,.69,.73,.73]),vy=Le(Cc,[.37,.45,.53,.572,.585,.58]),yy=Le(Cc,[.15,.13,.12,.13,.15,.2]),My=Le(Cc,[.02,.06,.13,.18,.19,.14]),qu=s=>{let t=xy(s),e=vy(s),n=yy(s),i=My(s),r=e-n;return un([[n,0],[n,(t-i)*.7],[n,t-i],[n+r*.22,t-i*.92],[n+r*.46,t-i*.25],[n+r*.66,t],[e-r*.14,t],[e-r*.01,t-.045],[e+.004,t-.16],[e+.012,.2],[e,0]],56)},by=(s,t)=>Math.max(s>-2.12&&s<2.62?Qn(Xu(s),t):0,s>-1.72&&s<.42?Qn(qu(s),t):0),Ec=(s,t)=>Math.max(ti(Xu(s),t),s>-1.72&&s<.42?ti(qu(s),t):0),Sy=()=>fc([Sn(-2.12,2.62,150,12,Xu,(s,t)=>Ke(s,-2.12,-1,t,.34,.04,.12,.01,0),(s,t)=>Ke(s,2.62,1,t,.285,.1,.3,.02,0),40),Sn(-1.72,.4,70,10,qu,(s,t)=>Ke(s,-1.72,-1,t,.26,.06,.2,.01,0),(s,t)=>Ke(s,.4,1,t,.4,.045,.1,.015,.1),56)]),Rc=[-1.98,-1.6,-1.2,-.8,-.5,-.36],Ty=Le(Rc,[.5,.6,.73,.875,.975,1]),wy=Le(Rc,[.34,.38,.42,.46,.48,.5]),Ay=Le(Rc,[.09,.16,.24,.3,.3,.26]),Ey=Le(Rc,[.04,.055,.075,.1,.115,.115]),Cy=s=>{let t=wy(s),e=Ty(s),n=e-t,i=Ay(s),r=Ey(s);return un([[t,i],[t+n*.22,i*.93],[t+n*.46,(i+r)*.47],[t+n*.68,r*1.05],[t+n*.88,r],[e-n*.015,r*.72],[e,r*.3],[e,0]],40)},Ry=()=>Sn(-1.98,-.36,80,10,Cy,(s,t)=>Ke(s,-1.98,-1,t,.42,.05,.2,.01,0),(s,t)=>Ke(s,-.36,1,t,.78,.035,.07,.005,0),40),Hu={namn:"formel",fri:!0,alt:Vu,WX:ip,WR:sp,ARCH:[.1,.1],X0:uy,X1:fy,Y1:dy,Z1:py,DORR:null,txt:[-.34,.38,.68,.2],emb:[-.98,.7,.14,.05],hyttBak:-99,fram:2.625,bak:-2.125,botten:.165,ler:.48,lerZ:.07,kantY:.13,kupe:"if(vP.x > -.30 && vP.x < .60 && abs(vP.z) < .245 - max(0., vP.x - .30) * .42 && n.y > .3 && vP.y > .50) discard;",topY:Ec,sideZ:by,bodyGeo:Sy,cabGeo:Ry},Ac=(s,t)=>$({color:s,roughness:t??.25,clearcoat:1}),Py={mjuk:"#e8302a",medium:"#f5c02e",hard:"#f4f6f8",regn:"#2f8fe8"},Br=(s,t,e,n,i,r)=>{let o=new k(new Ut(n,n,t.distanceTo(e),10),i);return o.position.copy(t).add(e).multiplyScalar(.5),o.quaternion.setFromUnitVectors(A(0,1,0),e.clone().sub(t).normalize()),r&&(o.scale.x=r),s.add(o),o},Ys=class extends An{constructor(t){super(t),this.neon.forEach(e=>{e.position.x=-.36,e.position.y=.07}),this.taket.position.set(-.7,.912,0),this.taket.scale.setScalar(.62),this.mitt=[.15,1.12],this.bakl=new tt,this.body.add(this.bakl)}get F(){return Hu}get metall(){return .2}get hjulM(){return[[.785,.37],[.8,.29]]}arken(t,e){Iy(t,e)}set(t,e){this.farg2(t),super.set(t,e),this.mitt=[.15,1.12],this.forare.visible=!0,t.head==="ingen"&&this.fram.forEach(i=>{i.visible=!1});let n=e&&e.lights&&e.lights!=="av";this.bakM.emissiveIntensity=n?3.2:.35}farg2(t){if(t.sp_monster&&t.sp_monster!=="ingen")this.lack2.color.set(t.sp_farg2||"#f4f6f8"),this.lack2.metalness=.08;else{this.lacks.indexOf(this.lack2)<0&&this.lacks.push(this.lack2);return}let e=this.lacks.indexOf(this.lack2);e>=0&&this.lacks.splice(e,1)}fixed(){let t=this.body,e=D.kol,n=D.svart,i=this.lack2=$({color:"#d3201c",metalness:.2,roughness:.3,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.15});this.bakM=new le({color:"#8a120c",roughness:.25,clearcoat:1,emissive:"#ff1a10",emissiveIntensity:.35}),t.add(ji([[.62,.3],[.55,.62,.36,.78],[-1.02,.79],[-1.14,.76,-1.18,.56],[-1.95,.46],[-1.95,-.46],[-1.18,-.56],[-1.14,-.76,-1.02,-.79],[.36,-.78],[.55,-.62,.62,-.3]],.075,.022,e),w(I(2.5,.016,.28,.006,$({color:"#b98a52",roughness:.8})),-.55,.066,0));for(let u of[-1,1]){t.add(me([[.4,.09],[-.95,.09],[-.98,.135],[-.55,.15],[.2,.165],[.4,.2]],u*.782,.01,e,.002));for(let _=0;_<4;_++){let d=me([[.62,.1],[.46,.1],[.42,.4-_*.05],[.52,.38-_*.05]],0,.008,e,.002),x=new tt;x.add(d),x.rotation.y=-u*.22,t.add(w(x,.06,0,u*(.4+_*.09)))}let f=I(.02,.2,.34,.07,D.inre),p=I(.03,.225,.37,.085,this.lack);t.add(w(p,.446,.465,u*.515),w(f,.456,.465,u*.515));for(let _=0;_<3;_++)t.add(w(I(.012,.008,.31,.003,n),.468,.41+_*.055,u*.515));let g=ne(1,this.lack,24,16);g.scale.set(.075,.042,.1);let v=ne(1,D.krom,20,12);v.scale.set(.01,.034,.085),t.add(w(g,.58,.765,u*.6),w(v,.511,.765,u*.6)),Br(t,A(.56,.6,u*.3),A(.57,.745,u*.55),.01,n,1.8),Br(t,A(.42,.57,u*.56),A(.55,.735,u*.6),.009,n,1.8),t.add(me([[2.74,.075],[2.74,.15],[2.62,.27,2.4,.3],[2.24,.3],[2.24,.09],[2.36,.075]],u*.93,.016,i,.004),me([[2.62,.13],[2.4,.13],[2.38,.32],[2.6,.3]],u*.085,.014,n));let m=_n(.1,.46,.012,e,.1,0);t.add(w(m,2.48,.078,u*.965));for(let _ of[.12,.28,.44])t.add(me([[-1.86,.08],[-2.26,.2],[-2.26,.3],[-2.05,.26],[-1.86,.15]],u*_,.01,e,.002))}let r=ji([[-1.9,-.47],[-2.27,-.47],[-2.27,.47],[-1.9,.47]],0,.012,e),o=new tt;o.add(r),o.position.set(-1.9,.095,0),r.position.x=1.9,o.rotation.z=-.42,t.add(o,w(I(.035,.045,.98,.012,n),-2.255,.265,0));let a=(u,f,p,g,v,m)=>{let _=_n(p,g,.022,v,.12,-.05);_.rotation.z=-m,t.add(w(_,u,f,0))};a(2.6,.115,1.84,.24,e,.04),a(2.44,.15,1.84,.16,i,.2);for(let u of[-1,1])for(let[f,p,g,v]of[[2.345,.195,e,.34],[2.275,.24,this.lack,.44]]){let m=_n(.76,.11,.016,g,.12,0);m.rotation.z=-v,t.add(w(m,f,p,u*.54))}let l=$({color:"#1a1c20",roughness:.35,metalness:.3,clearcoat:.6});for(let u of[-1,1])t.add(wt([A(.47,.905,0),A(.43,.915,u*.1),A(.28,.925,u*.215),A(.02,.915,u*.262),A(-.22,.875,u*.262),A(-.36,.79,u*.25),A(-.42,.66,u*.24)],.027,l,50));t.add(wt([A(.7,.63,0),A(.62,.74,0),A(.53,.85,0),A(.45,.912,0)],.021,l,20));for(let u of[-1,1]){let f=[];for(let p of[-.3,-.15,0,.15,.3,.42,.52,.585]){let g=.245-Math.max(0,p-.3)*.42;f.push(A(p,Ec(p,g)+.004,u*g))}f.push(A(.605,Ec(.605,0)+.004,0)),t.add(wt(f,.02,n,50)),t.add(w(I(.42,.1,.07,.03,$({color:"#22252a",roughness:.85})),-.09,.655,u*.215))}let c=ne(1,D.inre,28,18);c.scale.set(.016,.066,.082);let h=new k(new Jt(.082,.011,10,40),e);h.rotation.y=Math.PI/2,h.scale.set(1,.82,1),t.add(w(c,-.322,.905,0),w(h,-.318,.905,0)),t.add(w(I(.012,.13,.012,.003,n),-.312,.905,0)),t.add(me([[-.92,.8],[-1.05,.84,-1.3,.84],[-1.88,.8],[-2,.6],[-1.96,.48],[-1.5,.58]],0,.014,i,.004));for(let u of[-1,1])t.add(w(I(.3,.05,.012,.02,D.inre),-1.48,.515,u*.165))}inside(){let t=this.inre=new tt,e=$({color:"#17191d",roughness:.8});this.body.add(t),t.add(w(I(.95,.03,.56,.01,e),.12,.2,0));let n=I(.12,.56,.4,.05,e);n.rotation.z=.42,t.add(w(n,-.16,.45,0));let i=new tt;i.add(I(.035,.12,.24,.03,D.svart),w(I(.012,.055,.1,.008,$({color:"#101a2a",emissive:"#39d0ff",emissiveIntensity:.8,roughness:.2})),-.022,.012,0));for(let[v,m,_]of[[-.03,.07,"#e8302a"],[-.03,-.07,"#43d05a"],[.03,.085,"#f5c02e"],[.03,-.085,"#2f8fe8"]])i.add(w(ne(.01,Ac(_),10,8),-.022,v,m));i.rotation.z=-.35,t.add(w(i,.4,.64,0)),Bt(t);let r=this.forare=new tt;this.hj=Ac("#f5c02e",.16),this.hj2=Ac("#e8473c",.16);let o=$({color:"#e9edf1",roughness:.75}),a=$({color:"#20242a",roughness:.7}),l=ne(1,o);l.scale.set(.15,.18,.205),r.add(w(l,-.06,.56,0));for(let v of[-1,1])r.add(wt([A(-.04,.62,v*.17),A(.16,.55,v*.2),A(.36,.64,v*.12)],.042,o,14),w(ne(.038,a,14,10),.385,.645,v*.115));let c=ne(.135,this.hj,40,28);c.scale.set(1.06,1.05,.95);let h=ne(1,this.hj,24,16);h.scale.set(.07,.06,.082);let u=new k(new Ue(.1395,36,12,Math.PI-1.25,2.5,1.18,.5),$({color:"#0b0e14",roughness:.04,clearcoat:1,metalness:.3}));u.scale.set(1.06,1.05,.95);let f=new k(new Ue(.1368,40,8,0,6.283,.52,.2),this.hj2);f.scale.set(1.06,1.05,.95);let p=new k(new Ue(.1368,24,8,0,6.283,0,.22),this.hj2);p.scale.copy(f.scale);let g=new tt;g.add(c,w(h,.066,-.07,0),u,f,p),g.position.set(0,.805,0),g.rotation.z=-.06,r.add(g),Bt(r),t.add(r)}lampplats(){let t=[];for(let e of[-1,1])t.push(["ind",.022,.07,[2.752,.115,e*.93],[-1,0,0],.45,"#ff9a20"],["ind",.09,.03,[-2.278,.265,e*.43],[1,0,0],.45,"#ff9a20"],["rev",.09,.03,[-2.278,.265,e*.27],[1,0,0],.5,"#ffffff"],["dimF",.08,.022,[2.728,.12,e*.52],[-1,0,0],.5,"#fff0b0"]);return t.push(["dimR",.2,.03,[-2.278,.265,0],[1,0,0],.55,"#ff2a18"]),t}hit(t,e){return Math.abs(t[0])>2.2?A(...t):super.hit(t,e)}get spegelBlink(){return[.6,.765,.7]}get skenF(){return[2.42,.345,.16]}get skenB(){return[-2.27,.36,.1]}hjulhus(){this.arch.clear(),this.U.uA0.value.set(-1.684,-9,.01),this.U.uA1.value.set(1.684,-9,.01)}fjadring(t){let e=this.susp,n=$({color:"#1b1d21",roughness:.4,metalness:.2,clearcoat:.5}),i=this.lift,r=$({color:"#f28a1e",roughness:.3,metalness:.4,clearcoat:1});ip.forEach((o,a)=>{let l=a?[.485,.175]:[.45,.15],c=a?[.27,.165]:[.25,.16],h=a?.67:.62,u=a?.24:.3;for(let f of[-1,1]){for(let g of[-1,1])Br(e,A(o+g*u,l[0]+i,f*l[1]),A(o,t[a]+.11,f*h),.013,n,1.7),Br(e,A(o+g*u,c[0]+i,f*c[1]),A(o,t[a]-.12,f*h),.013,n,1.7);Br(e,A(o+(a?.05:.12),l[0]+i+.015,f*l[1]),A(o,t[a]-.1,f*(h-.03)),.011,n),Br(e,A(o-(a?.14:.2),(a?.4:.33)+i,f*.17),A(o-.12,t[a]+.02,f*h),.009,D.alu);let p=new k(new Ut(t[a]*.5,t[a]*.46,.13,32),D.kol);if(p.rotation.x=f*Math.PI/2,e.add(w(p,o,t[a],f*(h+.03))),i>.05){let g=A(o+.02,l[0]+i+.02,f*(l[1]+.06)),v=A(o+.02,t[a]-.06,f*(h-.1)),m=[],_=v.clone().sub(g),d=A(1,0,0),x=_.clone().normalize().cross(d);for(let y=0;y<=110;y++){let b=y/110*6.283*8;m.push(g.clone().addScaledVector(_,y/110).addScaledVector(d,Math.cos(b)*.038).addScaledVector(x,Math.sin(b)*.038))}e.add(new k(new nn(new je(m),170,.01,6),r))}}})}egna(t,e,n){n("hjalm",t.sp_hjalm,()=>{let i=t.sp_hjalm||"#f5c02e";this.hj.color.set(i),this.hj2.color.set(i==="#e8473c"?"#2f6fd6":"#e8473c")}),n("dack",[this.key.hjul,t.sp_dack],()=>{let i=t.sp_dack||"mjuk",r=$({color:Py[i],roughness:.7}),o=$({color:"#3a3e45",roughness:.9});this.spin.forEach(([a],l)=>{let c=l>>1,h=JSON.parse(this.key.hjul)[1]*sp[c],u=this.hjulM[c][1]/2;a.children.filter(g=>g.userData.ring).forEach(g=>a.remove(g));let f=new tt,p=u*1.043;if(f.userData.ring=1,f.add(ke([[h*.835,p-.004],[h*.85,p+.002],[h*.905,p+.002],[h*.92,p-.006]].reverse(),r,80)),i==="regn")for(let g=0;g<30;g++)for(let v of[-1,1]){let m=g/30*6.283,_=new k(new Tn(.016,.006,u*.8),o);_.position.set(Math.cos(m)*h,Math.sin(m)*h,v*u*.45),_.rotation.set(0,0,m+Math.PI/2),_.rotateY(v*.5),f.add(_)}Bt(f),f.userData.ring=1,a.add(f)})}),n("kjol",[t.sp_kamera],()=>{let i=this.kjol;if(i.clear(),t.sp_kamera==="ja"){i.add(w(I(.05,.07,.022,.008,D.svart),-.5,1,0),w(I(.1,.045,.26,.018,D.svart),-.49,1.045,0));for(let r of[-1,1]){i.add(w(I(.102,.047,.035,.015,Ac("#f5c02e")),-.49,1.045,r*.115));let o=ne(1,D.glas,16,10);o.scale.set(.012,.016,.016),i.add(w(o,-.44,1.047,r*.075))}Bt(i)}}),n("bakl",t.tail,()=>{let i=this.bakl,r=D.svart,o=this.bakM,a=-2.19;if(i.clear(),i.add(w(I(.12,.085,.09,.02,r),-2.14,.345,0)),t.tail==="regn"){i.add(w(I(.03,.125,.125,.012,r),a,.37,0));for(let l=0;l<4;l++)for(let c=0;c<4;c++)i.add(w(I(.012,.021,.021,.004,o),a-.018,.328+l*.028,(c-1.5)*.028))}if(t.tail==="list"&&i.add(w(I(.03,.05,.54,.016,r),a,.37,0),w(I(.012,.02,.5,.007,o),a-.017,.37,0)),t.tail==="trekant"){i.add(me([[0,0],[.001,0],[.001,.001]],0,.001,r));let l=new $e;l.moveTo(-.095,.06),l.lineTo(.095,.06),l.lineTo(0,-.085),l.closePath();let c=new Zi;c.moveTo(-.05,.036),c.lineTo(0,-.04),c.lineTo(.05,.036),c.closePath();let h=new k(new hn(l,{depth:.02,bevelEnabled:!0,bevelSize:.014,bevelThickness:.004,bevelSegments:2}),r);h.rotation.y=-Math.PI/2,i.add(w(h,a+.01,.385,0)),l.holes.push(c);let u=new k(new hn(l,{depth:.012,bevelEnabled:!1}),o);u.rotation.y=-Math.PI/2,i.add(w(u,a-.012,.385,0))}Bt(i)})}takPlats(){return[0,0]}takdel(t,e){super.takdel(t,e),t!=="inget"&&this.taket.add(w(I(.26,.08,.2,.03,D.svart),-.02,-.03,0))}vinge(t){let e=this.parts,n=this.lack,i=this.lack2,r=D.kol,o=(l,c,h,u,f,p,g)=>{let v=_n(l,c,g||.03,f,.16,0);v.rotation.z=-p,e.add(w(v,h,u,0))},a=(l,c)=>{for(let h of[-1,1])e.add(me([[-1.84,.44],[-1.74,.46],[l+.16,c-.12,l+.06,c],[l-.06,c],[l+.02,c-.16,-1.84,.44]],h*.05,.012,r,.003))};if(t==="lapp"){o(.92,.22,-2.12,.545,n,.1),o(.92,.1,-2.25,.585,r,.3,.016),e.add(w(I(.2,.06,.06,.02,r),-2.02,.5,0));for(let l of[-1,1])e.add(me([[-1.98,.5],[-2.3,.5],[-2.32,.64],[-2.05,.6]],l*.465,.012,i))}if(t==="hog"){a(-2.1,1.05),o(1.16,.32,-2.12,1.07,n,.1,.036);for(let l of[-1,1])e.add(me([[-1.94,1],[-1.93,1.09],[-2.3,1.17],[-2.32,1.02],[-2.1,.97]],l*.585,.014,i))}if(t==="dubbel"){a(-2.08,.98),o(1.06,.3,-2.08,.8,r,.08,.034),o(1.06,.28,-2.14,1.04,n,.12,.034);for(let l of[-1,1])e.add(me([[-1.9,.74],[-1.92,.9],[-1.99,1.1,-2.1,1.13],[-2.32,1.14],[-2.32,.74]],l*.535,.014,i))}if(t==="gt"){a(-2.1,.88),o(1,.36,-2.11,.885,n,.1,.036),o(1,.17,-2.32,.965,r,.52,.02),o(.98,.17,-2.2,.5,r,.25,.018),e.add(w(I(.1,.03,.035,.012,r),-2.26,.975,0));for(let l of[-1,1]){e.add(me([[-1.89,.8],[-1.9,.96],[-1.98,1.02,-2.1,1.03],[-2.42,1.04],[-2.43,.72],[-2.4,.56,-2.33,.5],[-2.3,.33],[-2.12,.33],[-2.1,.52,-1.98,.64]],l*.505,.016,i));for(let c=0;c<3;c++)e.add(w(I(.1,.01,.004,.002,D.inre),-2.34,.82-c*.035,l*.516))}}}huv(t){let e=this.parts;if(t==="scoop"){let n=new k(new Ue(1,40,20,0,6.283,0,1.571),this.lack);n.scale.set(.24,.085,.125),n.rotation.z=-.12,e.add(w(n,1.02,.6,0));let i=ne(1,D.inre,24,14);i.scale.set(.035,.032,.085),e.add(w(i,1.215,.612,0),w(I(.01,.006,.15,.002,D.krom),1.248,.61,0))}if(t==="kupol"){let n=new k(new Ue(1,44,20,0,6.283,0,1.571),this.lack);n.scale.set(.4,.075,.17),n.rotation.z=-.13,e.add(w(n,1.18,.585,0));for(let i of[-1,1])e.add(wt([A(.9,.672,i*.055),A(1.15,.668,i*.06),A(1.42,.612,i*.05)],.006,D.krom,20))}if(t==="ventiler")for(let n of[-1,1])for(let i=0;i<6;i++){let r=.05-i*.125,o=.5-i*.012,a=_n(.24-i*.012,.085,.012,D.kol,.1,0);a.rotation.z=.24,e.add(w(a,r,Ec(r,o)+.014,n*o))}}avgas(t){let e={el:[],v6:[[.47,0]],v8:[[.47,-.052],[.47,.052]],v12:[[.445,-.046],[.445,.046],[.53,-.046],[.53,.046]],diesel:[[.48,0]]}[t],n={v12:.74,v8:.85,diesel:1.45}[t]||1.15;e.forEach(([i,r])=>{let o=ke([[.04,-.16],[.047,.07],[.052,.076],[.047,.08],[.04,.06],[.036,-.12]],t==="diesel"?D.alu:D.krom,36);o.rotation.set(0,0,Math.PI/2),o.scale.set(n,1,n),this.pipes.add(w(o,-2.12,i,r));let a=new k(new en(.038*n,24),D.inre);a.rotation.y=-Math.PI/2,this.pipes.add(w(a,-2.175,i,r))})}lyktor(t){let e=this.framl;if(this.lyktM=null,t==="ingen")return;let n=this.lyktM=new le({color:"#e9eef2",roughness:.12,clearcoat:1,emissive:"#f4f8ff",emissiveIntensity:.05}),i=D.svart;if(t==="smal")for(let r of[-1,1]){let o=I(.26,.055,.06,.022,i),a=I(.17,.016,.012,.006,n),l=I(.014,.032,.042,.008,n);o.rotation.y=a.rotation.y=r*.1,o.rotation.z=a.rotation.z=-.14,e.add(w(o,2.26,.355,r*.142),w(a,2.27,.357,r*.174),w(l,2.392,.337,r*.132))}if(t==="stav"){e.add(w(I(.045,.042,.66,.016,i),2.58,.395,0),w(I(.012,.02,.62,.007,n),2.604,.395,0));for(let r of[-1,1])e.add(w(I(.03,.07,.014,.005,i),2.55,.35,r*.06))}}};function Iy(s,t){let e=s.side,n=s.top,i=s.front,r=s.rear,o="rgba(0,0,0,.85)",a=t.sp_farg2||"#f4f6f8",l=t.sp_monster;if(l==="halv"&&(e.fill([[.12,0],[.46,1.75],[-2.6,1.75],[-2.6,0]],a),n.fill([[.25,-1.1],[.25,1.1],[-2.6,1.1],[-2.6,-1.1]],a),r.fill([[-1.1,0],[1.1,0],[1.1,1.7],[-1.1,1.7]],a),e.line([[.12,0],[.46,1.75]],"#111317",.016),n.line([[.25,-1.1],[.25,1.1]],"#111317",.016)),l==="pil"&&(e.fill([[2.8,.27],[1,.42],[.3,.4],[-2.3,.6],[-2.3,.4],[.3,.27],[1,.32],[2.8,.25]],a),e.fill([[-.36,.7],[-2.1,.52],[-2.1,.4],[-.36,.84]],a),n.fill([[2.75,0],[1.2,.1],[.55,.3],[.3,.62],[-1.75,.38],[-1.75,.2],[.1,.4],[.75,0],[.1,-.4],[-1.75,-.2],[-1.75,-.38],[.3,-.62],[.55,-.3],[1.2,-.1]],a)),l==="rand"){for(let[b,S]of[[.3,.37],[.42,.465]])e.fill([[2.8,b-.02],[.5,b+.05],[-2.4,b+.02],[-2.4,S+.02],[.5,S+.05],[2.8,S-.02]],a);e.fill([[-.3,.8],[-2.1,.47],[-2.1,.51],[-.3,.87]],a);for(let b of[-1,1])n.fill([[2.8,b*.03],[2.8,b*.06],[-2.4,b*.11],[-2.4,b*.05]],a),n.fill([[.5,b*.46],[.5,b*.56],[-1.8,b*.3],[-1.8,b*.22]],a);i.fill([[-.06,0],[-.03,0],[-.03,1],[-.06,1]],a),i.fill([[.06,0],[.03,0],[.03,1],[.06,1]],a)}ni(s,t.livery,{tx:0,ty:.3,px:62,by:.42,hx:1.32,hfl:0,fl:[.95,-.05,.72,.04],rad:[.075,.03],rb:.085,opx:46,utanText:1}),e.line([[.72,.12],[.74,.66]],o,.008,ce),e.line([[1.98,.22],[2,.5]],o,.009,ce),n.line([[1.99,-.2],[1.99,.2]],o,.009,ce);for(let b=0;b<5;b++)e.line([[-.62-b*.07,.74],[-.66-b*.07,.64]],"#07080a",.018,It);for(let b of[-1,1])n.line([[.36,b*.3],[-.6,b*.32],[-1.6,b*.15]],"rgba(0,0,0,.45)",.008);e.fill([[-1.62,.4],[-1.78,.28],[-1.9,.28],[-1.75,.42]],"#050607",It);let c=e.c.width/e.w,[h,u,f,p]=Hu.emb,[g,v,m,_]=Hu.txt;for(let[b,S,M,T]of[[g,v,m,_],[h,u,f,p]]){let[R,P]=e.map(b-M-.02,S+T+.02),[N,V]=e.map(b+M+.02,S-T-.02),[,O]=e.map(b,S+T+.02+Vu);for(let X of[e.g,e.k])X.drawImage(X.canvas,R*c,P*c,(N-R)*c,(V-P)*c,R,O,N-R,V-P)}let d=(b,S,M)=>[0,1].forEach(T=>{let[R,P]=e.map(b,S+T*Vu);e.g.save(),e.g.translate(R,P),e.g.scale(T?-1:1,1.16),e.g.textAlign="center",e.g.textBaseline="middle",M(e.g),e.g.restore()}),x=t.sp_nr&&t.sp_nr!=="ingen"?t.sp_nr:"",y={polis:["POLIS","#0d3f96"],taxi:["TAXI","#15171b"]}[t.livery];if(y&&d(-.1,.32,b=>{b.font="900 62px Arial, sans-serif",b.lineWidth=7,b.lineJoin="round",b.strokeStyle="#fff",b.strokeText(y[0],0,0),b.fillStyle=y[1],b.fillText(y[0],0,0)}),x&&d(y?-.7:-.22,.43,b=>{b.fillStyle="#f6f7f9",b.beginPath(),b.arc(0,0,49,0,7),b.fill(),b.lineWidth=5,b.strokeStyle="#15171b",b.stroke(),b.fillStyle="#15171b",b.font=`900 ${x.length>1?56:72}px Arial, sans-serif`,b.fillText(x,0,3)}),x&&!y){let[b,S]=n.map(1.38,0);n.g.save(),n.g.translate(b,S),n.g.rotate(Math.PI/2),n.g.scale(1,-1),n.g.fillStyle="#f6f7f9",n.g.beginPath(),n.g.ellipse(0,0,50,46,0,0,7),n.g.fill(),n.g.fillStyle="#15171b",n.g.font=`900 ${x.length>1?54:70}px Arial, sans-serif`,n.g.textAlign="center",n.g.textBaseline="middle",n.g.fillText(x,0,4),n.g.restore()}{let[b,S]=ii[t.engine];d(h,u,M=>{M.fillStyle="#f4f6f8",M.beginPath(),M.roundRect(-36,-14,72,28,8),M.fill(),M.fillStyle=S,M.font="900 24px Arial, sans-serif",M.fillText(b,0,1)})}}Ys.VY={hel:[.66,.2,[0,.48,0],8.8],head:[.8,.26,[2.2,.3,.1],4.6],tail:[-1.8,.16,[-2.1,.48,0],3.7],hood:[.95,.42,[.85,.55,0],5.6],roof:[.72,.22,[-.35,.92,0],4.2],wing:[-2.35,.22,[-1.95,.72,0],5.2],wheels:[.2,.05,[1.684,.37,.8],2.7],sp_monster:[.62,.24,[.15,.48,0],9.4],sp_nr:[.3,.16,[-.1,.5,.5],4.6],sp_dack:[.24,.05,[1.684,.37,.8],2.7],sp_kamera:[.75,.24,[-.25,.92,0],3.4]};Ys.FLIK={tail:[-1.82,.14],engine:[-1.85,.2]};Ys.kon=[2.88,.33,.16];var Jo=new F;function fi(s,t,e,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;Jo.copy(t),Jo[n]=0,Jo.normalize();let c=.5*o/(o+a),h=1-Jo.angleTo(s)/l;return Math.sign(Jo[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Pc=class s extends Tn{constructor(t=1,e=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new F,c=new F,h=new F(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,g=u.length/6,v=new F,m=.5/o;for(let _=0,d=0;_<u.length;_+=3,d+=2)switch(l.fromArray(u,_),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[_+0]=h.x*Math.sign(l.x)+c.x*r,u[_+1]=h.y*Math.sign(l.y)+c.y*r,u[_+2]=h.z*Math.sign(l.z)+c.z*r,f[_+0]=c.x,f[_+1]=c.y,f[_+2]=c.z,Math.floor(_/g)){case 0:v.set(1,0,0),p[d+0]=fi(v,c,"z","y",r,n),p[d+1]=1-fi(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),p[d+0]=1-fi(v,c,"z","y",r,n),p[d+1]=1-fi(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),p[d+0]=1-fi(v,c,"x","z",r,t),p[d+1]=fi(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),p[d+0]=1-fi(v,c,"x","z",r,t),p[d+1]=1-fi(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),p[d+0]=1-fi(v,c,"x","y",r,t),p[d+1]=1-fi(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),p[d+0]=fi(v,c,"x","y",r,t),p[d+1]=1-fi(v,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var bs={sport:An,suv:Yn,lastbil:Bi,monster:_s,brandbil:vs,tuner:Ms,buss:Qi,formel:Ys};function Ly(s){let t=new qi,e=(h,u,f,p,g,v,m,_)=>{let d=new k(new Tn(h,u,f),new cn({color:new Kt(_||"#ffffff").multiplyScalar(m)}));d.position.set(p,g,v),t.add(d)},n=s==="ute",i=s==="natt"?.25:1,[r,o,a,l]=n?[".09,.13,.05",".22,.30,.14",".95,1.05,1.15",".20,.42,.85"]:[".10,.105,.115",".2,.21,.23",".62,.68,.76",".16,.18,.21"],c=new k(new Tn(24,10,24),new Bn({side:wn,uniforms:{k:{value:s==="natt"?.12:n?1.25:1}},vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 p; uniform float k; void main(){ float y = p.y / 5.; vec3 c = y < -.2 ? mix(vec3(${r}), vec3(${o}), smoothstep(-1., -.2, y)) : mix(vec3(${a}), vec3(${l}), smoothstep(-.2, .5, y)); gl_FragColor = vec4(c * k, 1.); }`}));return c.position.y=3.9,t.add(c),n?(e(2.6,.1,2.6,5,8.4,5,60,"#fff4dc"),e(9,.1,3,-3,8.4,-2,3.2),e(5,.1,2,3,8,7,2.4)):(e(9,.1,1.1,0,7.6,0,13*i),e(9,.1,.5,0,6.6,4.4,10*i),e(9,.1,.5,0,6.6,-4.4,10*i),e(.1,2.6,5,11,3.2,3,3.2*i,"#dfeaff"),e(.1,2.6,5,-11,3.2,-2,1.4*i,"#f4f6ff"),e(7,1.4,.1,-1,3.4,11.4,2.6*i),e(7,1.4,.1,2,3.4,-11.4,2.2*i)),t}var Yu=(s,t,e)=>{let n=Be(s,t),i=n.getContext("2d");return e(i,s,t),new Ne(n)},Lc=(s,t,e,n,i)=>{let r=new k(new gn(s,t),e);return r.rotation.x=-Math.PI/2,r.position.y=n,r.renderOrder=i,r},Nt=null,rp=!1;function op(){if(Nt||rp)return Nt;let s;try{s=new Ur({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return rp=!0,null}s.toneMapping=No,s.toneMappingExposure=.92,s.setClearColor(0,0),s.autoClear=!0,s.domElement.className="bg-gl",s.setPixelRatio(1),s.setSize(640,420,!1);let t=new ms(s),e={};for(let r of["verk","ute","natt"])e[r]=t.fromScene(Ly(r),.012).texture;t.dispose();let n=Yu(256,140,(r,o,a)=>{for(let l=0;l<26;l++){let c=l/25;r.fillStyle=`rgba(6,8,12,${.012+c*.062})`,r.beginPath(),r.roundRect(4+c*26,4+c*26,o-8-c*52,a-8-c*52,30-c*12),r.fill()}}),i=Yu(256,128,(r,o,a)=>{r.translate(o/2,a/2),r.scale(o/2,a/2);let l=r.createRadialGradient(0,0,0,0,0,1);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.55,"rgba(255,255,255,.55)"),l.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=l,r.fillRect(-1,-1,2,2)});return Nt={R:s,env:e,sk:n,nt:i,tum:{},ko:[],kopior:new Map,scen:null},Nt}var Dc=class{constructor(t,e){this.s=new qi,this.vag=new tt,this.s.add(this.vag),this.bil=new bs[e](t),this.vag.add(this.bil.root),this.sol=new us("#ffffff",1.1),this.sol.position.set(3,7,5),this.s.add(this.sol),this.sk=Lc(5.7,3.1,new cn({map:Nt.sk,transparent:!0,depthWrite:!1,toneMapped:!1}),.006,2),this.ne=Lc(6.4,3.9,new cn({map:Nt.nt,transparent:!0,depthWrite:!1,blending:ci,toneMapped:!1}),.008,3),this.nl=new Us("#fff",0,4),this.nl.position.set(0,.06,0),this.vag.add(this.sk,this.ne,this.nl)}set(t,e,n){this.bil.set(t,e),this.sk.scale.x=1+(this.bil.mitt[1]-1)*.95,this.sk.position.x=this.bil.mitt[0],this.sk.scale.y=this.bil.mitt[4]||1,this.s.environment=Nt.env[n],this.s.environmentIntensity=n==="natt"?.9:1,this.sol.intensity={verk:1.1,ute:2.2,natt:.3}[n];let i=this.bil.neonCol;this.ne.visible=!!i,this.nl.intensity=i?4:0,i&&(this.ne.material.color.set(i),this.ne.material.opacity=n==="natt"?.9:.75,this.nl.color.set(i))}},Ic={color:[.62,.13],livery:[.62,.13],special:[.62,.16],roof:[.75,.24],wing:[-2.42,.2],hood:[1,.3],head:[1.02,.16],tail:[-2.25,.12],wheels:[.28,.06],engine:[-2.35,.12],neon:[.62,.14],chassi:[.42,.06]},Vn=new mn(20,1.5,.5,60),Dy=(s,t,e,n)=>[s,e,n,...["color","livery","roof","wing","hood","head","tail","wheels","engine","neon","height","wsize"].map(i=>t[i]),...Object.keys(t).filter(i=>i.startsWith("sp_")).sort().map(i=>i+t[i]),(t.dirt||[]).map(i=>Math.round(i*4)).join("")].join("|"),Zu=(s,t)=>(s.dirt||[]).map((e,n)=>t&&t[n]?[...t[n],e]:null);function Ny(s){if(s.motor)return Uy(s);let{duk:t,typ:e,vy:n,lys:i}=s,r=bs[e].mini?bs[e].mini(s.c,n):s.c,o=t.width,a=t.height,l=Dy(e,r,n,i)+o+a,c=t.getContext("2d");if(Nt.kopior.has(l)){c.drawImage(Nt.kopior.get(l),0,0);return}let h=Nt.tum[e]||(Nt.tum[e]=new Dc(.5,e)),u=bs[e].VY,f=Nt.R,p=h.bil;h.set(r,{lights:i||"av"},"verk"),p.dirt(Zu(r,s.fl)),p.oppet.stege=n==="sp_stege"?.42:0,p.lucka("dorr",n==="sp_dorr"?1:0),p.slap&&(p.slap.visible=!u[n]||n==="hel"||n==="sp_slap"||n==="sp_modell"||e==="buss"&&p.ledd);let[g,v,m,_]=u[n]||u.hel,d=!u[n]||n==="hel",x=d?[m[0]+p.mitt[0],m[1]+(p.mitt[2]||0),m[2]]:m,y=d?_*(p.mitt[3]||1+(p.mitt[1]-1)*.95):_,b=n==="wheels"?0:p.lift;Vn.aspect=o/a,Vn.clearViewOffset(),Vn.updateProjectionMatrix();let S=y*Math.max(1,1.45/Vn.aspect);Vn.position.set(x[0]+Math.sin(g)*Math.cos(v)*S,x[1]+b+Math.sin(v)*S,x[2]+Math.cos(g)*Math.cos(v)*S),Vn.lookAt(x[0],x[1]+b,x[2]);let M=f.getSize(new lt);(M.x<o||M.y<a)&&(f.setSize(Math.max(M.x,o),Math.max(M.y,a),!1),Nt.scen&&(Nt.scen.storlek=""));let T=f.getSize(new lt).y;f.setViewport(0,0,o,a),f.setScissor(0,0,o,a),f.setScissorTest(!0),f.render(h.s,Vn),c.clearRect(0,0,o,a),c.drawImage(f.domElement,0,T-a,o,a,0,0,o,a),f.setScissorTest(!1);let R=Be(o,a);R.getContext("2d").drawImage(t,0,0),Nt.kopior.size>60&&Nt.kopior.delete(Nt.kopior.keys().next().value),Nt.kopior.set(l,R),Nt.scen&&(Nt.scen.smuts=!0)}function lp(s){for(let t of Object.keys(Nt.tum)){if(t===s)continue;let e=Nt.tum[t];delete Nt.tum[t],cp(e)}}function cp(s){Object.values(s.bil.sheets).forEach(t=>{t.tc.dispose(),t.tm.dispose(),t.c.width=t.c.height=t.m.width=t.m.height=1}),s.s.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>e.dispose())})}function Uy(s){let{duk:t,motor:e}=s,n=t.width,i=t.height,r=t.getContext("2d"),o="motor"+e+n+i,a=Nt.R;if(Nt.kopior.has(o)){r.drawImage(Nt.kopior.get(o),0,0);return}let l=new qi,c=mc(e),h=new us("#ffffff",1.6);h.position.set(2,5,4),l.environment=Nt.env.verk,l.environmentIntensity=1.15,l.add(c,h);let u=Lc(1.15,.8,new cn({map:Nt.sk,transparent:!0,depthWrite:!1,toneMapped:!1}),.001,2);l.add(u);let f=new Xn().setFromObject(c),p=f.getCenter(new F),g=.8,v=.36,m=Math.max(f.max.y*2.9,(f.max.x-f.min.x)*2.35)+.15;Vn.aspect=n/i,Vn.clearViewOffset(),Vn.near=.1,Vn.updateProjectionMatrix(),Vn.position.set(p.x+Math.sin(g)*Math.cos(v)*m,p.y+Math.sin(v)*m,p.z+Math.cos(g)*Math.cos(v)*m),Vn.lookAt(p.x,p.y-.01,p.z);let _=a.getSize(new lt);(_.x<n||_.y<i)&&(a.setSize(Math.max(_.x,n),Math.max(_.y,i),!1),Nt.scen&&(Nt.scen.storlek=""));let d=a.getSize(new lt).y;a.setViewport(0,0,n,i),a.setScissor(0,0,n,i),a.setScissorTest(!0),a.render(l,Vn),Vn.near=.5,r.clearRect(0,0,n,i),r.drawImage(a.domElement,0,d-i,n,i,0,0,n,i),a.setScissorTest(!1);let x=Be(n,i);x.getContext("2d").drawImage(t,0,0),Nt.kopior.set(o,x),Nt.scen&&(Nt.scen.smuts=!0)}function ap(){Nt&&Nt.ko.length&&!Nt.gar&&(Nt.gar=requestAnimationFrame(function s(){if(!Nt)return;let t=performance.now();for(;Nt.ko.length&&performance.now()-t<14;){let e=Nt.ko.shift();if(e.alltid||e.duk.isConnected||!e.vantat){if(!e.alltid&&!e.duk.isConnected){e.vantat=1,Nt.ko.push(e);break}Ny(e)}}Nt.scen&&Nt.scen.rita(),!Nt.ko.length&&Nt.scen&&lp(Nt.scen.typ),Nt.gar=Nt.ko.length?requestAnimationFrame(s):0}))}var hp={typer:Object.keys(bs),kan(s){return!hp.typer.includes(s)||window.HLK_INTE3D?!1:!!op()},miniatyr(s,t,e,n,i,r){let o=Be(300,e==="hel"?174:190);return o.className="bg-mini3",Nt.ko.push({duk:o,typ:s,c:JSON.parse(JSON.stringify(t)),vy:e||"hel",lys:n,fl:i,alltid:r}),ap(),o},motorbild(s){let t=Be(320,220);return t.className="bg-mini3",Nt.ko.push({duk:t,motor:s}),ap(),t},scen(s,t){t=t||"sport",op()&&(Nt.ko=Nt.ko.filter(z=>z.duk.isConnected),lp(t));let e=bs[t].kon,n=new Dc(1,t),i=Nt.R,r=new mn(24,1,.5,80),o=new Fs(-1,1,1,-1,-50,50),a=-.25,l=.1,c=Ic.color,h=null,u="verk",f=null,p=null,g={},v=null,m=new kn(4,4,{samples:0,type:jn}),_=Yu(512,512,(z,H)=>{let Q=z.createRadialGradient(H/2,H/2,10,H/2,H/2,H/2);Q.addColorStop(0,"#c3ccd6"),Q.addColorStop(.6,"#97a2af"),Q.addColorStop(1,"#78838f"),z.fillStyle=Q,z.fillRect(0,0,H,H),z.strokeStyle="rgba(255,255,255,.10)",z.lineWidth=1;for(let ot=20;ot<H/2;ot+=5)z.beginPath(),z.arc(H/2,H/2,ot,0,7),z.stroke();z.strokeStyle="#f2b91e",z.lineWidth=9,z.beginPath(),z.arc(H/2,H/2,H/2-13,0,7),z.stroke(),z.strokeStyle="#1d232b";for(let ot=0;ot<36;ot++)z.beginPath(),z.arc(H/2,H/2,H/2-13,ot/36*6.283,ot/36*6.283+.087),z.stroke()});_.colorSpace=Se,_.anisotropy=8;let d=new cn({map:_}),x={value:new lt(1,1)},y={value:1};d.onBeforeCompile=z=>{z.uniforms.sp={value:m.texture},z.uniforms.res=x,z.uniforms.mork=y,z.fragmentShader=z.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D sp; uniform vec2 res; uniform float mork;`).replace("#include <opaque_fragment>",`vec4 q = texture2D(sp, gl_FragCoord.xy / res) * .5; vec2 e = 1.6 / res; q += texture2D(sp, gl_FragCoord.xy / res + e * vec2(2., 1.)) * .25 + texture2D(sp, gl_FragCoord.xy / res - e * vec2(2., 1.)) * .25; outgoingLight = outgoingLight * mork * (1. - q.a * .34) + q.rgb * .34;
#include <opaque_fragment>`)};let b=new tt,S=new k(new en(2.62,96),d),M=new k(new Ut(2.62,2.68,.1,96,1,!0),new Di({color:"#8b96a3",metalness:.9,roughness:.3}));S.rotation.x=-Math.PI/2,M.position.y=-.05;let T=Lc(7.4,6.4,new cn({map:Nt.nt,color:"#0a0d12",transparent:!0,opacity:.5,depthWrite:!1,toneMapped:!1}),-.1,0);b.add(S,M,T),n.s.add(b);let R=[-1,1].map(z=>{let H=new Ut(.05,.75,3.4,28,1,!0);H.rotateZ(Math.PI/2),H.translate(1.7,0,0);let Q={k:{value:1}},ot=new k(H,new Bn({uniforms:Q,transparent:!0,depthWrite:!1,side:Ee,blending:ci,vertexShader:"varying float x; void main(){ x = position.x / 3.4; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying float x; uniform float k; void main(){ gl_FragColor = vec4(1., .95, .78, k * pow(1. - clamp(x, 0., 1.), 1.6) * smoothstep(0., .06, x) * .15); }"}));return ot.position.set(e[0],e[1],z*e[2]),ot.renderOrder=5,n.bil.body.add(ot),ot});s.prepend(i.domElement);let P=z=>{u!=="verk"||z.target.closest("button")||(h=[z.clientX,z.clientY,a,l,z.pointerId],c=null)},N=z=>{!h||z.pointerId!==h[4]||(a=h[2]-(z.clientX-h[0])*.009,l=Math.max(.03,Math.min(.42,h[3]+(z.clientY-h[1])*.004)),W.smuts=!0)},V=()=>{h=null};s.addEventListener("pointerdown",P),window.addEventListener("pointermove",N),window.addEventListener("pointerup",V),window.addEventListener("pointercancel",V);let O={dorr:0,motor:0,bak:0,stege:0},X=0,q=0,et=0;n.bil.popMjuk=!0;let W={smuts:!0,storlek:"",typ:t,bil:n.bil,oppna(z,H,Q){O[z]=H?1:0;let ot=bs[t].LUCKVY;H&&Q!==!1&&ot&&ot[z]&&W.flik(null,ot[z])},varv(z,H){X=z,q=H||0},satt(z,H,Q){p=z,g=H,v=Q||v;let ot=u==="kor"&&g.natt;n.set(p,g,u==="kor"?ot?"natt":"ute":"verk"),u!=="kor"&&(n.vag.position.x=u==="verk"?-n.bil.mitt[0]:0,b.scale.set(n.bil.mitt[1],1,n.bil.mitt[1]),n.bil.slap&&(n.bil.slap.rotation.z=0)),n.bil.dirt(Zu(p,v));let At=g.lights&&g.lights!=="av";R.forEach(Ft=>{Ft.visible=At&&u!=="kor"&&p.head!=="ingen";{let j=n.bil.pop?n.bil.popPos:e;Ft.position.set(j[0],j[1],(Ft===R[0]?-1:1)*j[2]),n.bil.pop&&n.bil.popK<.75&&(Ft.visible=!1)}Ft.material.uniforms.k.value=g.lights==="hel"?1.5:.8,Ft.scale.set(g.lights==="hel"?1.25:.8,1,1),Ft.rotation.z=g.lights==="hel"?0:-.1}),g.natt&&u==="kor"&&(n.s.environmentIntensity=1.4),W.smuts=!0},lage(z){if(u=z,z!=="verk")for(let H in O)O[H]=0,n.bil.oppet[H]&&n.bil.lucka(H,0);b.visible=z==="verk",n.sk.visible=!0,z==="verk"&&(n.vag.matrixAutoUpdate=!0,n.vag.position.set(0,0,0),n.vag.rotation.set(0,0,0),n.vag.scale.setScalar(1),c=c||Ic.color),W.smuts=!0},flik(z,H){c=H||(bs[t].FLIK||{})[z]||Ic[z]||Ic.color,Math.abs(c[0]-a)>Math.PI&&(a+=Math.sign(c[0]-a)*2*Math.PI),W.smuts=!0},vy(z,H){a=z,l=H,c=null,W.smuts=!0},matt(z){f=z,W.smuts=!0},smutsa(z){n.bil.dirt(Zu({dirt:z},v)),W.smuts=!0},blink(z){Object.assign(g,z),n.bil.blink(g),W.smuts=!0},skaka(z){n.bil.body.position.y=n.bil.lift+z/89,n.bil.efter&&n.bil.efter(z/89),n.bil.oppet.motor&&(n.bil.motG.position.y=n.bil.motY+z/60,n.bil.motG.rotation.x=z/90),W.smuts=!0},rulla(z){n.bil.rulla(z),W.smuts=!0},sladda(z){et!==z&&(et=z,W.smuts=!0)},smutsig(){W.smuts=!0},skugga(z){n.sk.visible!==z&&(n.sk.visible=z,W.smuts=!0)},slap(z){n.bil.slap&&(n.bil.slap.rotation.z=z)},vag(z,H,Q,ot,At,Ft,j){let Lt=n.vag;Lt.matrixAutoUpdate=!1;let Xt=new we,pt=new we;Xt.makeTranslation(z,Ft-H,0).multiply(pt.makeRotationZ(-Q)).multiply(pt.makeRotationX(.09)).multiply(pt.makeRotationY(-.3-et)).multiply(pt.makeScale(ot/Math.cos(.3),ot/Math.cos(.3),ot/Math.cos(.3))),Lt.matrix.copy(Xt),Lt.matrixWorldNeedsUpdate=!0,o.left=0,o.right=At,o.top=Ft,o.bottom=0,o.near=-900,o.far=900,o.position.set(0,0,0),o.updateProjectionMatrix(),W.smuts=!0},punkt(z){let H=new F(...z).applyMatrix4(n.bil.body.matrixWorld).project(r);return f?[(H.x*.5+.5)*f.w,(.5-H.y*.5)*f.h]:[0,0]},steg(z){for(let H in O){let Q=n.bil.oppet[H];if(Q!==O[H]){let ot=z*1.6,At=O[H]>Q?Math.min(1,Q+ot):Math.max(0,Q-ot);n.bil.oppet[H]=At;let Ft=Object.assign({},n.bil.oppet);for(let j in Ft)n.bil.oppet[j]=Ft[j]>=1?1:Ft[j]*Ft[j]*(3-2*Ft[j]);n.bil.stall(),Object.assign(n.bil.oppet,Ft),W.smuts=!0}}if(X>40&&n.bil.oppet.motor&&n.bil.flakt&&(n.bil.flakt.rotation.x-=z*Math.min(26,4+X/160),W.smuts=!0),n.bil.popSteg(z)&&(W.smuts=!0,n.bil.popMal&&n.bil.popK>.75&&u!=="kor"&&R.forEach(H=>{H.visible=!0})),n.bil.puls&&n.bil.puls(q,z)&&(W.smuts=!0),W.smuts&&z>0&&(Nt.trog=(Nt.trog||0)*.97+(z>.04?.03:0),Nt.trog>.6&&(Nt.kval||0)<3&&(Nt.kval=(Nt.kval||0)+1,Nt.trog=0)),c&&u==="verk"){let H=c[0]-a,Q=c[1]-l;if(Math.abs(H)+Math.abs(Q)>.002){let ot=Math.min(1,z*5);a+=H*ot,l+=Q*ot,W.smuts=!0}}W.rita()},rita(){if(!W.smuts||!f||!p||s.isConnected===!1)return;W.smuts=!1;let z=Nt.kval||0,H=Math.min([u==="kor"?1.5:2,1.35,1,1][z],window.devicePixelRatio||1),Q=Math.max(2,Math.round(f.w*H)),ot=Math.max(2,Math.round(f.h*H)),At=Q+"x"+ot;if(W.storlek!==At&&(W.storlek=At,i.setSize(Q,ot,!1),m.setSize(Math.ceil(Q/2),Math.ceil(ot/2)),x.value.set(Q,ot)),i.setViewport(0,0,Q,ot),u==="kor"){i.render(n.s,o);return}let Ft=u==="tvatt"?0:a,j=u==="tvatt"?.035:l,vt=89*f.u*(u==="tvatt"?1:.94*(n.bil.zoom||1)),Lt=f.h/(2*vt*Math.tan(r.fov*Math.PI/360));r.aspect=f.w/f.h,r.position.set(Math.sin(Ft)*Math.cos(j)*Lt,.5+Math.sin(j)*Lt,Math.cos(Ft)*Math.cos(j)*Lt),r.lookAt(0,.5,0);let Xt=u==="tvatt"?f.my:Math.min(f.my,f.h-vt*(2.95*n.bil.mitt[1]*Math.sin(j)+.26));if(r.setViewOffset(f.w,f.h,f.w/2-f.mx,f.h/2-(Xt-.5*vt),f.w,f.h),r.updateMatrixWorld(),b.visible&&z>2)i.setRenderTarget(m),i.clear(),i.setRenderTarget(null);else if(b.visible){let pt=n.vag,qt=[b,n.sk,n.ne,...R],ze=qt.map(Yt=>Yt.visible);qt.forEach(Yt=>{Yt.visible=!1}),pt.scale.y=-1,i.setRenderTarget(m),i.setViewport(0,0,m.width,m.height),i.clear(),i.render(n.s,r),i.setRenderTarget(null),pt.scale.y=1,qt.forEach((Yt,he)=>{Yt.visible=ze[he]}),i.setViewport(0,0,Q,ot),y.value=1}i.render(n.s,r)},slut(){s.removeEventListener("pointerdown",P),window.removeEventListener("pointermove",N),window.removeEventListener("pointerup",V),window.removeEventListener("pointercancel",V),i.domElement.remove(),m.dispose(),W.smuts=!1,f=null,cp(n),Nt&&Nt.scen===W&&(Nt.scen=null)},info:()=>i.info.render};return Nt.scen=W,W},slut(){if(!Nt)return;let s=Nt.R;Nt.ko.length=0,cancelAnimationFrame(Nt.gar||0),Nt=null;try{s.dispose(),s.forceContextLoss()}catch{}}};window.BIL3D=hp;window.HLK_THREE={Scene:qi,PerspectiveCamera:mn,WebGLRenderer:Ur,Color:Kt,Fog:ao,Mesh:k,Group:tt,BufferGeometry:Ae,Float32BufferAttribute:$t,MeshLambertMaterial:Co,MeshStandardMaterial:Di,MeshBasicMaterial:cn,ShaderMaterial:Bn,SphereGeometry:Ue,CylinderGeometry:Ut,ConeGeometry:In,TorusGeometry:Jt,BoxGeometry:Tn,PlaneGeometry:gn,CircleGeometry:en,IcosahedronGeometry:wo,ExtrudeGeometry:hn,Shape:$e,Path:Zi,InstancedMesh:ho,Object3D:ln,Vector2:lt,Vector3:F,Euler:ai,Quaternion:Wn,Raycaster:Os,HemisphereLight:Po,DirectionalLight:us,SpotLight:Lo,PointLight:Us,CanvasTexture:Ne,Points:fo,PointsMaterial:Ar,LineSegments:uo,LineBasicMaterial:wr,PMREMGenerator:ms,TubeGeometry:nn,CatmullRomCurve3:je,RoundedBoxGeometry:Pc};})();
