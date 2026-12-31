(()=>{var bd=0,hh=1,Td=2;var wo=1,wd=2,yr=3,Si=0,gn=1,Ie=2,bs=0,Mr=1,ns=2,uh=3,dh=4,Ad=5;var Ts=100,Ed=101,Rd=102,Cd=103,Pd=104,Id=200,Ld=201,Dd=202,Nd=203,fh=204,ph=205,Ud=206,Fd=207,Od=208,Bd=209,kd=210,zd=211,Gd=212,Vd=213,Hd=214,Ca=0,Pa=1,Ia=2,tr=3,La=4,Da=5,Na=6,Ua=7,dl=0,Wd=1,Xd=2,bi=0,mh=1,gh=2,_h=3,xh=4,vh=5,yh=6,Ao=7;var Mh=300,Oi=301,is=302,Eo=303,Ro=304,er=1e3,gi=1001,Fa=1002,He=1003,fl=1004;var Sh=1005;var En=1006,qd=1007;var Bi=1008;var Bn=1009,bh=1010,Th=1011,Sr=1012,pl=1013,ci=1014,Dn=1015,Hn=1016,ml=1017,gl=1018,ws=1020,wh=35902,Ah=35899,Eh=1021,Rh=1022,hi=1023,xi=1026,Ti=1027,_l=1028,xl=1029,ss=1030,vl=1031;var yl=1033,Co=33776,Po=33777,Io=33778,Lo=33779,Ml=35840,Sl=35841,bl=35842,Tl=35843,wl=36196,Al=37492,El=37496,Rl=37488,Cl=37489,Do=37490,Pl=37491,Il=37808,Ll=37809,Dl=37810,Nl=37811,Ul=37812,Fl=37813,Ol=37814,Bl=37815,kl=37816,zl=37817,Gl=37818,Vl=37819,Hl=37820,Wl=37821,Xl=36492,ql=36494,Yl=36495,Zl=36283,$l=36284,No=36285,Jl=36286;var Xr=2300,Oa=2301,Ea=2302,Jc=2303,Kc=2400,jc=2401,Qc=2402;var Yd=3200;var Uo=0,Zd=1,ki="",Ue="srgb",qr="srgb-linear",Yr="linear",Ae="srgb";var Ra=7680;var $d=519,Jd=512,Kd=513,jd=514,Ch=515,Qd=516,tf=517,Ph=518,Ih=519,Lh=35044;var Dh="300 es",Zn=2e3,nr=2001;function Rp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Cp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cp.Float16Array=Float16Array);function Pp(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Zr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function ef(){let s=Zr("canvas");return s.style.display="block",s}var Lu={},ir=null;function $r(...s){let t="THREE."+s.shift();ir?ir("log",t,...s):console.log(t,...s)}function nf(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function $t(...s){s=nf(s);let t="THREE."+s.shift();if(ir)ir("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Wt(...s){s=nf(s);let t="THREE."+s.shift();if(ir)ir("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function $n(...s){let t=s.join(" ");t in Lu||(Lu[t]=!0,$t(...s))}function sf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var rf={[Ca]:Ca,[Ia]:Na,[La]:La,[tr]:Da,[Pa]:Pa,[Na]:Ia,[Ua]:Ua,[Da]:tr},vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let i=n[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Mc=Math.PI/180,Jr=180/Math.PI;function rs(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[s&255]+vn[s>>8&255]+vn[s>>16&255]+vn[s>>24&255]+"-"+vn[t&255]+vn[t>>8&255]+"-"+vn[t>>16&15|64]+vn[t>>24&255]+"-"+vn[e&63|128]+vn[e>>8&255]+"-"+vn[e>>16&255]+vn[e>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function le(s,t,e){return Math.max(t,Math.min(e,s))}function Ip(s,t){return(s%t+t)%t}function Sc(s,t,e){return(1-e)*s+e*t}function Kl(s){return Math.pow(2,Math.floor(Math.log2(s)))}function jl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function of(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function af(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=jl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var kh=class kh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};kh.prototype.isVector2=!0;var ot=kh,Jn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],p=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(u!==x||l!==p||c!==f||h!==g){let d=l*p+c*f+h*g+u*x;d<0&&(p=-p,f=-f,g=-g,x=-x,d=-d);let _=1-a;if(d<.9995){let m=Math.acos(d),y=Math.sin(m);_=Math.sin(_*m)/y,a=Math.sin(a*m)/y,l=l*_+p*a,c=c*_+f*a,h=h*_+g*a,u=u*_+x*a}else{l=l*_+p*a,c=c*_+f*a,h=h*_+g*a,u=u*_+x*a;let m=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=m,c*=m,h*=m,u*=m}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],p=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*f-c*p,t[e+1]=l*g+h*p+c*u-a*f,t[e+2]=c*g+h*f+a*p-l*u,t[e+3]=h*g-a*u-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),p=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"YXZ":this._x=p*h*u+c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"ZXY":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u-p*f*g;break;case"ZYX":this._x=p*h*u-c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u+p*f*g;break;case"YZX":this._x=p*h*u+c*f*g,this._y=c*f*u+p*h*g,this._z=c*h*g-p*f*u,this._w=c*h*u-p*f*g;break;case"XZY":this._x=p*h*u-c*f*g,this._y=c*f*u-p*h*g,this._z=c*h*g+p*f*u,this._w=c*h*u+p*f*g;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],p=n+a+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,i=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+i*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},zh=class zh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Du.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*i-a*n),h=2*(a*e-r*i),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return bc.copy(this).projectOnVector(t),this.sub(bc)}reflect(t){return this.sub(bc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zh.prototype.isVector3=!0;var N=zh,bc=new N,Du=new Jn,Gh=class Gh{constructor(t,e,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c)}set(t,e,n,i,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],g=n[8],x=i[0],d=i[3],_=i[6],m=i[1],y=i[4],M=i[7],S=i[2],b=i[5],v=i[8];return r[0]=o*x+a*m+l*S,r[3]=o*d+a*y+l*b,r[6]=o*_+a*M+l*v,r[1]=c*x+h*m+u*S,r[4]=c*d+h*y+u*b,r[7]=c*_+h*M+u*v,r[2]=p*x+f*m+g*S,r[5]=p*d+f*y+g*b,r[8]=p*_+f*M+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,p=a*l-h*r,f=c*r-o*l,g=e*u+n*p+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(i*c-h*n)*x,t[2]=(a*n-i*o)*x,t[3]=p*x,t[4]=(h*e-i*l)*x,t[5]=(i*r-a*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-i*c,i*l,-i*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return $n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Tc.makeScale(t,e)),this}rotate(t){return $n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Tc.makeRotation(-t)),this}translate(t,e){return $n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Tc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Gh.prototype.isMatrix3=!0;var ee=Gh,Tc=new ee,Nu=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uu=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lp(){let s={enabled:!0,workingColorSpace:qr,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ae&&(i.r=Di(i.r),i.g=Di(i.g),i.b=Di(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ae&&(i.r=Qs(i.r),i.g=Qs(i.g),i.b=Qs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ki?Yr:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[qr]:{primaries:t,whitePoint:n,transfer:Yr,toXYZ:Nu,fromXYZ:Uu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:t,whitePoint:n,transfer:Ae,toXYZ:Nu,fromXYZ:Uu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}}),s}var xe=Lp();function Di(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Qs(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Us,Ba=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Us===void 0&&(Us=Zr("canvas")),Us.width=t.width,Us.height=t.height;let i=Us.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=Us}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Di(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Di(e[n]/255)*255):e[n]=Di(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dp=0,sr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(wc(i[o].image)):r.push(wc(i[o]))}else r=wc(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function wc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Ba.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var Np=0,Ac=new N,Rn=class s extends vi{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=gi,i=gi,r=En,o=Bi,a=hi,l=Bn,c=s.DEFAULT_ANISOTROPY,h=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=rs(),this.name="",this.source=new sr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ac).x}get height(){return this.source.getSize(Ac).y}get depth(){return this.source.getSize(Ac).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case er:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case Fa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case er:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case Fa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Mh;Rn.DEFAULT_ANISOTROPY=1;var Vh=class Vh{constructor(t=0,e=0,n=0,i=1){this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,l=t.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],g=l[9],x=l[2],d=l[6],_=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-x)<.01&&Math.abs(g-d)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+x)<.1&&Math.abs(g+d)<.1&&Math.abs(c+f+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(f+1)/2,S=(_+1)/2,b=(h+p)/4,v=(u+x)/4,T=(g+d)/4;return y>M&&y>S?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=b/n,r=v/n):M>S?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=b/i,r=T/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=v/r,i=T/r),this.set(n,i,r,e),this}let m=Math.sqrt((d-g)*(d-g)+(u-x)*(u-x)+(p-h)*(p-h));return Math.abs(m)<.001&&(m=1),this.x=(d-g)/m,this.y=(u-x)/m,this.z=(p-h)/m,this.w=Math.acos((c+f+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Vh.prototype.isVector4=!0;var Re=Vh,ka=class extends vi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Rn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:En,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let i=this._depthTexture;this.textures.length===0&&i!==null&&i.renderTarget===this&&(i.image.width=t,i.image.height=e,i.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let i=Object.assign({},t.textures[e].image);this.textures[e].source=new sr(i)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends ka{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Kr=class extends Rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var za=class extends Rn{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ul=class ul{constructor(t,e,n,i,r,o,a,l,c,h,u,p,f,g,x,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,l,c,h,u,p,f,g,x,d)}set(t,e,n,i,r,o,a,l,c,h,u,p,f,g,x,d){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=u,_[14]=p,_[3]=f,_[7]=g,_[11]=x,_[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ul().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,i=1/Fs.setFromMatrixColumn(t,0).length(),r=1/Fs.setFromMatrixColumn(t,1).length(),o=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let p=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=p-x*c,e[9]=-a*l,e[2]=x-p*c,e[6]=g+f*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,f=l*u,g=c*h,x=c*u;e[0]=p+x*a,e[4]=g*a-f,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=x+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,f=l*u,g=c*h,x=c*u;e[0]=p-x*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=x-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,f=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-f,e[8]=p*c+x,e[1]=l*u,e[5]=x*c+p,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-p*u,e[8]=g*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*u+g,e[10]=p-x*u}else if(t.order==="XZY"){let p=o*l,f=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=p*u+x,e[5]=o*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*h,e[10]=x*u+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Up,t,Fp)}lookAt(t,e,n){let i=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Yi.crossVectors(n,kn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Yi.crossVectors(n,kn)),Yi.normalize(),qo.crossVectors(kn,Yi),i[0]=Yi.x,i[4]=qo.x,i[8]=kn.x,i[1]=Yi.y,i[5]=qo.y,i[9]=kn.y,i[2]=Yi.z,i[6]=qo.z,i[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],g=n[2],x=n[6],d=n[10],_=n[14],m=n[3],y=n[7],M=n[11],S=n[15],b=i[0],v=i[4],T=i[8],C=i[12],R=i[1],U=i[5],G=i[9],F=i[13],V=i[2],H=i[6],O=i[10],k=i[14],J=i[3],W=i[7],nt=i[11],ht=i[15];return r[0]=o*b+a*R+l*V+c*J,r[4]=o*v+a*U+l*H+c*W,r[8]=o*T+a*G+l*O+c*nt,r[12]=o*C+a*F+l*k+c*ht,r[1]=h*b+u*R+p*V+f*J,r[5]=h*v+u*U+p*H+f*W,r[9]=h*T+u*G+p*O+f*nt,r[13]=h*C+u*F+p*k+f*ht,r[2]=g*b+x*R+d*V+_*J,r[6]=g*v+x*U+d*H+_*W,r[10]=g*T+x*G+d*O+_*nt,r[14]=g*C+x*F+d*k+_*ht,r[3]=m*b+y*R+M*V+S*J,r[7]=m*v+y*U+M*H+S*W,r[11]=m*T+y*G+M*O+S*nt,r[15]=m*C+y*F+M*k+S*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],p=t[10],f=t[14],g=t[3],x=t[7],d=t[11],_=t[15],m=l*f-c*p,y=a*f-c*u,M=a*p-l*u,S=o*f-c*h,b=o*p-l*h,v=o*u-a*h;return e*(x*m-d*y+_*M)-n*(g*m-d*S+_*b)+i*(g*y-x*S+_*v)-r*(g*M-x*b+d*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],p=t[10],f=t[11],g=t[12],x=t[13],d=t[14],_=t[15],m=e*a-n*o,y=e*l-i*o,M=e*c-r*o,S=n*l-i*a,b=n*c-r*a,v=i*c-r*l,T=h*x-u*g,C=h*d-p*g,R=h*_-f*g,U=u*d-p*x,G=u*_-f*x,F=p*_-f*d,V=m*F-y*G+M*U+S*R-b*C+v*T;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/V;return t[0]=(a*F-l*G+c*U)*H,t[1]=(i*G-n*F-r*U)*H,t[2]=(x*v-d*b+_*S)*H,t[3]=(p*b-u*v-f*S)*H,t[4]=(l*R-o*F-c*C)*H,t[5]=(e*F-i*R+r*C)*H,t[6]=(d*M-g*v-_*y)*H,t[7]=(h*v-p*M+f*y)*H,t[8]=(o*G-a*R+c*T)*H,t[9]=(n*R-e*G-r*T)*H,t[10]=(g*b-x*M+_*m)*H,t[11]=(u*M-h*b-f*m)*H,t[12]=(a*C-o*U-l*T)*H,t[13]=(e*U-n*C+i*T)*H,t[14]=(x*y-g*S-d*m)*H,t[15]=(h*S-u*y+p*m)*H,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,p=r*c,f=r*h,g=r*u,x=o*h,d=o*u,_=a*u,m=l*c,y=l*h,M=l*u,S=n.x,b=n.y,v=n.z;return i[0]=(1-(x+_))*S,i[1]=(f+M)*S,i[2]=(g-y)*S,i[3]=0,i[4]=(f-M)*b,i[5]=(1-(p+_))*b,i[6]=(d+m)*b,i[7]=0,i[8]=(g+y)*v,i[9]=(d-m)*v,i[10]=(1-(p+x))*v,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements;t.x=i[12],t.y=i[13],t.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Fs.set(i[0],i[1],i[2]).length(),a=Fs.set(i[4],i[5],i[6]).length(),l=Fs.set(i[8],i[9],i[10]).length();r<0&&(o=-o),si.copy(this);let c=1/o,h=1/a,u=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,e.setFromRotationMatrix(si),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,i,r,o,a=Zn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-i),p=(e+t)/(e-t),f=(n+i)/(n-i),g,x;if(l)g=r/(o-r),x=o*r/(o-r);else if(a===Zn)g=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===nr)g=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=Zn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-i),p=-(e+t)/(e-t),f=-(n+i)/(n-i),g,x;if(l)g=1/(o-r),x=o/(o-r);else if(a===Zn)g=-2/(o-r),x=-(o+r)/(o-r);else if(a===nr)g=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ul.prototype.isMatrix4=!0;var ve=ul,Fs=new N,si=new ve,Up=new N(0,0,0),Fp=new N(1,1,1),Yi=new N,qo=new N,kn=new N,Fu=new ve,Ou=new Jn,Kn=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],p=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Fu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ou.setFromEuler(this),this.setFromQuaternion(Ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var rr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Op=0,Bu=new N,Os=new Jn,Ri=new ve,Yo=new N,Lr=new N,Bp=new N,kp=new Jn,ku=new N(1,0,0),zu=new N(0,1,0),Gu=new N(0,0,1),Vu={type:"added"},zp={type:"removed"},Bs={type:"childadded",child:null},Ec={type:"childremoved",child:null},Rc=!0,Cc=!0,Ze=class s extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new N,e=new Kn,n=new Jn,i=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ve},normalMatrix:{value:new ee}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=Rc,this.matrixWorldAutoUpdate=Cc,this.matrixWorldNeedsUpdate=!1,this.layers=new rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(ku,t)}rotateY(t){return this.rotateOnAxis(zu,t)}rotateZ(t){return this.rotateOnAxis(Gu,t)}translateOnAxis(t,e){return Bu.copy(t).applyQuaternion(this.quaternion),this.position.add(Bu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ku,t)}translateY(t){return this.translateOnAxis(zu,t)}translateZ(t){return this.translateOnAxis(Gu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yo.copy(t):Yo.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Lr,Yo,this.up):Ri.lookAt(Yo,Lr,this.up),this.quaternion.setFromRotationMatrix(Ri),i&&(Ri.extractRotation(i.matrixWorld),Os.setFromRotationMatrix(Ri),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Wt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Vu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null):Wt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zp),Ec.child=t,this.dispatchEvent(Ec),Ec.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Vu),Bs.child=t,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,t,Bp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,kp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,i=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*i,r[13]+=n-r[1]*e-r[5]*n-r[9]*i,r[14]+=i-r[2]*e-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,i.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(i.count=this.count),this.isInstancedMesh&&(i.type="InstancedMesh",i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(i.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(t),i.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),p=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Rc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){$n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cc=t}};Ze.DEFAULT_UP=new N(0,1,0);var ut=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gp={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let x of t.hand.values()){let d=e.getJointPose(x,n),_=this._getHandJoint(c,x);d!==null&&(_.matrix.fromArray(d.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=d.radius),_.visible=d!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&p>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gp)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ut;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},ds={h:0,s:0,l:0};function Pc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,i=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,i),this}setHSL(t,e,n,i=xe.workingColorSpace){if(t=Ip(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Pc(o,r,t+1/3),this.g=Pc(o,r,t),this.b=Pc(o,r,t-1/3)}return xe.colorSpaceToWorking(this,i),this}setStyle(t,e=Ue){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){let n=lf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return xe.workingToColorSpace(yn.copy(this),t),Math.round(le(yn.r*255,0,255))*65536+Math.round(le(yn.g*255,0,255))*256+Math.round(le(yn.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(yn.copy(this),e);let n=yn.r,i=yn.g,r=yn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=Ue){xe.workingToColorSpace(yn.copy(this),t);let e=yn.r,n=yn.g,i=yn.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(ds),ri.s===0&&(ri.h=ds.h),ds.s===0&&(ds.h=ri.h);let n=Sc(ri.h,ds.h,e),i=Sc(ri.s,ds.s,e),r=Sc(ri.l,ds.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Ht;Ht.NAMES=lf;var jr=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ht(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ni=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},oi=new N,Ci=new N,Ic=new N,Pi=new N,ks=new N,zs=new N,Hu=new N,Lc=new N,Dc=new N,Nc=new N,Uc=new Re,Fc=new Re,Oc=new Re,ar=class s{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),oi.subVectors(t,e),i.cross(oi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){oi.subVectors(i,e),Ci.subVectors(n,e),Ic.subVectors(t,e);let o=oi.dot(oi),a=oi.dot(Ci),l=oi.dot(Ic),c=Ci.dot(Ci),h=Ci.dot(Ic),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-a*h)*p,g=(o*h-a*l)*p;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,n,i,r,o,a,l){return this.getBarycoord(t,e,n,i,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(t,e,n,i,r,o){return Uc.setScalar(0),Fc.setScalar(0),Oc.setScalar(0),Uc.fromBufferAttribute(t,e),Fc.fromBufferAttribute(t,n),Oc.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Uc,r.x),o.addScaledVector(Fc,r.y),o.addScaledVector(Oc,r.z),o}static isFrontFacing(t,e,n,i){return oi.subVectors(n,e),Ci.subVectors(t,e),oi.cross(Ci).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return oi.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),oi.cross(Ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,o,a;ks.subVectors(i,n),zs.subVectors(r,n),Lc.subVectors(t,n);let l=ks.dot(Lc),c=zs.dot(Lc);if(l<=0&&c<=0)return e.copy(n);Dc.subVectors(t,i);let h=ks.dot(Dc),u=zs.dot(Dc);if(h>=0&&u<=h)return e.copy(i);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(n).addScaledVector(ks,o);Nc.subVectors(t,r);let f=ks.dot(Nc),g=zs.dot(Nc);if(g>=0&&f<=g)return e.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(zs,a);let d=h*g-f*u;if(d<=0&&u-h>=0&&f-g>=0)return Hu.subVectors(r,i),a=(u-h)/(u-h+(f-g)),e.copy(i).addScaledVector(Hu,a);let _=1/(d+x+p);return o=x*_,a=p*_,e.copy(n).addScaledVector(ks,o).addScaledVector(zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},On=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Zo.copy(n.boundingBox)),Zo.applyMatrix4(t.matrixWorld),this.union(Zo)}let i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Dr),$o.subVectors(this.max,Dr),Gs.subVectors(t.a,Dr),Vs.subVectors(t.b,Dr),Hs.subVectors(t.c,Dr),!Bc(Vp,Gs,Vs,Hs,$o)))return!1;Zi.subVectors(Vs,Gs),$i.subVectors(Hs,Vs),fs.subVectors(Gs,Hs);let e=[0,-Zi.z,Zi.y,0,-$i.z,$i.y,0,-fs.z,fs.y,Zi.z,0,-Zi.x,$i.z,0,-$i.x,fs.z,0,-fs.x,-Zi.y,Zi.x,0,-$i.y,$i.x,0,-fs.y,fs.x,0];return Bc(e,Gs,Vs,Hs,$o)?(Jo.crossVectors(Zi,$i),e=[Jo.x,Jo.y,Jo.z],Bc(e,Gs,Vs,Hs,$o)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new N,new N,new N,new N,new N,new N,new N,new N],ai=new N,Zo=new On,Gs=new N,Vs=new N,Hs=new N,Zi=new N,$i=new N,fs=new N,Dr=new N,$o=new N,Jo=new N,ps=new N,Vp=[1,0,0,0,1,0,0,0,1];function Bc(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ps.fromArray(s,r);let a=i.x*Math.abs(ps.x)+i.y*Math.abs(ps.y)+i.z*Math.abs(ps.z),l=t.dot(ps),c=e.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var tn=new N,Ko=new ot,Hp=0,Fn=class extends vi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Lh,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=t!==void 0?jl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ko.fromBufferAttribute(this,e),Ko.applyMatrix3(t),this.setXY(e,Ko.x,Ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):of(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):af(t,this.array)}};var lr=class extends Fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var cr=class extends Fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Vt=class extends Fn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wp=new On,Nr=new N,kc=new N,yi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Wp.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Nr.subVectors(t,this.center);let e=Nr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Nr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(kc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Nr.copy(t.center).add(kc)),this.expandByPoint(Nr.copy(t.center).sub(kc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Xp=0,Yn=new ve,zc=new Ze,Ws=new N,zn=new On,Ur=new On,pi=new N,jo=new N,Qo=new N,Se=class s extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rp(t)?cr:lr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,n){return Yn.makeTranslation(t,e,n),this.applyMatrix4(Yn),this}scale(t,e,n){return Yn.makeScale(t,e,n),this.applyMatrix4(Yn),this}lookAt(t){return zc.lookAt(t),zc.updateMatrix(),this.applyMatrix4(zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Vt(n,3))}else{let n=Math.min(t.length,e.count);for(let i=0;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new On);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(jo.addVectors(this.boundingBox.min,zn.min),Qo.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(jo),this.boundingBox.expandByPoint(Qo)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ur.setFromBufferAttribute(a),this.morphTargetsRelative?(jo.addVectors(zn.min,Ur.min),Qo.addVectors(zn.max,Ur.max),zn.expandByPoint(jo),zn.expandByPoint(Qo)):(zn.expandByPoint(Ur.min),zn.expandByPoint(Ur.max))}zn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)pi.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(pi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)pi.fromBufferAttribute(a,c),l&&(Ws.fromBufferAttribute(t,c),pi.add(Ws)),i=Math.max(i,n.distanceToSquared(pi))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new N,l[C]=new N;let h=new N,u=new N,p=new N,f=new ot,g=new ot,x=new ot,d=new N,_=new N;function m(C,R,U){c[C]=c[R]=c[U]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,R),p.fromBufferAttribute(n,U),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,R),x.fromBufferAttribute(r,U),u.sub(h),p.sub(h),g.sub(f),x.sub(f);let G=1/(g.x*x.y-x.x*g.y);isFinite(G)&&(d.copy(u).multiplyScalar(x.y).addScaledVector(p,-g.y).multiplyScalar(G),_.copy(p).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(G),a[C].add(d),a[R].add(d),a[U].add(d),l[C].add(_),l[R].add(_),l[U].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,R=y.length;C<R;++C){let U=y[C],G=U.start,F=U.count;for(let V=G,H=Math.min(t.count,G+F);V<H;V+=3)m(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let M=new N,S=new N,b=new N,v=new N;function T(C){b.fromBufferAttribute(i,C),v.copy(b);let R=a[C];M.copy(R),M.sub(b.multiplyScalar(b.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),S.crossVectors(v,R);let G=S.dot(l[C])<0?-1:1;o.setXYZW(C,M.x,M.y,M.z,G)}for(let C=0,R=n.count;C<R;++C)c[C]&&T(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let i=new N,r=new N,o=new N,a=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let p=0,f=t.count;p<f;p+=3){let g=t.getX(p+0),x=t.getX(p+1),d=t.getX(p+2);i.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,d),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,d),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(d,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)i.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)pi.fromBufferAttribute(t,e),pi.normalize(),t.setXYZ(e,pi.x,pi.y,pi.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),f=0,g=0;for(let x=0,d=l.length;x<d;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let _=0;_<h;_++)p[g++]=c[f++]}return new Fn(p,h,u)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=c[h],f=t(p,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let i=t.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Lh,this.updateRanges=[],this.version=0,this.uuid=rs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Wu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Wu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Wu(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=rs()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var An=new N,hr=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i,this._normalizationScale=t!==void 0?jl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){$r("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Fn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){$r("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):of(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):af(t,this.data.array)}},Gc=new N,qp=new N,Yp=new ee,li=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Gc.subVectors(n,e).cross(qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let i=t.delta(Gc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(i,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Yp.getNormalMatrix(t),i=this.coplanarPoint(Gc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zp=0,jn=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=rs(),this.name="",this.type="Material",this.blending=Mr,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fh,this.blendDst=ph,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$d,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ra,this.stencilZFail=Ra,this.stencilZPass=Ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new li().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ur=class extends jn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Xs,Fr=new N,qs=new N,Ys=new N,Zs=new ot,Or=new ot,cf=new ve,ta=new N,Br=new N,ea=new N,Xu=new ot,Vc=new ot,qu=new ot,to=class extends Ze{constructor(t=new ur){if(super(),this.isSprite=!0,this.type="Sprite",Xs===void 0){Xs=new Se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Qr(e,5);Xs.setIndex([0,1,2,0,2,3]),Xs.setAttribute("position",new hr(n,3,0,!1)),Xs.setAttribute("uv",new hr(n,2,3,!1))}this.geometry=Xs,this.material=t,this.center=new ot(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Wt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),cf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-Ys.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;na(ta.set(-.5,-.5,0),Ys,o,qs,i,r),na(Br.set(.5,-.5,0),Ys,o,qs,i,r),na(ea.set(.5,.5,0),Ys,o,qs,i,r),Xu.set(0,0),Vc.set(1,0),qu.set(1,1);let a=t.ray.intersectTriangle(ta,Br,ea,!1,Fr);if(a===null&&(na(Br.set(-.5,.5,0),Ys,o,qs,i,r),Vc.set(0,1),a=t.ray.intersectTriangle(ta,ea,Br,!1,Fr),a===null))return;let l=t.ray.origin.distanceTo(Fr);l<t.near||l>t.far||e.push({distance:l,point:Fr.clone(),uv:ar.getInterpolation(Fr,ta,Br,ea,Xu,Vc,qu,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function na(s,t,e,n,i,r){Zs.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Or.x=r*Zs.x-i*Zs.y,Or.y=i*Zs.x+r*Zs.y):Or.copy(Zs),s.copy(t),s.x+=Or.x,s.y+=Or.y,s.applyMatrix4(cf)}var Li=new N,Hc=new N,ia=new N,sa=new N,_s=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Hc.copy(t).add(e).multiplyScalar(.5),ia.copy(e).sub(t).normalize(),sa.copy(this.origin).sub(Hc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ia),a=sa.dot(this.direction),l=-sa.dot(ia),c=sa.lengthSq(),h=Math.abs(1-o*o),u,p,f,g;if(h>0)if(u=o*l-a,p=o*a-l,g=r*h,u>=0)if(p>=-g)if(p<=g){let x=1/h;u*=x,p*=x,f=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p<=-g?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=g?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Hc).addScaledVector(ia,p),f}intersectSphere(t,e){if(t.radius<0)return null;Li.subVectors(t.center,this.origin);let n=Li.dot(this.direction),i=Li.dot(Li)-n*n,r=t.radius*t.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,i=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,i=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(t.min.z-p.z)*u,l=(t.max.z-p.z)*u):(a=(t.max.z-p.z)*u,l=(t.min.z-p.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,p=t.y-o.y,f=t.z-o.z,g=e.x-o.x,x=e.y-o.y,d=e.z-o.z,_=n.x-o.x,m=n.y-o.y,y=n.z-o.z,M=Math.abs(l),S=Math.abs(c),b=Math.abs(h),v,T,C,R,U,G,F,V,H,O,k,J;if(M>=S&&M>=b?(C=l,G=u,H=g,J=_,l>=0?(v=c,T=h,R=p,U=f,F=x,V=d,O=m,k=y):(v=h,T=c,R=f,U=p,F=d,V=x,O=y,k=m)):S>=b?(C=c,G=p,H=x,J=m,c>=0?(v=h,T=l,R=f,U=u,F=d,V=g,O=y,k=_):(v=l,T=h,R=u,U=f,F=g,V=d,O=_,k=y)):(C=h,G=f,H=d,J=y,h>=0?(v=l,T=c,R=u,U=p,F=g,V=x,O=_,k=m):(v=c,T=l,R=p,U=u,F=x,V=g,O=m,k=_)),C===0)return null;let W=v/C,nt=T/C,ht=1/C,vt=R-W*G,Jt=U-nt*G,j=F-W*H,xt=V-nt*H,Ct=O-W*J,kt=k-nt*J,Tt=Ct*xt-kt*j,Ot=vt*kt-Jt*Ct,Le=j*Jt-xt*vt;if(i){if(Tt<0||Ot<0||Le<0)return null}else if((Tt<0||Ot<0||Le<0)&&(Tt>0||Ot>0||Le>0))return null;let Yt=Tt+Ot+Le;if(Yt===0)return null;let he=ht*(Tt*G+Ot*H+Le*J);return(Yt>0?he<0:he>0)?null:this.at(he/Yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},un=class extends jn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Yu=new ve,ms=new _s,ra=new yi,Zu=new N,oa=new N,aa=new N,la=new N,$u=new N,Ju=new N,Ku=new N,ca=new ot,ha=new ot,ua=new ot,Wc=new Re,da=new Re,ju=new N,fa=new N,K=class extends Ze{constructor(t=new Se,e=new un){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let i=this.geometry,r=i.attributes[t],o=i.morphAttributes[t],a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){da.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Wc.fromBufferAttribute(o[c],e),a?da.addScaledVector(Wc,u):da.addScaledVector(Wc.sub(n),u))}n.add(da)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ra.copy(n.boundingSphere),ra.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(ra.containsPoint(ms.origin)===!1&&(ms.intersectSphere(ra,Zu)===null||ms.origin.distanceToSquared(Zu)>(t.far-t.near)**2))&&(Yu.copy(r).invert(),ms.copy(t.ray).applyMatrix4(Yu),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let d=p[g],_=o[d.materialIndex],m=Math.max(d.start,f.start),y=Math.min(a.count,Math.min(d.start+d.count,f.start+f.count));for(let M=m,S=y;M<S;M+=3){let b=a.getX(M),v=a.getX(M+1),T=a.getX(M+2);i=pa(this,_,t,n,c,h,u,b,v,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=d.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let d=g,_=x;d<_;d+=3){let m=a.getX(d),y=a.getX(d+1),M=a.getX(d+2);i=pa(this,o,t,n,c,h,u,m,y,M),i&&(i.faceIndex=Math.floor(d/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let d=p[g],_=o[d.materialIndex],m=Math.max(d.start,f.start),y=Math.min(l.count,Math.min(d.start+d.count,f.start+f.count));for(let M=m,S=y;M<S;M+=3){let b=M,v=M+1,T=M+2;i=pa(this,_,t,n,c,h,u,b,v,T),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=d.materialIndex,e.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let d=g,_=x;d<_;d+=3){let m=d,y=d+1,M=d+2;i=pa(this,o,t,n,c,h,u,m,y,M),i&&(i.faceIndex=Math.floor(d/3),e.push(i))}}}};function $p(s,t,e,n,i,r,o,a){let l;if(t.side===gn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,t.side===Si,a),l===null)return null;fa.copy(a),fa.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(fa);return c<e.near||c>e.far?null:{distance:c,point:fa.clone(),object:s}}function pa(s,t,e,n,i,r,o,a,l,c){s.getVertexAttribute("position",a,oa),s.getVertexAttribute("position",l,aa),s.getVertexAttribute("position",c,la);let h=$p(s,t,e,n,oa,aa,la,ju);if(h){let u=new N;ar.getBarycoord(ju,oa,aa,la,u),i&&(s.getVertexAttribute("uv",a,ca),s.getVertexAttribute("uv",l,ha),s.getVertexAttribute("uv",c,ua),h.uv=new ot().addScaledVector(ca,u.x).addScaledVector(ha,u.y).addScaledVector(ua,u.z)),r&&(s.getVertexAttribute("uv1",a,ca),s.getVertexAttribute("uv1",l,ha),s.getVertexAttribute("uv1",c,ua),h.uv1=new ot().addScaledVector(ca,u.x).addScaledVector(ha,u.y).addScaledVector(ua,u.z)),o&&(s.getVertexAttribute("normal",a,$u),s.getVertexAttribute("normal",l,Ju),s.getVertexAttribute("normal",c,Ku),h.normal=new N().addScaledVector($u,u.x).addScaledVector(Ju,u.y).addScaledVector(Ku,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new N,materialIndex:0};ar.getNormal(oa,aa,la,p.normal),h.face=p,h.barycoord=u}return h}var eo=class extends Rn{constructor(t=null,e=1,n=1,i,r,o,a,l,c=He,h=He,u,p){super(null,o,a,l,c,h,i,r,u,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dr=class extends Fn{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},$s=new ve,Qu=new ve,ma=[],td=new On,Jp=new ve,kr=new K,zr=new yi,no=class extends K{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new dr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Jp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new On),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),td.copy(t.boundingBox).applyMatrix4($s),this.boundingBox.union(td)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new yi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,$s),zr.copy(t.boundingSphere).applyMatrix4($s),this.boundingSphere.union(zr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zr.copy(this.boundingSphere),zr.applyMatrix4(n),t.ray.intersectsSphere(zr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,$s),Qu.multiplyMatrices(n,$s),kr.matrixWorld=Qu,kr.raycast(t,ma);for(let o=0,a=ma.length;o<a;o++){let l=ma[o];l.instanceId=r,l.object=this,e.push(l)}ma.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new eo(new Float32Array(i*this.count),i,this.count,_l,Dn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gs=new yi,Kp=new ot(.5,.5),ga=new N,Ki=class{constructor(t=new li,e=new li,n=new li,i=new li,r=new li,o=new li){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){let i=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],f=r[7],g=r[8],x=r[9],d=r[10],_=r[11],m=r[12],y=r[13],M=r[14],S=r[15];if(i[0].setComponents(c-o,f-h,_-g,S-m).normalize(),i[1].setComponents(c+o,f+h,_+g,S+m).normalize(),i[2].setComponents(c+a,f+u,_+x,S+y).normalize(),i[3].setComponents(c-a,f-u,_-x,S-y).normalize(),n)i[4].setComponents(l,p,d,M).normalize(),i[5].setComponents(c-l,f-p,_-d,S-M).normalize();else if(i[4].setComponents(c-l,f-p,_-d,S-M).normalize(),e===Zn)i[5].setComponents(c+l,f+p,_+d,S+M).normalize();else if(e===nr)i[5].setComponents(l,p,d,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);let e=Kp.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(ga.x=i.normal.x>0?t.max.x:t.min.x,ga.y=i.normal.y>0?t.max.y:t.min.y,ga.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ga)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ed=new ve,Ga=class s{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let i=0;i<e.length;i++){let r=e[i];ed.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ki),n[i].setFromProjectionMatrix(ed,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let i=0;i<t._count;i++)e[i]===void 0&&(e[i]=new Ki),e[i].copy(n[i]);return this._count=t._count,this}clone(){return new s().copy(this)}};var fr=class extends jn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Va=new N,Ha=new N,nd=new ve,Gr=new _s,_a=new yi,Xc=new N,id=new N,Wa=class extends Ze{constructor(t=new Se,e=new fr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Va.fromBufferAttribute(e,i-1),Ha.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Va.distanceTo(Ha);t.setAttribute("lineDistance",new Vt(n,1))}else $t("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_a.copy(n.boundingSphere),_a.applyMatrix4(i),_a.radius+=r,t.ray.intersectsSphere(_a)===!1)return;nd.copy(i).invert(),Gr.copy(t.ray).applyMatrix4(nd);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=f,d=g-1;x<d;x+=c){let _=h.getX(x),m=h.getX(x+1),y=xa(this,t,Gr,l,_,m,x);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(g-1),d=h.getX(f),_=xa(this,t,Gr,l,x,d,g-1);_&&e.push(_)}}else{let f=Math.max(0,o.start),g=Math.min(p.count,o.start+o.count);for(let x=f,d=g-1;x<d;x+=c){let _=xa(this,t,Gr,l,x,x+1,x);_&&e.push(_)}if(this.isLineLoop){let x=xa(this,t,Gr,l,g-1,f,g-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function xa(s,t,e,n,i,r,o){let a=s.geometry.attributes.position;if(Va.fromBufferAttribute(a,i),Ha.fromBufferAttribute(a,r),e.distanceSqToSegment(Va,Ha,Xc,id)>n)return;Xc.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Xc);if(!(c<t.near||c>t.far))return{distance:c,point:id.clone().applyMatrix4(s.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:s}}var sd=new N,rd=new N,io=class extends Wa{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)sd.fromBufferAttribute(e,i),rd.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+sd.distanceTo(rd);t.setAttribute("lineDistance",new Vt(n,1))}else $t("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var pr=class extends jn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},od=new ve,th=new _s,va=new yi,ya=new N,so=class extends Ze{constructor(t=new Se,e=new pr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),va.copy(n.boundingSphere),va.applyMatrix4(i),va.radius+=r,t.ray.intersectsSphere(va)===!1)return;od.copy(i).invert(),th.copy(t.ray).applyMatrix4(od);let a=r/i.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=p,x=f;g<x;g++){let d=c.getX(g);ya.fromBufferAttribute(u,d),ad(ya,d,l,i,t,e,this)}}else{let p=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=p,x=f;g<x;g++)ya.fromBufferAttribute(u,g),ad(ya,g,l,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ad(s,t,e,n,i,r,o){let a=th.distanceSqToPoint(s);if(a<e){let l=new N;th.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ro=class extends Rn{constructor(t=[],e=Oi,n,i,r,o,a,l,c,h){super(t,e,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$e=class extends Rn{constructor(t,e,n,i,r,o,a,l,c){super(t,e,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ui=class extends Rn{constructor(t,e,n=ci,i,r,o,a=He,l=He,c,h=xi,u=1){if(h!==xi&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:u};super(p,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new sr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},oo=class extends Ui{constructor(t,e=ci,n=Oi,i,r,o=He,a=He,l,c=xi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,i,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ao=class extends Rn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},mn=class s extends Se{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,i,o,2),g("x","z","y",1,-1,t,n,-e,i,o,3),g("x","y","z",1,-1,t,e,n,i,r,4),g("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2));function g(x,d,_,m,y,M,S,b,v,T,C){let R=M/v,U=S/T,G=M/2,F=S/2,V=b/2,H=v+1,O=T+1,k=0,J=0,W=new N;for(let nt=0;nt<O;nt++){let ht=nt*U-F;for(let vt=0;vt<H;vt++){let Jt=vt*R-G;W[x]=Jt*m,W[d]=ht*y,W[_]=V,c.push(W.x,W.y,W.z),W[x]=0,W[d]=0,W[_]=b>0?1:-1,h.push(W.x,W.y,W.z),u.push(vt/v),u.push(1-nt/T),k+=1}}for(let nt=0;nt<T;nt++)for(let ht=0;ht<v;ht++){let vt=p+ht+H*nt,Jt=p+ht+H*(nt+1),j=p+(ht+1)+H*(nt+1),xt=p+(ht+1)+H*nt;l.push(vt,Jt,xt),l.push(Jt,j,xt),J+=6}a.addGroup(f,J,C),f+=J,p+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},mr=class s extends Se{constructor(t=1,e=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:i,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=e/2,u=Math.PI/2*t,p=e,f=2*u+p,g=n*2+r,x=i+1,d=new N,_=new N;for(let m=0;m<=g;m++){let y=0,M=0,S=0,b=0;if(m<=n){let C=m/n,R=C*Math.PI/2;M=-h-t*Math.cos(R),S=t*Math.sin(R),b=-t*Math.cos(R),y=C*u}else if(m<=n+r){let C=(m-n)/r;M=-h+C*e,S=t,b=0,y=u+C*p}else{let C=(m-n-r)/n,R=C*Math.PI/2;M=h+t*Math.sin(R),S=t*Math.cos(R),b=t*Math.sin(R),y=u+p+C*u}let v=Math.max(0,Math.min(1,y/f)),T=0;m===0?T=-.5/i:m===g&&(T=.5/i);for(let C=0;C<=i;C++){let R=C/i,U=R*Math.PI*2,G=Math.sin(U),F=Math.cos(U);_.x=-S*F,_.y=M,_.z=S*G,a.push(_.x,_.y,_.z),d.set(-S*F,b,S*G),d.normalize(),l.push(d.x,d.y,d.z),c.push(R+T,v)}if(m>0){let C=(m-1)*x;for(let R=0;R<i;R++){let U=C+R,G=C+R+1,F=m*x+R,V=m*x+R+1;o.push(U,G,F),o.push(G,V,F)}}}this.setIndex(o),this.setAttribute("position",new Vt(a,3)),this.setAttribute("normal",new Vt(l,3)),this.setAttribute("uv",new Vt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Pn=class s extends Se{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new N,h=new ot;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=e;u++,p+=3){let f=n+u/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("normal",new Vt(a,3)),this.setAttribute("uv",new Vt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},pe=class s extends Se{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],p=[],f=[],g=0,x=[],d=n/2,_=0;m(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(p,3)),this.setAttribute("uv",new Vt(f,2));function m(){let M=new N,S=new N,b=0,v=(e-t)/n;for(let T=0;T<=r;T++){let C=[],R=T/r,U=R*(e-t)+t;for(let G=0;G<=i;G++){let F=G/i,V=F*l+a,H=Math.sin(V),O=Math.cos(V);S.x=U*H,S.y=-R*n+d,S.z=U*O,u.push(S.x,S.y,S.z),M.set(H,v,O).normalize(),p.push(M.x,M.y,M.z),f.push(F,1-R),C.push(g++)}x.push(C)}for(let T=0;T<i;T++)for(let C=0;C<r;C++){let R=x[C][T],U=x[C+1][T],G=x[C+1][T+1],F=x[C][T+1];(t>0||C!==0)&&(h.push(R,U,F),b+=3),(e>0||C!==r-1)&&(h.push(U,G,F),b+=3)}c.addGroup(_,b,0),_+=b}function y(M){let S=g,b=new ot,v=new N,T=0,C=M===!0?t:e,R=M===!0?1:-1;for(let G=1;G<=i;G++)u.push(0,d*R,0),p.push(0,R,0),f.push(.5,.5),g++;let U=g;for(let G=0;G<=i;G++){let V=G/i*l+a,H=Math.cos(V),O=Math.sin(V);v.x=C*O,v.y=d*R,v.z=C*H,u.push(v.x,v.y,v.z),p.push(0,R,0),b.x=H*.5+.5,b.y=O*.5*R+.5,f.push(b.x,b.y),g++}for(let G=0;G<i;G++){let F=S+G,V=U+G;M===!0?h.push(V,V+1,F):h.push(V+1,V,F),T+=3}c.addGroup(_,T,M===!0?1:2),_+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qn=class s extends pe{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xa=class s extends Se{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new Vt(r,3)),this.setAttribute("normal",new Vt(r.slice(),3)),this.setAttribute("uv",new Vt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(m){let y=new N,M=new N,S=new N;for(let b=0;b<e.length;b+=3)f(e[b+0],y),f(e[b+1],M),f(e[b+2],S),l(y,M,S,m)}function l(m,y,M,S){let b=S+1,v=[];for(let T=0;T<=b;T++){v[T]=[];let C=m.clone().lerp(M,T/b),R=y.clone().lerp(M,T/b),U=b-T;for(let G=0;G<=U;G++)G===0&&T===b?v[T][G]=C:v[T][G]=C.clone().lerp(R,G/U)}for(let T=0;T<b;T++)for(let C=0;C<2*(b-T)-1;C++){let R=Math.floor(C/2);C%2===0?(p(v[T][R+1]),p(v[T+1][R]),p(v[T][R])):(p(v[T][R+1]),p(v[T+1][R+1]),p(v[T+1][R]))}}function c(m){let y=new N;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(m),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let m=new N;for(let y=0;y<r.length;y+=3){m.x=r[y+0],m.y=r[y+1],m.z=r[y+2];let M=d(m)/2/Math.PI+.5,S=_(m)/Math.PI+.5;o.push(M,1-S)}g(),u()}function u(){for(let m=0;m<o.length;m+=6){let y=o[m+0],M=o[m+2],S=o[m+4],b=Math.max(y,M,S),v=Math.min(y,M,S);b>.9&&v<.1&&(y<.2&&(o[m+0]+=1),M<.2&&(o[m+2]+=1),S<.2&&(o[m+4]+=1))}}function p(m){r.push(m.x,m.y,m.z)}function f(m,y){let M=m*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function g(){let m=new N,y=new N,M=new N,S=new N,b=new ot,v=new ot,T=new ot;for(let C=0,R=0;C<r.length;C+=9,R+=6){m.set(r[C+0],r[C+1],r[C+2]),y.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),b.set(o[R+0],o[R+1]),v.set(o[R+2],o[R+3]),T.set(o[R+4],o[R+5]),S.copy(m).add(y).add(M).divideScalar(3);let U=d(S);x(b,R+0,m,U),x(v,R+2,y,U),x(T,R+4,M,U)}}function x(m,y,M,S){S<0&&m.x===1&&(o[y]=m.x-1),M.x===0&&M.z===0&&(o[y]=S/2/Math.PI+.5)}function d(m){return Math.atan2(m.z,-m.x)}function _(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.detail)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),i=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],p=n[i+1]-h,f=(o-h)/p;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=e||(o.isVector2?new ot:new N);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,i=[],r=[],o=[],a=new N,l=new ve;for(let f=0;f<=t;f++){let g=f/t;i[f]=this.getTangentAt(g,new N)}r[0]=new N,o[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(le(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(le(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},gr=class extends Gn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ot){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},qa=class extends gr{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Nh(){let s=0,t=0,e=0,n=0;function i(r,o,a,l){s=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,f*=h,i(o,a,p,f)},calc:function(r){let o=r*r,a=o*r;return s+t*r+e*o+n*a}}}var ld=new N,cd=new N,qc=new Nh,Yc=new Nh,Zc=new Nh,rn=class extends Gn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){let n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(cd.subVectors(i[0],i[1]).add(i[0]),c=cd);let u=i[a%r],p=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(ld.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ld),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(p),f),d=Math.pow(p.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),d<1e-4&&(d=x),qc.initNonuniformCatmullRom(c.x,u.x,p.x,h.x,g,x,d),Yc.initNonuniformCatmullRom(c.y,u.y,p.y,h.y,g,x,d),Zc.initNonuniformCatmullRom(c.z,u.z,p.z,h.z,g,x,d)}else this.curveType==="catmullrom"&&(qc.initCatmullRom(c.x,u.x,p.x,h.x,this.tension),Yc.initCatmullRom(c.y,u.y,p.y,h.y,this.tension),Zc.initCatmullRom(c.z,u.z,p.z,h.z,this.tension));return n.set(qc.calc(l),Yc.calc(l),Zc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function hd(s,t,e,n,i){let r=(n-t)*.5,o=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*s+e}function jp(s,t){let e=1-s;return e*e*t}function Qp(s,t){return 2*(1-s)*s*t}function t0(s,t){return s*s*t}function Hr(s,t,e,n){return jp(s,t)+Qp(s,e)+t0(s,n)}function e0(s,t){let e=1-s;return e*e*e*t}function n0(s,t){let e=1-s;return 3*e*e*s*t}function i0(s,t){return 3*(1-s)*s*s*t}function s0(s,t){return s*s*s*t}function Wr(s,t,e,n,i){return e0(s,t)+n0(s,e)+i0(s,n)+s0(s,i)}var lo=class extends Gn{constructor(t=new ot,e=new ot,n=new ot,i=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ot){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(t,i.x,r.x,o.x,a.x),Wr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ya=class extends Gn{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){let n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(t,i.x,r.x,o.x,a.x),Wr(t,i.y,r.y,o.y,a.y),Wr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},co=class extends Gn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Za=class extends Gn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ho=class extends Gn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Hr(t,i.x,r.x,o.x),Hr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uo=class extends Gn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Hr(t,i.x,r.x,o.x),Hr(t,i.y,r.y,o.y),Hr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fo=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){let n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(hd(a,l.x,c.x,h.x,u.x),hd(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new ot().fromArray(i))}return this}},$a=Object.freeze({__proto__:null,ArcCurve:qa,CatmullRomCurve3:rn,CubicBezierCurve:lo,CubicBezierCurve3:Ya,EllipseCurve:gr,LineCurve:co,LineCurve3:Za,QuadraticBezierCurve:ho,QuadraticBezierCurve3:uo,SplineCurve:fo}),Ja=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $a[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new $a[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Fi=class extends Ja{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new co(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new ho(this.currentPoint.clone(),new ot(t,e),new ot(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){let a=new lo(this.currentPoint.clone(),new ot(t,e),new ot(n,i),new ot(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new fo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,r,o,a,l),this}absellipse(t,e,n,i,r,o,a,l){let c=new gr(t,e,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},nn=class extends Fi{constructor(t){super(t),this.uuid=rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Fi().fromJSON(i))}return this}};function r0(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=hf(s,0,i,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=h0(s,t,r,e)),s.length>80*e){a=s[0],l=s[1];let h=a,u=l;for(let p=e;p<i;p+=e){let f=s[p],g=s[p+1];f<a&&(a=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return po(r,o,e,a,l,c,0),o}function hf(s,t,e,n,i){let r;if(i===M0(s,t,e,n)>0)for(let o=t;o<e;o+=n)r=ud(o/n|0,s[o],s[o+1],r);else for(let o=e-n;o>=t;o-=n)r=ud(o/n|0,s[o],s[o+1],r);return r&&_r(r,r.next)&&(go(r),r=r.next),r}function xs(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(_r(e,e.next)||Ve(e.prev,e,e.next)===0)){if(go(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function po(s,t,e,n,i,r,o){if(!s)return;!o&&r&&m0(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?a0(s,n,i,r):o0(s)){t.push(l.i,s.i,c.i),go(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=l0(xs(s),t),po(s,t,e,n,i,r,2)):o===2&&c0(s,t,e,n,i,r):po(xs(s),t,e,n,i,r,1);break}}}function o0(s){let t=s.prev,e=s,n=s.next;if(Ve(t,e,n)>=0)return!1;let i=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),p=Math.max(i,r,o),f=Math.max(a,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=u&&g.y<=f&&Vr(i,a,r,l,o,c,g.x,g.y)&&Ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function a0(s,t,e,n){let i=s.prev,r=s,o=s.next;if(Ve(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,p=o.y,f=Math.min(a,l,c),g=Math.min(h,u,p),x=Math.max(a,l,c),d=Math.max(h,u,p),_=eh(f,g,t,e,n),m=eh(x,d,t,e,n),y=s.prevZ,M=s.nextZ;for(;y&&y.z>=_&&M&&M.z<=m;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=d&&y!==i&&y!==o&&Vr(a,h,l,u,c,p,y.x,y.y)&&Ve(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=f&&M.x<=x&&M.y>=g&&M.y<=d&&M!==i&&M!==o&&Vr(a,h,l,u,c,p,M.x,M.y)&&Ve(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=_;){if(y.x>=f&&y.x<=x&&y.y>=g&&y.y<=d&&y!==i&&y!==o&&Vr(a,h,l,u,c,p,y.x,y.y)&&Ve(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=m;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=d&&M!==i&&M!==o&&Vr(a,h,l,u,c,p,M.x,M.y)&&Ve(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function l0(s,t){let e=s;do{let n=e.prev,i=e.next.next;!_r(n,i)&&df(n,e,e.next,i)&&mo(n,i)&&mo(i,n)&&(t.push(n.i,e.i,i.i),go(e),go(e.next),e=s=i),e=e.next}while(e!==s);return xs(e)}function c0(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&x0(o,a)){let l=ff(o,a);o=xs(o,o.next),l=xs(l,l.next),po(o,t,e,n,i,r,0),po(l,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function h0(s,t,e,n){let i=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:s.length,c=hf(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(_0(c))}i.sort(u0);for(let r=0;r<i.length;r++)e=d0(i[r],e);return e}function u0(s,t){let e=s.x-t.x;if(e===0&&(e=s.y-t.y,e===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(t.next.y-t.y)/(t.next.x-t.x);e=n-i}return e}function d0(s,t){let e=f0(s,t);if(!e)return t;let n=ff(e,s);return xs(n,n.next),xs(e,e.next)}function f0(s,t){let e=t,n=s.x,i=s.y,r=-1/0,o;if(_r(s,e))return e;do{if(_r(s,e.next))return e.next;if(i<=e.y&&i>=e.next.y&&e.next.y!==e.y){let u=e.x+(i-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&uf(i<c?n:r,i,l,c,i<c?r:n,i,e.x,e.y)){let u=Math.abs(i-e.y)/(n-e.x);mo(e,s)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&p0(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function p0(s,t){return Ve(s.prev,s,t.prev)<0&&Ve(t.next,s,s.next)<0}function m0(s,t,e,n){let i=s;do i.z===0&&(i.z=eh(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,g0(i)}function g0(s){let t,e=1;do{let n=s,i;s=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,e*=2}while(t>1);return s}function eh(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function _0(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function uf(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Vr(s,t,e,n,i,r,o,a){return!(s===o&&t===a)&&uf(s,t,e,n,i,r,o,a)}function x0(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!v0(s,t)&&(mo(s,t)&&mo(t,s)&&y0(s,t)&&(Ve(s.prev,s,t.prev)||Ve(s,t.prev,t))||_r(s,t)&&Ve(s.prev,s,s.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function _r(s,t){return s.x===t.x&&s.y===t.y}function df(s,t,e,n){let i=Sa(Ve(s,t,e)),r=Sa(Ve(s,t,n)),o=Sa(Ve(e,n,s)),a=Sa(Ve(e,n,t));return!!(i!==r&&o!==a||i===0&&Ma(s,e,t)||r===0&&Ma(s,n,t)||o===0&&Ma(e,s,n)||a===0&&Ma(e,t,n))}function Ma(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Sa(s){return s>0?1:s<0?-1:0}function v0(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&df(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function mo(s,t){return Ve(s.prev,s,s.next)<0?Ve(s,t,s.next)>=0&&Ve(s,s.prev,t)>=0:Ve(s,t,s.prev)<0||Ve(s,s.next,t)<0}function y0(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function ff(s,t){let e=nh(s.i,s.x,s.y),n=nh(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function ud(s,t,e,n){let i=nh(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function go(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function nh(s,t,e){return{i:s,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function M0(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var ih=class{static triangulate(t,e,n=2){return r0(t,e,n)}},_i=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];dd(t),fd(n,t);let o=t.length;e.forEach(dd);for(let l=0;l<e.length;l++)i.push(o),o+=e[l].length,fd(n,e[l]);let a=ih.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function dd(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function fd(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var Mn=class s extends Se{constructor(t=new nn([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Vt(i,3)),this.setAttribute("uv",new Vt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,d=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,m=e.UVGenerator!==void 0?e.UVGenerator:S0,y,M=!1,S,b,v,T;if(_){y=_.getSpacedPoints(h),M=!0,p=!1;let rt=_.isCatmullRomCurve3?_.closed:!1;S=_.computeFrenetFrames(h,rt),b=new N,v=new N,T=new N}p||(d=0,f=0,g=0,x=0);let C=a.extractPoints(c),R=C.shape,U=C.holes;!_i.isClockWise(R)&&(R=R.reverse());for(let rt=0,gt=U.length;rt<gt;rt++){let ft=U[rt];_i.isClockWise(ft)&&(U[rt]=ft.reverse())}function F(rt){let ft=10000000000000001e-36,It=rt[0];for(let bt=1;bt<=rt.length;bt++){let ne=bt%rt.length,zt=rt[ne],ue=zt.x-It.x,ge=zt.y-It.y,be=ue*ue+ge*ge,z=Math.max(Math.abs(zt.x),Math.abs(zt.y),Math.abs(It.x),Math.abs(It.y)),je=ft*z*z;if(be<=je){rt.splice(ne,1),bt--;continue}It=zt}}F(R),U.forEach(F);let V=U.length,H=R;for(let rt=0;rt<V;rt++){let gt=U[rt];R=R.concat(gt)}function O(rt,gt,ft){return gt||Wt("ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(gt,ft)}let k=R.length;function J(rt,gt,ft){let It,bt,ne,zt=rt.x-gt.x,ue=rt.y-gt.y,ge=ft.x-rt.x,be=ft.y-rt.y,z=zt*zt+ue*ue,je=zt*be-ue*ge;if(Math.abs(je)>Number.EPSILON){let de=Math.sqrt(z),De=Math.sqrt(ge*ge+be*be),pt=gt.x-ue/de,Xe=gt.y+zt/de,Zt=ft.x-be/De,Qt=ft.y+ge/De,P=((Zt-pt)*be-(Qt-Xe)*ge)/(zt*be-ue*ge);It=pt+zt*P-rt.x,bt=Xe+ue*P-rt.y;let w=It*It+bt*bt;if(w<=2)return new ot(It,bt);ne=Math.sqrt(w/2)}else{let de=!1;zt>Number.EPSILON?ge>Number.EPSILON&&(de=!0):zt<-Number.EPSILON?ge<-Number.EPSILON&&(de=!0):Math.sign(ue)===Math.sign(be)&&(de=!0),de?(It=-ue,bt=zt,ne=Math.sqrt(z)):(It=zt,bt=ue,ne=Math.sqrt(z/2))}return new ot(It/ne,bt/ne)}let W=[];for(let rt=0,gt=H.length,ft=gt-1,It=rt+1;rt<gt;rt++,ft++,It++)ft===gt&&(ft=0),It===gt&&(It=0),W[rt]=J(H[rt],H[ft],H[It]);let nt=[],ht,vt=W.concat();for(let rt=0,gt=V;rt<gt;rt++){let ft=U[rt];ht=[];for(let It=0,bt=ft.length,ne=bt-1,zt=It+1;It<bt;It++,ne++,zt++)ne===bt&&(ne=0),zt===bt&&(zt=0),ht[It]=J(ft[It],ft[ne],ft[zt]);nt.push(ht),vt=vt.concat(ht)}let Jt;if(d===0)Jt=_i.triangulateShape(H,U);else{let rt=[],gt=[];for(let ft=0;ft<d;ft++){let It=ft/d,bt=f*Math.cos(It*Math.PI/2),ne=g*Math.sin(It*Math.PI/2)+x;for(let zt=0,ue=H.length;zt<ue;zt++){let ge=O(H[zt],W[zt],ne);Ot(ge.x,ge.y,-bt),It===0&&rt.push(ge)}for(let zt=0,ue=V;zt<ue;zt++){let ge=U[zt];ht=nt[zt];let be=[];for(let z=0,je=ge.length;z<je;z++){let de=O(ge[z],ht[z],ne);Ot(de.x,de.y,-bt),It===0&&be.push(de)}It===0&&gt.push(be)}}Jt=_i.triangulateShape(rt,gt)}let j=Jt.length,xt=g+x;for(let rt=0;rt<k;rt++){let gt=p?O(R[rt],vt[rt],xt):R[rt];M?(v.copy(S.normals[0]).multiplyScalar(gt.x),b.copy(S.binormals[0]).multiplyScalar(gt.y),T.copy(y[0]).add(v).add(b),Ot(T.x,T.y,T.z)):Ot(gt.x,gt.y,0)}for(let rt=1;rt<=h;rt++)for(let gt=0;gt<k;gt++){let ft=p?O(R[gt],vt[gt],xt):R[gt];M?(v.copy(S.normals[rt]).multiplyScalar(ft.x),b.copy(S.binormals[rt]).multiplyScalar(ft.y),T.copy(y[rt]).add(v).add(b),Ot(T.x,T.y,T.z)):Ot(ft.x,ft.y,u/h*rt)}for(let rt=d-1;rt>=0;rt--){let gt=rt/d,ft=f*Math.cos(gt*Math.PI/2),It=g*Math.sin(gt*Math.PI/2)+x;for(let bt=0,ne=H.length;bt<ne;bt++){let zt=O(H[bt],W[bt],It);Ot(zt.x,zt.y,u+ft)}for(let bt=0,ne=U.length;bt<ne;bt++){let zt=U[bt];ht=nt[bt];for(let ue=0,ge=zt.length;ue<ge;ue++){let be=O(zt[ue],ht[ue],It);M?Ot(be.x,be.y+y[h-1].y,y[h-1].x+ft):Ot(be.x,be.y,u+ft)}}}Ct(),kt();function Ct(){let rt=i.length/3;if(p){let gt=0,ft=k*gt;for(let It=0;It<j;It++){let bt=Jt[It];Le(bt[2]+ft,bt[1]+ft,bt[0]+ft)}gt=h+d*2,ft=k*gt;for(let It=0;It<j;It++){let bt=Jt[It];Le(bt[0]+ft,bt[1]+ft,bt[2]+ft)}}else{for(let gt=0;gt<j;gt++){let ft=Jt[gt];Le(ft[2],ft[1],ft[0])}for(let gt=0;gt<j;gt++){let ft=Jt[gt];Le(ft[0]+k*h,ft[1]+k*h,ft[2]+k*h)}}n.addGroup(rt,i.length/3-rt,0)}function kt(){let rt=i.length/3,gt=0;Tt(H,gt),gt+=H.length;for(let ft=0,It=U.length;ft<It;ft++){let bt=U[ft];Tt(bt,gt),gt+=bt.length}n.addGroup(rt,i.length/3-rt,1)}function Tt(rt,gt){let ft=rt.length;for(;--ft>=0;){let It=ft,bt=ft-1;bt<0&&(bt=rt.length-1);for(let ne=0,zt=h+d*2;ne<zt;ne++){let ue=k*ne,ge=k*(ne+1),be=gt+It+ue,z=gt+bt+ue,je=gt+bt+ge,de=gt+It+ge;Yt(be,z,je,de)}}}function Ot(rt,gt,ft){l.push(rt),l.push(gt),l.push(ft)}function Le(rt,gt,ft){he(rt),he(gt),he(ft);let It=i.length/3,bt=m.generateTopUV(n,i,It-3,It-2,It-1);ye(bt[0]),ye(bt[1]),ye(bt[2])}function Yt(rt,gt,ft,It){he(rt),he(gt),he(It),he(gt),he(ft),he(It);let bt=i.length/3,ne=m.generateSideWallUV(n,i,bt-6,bt-3,bt-2,bt-1);ye(ne[0]),ye(ne[1]),ye(ne[3]),ye(ne[1]),ye(ne[2]),ye(ne[3])}function he(rt){i.push(l[rt*3+0]),i.push(l[rt*3+1]),i.push(l[rt*3+2])}function ye(rt){r.push(rt.x),r.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return b0(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new $a[i.type]().fromJSON(i)),new s(n,t.options)}},S0={generateTopUV:function(s,t,e,n,i){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new ot(r,o),new ot(a,l),new ot(c,h)]},generateSideWallUV:function(s,t,e,n,i,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],p=t[i*3],f=t[i*3+1],g=t[i*3+2],x=t[r*3],d=t[r*3+1],_=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ot(o,1-l),new ot(c,1-u),new ot(p,1-g),new ot(x,1-_)]:[new ot(a,1-l),new ot(h,1-u),new ot(f,1-g),new ot(d,1-_)]}};function b0(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var _o=class s extends Xa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},xo=class s extends Se{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=le(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new N,p=new ot,f=new N,g=new N,x=new N,d=0,_=0;for(let m=0;m<=t.length-1;m++)switch(m){case 0:d=t[m+1].x-t[m].x,_=t[m+1].y-t[m].y,f.x=_*1,f.y=-d,f.z=_*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:d=t[m+1].x-t[m].x,_=t[m+1].y-t[m].y,f.x=_*1,f.y=-d,f.z=_*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let m=0;m<=e;m++){let y=n+m*h*i,M=Math.sin(y),S=Math.cos(y);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*M,u.y=t[b].y,u.z=t[b].x*S,o.push(u.x,u.y,u.z),p.x=m/e,p.y=b/(t.length-1),a.push(p.x,p.y);let v=l[3*b+0]*M,T=l[3*b+1],C=l[3*b+0]*S;c.push(v,T,C)}}for(let m=0;m<e;m++)for(let y=0;y<t.length-1;y++){let M=y+m*t.length,S=M,b=M+t.length,v=M+t.length+1,T=M+1;r.push(S,b,T),r.push(v,T,b)}this.setIndex(r),this.setAttribute("position",new Vt(o,3)),this.setAttribute("uv",new Vt(a,2)),this.setAttribute("normal",new Vt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var In=class s extends Se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,p=e/l,f=[],g=[],x=[],d=[];for(let _=0;_<h;_++){let m=_*p-o;for(let y=0;y<c;y++){let M=y*u-r;g.push(M,-m,0),x.push(0,0,1),d.push(y/a),d.push(1-_/l)}}for(let _=0;_<l;_++)for(let m=0;m<a;m++){let y=m+c*_,M=m+c*(_+1),S=m+1+c*(_+1),b=m+1+c*_;f.push(y,M,b),f.push(M,S,b)}this.setIndex(f),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};var vo=class s extends Se{constructor(t=new nn([new ot(0,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Vt(i,3)),this.setAttribute("normal",new Vt(r,3)),this.setAttribute("uv",new Vt(o,2));function c(h){let u=i.length/3,p=h.extractPoints(e),f=p.shape,g=p.holes;_i.isClockWise(f)===!1&&(f=f.reverse());for(let d=0,_=g.length;d<_;d++){let m=g[d];_i.isClockWise(m)===!0&&(g[d]=m.reverse())}let x=_i.triangulateShape(f,g);for(let d=0,_=g.length;d<_;d++){let m=g[d];f=f.concat(m)}for(let d=0,_=f.length;d<_;d++){let m=f[d];i.push(m.x,m.y,0),r.push(0,0,1),o.push(m.x,m.y)}for(let d=0,_=x.length;d<_;d++){let m=x[d],y=m[0]+u,M=m[1]+u,S=m[2]+u;n.push(y,M,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return T0(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let o=e[t.shapes[i]];n.push(o)}return new s(n,t.curveSegments)}};function T0(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Je=class s extends Se{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new N,p=new N,f=[],g=[],x=[],d=[];for(let _=0;_<=n;_++){let m=[],y=_/n,M=o+y*a,S=t*Math.cos(M),b=Math.sqrt(t*t-S*S),v=0;_===0&&o===0?v=.5/e:_===n&&l===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){let C=T/e,R=i+C*r;u.x=-b*Math.cos(R),u.y=S,u.z=b*Math.sin(R),g.push(u.x,u.y,u.z),p.copy(u).normalize(),x.push(p.x,p.y,p.z),d.push(C+v,1-y),m.push(c++)}h.push(m)}for(let _=0;_<n;_++)for(let m=0;m<e;m++){let y=h[_][m+1],M=h[_][m],S=h[_+1][m],b=h[_+1][m+1];(_!==0||o>0)&&f.push(y,M,b),(_!==n-1||l<Math.PI)&&f.push(M,S,b)}this.setIndex(f),this.setAttribute("position",new Vt(g,3)),this.setAttribute("normal",new Vt(x,3)),this.setAttribute("uv",new Vt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var me=class s extends Se{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],p=new N,f=new N,g=new N;for(let x=0;x<=n;x++){let d=o+x/n*a;for(let _=0;_<=i;_++){let m=_/i*r;f.x=(t+e*Math.cos(d))*Math.cos(m),f.y=(t+e*Math.cos(d))*Math.sin(m),f.z=e*Math.sin(d),c.push(f.x,f.y,f.z),p.x=t*Math.cos(m),p.y=t*Math.sin(m),g.subVectors(f,p).normalize(),h.push(g.x,g.y,g.z),u.push(_/i),u.push(x/n)}}for(let x=1;x<=n;x++)for(let d=1;d<=i;d++){let _=(i+1)*x+d-1,m=(i+1)*(x-1)+d-1,y=(i+1)*(x-1)+d,M=(i+1)*x+d;l.push(_,m,M),l.push(m,y,M)}this.setIndex(l),this.setAttribute("position",new Vt(c,3)),this.setAttribute("normal",new Vt(h,3)),this.setAttribute("uv",new Vt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var dn=class s extends Se{constructor(t=new uo(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:i,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new N,l=new N,c=new ot,h=new N,u=[],p=[],f=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Vt(u,3)),this.setAttribute("normal",new Vt(p,3)),this.setAttribute("uv",new Vt(f,2));function x(){for(let y=0;y<e;y++)d(y);d(r===!1?e:0),m(),_()}function d(y){h=t.getPointAt(y/e,h);let M=o.normals[y],S=o.binormals[y];for(let b=0;b<=i;b++){let v=b/i*Math.PI*2,T=Math.sin(v),C=-Math.cos(v);l.x=C*M.x+T*S.x,l.y=C*M.y+T*S.y,l.z=C*M.z+T*S.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function _(){for(let y=1;y<=e;y++)for(let M=1;M<=i;M++){let S=(i+1)*(y-1)+(M-1),b=(i+1)*y+(M-1),v=(i+1)*y+M,T=(i+1)*(y-1)+M;g.push(S,b,T),g.push(b,v,T)}}function m(){for(let y=0;y<=e;y++)for(let M=0;M<=i;M++)c.x=y/e,c.y=M/i,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new $a[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function As(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];if(pd(i))i.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone();else if(Array.isArray(i))if(pd(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();t[e][n]=r}else t[e][n]=i.slice();else t[e][n]=i}}return t}function Sn(s){let t={};for(let e=0;e<s.length;e++){let n=As(s[e]);for(let i in n)t[i]=n[i]}return t}function pd(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function w0(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Uh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var pf={clone:As,merge:Sn},A0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,E0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends jn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=A0,this.fragmentShader=E0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=w0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let i=t.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=e[i.value]||null;break;case"c":this.uniforms[n].value=new Ht().setHex(i.value);break;case"v2":this.uniforms[n].value=new ot().fromArray(i.value);break;case"v3":this.uniforms[n].value=new N().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Re().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(i.value);break;case"m4":this.uniforms[n].value=new ve().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ka=class extends Ln{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Mi=class extends jn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uo,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},we=class extends Mi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return $n('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){$n('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var yo=class extends jn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Uo,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=dl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ja=class extends jn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Qa=class extends jn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Js(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function ba(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var ji=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<i)){for(let a=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=e[++n],t<i)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let o=0;o!==i;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},tl=class extends ji{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Kc,endingEnd:Kc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,o=t+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case jc:r=t,a=2*e-n;break;case Qc:r=i.length-2,a=e+i[r]-i[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jc:o=t,l=2*n-e;break;case Qc:o=1,l=n+i[1]-i[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,g=(n-e)/(i-e),x=g*g,d=x*g,_=-p*d+2*p*x-p*g,m=(1+p)*d+(-1.5-2*p)*x+(-.5+p)*g+1,y=(-1-f)*d+(1.5+f)*x+.5*g,M=f*d-f*x;for(let S=0;S!==a;++S)r[S]=_*o[h+S]+m*o[c+S]+y*o[l+S]+M*o[u+S];return r}},el=class extends ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(i-e),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},nl=class extends ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},il=class extends ji{interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(i-e),x=1-g;for(let d=0;d!==a;++d)r[d]=o[c+d]*x+o[l+d]*g;return r}let p=a*2,f=t-1;for(let g=0;g!==a;++g){let x=o[c+g],d=o[l+g],_=f*p+g*2,m=u[_],y=u[_+1],M=t*p+g*2,S=h[M],b=h[M+1],v=C0(n,e,m,S,i);r[g]=mf(v,x,y,b,d)}return r}};function mf(s,t,e,n,i){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*n+s*s*s*i}function R0(s,t,e,n,i){let r=1-s;return 3*r*r*(e-t)+6*r*s*(n-e)+3*s*s*(i-n)}function C0(s,t,e,n,i){let r=(s-t)/(i-t);for(let o=0;o<8;o++){let a=mf(r,t,e,n,i)-s;if(Math.abs(a)<1e-10)break;let l=R0(r,t,e,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Vn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Js(e,this.TimeBufferType),this.values=Js(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Js(t.times,Array),values:Js(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i),ba(t.settings)&&(n.settings={inTangents:Js(t.settings.inTangents,Array),outTangents:Js(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new nl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new el(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new il(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Xr:e=this.InterpolantFactoryMethodDiscrete;break;case Oa:e=this.InterpolantFactoryMethodLinear;break;case Ea:e=this.InterpolantFactoryMethodSmooth;break;case Jc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Xr;case this.InterpolantFactoryMethodLinear:return Oa;case this.InterpolantFactoryMethodSmooth:return Ea;case this.InterpolantFactoryMethodBezier:return Jc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t;ba(this.settings)&&(md(this.settings.inTangents,t),md(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t;ba(this.settings)&&(gd(this.settings.inTangents,t),gd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Wt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Wt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Wt("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){Wt("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(i!==void 0&&Pp(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Wt("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ea,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(i)l=!0;else{let u=a*n,p=u-n,f=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[p+g]||x!==e[f+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*n,p=o*n;for(let f=0;f!==n;++f)e[p+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,ba(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};function md(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]+=t}function gd(s,t){for(let e=0,n=s.length;e!==n;e+=2)s[e]*=t}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Oa;var Qi=class extends Vn{constructor(t,e,n){super(t,e,n)}};Qi.prototype.ValueTypeName="bool";Qi.prototype.ValueBufferType=Array;Qi.prototype.DefaultInterpolation=Xr;Qi.prototype.InterpolantFactoryMethodLinear=void 0;Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var sl=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}};sl.prototype.ValueTypeName="color";var rl=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}};rl.prototype.ValueTypeName="number";var ol=class extends ji{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(i-e),c=t*a;for(let h=c+a;c!==h;c+=4)Jn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Mo=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}InterpolantFactoryMethodLinear(t){return new ol(this.times,this.values,this.getValueSize(),t)}};Mo.prototype.ValueTypeName="quaternion";Mo.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends Vn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Xr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends Vn{constructor(t,e,n,i){super(t,e,n,i)}};al.prototype.ValueTypeName="vector";var ll=class{constructor(t,e,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},gf=new ll,cl=class{constructor(t){this.manager=t!==void 0?t:gf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};cl.DEFAULT_MATERIAL_NAME="__DEFAULT";var vs=class extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},So=class extends vs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},$c=new ve,_d=new N,xd=new N,xr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.mapType=Bn,this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ki,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;_d.setFromMatrixPosition(t.matrixWorld),e.position.copy(_d),xd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,i){$c.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix($c,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;t.coordinateSystem===nr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply($c)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ta=new N,wa=new Jn,mi=new N,bo=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ta,wa,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,wa,mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let i=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ta,wa,mi),mi.x===1&&mi.y===1&&mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,wa,mi.set(1,1,1)).invert(),i}clone(){return new this.constructor().copy(this)}},Ji=new N,vd=new ot,yd=new ot,en=class extends bo{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Jr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Mc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(Mc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,vd,yd),e.subVectors(yd,vd)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Mc*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,e-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},sh=class extends xr{constructor(){super(new en(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Jr*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},To=class extends vs{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new sh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},rh=class extends xr{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0}},ys=class extends vs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new rh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Ms=class extends bo{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,o=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},oh=class extends xr{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},es=class extends vs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new oh}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ks=-90,js=1,vr=class extends Ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new en(Ks,js,t,e);i.layers=this.layers,this.add(i);let r=new en(Ks,js,t,e);r.layers=this.layers,this.add(r);let o=new en(Ks,js,t,e);o.layers=this.layers,this.add(o);let a=new en(Ks,js,t,e);a.layers=this.layers,this.add(a);let l=new en(Ks,js,t,e);l.layers=this.layers,this.add(l);let c=new en(Ks,js,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,i),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,p,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},hl=class extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Fh="\\[\\]\\.:\\/",P0=new RegExp("["+Fh+"]","g"),Oh="[^"+Fh+"]",I0="[^"+Fh.replace("\\.","")+"]",L0=/((?:WC+[\/:])*)/.source.replace("WC",Oh),D0=/(WCOD+)?/.source.replace("WCOD",I0),N0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Oh),U0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Oh),F0=new RegExp("^"+L0+D0+N0+U0+"$"),O0=["material","materials","bones","map"],Aa=["__proto__","constructor","prototype"],ah=class{constructor(t,e,n){let i=n||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ze=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(P0,"")}static parseTrackName(t){let e=F0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);O0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(Aa.includes(n)||Aa.includes(e.objectIndex)||Aa.includes(i)||Aa.includes(r)){Wt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Wt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Wt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Wt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Wt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Wt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Wt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[i];if(o===void 0){let c=e.nodeName;Wt("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Wt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Wt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=ah;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var by=new Float32Array(1);var Md=new ve,Ss=class{constructor(t,e,n=0,i=1/0){this.ray=new _s(t,e),this.near=n,this.far=i,this.camera=null,this.layers=new rr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Wt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Md.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Md),this}intersectObject(t,e=!0,n=[]){return lh(t,this,n,e),n.sort(Sd),n}intersectObjects(t,e=!0,n=[]){for(let i=0,r=t.length;i<r;i++)lh(t[i],this,n,e);return n.sort(Sd),n}};function Sd(s,t){return s.distance-t.distance}function lh(s,t,e,n){let i=!0;if(s.layers.test(t.layers)&&s.raycast(t,e)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)lh(r[o],t,e,!0)}}var Hh=class Hh{constructor(t,e,n,i){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,i){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=i,this}};Hh.prototype.isMatrix2=!0;var ch=Hh;function Bh(s,t,e,n){let i=B0(n);switch(e){case Eh:return s*t;case _l:return s*t/i.components*i.byteLength;case xl:return s*t/i.components*i.byteLength;case ss:return s*t*2/i.components*i.byteLength;case vl:return s*t*2/i.components*i.byteLength;case Rh:return s*t*3/i.components*i.byteLength;case hi:return s*t*4/i.components*i.byteLength;case yl:return s*t*4/i.components*i.byteLength;case Co:case Po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Io:case Lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sl:case Tl:return Math.max(s,16)*Math.max(t,8)/4;case Ml:case bl:return Math.max(s,8)*Math.max(t,8)/2;case wl:case Al:case Rl:case Cl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case El:case Do:case Pl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ll:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Dl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ul:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case kl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case zl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Vl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Hl:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Wl:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Xl:case ql:case Yl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Zl:case $l:return Math.ceil(s/4)*Math.ceil(t/4)*8;case No:case Jl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function B0(s){switch(s){case Bn:case bh:return{byteLength:1,components:1};case Sr:case Th:case Hn:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case ci:case pl:case Dn:return{byteLength:4,components:1};case wh:case Ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Bf(){let s=null,t=!1,e=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),e(r,o)}return{start:function(){t!==!0&&e!==null&&s!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function W0(s){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,p=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=s.HALF_FLOAT;else if(h instanceof Uint16Array)g=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=s.SHORT;else if(h instanceof Uint32Array)g=s.UNSIGNED_INT;else if(h instanceof Int32Array)g=s.INT;else if(h instanceof Int8Array)g=s.BYTE;else if(h instanceof Uint8Array)g=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function n(l,c,h){let u=c.array,p=c.updateRanges;if(s.bindBuffer(h,l),p.length===0)s.bufferSubData(h,0,u);else{p.sort(i);let f=0;for(let g=1;g<p.length;g++){let x=p[f],d=p[g];d.start<=x.start+x.count+1?x.count=Math.max(x.count,d.start+d.count-x.start):(++f,p[f]=d)}p.length=f+1;for(let g=0,x=p.length;g<x;g++){let d=p[g];s.bufferSubData(h,d.start*u.BYTES_PER_ELEMENT,u,d.start,d.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var X0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,q0=`#ifdef USE_ALPHAHASH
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
#endif`,Y0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,J0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,K0=`#ifdef USE_AOMAP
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
#endif`,j0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Q0=`#ifdef USE_BATCHING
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
#endif`,tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,im=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sm=`#ifdef USE_IRIDESCENCE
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
#endif`,rm=`#ifdef USE_BUMPMAP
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
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pm=`#define PI 3.141592653589793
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
} // validated`,mm=`vec3 transformedNormal = objectNormal;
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
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Am=`#ifdef USE_ENVMAP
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
#endif`,Em=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Im=`#ifdef USE_GRADIENTMAP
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
}`,Lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Um=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fm=`#ifdef USE_ANISOTROPY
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
#endif`,Om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,km=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gm=`PhysicalMaterial material;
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
#endif`,Vm=`uniform sampler2D dfgLUT;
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
}`,Hm=`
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
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tg=`#if defined( USE_POINTS_UV )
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
#endif`,eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ng=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ig=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sg=`#if defined( USE_MORPHCOLORS )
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
#endif`,rg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,og=`#ifdef USE_MORPHTARGETS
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
#endif`,ag=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ug=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fg=`#ifdef USE_NORMALMAP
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
#endif`,pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_g=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Eg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Cg=`float getShadowMask() {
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
}`,Pg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ig=`#ifdef USE_SKINNING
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
#endif`,Lg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dg=`#ifdef USE_SKINNING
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
#endif`,Ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ug=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Fg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Og=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bg=`#ifdef USE_TRANSMISSION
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
#endif`,kg=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xg=`uniform sampler2D t2D;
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
}`,qg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yg=`uniform float backgroundBlurriness;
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
}`,Zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$g=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jg=`#include <common>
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
}`,Kg=`#if DEPTH_PACKING == 3200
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
}`,jg=`#define DISTANCE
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
}`,Qg=`#define DISTANCE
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`uniform float scale;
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#include <common>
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
}`,r1=`uniform vec3 diffuse;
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
}`,o1=`#define LAMBERT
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
}`,a1=`#define LAMBERT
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
}`,l1=`#define MATCAP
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
}`,c1=`#define MATCAP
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
}`,h1=`#define NORMAL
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
}`,u1=`#define NORMAL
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
}`,d1=`#define PHONG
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
}`,f1=`#define PHONG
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
}`,p1=`#define STANDARD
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
}`,m1=`#define STANDARD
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
}`,g1=`#define TOON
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
}`,_1=`#define TOON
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
}`,x1=`uniform float size;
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
}`,v1=`uniform vec3 diffuse;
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
}`,y1=`#include <common>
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
}`,M1=`uniform vec3 color;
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
}`,S1=`uniform float rotation;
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
}`,b1=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:X0,alphahash_pars_fragment:q0,alphamap_fragment:Y0,alphamap_pars_fragment:Z0,alphatest_fragment:$0,alphatest_pars_fragment:J0,aomap_fragment:K0,aomap_pars_fragment:j0,batching_pars_vertex:Q0,batching_vertex:tm,begin_vertex:em,beginnormal_vertex:nm,bsdfs:im,iridescence_fragment:sm,bumpmap_pars_fragment:rm,clipping_planes_fragment:om,clipping_planes_pars_fragment:am,clipping_planes_pars_vertex:lm,clipping_planes_vertex:cm,color_fragment:hm,color_pars_fragment:um,color_pars_vertex:dm,color_vertex:fm,common:pm,defaultnormal_vertex:mm,displacementmap_pars_vertex:gm,displacementmap_vertex:_m,emissivemap_fragment:xm,emissivemap_pars_fragment:vm,colorspace_fragment:ym,colorspace_pars_fragment:Mm,envmap_fragment:Sm,envmap_common_pars_fragment:bm,envmap_pars_fragment:Tm,envmap_pars_vertex:wm,envmap_physical_pars_fragment:Fm,envmap_vertex:Am,fog_vertex:Em,fog_pars_vertex:Rm,fog_fragment:Cm,fog_pars_fragment:Pm,gradientmap_pars_fragment:Im,lightmap_pars_fragment:Lm,lights_lambert_fragment:Dm,lights_lambert_pars_fragment:Nm,lights_pars_begin:Um,lights_toon_fragment:Om,lights_toon_pars_fragment:Bm,lights_phong_fragment:km,lights_phong_pars_fragment:zm,lights_physical_fragment:Gm,lights_physical_pars_fragment:Vm,lights_fragment_begin:Hm,lights_fragment_maps:Wm,lights_fragment_end:Xm,lightprobes_pars_fragment:qm,logdepthbuf_fragment:Ym,logdepthbuf_pars_fragment:Zm,logdepthbuf_pars_vertex:$m,logdepthbuf_vertex:Jm,map_fragment:Km,map_pars_fragment:jm,map_particle_fragment:Qm,map_particle_pars_fragment:tg,metalnessmap_fragment:eg,metalnessmap_pars_fragment:ng,morphinstance_vertex:ig,morphcolor_vertex:sg,morphnormal_vertex:rg,morphtarget_pars_vertex:og,morphtarget_vertex:ag,normal_fragment_begin:lg,normal_fragment_maps:cg,normal_pars_fragment:hg,normal_pars_vertex:ug,normal_vertex:dg,normalmap_pars_fragment:fg,clearcoat_normal_fragment_begin:pg,clearcoat_normal_fragment_maps:mg,clearcoat_pars_fragment:gg,iridescence_pars_fragment:_g,opaque_fragment:xg,packing:vg,premultiplied_alpha_fragment:yg,project_vertex:Mg,dithering_fragment:Sg,dithering_pars_fragment:bg,roughnessmap_fragment:Tg,roughnessmap_pars_fragment:wg,shadowmap_pars_fragment:Ag,shadowmap_pars_vertex:Eg,shadowmap_vertex:Rg,shadowmask_pars_fragment:Cg,skinbase_vertex:Pg,skinning_pars_vertex:Ig,skinning_vertex:Lg,skinnormal_vertex:Dg,specularmap_fragment:Ng,specularmap_pars_fragment:Ug,tonemapping_fragment:Fg,tonemapping_pars_fragment:Og,transmission_fragment:Bg,transmission_pars_fragment:kg,uv_pars_fragment:zg,uv_pars_vertex:Gg,uv_vertex:Vg,worldpos_vertex:Hg,background_vert:Wg,background_frag:Xg,backgroundCube_vert:qg,backgroundCube_frag:Yg,cube_vert:Zg,cube_frag:$g,depth_vert:Jg,depth_frag:Kg,distance_vert:jg,distance_frag:Qg,equirect_vert:t1,equirect_frag:e1,linedashed_vert:n1,linedashed_frag:i1,meshbasic_vert:s1,meshbasic_frag:r1,meshlambert_vert:o1,meshlambert_frag:a1,meshmatcap_vert:l1,meshmatcap_frag:c1,meshnormal_vert:h1,meshnormal_frag:u1,meshphong_vert:d1,meshphong_frag:f1,meshphysical_vert:p1,meshphysical_frag:m1,meshtoon_vert:g1,meshtoon_frag:_1,points_vert:x1,points_frag:v1,shadow_vert:y1,shadow_frag:M1,sprite_vert:S1,sprite_frag:b1},Bo=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ro(i),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new mn(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:bs});r.uniforms.tEquirect.value=e;let o=new K(i,r),a=e.minFilter;return e.minFilter===Bi&&(e.minFilter=En),new vr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,i=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}},ec=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new vr(1,10,null),this._boxMesh=new K(new mn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Oi||t.mapping===is?(this._cubemapMaterial===null&&(this._cubemapMaterial=xf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_f(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,i),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_f(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nc(s,t,e){return new Bo(s,{minFilter:Bi,generateMipmaps:t,type:Hn,colorSpace:qr,depthBuffer:e})}function wr(s,t,e){return new Ln({name:s,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:gn,blending:bs,depthTest:!1,depthWrite:!1})}function _f(s){return wr(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function xf(s){return wr(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var T1=256,vf=256,w1=512,qh=class{constructor(t){this._cubeMapGenerator=new ec(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let i=e*9-1,r=(i<0?Math.max(i+1,0):Math.pow(2,i))/64,o=Math.min(Math.max(Kl(6/r),16),T1),a=Math.min(2*o,vf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=nc(o,!1,!1),n.texture.minFilter=En);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=A1());let p=this._blurMaterial.uniforms;return p.envMap.value=u.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(u.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,i=t.mapping===Oi||t.mapping===is?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Kl(i),vf),w1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function A1(){return wr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Rt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Ai={basic:{uniforms:Sn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Sn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Sn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Sn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Sn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Sn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Sn([Rt.points,Rt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Sn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Sn([Rt.common,Rt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Sn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Sn([Rt.sprite,Rt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:Sn([Rt.common,Rt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:Sn([Rt.lights,Rt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};Ai.physical={uniforms:Sn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var Ql={r:0,b:0,g:0},E1=new ve,kf=new ee;kf.set(-1,0,0,0,1,0,0,0,1);function R1(s,t,e,n,i,r){let o=new Ht(0),a=i===!0?0:1,l,c,h=null,u=0,p=null,f=new WeakMap,g=null;function x(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let v=b.mapping;(v===Oi||v===is||v===Eo||v===Ro)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=d(S):b=t.get(b)}return b}function d(S){let b=S.background,v=f.get(S);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},f.set(S,v));let T=S.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==T){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;g===null&&(g=new qh(s)),v.renderTarget=g.fromTexture(b,T,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=T}return v.renderTarget.texture}function _(S){let b=!1,v=x(S);v===null?y(o,a):v&&v.isColor&&(y(v,1),b=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(S,b){let v=x(b);v&&v.isCubeTexture?(c===void 0&&(c=new K(new mn(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:As(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E1.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(kf),c.material.toneMapped=xe.getTransfer(v.colorSpace)!==Ae,(h!==v||u!==v.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,p=s.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new K(new In(2,2),new Ln({name:"BackgroundMaterial",uniforms:As(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=xe.getTransfer(v.colorSpace)!==Ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,p=s.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function y(S,b){S.getRGB(Ql,Uh(s)),e.buffers.color.setClear(Ql.r,Ql.g,Ql.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(S,b=1){o.set(S),a=b,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,y(o,a)},render:_,addToRenderList:m,dispose:M}}function C1(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=p(null),r=i,o=!1;function a(U,G,F,V,H){let O=!1,k=u(U,V,F,G);r!==k&&(r=k,c(r.object)),O=f(U,V,F,H),O&&g(U,V,F,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,M(U,G,F,V),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return s.createVertexArray()}function c(U){return s.bindVertexArray(U)}function h(U){return s.deleteVertexArray(U)}function u(U,G,F,V){let H=V.wireframe===!0,O=n[G.id];O===void 0&&(O={},n[G.id]=O);let k=U.isInstancedMesh===!0?U.id:0,J=O[k];J===void 0&&(J={},O[k]=J);let W=J[F.id];W===void 0&&(W={},J[F.id]=W);let nt=W[H];return nt===void 0&&(nt=p(l()),W[H]=nt),nt}function p(U){let G=[],F=[],V=[];for(let H=0;H<e;H++)G[H]=0,F[H]=0,V[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:F,attributeDivisors:V,object:U,attributes:{},index:null}}function f(U,G,F,V){let H=r.attributes,O=G.attributes,k=0,J=F.getAttributes();for(let W in J)if(J[W].location>=0){let ht=H[W],vt=O[W];if(vt===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(vt=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(vt=U.instanceColor)),ht===void 0||ht.attribute!==vt||vt&&ht.data!==vt.data)return!0;k++}return r.attributesNum!==k||r.index!==V}function g(U,G,F,V){let H={},O=G.attributes,k=0,J=F.getAttributes();for(let W in J)if(J[W].location>=0){let ht=O[W];ht===void 0&&(W==="instanceMatrix"&&U.instanceMatrix&&(ht=U.instanceMatrix),W==="instanceColor"&&U.instanceColor&&(ht=U.instanceColor));let vt={};vt.attribute=ht,ht&&ht.data&&(vt.data=ht.data),H[W]=vt,k++}r.attributes=H,r.attributesNum=k,r.index=V}function x(){let U=r.newAttributes;for(let G=0,F=U.length;G<F;G++)U[G]=0}function d(U){_(U,0)}function _(U,G){let F=r.newAttributes,V=r.enabledAttributes,H=r.attributeDivisors;F[U]=1,V[U]===0&&(s.enableVertexAttribArray(U),V[U]=1),H[U]!==G&&(s.vertexAttribDivisor(U,G),H[U]=G)}function m(){let U=r.newAttributes,G=r.enabledAttributes;for(let F=0,V=G.length;F<V;F++)G[F]!==U[F]&&(s.disableVertexAttribArray(F),G[F]=0)}function y(U,G,F,V,H,O,k){k===!0?s.vertexAttribIPointer(U,G,F,H,O):s.vertexAttribPointer(U,G,F,V,H,O)}function M(U,G,F,V){x();let H=V.attributes,O=F.getAttributes(),k=G.defaultAttributeValues;for(let J in O){let W=O[J];if(W.location>=0){let nt=H[J];if(nt===void 0&&(J==="instanceMatrix"&&U.instanceMatrix&&(nt=U.instanceMatrix),J==="instanceColor"&&U.instanceColor&&(nt=U.instanceColor)),nt!==void 0){let ht=nt.normalized,vt=nt.itemSize,Jt=t.get(nt);if(Jt===void 0)continue;let j=Jt.buffer,xt=Jt.type,Ct=Jt.bytesPerElement,kt=xt===s.INT||xt===s.UNSIGNED_INT||nt.gpuType===pl;if(nt.isInterleavedBufferAttribute){let Tt=nt.data,Ot=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,Le=nt.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let Yt=0;Yt<W.locationSize;Yt++)_(W.location+Yt,Tt.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let Yt=0;Yt<W.locationSize;Yt++)d(W.location+Yt);s.bindBuffer(s.ARRAY_BUFFER,j);for(let Yt=0;Yt<W.locationSize;Yt++)y(W.location+Yt,vt/W.locationSize,xt,ht,Ot*Ct,(Le+vt/W.locationSize*Yt)*Ct,kt)}else{if(nt.isInstancedBufferAttribute){for(let Tt=0;Tt<W.locationSize;Tt++)_(W.location+Tt,nt.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Tt=0;Tt<W.locationSize;Tt++)d(W.location+Tt);s.bindBuffer(s.ARRAY_BUFFER,j);for(let Tt=0;Tt<W.locationSize;Tt++)y(W.location+Tt,vt/W.locationSize,xt,ht,vt*Ct,vt/W.locationSize*Tt*Ct,kt)}}else if(k!==void 0){let ht=k[J];if(ht!==void 0)switch(ht.length){case 2:s.vertexAttrib2fv(W.location,ht);break;case 3:s.vertexAttrib3fv(W.location,ht);break;case 4:s.vertexAttrib4fv(W.location,ht);break;default:s.vertexAttrib1fv(W.location,ht)}}}}m()}function S(){C();for(let U in n){let G=n[U];for(let F in G){let V=G[F];for(let H in V){let O=V[H];for(let k in O)h(O[k].object),delete O[k];delete V[H]}}delete n[U]}}function b(U){if(n[U.id]===void 0)return;let G=n[U.id];for(let F in G){let V=G[F];for(let H in V){let O=V[H];for(let k in O)h(O[k].object),delete O[k];delete V[H]}}delete n[U.id]}function v(U){for(let G in n){let F=n[G];for(let V in F){let H=F[V];if(H[U.id]===void 0)continue;let O=H[U.id];for(let k in O)h(O[k].object),delete O[k];delete H[U.id]}}}function T(U){for(let G in n){let F=n[G],V=U.isInstancedMesh===!0?U.id:0,H=F[V];if(H!==void 0){for(let O in H){let k=H[O];for(let J in k)h(k[J].object),delete k[J];delete H[O]}delete F[V],Object.keys(F).length===0&&delete n[G]}}}function C(){R(),o=!0,r!==i&&(r=i,c(r.object))}function R(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:C,resetDefaultState:R,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:d,disableUnusedAttributes:m}}function P1(s,t,e){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),e.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let p=0;for(let f=0;f<h;f++)p+=c[f];e.update(p,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function I1(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(v){return!(v!==hi&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let T=v===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Bn&&v!==Dn&&!T&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),d=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),S=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:d,maxAttributes:_,maxVertexUniforms:m,maxVaryings:y,maxFragmentUniforms:M,maxSamples:S,samples:b}}function L1(s){let t=this,e=null,n=0,i=!1,r=!1,o=new li,a=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,p){let f=u.length!==0||p||n!==0||i;return i=p,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,p){e=h(u,p,0)},this.setState=function(u,p,f){let g=u.clippingPlanes,x=u.clipIntersection,d=u.clipShadows,_=s.get(u);if(!i||g===null||g.length===0||r&&!d)r?h(null):c();else{let m=r?0:n,y=m*4,M=_.clippingState||null;l.value=M,M=h(g,p,y,f);for(let S=0;S!==y;++S)M[S]=e[S];_.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,p,f,g){let x=u!==null?u.length:0,d=null;if(x!==0){if(d=l.value,g!==!0||d===null){let _=f+x*4,m=p.matrixWorldInverse;a.getNormalMatrix(m),(d===null||d.length<_)&&(d=new Float32Array(_));for(let y=0,M=f;y!==x;++y,M+=4)o.copy(u[y]).applyMatrix4(m,a),o.normal.toArray(d,M),d[M+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,d}}var yf=256,D1=3,N1=20,zf=256,Gf=16,U1=3,F1=new N,O1=new Ht,os=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ec(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,i=100,r={}){let{size:o=256,position:a=F1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(O1));let d=new vr(n,i,h);return d.position.copy(a),d.update(l,t),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=g,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(yf,Kl(t))}_fromTexture(t,e){t.mapping===Oi||t.mapping===is?this._setSize(t.image.length===0?yf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=nc(t,!1,!1),n=Math.log2(t)-D1;for(let i=0;i<=n;i++)e.texture.mipmaps.push({width:t>>i,height:t>>i});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=B1(),this._integrationMaterial=k1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Gf);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-U1)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(zf*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=z1());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),i.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function B1(){return wr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${zf}u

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
	`)}function k1(){return wr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gf}},`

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
	`)}function z1(){return wr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N1}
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
	`)}function G1(s){let t=new WeakMap,e=new WeakMap,n=null;function i(p,f=!1){return p==null?null:f?o(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===Eo||f===Ro)if(t.has(p)){let g=t.get(p).texture;return a(g,p.mapping)}else{let g=p.image;if(g&&g.height>0){let x=new Bo(g.height);return x.fromEquirectangularTexture(s,p),t.set(p,x),p.addEventListener("dispose",c),a(x.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,g=f===Eo||f===Ro,x=f===Oi||f===is;if(g||x){let d=e.get(p),_=d!==void 0?d.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==_)return n===null&&(n=new os(s)),d=g?n.fromEquirectangular(p,d):n.fromCubemap(p,d),d.texture.pmremVersion=p.pmremVersion,e.set(p,d),d.texture;if(d!==void 0)return d.texture;{let m=p.image;return g&&m&&m.height>0||x&&m&&l(m)?(n===null&&(n=new os(s)),d=g?n.fromEquirectangular(p):n.fromCubemap(p),d.texture.pmremVersion=p.pmremVersion,e.set(p,d),p.addEventListener("dispose",h),d.texture):null}}}return p}function a(p,f){return f===Eo?p.mapping=Oi:f===Ro&&(p.mapping=is),p}function l(p){let f=0,g=6;for(let x=0;x<g;x++)p[x]!==void 0&&f++;return f===g}function c(p){let f=p.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(p){let f=p.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:u}}function V1(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i=s.getExtension(n);return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&$n("WebGLRenderer: "+n+" extension not supported."),i}}}function H1(s,t,e,n){let i={},r=new WeakMap,o=new FinalizationRegistry(g=>delete i[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let d in g.attributes)t.remove(g.attributes[d]);g.removeEventListener("dispose",a),delete i[g.id],o.unregister(g);let x=r.get(g);x&&(t.remove(x),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,x){return i[x.id]!==void 0||(x.addEventListener("dispose",a),i[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(g){let x=g.attributes;for(let d in x)t.update(x[d],s.ARRAY_BUFFER)}function u(g){let x=g.index,d=g.attributes.position,_=0;if(d===void 0)return;let m=x!==null?x.count:d.count-1,y=d.count>=65535?cr:lr,M=new y(Math.ceil(m/3)*6,1),S=M.array;if(x!==null){let v=x.array;_=x.version;for(let T=0,C=0;T<m;T+=3){let R=v[T+0],U=v[T+1],G=v[T+2];S[C++]=R,S[C++]=U,S[C++]=U,S[C++]=G,S[C++]=G,S[C++]=R}}else{_=d.version;for(let v=0,T=0;v<m;v+=3){let C=v+0,R=v+1,U=v+2;S[T++]=C,S[T++]=R,S[T++]=R,S[T++]=U,S[T++]=U,S[T++]=C}}M.version=_;let b=r.get(g);b&&t.remove(b),r.set(g,M)}function p(g){let x=r.get(g);if(x){let d=g.index;d!==null&&x.version<d.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in i){let x=i[g].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:p,dispose:f}}function W1(s,t,e){let n;function i(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,p){s.drawElements(n,p,r,u*o),e.update(p,n,1)}function c(u,p,f){f!==0&&(s.drawElementsInstanced(n,p,r,u*o,f),e.update(p,n,f))}function h(u,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,f);let x=0;for(let d=0;d<f;d++)x+=p[d];e.update(x,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function X1(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:Wt("WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function q1(s,t,e){let n=new WeakMap,i=new Re;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==u){let C=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",C)};p!==void 0&&p.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],m=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let M=a.attributes.position.count*y,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*S*4*u),v=new Kr(b,M,S,u);v.type=Dn,v.needsUpdate=!0;let T=y*4;for(let R=0;R<u;R++){let U=d[R],G=_[R],F=m[R],V=M*S*4*R;for(let H=0;H<U.count;H++){let O=H*T;f===!0&&(i.fromBufferAttribute(U,H),b[V+O+0]=i.x,b[V+O+1]=i.y,b[V+O+2]=i.z,b[V+O+3]=0),g===!0&&(i.fromBufferAttribute(G,H),b[V+O+4]=i.x,b[V+O+5]=i.y,b[V+O+6]=i.z,b[V+O+7]=0),x===!0&&(i.fromBufferAttribute(F,H),b[V+O+8]=i.x,b[V+O+9]=i.y,b[V+O+10]=i.z,b[V+O+11]=F.itemSize===4?i.w:1)}}p={count:u,texture:v,size:new ot(M,S)},n.set(a,p),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(s,"morphTargetBaseInfluence",g),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",p.size)}return{update:r}}function Y1(s,t,e,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,u=c.geometry,p=t.get(c,u);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var Z1={[mh]:"LINEAR_TONE_MAPPING",[gh]:"REINHARD_TONE_MAPPING",[_h]:"CINEON_TONE_MAPPING",[xh]:"ACES_FILMIC_TONE_MAPPING",[yh]:"AGX_TONE_MAPPING",[Ao]:"NEUTRAL_TONE_MAPPING",[vh]:"CUSTOM_TONE_MAPPING"};function $1(s,t,e,n,i,r){let o=new Cn(t,e,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Se;h.setAttribute("position",new Vt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Vt([0,2,0,0,2,0],2));let u=new Ka({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new K(h,u),f=new Ms(-1,1,1,-1,0,1),g=null,x=null,d=!1,_,m=null,y=[],M=!1,S=performance.now();this.setSize=function(b,v){o.setSize(b,v),a!==null&&a.setSize(b,v),l!==null&&l.setSize(b,v);for(let T=0;T<y.length;T++){let C=y[T];C.setSize&&C.setSize(b,v)}},this.setEffects=function(b){y=b,M=y.length>0&&y[0].isRenderPass===!0;let v=o.width,T=o.height;y.length>0&&a===null&&(a=new Cn(v,T,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(v,T,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));let C=i===!0&&y.some(R=>R.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new Ui(v,T),r===!0&&(c.format=Ti,c.type=ws)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let R=0;R<y.length;R++){let U=y[R];U.setSize&&U.setSize(v,T),C&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(b,v){if(d||b.toneMapping===bi&&y.length===0)return!1;if(m=v,v!==null){let T=v.width,C=v.height;(o.width!==T||o.height!==C)&&this.setSize(T,C)}return M===!1&&b.setRenderTarget(o),_=b.toneMapping,b.toneMapping=bi,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=_,d=!0;let v=performance.now(),T=(v-S)/1e3;S=v;let C=o,R=a;for(let U=0;U<y.length;U++){let G=y[U];G.enabled!==!1&&(G.render(b,R,C,T),G.needsSwap!==!1&&(C=R,R=R===a?l:a))}if(g!==b.outputColorSpace||x!==b.toneMapping){g=b.outputColorSpace,x=b.toneMapping,u.defines={},xe.getTransfer(g)===Ae&&(u.defines.SRGB_TRANSFER="");let U=Z1[x];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(m),b.render(p,f),m=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Vf=new Rn,Hf=new Ui(1,1),Wf=new oo(1),Xf=new Kr,qf=new za,Yf=new ro,Mf=[],Sf=[],bf=new Float32Array(16),Tf=new Float32Array(9),wf=new Float32Array(4);function Ar(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Mf[i];if(r===void 0&&(r=new Float32Array(i),Mf[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function on(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function an(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function ic(s,t){let e=Sf[t];e===void 0&&(e=new Int32Array(t),Sf[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function J1(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function K1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;s.uniform2fv(this.addr,t),an(e,t)}}function j1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;s.uniform3fv(this.addr,t),an(e,t)}}function Q1(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;s.uniform4fv(this.addr,t),an(e,t)}}function t_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;wf.set(n),s.uniformMatrix2fv(this.addr,!1,wf),an(e,n)}}function e_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;Tf.set(n),s.uniformMatrix3fv(this.addr,!1,Tf),an(e,n)}}function n_(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),an(e,t)}else{if(on(e,n))return;bf.set(n),s.uniformMatrix4fv(this.addr,!1,bf),an(e,n)}}function i_(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function s_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;s.uniform2iv(this.addr,t),an(e,t)}}function r_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;s.uniform3iv(this.addr,t),an(e,t)}}function o_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;s.uniform4iv(this.addr,t),an(e,t)}}function a_(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function l_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;s.uniform2uiv(this.addr,t),an(e,t)}}function c_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;s.uniform3uiv(this.addr,t),an(e,t)}}function h_(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;s.uniform4uiv(this.addr,t),an(e,t)}}function sc(s){return s.version===0&&(s.compareFunction=Ih,s.needsUpdate=!0),s}function u_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=sc(Hf):r=Vf,e.setTexture2D(t||r,i)}function d_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||qf,i)}function f_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=sc(Wf):r=Yf,e.setTextureCube(t||r,i)}function p_(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Xf,i)}function m_(s){switch(s){case 5126:return J1;case 35664:return K1;case 35665:return j1;case 35666:return Q1;case 35674:return t_;case 35675:return e_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return o_;case 5125:return a_;case 36294:return l_;case 36295:return c_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return f_;case 36289:case 36303:case 36311:case 36292:return p_}}function g_(s,t){s.uniform1fv(this.addr,t)}function __(s,t){let e=Ar(t,this.size,2);s.uniform2fv(this.addr,e)}function x_(s,t){let e=Ar(t,this.size,3);s.uniform3fv(this.addr,e)}function v_(s,t){let e=Ar(t,this.size,4);s.uniform4fv(this.addr,e)}function y_(s,t){let e=Ar(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function M_(s,t){let e=Ar(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function S_(s,t){let e=Ar(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function b_(s,t){s.uniform1iv(this.addr,t)}function T_(s,t){s.uniform2iv(this.addr,t)}function w_(s,t){s.uniform3iv(this.addr,t)}function A_(s,t){s.uniform4iv(this.addr,t)}function E_(s,t){s.uniform1uiv(this.addr,t)}function R_(s,t){s.uniform2uiv(this.addr,t)}function C_(s,t){s.uniform3uiv(this.addr,t)}function P_(s,t){s.uniform4uiv(this.addr,t)}function I_(s,t,e){let n=this.cache,i=t.length,r=ic(e,i);on(n,r)||(s.uniform1iv(this.addr,r),an(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=sc(Hf):o=Vf;for(let a=0;a!==i;++a)e.setTexture2D(t[a]||o,r[a])}function L_(s,t,e){let n=this.cache,i=t.length,r=ic(e,i);on(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||qf,r[o])}function D_(s,t,e){let n=this.cache,i=t.length,r=ic(e,i);on(n,r)||(s.uniform1iv(this.addr,r),an(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=sc(Wf):o=Yf;for(let a=0;a!==i;++a)e.setTextureCube(t[a]||o,r[a])}function N_(s,t,e){let n=this.cache,i=t.length,r=ic(e,i);on(n,r)||(s.uniform1iv(this.addr,r),an(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Xf,r[o])}function U_(s){switch(s){case 5126:return g_;case 35664:return __;case 35665:return x_;case 35666:return v_;case 35674:return y_;case 35675:return M_;case 35676:return S_;case 5124:case 35670:return b_;case 35667:case 35671:return T_;case 35668:case 35672:return w_;case 35669:case 35673:return A_;case 5125:return E_;case 36294:return R_;case 36295:return C_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return I_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return N_}}var Yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=m_(e.type)}},Zh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=U_(e.type)}},$h=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(t,e[a.id],n)}}},Wh=/(\w+)(\])?(\[|\.)?/g;function Af(s,t){s.seq.push(t),s.map[t.id]=t}function F_(s,t,e){let n=s.name,i=n.length;for(Wh.lastIndex=0;;){let r=Wh.exec(n),o=Wh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Af(e,c===void 0?new Yh(a,s,t):new Zh(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new $h(a),Af(e,u)),e=u}}}var br=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);F_(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let o=t[i];o.id in e&&n.push(o)}return n}};function Ef(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var O_=37297,B_=0;function k_(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Rf=new ee;function z_(s){xe._getMatrix(Rf,xe.workingColorSpace,s);let t=`mat3( ${Rf.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(s)){case Yr:return[t,"LinearTransferOETF"];case Ae:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Cf(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+k_(s.getShaderSource(t),a)}else return r}function G_(s,t){let e=z_(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var V_={[mh]:"Linear",[gh]:"Reinhard",[_h]:"Cineon",[xh]:"ACESFilmic",[yh]:"AgX",[Ao]:"Neutral",[vh]:"Custom"};function H_(s,t){let e=V_[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var tc=new N;function W_(){xe.getLuminanceCoefficients(tc);let s=tc.x.toFixed(4),t=tc.y.toFixed(4),e=tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function X_(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Oo).join(`
`)}function q_(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Y_(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Oo(s){return s!==""}function Pf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function If(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(s){return s.replace(Z_,$_)}function $_(s,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jh(e)}var J_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lf(s){return s.replace(J_,K_)}function K_(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Df(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var j_={[wo]:"SHADOWMAP_TYPE_PCF",[yr]:"SHADOWMAP_TYPE_VSM"};function Q_(s){return j_[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tx={[is]:"ENVMAP_MODE_REFRACTION"};function ex(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":tx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nx={[dl]:"ENVMAP_BLENDING_MULTIPLY",[Wd]:"ENVMAP_BLENDING_MIX",[Xd]:"ENVMAP_BLENDING_ADD"};function ix(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":nx[s.combine]||"ENVMAP_BLENDING_NONE"}function sx(s,t,e,n){let i=s.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Q_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ex(e),u=ix(e),p=X_(e),f=q_(r),g=i.createProgram(),x,d,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Oo).join(`
`),x.length>0&&(x+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Oo).join(`
`),d.length>0&&(d+=`
`)):(x=[Df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Oo).join(`
`),d=[Df(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?ce.tonemapping_pars_fragment:"",e.toneMapping!==bi?H_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,G_("linearToOutputTexel",e.outputColorSpace),W_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Oo).join(`
`)),o=Jh(o),o=Pf(o,e),o=If(o,e),a=Jh(a),a=Pf(a,e),a=If(a,e),o=Lf(o),a=Lf(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,d=["#define varying in",e.glslVersion===Dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let m=_+x+o,y=_+d+a,M=Ef(i,i.VERTEX_SHADER,m),S=Ef(i,i.FRAGMENT_SHADER,y);i.attachShader(g,M),i.attachShader(g,S),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function b(R){if(s.debug.checkShaderErrors){let U=i.getProgramInfoLog(g)||"",G=i.getShaderInfoLog(M)||"",F=i.getShaderInfoLog(S)||"",V=U.trim(),H=G.trim(),O=F.trim(),k=!0,J=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,M,S);else{let W=Cf(i,M,"vertex"),nt=Cf(i,S,"fragment");Wt("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+W+`
`+nt)}else V!==""?$t("WebGLProgram: Program Info Log:",V):(H===""||O==="")&&(J=!1);J&&(R.diagnostics={runnable:k,programLog:V,vertexShader:{log:H,prefix:x},fragmentShader:{log:O,prefix:d}})}i.deleteShader(M),i.deleteShader(S),v=new br(i,g),T=Y_(i,g)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(g,O_)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=B_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=S,this}var rx=0,Kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let i=this._getShaderCacheForMaterial(t);return i.has(e)===!1&&(i.add(e),e.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new jh(t),e.set(t,n)),n}},jh=class{constructor(t){this.id=rx++,this.code=t,this.usedTimes=0}};function ox(s){return s===ss||s===Do||s===No}function ax(s,t,e,n,i,r){let o=new rr,a=new Kh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,T,C,R,U,G){let F=R.fog,V=U.geometry,H=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=t.get(v.envMap||H,O),J=p[v.type],W=n.precision;v.precision!==null&&(W=n.getMaxPrecision(v.precision),W!==v.precision&&$t("WebGLProgram.getParameters:",v.precision,"not supported, using",W,"instead."));let nt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ht=nt!==void 0?nt.length:0,vt=0;V.morphAttributes.position!==void 0&&(vt=1),V.morphAttributes.normal!==void 0&&(vt=2),V.morphAttributes.color!==void 0&&(vt=3);let Jt,j,xt,Ct;if(J){let Et=Ai[J];Jt=Et.vertexShader,j=Et.fragmentShader}else{Jt=v.vertexShader,j=v.fragmentShader;let Et=a.getVertexShaderStage(v),ae=a.getFragmentShaderStage(v);a.update(v,Et,ae),xt=Et.id,Ct=ae.id}let kt=s.getRenderTarget(),Tt=s.state.buffers.depth.getReversed(),Ot=U.isInstancedMesh===!0,Le=U.isBatchedMesh===!0,Yt=!!v.map,he=!!v.matcap,ye=!!k,rt=ye&&k.isPMREMTexture===!0,gt=!!v.aoMap,ft=!!v.lightMap,It=!!v.bumpMap&&v.wireframe===!1,bt=!!v.normalMap,ne=!!v.displacementMap,zt=!!v.emissiveMap,ue=!!v.metalnessMap,ge=!!v.roughnessMap,be=v.anisotropy>0,z=v.clearcoat>0,je=v.diffuseRoughness>0,de=v.dispersion>0,De=v.retroreflectivity>0,pt=v.iridescence>0,Xe=v.sheen>0,Zt=v.transmission>0,Qt=be&&!!v.anisotropyMap,P=z&&!!v.clearcoatMap,w=z&&!!v.clearcoatNormalMap,q=z&&!!v.clearcoatRoughnessMap,at=je&&!!v.diffuseRoughnessMap,st=pt&&!!v.iridescenceMap,mt=pt&&!!v.iridescenceThicknessMap,yt=Xe&&!!v.sheenColorMap,tt=Xe&&!!v.sheenRoughnessMap,et=!!v.specularMap,_t=!!v.specularColorMap,Lt=!!v.specularIntensityMap,L=Zt&&!!v.transmissionMap,Q=Zt&&!!v.thicknessMap,lt=!!v.gradientMap,dt=!!v.alphaMap,wt=v.alphaTest>0,At=!!v.alphaHash,Kt=!!v.extensions,ct=bi;v.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(ct=s.toneMapping);let se=rt?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Bt={shaderID:J,shaderType:v.type,shaderName:v.name,vertexShader:Jt,fragmentShader:j,defines:v.defines,customVertexShaderID:xt,customFragmentShaderID:Ct,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:W,batching:Le,batchingColor:Le&&U._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&U.instanceColor!==null,instancingMorph:Ot&&U.morphTexture!==null,outputColorSpace:kt===null?s.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Yt,matcap:he,envMap:ye,envMapMode:ye&&k.mapping,envMapPMREM:rt,envMapMaxLod:rt?se.length-1:null,envMapSize:rt?se[0].width:null,aoMap:gt,lightMap:ft,bumpMap:It,normalMap:bt,displacementMap:ne,emissiveMap:zt,normalMapObjectSpace:bt&&v.normalMapType===Zd,normalMapTangentSpace:bt&&v.normalMapType===Uo,packedNormalMap:bt&&v.normalMapType===Uo&&ox(v.normalMap.format),metalnessMap:ue,roughnessMap:ge,anisotropy:be,anisotropyMap:Qt,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:w,clearcoatRoughnessMap:q,diffuseRoughness:je,diffuseRoughnessMap:at,dispersion:de,retroreflection:De,iridescence:pt,iridescenceMap:st,iridescenceThicknessMap:mt,sheen:Xe,sheenColorMap:yt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:_t,specularIntensityMap:Lt,transmission:Zt,transmissionMap:L,thicknessMap:Q,gradientMap:lt,opaque:v.transparent===!1&&v.blending===Mr&&v.alphaToCoverage===!1,alphaMap:dt,alphaTest:wt,alphaHash:At,combine:v.combine,mapUv:Yt&&f(v.map.channel),aoMapUv:gt&&f(v.aoMap.channel),lightMapUv:ft&&f(v.lightMap.channel),bumpMapUv:It&&f(v.bumpMap.channel),normalMapUv:bt&&f(v.normalMap.channel),displacementMapUv:ne&&f(v.displacementMap.channel),emissiveMapUv:zt&&f(v.emissiveMap.channel),metalnessMapUv:ue&&f(v.metalnessMap.channel),roughnessMapUv:ge&&f(v.roughnessMap.channel),anisotropyMapUv:Qt&&f(v.anisotropyMap.channel),clearcoatMapUv:P&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:st&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:tt&&f(v.sheenRoughnessMap.channel),specularMapUv:et&&f(v.specularMap.channel),specularColorMapUv:_t&&f(v.specularColorMap.channel),specularIntensityMapUv:Lt&&f(v.specularIntensityMap.channel),transmissionMapUv:L&&f(v.transmissionMap.channel),thicknessMapUv:Q&&f(v.thicknessMap.channel),alphaMapUv:dt&&f(v.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(bt||be),vertexNormals:!!V.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(Yt||dt),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||V.attributes.normal===void 0&&bt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Tt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:vt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Et=>Et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:ct,decodeVideoTexture:Yt&&v.map.isVideoTexture===!0&&xe.getTransfer(v.map.colorSpace)===Ae,decodeVideoTextureEmissive:zt&&v.emissiveMap.isVideoTexture===!0&&xe.getTransfer(v.emissiveMap.colorSpace)===Ae,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Ie,flipSided:v.side===gn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Kt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&v.extensions.multiDraw===!0||Le)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Bt.vertexUv1s=l.has(1),Bt.vertexUv2s=l.has(2),Bt.vertexUv3s=l.has(3),l.clear(),Bt}function x(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let C in v.defines)T.push(C),T.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(d(T,v),_(T,v)),T.push(v.customProgramCacheKey),T.join()}function d(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function _(v,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function m(v){let T=p[v.type],C;if(T){let R=Ai[T];C=pf.clone(R.uniforms)}else C=v.uniforms;return C}function y(v,T){let C=h.get(T);return C!==void 0?++C.usedTimes:(C=new sx(s,T,v,i),c.push(C),h.set(T,C)),C}function M(v){if(--v.usedTimes===0){let T=c.indexOf(v);c[T]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){a.remove(v)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:m,acquireProgram:y,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:b}}function lx(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function cx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Nf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Uf(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function a(p,f,g,x,d,_){let m=s[t];return m===void 0?(m={id:p.id,object:p,geometry:f,material:g,materialVariant:o(p),groupOrder:x,renderOrder:p.renderOrder,z:d,group:_},s[t]=m):(m.id=p.id,m.object=p,m.geometry=f,m.material=g,m.materialVariant=o(p),m.groupOrder=x,m.renderOrder=p.renderOrder,m.z=d,m.group=_),t++,m}function l(p,f,g,x,d,_,m){m.reversedDepth===!0&&(d=-d);let y=a(p,f,g,x,d,_);g.transmission>0?n.push(y):g.transparent===!0?i.push(y):e.push(y)}function c(p,f,g,x,d,_){let m=a(p,f,g,x,d,_);g.transmission>0?n.unshift(m):g.transparent===!0?i.unshift(m):e.unshift(m)}function h(p,f){e.length>1&&e.sort(p||cx),n.length>1&&n.sort(f||Nf),i.length>1&&i.sort(f||Nf)}function u(){for(let p=t,f=s.length;p<f;p++){let g=s[p];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:u,sort:h}}function hx(){let s=new WeakMap;function t(n,i){let r=s.get(n),o;return r===void 0?(o=new Uf,s.set(n,[o])):i>=r.length?(o=new Uf,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function ux(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Ht};break;case"SpotLight":e={position:new N,direction:new N,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function dx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var fx=0;function px(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function mx(s){let t=new ux,e=dx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new N,r=new ve,o=new ve;function a(c){let h=0,u=0,p=0,f=0,g=0,x=0,d=0,_=0,m=0,y=0,M=0,S=0,b=0,v=0,T=0,C=0;c.sort(px);for(let U=0,G=c.length;U<G;U++){let F=c[U],V=F.color,H=F.intensity,O=F.distance,k=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ss?k=F.shadow.map.texture:k=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=V.r*H,u+=V.g*H,p+=V.b*H;else if(F.isSunLight){let J=t.get(F);if(J.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let W=F.shadow,nt=e.get(F);nt.shadowIntensity=W.intensity,nt.shadowBias=W.bias,nt.shadowNormalBias=W.normalBias,nt.shadowRadius=W.radius,nt.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[g]=nt,n.sunShadowMap[g]=k;let ht=W.getViewportCount();for(let vt=0;vt<ht;vt++)n.sunShadowMatrix[x+vt]=W.getMatrix(vt),n.sunShadowCascade[x+vt]=W._cascadeData[vt];x+=ht,g++}n.sun[f]=J,f++}else if(F.isDirectionalLight){let J=t.get(F);if(J.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let W=F.shadow,nt=e.get(F);nt.shadowIntensity=W.intensity,nt.shadowBias=W.bias,nt.shadowNormalBias=W.normalBias,nt.shadowRadius=W.radius,nt.shadowMapSize=W.mapSize,n.directionalShadow[d]=nt,n.directionalShadowMap[d]=k,n.directionalShadowMatrix[d]=F.shadow.matrix,S++}n.directional[d]=J,d++}else if(F.isSpotLight){let J=t.get(F);J.position.setFromMatrixPosition(F.matrixWorld),J.color.copy(V).multiplyScalar(H),J.distance=O,J.coneCos=Math.cos(F.angle),J.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),J.decay=F.decay,n.spot[m]=J;let W=F.shadow;if(F.map&&(n.spotLightMap[T]=F.map,T++,W.updateMatrices(F),F.castShadow&&C++),n.spotLightMatrix[m]=W.matrix,F.castShadow){let nt=e.get(F);nt.shadowIntensity=W.intensity,nt.shadowBias=W.bias,nt.shadowNormalBias=W.normalBias,nt.shadowRadius=W.radius,nt.shadowMapSize=W.mapSize,n.spotShadow[m]=nt,n.spotShadowMap[m]=k,v++}m++}else if(F.isRectAreaLight){let J=t.get(F);J.color.copy(V).multiplyScalar(H),J.halfWidth.set(F.width*.5,0,0),J.halfHeight.set(0,F.height*.5,0),n.rectArea[y]=J,y++}else if(F.isPointLight){let J=t.get(F);if(J.color.copy(F.color).multiplyScalar(F.intensity),J.distance=F.distance,J.decay=F.decay,F.castShadow){let W=F.shadow,nt=e.get(F);nt.shadowIntensity=W.intensity,nt.shadowBias=W.bias,nt.shadowNormalBias=W.normalBias,nt.shadowRadius=W.radius,nt.shadowMapSize=W.mapSize,nt.shadowCameraNear=W.camera.near,nt.shadowCameraFar=W.camera.far,n.pointShadow[_]=nt,n.pointShadowMap[_]=k,n.pointShadowMatrix[_]=F.shadow.matrix,b++}n.point[_]=J,_++}else if(F.isHemisphereLight){let J=t.get(F);J.skyColor.copy(F.color).multiplyScalar(H),J.groundColor.copy(F.groundColor).multiplyScalar(H),n.hemi[M]=J,M++}}y>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=p;let R=n.hash;(R.sunLength!==f||R.directionalLength!==d||R.pointLength!==_||R.spotLength!==m||R.rectAreaLength!==y||R.hemiLength!==M||R.numSunShadows!==g||R.numDirectionalShadows!==S||R.numPointShadows!==b||R.numSpotShadows!==v||R.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=d,n.spot.length=m,n.rectArea.length=y,n.point.length=_,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+T-C,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=C,R.sunLength=f,R.directionalLength=d,R.pointLength=_,R.spotLength=m,R.rectAreaLength=y,R.hemiLength=M,R.numSunShadows=g,R.numDirectionalShadows=S,R.numPointShadows=b,R.numSpotShadows=v,R.numSpotMaps=T,n.version=fx++)}function l(c,h){let u=0,p=0,f=0,g=0,x=0,d=0,_=h.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let M=c[m];if(M.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(_),u++}else if(M.isDirectionalLight){let S=n.directional[p];S.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(_),p++}else if(M.isSpotLight){let S=n.spot[g];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(_),S.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(i),S.direction.transformDirection(_),g++}else if(M.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(_),o.identity(),r.copy(M.matrixWorld),r.premultiply(_),o.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(M.isPointLight){let S=n.point[f];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(_),f++}else if(M.isHemisphereLight){let S=n.hemi[d];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(_),d++}}}return{setup:a,setupView:l,state:n}}function Ff(s){let t=new mx(s),e=[],n=[],i=[];function r(u){h.camera=u,e.length=0,n.length=0,i.length=0}function o(u){u.isLightProbeGrid?i.push(u):e.push(u)}function a(u){n.push(u)}function l(){t.setup(e),i.sort((u,p)=>u.priority-p.priority||u.id-p.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function gx(s){let t=new WeakMap;function e(i,r=0){let o=t.get(i),a;return o===void 0?(a=new Ff(s),t.set(i,[a])):r>=o.length?(a=new Ff(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var _x=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xx=`uniform sampler2D shadow_pass;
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
}`,vx=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],yx=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Of=new ve,Fo=new N,Xh=new N;function Mx(s,t,e){let n=new Ki,i=new ot,r=new ot,o=new Re,a=new ja,l=new Qa,c={},h=e.maxTextureSize,u={[Si]:gn,[gn]:Si,[Ie]:Ie},p=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:_x,fragmentShader:xx}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let g=new Se;g.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new K(g,p),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wo;let _=this.type;this.render=function(b,v,T){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||b.length===0)return;this.type===wd&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wo);let C=s.getRenderTarget(),R=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),G=s.state;G.setBlending(bs),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let F=_!==this.type;F&&v.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(H=>H.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,H=b.length;V<H;V++){let O=b[V],k=O.shadow;if(k===void 0){$t("WebGLShadowMap:",O,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let J=k.getFrameExtents();i.multiply(J),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/J.x),i.x=r.x*J.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/J.y),i.y=r.y*J.y,k.mapSize.y=r.y));let W=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=W,k.map===null||F===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===yr){if(O.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Cn(i.x,i.y,{format:ss,type:Hn,minFilter:En,magFilter:En,generateMipmaps:!1}),k.map.texture.name=O.name+".shadowMap",k.map.depthTexture=new Ui(i.x,i.y,Dn),k.map.depthTexture.name=O.name+".shadowMapDepth",k.map.depthTexture.format=xi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=He,k.map.depthTexture.magFilter=He}else O.isPointLight?(k.map=new Bo(i.x),k.map.depthTexture=new oo(i.x,ci)):(k.map=new Cn(i.x,i.y),k.map.depthTexture=new Ui(i.x,i.y,ci)),k.map.depthTexture.name=O.name+".shadowMap",k.map.depthTexture.format=xi,this.type===wo?(k.map.depthTexture.compareFunction=W?Ph:Ch,k.map.depthTexture.minFilter=En,k.map.depthTexture.magFilter=En):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=He,k.map.depthTexture.magFilter=He);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);let nt=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();O.isPointLight!==!0&&k.updateMatrices(O,T);let ht=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:T.layers;for(let vt=0;vt<nt;vt++){let Jt=k.getCamera(vt);if(O.isPointLight){let j=k.camera,xt=k.matrix,Ct=O.distance||j.far;Ct!==j.far&&(j.far=Ct,j.updateProjectionMatrix()),Fo.setFromMatrixPosition(O.matrixWorld),j.position.copy(Fo),Xh.copy(j.position),Xh.add(vx[vt]),j.up.copy(yx[vt]),j.lookAt(Xh),j.updateMatrixWorld(),xt.makeTranslation(-Fo.x,-Fo.y,-Fo.z),Of.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Of,j.coordinateSystem,j.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,vt),s.clear();else{vt===0&&(s.setRenderTarget(k.map),s.clear());let j=k.getViewport(vt);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),G.viewport(o)}n=k.getFrustum(vt),M(v,T,Jt,O,ht,this.type)}k.isPointLightShadow!==!0&&this.type===yr&&m(k,T),k.needsUpdate=!1}_=this.type,d.needsUpdate=!1,s.setRenderTarget(C,R,U)};function m(b,v){let T=t.update(x);p.defines.VSM_SAMPLES!==b.blurSamples&&(p.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Cn(i.x,i.y,{format:ss,type:Hn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),p.uniforms.shadow_pass.value=b.map.depthTexture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(v,null,T,p,x,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(v,null,T,f,x,null)}function y(b,v,T,C){let R=null,U=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(U!==void 0)R=U;else if(R=T.isPointLight===!0?l:a,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let G=R.uuid,F=v.uuid,V=c[G];V===void 0&&(V={},c[G]=V);let H=V[F];H===void 0&&(H=R.clone(),V[F]=H,v.addEventListener("dispose",S)),R=H}if(R.visible=v.visible,R.wireframe=v.wireframe,C===yr?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:u[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let G=s.properties.get(R);G.light=T}return R}function M(b,v,T,C,R,U){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&U===yr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let V=t.update(b),H=b.material;if(Array.isArray(H)){let O=V.groups;for(let k=0,J=O.length;k<J;k++){let W=O[k],nt=H[W.materialIndex];if(nt&&nt.visible){let ht=y(b,nt,C,U);b.onBeforeShadow(s,b,v,T,V,ht,W),s.renderBufferDirect(T,null,V,ht,b,W),b.onAfterShadow(s,b,v,T,V,ht,W)}}}else if(H.visible){let O=y(b,H,C,U);b.onBeforeShadow(s,b,v,T,V,O,null),s.renderBufferDirect(T,null,V,O,b,null),b.onAfterShadow(s,b,v,T,V,O,null)}}let F=b.children;for(let V=0,H=F.length;V<H;V++)M(F[V],v,T,C,R,U)}function S(b){b.target.removeEventListener("dispose",S);for(let T in c){let C=c[T],R=b.target.uuid;R in C&&(C[R].dispose(),delete C[R])}}}function Sx(s,t){function e(){let L=!1,Q=new Re,lt=null,dt=new Re(0,0,0,0);return{setMask:function(wt){lt!==wt&&!L&&(s.colorMask(wt,wt,wt,wt),lt=wt)},setLocked:function(wt){L=wt},setClear:function(wt,At,Kt,ct,se){se===!0&&(wt*=ct,At*=ct,Kt*=ct),Q.set(wt,At,Kt,ct),dt.equals(Q)===!1&&(s.clearColor(wt,At,Kt,ct),dt.copy(Q))},reset:function(){L=!1,lt=null,dt.set(-1,0,0,0)}}}function n(){let L=!1,Q=!1,lt=null,dt=null,wt=null;return{setReversed:function(At){if(Q!==At){let Kt=t.get("EXT_clip_control");At?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),Q=At;let ct=wt;wt=null,this.setClear(ct)}},getReversed:function(){return Q},setTest:function(At){At?Tt(s.DEPTH_TEST):Ot(s.DEPTH_TEST)},setMask:function(At){lt!==At&&!L&&(s.depthMask(At),lt=At)},setFunc:function(At){if(Q&&(At=rf[At]),dt!==At){switch(At){case Ca:s.depthFunc(s.NEVER);break;case Pa:s.depthFunc(s.ALWAYS);break;case Ia:s.depthFunc(s.LESS);break;case tr:s.depthFunc(s.LEQUAL);break;case La:s.depthFunc(s.EQUAL);break;case Da:s.depthFunc(s.GEQUAL);break;case Na:s.depthFunc(s.GREATER);break;case Ua:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}dt=At}},setLocked:function(At){L=At},setClear:function(At){wt!==At&&(wt=At,Q&&(At=1-At),s.clearDepth(At))},reset:function(){L=!1,lt=null,dt=null,wt=null,Q=!1}}}function i(){let L=!1,Q=null,lt=null,dt=null,wt=null,At=null,Kt=null,ct=null,se=null;return{setTest:function(Bt){L||(Bt?Tt(s.STENCIL_TEST):Ot(s.STENCIL_TEST))},setMask:function(Bt){Q!==Bt&&!L&&(s.stencilMask(Bt),Q=Bt)},setFunc:function(Bt,Et,ae){(lt!==Bt||dt!==Et||wt!==ae)&&(s.stencilFunc(Bt,Et,ae),lt=Bt,dt=Et,wt=ae)},setOp:function(Bt,Et,ae){(At!==Bt||Kt!==Et||ct!==ae)&&(s.stencilOp(Bt,Et,ae),At=Bt,Kt=Et,ct=ae)},setLocked:function(Bt){L=Bt},setClear:function(Bt){se!==Bt&&(s.clearStencil(Bt),se=Bt)},reset:function(){L=!1,Q=null,lt=null,dt=null,wt=null,At=null,Kt=null,ct=null,se=null}}}let r=new e,o=new n,a=new i,l={},c=new WeakMap,h={},u={},p={},f=new WeakMap,g=[],x=null,d=!1,_=null,m=null,y=null,M=null,S=null,b=null,v=null,T=new Ht(0,0,0),C=0,R=!1,U=null,G=null,F=null,V=null,H=null,O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,J=0,W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),k=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),k=J>=2);let nt=null,ht={},vt=s.getParameter(s.SCISSOR_BOX),Jt=s.getParameter(s.VIEWPORT),j=new Re().fromArray(vt),xt=new Re().fromArray(Jt);function Ct(L,Q,lt,dt){let wt=new Uint8Array(4),At=s.createTexture();s.bindTexture(L,At),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Kt=0;Kt<lt;Kt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,dt,0,s.RGBA,s.UNSIGNED_BYTE,wt):s.texImage2D(Q+Kt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,wt);return At}let kt={};kt[s.TEXTURE_2D]=Ct(s.TEXTURE_2D,s.TEXTURE_2D,1),kt[s.TEXTURE_CUBE_MAP]=Ct(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[s.TEXTURE_2D_ARRAY]=Ct(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),kt[s.TEXTURE_3D]=Ct(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Tt(s.DEPTH_TEST),o.setFunc(tr),bt(!1),ne(hh),Tt(s.CULL_FACE),ft(bs);function Tt(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function Ot(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function Le(L,Q){return L===s.FRAMEBUFFER?p[s.DRAW_FRAMEBUFFER]===Q&&p[s.READ_FRAMEBUFFER]===Q?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Q),p[s.DRAW_FRAMEBUFFER]=Q,p[s.READ_FRAMEBUFFER]=Q,!0):p[L]===Q?!1:(s.bindFramebuffer(L,Q),p[L]=Q,!0)}function Yt(L){return L===s.FRAMEBUFFER&&(L=s.DRAW_FRAMEBUFFER),p[L]||null}function he(L,Q){let lt=g,dt=!1;if(L){lt=f.get(Q),lt===void 0&&(lt=[],f.set(Q,lt));let wt=L.textures;if(lt.length!==wt.length||lt[0]!==s.COLOR_ATTACHMENT0){for(let At=0,Kt=wt.length;At<Kt;At++)lt[At]=s.COLOR_ATTACHMENT0+At;lt.length=wt.length,dt=!0}}else lt[0]!==s.BACK&&(lt[0]=s.BACK,dt=!0);dt&&s.drawBuffers(lt)}function ye(L){return x!==L?(s.useProgram(L),x=L,!0):!1}let rt={[Ts]:s.FUNC_ADD,[Ed]:s.FUNC_SUBTRACT,[Rd]:s.FUNC_REVERSE_SUBTRACT};rt[Cd]=s.MIN,rt[Pd]=s.MAX;let gt={[Id]:s.ZERO,[Ld]:s.ONE,[Dd]:s.SRC_COLOR,[fh]:s.SRC_ALPHA,[kd]:s.SRC_ALPHA_SATURATE,[Od]:s.DST_COLOR,[Ud]:s.DST_ALPHA,[Nd]:s.ONE_MINUS_SRC_COLOR,[ph]:s.ONE_MINUS_SRC_ALPHA,[Bd]:s.ONE_MINUS_DST_COLOR,[Fd]:s.ONE_MINUS_DST_ALPHA,[zd]:s.CONSTANT_COLOR,[Gd]:s.ONE_MINUS_CONSTANT_COLOR,[Vd]:s.CONSTANT_ALPHA,[Hd]:s.ONE_MINUS_CONSTANT_ALPHA};function ft(L,Q,lt,dt,wt,At,Kt,ct,se,Bt){if(L===bs){d===!0&&(Ot(s.BLEND),d=!1);return}if(d===!1&&(Tt(s.BLEND),d=!0),L!==Ad){if(L!==_||Bt!==R){if((m!==Ts||S!==Ts)&&(s.blendEquation(s.FUNC_ADD),m=Ts,S=Ts),Bt)switch(L){case Mr:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ns:s.blendFunc(s.ONE,s.ONE);break;case uh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case dh:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Wt("WebGLState: Invalid blending: ",L);break}else switch(L){case Mr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ns:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case uh:Wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case dh:Wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Wt("WebGLState: Invalid blending: ",L);break}y=null,M=null,b=null,v=null,T.set(0,0,0),C=0,_=L,R=Bt}return}wt=wt||Q,At=At||lt,Kt=Kt||dt,(Q!==m||wt!==S)&&(s.blendEquationSeparate(rt[Q],rt[wt]),m=Q,S=wt),(lt!==y||dt!==M||At!==b||Kt!==v)&&(s.blendFuncSeparate(gt[lt],gt[dt],gt[At],gt[Kt]),y=lt,M=dt,b=At,v=Kt),(ct.equals(T)===!1||se!==C)&&(s.blendColor(ct.r,ct.g,ct.b,se),T.copy(ct),C=se),_=L,R=!1}function It(L,Q){L.side===Ie?Ot(s.CULL_FACE):Tt(s.CULL_FACE);let lt=L.side===gn;Q&&(lt=!lt),bt(lt),L.blending===Mr&&L.transparent===!1?ft(bs):ft(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let dt=L.stencilWrite;a.setTest(dt),dt&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ue(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?Tt(s.SAMPLE_ALPHA_TO_COVERAGE):Ot(s.SAMPLE_ALPHA_TO_COVERAGE)}function bt(L){U!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),U=L)}function ne(L){L!==bd?(Tt(s.CULL_FACE),L!==G&&(L===hh?s.cullFace(s.BACK):L===Td?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Ot(s.CULL_FACE),G=L}function zt(L){L!==F&&(k&&s.lineWidth(L),F=L)}function ue(L,Q,lt){L?(Tt(s.POLYGON_OFFSET_FILL),(V!==Q||H!==lt)&&(V=Q,H=lt,o.getReversed()&&(Q=-Q,lt=-lt),s.polygonOffset(Q,lt))):Ot(s.POLYGON_OFFSET_FILL)}function ge(L){L?Tt(s.SCISSOR_TEST):Ot(s.SCISSOR_TEST)}function be(L){L===void 0&&(L=s.TEXTURE0+O-1),nt!==L&&(s.activeTexture(L),nt=L)}function z(L,Q,lt){lt===void 0&&(nt===null?lt=s.TEXTURE0+O-1:lt=nt);let dt=ht[lt];dt===void 0&&(dt={type:void 0,texture:void 0},ht[lt]=dt),(dt.type!==L||dt.texture!==Q)&&(nt!==lt&&(s.activeTexture(lt),nt=lt),s.bindTexture(L,Q||kt[L]),dt.type=L,dt.texture=Q)}function je(){let L=ht[nt];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function de(){try{s.compressedTexImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function De(){try{s.compressedTexImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function pt(){try{s.texSubImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function Xe(){try{s.texSubImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function Zt(){try{s.compressedTexSubImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function Qt(){try{s.compressedTexSubImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function P(){try{s.texStorage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function w(){try{s.texStorage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function q(){try{s.texImage2D(...arguments)}catch(L){Wt("WebGLState:",L)}}function at(){try{s.texImage3D(...arguments)}catch(L){Wt("WebGLState:",L)}}function st(L){return u[L]!==void 0?u[L]:s.getParameter(L)}function mt(L,Q){u[L]!==Q&&(s.pixelStorei(L,Q),u[L]=Q)}function yt(L){j.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),j.copy(L))}function tt(L){xt.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),xt.copy(L))}function et(L,Q){let lt=c.get(Q);lt===void 0&&(lt=new WeakMap,c.set(Q,lt));let dt=lt.get(L);dt===void 0&&(dt=s.getUniformBlockIndex(Q,L.name),s.uniformBlockBinding(Q,dt,dt),lt.set(L,dt))}function _t(L,Q,lt){let wt=c.get(Q).get(L);l[wt]!==lt&&(s.bindBufferBase(s.UNIFORM_BUFFER,wt,lt),l[wt]=lt)}function Lt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},nt=null,ht={},p={},l={},f=new WeakMap,g=[],x=null,d=!1,_=null,m=null,y=null,M=null,S=null,b=null,v=null,T=new Ht(0,0,0),C=0,R=!1,U=null,G=null,F=null,V=null,H=null,j.set(0,0,s.canvas.width,s.canvas.height),xt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Tt,disable:Ot,bindFramebuffer:Le,getBoundFramebuffer:Yt,drawBuffers:he,useProgram:ye,setBlending:ft,setMaterial:It,setFlipSided:bt,setCullFace:ne,setLineWidth:zt,setPolygonOffset:ue,setScissorTest:ge,activeTexture:be,bindTexture:z,unbindTexture:je,compressedTexImage2D:de,compressedTexImage3D:De,texImage2D:q,texImage3D:at,pixelStorei:mt,getParameter:st,updateUBOMapping:et,uniformBlockBinding:_t,texStorage2D:P,texStorage3D:w,texSubImage2D:pt,texSubImage3D:Xe,compressedTexSubImage2D:Zt,compressedTexSubImage3D:Qt,scissor:yt,viewport:tt,reset:Lt}}function bx(s,t,e,n,i,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap,u=new Set,p,f=new WeakMap,g=new Set,x=new FinalizationRegistry(P=>g.delete(P)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,w){return d?new OffscreenCanvas(P,w):Zr("canvas")}function m(P,w,q){let at=1,st=Qt(P);if((st.width>q||st.height>q)&&(at=q/Math.max(st.width,st.height)),at<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let mt=Math.floor(at*st.width),yt=Math.floor(at*st.height);p===void 0&&(p=_(mt,yt));let tt=w?_(mt,yt):p;return tt.width=mt,tt.height=yt,tt.getContext("2d").drawImage(P,0,0,mt,yt),$t("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+mt+"x"+yt+")."),tt}else return"data"in P&&$t("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),P;return P}function y(P){return P.type===Dn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){s.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(P,w,q,at,st,mt=!1){if(P!==null){if(s[P]!==void 0)return s[P];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let yt;at&&(yt=t.get("EXT_texture_norm16"),yt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=w;if(w===s.RED&&(q===s.FLOAT&&(tt=s.R32F),q===s.HALF_FLOAT&&(tt=s.R16F),q===s.UNSIGNED_BYTE&&(tt=s.R8),q===s.UNSIGNED_SHORT&&yt&&(tt=yt.R16_EXT),q===s.SHORT&&yt&&(tt=yt.R16_SNORM_EXT)),w===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(tt=s.R8UI),q===s.UNSIGNED_SHORT&&(tt=s.R16UI),q===s.UNSIGNED_INT&&(tt=s.R32UI),q===s.BYTE&&(tt=s.R8I),q===s.SHORT&&(tt=s.R16I),q===s.INT&&(tt=s.R32I)),w===s.RG&&(q===s.FLOAT&&(tt=s.RG32F),q===s.HALF_FLOAT&&(tt=s.RG16F),q===s.UNSIGNED_BYTE&&(tt=s.RG8),q===s.UNSIGNED_SHORT&&yt&&(tt=yt.RG16_EXT),q===s.SHORT&&yt&&(tt=yt.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(tt=s.RG8UI),q===s.UNSIGNED_SHORT&&(tt=s.RG16UI),q===s.UNSIGNED_INT&&(tt=s.RG32UI),q===s.BYTE&&(tt=s.RG8I),q===s.SHORT&&(tt=s.RG16I),q===s.INT&&(tt=s.RG32I)),w===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(tt=s.RGB8UI),q===s.UNSIGNED_SHORT&&(tt=s.RGB16UI),q===s.UNSIGNED_INT&&(tt=s.RGB32UI),q===s.BYTE&&(tt=s.RGB8I),q===s.SHORT&&(tt=s.RGB16I),q===s.INT&&(tt=s.RGB32I)),w===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(tt=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(tt=s.RGBA16UI),q===s.UNSIGNED_INT&&(tt=s.RGBA32UI),q===s.BYTE&&(tt=s.RGBA8I),q===s.SHORT&&(tt=s.RGBA16I),q===s.INT&&(tt=s.RGBA32I)),w===s.RGB&&(q===s.UNSIGNED_SHORT&&yt&&(tt=yt.RGB16_EXT),q===s.SHORT&&yt&&(tt=yt.RGB16_SNORM_EXT),q===s.UNSIGNED_INT_5_9_9_9_REV&&(tt=s.RGB9_E5),q===s.UNSIGNED_INT_10F_11F_11F_REV&&(tt=s.R11F_G11F_B10F)),w===s.RGBA){let et=mt?Yr:xe.getTransfer(st);q===s.FLOAT&&(tt=s.RGBA32F),q===s.HALF_FLOAT&&(tt=s.RGBA16F),q===s.UNSIGNED_BYTE&&(tt=et===Ae?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT&&yt&&(tt=yt.RGBA16_EXT),q===s.SHORT&&yt&&(tt=yt.RGBA16_SNORM_EXT),q===s.UNSIGNED_SHORT_4_4_4_4&&(tt=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(tt=s.RGB5_A1)}return(tt===s.R16F||tt===s.R32F||tt===s.RG16F||tt===s.RG32F||tt===s.RGBA16F||tt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function v(P,w){let q;return P?w===null||w===ci||w===ws?q=s.DEPTH24_STENCIL8:w===Dn?q=s.DEPTH32F_STENCIL8:w===Sr&&(q=s.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ci||w===ws?q=s.DEPTH_COMPONENT24:w===Dn?q=s.DEPTH_COMPONENT32F:w===Sr&&(q=s.DEPTH_COMPONENT16),q}function T(P,w){return y(P)===!0||P.isFramebufferTexture&&P.minFilter!==He&&P.minFilter!==En?Math.log2(Math.max(w.width,w.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?w.mipmaps.length:1}function C(P){let w=new WeakRef(P);n.get(P).__ref=w,g.add(w),x.register(P,w,w)}function R(P){let w=n.get(P).__ref;w!==void 0&&(g.delete(w),x.unregister(w))}function U(P){F(P.target)}function G(P){V(P.target)}function F(P){P.removeEventListener("dispose",U),R(P),O(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&u.delete(P)}function V(P){P.removeEventListener("dispose",G),R(P),J(P)}function H(){for(let P of g){let w=P.deref();w!==void 0&&(w.isRenderTarget===!0?V(w):F(w))}g.clear(),u.clear()}function O(P){let w=n.get(P);if(w.__webglInit===void 0)return;let q=P.source,at=f.get(q);if(at){let st=at[w.__cacheKey];st.usedTimes--,st.usedTimes===0&&k(P),Object.keys(at).length===0&&f.delete(q)}n.remove(P)}function k(P){let w=n.get(P);s.deleteTexture(w.__webglTexture);let q=P.source,at=f.get(q);delete at[w.__cacheKey],o.memory.textures--}function J(P){let w=n.get(P);w.__depthDisposeCallback&&w.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&F(q),P.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(w.__webglFramebuffer[st]))for(let mt=0;mt<w.__webglFramebuffer[st].length;mt++)s.deleteFramebuffer(w.__webglFramebuffer[st][mt]);else s.deleteFramebuffer(w.__webglFramebuffer[st]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[st])}else{if(Array.isArray(w.__webglFramebuffer))for(let st=0;st<w.__webglFramebuffer.length;st++)s.deleteFramebuffer(w.__webglFramebuffer[st]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let st=0;st<w.__webglColorRenderbuffer.length;st++)w.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[st]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let at=P.textures;for(let st=0,mt=at.length;st<mt;st++){let yt=n.get(at[st]);yt.__webglTexture&&(s.deleteTexture(yt.__webglTexture),o.memory.textures--),n.remove(at[st])}n.remove(P)}let W=0;function nt(){W=0}function ht(){return W}function vt(P){W=P}function Jt(){let P=W;return P>=i.maxTextures&&$t("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+i.maxTextures),W+=1,P}function j(P){let w=[];return w.push(P.wrapS),w.push(P.wrapT),w.push(P.wrapR||0),w.push(P.magFilter),w.push(P.minFilter),w.push(P.anisotropy),w.push(P.internalFormat),w.push(P.format),w.push(P.type),w.push(P.generateMipmaps),w.push(P.mipmapsAutoUpdate),w.push(P.premultiplyAlpha),w.push(P.flipY),w.push(P.unpackAlignment),w.push(P.colorSpace),w.join()}function xt(P,w){let q=n.get(P);if(P.isVideoTexture&&Xe(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let at=P.image;if(at===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{ft(q,P,w);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+w)}function Ct(P,w){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){ft(q,P,w);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+w)}function kt(P,w){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){ft(q,P,w);return}e.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+w)}function Tt(P,w){let q=n.get(P);if(P.version>0&&q.__version!==P.version){It(q,P,w);return}e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+w)}let Ot={[er]:s.REPEAT,[gi]:s.CLAMP_TO_EDGE,[Fa]:s.MIRRORED_REPEAT},Le={[He]:s.NEAREST,[fl]:s.NEAREST_MIPMAP_NEAREST,[Sh]:s.NEAREST_MIPMAP_LINEAR,[En]:s.LINEAR,[qd]:s.LINEAR_MIPMAP_NEAREST,[Bi]:s.LINEAR_MIPMAP_LINEAR},Yt={[Jd]:s.NEVER,[Ih]:s.ALWAYS,[Kd]:s.LESS,[Ch]:s.LEQUAL,[jd]:s.EQUAL,[Ph]:s.GEQUAL,[Qd]:s.GREATER,[tf]:s.NOTEQUAL};function he(P,w){let q=w.magFilter,at=w.minFilter;if(w.type===Dn&&w.format!==xi&&w.format!==Ti&&t.has("OES_texture_float_linear")===!1&&((q!==He||at!==He&&at!==fl)&&$n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=He,at=at!==He&&at!==En&&w.mipmaps.length>0?fl:He),s.texParameteri(P,s.TEXTURE_WRAP_S,Ot[w.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,Ot[w.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,Ot[w.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Le[q]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Le[at]),w.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,Yt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===He||w.minFilter!==Sh&&w.minFilter!==Bi||w.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,i.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ye(P,w){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,w.addEventListener("dispose",U),C(w));let at=w.source,st=f.get(at);st===void 0&&(st={},f.set(at,st));let mt=j(w);if(mt!==P.__cacheKey){st[mt]===void 0&&(st[mt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,q=!0),st[mt].usedTimes++;let yt=st[P.__cacheKey];yt!==void 0&&(st[P.__cacheKey].usedTimes--,yt.usedTimes===0&&k(w)),P.__cacheKey=mt,P.__webglTexture=st[mt].texture}return q}function rt(P,w,q){return Math.floor(Math.floor(P/q)/w)}function gt(P,w,q,at){let mt=P.updateRanges;if(mt.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,q,at,w.data);else{mt.sort((Lt,L)=>Lt.start-L.start);let yt=0;for(let Lt=1;Lt<mt.length;Lt++){let L=mt[yt],Q=mt[Lt],lt=L.start+L.count,dt=rt(Q.start,w.width,4),wt=rt(L.start,w.width,4);Q.start<=lt+1&&dt===wt&&rt(Q.start+Q.count-1,w.width,4)===dt?L.count=Math.max(L.count,Q.start+Q.count-L.start):(++yt,mt[yt]=Q)}mt.length=yt+1;let tt=e.getParameter(s.UNPACK_ROW_LENGTH),et=e.getParameter(s.UNPACK_SKIP_PIXELS),_t=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let Lt=0,L=mt.length;Lt<L;Lt++){let Q=mt[Lt],lt=Math.floor(Q.start/4),dt=Math.ceil(Q.count/4),wt=lt%w.width,At=Math.floor(lt/w.width),Kt=dt,ct=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(s.UNPACK_SKIP_ROWS,At),e.texSubImage2D(s.TEXTURE_2D,0,wt,At,Kt,ct,q,at,w.data)}P.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,tt),e.pixelStorei(s.UNPACK_SKIP_PIXELS,et),e.pixelStorei(s.UNPACK_SKIP_ROWS,_t)}}function ft(P,w,q){let at=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(at=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(at=s.TEXTURE_3D);let st=ye(P,w),mt=w.source;e.bindTexture(at,P.__webglTexture,s.TEXTURE0+q);let yt=n.get(mt);if(mt.version!==yt.__version||st===!0){if(e.activeTexture(s.TEXTURE0+q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ct=xe.getPrimaries(xe.workingColorSpace),se=w.colorSpace===ki?null:xe.getPrimaries(w.colorSpace),Bt=w.colorSpace===ki||ct===se?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Bt)}e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let et=m(w.image,!1,i.maxTextureSize);et=Zt(w,et);let _t=r.convert(w.format,w.colorSpace),Lt=r.convert(w.type),L=b(w.internalFormat,_t,Lt,w.normalized,w.colorSpace,w.isVideoTexture);he(at,w);let Q,lt=w.mipmaps,dt=w.isVideoTexture!==!0,wt=yt.__version===void 0||st===!0,At=mt.dataReady,Kt=T(w,et);if(w.isDepthTexture)L=v(w.format===Ti,w.type),wt&&(dt?e.texStorage2D(s.TEXTURE_2D,1,L,et.width,et.height):e.texImage2D(s.TEXTURE_2D,0,L,et.width,et.height,0,_t,Lt,null));else if(w.isDataTexture)if(lt.length>0){dt&&wt&&e.texStorage2D(s.TEXTURE_2D,Kt,L,lt[0].width,lt[0].height);for(let ct=0,se=lt.length;ct<se;ct++)Q=lt[ct],dt?At&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,Q.width,Q.height,_t,Lt,Q.data):e.texImage2D(s.TEXTURE_2D,ct,L,Q.width,Q.height,0,_t,Lt,Q.data);w.generateMipmaps=!1}else dt?(wt&&e.texStorage2D(s.TEXTURE_2D,Kt,L,et.width,et.height),At&&gt(w,et,_t,Lt)):e.texImage2D(s.TEXTURE_2D,0,L,et.width,et.height,0,_t,Lt,et.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){dt&&wt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Kt,L,lt[0].width,lt[0].height,et.depth);for(let ct=0,se=lt.length;ct<se;ct++)if(Q=lt[ct],w.format!==hi)if(_t!==null)if(dt){if(At)if(w.layerUpdates.size>0){let Bt=Bh(Q.width,Q.height,w.format,w.type);for(let Et of w.layerUpdates){let ae=Q.data.subarray(Et*Bt/Q.data.BYTES_PER_ELEMENT,(Et+1)*Bt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,Et,Q.width,Q.height,1,_t,ae)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,Q.width,Q.height,et.depth,_t,Q.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ct,L,Q.width,Q.height,et.depth,0,Q.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?At&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,ct,0,0,0,Q.width,Q.height,et.depth,_t,Lt,Q.data):e.texImage3D(s.TEXTURE_2D_ARRAY,ct,L,Q.width,Q.height,et.depth,0,_t,Lt,Q.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{dt&&wt&&e.texStorage2D(s.TEXTURE_2D,Kt,L,lt[0].width,lt[0].height);for(let ct=0,se=lt.length;ct<se;ct++)Q=lt[ct],w.format!==hi?_t!==null?dt?At&&e.compressedTexSubImage2D(s.TEXTURE_2D,ct,0,0,Q.width,Q.height,_t,Q.data):e.compressedTexImage2D(s.TEXTURE_2D,ct,L,Q.width,Q.height,0,Q.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?At&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,Q.width,Q.height,_t,Lt,Q.data):e.texImage2D(s.TEXTURE_2D,ct,L,Q.width,Q.height,0,_t,Lt,Q.data)}else if(w.isDataArrayTexture)if(dt){if(wt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Kt,L,et.width,et.height,et.depth),At)if(w.layerUpdates.size>0){let ct=Bh(et.width,et.height,w.format,w.type);for(let se of w.layerUpdates){let Bt=et.data.subarray(se*ct/et.data.BYTES_PER_ELEMENT,(se+1)*ct/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,se,et.width,et.height,1,_t,Lt,Bt)}w.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,_t,Lt,et.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,L,et.width,et.height,et.depth,0,_t,Lt,et.data);else if(w.isData3DTexture)dt?(wt&&e.texStorage3D(s.TEXTURE_3D,Kt,L,et.width,et.height,et.depth),At&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,_t,Lt,et.data)):e.texImage3D(s.TEXTURE_3D,0,L,et.width,et.height,et.depth,0,_t,Lt,et.data);else if(w.isFramebufferTexture){if(wt)if(dt)e.texStorage2D(s.TEXTURE_2D,Kt,L,et.width,et.height);else{let ct=et.width,se=et.height;for(let Bt=0;Bt<Kt;Bt++)e.texImage2D(s.TEXTURE_2D,Bt,L,ct,se,0,_t,Lt,null),ct>>=1,se>>=1}}else if(w.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let ct=s.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==ct){ct.appendChild(et),u.add(w),ct.onpaint=ae=>{let Qe=ae.changedElements;for(let ni of u)Qe.includes(ni.image)&&(ni.needsUpdate=!0)},ct.requestPaint();return}let se;try{se=ct.getElementImageDefaultSize(et)}catch(ae){if(ae.name!=="InvalidStateError")throw ae;ct.requestPaint();return}let Bt=Math.ceil(se.width),Et=Math.ceil(se.height);if(Bt===0||Et===0)return;(wt||P.__width!==Bt||P.__height!==Et)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Bt,Et,0,s.RGBA,s.UNSIGNED_BYTE,null),P.__width=Bt,P.__height=Et),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,et,{width:Bt,height:Et}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(lt.length>0){if(dt&&wt){let ct=Qt(lt[0]);e.texStorage2D(s.TEXTURE_2D,Kt,L,ct.width,ct.height)}for(let ct=0,se=lt.length;ct<se;ct++)Q=lt[ct],dt?At&&e.texSubImage2D(s.TEXTURE_2D,ct,0,0,_t,Lt,Q):e.texImage2D(s.TEXTURE_2D,ct,L,_t,Lt,Q);w.generateMipmaps=!1}else if(dt){if(wt){let ct=Qt(et);e.texStorage2D(s.TEXTURE_2D,Kt,L,ct.width,ct.height)}At&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t,Lt,et)}else e.texImage2D(s.TEXTURE_2D,0,L,_t,Lt,et);y(w)&&w.mipmapsAutoUpdate===!0&&M(at),yt.__version=mt.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function It(P,w,q){if(w.image.length!==6)return;let at=ye(P,w),st=w.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+q);let mt=n.get(st);if(st.version!==mt.__version||at===!0){e.activeTexture(s.TEXTURE0+q);let yt=xe.getPrimaries(xe.workingColorSpace),tt=w.colorSpace===ki?null:xe.getPrimaries(w.colorSpace),et=w.colorSpace===ki||yt===tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let _t=w.isCompressedTexture||w.image[0].isCompressedTexture,Lt=w.image[0]&&w.image[0].isDataTexture,L=[];for(let Et=0;Et<6;Et++)!_t&&!Lt?L[Et]=m(w.image[Et],!0,i.maxCubemapSize):L[Et]=Lt?w.image[Et].image:w.image[Et],L[Et]=Zt(w,L[Et]);let Q=L[0],lt=r.convert(w.format,w.colorSpace),dt=r.convert(w.type),wt=b(w.internalFormat,lt,dt,w.normalized,w.colorSpace),At=w.isVideoTexture!==!0,Kt=mt.__version===void 0||at===!0,ct=st.dataReady,se=T(w,Q);he(s.TEXTURE_CUBE_MAP,w);let Bt;if(w.isDepthTexture){if(wt=v(w.format===Ti,w.type),Kt)if(At)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,wt,Q.width,Q.height);else for(let Et=0;Et<6;Et++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,wt,Q.width,Q.height,0,lt,dt,null)}else if(_t){At&&Kt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,se,wt,Q.width,Q.height);for(let Et=0;Et<6;Et++){Bt=L[Et].mipmaps;for(let ae=0;ae<Bt.length;ae++){let Qe=Bt[ae];w.format!==hi?lt!==null?At?ct&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ae,0,0,Qe.width,Qe.height,lt,Qe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ae,wt,Qe.width,Qe.height,0,Qe.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ae,0,0,Qe.width,Qe.height,lt,dt,Qe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ae,wt,Qe.width,Qe.height,0,lt,dt,Qe.data)}}}else{if(Bt=w.mipmaps,At&&Kt){Bt.length>0&&se++;let Et=Qt(L[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,se,wt,Et.width,Et.height)}for(let Et=0;Et<6;Et++)if(Lt){At?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,L[Et].width,L[Et].height,lt,dt,L[Et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,wt,L[Et].width,L[Et].height,0,lt,dt,L[Et].data);for(let ae=0;ae<Bt.length;ae++){let ni=Bt[ae].image[Et].image;At?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ae+1,0,0,ni.width,ni.height,lt,dt,ni.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ae+1,wt,ni.width,ni.height,0,lt,dt,ni.data)}}else{At?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,0,0,lt,dt,L[Et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0,wt,lt,dt,L[Et]);for(let ae=0;ae<Bt.length;ae++){let Qe=Bt[ae];At?ct&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ae+1,0,0,lt,dt,Qe.image[Et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,ae+1,wt,lt,dt,Qe.image[Et])}}}y(w)&&w.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),mt.__version=st.version,w.onUpdate&&w.onUpdate(w)}P.__version=w.version}function bt(P,w,q,at,st,mt){let yt=r.convert(q.format,q.colorSpace),tt=r.convert(q.type),et=b(q.internalFormat,yt,tt,q.normalized,q.colorSpace),_t=n.get(w),Lt=n.get(q);if(Lt.__renderTarget=w,!_t.__hasExternalTextures){let L=Math.max(1,w.width>>mt),Q=Math.max(1,w.height>>mt);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,mt,et,L,Q,w.depth,0,yt,tt,null):e.texImage2D(st,mt,et,L,Q,0,yt,tt,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),pt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,at,st,Lt.__webglTexture,0,De(w)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,at,st,Lt.__webglTexture,mt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ne(P,w,q){if(s.bindRenderbuffer(s.RENDERBUFFER,P),w.depthBuffer){let at=w.depthTexture,st=at&&at.isDepthTexture?at.type:null,mt=v(w.stencilBuffer,st),yt=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;pt(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,De(w),mt,w.width,w.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,De(w),mt,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,mt,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,P)}else{let at=w.textures;for(let st=0;st<at.length;st++){let mt=at[st],yt=r.convert(mt.format,mt.colorSpace),tt=r.convert(mt.type),et=b(mt.internalFormat,yt,tt,mt.normalized,mt.colorSpace);pt(w)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,De(w),et,w.width,w.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,De(w),et,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,et,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function zt(P,w,q){let at=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(w.depthTexture);st.__renderTarget=w;let mt=at?w.depthTexture.image[0]:w.depthTexture.image;(!st.__webglTexture||mt.width!==w.width||mt.height!==w.height)&&(mt.width=w.width,mt.height=w.height,w.depthTexture.needsUpdate=!0),at?Tt(w.depthTexture,0):xt(w.depthTexture,0);let yt=st.__webglTexture,tt=De(w),et=at?s.TEXTURE_CUBE_MAP_POSITIVE_X+q:s.TEXTURE_2D,_t=w.depthTexture.format===Ti?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===xi)pt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_t,et,yt,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,_t,et,yt,0);else if(w.depthTexture.format===Ti)pt(w)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,_t,et,yt,0,tt):s.framebufferTexture2D(s.FRAMEBUFFER,_t,et,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ue(P){let w=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==P.depthTexture){let at=P.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),at){let st=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,at.removeEventListener("dispose",st)};at.addEventListener("dispose",st),w.__depthDisposeCallback=st}w.__boundDepthTexture=at}if(P.depthTexture&&!w.__autoAllocateDepthBuffer)if(q)for(let at=0;at<6;at++)zt(w.__webglFramebuffer[at],P,at);else P.texture.mipmaps.length>0?zt(w.__webglFramebuffer[0],P,0):zt(w.__webglFramebuffer,P,0);else if(q){w.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[at]),w.__webglDepthbuffer[at]===void 0)w.__webglDepthbuffer[at]=s.createRenderbuffer(),ne(w.__webglDepthbuffer[at],P,!1);else{let st=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=w.__webglDepthbuffer[at];s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,mt)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),ne(w.__webglDepthbuffer,P,!1);else{let st=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,mt=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,mt),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,mt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ge(P,w,q){let at=n.get(P);w!==void 0&&bt(at.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&ue(P)}function be(P){let w=P.texture,q=n.get(P),at=n.get(w);P.addEventListener("dispose",G),C(P);let st=P.textures,mt=P.isWebGLCubeRenderTarget===!0,yt=st.length>1;if(yt||(at.__webglTexture===void 0&&(at.__webglTexture=s.createTexture()),at.__version=w.version,o.memory.textures++),mt){q.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0){q.__webglFramebuffer[tt]=[];for(let et=0;et<w.mipmaps.length;et++)q.__webglFramebuffer[tt][et]=s.createFramebuffer()}else q.__webglFramebuffer[tt]=s.createFramebuffer()}else{if(w.mipmaps.length>0){q.__webglFramebuffer=[];for(let tt=0;tt<w.mipmaps.length;tt++)q.__webglFramebuffer[tt]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(yt)for(let tt=0,et=st.length;tt<et;tt++){let _t=n.get(st[tt]);_t.__webglTexture===void 0&&(_t.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&pt(P)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let tt=0;tt<st.length;tt++){let et=st[tt];q.__webglColorRenderbuffer[tt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[tt]);let _t=r.convert(et.format,et.colorSpace),Lt=r.convert(et.type),L=b(et.internalFormat,_t,Lt,et.normalized,et.colorSpace,P.isXRRenderTarget===!0),Q=De(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Q,L,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+tt,s.RENDERBUFFER,q.__webglColorRenderbuffer[tt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),ne(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(mt){e.bindTexture(s.TEXTURE_CUBE_MAP,at.__webglTexture),he(s.TEXTURE_CUBE_MAP,w);for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)bt(q.__webglFramebuffer[tt][et],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else bt(q.__webglFramebuffer[tt],P,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);y(w)?M(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let tt=0,et=st.length;tt<et;tt++){let _t=st[tt],Lt=n.get(_t),L=s.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(L=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(L,Lt.__webglTexture),he(L,_t),bt(q.__webglFramebuffer,P,_t,s.COLOR_ATTACHMENT0+tt,L,0),y(_t)&&M(L)}e.unbindTexture()}else{let tt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(tt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(tt,at.__webglTexture),he(tt,w),w.mipmaps.length>0)for(let et=0;et<w.mipmaps.length;et++)bt(q.__webglFramebuffer[et],P,w,s.COLOR_ATTACHMENT0,tt,et);else bt(q.__webglFramebuffer,P,w,s.COLOR_ATTACHMENT0,tt,0);y(w)?M(tt):w.mipmaps.length>0&&s.texParameteri(tt,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&ue(P)}function z(P){let w=P.textures;for(let q=0,at=w.length;q<at;q++){let st=w[q];if(y(st)&&st.mipmapsAutoUpdate===!0){let mt=S(P),yt=n.get(st).__webglTexture;e.bindTexture(mt,yt),M(mt),e.unbindTexture()}}}let je=[];function de(P){if(P.samples>0){if(pt(P)===!1){let w=P.textures,q=P.width,at=P.height,st=s.COLOR_BUFFER_BIT,mt=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=n.get(P),tt=w.length>1;if(tt)for(let _t=0;_t<w.length;_t++)e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let _t=0;_t<w.length;_t++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),tt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,yt.__webglColorRenderbuffer[_t]);let Lt=n.get(w[_t]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Lt,0)}s.blitFramebuffer(0,0,q,at,0,0,q,at,st,s.NEAREST),l===!0&&(je.length=0,je.push(s.COLOR_ATTACHMENT0+_t),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&je.push(mt),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,je))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),tt)for(let _t=0;_t<w.length;_t++){e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,yt.__webglColorRenderbuffer[_t]);let Lt=n.get(w[_t]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,Lt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let w=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function De(P){return Math.min(i.maxSamples,P.samples)}function pt(P){let w=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Xe(P){let w=o.render.frame;h.get(P)!==w&&(h.set(P,w),P.update())}function Zt(P,w){let q=P.colorSpace,at=P.format,st=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==qr&&q!==ki&&(xe.getTransfer(q)===Ae?(at!==hi||st!==Bn)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Wt("WebGLTextures: Unsupported texture color space:",q)),w}function Qt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Jt,this.resetTextureUnits=nt,this.getTextureUnits=ht,this.setTextureUnits=vt,this.setTexture2D=xt,this.setTexture2DArray=Ct,this.setTexture3D=kt,this.setTextureCube=Tt,this.rebindTextures=ge,this.setupRenderTarget=be,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=pt,this.dispose=H}function Tx(s,t){function e(n,i=ki){let r,o=xe.getTransfer(i);if(n===Bn)return s.UNSIGNED_BYTE;if(n===ml)return s.UNSIGNED_SHORT_4_4_4_4;if(n===gl)return s.UNSIGNED_SHORT_5_5_5_1;if(n===wh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ah)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===bh)return s.BYTE;if(n===Th)return s.SHORT;if(n===Sr)return s.UNSIGNED_SHORT;if(n===pl)return s.INT;if(n===ci)return s.UNSIGNED_INT;if(n===Dn)return s.FLOAT;if(n===Hn)return s.HALF_FLOAT;if(n===Eh)return s.ALPHA;if(n===Rh)return s.RGB;if(n===hi)return s.RGBA;if(n===xi)return s.DEPTH_COMPONENT;if(n===Ti)return s.DEPTH_STENCIL;if(n===_l)return s.RED;if(n===xl)return s.RED_INTEGER;if(n===ss)return s.RG;if(n===vl)return s.RG_INTEGER;if(n===yl)return s.RGBA_INTEGER;if(n===Co||n===Po||n===Io||n===Lo)if(o===Ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Lo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ml||n===Sl||n===bl||n===Tl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ml)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wl||n===Al||n===El||n===Rl||n===Cl||n===Do||n===Pl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wl||n===Al)return o===Ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===El)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Rl)return r.COMPRESSED_R11_EAC;if(n===Cl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Do)return r.COMPRESSED_RG11_EAC;if(n===Pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Il||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===kl||n===zl||n===Gl||n===Vl||n===Hl||n===Wl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Il)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ll)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Dl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ul)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Hl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Wl)return o===Ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xl||n===ql||n===Yl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xl)return o===Ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Yl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zl||n===$l||n===No||n===Jl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Zl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===No)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ws?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ax=`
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

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ao(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ln({vertexShader:wx,fragmentShader:Ax,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new K(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tu=class extends vi{constructor(t,e){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,g=null,x=typeof XRWebGLBinding<"u",d=new Qh,_={},m=e.getContextAttributes(),y=null,M=null,S=[],b=[],v=new ot,T=null,C=null,R=new en;R.viewport=new Re;let U=new en;U.viewport=new Re;let G=[R,U],F=new hl,V=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let xt=S[j];return xt===void 0&&(xt=new or,S[j]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(j){let xt=S[j];return xt===void 0&&(xt=new or,S[j]=xt),xt.getGripSpace()},this.getHand=function(j){let xt=S[j];return xt===void 0&&(xt=new or,S[j]=xt),xt.getHandSpace()};function O(j){let xt=b.indexOf(j.inputSource);if(xt===-1)return;let Ct=S[xt];Ct!==void 0&&(Ct.update(j.inputSource,j.frame,c||o),Ct.dispatchEvent({type:j.type,data:j.inputSource}))}function k(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",J);for(let j=0;j<S.length;j++){let xt=b[j];xt!==null&&(b[j]=null,S[j].disconnect(xt))}V=null,H=null,d.reset();for(let j in _)delete _[j];if(t.setRenderTarget(y),f=null,p=null,u=null,i=null,M=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(v.width,v.height,!1),C!==null){let j=C.camera;j.fov=C.fov,j.zoom=C.zoom,j.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(i,e)),u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(y=t.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",k),i.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ct=null,kt=null,Tt=null;m.depth&&(Tt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ct=m.stencil?Ti:xi,kt=m.stencil?ws:ci);let Ot={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(Ot),i.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),M=new Cn(p.textureWidth,p.textureHeight,{format:hi,type:Bn,depthTexture:new Ui(p.textureWidth,p.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Ct),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let Ct={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,Ct),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Cn(f.framebufferWidth,f.framebufferHeight,{format:hi,type:Bn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Jt.setContext(i),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function J(j){for(let xt=0;xt<j.removed.length;xt++){let Ct=j.removed[xt],kt=b.indexOf(Ct);kt>=0&&(b[kt]=null,S[kt].disconnect(Ct))}for(let xt=0;xt<j.added.length;xt++){let Ct=j.added[xt],kt=b.indexOf(Ct);if(kt===-1){for(let Ot=0;Ot<S.length;Ot++)if(Ot>=b.length){b.push(Ct),kt=Ot;break}else if(b[Ot]===null){b[Ot]=Ct,kt=Ot;break}if(kt===-1)break}let Tt=S[kt];Tt&&Tt.connect(Ct)}}function W(j,xt){xt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(xt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let xt=j.near,Ct=j.far;d.texture!==null&&(d.depthNear>0&&(xt=d.depthNear),d.depthFar>0&&(Ct=d.depthFar)),F.near=U.near=R.near=xt,F.far=U.far=R.far=Ct,(V!==F.near||H!==F.far)&&(i.updateRenderState({depthNear:F.near,depthFar:F.far}),V=F.near,H=F.far),F.layers.mask=j.layers.mask|6,R.layers.mask=F.layers.mask&-5,U.layers.mask=F.layers.mask&-3;let kt=j.parent,Tt=F.cameras;W(F,kt);for(let Ot=0;Ot<Tt.length;Ot++)W(Tt[Ot],kt);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),C===null&&j.isPerspectiveCamera&&(C={camera:j,fov:j.fov,zoom:j.zoom}),nt(j,F,kt)};function nt(j,xt,Ct){Ct===null?j.matrix.copy(xt.matrixWorld):(j.matrix.copy(Ct.matrixWorld),j.matrix.invert(),j.matrix.multiply(xt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(xt.projectionMatrix),j.projectionMatrixInverse.copy(xt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Jr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(j){l=j,p!==null&&(p.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(F)},this.getCameraTexture=function(j){return _[j]};let ht=null;function vt(j,xt){if(h=xt.getViewerPose(c||o),g=xt,h!==null){let Ct=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let kt=!1;Ct.length!==F.cameras.length&&(F.cameras.length=0,kt=!0);for(let Yt=0;Yt<Ct.length;Yt++){let he=Ct[Yt],ye=null;if(f!==null)ye=f.getViewport(he);else{let gt=u.getViewSubImage(p,he);ye=gt.viewport,Yt===0&&(t.setRenderTargetTextures(M,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(M))}let rt=G[Yt];rt===void 0&&(rt=new en,rt.layers.enable(Yt),rt.viewport=new Re,G[Yt]=rt),rt.matrix.fromArray(he.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(he.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(ye.x,ye.y,ye.width,ye.height),Yt===0&&(F.matrix.copy(rt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),kt===!0&&F.cameras.push(rt)}let Tt=i.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Yt=u.getDepthInformation(Ct[0]);Yt&&Yt.isValid&&Yt.texture&&d.init(Yt,i.renderState)}if(Tt&&Tt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Yt=0;Yt<Ct.length;Yt++){let he=Ct[Yt].camera;if(he){let ye=_[he];ye||(ye=new ao,_[he]=ye);let rt=u.getCameraImage(he);ye.sourceTexture=rt}}}}for(let Ct=0;Ct<S.length;Ct++){let kt=b[Ct],Tt=S[Ct];kt!==null&&Tt!==void 0&&Tt.update(kt,xt,c||o)}ht&&ht(j,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),g=null}let Jt=new Bf;Jt.setAnimationLoop(vt),this.setAnimationLoop=function(j){ht=j},this.dispose=function(){}}},Ex=new ve,Zf=new ee;Zf.set(-1,0,0,0,1,0,0,0,1);function Rx(s,t){function e(d,_){d.matrixAutoUpdate===!0&&d.updateMatrix(),_.value.copy(d.matrix)}function n(d,_){_.color.getRGB(d.fogColor.value,Uh(s)),_.isFog?(d.fogNear.value=_.near,d.fogFar.value=_.far):_.isFogExp2&&(d.fogDensity.value=_.density)}function i(d,_,m,y,M){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(d,_):_.isMeshLambertMaterial?(r(d,_),_.envMap&&(d.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(d,_),u(d,_)):_.isMeshPhongMaterial?(r(d,_),h(d,_),_.envMap&&(d.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(d,_),p(d,_),_.isMeshPhysicalMaterial&&f(d,_,M)):_.isMeshMatcapMaterial?(r(d,_),g(d,_)):_.isMeshDepthMaterial?r(d,_):_.isMeshDistanceMaterial?(r(d,_),x(d,_)):_.isMeshNormalMaterial?r(d,_):_.isLineBasicMaterial?(o(d,_),_.isLineDashedMaterial&&a(d,_)):_.isPointsMaterial?l(d,_,m,y):_.isSpriteMaterial?c(d,_):_.isShadowMaterial?(d.color.value.copy(_.color),d.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(d,_){d.opacity.value=_.opacity,_.color&&d.diffuse.value.copy(_.color),_.emissive&&d.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(d.map.value=_.map,e(_.map,d.mapTransform)),_.alphaMap&&(d.alphaMap.value=_.alphaMap,e(_.alphaMap,d.alphaMapTransform)),_.bumpMap&&(d.bumpMap.value=_.bumpMap,e(_.bumpMap,d.bumpMapTransform),d.bumpScale.value=_.bumpScale,_.side===gn&&(d.bumpScale.value*=-1)),_.normalMap&&(d.normalMap.value=_.normalMap,e(_.normalMap,d.normalMapTransform),d.normalScale.value.copy(_.normalScale),_.side===gn&&d.normalScale.value.negate()),_.displacementMap&&(d.displacementMap.value=_.displacementMap,e(_.displacementMap,d.displacementMapTransform),d.displacementScale.value=_.displacementScale,d.displacementBias.value=_.displacementBias),_.emissiveMap&&(d.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,d.emissiveMapTransform)),_.specularMap&&(d.specularMap.value=_.specularMap,e(_.specularMap,d.specularMapTransform)),_.alphaTest>0&&(d.alphaTest.value=_.alphaTest);let m=t.get(_),y=m.envMap,M=m.envMapRotation;y&&(d.envMap.value=y,d.envMapRotation.value.setFromMatrix4(Ex.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(Zf),d.reflectivity.value=_.reflectivity,d.ior.value=_.ior,d.refractionRatio.value=_.refractionRatio),_.lightMap&&(d.lightMap.value=_.lightMap,d.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,d.lightMapTransform)),_.aoMap&&(d.aoMap.value=_.aoMap,d.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,d.aoMapTransform))}function o(d,_){d.diffuse.value.copy(_.color),d.opacity.value=_.opacity,_.map&&(d.map.value=_.map,e(_.map,d.mapTransform))}function a(d,_){d.dashSize.value=_.dashSize,d.totalSize.value=_.dashSize+_.gapSize,d.scale.value=_.scale}function l(d,_,m,y){d.diffuse.value.copy(_.color),d.opacity.value=_.opacity,d.size.value=_.size*m,d.scale.value=y*.5,_.map&&(d.map.value=_.map,e(_.map,d.uvTransform)),_.alphaMap&&(d.alphaMap.value=_.alphaMap,e(_.alphaMap,d.alphaMapTransform)),_.alphaTest>0&&(d.alphaTest.value=_.alphaTest)}function c(d,_){d.diffuse.value.copy(_.color),d.opacity.value=_.opacity,d.rotation.value=_.rotation,_.map&&(d.map.value=_.map,e(_.map,d.mapTransform)),_.alphaMap&&(d.alphaMap.value=_.alphaMap,e(_.alphaMap,d.alphaMapTransform)),_.alphaTest>0&&(d.alphaTest.value=_.alphaTest)}function h(d,_){d.specular.value.copy(_.specular),d.shininess.value=Math.max(_.shininess,1e-4)}function u(d,_){_.gradientMap&&(d.gradientMap.value=_.gradientMap)}function p(d,_){d.metalness.value=_.metalness,_.metalnessMap&&(d.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,d.metalnessMapTransform)),d.roughness.value=_.roughness,_.roughnessMap&&(d.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,d.roughnessMapTransform)),_.envMap&&(d.envMapIntensity.value=_.envMapIntensity)}function f(d,_,m){d.ior.value=_.ior,_.diffuseRoughness>0&&(d.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),_.sheen>0&&(d.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),d.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(d.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,d.sheenColorMapTransform)),_.sheenRoughnessMap&&(d.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,d.sheenRoughnessMapTransform))),_.clearcoat>0&&(d.clearcoat.value=_.clearcoat,d.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(d.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,d.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(d.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===gn&&d.clearcoatNormalScale.value.negate())),_.dispersion>0&&(d.dispersion.value=_.dispersion),_.retroreflectivity>0&&(d.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(d.iridescence.value=_.iridescence,d.iridescenceIOR.value=_.iridescenceIOR,d.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(d.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,d.iridescenceMapTransform)),_.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),_.transmission>0&&(d.transmission.value=_.transmission,d.transmissionSamplerMap.value=m.texture,d.transmissionSamplerSize.value.set(m.width,m.height),_.transmissionMap&&(d.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,d.transmissionMapTransform)),d.thickness.value=_.thickness,_.thicknessMap&&(d.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=_.attenuationDistance,d.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(d.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(d.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=_.specularIntensity,d.specularColor.value.copy(_.specularColor),_.specularColorMap&&(d.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,d.specularColorMapTransform)),_.specularIntensityMap&&(d.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,d.specularIntensityMapTransform))}function g(d,_){_.matcap&&(d.matcap.value=_.matcap)}function x(d,_){let m=t.get(_).light;d.referencePosition.value.setFromMatrixPosition(m.matrixWorld),d.nearDistance.value=m.shadow.camera.near,d.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Cx(s,t,e,n){let i={},r={};function o(m,y){let M=y.program;n.uniformBlockBinding(m,M,i[m.id])}function a(m,y){let M=i[m.id];M===void 0&&(g(m),M=l(m),i[m.id]=M,m.addEventListener("dispose",d));let S=y.program;n.updateUBOMapping(m,S);let b=t.render.frame;r[m.id]!==b&&(c(m),r[m.id]=b)}function l(m){let y=s.createBuffer(),M=m.__size,S=m.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,M,S),s.bindBuffer(s.UNIFORM_BUFFER,null),y}function c(m){let y=i[m.id],M=m.uniforms,S=m.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let b=0,v=M.length;b<v;b++){let T=M[b];if(Array.isArray(T))for(let C=0,R=T.length;C<R;C++)h(T[C],b,C,S);else h(T,b,0,S)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(m,y,M,S){if(p(m,y,M,S)===!0){let b=m.__offset,v=m.value;if(Array.isArray(v)){let T=0;for(let C=0;C<v.length;C++){let R=v[C],U=x(R,!0);u(R,m.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,m.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,m.__data)}}function u(m,y,M){typeof m=="number"||typeof m=="boolean"?y[M]=m:m.isMatrix3?(y[M]=m.elements[0],y[M+1]=m.elements[1],y[M+2]=m.elements[2],y[M+3]=0,y[M+4]=m.elements[3],y[M+5]=m.elements[4],y[M+6]=m.elements[5],y[M+7]=0,y[M+8]=m.elements[6],y[M+9]=m.elements[7],y[M+10]=m.elements[8],y[M+11]=0):ArrayBuffer.isView(m)?y.set(m.subarray(0,y.length-M),M):m.toArray(y,M)}function p(m,y,M,S){let b=m.value,v=y+"_"+M;if(Array.isArray(b)){S[v]===void 0&&(S[v]=[]);let T=S[v],C=!1;for(let R=0;R<b.length;R++)f(b[R],T,R)===!0&&(C=!0);return C}return f(b,S,v)}function f(m,y,M){if(y[M]===void 0)return typeof m=="number"||typeof m=="boolean"?y[M]=m:ArrayBuffer.isView(m)?y[M]=m.slice():y[M]=m.clone(),!0;{let S=y[M];if(typeof m=="number"||typeof m=="boolean"){if(S!==m)return y[M]=m,!0}else{if(ArrayBuffer.isView(m))return!0;if(S.equals(m)===!1)return S.copy(m),!0}}return!1}function g(m){let y=m.uniforms,M=0,S=16;for(let v=0,T=y.length;v<T;v++){let C=Array.isArray(y[v])?y[v]:[y[v]];for(let R=0,U=C.length;R<U;R++){let G=C[R],F=Array.isArray(G.value)?G.value:[G.value],V=Array.isArray(y[v])||Array.isArray(G.value),H=M;for(let k=0,J=F.length;k<J;k++){let W=F[k],nt=x(W,V),ht=M%S,vt=ht%nt.boundary,Jt=ht+vt;M+=vt,Jt!==0&&S-Jt<nt.storage&&(M+=S-Jt),k===0&&(H=M),M+=nt.storage}let O=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new O((M-H)/Float32Array.BYTES_PER_ELEMENT),G.__offset=H}}let b=M%S;return b>0&&(M+=S-b),m.__size=M,m.__cache={},this}function x(m,y){let M={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(M.boundary=4,M.storage=4):m.isVector2?(M.boundary=8,M.storage=8):m.isVector3||m.isColor?(M.boundary=16,M.storage=12):m.isVector4?(M.boundary=16,M.storage=16):m.isMatrix3?(M.boundary=16,M.storage=48):m.isMatrix4?(M.boundary=16,M.storage=64):m.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(m)?(M.boundary=16,M.storage=m.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",m),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function d(m){let y=m.target;y.removeEventListener("dispose",d),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function _(){for(let m in i)s.deleteBuffer(i[m]);i={},r={}}return{bind:o,update:a,dispose:_}}var Px=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function Ix(){return wi===null&&(wi=new eo(Px,16,16,ss,Hn),wi.name="DFG_LUT",wi.minFilter=En,wi.magFilter=En,wi.wrapS=gi,wi.wrapT=gi,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var Tr=class{constructor(t={}){let{canvas:e=ef(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:f=Bn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let x=f,d=new Set([yl,vl,xl]),_=new Set([Bn,ci,Sr,ws,ml,gl]),m=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,v=[],T=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,G=null,F=null,V=null,H=null;this._outputColorSpace=Ue;let O=0,k=0,J=null,W=-1,nt=null,ht=new Re,vt=new Re,Jt=null,j=new Ht(0),xt=0,Ct=e.width,kt=e.height,Tt=1,Ot=null,Le=null,Yt=new Re(0,0,Ct,kt),he=new Re(0,0,Ct,kt),ye=!1,rt=new Ki,gt=new Ga,ft=!1,It=!1,bt=new ve,ne=new N,zt=new Re,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ge=!1;function be(){return J===null?Tt:1}let z=n;function je(A,B){return e.getContext(A,B)}let de,De,pt,Xe,Zt,Qt,P,w,q,at,st,mt,yt,tt,et,_t,Lt,L,Q,lt,dt,wt,At;try{let A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",se,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Et,!1),z===null){let B="webgl2";if(z=je(B,A),z===null)throw je(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(A){throw e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),Wt("WebGLRenderer: "+A.message),A}function Kt(){de=new V1(z),de.init(),dt=new Tx(z,de),De=new I1(z,de,t,dt),pt=new Sx(z,de),De.reversedDepthBuffer&&p&&pt.buffers.depth.setReversed(!0),F=z.createFramebuffer(),V=z.createFramebuffer(),H=z.createFramebuffer(),Xe=new X1(z),Zt=new lx,Qt=new bx(z,de,pt,Zt,De,dt,Xe),P=new G1(R),w=new W0(z),wt=new C1(z,w),q=new H1(z,w,Xe,wt),at=new Y1(z,q,w,wt,Xe),L=new q1(z,De,Qt),et=new L1(Zt),st=new ax(R,P,de,De,wt,et),mt=new Rx(R,Zt),yt=new hx,tt=new gx(de),Lt=new R1(R,P,pt,at,g,l),_t=new Mx(R,at,De),At=new Cx(z,Xe,De,pt),Q=new P1(z,de,Xe),lt=new W1(z,de,Xe),Xe.programs=st.programs,R.capabilities=De,R.extensions=de,R.properties=Zt,R.renderLists=yt,R.shadowMap=_t,R.state=pt,R.info=Xe}x!==Bn&&(C=new $1(x,e.width,e.height,a,i,r));let ct=new tu(R,z);this.xr=ct,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let A=de.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=de.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(A){A===void 0||A===Tt||(Tt=A,this.setSize(Ct,kt,!1))},this.getSize=function(A){return A.set(Ct,kt)},this.setSize=function(A,B,$=!0){if(ct.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}Ct=A,kt=B,e.width=Math.floor(A*Tt),e.height=Math.floor(B*Tt),$===!0&&(e.style.width=A+"px",e.style.height=B+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(Ct*Tt,kt*Tt).floor()},this.setDrawingBufferSize=function(A,B,$){Ct=A,kt=B,Tt=$,e.width=Math.floor(A*$),e.height=Math.floor(B*$),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(x===Bn){Wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(ht)},this.getViewport=function(A){return A.copy(Yt)},this.setViewport=function(A,B,$,Y){A.isVector4?Yt.set(A.x,A.y,A.z,A.w):Yt.set(A,B,$,Y),pt.viewport(ht.copy(Yt).multiplyScalar(be()).round())},this.getScissor=function(A){return A.copy(he)},this.setScissor=function(A,B,$,Y){A.isVector4?he.set(A.x,A.y,A.z,A.w):he.set(A,B,$,Y),pt.scissor(vt.copy(he).multiplyScalar(be()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(A){pt.setScissorTest(ye=A)},this.setOpaqueSort=function(A){Ot=A},this.setTransparentSort=function(A){Le=A},this.getClearColor=function(A){return A.copy(Lt.getClearColor())},this.setClearColor=function(){Lt.setClearColor(...arguments)},this.getClearAlpha=function(){return Lt.getClearAlpha()},this.setClearAlpha=function(){Lt.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,$=!0){let Y=0;if(A){let Z=!1;if(J!==null){let Mt=J.texture.format;Z=d.has(Mt)}if(Z){let Mt=J.texture.type,Dt=_.has(Mt),St=Lt.getClearColor(),Pt=Lt.getClearAlpha(),Gt=St.r,jt=St.g,_e=St.b;Dt?(m[0]=Gt,m[1]=jt,m[2]=_e,m[3]=Pt,z.clearBufferuiv(z.COLOR,0,m)):(y[0]=Gt,y[1]=jt,y[2]=_e,y[3]=Pt,z.clearBufferiv(z.COLOR,0,y))}else Y|=z.COLOR_BUFFER_BIT}B&&(Y|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&z.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),G=A},this.dispose=function(){e.removeEventListener("webglcontextlost",se,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Et,!1),C!==null&&C.dispose(),Lt.dispose(),yt.dispose(),tt.dispose(),Qt.dispose(),Zt.dispose(),P.dispose(),at.dispose(),q.dispose(),wt.dispose(),At.dispose(),st.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Su),ct.removeEventListener("sessionend",bu),cs.stop()};function se(A){A.preventDefault(),$r("WebGLRenderer: Context Lost."),U=!0}function Bt(){$r("WebGLRenderer: Context Restored."),U=!1;let A=Xe.autoReset,B=_t.enabled,$=_t.autoUpdate,Y=_t.needsUpdate,Z=_t.type;Kt(),Xe.autoReset=A,_t.enabled=B,_t.autoUpdate=$,_t.needsUpdate=Y,_t.type=Z}function Et(A){Wt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ae(A){let B=A.target;B.removeEventListener("dispose",ae),Qe(B)}function Qe(A){ni(A),Zt.remove(A)}function ni(A){let B=Zt.get(A).programs;B!==void 0&&(B.forEach(function($){st.releaseProgram($)}),(A.isShaderMaterial||A.isNodeMaterial)&&st.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,$,Y,Z,Mt){B===null&&(B=ue);let Dt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,St=wp(A,B,$,Y,Z);pt.setMaterial(Y,Dt);let Pt=$.index,Gt=1;if(Y.wireframe===!0){if(Pt=q.getWireframeAttribute($),Pt===void 0)return;Gt=2}let jt=$.drawRange,_e=$.attributes.position,Ft=jt.start*Gt,fe=(jt.start+jt.count)*Gt;Mt!==null&&(Ft=Math.max(Ft,Mt.start*Gt),fe=Math.min(fe,(Mt.start+Mt.count)*Gt)),Pt!==null?(Ft=Math.max(Ft,0),fe=Math.min(fe,Pt.count)):_e!=null&&(Ft=Math.max(Ft,0),fe=Math.min(fe,_e.count));let qe=fe-Ft;if(qe<0||qe===1/0)return;wt.setup(Z,Y,St,$,Pt);let Oe,Ne=Q;if(Pt!==null&&(Oe=w.get(Pt),Ne=lt,Ne.setIndex(Oe)),Z.isMesh)Y.wireframe===!0?(pt.setLineWidth(Y.wireframeLinewidth*be()),Ne.setMode(z.LINES)):Ne.setMode(z.TRIANGLES);else if(Z.isLine){let _n=Y.linewidth;_n===void 0&&(_n=1),pt.setLineWidth(_n*be()),Z.isLineSegments?Ne.setMode(z.LINES):Z.isLineLoop?Ne.setMode(z.LINE_LOOP):Ne.setMode(z.LINE_STRIP)}else Z.isPoints?Ne.setMode(z.POINTS):Z.isSprite&&Ne.setMode(z.TRIANGLES);if(Z.isBatchedMesh)if(de.get("WEBGL_multi_draw"))Ne.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let _n=Z._multiDrawStarts,Nt=Z._multiDrawCounts,wn=Z._multiDrawCount,Te=Pt?w.get(Pt).bytesPerElement:1,hs=Zt.get(Y).currentProgram.getUniforms();for(let xn=0;xn<wn;xn++)hs.setValue(z,"_gl_DrawID",xn),Ne.render(_n[xn]/Te,Nt[xn])}else if(Z.isInstancedMesh)Ne.renderInstances(Ft,qe,Z.count);else if($.isInstancedBufferGeometry){let _n=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Nt=Math.min($.instanceCount,_n);Ne.renderInstances(Ft,qe,Nt)}else Ne.render(Ft,qe)};function Mu(A,B,$,Y){G!==null&&A.isNodeMaterial&&G.setObject(Y,A),ft===!0&&et.setState(A,$,!1),A.transparent===!0&&A.side===Ie&&A.forceSinglePass===!1?(A.side=gn,A.needsUpdate=!0,Ir(A,B,Y),A.side=Si,A.needsUpdate=!0,Ir(A,B,Y),A.side=Ie):Ir(A,B,Y)}this.compile=function(A,B,$=null){$===null&&($=A),G!==null&&G.renderStart(A,B,$),b=tt.get($),b.init(B),T.push(b),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),A!==$&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(b.pushLight(Z),Z.castShadow&&b.pushShadow(Z))}),b.setupLights(),G!==null&&G.updateLights(b.state.lightsArray),It=this.localClippingEnabled,ft=et.init(this.clippingPlanes,It),ft===!0&&et.setGlobalState(this.clippingPlanes,B),G!==null&&_t.render(b.state.shadowsArray,$,B);let Y=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Mt=Z.material;if(Mt)if(Array.isArray(Mt))for(let Dt=0;Dt<Mt.length;Dt++){let St=Mt[Dt];Mu(St,$,B,Z),Y.add(St)}else Mu(Mt,$,B,Z),Y.add(Mt)}),b=T.pop(),G!==null&&G.renderEnd(),Y},this.compileAsync=function(A,B,$=null){let Y=this.compile(A,B,$);return new Promise(Z=>{function Mt(){if(Y.forEach(function(Dt){let Pt=Zt.get(Dt).currentProgram;(Pt===void 0||Pt.isReady())&&Y.delete(Dt)}),Y.size===0){Z(A);return}setTimeout(Mt,10)}de.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let vc=null;function bp(A){vc&&vc(A)}function Su(){cs.stop()}function bu(){cs.start()}let cs=new Bf;cs.setAnimationLoop(bp),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(A){vc=A,ct.setAnimationLoop(A),A===null?cs.stop():cs.start()},ct.addEventListener("sessionstart",Su),ct.addEventListener("sessionend",bu),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){Wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;G!==null&&G.renderStart(A,B);let $=ct.enabled===!0&&ct.isPresenting===!0,Y=C!==null&&(J===null||$)&&C.begin(R,J);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(B),B=ct.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,B,J),b=tt.get(A,T.length),b.init(B),b.state.textureUnits=Qt.getTextureUnits(),T.push(b),bt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?gt.setFromArrayCamera(B):rt.setFromProjectionMatrix(bt,Zn,B.reversedDepth),It=this.localClippingEnabled,ft=et.init(this.clippingPlanes,It),S=yt.get(A,v.length),S.init(),v.push(S),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Dt=R.xr.getDepthSensingMesh();Dt!==null&&yc(Dt,B,-1/0,R.sortObjects)}yc(A,B,0,R.sortObjects),S.finish(),G!==null&&G.updateLights(b.state.lightsArray),R.sortObjects===!0&&S.sort(Ot,Le),ge=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,ge&&Lt.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),ft===!0&&et.beginShadows();let Z=b.state.shadowsArray;if(_t.render(Z,A,B),ft===!0&&et.endShadows(),(Y&&C.hasRenderPass())===!1){let Dt=S.opaque,St=S.transmissive;if(b.setupLights(),B.isArrayCamera){let Pt=B.cameras;if(St.length>0)for(let Gt=0,jt=Pt.length;Gt<jt;Gt++){let _e=Pt[Gt];wu(Dt,St,A,_e)}ge&&Lt.render(A);for(let Gt=0,jt=Pt.length;Gt<jt;Gt++){let _e=Pt[Gt];Tu(S,A,_e,_e.viewport)}}else St.length>0&&wu(Dt,St,A,B),ge&&Lt.render(A),Tu(S,A,B)}J!==null&&k===0&&(Qt.updateMultisampleRenderTarget(J),Qt.updateRenderTargetMipmap(J)),Y&&C.end(R),A.isScene===!0&&A.onAfterRender(R,A,B),wt.resetDefaultState(),W=-1,nt=null,T.pop(),T.length>0?(b=T[T.length-1],Qt.setTextureUnits(b.state.textureUnits),ft===!0&&et.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,G!==null&&G.renderEnd()};function yc(A,B,$,Y){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Dt=B.isArrayCamera?gt:rt;if(!A.frustumCulled||A.intersectsFrustum(Dt)){Y&&zt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(bt);let St=at.update(A),Pt=A.material;Pt.visible&&S.push(A,St,Pt,$,zt.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){let Dt=B.isArrayCamera?gt:rt;if(!A.frustumCulled||A.intersectsFrustum(Dt)){let St=at.update(A),Pt=A.material;if(Y&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),zt.copy(A.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),zt.copy(St.boundingSphere.center)),zt.applyMatrix4(A.matrixWorld).applyMatrix4(bt)),Array.isArray(Pt)){let Gt=St.groups;for(let jt=0,_e=Gt.length;jt<_e;jt++){let Ft=Gt[jt],fe=Pt[Ft.materialIndex];fe&&fe.visible&&S.push(A,St,fe,$,zt.z,Ft,B)}}else Pt.visible&&S.push(A,St,Pt,$,zt.z,null,B)}}}let Mt=A.children;for(let Dt=0,St=Mt.length;Dt<St;Dt++)yc(Mt[Dt],B,$,Y)}function Tu(A,B,$,Y){let{opaque:Z,transmissive:Mt,transparent:Dt}=A;b.setupLightsView($),ft===!0&&et.setGlobalState(R.clippingPlanes,$),Y&&pt.viewport(ht.copy(Y)),Z.length>0&&Wo(Z,B,$),Mt.length>0&&Wo(Mt,B,$),Dt.length>0&&Wo(Dt,B,$),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function wu(A,B,$,Y){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Y.id]===void 0){let Ft=de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Y.id]=new Cn(1,1,{generateMipmaps:!0,type:Ft?Hn:Bn,minFilter:Bi,samples:Math.max(4,De.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let Mt=b.state.transmissionRenderTarget[Y.id],Dt=Y.viewport||ht;Mt.setSize(Dt.z*R.transmissionResolutionScale,Dt.w*R.transmissionResolutionScale);let St=R.getRenderTarget(),Pt=R.getActiveCubeFace(),Gt=R.getActiveMipmapLevel();R.setRenderTarget(Mt),R.getClearColor(j),xt=R.getClearAlpha(),xt<1&&R.setClearColor(16777215,.5),R.clear(),ge&&Lt.render($);let jt=R.toneMapping;R.toneMapping=bi;let _e=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),b.setupLightsView(Y),ft===!0&&et.setGlobalState(R.clippingPlanes,Y),Wo(A,$,Y),Qt.updateMultisampleRenderTarget(Mt),Qt.updateRenderTargetMipmap(Mt),de.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let fe=0,qe=B.length;fe<qe;fe++){let Oe=B[fe],{object:Ne,geometry:_n,material:Nt,group:wn}=Oe;if(Nt.side===Ie&&Ne.layers.test(Y.layers)){let Te=Nt.side;Nt.side=gn,Nt.needsUpdate=!0,Au(Ne,$,Y,_n,Nt,wn),Nt.side=Te,Nt.needsUpdate=!0,Ft=!0}}Ft===!0&&(Qt.updateMultisampleRenderTarget(Mt),Qt.updateRenderTargetMipmap(Mt))}R.setRenderTarget(St,Pt,Gt),R.setClearColor(j,xt),_e!==void 0&&(Y.viewport=_e),R.toneMapping=jt}function Wo(A,B,$){let Y=B.isScene===!0?B.overrideMaterial:null;for(let Z=0,Mt=A.length;Z<Mt;Z++){let Dt=A[Z],{object:St,geometry:Pt,group:Gt}=Dt,jt=Dt.material;jt.allowOverride===!0&&Y!==null&&(jt=Y),St.layers.test($.layers)&&Au(St,B,$,Pt,jt,Gt)}}function Au(A,B,$,Y,Z,Mt){G!==null&&Z.isNodeMaterial&&G.setObject(A,Z),A.onBeforeRender(R,B,$,Y,Z,Mt),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(R,B,$,Y,A,Mt),Z.transparent===!0&&Z.side===Ie&&Z.forceSinglePass===!1?(Z.side=gn,Z.needsUpdate=!0,R.renderBufferDirect($,B,Y,Z,A,Mt),Z.side=Si,Z.needsUpdate=!0,R.renderBufferDirect($,B,Y,Z,A,Mt),Z.side=Ie):R.renderBufferDirect($,B,Y,Z,A,Mt),A.onAfterRender(R,B,$,Y,Z,Mt)}function Eu(A){let B=0;for(let $ of A)$.texture!==null&&B++;return B}function Ir(A,B,$){B.isScene!==!0&&(B=ue);let Y=Zt.get(A),Z=b.state.lights,Mt=b.state.shadowsArray,Dt=Z.state.version,St=st.getParameters(A,Z.state,Mt,B,$,b.state.lightProbeGridArray),Pt=st.getProgramCacheKey(St),Gt=Y.programs;Y.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,Y.fog=B.fog;let jt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Y.envMap=P.get(A.envMap||Y.environment,jt),Y.envMapRotation=Y.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Gt===void 0&&(A.addEventListener("dispose",ae),Gt=new Map,Y.programs=Gt,Y.programVariants=new Map);let _e=Gt.get(Pt);if(_e!==void 0){if(Y.currentProgram===_e&&Y.lightsStateVersion===Dt)return Cu(A,St),_e}else St.uniforms=st.getUniforms(A),G!==null&&A.isNodeMaterial&&G.build(A,$,St),A.onBeforeCompile(St,R),_e=st.acquireProgram(St,Pt),Gt.set(Pt,_e),Y.uniforms=St.uniforms;let Ft=Y.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ft.clippingPlanes=et.uniform),Cu(A,St),Y.needsLights=Ep(A),Y.lightsStateVersion=Dt,Y.needsLights&&(Ft.ambientLightColor.value=Z.state.ambient,Ft.sunLights.value=Z.state.sun,Ft.sunLightShadows.value=Z.state.sunShadow,Ft.directionalLights.value=Z.state.directional,Ft.directionalLightShadows.value=Z.state.directionalShadow,Ft.spotLights.value=Z.state.spot,Ft.spotLightShadows.value=Z.state.spotShadow,Ft.rectAreaLights.value=Z.state.rectArea,Ft.ltc_1.value=Z.state.rectAreaLTC1,Ft.ltc_2.value=Z.state.rectAreaLTC2,Ft.pointLights.value=Z.state.point,Ft.pointLightShadows.value=Z.state.pointShadow,Ft.hemisphereLights.value=Z.state.hemi,Ft.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ft.sunShadowCascade.value=Z.state.sunShadowCascade,Ft.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ft.spotLightMatrix.value=Z.state.spotLightMatrix,Ft.spotLightMap.value=Z.state.spotLightMap,Ft.pointShadowMatrix.value=Z.state.pointShadowMatrix),Y.numLightProbeGrids=Eu(b.state.lightProbeGridArray),Y.currentProgram=_e,Y.uniformsList=null,_e}function Tp(A,B,$,Y,Z){let Mt=Zt.get(A),Dt=Mt.currentProgram.id+","+Y+","+Z,St=Mt.programVariants.get(Dt);return St===void 0?(St=Ir(A,B,$),Mt.programVariants.set(Dt,St)):(Mt.currentProgram=St,Mt.uniformsList=null,Mt.outputColorSpace=Y,Mt.toneMapping=Z),St}function Ru(A){if(A.uniformsList===null){let B=A.currentProgram.getUniforms();A.uniformsList=br.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Cu(A,B){let $=Zt.get(A);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function wp(A,B,$,Y,Z){B.isScene!==!0&&(B=ue),Qt.resetTextureUnits();let Mt=B.fog,Dt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?B.environment:null,St=J===null?R.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:xe.workingColorSpace,Pt=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,Gt=P.get(Y.envMap||Dt,Pt),jt=Y.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,_e=!!$.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ft=!!$.morphAttributes.position,fe=!!$.morphAttributes.normal,qe=!!$.morphAttributes.color,Oe=bi;Y.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Oe=R.toneMapping);let Ne=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,_n=Ne!==void 0?Ne.length:0,Nt=Zt.get(Y),wn=b.state.lights;if(ft===!0&&(It===!0||A!==nt)){let ke=A===nt&&Y.id===W;et.setState(Y,A,ke)}let Te=!1,hs=!1;Y.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==wn.state.version||Z.isBatchedMesh&&Nt.batching===!1||!Z.isBatchedMesh&&Nt.batching===!0||Z.isBatchedMesh&&Nt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Nt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Nt.instancing===!1||!Z.isInstancedMesh&&Nt.instancing===!0||Z.isSkinnedMesh&&Nt.skinning===!1||!Z.isSkinnedMesh&&Nt.skinning===!0||Z.isInstancedMesh&&Nt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Nt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Nt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Nt.instancingMorph===!1&&Z.morphTexture!==null||Nt.envMap!==Gt||Y.fog===!0&&Nt.fog!==Mt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==et.numPlanes||Nt.numIntersection!==et.numIntersection)||Nt.vertexAlphas!==jt||Nt.vertexTangents!==_e||Nt.morphTargets!==Ft||Nt.morphNormals!==fe||Nt.morphColors!==qe||Nt.morphTargetsCount!==_n||Nt.numLightProbeGrids!==Eu(b.state.lightProbeGridArray)?Te=!0:(Nt.outputColorSpace!==St||Nt.toneMapping!==Oe)&&(hs=!0):(Te=!0,Nt.__version=Y.version);let xn=Nt.currentProgram;(Te===!0||hs===!0)&&(xn=hs===!0?Tp(Y,B,Z,St,Oe):Ir(Y,B,Z),G&&Y.isNodeMaterial&&G.onUpdateProgram(Y,xn,Nt));let Xo=!1,qi=!1,us=!1,Me=xn.getUniforms(),hn=Nt.uniforms;if(pt.useProgram(xn.program)&&(Xo=!0,qi=!0,us=!0),Y.id!==W&&(W=Y.id,qi=!0),Xo||nt!==A){pt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Me.setValue(z,"projectionMatrix",A.projectionMatrix),Me.setValue(z,"viewMatrix",A.matrixWorldInverse);let sn=Me.map.cameraPosition;sn!==void 0&&sn.setValue(z,ne.setFromMatrixPosition(A.matrixWorld)),De.logarithmicDepthBuffer&&Me.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Me.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),nt!==A&&(nt=A,qi=!0,us=!0)}if(Nt.needsLights&&(wn.state.sunShadowMap.length>0&&Me.setValue(z,"sunShadowMap",wn.state.sunShadowMap,Qt),wn.state.directionalShadowMap.length>0&&Me.setValue(z,"directionalShadowMap",wn.state.directionalShadowMap,Qt),wn.state.spotShadowMap.length>0&&Me.setValue(z,"spotShadowMap",wn.state.spotShadowMap,Qt),wn.state.pointShadowMap.length>0&&Me.setValue(z,"pointShadowMap",wn.state.pointShadowMap,Qt)),Z.isSkinnedMesh){Me.setOptional(z,Z,"bindMatrix"),Me.setOptional(z,Z,"bindMatrixInverse");let ke=Z.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),Me.setValue(z,"boneTexture",ke.boneTexture,Qt))}Z.isBatchedMesh&&(Me.setOptional(z,Z,"batchingTexture"),Me.setValue(z,"batchingTexture",Z._matricesTexture,Qt),Me.setOptional(z,Z,"batchingIdTexture"),Me.setValue(z,"batchingIdTexture",Z._indirectTexture,Qt),Me.setOptional(z,Z,"batchingColorTexture"),Z._colorsTexture!==null&&Me.setValue(z,"batchingColorTexture",Z._colorsTexture,Qt));let ii=$.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&L.update(Z,$,xn),(qi||Nt.receiveShadow!==Z.receiveShadow)&&(Nt.receiveShadow=Z.receiveShadow,Me.setValue(z,"receiveShadow",Z.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&B.environment!==null&&(hn.envMapIntensity.value=B.environmentIntensity),hn.dfgLUT!==void 0&&(hn.dfgLUT.value=Ix()),qi){if(Me.setValue(z,"toneMappingExposure",R.toneMappingExposure),Nt.needsLights&&Ap(hn,us),Mt&&Y.fog===!0&&mt.refreshFogUniforms(hn,Mt),mt.refreshMaterialUniforms(hn,Y,Tt,kt,b.state.transmissionRenderTarget[A.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let ke=M,sn=0;for(let fi of b.state.lightProbeGridArray)fi.texture!==null&&(ke.textures[sn]=fi.texture,ke.min[sn]=fi.boundingBox.min,ke.max[sn]=fi.boundingBox.max,ke.resolution[sn]=fi.resolution,ke.intensity[sn]=fi.intensity,sn++);for(let fi in ke)ke[fi].length=sn;hn.probesSH.value=ke.textures,hn.probesMin.value=ke.min,hn.probesMax.value=ke.max,hn.probesResolution.value=ke.resolution,hn.probesIntensity.value=ke.intensity}br.upload(z,Ru(Nt),hn,Qt)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(br.upload(z,Ru(Nt),hn,Qt),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Me.setValue(z,"center",Z.center),Me.setValue(z,"modelViewMatrix",Z.modelViewMatrix),Me.setValue(z,"normalMatrix",Z.normalMatrix),Me.setValue(z,"modelMatrix",Z.matrixWorld),Y.uniformsGroups!==void 0){let ke=Y.uniformsGroups;for(let sn=0,fi=ke.length;sn<fi;sn++){let Iu=ke[sn];At.update(Iu,xn),At.bind(Iu,xn)}}return xn}function Ap(A,B){A.ambientLightColor.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function Ep(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(A,B,$){let Y=Zt.get(A);Y.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Zt.get(A.texture).__webglTexture=B,Zt.get(A.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:$,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){let $=Zt.get(A);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,$=0){J=A,O=B,k=$;let Y=null,Z=!1,Mt=!1;if(A){let St=Zt.get(A);if(St.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(z.FRAMEBUFFER,St.__webglFramebuffer),ht.copy(A.viewport),vt.copy(A.scissor),Jt=A.scissorTest,pt.viewport(ht),pt.scissor(vt),pt.setScissorTest(Jt),W=-1;return}else if(St.__webglFramebuffer===void 0)Qt.setupRenderTarget(A);else if(St.__hasExternalTextures)Qt.rebindTextures(A,Zt.get(A.texture).__webglTexture,Zt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let jt=A.depthTexture;if(St.__boundDepthTexture!==jt){if(jt!==null&&Zt.has(jt)&&(A.width!==jt.image.width||A.height!==jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(A)}}let Pt=A.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Mt=!0);let Gt=Zt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Gt[B])?Y=Gt[B][$]:Y=Gt[B],Z=!0):A.samples>0&&Qt.useMultisampledRTT(A)===!1?Y=Zt.get(A).__webglMultisampledFramebuffer:Array.isArray(Gt)?Y=Gt[$]:Y=Gt,ht.copy(A.viewport),vt.copy(A.scissor),Jt=A.scissorTest}else ht.copy(Yt).multiplyScalar(Tt).round(),vt.copy(he).multiplyScalar(Tt).round(),Jt=ye;if($!==0&&(Y=F),pt.bindFramebuffer(z.FRAMEBUFFER,Y)&&pt.drawBuffers(A,Y),pt.viewport(ht),pt.scissor(vt),pt.setScissorTest(Jt),Z){let St=Zt.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,St.__webglTexture,$)}else if(Mt){let St=B;for(let Pt=0;Pt<A.textures.length;Pt++){let Gt=Zt.get(A.textures[Pt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Pt,Gt.__webglTexture,$,St)}}else if(A!==null&&$!==0){let St=Zt.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,St.__webglTexture,$)}W=-1};function Pu(A){let B=Zt.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=De.textureFormatReadable(A.format),B.__typeReadable=De.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,$,Y,Z,Mt,Dt,St=0){if(!(A&&A.isWebGLRenderTarget)){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Pt=Pt[Dt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let Gt=pt.getBoundFramebuffer(z.READ_FRAMEBUFFER);pt.bindFramebuffer(z.READ_FRAMEBUFFER,Pt);try{let jt=A.textures[St],_e=jt.format,Ft=jt.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+St);let fe=Pu(jt);if(fe.__formatReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(fe.__typeReadable===!1){Wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-Y&&$>=0&&$<=A.height-Z&&z.readPixels(B,$,Y,Z,dt.convert(_e),dt.convert(Ft),Mt)}finally{pt.bindFramebuffer(z.READ_FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(A,B,$,Y,Z,Mt,Dt,St=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Pt=Pt[Dt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(B>=0&&B<=A.width-Y&&$>=0&&$<=A.height-Z){let Gt=pt.getBoundFramebuffer(z.READ_FRAMEBUFFER);pt.bindFramebuffer(z.READ_FRAMEBUFFER,Pt);let jt=A.textures[St],_e=jt.format,Ft=jt.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+St);let fe=Pu(jt);if(fe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(fe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let qe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,qe),z.bufferData(z.PIXEL_PACK_BUFFER,Mt.byteLength,z.STREAM_READ),z.readPixels(B,$,Y,Z,dt.convert(_e),dt.convert(Ft),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(z.READ_FRAMEBUFFER,Gt);let Oe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await sf(z,Oe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,qe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Mt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(qe),z.deleteSync(Oe),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,$=0){let Y=Math.pow(2,-$),Z=Math.floor(A.image.width*Y),Mt=Math.floor(A.image.height*Y),Dt=B!==null?B.x:0,St=B!==null?B.y:0;Qt.setTexture2D(A,0),pt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Dt,St,Z,Mt),pt.unbindTexture()},this.copyTextureToTexture=function(A,B,$=null,Y=null,Z=0,Mt=0){let Dt,St,Pt,Gt,jt,_e,Ft,fe,qe,Oe=A.isCompressedTexture?A.mipmaps[Mt]:A.image;if($!==null)Dt=$.max.x-$.min.x,St=$.max.y-$.min.y,Pt=$.isBox3?$.max.z-$.min.z:1,Gt=$.min.x,jt=$.min.y,_e=$.isBox3?$.min.z:0;else{let Me=Math.pow(2,-Z);Dt=Math.floor(A.width*Me),St=Math.floor(A.height*Me),A.isDataArrayTexture?Pt=Oe.depth:A.isData3DTexture?Pt=Math.floor(Oe.depth*Me):Pt=1,Gt=0,jt=0,_e=0}Y!==null?(Ft=Y.x,fe=Y.y,qe=Y.z):(Ft=0,fe=0,qe=0);let Ne=dt.convert(B.format),_n=dt.convert(B.type),Nt;B.isData3DTexture?(Qt.setTexture3D(B,0),Nt=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Qt.setTexture2DArray(B,0),Nt=z.TEXTURE_2D_ARRAY):(Qt.setTexture2D(B,0),Nt=z.TEXTURE_2D),pt.activeTexture(z.TEXTURE0),pt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),pt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),pt.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let wn=pt.getParameter(z.UNPACK_ROW_LENGTH),Te=pt.getParameter(z.UNPACK_IMAGE_HEIGHT),hs=pt.getParameter(z.UNPACK_SKIP_PIXELS),xn=pt.getParameter(z.UNPACK_SKIP_ROWS),Xo=pt.getParameter(z.UNPACK_SKIP_IMAGES);pt.pixelStorei(z.UNPACK_ROW_LENGTH,Oe.width),pt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Oe.height),pt.pixelStorei(z.UNPACK_SKIP_PIXELS,Gt),pt.pixelStorei(z.UNPACK_SKIP_ROWS,jt),pt.pixelStorei(z.UNPACK_SKIP_IMAGES,_e);let qi=A.isDataArrayTexture||A.isData3DTexture,us=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){let Me=Zt.get(A),hn=Zt.get(B),ii=Zt.get(Me.__renderTarget),ke=Zt.get(hn.__renderTarget);pt.bindFramebuffer(z.READ_FRAMEBUFFER,ii.__webglFramebuffer),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,ke.__webglFramebuffer);for(let sn=0;sn<Pt;sn++)qi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Zt.get(A).__webglTexture,Z,_e+sn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Zt.get(B).__webglTexture,Mt,qe+sn)),z.blitFramebuffer(Gt,jt,Gt+Dt,jt+St,Ft,fe,Ft+Dt,fe+St,z.DEPTH_BUFFER_BIT,z.NEAREST);pt.bindFramebuffer(z.READ_FRAMEBUFFER,null),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||Zt.has(A)){let Me=Zt.get(A),hn=Zt.get(B);pt.bindFramebuffer(z.READ_FRAMEBUFFER,V),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,H);for(let ii=0;ii<Pt;ii++)qi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Me.__webglTexture,Z,_e+ii):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Me.__webglTexture,Z),us?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,hn.__webglTexture,Mt,qe+ii):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,hn.__webglTexture,Mt),Z!==0?z.blitFramebuffer(Gt,jt,Gt+Dt,jt+St,Ft,fe,Ft+Dt,fe+St,z.COLOR_BUFFER_BIT,z.NEAREST):us?z.copyTexSubImage3D(Nt,Mt,Ft,fe,qe+ii,Gt,jt,Dt,St):z.copyTexSubImage2D(Nt,Mt,Ft,fe,Gt,jt,Dt,St);pt.bindFramebuffer(z.READ_FRAMEBUFFER,null),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else us?A.isDataTexture||A.isData3DTexture?z.texSubImage3D(Nt,Mt,Ft,fe,qe,Dt,St,Pt,Ne,_n,Oe.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Nt,Mt,Ft,fe,qe,Oe.width,Oe.height,Pt,Ne,Oe.data):z.texSubImage3D(Nt,Mt,Ft,fe,qe,Dt,St,Pt,Ne,_n,Oe):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Mt,Ft,fe,Dt,St,Ne,_n,Oe.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Mt,Ft,fe,Oe.width,Oe.height,Ne,Oe.data):z.texSubImage2D(z.TEXTURE_2D,Mt,Ft,fe,Dt,St,Ne,_n,Oe);pt.pixelStorei(z.UNPACK_ROW_LENGTH,wn),pt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Te),pt.pixelStorei(z.UNPACK_SKIP_PIXELS,hs),pt.pixelStorei(z.UNPACK_SKIP_ROWS,xn),pt.pixelStorei(z.UNPACK_SKIP_IMAGES,Xo),Mt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Nt),pt.unbindTexture()},this.initRenderTarget=function(A){Zt.get(A).__webglFramebuffer===void 0&&Qt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Qt.setTextureCube(A,0):A.isData3DTexture?Qt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Qt.setTexture2DArray(A,0):Qt.setTexture2D(A,0),pt.unbindTexture()},this.resetState=function(){O=0,k=0,J=null,pt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};function rc(s,t=!1){let e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,l=new Se;l.morphTargetsRelative=a;let c=0;for(let h=0;h<s.length;++h){let u=s[h],p=0,f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==s[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,u=[];for(let p=0;p<s.length;++p){let f=s[p].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=s[p].attributes.position.count}l.setIndex(u)}for(let h in r){let u=$f(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<u;++p){let f=[];for(let x=0;x<o[h].length;++x)f.push(o[h][x][p]);let g=$f(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function $f(s){let t,e,n,i=-1,r=0;for(let c=0;c<s.length;++c){let h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Dn:h.gpuType;if(i===-1&&(i=u),i!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Fn(o,e,n),l=0;for(let c=0;c<s.length;++c){let h=s[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let p=0,f=h.count;p<f;p++)for(let g=0;g<e;g++){let x=h.getComponent(p,g);a.setComponent(p+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}var Lx=new Float64Array(1),pS=new Int32Array(Lx.buffer);var Dx=(s,t,e)=>Math.max(t,Math.min(e,s));function Be(s,t){let e=s.length,n=[],i=[];for(let r=0;r<e-1;r++)n[r]=(t[r+1]-t[r])/(s[r+1]-s[r]);i[0]=n[0],i[e-1]=n[e-2];for(let r=1;r<e-1;r++)i[r]=n[r-1]*n[r]<=0?0:2/(1/n[r-1]+1/n[r]);return r=>{r=Dx(r,s[0],s[e-1]);let o=0;for(;o<e-2&&r>s[o+1];)o++;let a=s[o+1]-s[o],l=(r-s[o])/a,c=l*l,h=c*l;return(2*h-3*c+1)*t[o]+(h-2*c+l)*a*i[o]+(-2*h+3*c)*t[o+1]+(h-c)*a*i[o+1]}}function bn(s,t){let e=[s[0],s[0],...s,s[s.length-1],s[s.length-1]],n=e.length-3,i=[];for(let r=0;r<=t;r++){let o=r/t*n,a=Math.min(n-1,Math.floor(o)),l=o-a,c=(1-l)**3/6,h=(3*l**3-6*l*l+4)/6,u=(-3*l**3+3*l*l+3*l+1)/6,p=l**3/6;i.push([0,1].map(f=>c*e[a][f]+h*e[a+1][f]+u*e[a+2][f]+p*e[a+3][f]))}return i}function Ei(s,t,e){let n=[],i=[],r=s.length,o=2*e+1;s.forEach((l,c)=>{let h=t(l,c);for(let u=0;u<o;u++){let p=u<=e?h[u]:h[2*e-u];n.push(p[2]==null?l:p[2],p[0],u<=e?p[1]:-p[1])}});for(let l=0;l<r-1;l++)for(let c=0;c<o-1;c++){let h=l*o+c,u=h+1,p=h+o,f=p+1;i.push(h,p,u,u,p,f)}let a=new Se;return a.setAttribute("position",new Vt(n,3)),a.setIndex(i),a.computeVertexNormals(),a}var Nx=[-1.33,1.34],Ux=[.35,.335],Fx=[.394,.376],Ox=[-2.2,-1.95,-1.33,-.75,-.15,.5,1.34,1.78,2.08,2.24],Jf={y0:[.27,.17,.13,.11,.11,.11,.12,.13,.15,.17],z0:[.66,.74,.72,.74,.74,.74,.72,.7,.62,.52],y1:[.34,.25,.19,.17,.17,.17,.19,.19,.19,.2],z1:[.8,.9,.955,.9,.875,.885,.945,.91,.8,.66],y2:[.5,.48,.46,.4,.36,.36,.44,.4,.34,.3],z2:[.86,.945,.99,.92,.865,.87,.965,.935,.82,.66],y3:[.7,.7,.69,.67,.62,.59,.63,.55,.46,.4],z3:[.88,.955,1,.985,.945,.92,.97,.92,.79,.62],y4:[.83,.87,.9,.84,.76,.72,.795,.7,.56,.47],z4:[.8,.85,.87,.87,.87,.85,.825,.78,.66,.5],y5:[.865,.885,.875,.83,.77,.73,.73,.62,.515,.45],z5:[.52,.55,.58,.62,.66,.66,.55,.5,.42,.3],y6:[.87,.885,.88,.84,.79,.75,.725,.635,.535,.465]},We={};for(let s in Jf)We[s]=Be(Ox,Jf[s]);function oc(s){return bn([[We.y0(s),0],[We.y0(s),We.z0(s)*.6],[We.y0(s),We.z0(s)],[We.y1(s),We.z1(s)],[We.y2(s),We.z2(s)],[We.y3(s),We.z3(s)],[We.y3(s)+.012,We.z3(s)-.004],[We.y4(s),We.z4(s)],[We.y4(s)+.004,We.z4(s)-.05],[We.y5(s),We.z5(s)],[We.y6(s),We.z5(s)*.45],[We.y6(s),0]],72)}function Bx(s,t){let e=oc(s),n=0;for(let i=0;i<e.length-1;i++){let r=e[i],o=e[i+1];(r[0]-t)*(o[0]-t)<=0&&r[0]!==o[0]&&(n=Math.max(n,r[1]+(o[1]-r[1])*(t-r[0])/(o[0]-r[0])))}return n}function Qf(s,t){t=Math.abs(t);let e=oc(s),n=0;for(let i=0;i<e.length-1;i++){let r=e[i],o=e[i+1];(r[1]-t)*(o[1]-t)<=0&&r[1]!==o[1]&&(n=Math.max(n,r[0]+(o[0]-r[0])*(t-r[1])/(o[1]-r[1])))}return n}function kx(){let s=[];for(let i=0;i<=170;i++)s.push(-2.2+4.44*i/170);let e=12,n=[];for(let i=0;i<e;i++)n.push(-100-i);s.forEach(i=>n.push(i));for(let i=0;i<e;i++)n.push(100+i);return Ei(n,i=>{if(Math.abs(i)<50)return oc(i);let r=i<0,o=Math.abs(i)-100,a=r?-2.2:2.24,l=r?1-o/e:(o+1)/e,c=oc(a),h=r?.56:.3,u=r?.07:.15,p=l<.55?1-.2*(l/.55)**2.2:.8*(1-(l-.55)/.45),f=u*(l<.55?.72*Math.sin(l/.55*Math.PI/2):.72+.28*Math.sin((l-.55)/.45*Math.PI/2));return c.map(g=>{let x=h+(g[0]-h)*p,d=g[1]*p;return[x,d,a+(r?-1:1)*(f+(r?.05:.13)*l*1*(1-Math.min(1,(g[1]*p/.66)**2))*Math.min(1,l*2)-(r?.1*(x-.56)*-1*l:.1*(x-.3)*l))]})},72)}var eu=[-2,-1.55,-1,-.5,-.05,.35,.72,1,1.14],zx=Be(eu,[.84,.955,1.075,1.145,1.162,1.125,.995,.82,.7]),Kf=Be(eu,[.46,.6,.72,.775,.785,.775,.745,.7,.62]),Gx=Be(eu,[.26,.36,.46,.53,.555,.55,.52,.5,.46]);function nu(s){let t=Qf(s,Math.min(Kf(s),.8))-.07,e=zx(s),n=Kf(s),i=Gx(s),r=Math.max(.02,e-t);return bn([[t,n+.02],[t+r*.22,n],[t+r*.5,n-(n-i)*.28],[t+r*.8,i+.055],[e-.035,i],[e-.008,i*.72],[e,i*.35],[e,0]],48)}var Vx=()=>{let s=[];for(let t=0;t<=120;t++)s.push(-2+3.14*t/120);return Ei(s,t=>nu(t),48)},Hx=-2.4,Wx=2.65,Xx=1.3,qx=1.08,ln=(s,t)=>{let e=document.createElement("canvas");return e.width=s,e.height=t,e},Es=class{constructor(t,e,n,i){i=i||1,this.c=ln(t*i,e*i),this.m=ln(t*i,e*i),this.g=this.c.getContext("2d"),this.k=this.m.getContext("2d"),this.g.scale(i,i),this.k.scale(i,i),this.w=t,this.h=e,this.map=n,this.tc=new $e(this.c),this.tc.colorSpace=Ue,this.tm=new $e(this.m),[this.tc,this.tm].forEach(r=>{r.anisotropy=8,r.generateMipmaps=!0,r.minFilter=Bi})}clear(){this.g.clearRect(0,0,this.w,this.h),this.k.globalCompositeOperation="source-over",this.k.fillStyle="#000",this.k.fillRect(0,0,this.w,this.h)}path(t,e){return i=>{i.beginPath(),t.forEach((r,o)=>{let a=(r.map,r),l=this.map(a[0],a[1]);if(!o)i.moveTo(...l);else if(a.length===4){let c=this.map(a[2],a[3]);i.quadraticCurveTo(...l,...c)}else i.lineTo(...l)}),e!==!1&&i.closePath()}}fill(t,e,n){let i=this.path(t);i(this.g),this.g.fillStyle=e,this.g.fill(),n&&(i(this.k),this.k.fillStyle=n,this.k.fill())}line(t,e,n,i,r){let o=this.path(t,!!r),a=n*this.w/(this.span||5.05);[[this.g,e],[this.k,i]].forEach(([l,c])=>{c&&(o(l),l.strokeStyle=c,l.lineWidth=a,l.lineJoin=l.lineCap="round",l.stroke())})}done(){this.tc.needsUpdate=this.tm.needsUpdate=!0}},re="#ff0000",te="#00ff00",Xt="#0000ff",Ce="#009900",Ye="#ff00ff",jf=[[.8,.2],[.9,.32],[.95,.52],[.93,.8],[.62,.985],[.26,1.083],[-.1,1.118],[-.49,1.095],[-.535,.95],[-.52,.83],[-.58,.7],[-.605,.52],[-.56,.3],[-.42,.2]];function ko(s,t,e,n,i,r){let{X0:o,X1:a,Y1:l,Z1:c}=r,h=r.luckor||[],[u,p,f,g]=r.txt,[x,d,_,m]=r.emb,y=n.includes("ruta"),M=n.startsWith("lucka"),S=T=>T.toFixed(4),b=y?new we({color:"#0b141c",metalness:0,roughness:.03,clearcoat:1,clearcoatRoughness:.02,transparent:!0,opacity:.52,envMapIntensity:1.5,side:Si,depthWrite:!1}):new we({color:"#d3201c",metalness:.35,roughness:.34,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.15,side:Ie});b.customProgramCacheKey=()=>r.namn+e+n;let v={uLid:{value:i?i[0]:0},uSid:{value:i?i[1]:0}};return b.onBeforeCompile=T=>{Object.assign(T.uniforms,t,v,{sC:{value:s.side.tc},sM:{value:s.side.tm},tC:{value:s.top.tc},tM:{value:s.top.tm},fC:{value:s.front.tc},fM:{value:s.front.tm},rC:{value:s.rear.tc},rM:{value:s.rear.tm}}),T.vertexShader=T.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vO;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vP = position; vO = normal;`),T.fragmentShader=T.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vP; varying vec3 vO; uniform sampler2D sC, sM, tC, tM, fC, fM, rC, rM; uniform float uLit, uLitR, uDoor, uCab, uTxt${r.skift?", uTx, uNo":""}; uniform vec3 uA0, uA1; uniform vec4 uMud[12]; vec4 gM; vec4 gC; float gMud;
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h21(i), h21(i + vec2(1., 0.)), f.x), mix(h21(i + vec2(0., 1.)), h21(i + vec2(1., 1.)), f.x), f.y); }
uniform float uOpp[6]; uniform float uNag; uniform int uLid; uniform float uSid;
${h.map((C,R)=>`bool lu${R}(vec3 p){ ${C.typ==="sida"?`if(${C.sidor?"p.z":"abs(p.z)"} < ${S(C.z||.5)}) return false; vec2 q = p.xy;`:C.typ==="topp"?`if(p.y < ${S(C.lim)}) return false; vec2 q = vec2(p.x, abs(p.z));`:`if(p.x > ${S(C.lim)}) return false; vec2 q = vec2(abs(p.z), p.y);`} vec2 v[${C.p.length}]; ${C.p.map((U,G)=>`v[${G}] = vec2(${S(U[0])}, ${S(U[1])});`).join(" ")} bool c = false; for(int i = 0, j = ${C.p.length-1}; i < ${C.p.length}; j = i++){ if((v[i].y > q.y) != (v[j].y > q.y) && q.x < (v[j].x - v[i].x) * (q.y - v[i].y) / (v[j].y - v[i].y) + v[i].x) c = !c; } return c; }`).join(`
`)}
int lucka(vec3 p){ ${h.map((C,R)=>`if(lu${R}(p)) return ${R};`).join(" ")} return -1; }`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
${e?"":"if(abs(vP.z) > .52 && (length(vP.xy - uA0.xy) < uA0.z || length(vP.xy - uA1.xy) < uA1.z)) discard;"}
{ vec3 n = normalize(vO), a = abs(n); vec2 us = vec2((vP.x - ${S(o)}) / ${S(a-o)}, vP.y / ${S(l)}), ut = vec2(us.x, (vP.z + ${S(c)}) / ${S(2*c)}), uf = vec2(ut.y, us.y); ${r.alt||r.skift?"vec2 ux = dFdx(us), uy = dFdy(us);":""}
  // Text och siffror ska g\xE5 att l\xE4sa fr\xE5n b\xE5da sidorna
  ${r.alt?`if(vP.z < 0. && (abs(vP.x - (${S(u)})) < ${S(f)} && abs(vP.y - ${S(p)}) < ${S(g)} || abs(vP.x - (${S(x)})) < ${S(_)} && abs(vP.y - ${S(d)}) < ${S(m)})) us.y += ${S(r.alt/l)};`:`if(vP.z < 0.){ ${r.skift?`if(uNo > .5 && vP.x > ${S(r.skift[0])} && vP.x < ${S(r.skift[1])} && vP.y < 1.95) us.x -= ${S(r.skift[2]/(a-o))};`:""} if(uTxt > .5 && abs(vP.x - ${r.skift?"uTx":`(${S(u)})`}) < ${S(f)} && abs(vP.y - ${S(p)}) < ${S(g)}) us.x = (${r.skift?"2. * uTx":S(2*u)} - vP.x - (${S(o)})) / ${S(a-o)}; if(abs(vP.x - (${S(x)})) < ${S(_)} && abs(vP.y - ${S(d)}) < ${S(m)}) us.x = (${S(2*x)} - vP.x - (${S(o)})) / ${S(a-o)}; }`}
  ${e?`if(vP.x < ${S(r.hyttBak)}){ gC = texture2D(rC, uf); gM = texture2D(rM, uf); } ${r.hyttFram?`else if(vP.x > ${S(r.hyttFram)}){ gC = texture2D(fC, uf); gM = texture2D(fM, uf); }`:""} else if(a.z > .5){ ${r.alt||r.skift?"gC = texture2DGradEXT(sC, us, ux, uy); gM = texture2DGradEXT(sM, us, ux, uy);":"gC = texture2D(sC, us); gM = texture2D(sM, us);"} } else { gC = texture2D(tC, ut); gM = texture2D(tM, ut); }`:`if(vP.x > ${S(r.fram)}){ gC = texture2D(fC, uf); gM = texture2D(fM, uf); } else if(vP.x < ${S(r.bak)}){ gC = texture2D(rC, uf); gM = texture2D(rM, uf); } else if(${r.fri?"n.y > a.z * .85 || -n.y > a.z * 4.":"a.y > a.z * .85"}){ gC = texture2D(tC, ut); gM = texture2D(tM, ut); if(vP.y < ${S(r.botten)}){ gC = vec4(.02, .02, .02, 1.); gM = vec4(0., 1., 0., 1.); } } else { ${r.alt||r.skift?"gC = texture2DGradEXT(sC, us, ux, uy); gM = texture2DGradEXT(sM, us, ux, uy);":"gC = texture2D(sC, us); gM = texture2D(sM, us);"} }`}
  bool ruta = gM.r > .5 && gM.b > .5; if(ruta) gM.b = 0.;
  
  ${M?"if(vP.z * uSid < 0. || lucka(vP) != uLid) discard;":h.length?"if(uNag > .5){ int lu = lucka(vP); if(lu >= 0 && uOpp[lu] > .001) discard; }":""} ${y?"if(!ruta) discard;":"if(ruta) discard;"}
  ${e?"if(uCab > .5 && (vP.x < .36 || a.z > .5 && ruta || a.z > .5 && vP.x < .55)) discard;":M?"":r.kupe}
  gMud = 0.; ${y?"":`for(int i = 0; i < 12; i++){ if(uMud[i].w < .02) continue; float q = length((vP.xy - uMud[i].xy) * vec2(1., 1.25)) / uMud[i].z; gMud = max(gMud, uMud[i].w * smoothstep(1.35, .75, q + (vn(vP.xy * 17. + float(i) * 7.) - .5) * .9 + (vn(vP.xy * 60.) - .5) * .35)); } gMud *= step(${S(r.lerZ||.35)}, abs(vP.z)) * smoothstep(${S(r.ler+.2)}, ${S(r.ler)}, vP.y);`} }`).replace("#include <color_fragment>",`#include <color_fragment>
${y?"":`diffuseColor.rgb = mix(diffuseColor.rgb, gC.rgb, gC.a); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.098, .056, .029) * (.7 + .6 * vn(vP.xy * 45.)), gMud); if(!gl_FrontFacing) diffuseColor.rgb = ${M?"vec3(.04, .043, .05)":"vec3(.012, .013, .015)"};`}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${y?"":"roughnessFactor = mix(mix(roughnessFactor, .05, gM.r), .62, gM.g); roughnessFactor = mix(roughnessFactor, .8, gMud); if(!gl_FrontFacing) roughnessFactor = .95;"}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
${y?"":"metalnessFactor = mix(mix(metalnessFactor, .0, gM.r), .0, max(gM.g, gMud)); if(!gl_FrontFacing) metalnessFactor = 0.;"}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
${y?"":"totalEmissiveRadiance += gC.rgb * gM.b * (vP.x < 0. ? uLitR : uLit) * (1. - gMud);"}`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
${y?"":"material.clearcoat *= (1. - gM.g * .85) * (1. - gMud * .92) * (gl_FrontFacing ? 1. : 0.);"}`)},b}var it=s=>new we(s),X={kol:null,svart:it({color:"#0b0c0e",roughness:.5,metalness:.1}),gummi:it({color:"#121314",roughness:.86}),krom:it({color:"#f2f4f7",metalness:1,roughness:.07}),alu:it({color:"#c9ced4",metalness:1,roughness:.24}),skiva:it({color:"#8b9097",metalness:1,roughness:.38}),ok:it({color:"#d81f16",roughness:.3,clearcoat:1}),glas:it({color:"#0a1016",roughness:.03,metalness:0,clearcoat:1}),inre:it({color:"#08090a",roughness:.95})};{let s=ln(64,64),t=s.getContext("2d");t.fillStyle="#14161a",t.fillRect(0,0,64,64);for(let n=0;n<8;n++)for(let i=0;i<8;i++){let r=(i+n)%4<2,o=t.createLinearGradient(i*8,n*8,r?i*8+8:i*8,r?n*8:n*8+8);o.addColorStop(0,r?"#3a3e45":"#1a1c20"),o.addColorStop(1,r?"#24272c":"#0c0d0f"),t.fillStyle=o,t.fillRect(i*8,n*8,8,8)}let e=new $e(s);e.wrapS=e.wrapT=er,e.repeat.set(9,9),e.colorSpace=Ue,e.anisotropy=8,X.kol=it({map:e,roughness:.5,metalness:.1,clearcoat:.45,clearcoatRoughness:.12,envMapIntensity:.55})}var Ke=(s,t,e)=>{let n=new K(new xo(s.map(i=>new ot(i[0],i[1])),e||72),t);return n.rotation.x=Math.PI/2,n};function zo(s,t,e,n){let i=new Mn(s,{depth:t,bevelEnabled:!0,bevelThickness:e,bevelSize:e,bevelSegments:3,curveSegments:10});return new K(i,n)}function Er(s,t,e,n,i){let r=new ut,o=t*(s==="terrang"?.62:.745),a=e/2,l=X.gummi;if(r.add(Ke([[o-.008,-a*.86],[o+.012,-a*.98],[o+(t-o)*.55,-a*1.04],[t-.022,-a*.95],[t-.004,-a*.8],[t,-a*.6],[t,a*.6],[t-.004,a*.8],[t-.022,a*.95],[o+(t-o)*.55,a*1.04],[o+.012,a*.98],[o-.008,a*.86]],l,96)),s==="terrang"){let d=new mn(.052,.03,e*.42);for(let _=0;_<26;_++)for(let m of[-1,1]){let y=new K(d,l),M=(_+(m>0?.5:0))/26*6.283;y.position.set(Math.cos(M)*(t+.006),Math.sin(M)*(t+.006),m*e*.27),y.rotation.z=M+Math.PI/2,r.add(y)}}else for(let d of[-.5,-.17,.17,.5]){let _=Ke([[t+6e-4,d*e-.004],[t+.0012,d*e],[t+6e-4,d*e+.004]],X.inre,72);r.add(_)}let c=it({color:n,metalness:.95,roughness:.2,clearcoat:.6,clearcoatRoughness:.1});r.add(Ke([[o,a*.9],[o-.012,a*.94],[o-.024,a*.84],[o-.034,a*.5],[o-.05,-a*.7],[o-.01,-a*.9]].reverse(),c,96)),c.side=Ie;let h={sport:5,vanliga:10,terrang:6,guld:7,stjarna:5}[s],u=a*.42,p=[],f=(d,_,m,y)=>{let M=new nn;return M.moveTo(.03,-d),M.quadraticCurveTo(m*.5,-d*y,m,-_),M.lineTo(m,_),M.quadraticCurveTo(m*.5,d*y,.03,d),M};for(let d=0;d<h;d++){let _=d/h*6.283+Math.PI/2,m=(y,M,S,b)=>{let v=zo(y,S,.006,c);v.rotation.z=_+M,v.position.z=b;let T=v.geometry.attributes.position;for(let C=0;C<T.count;C++){let R=Math.hypot(T.getX(C),T.getY(C));T.setZ(C,T.getZ(C)-(s==="terrang"?0:.055*(1-R/o)**2)+.02*(R/o)**2)}v.geometry.computeVertexNormals(),r.add(v)};s==="sport"?(m(f(.024,.013,o-.02,.55),-.17,.026,u),m(f(.024,.013,o-.02,.55),.17,.026,u)):s==="vanliga"?m(f(.016,.016,o-.02,.75),0,.03,u):s==="terrang"?m(f(.05,.034,o-.02,.8),0,.034,u):s==="guld"?(m(f(.02,.009,o-.02,.7),-.1,.022,u),m(f(.02,.009,o-.02,.7),.1,.022,u),m(f(.012,.006,o-.04,.8),0,.016,u-.01)):m(f(.085,.02,o-.02,.62),0,.03,u)}let g=Ke([[0,.012],[.026,.012],[.034,.004],[.036,-.03]].reverse(),i,40);g.position.z=u+.012-(s==="terrang"?0:.03),r.add(g);let x=Ke([[.034,0],[.062,-.004],[.066,-.05]].reverse(),c,40);x.position.z=u+.01-(s==="terrang"?0:.03),r.add(x);for(let d=0;d<5;d++){let _=new K(new pe(.007,.008,.014,6),X.krom),m=d/5*6.283+.3;_.rotation.x=Math.PI/2,_.position.set(Math.cos(m)*.05,Math.sin(m)*.05,u+.008-(s==="terrang"?0:.022)),r.add(_)}return r}function tp(s){let t=new ut,e=s*.55,n=Ke([[.05,.012],[e,.012],[e,-.012],[.05,-.012]].reverse(),X.skiva);t.add(n);for(let o=0;o<48;o++){let a=new K(new Pn(.0048,8),X.inre),l=o/16*6.283+o%3*.13,c=e*(.62+o%3*.14);a.position.set(Math.cos(l)*c,Math.sin(l)*c,.0128),t.add(a)}let i=new nn;i.absarc(0,0,e+.016,-.52,.52,!1),i.absarc(0,0,e*.62,.46,-.46,!0);let r=zo(i,.04,.009,X.ok);return r.position.z=-.008,r.rotation.z=Math.PI*.82,t.add(r),t.position.z=0,t}function fn(s,t,e,n,i,r){let l=[],c=[];for(let f=0;f<=40;f++){let g=-s/2+s*f/40,x=Math.abs(g)/(s/2);for(let d=0;d<=22;d++){let _=d/22*6.283,m=Math.cos(_)*t/2,y=.35+.65*(m/t+.5);l.push(m-(r||0)*x*x,Math.sin(_)*e/2*y+(i||0)*(.5-m/t)**2*.5,g)}}for(let f=0;f<40;f++)for(let g=0;g<22;g++){let x=f*23+g,d=x+1,_=x+22+1,m=_+1;c.push(x,_,d,d,_,m)}let h=new Se;h.setAttribute("position",new Vt(l,3));let u=[];for(let f=0;f<l.length;f+=3)u.push(l[f]*1.2,l[f+2]*1.2);return h.setAttribute("uv",new Vt(u,2)),h.setIndex(c),h.computeVertexNormals(),new K(h,n)}var iu=s=>{let t=new nn;return s.forEach((e,n)=>n?e.length===4?t.quadraticCurveTo(...e):t.lineTo(...e):t.moveTo(...e)),t};function Pe(s,t,e,n,i){let r=zo(iu(s),e,i??.004,n),o=r.geometry.attributes.position,a=r.geometry.attributes.uv;for(let l=0;l<o.count;l++)a.setXY(l,o.getX(l)*1.2,o.getY(l)*1.2);return r.position.z=t-e/2,r}var ep={namn:"sport",WX:Nx,WR:Ux,ARCH:Fx,X0:Hx,X1:Wx,Y1:Xx,Z1:qx,DORR:jf,huvPa:"bak",spegelPa:1,luckor:[{g:"dorr",typ:"sida",p:jf,nav:[.93,.55,.88],vrid:(s,t,e)=>s.rotation.set(0,e*1.02*t,0),sax:(s,t,e)=>{s.rotation.order="YXZ",s.rotation.set(e*.16*t,e*.18*t,-1.08*t)}},{g:"motor",typ:"topp",lim:.72,p:[[-.66,-.1],[-.66,.45],[-1.2,.43],[-1.68,.36],[-1.75,.2],[-1.75,-.1]],nav:[-.66,1.075,0],vrid:(s,t)=>s.rotation.set(0,0,-.8*t)},{g:"bak",typ:"topp",lim:.44,p:[[1.24,-.1],[1.24,.56],[1.5,.45],[1.6,.4],[1.86,.37],[1.94,.24],[1.97,-.1]],nav:[1.24,.755,0],vrid:(s,t)=>s.rotation.set(0,0,.95*t)}],txt:[.1,.47,.44,.19],emb:[-1.96,.6,.13,.045],hyttBak:-99,fram:2.236,bak:-2.196,botten:.3,ler:.75,kantY:.17,kupe:"if(vP.x < .74 && vP.x > -.56 && abs(vP.z) < .69 - max(0., vP.x - .45) * .3 && n.y > .3 && vP.y > .55) discard;",topY:Qf,sideZ:Bx,bodyGeo:kx,cabGeo:Vx},Gi=(s,t)=>{let e=0;for(let n=0;n<s.length-1;n++){let i=s[n],r=s[n+1];(i[0]-t)*(r[0]-t)<=0&&i[0]!==r[0]&&(e=Math.max(e,i[1]+(r[1]-i[1])*(t-i[0])/(r[0]-i[0])))}return e},Vi=(s,t)=>{t=Math.abs(t);let e=0;for(let n=0;n<s.length-1;n++){let i=s[n],r=s[n+1];(i[1]-t)*(r[1]-t)<=0&&i[1]!==r[1]&&(e=Math.max(e,i[0]+(r[0]-i[0])*(t-i[1])/(r[1]-i[1])))}return e};var su={el:"#0fb5ae",v6:"#1b1e23",v8:"#c9ced4",v12:"#c5151b",diesel:"#f2b30c"},np={v6:"V6",v8:"V8",v12:"V12",diesel:"DIESEL"},Yx=()=>it({color:"#9aa2ab",metalness:.85,roughness:.42}),Zx=()=>it({color:"#1d2025",roughness:.55,metalness:.3,clearcoat:.3}),Rs=s=>it({color:s,roughness:.22,metalness:.15,clearcoat:1}),Ee=(s,t,e,n,i)=>{let r=new K(new pe(i??s,s,t,28),e);return n==="x"&&(r.rotation.z=-Math.PI/2),n==="z"&&(r.rotation.x=Math.PI/2),r};function ip(s,t,e,n){let i=ln(256,64),r=i.getContext("2d");r.fillStyle="#f4f6f8",r.font="italic 900 58px Arial, sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(s,128,35,240);let o=new $e(i);o.colorSpace=Ue,o.anisotropy=4;let a=new K(new In(e,n),new we({map:o,transparent:!0,roughness:.2,metalness:.5,depthWrite:!1}));return a.renderOrder=3,a}function ru(s,t,e){let n=new ut;n.add(Ee(.035,.04,X.svart,"x"));for(let i=0;i<t;i++){let r=new ut,o=D(.008,s-.03,.055,.004,e);o.rotation.y=.55,o.position.y=s/2+.015,r.add(o),r.rotation.x=i/t*6.283,n.add(r)}return oe(n)}function ac(s){let t=new ut,e=new ut,n=X.krom,i=X.alu,r=Zx(),o=s==="v8"?Rs("#ee5a0e"):Yx(),a=s==="v8"?X.krom:s==="v12"?it({color:su.v12,roughness:.62,clearcoat:.25}):Rs(su[s]);t.add(e);let l=null,c=(u,p)=>{let f=[];[[.135,0,.068],[.3,-.115,.038],[.355,.1,.042]].forEach(([d,_,m])=>{e.add(E(Ee(m,.03,r,"x"),u,d,_),E(Ee(m*.55,.036,i,"x"),u,d,_))}),[[.062,0],[.1,-.066],[.3,-.158],[.342,-.118],[.4,.085],[.372,.144],[.11,.07]].forEach(([d,_])=>f.push(I(u+.002,d,_)));let x=new rn(f,!0,"catmullrom",.25);e.add(new K(new dn(x,60,.009,6,!0),X.gummi))};if(s==="el"){let p=it({color:su.el,metalness:.75,roughness:.28,clearcoat:.6}),f=new we({color:"#7fe9ff",emissive:"#18c8ff",emissiveIntensity:2.4}),g=Rs("#ff7a10");e.add(E(Ee(.165,.4,p,"x"),0,.21,0));for(let m=0;m<13;m++)e.add(E(Ee(.183,.012,p,"x"),-.165+m*.0275,.21,0));for(let m of[-1,1])e.add(E(Ee(.178,.045,i,"x"),m*(.4/2+.02),.21,0),E(Ee(.135,.03,r,"x"),m*(.4/2+.045),.21,0));let x=new K(new me(.15,.012,12,60),f);x.rotation.y=Math.PI/2,e.add(E(x,.4/2+.048,.21,0));for(let m=0;m<8;m++){let y=m/8*6.283;e.add(E(Ee(.009,.02,n,"x"),.4/2+.052,.21+Math.cos(y)*.118,Math.sin(y)*.118))}e.add(E(Ee(.032,.16,n,"x"),.4/2+.1,.21,0),E(D(.17,.27,.3,.05,i),-.4/2-.1,.2,0),E(D(.44,.03,.32,.01,r),0,.018,0));for(let m of[-.14,.14])for(let y of[-.12,.12])e.add(E(D(.05,.08,.03,.01,r),m,.055,y));e.add(E(D(.32,.085,.24,.025,r),-.02,.435,0),E(D(.29,.012,.21,.015,i),-.02,.482,0));let d=new nn;[[.02,.055],[-.032,-.008],[-.004,-.008],[-.02,-.055],[.034,.012],[.006,.012]].forEach((m,y)=>y?d.lineTo(...m):d.moveTo(...m));let _=new K(new Mn(d,{depth:.008,bevelEnabled:!1}),new we({color:"#ffd21e",emissive:"#ffb400",emissiveIntensity:1.3}));_.rotation.x=-Math.PI/2,_.rotation.z=-Math.PI/2,_.scale.setScalar(1.5),e.add(E(_,-.02,.488,0));for(let m=0;m<3;m++)e.add(qt([I(.13,.44,-.06+m*.06),I(.22,.45,-.06+m*.06),I(.265,.37,-.055+m*.055),I(.215,.3,-.05+m*.05)],.017,g,24));l=ru(.1,7,i),l.position.set(.4/2+.15,.21,0)}else if(s==="diesel"){e.add(E(D(.66*.86,.09,.19,.03,r),0,.055,0),E(D(.66,.27,.23,.025,a),0,.235,0),E(D(.66,.075,.25,.012,o),0,.405,0),E(D(.66-.03,.07,.17,.03,r),0,.47,0));for(let m=0;m<7;m++)e.add(E(D(.018,.24,.245,.006,a),-.66/2+.035+m*.0985,.235,0));let g=ip(np[s],"",.3,.065);g.rotation.x=-Math.PI/2,e.add(E(g,0,.5065,0)),e.add(E(Ee(.016,.66-.06,n,"x"),0,.44,.135));for(let m=0;m<6;m++){let y=(m-2.5)*.1;e.add(qt([I(y,.44,.135),I(y+.012,.5,.15),I(y+.006,.535,.1),I(y,.5,.055)],.0075,n,20),E(Ee(.015,.05,i),y,.5,.055),E(Ee(.02,.014,a),y,.515,.055)),e.add(qt([I(y,.4,-.12),I(y,.4,-.17),I(y*.8-.02,.385,-.195)],.022,it({color:"#8a4a2a",metalness:.6,roughness:.5}),12))}let x=it({color:"#a0522a",metalness:.7,roughness:.45});e.add(E(Ee(.032,.66*.78,x,"x"),-.03,.385,-.2));let d=new K(new me(.062,.036,16,40),x);e.add(E(d,-.08,.5,-.235));let _=new K(new me(.066,.034,16,40),i);e.add(E(_,-.08,.5,-.135),E(Ee(.045,.12,r,"z"),-.08,.5,-.185),E(Ee(.05,.05,i,"z"),-.08,.5,-.09)),e.add(qt([I(-.01,.53,-.135),I(.14,.58,-.12),I(.3,.55,-.08),I(.35,.45,-.06),I(.33,.4,-.02)],.034,r,40)),e.add(E(Ee(.055,.15,Rs("#e8473c")),.18,.2,.155)),c(.66/2+.025,.66),l=ru(.185,9,Rs("#e9c02a")),l.position.set(.66/2+.085,.27,0)}else{let u={v6:3,v8:4,v12:6}[s],p={v6:.125,v8:.115,v12:.098}[s],f={v6:.52,v8:.7,v12:.52}[s],g=u*p+.06;e.add(E(D(g*.82,.085,.18,.03,r),0,.05,0),E(D(g,.15,.25,.02,o),0,.165,0),E(D(g*.7,.012,.19,.004,n),0,.093,0));let x=(y,M,S,b)=>I(M,.17+S*Math.cos(f)-b*Math.sin(f),y*(S*Math.sin(f)+b*Math.cos(f))),d=(y,M,S,b,v)=>{y.rotation.x=M*f;let T=x(M,S,b,v);return y.position.copy(T),e.add(y),y},_=y=>(y-(u-1)/2)*p,m=s==="v8"?n:s==="v12"?it({color:"#d9a637",metalness:1,roughness:.2}):it({color:"#b46a3c",metalness:.9,roughness:.3});for(let y of[-1,1]){d(D(g,.19,.155,.012,o),y,0,.125,0),d(D(g,.055,.175,.01,i),y,0,.245,0),d(D(g-.015,.062,.15,.026,a),y,0,.3,0);for(let S=0;S<4;S++)d(D(g-.07,.008,.008,.003,n),y,0,.333,-.045+S*.03);for(let S=0;S<2;S++)for(let b of[-1,1])d(Ee(.009,.014,n),y,b*(g/2-.03),.333,S?.058:-.058);let M=ip(np[s],"",.15,.045);M.rotation.order="XYZ",M.rotation.set(-Math.PI/2+y*f,0,y>0?0:Math.PI),M.position.copy(x(y,0,.339,0)),e.add(M);for(let S=0;S<u;S++){let b=_(S)+y*.008,v=x(y,b,.235,.085),T=x(y,b,.225,.15);e.add(qt([v,T,I(b-.02,T.y-.09,T.z+y*.015),I(b*.55-g*.22,.075,y*(.225+S%2*.02))],.0185,m,26)),d(Ee(.013,.03,r),y,b,.285,.08),e.add(qt([x(y,b,.3,.085),x(y,b+.01,.345,.1),x(y,b*.8,.37,.03),I(b*.4-.02,.44,y*.055)],.0055,Rs(s==="v12"?"#2f6fd6":s==="v8"?"#1c1f24":"#e01f1a"),24))}e.add(E(Ee(.034,g*.7,m,"x"),-g*.3,.068,y*.235))}if(s==="v6"){e.add(E(Ee(.058,g*1.02,i,"x"),0,.5,-.155),E(Ee(.062,.02,n,"x"),g*.46,.5,-.155),E(Ee(.062,.02,n,"x"),-g*.46,.5,-.155));for(let y=0;y<6;y++){let M=(y-2.5)*g*.155;e.add(qt([I(M,.515,-.12),I(M,.592,-.06),I(M,.61,.02),I(M,.56,.095),I(M,.47,.115),I(M,.39,.075)],.0235,n,34),E(Ee(.031,.014,i),M,.425,.092))}e.add(qt([I(g*.5,.5,-.155),I(g*.62,.5,-.15),I(g*.7,.47,-.08),I(g*.7,.42,.03)],.038,r,24),E(Ee(.062,.1,Rs("#c5151b"),"z"),g*.7,.41,.09),E(Ee(.066,.015,n,"z"),g*.7,.41,.145))}if(s==="v8"){e.add(E(D(g*.86,.05,.19,.012,i),0,.39,0),E(D(g*.72,.115,.185,.05,o),-.01,.468,0));for(let M=0;M<9;M++)e.add(E(D(.01,.125,.195,.05,i),-.165+M*.039,.468,0));e.add(E(Ee(.062,.05,n,"x"),g*.42,.468,0),E(Ee(.05,.028,r,"x"),g*.5,.468,0)),e.add(E(D(.2,.03,.17,.01,i),-.02,.54,0),E(D(.235,.085,.215,.03,n),-.015,.595,0),E(D(.03,.07,.195,.02,X.inre),.096,.597,0));for(let M of[-.062,0,.062]){let S=Ee(.027,.006,a,"x");S.rotation.z-=.5,e.add(E(S,.108,.597,M))}let y=[];[[.52,.06],[.52,-.06],[.12,-.066],[.12,.066]].forEach(([M,S])=>y.push(I(g/2+.022,M,S))),e.add(new K(new dn(new rn(y,!0,"catmullrom",.15),60,.012,6,!0),X.gummi))}if(s==="v12")for(let y=0;y<6;y++)for(let M of[-1,1]){let S=Ke([[.021,0],[.022,.055],[.028,.085],[.042,.103],[.046,.106],[.041,.1035],[.026,.084],[.019,.055],[.019,0]],n,30);S.rotation.set(0,0,0);let b=new ut;b.add(S,E(Ee(.0185,.004,X.inre),0,.05,0),E(Ee(.03,.022,i),0,-.008,0)),b.position.set(_(y),.415,M*.052),b.rotation.x=M*.1,e.add(b),y||e.add(E(D(g*.92,.028,.05,.01,o),0,.392,M*.052))}c(g/2+.022,g),l=ru(.115,7,s==="v12"?n:i),l.position.set(g/2+.07,.135,0)}let h=e.children.filter(u=>u.material&&u.material.map&&u.material.transparent);return h.forEach(u=>e.remove(u)),oe(e),h.forEach(u=>e.add(u)),t.add(l),t.userData.flakt=l,t}var $x={"#e8473c":"#d3201c","#f28a2e":"#f0720c","#f5c02e":"#f4b90e","#43b55a":"#1c9a4e","#2bb3b1":"#0fa3a3","#2f6fd6":"#1f5fd0","#1f2f5c":"#14244f","#9a5bd6":"#7a35c8","#ff8fb7":"#f0609a","#f4f6f8":"#f2f4f6","#b9bec6":"#aab2bb","#2a2a2a":"#17191d"},Jx={bla:"#1e7bff",lila:"#b030ff",gron:"#22ff78",rosa:"#ff40b0",rod:"#ff2030"},sp={standard:"vanliga",sport:"sport",offroad:"terrang",guld:"guld",stjarna:"stjarna"},Kx={standard:"vanliga",sport:"sport",offroad:"terrang",guld:"guld",stjarna:"stjarna"},jx={vanliga:"#c3c9d0",sport:"#aeb5bd",terrang:"#3a3e44",guld:"#d9a637",stjarna:"#d5dbe2"},I=(s,t,e)=>new N(s,t,e),D=(s,t,e,n,i)=>{let r=new nn,o=s/2,a=t/2;n=Math.min(n,o*.98,a*.98),r.moveTo(-o+n,-a),r.lineTo(o-n,-a),r.quadraticCurveTo(o,-a,o,-a+n),r.lineTo(o,a-n),r.quadraticCurveTo(o,a,o-n,a),r.lineTo(-o+n,a),r.quadraticCurveTo(-o,a,-o,a-n),r.lineTo(-o,-a+n),r.quadraticCurveTo(-o,-a,-o+n,-a);let l=Math.min(n*.5,.012),c=zo(r,e-l*2,l,i);return c.geometry.translate(0,0,-e/2+l),c},qt=(s,t,e,n)=>new K(new dn(new rn(s),n||24,t,10),e),ie=(s,t,e,n)=>new K(new Je(s,e||28,n||18),t),E=(s,t,e,n)=>(s.position.set(t,e,n),s);function Rr(s,t,e,n){let i=new Mn(iu(s),{depth:e,bevelEnabled:!0,bevelThickness:.004,bevelSize:.004,bevelSegments:2,curveSegments:20}),r=i.attributes.position,o=i.attributes.uv;for(let l=0;l<r.count;l++)o.setXY(l,r.getX(l)*1.2,r.getY(l)*1.2);let a=new K(i,n);return a.rotation.x=Math.PI/2,a.position.y=t+e,a}var lc=(s,t)=>new we({color:s,roughness:.18,clearcoat:1,emissive:t,emissiveIntensity:0}),ou=null;function Qx(){if(!ou){let s=ln(128,128),t=s.getContext("2d"),e=t.createRadialGradient(64,64,0,64,64,64);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.2,"rgba(255,255,255,.55)"),e.addColorStop(.5,"rgba(255,255,255,.14)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),ou=new $e(s)}return ou}var Cs=(s,t)=>{let e=new to(new ur({map:Qx(),color:s,transparent:!0,depthWrite:!1,blending:ns,toneMapped:!1}));return e.scale.set(t,t,1),e.visible=!1,e.renderOrder=6,e};function oe(s){let t=new Map,e=[];s.updateMatrixWorld(!0);let n=s.matrixWorld.clone().invert();return s.traverse(i=>{if(i!==s)if(i.isMesh){let r=t.get(i.material)||[],o=(i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone()).applyMatrix4(n.clone().multiply(i.matrixWorld));if(i.matrixWorld.determinant()<0)for(let a of["position","normal","uv"]){let l=o.attributes[a];if(l)for(let c=0;c<l.count;c+=3)for(let h=0;h<l.itemSize;h++){let u=l.getComponent(c+1,h);l.setComponent(c+1,h,l.getComponent(c+2,h)),l.setComponent(c+2,h,u)}}for(let a of Object.keys(o.attributes))a==="position"||a==="normal"||a==="uv"&&i.material.map||o.deleteAttribute(a);o.morphAttributes={},r.push(o),t.set(i.material,r)}else i.isSprite&&e.push(i)}),s.clear(),t.forEach((i,r)=>s.add(new K(i.length>1?rc(i):i[0],r))),e.forEach(i=>s.add(i)),s}function Hi(s,t,e,n,i){let r=new ut,o=it({color:s||"#e6b48c",roughness:.6}),a=it({color:t||"#4a2a16",roughness:.85}),l=it({color:e||"#2f6fd6",roughness:.8}),c=ie(1,l),h=ie(.115,o),u=new K(new Je(.123,28,14,0,6.283,0,1.35),a),p=it({color:"#1a1214",roughness:.3});if(c.scale.set(.15,.24,.2),c.rotation.z=.2,u.rotation.z=.55,r.add(E(c,-.16,.6,0),E(h,-.1,.905,0),E(u,-.108,.915,0),E(ie(.02,o,12,8),.012,.895,0)),n!==!1)r.add(E(D(.03,.038,.19,.012,it({color:"#07080a",roughness:.05,clearcoat:1})),-.005,.925,0));else for(let f of[-.042,.042])r.add(E(ie(.014,p,10,8),.006,.925,f));if(i!==!1)for(let f of[-.13,.13])r.add(qt([I(-.12,.72,f*1.4),I(.12,.6,f*1.6),I(.44,.76,f)],.037,l,14),E(ie(.04,o,14,10),.46,.77,f));return oe(r)}var au=new Map,cc={},lu=(s,t)=>cc[s]||(cc[s]=t()),tv=()=>{let s=[];for(let t=0;t<=60;t++)s.push(-2+1.44*t/60);return Ei(s,t=>{let e=nu(t),n=Math.max(0,(t+1.55)/1),i=Math.max(0,(t+.66)/.1),r=.955-n*0-i*i*.13;return e.map(o=>{let a=.055*Math.exp(-(((Math.abs(o[1])-.34)/.15)**2))*Math.min(1,n*1.6)*(1-i);return[Math.min(o[0],r+a),o[1]]})},48)},Wn=class{get F(){return ep}get metall(){return .35}get hjulM(){return[[.81,.31],[.815,.25]]}constructor(t){let e=this.F,{X0:n,X1:i,Y1:r,Z1:o}=e;this.root=new ut,this.body=new ut,this.root.add(this.body);let a=2048/(i-n),l=Math.round(552*r/1.3),c=Math.round(616*r/1.3);this.sheets={side:new Es(2048,l,(f,g)=>[(f-n)*a,(1-g/r)*l],t),top:new Es(2048,912,(f,g)=>[(f-n)*a,(1-(g+o)/(2*o))*912],t),front:new Es(1024,c,(f,g)=>[(f+o)/(2*o)*1024,(1-g/r)*c],t),rear:new Es(1024,c,(f,g)=>[(f+o)/(2*o)*1024,(1-g/r)*c],t)},this.sheets.front.span=this.sheets.rear.span=2.16,this.U={uLit:{value:.06},uLitR:{value:.1},uDoor:{value:0},uCab:{value:0},uTxt:{value:0},uA0:{value:I()},uA1:{value:I()},uMud:{value:Array.from({length:12},()=>new Re(0,0,.2,0))}};let h=(f,g,x)=>{let d=ko(this.sheets,this.U,f,g,x,e);return g.includes("ruta")||this.lacks.push(d),d};this.lack=it({color:"#d3201c",metalness:.35,roughness:.34,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.15}),this.lacks=[this.lack];let u=lu(e.namn+"k",e.bodyGeo),p=lu(e.namn+"h",e.cabGeo);this.skal=new K(u,h(!1,"skal")),this.hytt=new K(p,h(!0,"skal")),this.ruta=new K(p,h(!0,"ruta")),this.ruta.renderOrder=4,this.deck=e.DORR?new K(lu("deck",tv),this.lack):new ut,this.body.add(this.skal,this.hytt,this.ruta,this.deck),this.lackM=(f,g,x)=>{let d=ko(this.sheets,this.U,f,g,x,e);return g.includes("ruta")||(this.lacks.push(d),d.color.copy(this.lack.color),d.metalness=this.lack.metalness),d},this.U.uOpp={value:[0,0,0,0,0,0]},this.U.uNag={value:0},this.oppet={dorr:0,motor:0,bak:0},this.gang=[],(e.luckor||[]).forEach((f,g)=>(f.sidor||(f.typ==="sida"?[1,-1]:[0])).forEach(x=>{let d=new ut,_=new ut,m=new ut,y=[f.nav[0],f.nav[1],(x||0)*f.nav[2]];d.position.set(...y),_.position.set(-y[0],-y[1],-y[2]),_.add(m),d.add(_),this.body.add(d),this.gang.push({l:f,i:g,s:x,o:d,inre:_,fast:m,n:y,delar:null})})),this.motG=new ut,this.rum={motor:new ut,bak:new ut},this.rum.motor.add(this.motG),this.rum.motor.visible=this.rum.bak.visible=!1,this.body.add(this.rum.motor,this.rum.bak),this.hv=new ut,(e.huvPa?this.pa(e.huvPa).parent:this.body).add(this.hv),this.ray=new Ss;{let f=this.body,g=this.fast=new ut;this.body=g,this.fixed(),this.body=f,oe(g),f.add(g)}this.gang.forEach(f=>f.fast.children.length&&oe(f.fast)),this.inside(),this.utrymmen(),["motor","bak"].forEach(f=>{let g=this.rum[f],x=new ut;[...g.children].forEach(d=>{d!==this.motG&&x.add(d)}),x.children.length&&g.add(oe(x))}),this.lampor(),["parts","arch","wheels","taket","framl","pipes","kjol","susp"].forEach(f=>{this[f]=new ut,(f==="wheels"||f==="susp"?this.root:this.body).add(this[f])}),this.neon=[-1,1].map(f=>{let g=new K(new mr(.014,1.6,4,10),new un({toneMapped:!1}));return g.rotation.z=Math.PI/2,g.position.set(0,e.kantY-.055,f*.8),this.body.add(g),g}),this.key={},this.mitt=[0,1],this.spin=[],this.st={}}pa(t,e){let n=this.gang.find(i=>i.l.g===t&&(!e||i.s===e));return n?n.fast:this.body}get motP(){return[-1.17,.31,0,.98]}utrymmen(){let t=this.rum.motor,e=this.rum.bak,n=it({color:"#15171b",roughness:.85});t.add(E(D(1.16,.02,.96,.01,n),-1.18,.25,0),E(D(.02,.6,.96,.01,n),-.62,.55,0),E(D(.02,.45,.96,.01,n),-1.77,.48,0));for(let i of[-1,1])t.add(E(D(1.14,.42,.02,.01,n),-1.18,.46,i*.475));t.add(qt([I(-1.42,.66,-.45),I(-1.42,.76,-.2),I(-1.42,.76,.2),I(-1.42,.66,.45)],.015,X.krom,16)),e.add(E(D(.72,.02,.84,.01,n),1.6,.36,0),E(D(.02,.34,.9,.01,n),1.25,.52,0));for(let i of[-1,1])e.add(E(D(.72,.22,.02,.01,n),1.6,.46,i*.42));this.packning(e,[[1.44,.465,-.16,.28,.17,.44,"#7a4a28"],[1.45,.455,.26,.26,.15,.24,"#2f5fae"]]),e.add(E(ie(.085,it({color:"#e8473c",roughness:.5}),24,16),1.74,.455,.16))}packning(t,e){let n=this.spM||(this.spM=it({color:"#e9b62a",metalness:.8,roughness:.3}));e.forEach(([i,r,o,a,l,c,h])=>{t.add(E(D(a,l,c,.035,it({color:h,roughness:.65,clearcoat:.15})),i,r,o));for(let u of[-.3,.3])t.add(E(D(a+.008,l+.008,.022,.02,n),i,r,o+u*c));t.add(E(D(.05,.018,.09,.008,n),i,r+l/2+.012,o))})}motorn(t){let e=this.motG,[n,i,r,o]=this.motP;e.clear();let a=ac(t);a.scale.setScalar(o),e.add(a),this.flakt=a.userData.flakt,e.position.set(n,i,r),this.motY=i}lucka(t,e){this.oppet[t]=e,this.stall()}stall(){let t=0,e=this.oppet;for(let n of this.gang){let i=e[n.l.g]||0;this.U.uOpp.value[n.i]=i,i>0&&(t=1,n.delar||this.klipp(n)),n.delar&&n.delar.forEach(r=>{r.visible=i>0&&(!r.userData.hytt||this.hytt.visible)}),(this.c&&this.c.sp_dorr==="sax"&&n.l.sax||n.l.vrid)(n.o,i,n.s,n.n)}this.U.uNag.value=t,this.rum.motor.visible=e.motor>0,this.rum.bak.visible=e.bak>0}klipp(t){let e=t.l,n=e.p.map(h=>h[0]),i=e.p.map(h=>h[1]),r=[Math.min(...n)-.06,Math.max(...n)+.06,Math.min(...i)-.06,Math.max(...i)+.06],o=(h,u)=>h>r[0]&&h<r[1]&&u>r[2]&&u<r[3],a=e.typ==="sida"?(h,u,p)=>p*t.s>.4&&o(h,u):e.typ==="topp"?(h,u,p)=>u>e.lim-.06&&o(h,Math.abs(p)):(h,u,p)=>h<e.lim+.06&&o(Math.abs(p),u),l=h=>{let u="lucka"+this.F.namn+t.i+t.s+h.uuid;return cc[u]||(cc[u]=(()=>{let p=h.attributes.position,f=h.index.array,g=[];for(let d=0;d<f.length;d+=3)[0,1,2].some(_=>a(p.getX(f[d+_]),p.getY(f[d+_]),p.getZ(f[d+_])))&&g.push(f[d],f[d+1],f[d+2]);let x=new Se;return x.setAttribute("position",p),x.setAttribute("normal",h.attributes.normal),x.setIndex(g),x})())};t.delar=[];let c=(h,u,p,f)=>{let g=l(h);if(!g.index||!g.index.count)return;let x=new K(g,this.lackM(u,p,[t.i,t.s]));p.includes("ruta")&&(x.renderOrder=4),x.userData.hytt=f,x.frustumCulled=!1,t.inre.add(x),t.delar.push(x)};c(this.skal.geometry,!1,"lucka"),c(this.hytt.geometry,!0,"lucka",!0),c(this.hytt.geometry,!0,"luckaruta",!0),this.glas&&c(this.skal.geometry,!1,"luckaruta")}hit(t,e){this.ray.set(I(...t),I(...e).normalize());let n=this.ray.intersectObject(this.skal,!1)[0];return n?n.point:I(...t)}fixed(){let t=this.body;for(let e of[-1,1]){let n=ie(1,this.lack);n.scale.set(.085,.052,.098),n.position.set(.72,.895,e*.955),n.rotation.y=e*.22;let i=ie(1,X.krom,24,14);i.scale.set(.012,.042,.082),i.position.set(.644,.895,e*.955),i.rotation.y=e*.22,this.pa("dorr",e).add(n,i,qt([I(.82,.79,e*.76),I(.78,.845,e*.83),I(.73,.875,e*.92)],.02,X.svart,12));for(let r=0;r<4;r++){let o=.43+r*.075,a=-.8-r*.012,l=fn(.02,.2-r*.012,.012,X.kol,0,0);l.scale.z=3,t.add(E(l,a,o,e*(this.F.sideZ(a,o)-.004)))}}}inside(){let t=this.inre=new ut,e=it({color:"#15171b",roughness:.8}),n=it({color:"#2a2e35",roughness:.55,clearcoat:.2}),i=it({color:"#b3261e",roughness:.6});this.body.add(t),t.add(E(D(1.5,.05,1.36,.02,e),.1,.19,0),E(D(.08,.52,1.36,.02,e),-.6,.46,0));let r=D(.34,.2,1.3,.08,e);t.add(E(r,.8,.7,0)),t.add(E(D(.95,.16,.22,.05,e),.12,.28,0));for(let c of[-.36,.36]){let h=new ut,u=D(.5,.13,.44,.06,n),p=D(.15,.6,.42,.07,n),f=D(.1,.16,.22,.05,n);p.rotation.z=.3,f.rotation.z=.26,h.add(E(u,.02,.33,0),E(p,-.3,.6,0),E(f,-.4,.945,0));for(let g of[-.19,.19]){let x=D(.18,.44,.05,.06,i);x.rotation.z=.3,h.add(E(x,-.26,.58,g))}h.position.z=c,t.add(h)}let o=new K(new me(.135,.016,10,32),X.svart);o.rotation.set(0,Math.PI/2,0),o.rotation.z=0;let a=new ut;a.add(o,E(D(.03,.05,.26,.01,X.svart),0,0,0)),a.rotation.z=-.42,t.add(E(a,.48,.72,-.36));let l=this.forare=Hi();l.position.z=-.36,oe(t),t.add(l)}lampplats(){let t=[];for(let e of[-1,1])t.push(["ind",.1,.022,[3,.475,e*.62],[-1,0,0],.5,"#ff9a20"],["ind",.13,.026,[-3,.625,e*.6],[1,0,0],.5,"#ff9a20"],["rev",.1,.03,[-3,.56,e*.42],[1,0,0],.55,"#ffffff"],["dimF",.07,.05,[3,.27,e*.53],[-1,0,0],.6,"#fff0b0"]);return t.push(["dimR",.16,.03,[-3,.33,0],[1,0,0],.6,"#ff2a18"]),t}get spegelBlink(){return[.775,.905,1.04]}get skenF(){return[2.02,.6,.62]}get skenB(){return[-2.34,.73,.58]}lampor(){let t=this.L={ind:lc("#8a4a10","#ff8a10"),rev:lc("#cfd6de","#ffffff"),dimF:lc("#d8dde0","#fff2c0"),dimR:lc("#5a0c0a","#ff1a10")},e=this.body;this.fl={ind:[],rev:[],dimF:[],dimR:[]};let n=(a,l,c,h,u,p,f)=>{let g=this.hit(h,u),x=D(.02,c,l,c*.4,t[a]);x.position.copy(g),x.rotation.y=u[2]?Math.atan2(-u[0],-u[2])-Math.PI/2:0,e.add(x);let d=Cs(f,p);d.position.copy(g).add(I(...u).normalize().multiplyScalar(-.05)),e.add(d),this.fl[a].push(d)};this.lampplats().forEach(a=>n(...a));let[i,r,o]=this.spegelBlink;for(let a of[-1,1])(this.F.spegelPa?this.pa("dorr",a):e).add(E(D(.05,.018,.012,.008,t.ind),i,r,a*o));this.fram=[-1,1].map(a=>{let l=Cs("#eaf4ff",.75);return e.add(E(l,this.skenF[0],this.skenF[1],a*this.skenF[2])),l}),this.bak=[-1,1].map(a=>{let l=Cs("#ff2418",.8);return e.add(E(l,this.skenB[0],this.skenB[1],a*this.skenB[2])),l})}arken(t,e){ev(t,e)}set(t,e){e=e||{},this.c=t,this.st=e;let n=new Ht($x[t.color]||t.color),i=n.r*.3+n.g*.6+n.b*.1;this.lacks.forEach(v=>{v.color.copy(n),v.metalness=i>.6?.08:this.metall});let{WX:r,WR:o,ARCH:a}=this.F,l=this.K=(v,T,C)=>{T=JSON.stringify(T),this.key[v]!==T&&(this.key[v]=T,C())},c=e.lights&&e.lights!=="av",h=t.sp_tak==="cab";l("ark",[t.livery,t.sp_tak==="glas",t.head,t.tail,t.engine,t.sp_front,t.sp_monster,t.sp_farg2,t.sp_nr,t.sp_modell==="led"],()=>{let v=this.sheets;Object.values(v).forEach(T=>T.clear()),this.arken(v,t),Object.values(v).forEach(T=>T.done())});let u=Kx[t.wheels],p=(1+(t.wsize||0)*.1)*(u==="terrang"?1.08:1),f=o.map(v=>v*p),g=t.height||0,x=g>0?g*.075:g*.028,d=a.map((v,T)=>Math.min(v+.035,Math.max(v,f[T]+.035))),_=Math.max(x,...f.map((v,T)=>2*v-(o[T]+d[T]-.015)+(g>0?x:0)*(p>1.05?1:0)));this.lift=p>1.02&&!this.F.fri?_:x,this.body.position.y=this.lift;let m=this.F.fri||this.lift>.05,y=this.hjulM;if(this.susp.visible=m,l("hjul",[u,p],()=>{this.wheels.clear(),this.spin=[],r.forEach((v,T)=>{let C=[u,f[T],y[T][1]].join();au.has(C)||au.set(C,[oe(Er(u,f[T],y[T][1],jx[u],X.svart)),oe(tp(f[T]))]);let[R,U]=au.get(C);for(let G of[-1,1]){let F=R.clone(),V=new ut;V.add(F,U.clone()),V.position.set(v,f[T],G*y[T][0]),G<0&&(V.rotation.y=Math.PI),this.wheels.add(V),this.spin.push([F,G])}})}),l("hus",d,()=>{this.hjulhus(d),oe(this.arch)}),l("fjader",[m,this.lift,f],()=>{this.susp.clear(),m&&(this.fjadring(f,d),oe(this.susp))}),l("delar",[t.wing,t.hood,t.sp_kapa,t.sp_modell],()=>{this.parts.clear(),this.vinge(t.wing),oe(this.parts);let v=this.parts;this.parts=this.hv,this.hv.clear(),this.huv(t.hood),this.parts=v,oe(this.hv)}),this.egna(t,e,l),l("ror",t.engine,()=>{this.pipes.clear(),this.avgas(t.engine),oe(this.pipes)}),l("taklampa",[t.roof,h],()=>{this.taket.clear(),this.tl=null,this.takdel(t.roof,h),oe(this.taket)}),l("lyktor",[t.head,t.head==="pop"&&c],()=>{this.framl.clear(),this.lyktor(t.head,c),oe(this.framl)}),l("motor",t.engine,()=>this.motorn(t.engine)),this.U.uCab.value=h?1:0,this.deck.visible=h,this.F.DORR&&this.deck.isMesh){let v=h?this.pa("motor").parent:this.body;this.deck.parent!==v&&v.add(this.deck)}if(this.stall(),this.forare.visible=!!e.drive||h,this.bage)this.bage.visible=h;else if(h){this.bage=new ut;for(let v of[-.34,.34])this.bage.add(qt([I(-.62,.82,v-.16),I(-.62,1,v-.15),I(-.63,1.07,v),I(-.62,1,v+.15),I(-.62,.82,v+.16)],.02,X.krom,30));this.body.add(this.bage)}this.U.uTxt.value=["racing","polis","taxi"].includes(t.livery)?1:0;let M=e.lights==="hel";this.U.uLit.value=c?M?5:3:.1,this.U.uLitR.value=c?2.6:.28,this.fram.forEach(v=>{v.visible=c,v.scale.setScalar(M?.8:.5)}),this.bak.forEach(v=>{v.visible=c}),this.lyktM&&(this.lyktM.emissiveIntensity=c?M?4:2.6:.05),this.xM&&(this.xM.emissiveIntensity=c?3:.05);let S=(v,T)=>{this.L[v].emissiveIntensity=T?4:0,this.fl[v].forEach(C=>{C.visible=!!T})};S("dimF",e.fogF),S("dimR",e.fogR),this.blink(e);let b=t.neon&&t.neon!=="ingen"&&e.neon!==!1?Jx[t.neon]:null;this.neonCol=b,this.neon.forEach(v=>{v.visible=!!b,b&&v.material.color.set(b).lerp(new Ht("#fff"),.45)})}blink(t){let e=(n,i)=>{this.L[n].emissiveIntensity=i?5:0,this.fl[n].forEach(r=>{r.visible=!!i})};e("ind",t.ind),e("rev",t.rev),this.tl&&this.tl.forEach(([n,i,r])=>{let o=t.roof&&(r==="s"||r===(t.fas?"b":"a"));n.emissiveIntensity=o?r==="s"&&n.emissiveMap?.85:r==="s"&&!i?.55:this.c.roof==="gult"?1.6:3:.12,i&&(i.visible=!!o)})}dirt(t){this.U.uMud.value.forEach((e,n)=>{let i=t[n];i?e.set(i[0],i[1],i[2],i[3]):e.w=0})}rulla(t){this.spin.forEach(([e,n])=>{e.rotation.z=-t*n}),(this.slapSpin||[]).forEach(([e,n])=>{e.rotation.z=-t*(this.slapK||1.2)*n})}egna(t,e,n){n("kjol",[t.sp_kjol],()=>{this.kjol.clear(),this.kjolar(t.sp_kjol),oe(this.kjol)})}hjulhus(t){let e=this.arch,{WX:n,WR:i,sideZ:r,kantY:o}=this.F;e.clear(),this.U.uA0.value.set(n[0],i[0],t[0]),this.U.uA1.value.set(n[1],i[1],t[1]);let a=new Mi({color:"#0a0b0c",roughness:1,side:Ie}),l=new un({color:"#050506",side:Ie});n.forEach((c,h)=>{for(let u of[-1,1]){{let d=t[h]+.012,_=Math.asin(Math.max(-1,(o-i[h])/d)),m=new nn;m.absarc(0,0,d,_,Math.PI-_,!1),m.closePath(),e.add(E(new K(new vo(m,30),l),c,i[h],u*.5))}let p=[];for(let d=0;d<=44;d++){let _=-.42+(Math.PI+.84)*d/44,m=c+Math.cos(_)*t[h],y=i[h]+Math.sin(_)*t[h];y>o&&p.push(I(m,y,u*(r(m,y)-.003)))}e.add(new K(new dn(new rn(p),80,.0085,8),this.lack));let f=[],g=[];p.forEach((d,_)=>{if(f.push(d.x,d.y,d.z,d.x,d.y,u*.5),_){let m=(_-1)*2;g.push(m,m+1,m+2,m+1,m+3,m+2)}});let x=new Se;x.setAttribute("position",new Vt(f,3)),x.setIndex(g),x.computeVertexNormals(),e.add(new K(x,a))}})}fjadring(t,e){let{WX:n,WR:i}=this.F,r=it({color:"#f28a1e",roughness:.3,metalness:.4,clearcoat:1});n.forEach((o,a)=>{let l=t[a]*.9,c=i[a]+e[a]+this.lift-.02,h=c-l;for(let u of[-1,1]){let p=[];for(let x=0;x<=90;x++){let d=x/90*6.283*6;p.push(I(o+Math.cos(d)*.06,l+h*x/90,u*.6+Math.sin(d)*.06))}this.susp.add(new K(new dn(new rn(p),150,.013,7),r));let f=new K(new pe(.03,.03,h,16),X.alu);this.susp.add(E(f,o,l+h/2,u*.6));let g=new K(new pe(.035,.035,.34,14),X.svart);g.rotation.x=Math.PI/2,this.susp.add(E(g,o,t[a],u*.58))}})}vinge(t,e,n){let i=new ut,r=this.lack,o=X.kol;if(this.parts.add(i),i.position.set(e||0,n||0,0),t==="lapp"){let l=fn(1.35,.22,.028,r,.16,-.05);l.rotation.z=-.12,i.add(E(l,-2.09,.905,0))}let a=(l,c,h,u,p)=>{for(let f of[-1,1])i.add(Pe([[l-h,c-u],[l+h*.75,c-u*.7],[l+h,c+u*.3],[l+h*.6,c+u],[l-h*.9,c+u*1.05]],f*p,.012,r,.004))};if(t==="hog"){let l=fn(1.62,.3,.042,r,.1,.05);l.rotation.z=-.1,i.add(E(l,-2,1.16,0));for(let c of[-1,1])i.add(Pe([[-1.98,.84],[-1.78,.86],[-1.9,1.02,-1.92,1.15],[-2.06,1.15],[-2.08,1,-1.98,.84]],c*.5,.016,o));a(-2,1.165,.17,.06,.815)}if(t==="dubbel"){for(let[l,c,h]of[[1.12,.3,-2],[1.27,.17,-2.1]]){let u=fn(1.62,c,.034,l>1.2?o:r,.14,0);u.rotation.z=-.14,i.add(E(u,h,l,0))}for(let l of[-1,1])i.add(Pe([[-1.98,.84],[-1.78,.86],[-1.94,1.11],[-2.06,1.11]],l*.46,.016,o));a(-2.03,1.18,.19,.13,.815)}if(t==="gt"){let l=fn(1.86,.33,.045,o,.12,.03);l.rotation.z=-.12,i.add(E(l,-2.12,1.36,0));for(let c of[-1,1])i.add(Pe([[-1.72,.86],[-1.56,.88],[-1.72,1.2,-1.98,1.44],[-2.08,1.48,-2.14,1.4],[-2.08,1.375],[-1.84,1.2,-1.72,.86]],c*.42,.018,X.alu));a(-2.13,1.37,.2,.12,.935)}}huv(t,e,n,i){let r=new ut,o=this.F.topY;if(e=e||0,n=n||0,i=i||0,this.parts.add(r),t==="scoop"){let a=new K(new Je(1,40,20,0,6.283,0,1.571),this.lack);r.position.set(e,n,0),r.rotation.z=0,a.scale.set(.34,.1,.21),a.rotation.z=-.18+i,r.add(E(a,1.42,.685,0));let l=ie(1,X.inre,28,14);l.scale.set(.05,.042,.155),r.add(E(l,1.725,.672,0));for(let c of[.66,.684])r.add(E(D(.012,.006,.27,.002,X.krom),1.772,c,0))}if(t==="kupol"){let a=new K(new Je(1,48,22,0,6.283,0,1.571),this.lack);r.position.set(e,n,0),a.scale.set(.48,.1,.34),a.rotation.z=-.16+i,r.add(E(a,1.42,.672,0));for(let l of[-1,1])r.add(qt([I(1.05,.765,l*.1),I(1.35,.778,l*.11),I(1.65,.715,l*.1)],.008,X.krom,20))}if(t==="ventiler")for(let a of[-1,1])for(let l=0;l<4;l++){let c=1.62+e-l*.1,h=fn(.26,.075,.012,X.kol,.1,0);h.rotation.z=.16+i,h.rotation.y=a*.15,r.add(E(h,c,o(c,.3)+.012,a*.3))}}kjolar(t){let e=this.kjol,n=t==="farg"?this.lack:X.kol,i=t==="race",r=i?.1:.125;e.add(Rr(i?[[1.7,.84],[2.12,.88,2.4,.66],[2.62,.38,2.64,0],[2.62,-.38,2.4,-.66],[2.12,-.88,1.7,-.84]]:[[1.7,.8],[2.1,.82,2.32,.62],[2.5,.36,2.52,0],[2.5,-.36,2.32,-.62],[2.1,-.82,1.7,-.8]],r,.018,n));let o=i?.07:0;for(let a of[-1,1])if(e.add(Rr([[-.9,a*.86],[.92,a*.86],[.9,a*(.93+o),.8,a*(.945+o)],[-.75,a*(.955+o)],[-.88,a*(.95+o),-.9,a*.86]],r-.007,.022,n)),i){e.add(Pe([[-.86,.1],[-.62,.1],[-.8,.26],[-.88,.27]],a*1.015,.012,n,.003));for(let l of[1,1])e.add(qt([I(2.3,.13,a*.42),I(2.27,.26,a*.42)],.008,X.alu,6));e.add(fn(.22,.2,.014,n,.15,0)),e.children[e.children.length-1].position.set(2.02,.36,a*.93),e.children[e.children.length-1].rotation.z=.25}e.add(Rr([[-1.75,-.72],[-2.27-o,-.7],[-2.27-o,.7],[-1.75,.72]],.19-o*.4,.016,n));for(let a=-3;a<=3;a++)e.add(Pe([[-2.29-o,.3],[-1.8,.22],[-1.8,.14],[-2.27-o,.18-o*.5]],a*.17,.008,i?X.alu:X.kol,.002))}avgas(t){let e={el:0,v6:1,v8:2,v12:4,diesel:1}[t],n=t==="diesel"?1.5:e===4?.8:1;({0:[],1:[0],2:[-.13,.13],4:[-.26,-.15,.15,.26]})[e].forEach(r=>{let o=Ke([[.045,-.08],[.052,.07],[.056,.075],[.052,.08],[.044,.06],[.04,-.06]],t==="diesel"?X.alu:X.krom,40);o.rotation.set(0,0,Math.PI/2),o.scale.set(n,1,n),this.pipes.add(E(o,-2.31,.43,r));let a=new K(new Pn(.043*n,24),X.inre);a.rotation.y=-Math.PI/2,this.pipes.add(E(a,-2.365,.43,r))})}takPlats(t,e){return e?[-.62,1.075]:[-.12,1.158]}takdel(t,e){let n=this.taket,[i,r]=this.takPlats(t,e),o=this.tl=[],a=(c,h,u,p)=>n.add(E(c,i+h,r+u,p));if(t==="inget")return;let l=(c,h,u,p)=>{let f=new we({color:c,roughness:.12,clearcoat:1,emissive:h,emissiveIntensity:.12});return o.push([f,p,u]),f};if(t==="blaljus"&&(a(D(.16,.025,1.02,.01,X.svart),0,.015,0),[[-1,"a"],[1,"b"]].forEach(([c,h])=>{let u=Cs("#3a80ff",1.5),p=D(.2,.085,.42,.04,l("#123c9c","#1e6bff",h,u));a(p,0,.07,c*.27),a(u,.05,.09,c*.3)}),a(D(.19,.075,.1,.02,X.alu),0,.065,0)),t==="gult"){let c=Cs("#ffa020",1.5),h=new K(new mr(.075,.06,10,28),l("#c25a08","#ff8a10","a",c));a(Ke([[0,.03],[.1,.03],[.115,0],[.115,-.01]].reverse(),X.svart,36),0,.012,0),n.children[0].rotation.set(0,0,0),a(h,0,.1,0),a(c,0,.12,0)}if(t==="ramp"&&(a(qt([I(0,-.03,-.5),I(0,.06,-.48),I(0,.07,0),I(0,.06,.48),I(0,-.03,.5)],.016,X.svart,40),0,0,0),[-.36,-.12,.12,.36].forEach(c=>{let h=Cs("#fff3c8",.9),u=new K(new pe(.088,.062,.1,32),X.svart);u.rotation.z=-Math.PI/2,a(u,.03,.135,c);let p=new K(new me(.083,.009,10,36),X.krom);p.rotation.y=Math.PI/2,a(p,.082,.135,c);let f=ie(1,l("#dfe4e8","#fff6d8","s",h),28,14);f.scale.set(.022,.078,.078),a(f,.08,.135,c),a(h,.13,.135,c)})),t==="box"){let c=new Je(1,48,28),h=c.attributes.position,u=(f,g)=>Math.sign(f)*Math.abs(f)**g;for(let f=0;f<h.count;f++)h.setXYZ(f,u(h.getX(f),.55)*(h.getX(f)>0?.62:.56),u(h.getY(f),.7)*.13*(1-Math.max(0,h.getX(f))*.35),u(h.getZ(f),.5)*.36);c.computeVertexNormals(),a(new K(c,it({color:"#15181c",roughness:.25,metalness:.2,clearcoat:1})),-.05,.17,0);let p=new K(new me(1,.012,6,60),X.alu);p.rotation.x=Math.PI/2,p.scale.set(.56,.37,.5),a(p,-.06,.155,0);for(let f of[-.3,.28])a(D(.05,.03,1,.01,X.alu),f,.02,0)}if(t==="taxi"){let c=ln(256,96),h=c.getContext("2d");h.fillStyle="#ffc51c",h.fillRect(0,0,256,96),h.fillStyle="#15171b",h.font="900 72px Arial, sans-serif",h.textAlign="center",h.textBaseline="middle",h.fillText("TAXI",128,52);let u=new $e(c);u.colorSpace=Ue;let p=Cs("#ffb820",.9),f=new we({map:u,emissiveMap:u,emissive:"#ffffff",emissiveIntensity:.12,roughness:.3,clearcoat:1}),g=it({color:"#ffc51c",roughness:.3,clearcoat:1,emissive:"#ffc51c",emissiveIntensity:.12});o.push([f,p,"s"],[g,null,"s"]),a(D(.18,.16,.56,.05,g),0,.105,0);for(let x of[-1,1]){let d=new K(new In(.44,.125),f);d.rotation.y=x*Math.PI/2,a(d,x*.1035,.105,0)}a(D(.1,.03,.5,.01,X.svart),0,.015,0),a(p,0,.12,0)}}lyktor(t,e){let n=this.framl;if(this.lyktM=null,!["rund","dubbel","pop"].includes(t))return;let i=this.lyktM=new we({color:"#e9eef2",roughness:.12,metalness:.1,clearcoat:1,emissive:"#fff4d8",emissiveIntensity:.05}),r=this.F.topY,o=(a,l,c,h)=>{let u=r(a,l),p=I(-(r(a+.02,l)-r(a-.02,l))/.04,1,-(r(a,l+.02)-r(a,l-.02))/.04*1).normalize().lerp(I(1,0,0),h).normalize(),f=new ut;f.position.set(a,u,l),f.quaternion.setFromUnitVectors(I(0,0,1),p);let g=new K(new me(c,c*.14,12,40),X.krom),x=ie(1,i,32,18),d=new K(new pe(c*1.05,c*1.15,c*1.4,36),this.lack);x.scale.set(c*.95,c*.95,c*.38),d.rotation.x=Math.PI/2,d.position.z=-c*.72,f.add(g,x,d),n.add(f)};for(let a of[-1,1])if(t==="rund"&&o(1.9,a*.665,.115,.55),t==="dubbel"&&(o(1.99,a*.6,.075,.55),o(1.8,a*.705,.075,.5)),t==="pop"&&e){let l=D(.24,.17,.34,.04,this.lack),c=r(1.72,.58);n.add(E(l,1.72,c+.055,a*.585));for(let h of[-.075,.075]){let u=ie(1,i,28,14);u.scale.set(.03,.058,.058),n.add(E(u,1.838,c+.065,a*.585+h))}n.add(E(D(.012,.145,.31,.03,X.svart),1.836,c+.06,a*.585))}}};function ui(s,t,e,n,i,r,o){let[a,l]=s.map(e,n);s.g.fillStyle=r,s.g.font=`900 ${i}px Arial, sans-serif`,s.g.textAlign="center",s.g.textBaseline="middle",o&&(s.g.lineWidth=o,s.g.strokeStyle="#fff",s.g.lineJoin="round",s.g.strokeText(t,a,l)),s.g.fillText(t,a,l)}function Wi(s,t,e){let n=s.side,i=s.top,r=s.front,o=s.rear,a=ui,l=-2.6,c=2.8,h=(x,d,_,m)=>{let[y,M]=i.map(d,0);i.g.save(),i.g.translate(y,M),i.g.rotate(Math.PI/2),i.g.scale(1,-1),i.g.fillStyle=m,i.g.font=`900 ${_}px Arial, sans-serif`,i.g.textAlign="center",i.g.textBaseline="middle",i.g.fillText(x,0,0),i.g.restore()},u=(x,d,_)=>{i.fill([[l,x],[c,x],[c,d],[l,d]],_),[r,o].forEach(m=>m.fill([[x,0],[d,0],[d,2],[x,2]],_))},[p,f]=e.rad||[.2,.11],g=e.rb||.3;if(t==="racing"){for(let _ of[-p,p])u(_-f,_+f,"#f6f7f9");if(e.utanText)return;let[x,d]=n.map(e.tx,e.ty);n.g.fillStyle="#f6f7f9",n.g.beginPath(),n.g.arc(x,d,e.px*.66,0,7),n.g.fill(),a(n,"7",e.tx,e.ty-.005,e.px,"#14161a")}if(t==="flammor"){let[x,d,_,m]=e.fl,y=S=>S.map((b,v)=>v%2?b*_+m:b*x+d),M=(S,b,v)=>{let T=n.g.createLinearGradient(n.map(2.3,0)[0],0,n.map(-.9,0)[0],0);T.addColorStop(0,b),T.addColorStop(1,v),n.g.fillStyle=T;let C=[[2.4,.16+S],[2.4,.75-S]];[[1.7,.74,.72,.7],[1.2,.62,.95,.6],[.6,.6,-.05,.66],[.6,.54,.55,.49],[.2,.5,-.62,.5],[.2,.42,.42,.39],[.1,.34,-.35,.3],[.6,.26,1,.19]].forEach(R=>C.push([R[0],R[1]-S*.5,R[2]+S*2.4,R[3]])),n.path(C.map(y))(n.g),n.g.fill()};M(0,"#ff7a00","#e01800"),M(.035,"#ffb800","#ff6a00");for(let S of[-1,1]){let b=(v,T)=>i.fill([[2.65,S*(.1+v)],[2.65,S],[1.5,S*.9,.95+v*3,S*.78],[1.5,S*.74,1.65,S*.66],[1.2+v*2,S*.6,.75+v*5,S*.48],[1.5,S*.46,1.75,S*.36],[1.5,S*.28,1.2+v*3,S*(.16+v)],[1.9,S*(.14+v),2.65,S*(.1+v)]].map(C=>C.map((R,U)=>U%2?R:R+(e.hfl||0))),T);b(0,"#f04800"),b(.035,"#ffa800")}r.fill([[-1,0],[-.1,0],[-.1,2],[-1,2]],"#ffa800"),r.fill([[1,0],[.1,0],[.1,2],[1,2]],"#ffa800")}if(t==="polis"){for(let x=0;x<17;x++)for(let d=0;d<2;d++){let _=e.tx+(x-8.5)*.28,m=e.by+d*.1;n.fill([[_,m],[_+.28,m],[_+.28,m+.1],[_,m+.1]],(x+d)%2?"#1553b8":"#ffdf1c")}e.utanText||a(n,"POLIS",e.tx,e.tty||e.ty-.055,e.px,"#0d3f96",8),h("POLIS",e.hx,e.opx||92,"#0d3f96")}if(t==="taxi"){for(let x=0;x<48;x++)for(let d=0;d<2;d++){let _=e.tx+(x-24)*.1,m=e.by+.03+d*.05;(x+d)%2&&n.fill([[_,m],[_+.1,m],[_+.1,m+.05],[_,m+.05]],"#15171b")}e.utanText||a(n,"TAXI",e.tx,e.tty||e.ty-.05,e.px*1.04,"#15171b",8),h("TAXI",e.hx,e.opx||100,"#15171b")}if(t==="rand"){let x=e.by-.1;n.fill([[l,x],[c,x],[c,x+.17],[l,x+.17]],"#f6f7f9"),n.fill([[l,x+.04],[c,x+.04],[c,x+.075],[l,x+.075]],"#17191d"),u(-g,g,"#f6f7f9");for(let d of[-g*1.2,g*1.2])i.fill([[l,d-.022],[c,d-.022],[c,d+.022],[l,d+.022]],"#17191d")}}var Xi={el:["EL","#12a3a0"],v6:["V6","#e06c10"],v8:["V8","#d3201c"],v12:["V12","#7a35c8"],diesel:["D","#39424d"]};function ev(s,t){let e=s.side,n=s.top,i=s.front,r=s.rear,o="#070b10",a="rgba(0,0,0,.92)",l=ui;Wi(s,t.livery,{tx:.1,ty:.47,px:96,by:.53,hx:1.45,fl:[1,0,1,0]});let c=[[.86,.815],[.62,1,.22,1.085],[-.1,1.115,-.42,1.085],[-.5,.92,-.5,.835],[.2,.8,.86,.815]],h=[[-.56,.84],[-.555,.95,-.5,1.07],[-.85,1.02,-1.18,.925],[-1,.855,-.56,.84]];e.fill(c,o,Ye),e.fill(h,o,re),[c,h].forEach(m=>e.line(m,"#050607",.022,te,!0)),e.line([[-.53,.83],[-.535,.95,-.47,1.09]],"#050607",.055,te),e.line([[.93,.8],[.99,.55,.86,.25],[.8,.2,.7,.195],[-.42,.195],[-.6,.3,-.6,.52],[-.58,.72,-.5,.83]],a,.011,Ce),e.line([[-.42,.7],[-.24,.705]],"rgba(0,0,0,.75)",.03,te),e.line([[-.415,.703],[-.245,.708]],"#c9ced4",.01),e.fill([[-.6,.74],[-.7,.56,-.7,.3],[-.92,.3],[-.98,.52,-.9,.7],[-.76,.78,-.6,.74]],"#030404",te),e.line([[-.6,.74],[-.7,.56,-.7,.3]],"rgba(255,255,255,.35)",.006),e.line([[-1.92,.5],[-2.3,.51]],a,.009,Ce);{let[m,y]=Xi[t.engine],[M,S]=e.map(-1.96,.6);e.g.fillStyle="#f4f6f8",e.g.beginPath(),e.g.roundRect(M-44,S-17,88,34,9),e.g.fill(),l(e,m,-1.96,.598,30,y),l(r,m,0,.6,1,y)}let u=t.head,p=m=>[[1.88,m*.74],[1.7,m*.8,1.55,m*.8],[1.7,m*.66,1.98,m*.56],[2.12,m*.54,2.16,m*.6],[2.04,m*.7,1.88,m*.74]],f=["rund","dubbel","pop"].includes(u);f||(e.fill([[1.8,.555],[1.98,.52,2.13,.425],[2.02,.43,1.84,.5]],"#06080a",re),e.line([[1.86,.515],[1.98,.487,2.09,.437]],u==="ogon"?"#fff0c0":"#ffffff",.012,Xt));for(let m of[-1,1]){if(u==="pop"&&n.line([[1.6,m*.42],[1.6,m*.75],[1.84,m*.75],[1.84,m*.42]],a,.009,Ce,!0),f||n.fill(u==="ogon"?[[1.9,m*.78],[1.7,m*.83,1.5,m*.8],[1.66,m*.56,1.94,m*.42],[2.12,m*.46,2.17,m*.6],[2.06,m*.74,1.9,m*.78]]:p(m),"#06080a",re),u==="ogon"&&(n.fill([[1.88,m*.745],[1.74,m*.79,1.58,m*.785],[1.76,m*.68,2.1,m*.6],[2.02,m*.72,1.88,m*.745]],"#fff2cc",Xt),n.line([[1.54,m*.77],[1.72,m*.585,1.98,m*.46]],"#ff9a20",.01,Xt)),u==="smal"&&n.line([[1.62,m*.775],[1.8,m*.7,2.1,m*.585]],"#ffffff",.017,Xt),u==="matris"){n.line([[1.6,m*.782],[1.78,m*.735,1.94,m*.715]],"#dcecff",.008,Xt);for(let y=0;y<6;y++)for(let M=0;M<2;M++){let S=1.74+y*.058,b=m*(.715-y*.021-M*.042);n.fill([[S,b-.013],[S+.034,b-.013],[S+.034,b+.013],[S,b+.013]],"#f4faff",Xt)}}if(u==="smal"){let[y,M]=n.map(1.93,m*.655);[0,1].forEach(S=>{let b=y-S*44,v=M-m*S*14;n.g.fillStyle="#39424c",n.g.beginPath(),n.g.arc(b,v,17,0,7),n.g.fill(),n.g.fillStyle="#eef6ff",n.k.fillStyle=Xt,[n.g,n.k].forEach(T=>{T.beginPath(),T.arc(b,v,10,0,7),T.fill()})})}}let g=[[1.1,-.63],[1.2,0,1.1,.63],[.7,.6,.3,.5],[.36,0,.3,-.5],[.7,-.6,1.1,-.63]];if(n.fill(g,o,Ye),n.line(g,"#050607",.022,te,!0),t.sp_tak==="glas"){let m=[[.24,-.45],[.29,0,.24,.45],[-.45,.43],[-.45,-.43]];n.fill(m,o,Ye),n.line(m,"#050607",.022,te,!0)}n.fill([[-.7,-.41],[-.7,.41],[-1.62,.3],[-1.7,0,-1.62,-.3]],"#050709",re);for(let m=0;m<5;m++){let y=-.86-m*.155,M=.385-m*.018;n.fill([[y,-M],[y+.035,0,y,M],[y-.07,M-.01],[y-.035,0,y-.07,-M+.01]],"#16181c",te),n.line([[y,-M],[y+.035,0,y,M]],"rgba(255,255,255,.28)",.006)}for(let m of[-1,1])n.line([[1.22,m*.66],[1.55,m*.6,1.86,m*.43],[1.95,m*.3,1.99,0]],a,.01,Ce),n.line([[-1,m*.74],[-1.6,m*.72,-1.98,m*.66]],a,.01,Ce);n.line([[-1.98,-.66],[-2.02,0,-1.98,.66]],a,.01,Ce),i.fill([[-.34,.235],[.34,.235],[.4,.35],[-.4,.35]],"#040506",te);for(let m=0;m<4;m++)i.line([[-.37,.257+m*.026],[.37,.257+m*.026]],"#2a2f36",.006);i.line([[-.4,.358],[.4,.358]],"#c9ced4",.007);for(let m of[-1,1])i.fill([[m*.44,.21],[m*.58,.23],[m*.6,.32],[m*.48,.345]],"#040506",te);let x=t.tail,d="#ff1a14",_=(m,y,M)=>{let[S,b]=r.map(m,y);[[M,"#ff1a14",Xt],[M*.62,"#2a0305",re],[M*.3,"#ff1a14",Xt]].forEach(([v,T,C])=>{r.g.fillStyle=T,r.k.fillStyle=C,[r.g,r.k].forEach(R=>{R.beginPath(),R.arc(S,b,v,0,7),R.fill()})})};if(x==="stav"||x==="list"){if(r.fill([[-.9,.67],[.9,.67],[.88,.79],[-.88,.79]],"#120204",re),x==="stav")r.line([[-.84,.73],[.84,.73]],d,.026,Xt);else for(let m of[-1,1])r.line([[m*.84,.75],[m*.36,.75]],d,.02,Xt),r.line([[m*.84,.712],[m*.52,.712]],d,.014,Xt);e.fill([[-2.3,.76],[-1.93,.765],[-1.9,.72],[-2.3,.69]],"#2a0305",re),e.line([[-2.3,.73],[-1.95,.742]],d,.016,Xt)}if(x==="cirklar"){r.fill([[-.86,.655],[.86,.655],[.86,.8],[-.86,.8]],"#07080a",re);for(let m of[-1,1])_(m*.72,.727,32),_(m*.52,.727,32)}if(x==="rund")for(let m of[-1,1])_(m*.66,.725,44);if(x==="trekant")for(let m of[-1,1])r.fill([[m*.88,.64],[m*.88,.81],[m*.42,.8]],"#1a0304",re),r.line([[m*.84,.675],[m*.84,.785],[m*.53,.782]],d,.024,Xt,!0);r.fill([[-.8,.24],[.8,.24],[.74,.5],[.5,.53,.42,.53],[-.42,.53],[-.5,.53,-.74,.5]],"#0a0b0d",te),r.fill([[-.26,.555],[.26,.555],[.26,.645],[-.26,.645]],"#f3f5f7"),l(r,"BUS 777",0,.6,38,"#15171b")}Wn.VY={hel:[.62,.14,[0,.56,0],9],head:[.95,.16,[1.85,.52,.3],4.2],tail:[-2.15,.14,[-2.1,.66,.1],4.9],hood:[1,.42,[1.35,.66,0],4.7],roof:[.72,.2,[-.05,1.05,0],5.2],wing:[-2.45,.2,[-1.8,1,0],5.6],wheels:[.2,.05,[1.34,.36,.8],2.6],sp_tak:[.75,.3,[-.1,.92,0],6.4],sp_dorr:[.55,.12,[.2,.86,0],9.2],sp_kjol:[.7,.06,[.6,.32,.5],7.2]};Wn.LUCKVY={dorr:[.55,.16],motor:[-2.35,.42],bak:[.95,.4]};Wn.kon=[2.42,.52,.6];var nv=[-1.4,1.4],iv=[.4,.4],sv=[.47,.47],rv=-2.55,ov=2.75,av=2,lv=1.1,cv=[-2.2,-2,-1.4,-.7,0,.7,1.4,1.9,2.16,2.28],rp={y0:[.42,.36,.31,.29,.29,.29,.31,.33,.37,.42],z0:[.72,.76,.76,.78,.78,.78,.76,.76,.72,.66],y1:[.48,.43,.4,.37,.37,.37,.4,.42,.45,.48],z1:[.86,.915,.945,.925,.925,.925,.945,.925,.87,.79],y2:[.74,.74,.74,.72,.72,.72,.74,.72,.72,.72],z2:[.895,.95,.985,.955,.95,.955,.985,.955,.9,.82],y3:[1.09,1.09,1.085,1.075,1.07,1.065,1.06,1.03,.99,.95],z3:[.9,.955,.985,.975,.97,.97,.98,.945,.885,.8],y4:[1.15,1.155,1.15,1.145,1.14,1.135,1.13,1.1,1.055,1.01],z4:[.86,.915,.945,.94,.935,.93,.925,.885,.82,.74],y5:[1.17,1.175,1.17,1.165,1.16,1.155,1.145,1.115,1.07,1.02],z5:[.6,.62,.64,.64,.64,.64,.62,.6,.56,.5],y6:[1.18,1.185,1.18,1.175,1.17,1.175,1.17,1.14,1.09,1.035]},Ge={};for(let s in rp)Ge[s]=Be(cv,rp[s]);var cu=s=>bn([[Ge.y0(s),0],[Ge.y0(s),Ge.z0(s)*.6],[Ge.y0(s),Ge.z0(s)],[Ge.y1(s),Ge.z1(s)],[Ge.y2(s),Ge.z2(s)],[Ge.y3(s)-.1,Ge.z3(s)-.004],[Ge.y3(s),Ge.z3(s)+.008],[Ge.y3(s)+.012,Ge.z3(s)],[Ge.y4(s),Ge.z4(s)],[Ge.y4(s)+.006,Ge.z4(s)-.05],[Ge.y5(s),Ge.z5(s)],[Ge.y6(s),Ge.z5(s)*.45],[Ge.y6(s),0]],76),hv=(s,t)=>Gi(cu(s),t),ap=(s,t)=>Vi(cu(s),t),cn=(s,t,e,n,i,r,o,a,l)=>{let c=n<.6?1-o*(n/.6)**2.4:(1-o)*(1-(n-.6)/.4),h=r*(n<.6?Math.sin(n/.6*Math.PI/2):1);return s.map(u=>{let p=i+(u[0]-i)*c,f=u[1]*c;return[p,f,t+e*(h+a*Math.min(1,n*1.7)*(1-Math.min(1,(f/.8)**2)))+l*(p-i)*Math.min(1,n*1.7)]})},Xn=(s,t,e,n,i,r,o,a)=>{let l=[];if(r)for(let c=0;c<n;c++)l.push(-100-c);for(let c=0;c<=e;c++)l.push(s+(t-s)*c/e);if(o)for(let c=0;c<n;c++)l.push(100+c);return Ei(l,c=>Math.abs(c)<50?i(c):c<0?r(i(s),1-(-c-100)/n):o(i(t),(c-99)/n),a)},uv=()=>Xn(-2.2,2.28,170,14,cu,(s,t)=>cn(s,-2.2,-1,t,.76,.055,.1,.02,.015),(s,t)=>cn(s,2.28,1,t,.7,.085,.13,.055,-.05),76),hu=[-2.17,-1.95,-1.4,-.6,.1,.36,.62,.95,1.24],dv=Be(hu,[1.72,1.765,1.8,1.815,1.795,1.755,1.62,1.37,1.13]),op=Be(hu,[.83,.87,.9,.905,.9,.9,.885,.86,.82]),fv=Be(hu,[.68,.715,.735,.745,.735,.73,.72,.72,.72]),pv=s=>{let t=ap(s,Math.min(op(s),.9))-.05,e=dv(s),n=op(s),i=fv(s),r=Math.max(.02,e-t);return bn([[t,n+.015],[t+r*.2,n],[t+r*.5,n-(n-i)*.36],[t+r*.8,i+.05],[e-.06,i+.012],[e-.018,i-.05],[e-.003,i*.72],[e,i*.35],[e,0]],52)},mv=()=>Xn(-2.17,1.24,130,12,pv,(s,t)=>cn(s,-2.17,-1,t,1.13,.088,.07,.02,.13),null,52),gv={namn:"suv",WX:nv,WR:iv,ARCH:sv,X0:rv,X1:ov,Y1:av,Z1:lv,DORR:null,huvPa:"motor",spegelPa:1,luckor:[{g:"dorr",typ:"sida",z:.715,p:[[1,.52],[1.035,.8],[1.03,1.17],[.8,1.46],[.47,1.69],[.14,1.735],[-.325,1.735],[-.325,.47],[.88,.47]],nav:[1.02,.8,.92],vrid:(s,t,e)=>s.rotation.set(0,e*1.05*t,0)},{g:"dorr",typ:"sida",z:.715,p:[[-.326,1.735],[-.326,.47],[-.86,.47],[-.96,.6],[-1.09,.92],[-1.235,1],[-1.235,1.73]],nav:[-.33,.8,.95],vrid:(s,t,e)=>s.rotation.set(0,e*.95*t,0)},{g:"motor",typ:"topp",lim:.97,p:[[1.335,-.1],[1.335,.8],[1.75,.795],[2.05,.72],[2.2,.62],[2.255,.35],[2.262,-.1]],nav:[1.335,1.165,0],vrid:(s,t)=>s.rotation.set(0,0,1*t)},{g:"bak",typ:"bak",lim:-2.12,p:[[-.1,.68],[.71,.68],[.71,1.16],[.68,1.45],[.6,1.7],[-.1,1.7]],nav:[-2.16,1.71,0],vrid:(s,t)=>s.rotation.set(0,0,-1.55*t)}],txt:[.3,.74,.5,.18],emb:[-2,.92,.12,.045],hyttBak:-2.172,fram:2.284,bak:-2.204,botten:.4,ler:1,kantY:.33,kupe:"if(vP.x < .98 && vP.x > -2.08 && abs(vP.z) < .82 && n.y > .3 && vP.y > .98) discard;",topY:ap,sideZ:hv,bodyGeo:uv,cabGeo:mv};var di=class extends Wn{get F(){return gv}get metall(){return .12}arken(t,e){_v(t,e)}fixed(){let t=this.body,e=it({color:"#191b1f",roughness:.62,clearcoat:.15});for(let i of[-1,1]){let r=D(.1,.15,.21,.05,this.lack);r.rotation.y=i*.16;let o=D(.012,.12,.18,.02,X.krom);o.rotation.y=i*.16,this.pa("dorr",i).add(E(r,.93,1.275,i*1.03),E(o,.874,1.275,i*1.03),qt([I(.98,1.18,i*.87),I(.96,1.2,i*.93),I(.94,1.23,i*.98)],.024,X.svart,10)),t.add(qt([I(-1.92,1.775,i*.69),I(-1.84,1.855,i*.69),I(-1.6,1.868,i*.695),I(-.6,1.882,i*.7),I(-.05,1.872,i*.695),I(.12,1.85,i*.69),I(.2,1.782,i*.685)],.021,X.alu,60));for(let a of[-1.2,-.55])t.add(E(D(.09,.09,.035,.015,X.svart),a,1.835,i*.7));t.add(E(D(1.72,.055,.14,.02,e),0,.345,i*.95));for(let a=0;a<9;a++)t.add(E(D(.1,.008,.09,.003,X.alu),-.72+a*.18,.375,i*.965))}t.add(E(D(.1,.13,1,.04,X.alu),2.36,.455,0),E(D(.08,.12,1,.04,X.alu),-2.25,.46,0));for(let i of[-.45,.45]){let r=new K(new me(.045,.013,8,24),it({color:"#d3201c",roughness:.3,clearcoat:1}));r.rotation.y=Math.PI/2-.4,t.add(E(r,2.46,.56,i))}let n=new K(new Qn(.035,.11,4),X.svart);n.scale.set(1.9,1,.5),t.add(E(n,-1.86,1.81,0))}hjulhus(t){super.hjulhus(t);let{WX:e,WR:n,sideZ:i,kantY:r}=this.F,o=this.F.flareTopp||1.06,a=this.breddM||(this.breddM=it({color:"#191b1f",roughness:.6,clearcoat:.15,side:Ie}));e.forEach((l,c)=>{for(let h of[-1,1]){let u=[],p=[];for(let x=0;x<=56;x++){let d=-.36+(Math.PI+.72)*x/56,_=Math.cos(d),m=Math.sin(d);if([[t[c]-.004,-.03],[t[c]-.002,.03],[t[c]+.016,.044],[t[c]+.06,.04],[t[c]+.085,.022],[t[c]+.09,-.012]].forEach(([y,M])=>{let S=l+_*y,b=Math.max(r+.005,n[c]+m*y);u.push(S,b,h*(i(S,Math.min(o,b))+M))}),x)for(let y=0;y<5;y++){let M=x*6+y,S=M-6;p.push(S,M,S+1,S+1,M,M+1)}}let g=new Se;g.setAttribute("position",new Vt(u,3)),g.setIndex(p),g.computeVertexNormals(),this.arch.add(new K(g,a))}})}get motP(){return[1.76,.56,0,.88]}utrymmen(){let t=this.rum.motor,e=this.rum.bak,n=it({color:"#15171b",roughness:.85}),i=this.F.namn==="pickup"?.07:0,r=1.77+i;t.add(E(D(.96,.02,1.5,.01,n),r,.52+i,0),E(D(.03,.6,1.56,.01,n),1.3+i*2,.82+i,0),E(D(.05,.4,1.1,.015,X.svart),2.21+i*.5,.76+i,0));for(let c=0;c<7;c++)t.add(E(D(.008,.36,.012,.003,X.alu),2.18+i*.5,.76+i,-.45+c*.15));for(let c of[-1,1])t.add(E(D(.94,.03,.2,.012,n),r,.93+i,c*.7));if(t.add(E(D(.26,.2,.17,.02,it({color:"#20242a",roughness:.5})),1.5+i,1.02+i*.8,.62),E(D(.265,.03,.175,.01,it({color:"#e8473c",roughness:.4})),1.5+i,1.115+i*.8,.62),E(D(.18,.16,.16,.04,it({color:"#e9eef0",roughness:.3,transparent:!1})),1.52+i,1.01+i*.8,-.62),E(new K(new pe(.035,.035,.03,20),it({color:"#2f6fd6",roughness:.4})),1.52+i,1.1+i*.8,-.62),E(new K(new pe(.03,.03,.03,20),it({color:"#f5c02e",roughness:.4})),1.95+i,1+i*.8,.6),qt([I(2.17,1+i*.6,.3),I(2.05,1.05+i*.6,.32),I(1.98,.98+i,.2)],.025,X.gummi,16)),i)return;e.add(E(D(.62,.02,1.4,.01,n),-1.8,.665,0)),this.packning(e,[[-1.74,.83,-.38,.34,.3,.52,"#7a4a28"],[-1.72,.78,.22,.3,.2,.46,"#2f5fae"],[-1.72,.95,.22,.24,.13,.34,"#43a55a"]]);let o=it({color:"#f4f6f8",roughness:.5}),a=it({color:"#17191d",roughness:.6}),l=ie(.115,o,28,18);e.add(E(l,-2,.79,.56));for(let c=0;c<9;c++){let h=c*2.4,u=1-c/4.2,p=Math.sqrt(Math.max(0,1-u*u)),f=ie(.034,a,10,8);e.add(E(f,-2+Math.cos(h)*p*.092,.79+u*.092,.56+Math.sin(h)*p*.092))}}inside(){let t=this.inre=new ut,e=it({color:"#15171b",roughness:.8}),n=it({color:"#3a3027",roughness:.55,clearcoat:.2}),i=it({color:"#5a4a3b",roughness:.55});this.body.add(t),t.add(E(D(3.1,.05,1.56,.02,e),-.52,.52,0),E(D(.4,.3,1.56,.1,e),.98,1.06,0),E(D(1,.16,.22,.05,e),.25,.74,0),E(D(.05,.13,.22,.02,it({color:"#101a2a",roughness:.1,emissive:"#1c4f8a",emissiveIntensity:.5})),.775,1.13,0));let r=(p,f,g)=>{let x=new ut,d=D(.16,.6,g,.07,n),_=D(.1,.15,Math.min(g,.26),.05,n),m=D(.1,.46,g*.7,.04,i);d.rotation.z=m.rotation.z=.16,_.rotation.z=.12,x.add(E(D(.52,.15,g,.06,n),.04,.8,0),E(d,-.25,1.1,0),E(_,-.33,1.47,0),E(m,-.17,1.09,0)),x.position.set(p,0,f),t.add(x)};for(let p of[-.38,.38])r(.22,p,.46);for(let p of[-.46,0,.46])r(-.78,p,.42);let o=new ut,a=new K(new me(.16,.018,10,32),X.svart);a.rotation.y=Math.PI/2,o.add(a,D(.03,.06,.3,.01,X.svart)),o.rotation.z=-.42,t.add(E(o,.7,1.17,-.38)),oe(t);let l=this.forare=new ut,c=Hi("#e6b48c","#3a2418","#3f8f5a",!1),h=Hi("#f0c8a0","#d9a13a","#e8473c",!1,!1),u=Hi("#c98a5e","#1c1614","#f5c02e",!1,!1);c.position.set(.24,.64,-.38),h.scale.setScalar(.84),h.position.set(-.76,.74,.46),u.scale.setScalar(.84),u.position.set(-.76,.72,-.46),l.add(c,h,u),t.add(l)}lampplats(){let t=[];for(let e of[-1,1])t.push(["ind",.12,.03,[3.2,.7,e*.66],[-1,0,0],.5,"#ff9a20"],["ind",.1,.045,[-3.2,.93,e*.77],[1,0,0],.5,"#ff9a20"],["rev",.1,.04,[-3.2,.865,e*.77],[1,0,0],.55,"#ffffff"],["dimF",.1,.055,[3.2,.54,e*.6],[-1,0,0],.6,"#fff0b0"]);return t.push(["dimR",.16,.035,[-3.2,.57,-.45],[1,0,0],.6,"#ff2a18"]),t}get spegelBlink(){return[.985,1.275,1.07]}get skenF(){return[2.52,.87,.6]}get skenB(){return[-2.36,1.02,.74]}takPlats(t){return t==="box"?[-.85,1.86]:[.08,1.803]}vinge(t){if(t==="lapp"){let e=fn(1.42,.34,.04,this.lack,.06,.03);e.rotation.z=.02,this.parts.add(E(e,-2.16,1.765,0));return}super.vinge(t,.02,.885)}huv(t){t!=="standard"&&super.huv(t,.28,.475,.07)}egna(t,e,n){n("kjol",[t.sp_last,t.sp_bak,t.sp_front,t.sp_snorkel,t.roof==="box",t.head==="offroad",t.color],()=>{let i=this.kjol;i.clear(),this.last(t,i);let r=this.resG||(this.resG=new ut);r.parent||this.pa("bak").parent.add(r),r.clear(),this.reserv(t.sp_bak,r),oe(r),this.front(t.sp_front,i),t.sp_snorkel==="ja"&&this.snorkel(i),oe(i)})}last(t,e){if(t.sp_last!=="ingen")for(let i of[-1.45,-.35])e.add(E(D(.07,.035,1.52,.012,X.alu),i,1.89,0));if(t.sp_last==="box"){let i=new Je(1,56,32),r=i.attributes.position,o=(c,h)=>Math.sign(c)*Math.abs(c)**h;for(let c=0;c<r.count;c++)r.setXYZ(c,o(r.getX(c),.5)*(r.getX(c)>0?.98:.88),o(r.getY(c),.65)*.19*(1-Math.max(0,r.getX(c))*.4),o(r.getZ(c),.42)*(t.roof==="box"?.3:.43));i.computeVertexNormals();let a=t.roof==="box"?-.38:0,l=t.roof==="box"?.31:.44;e.add(E(new K(i,it({color:"#1a1d22",roughness:.22,metalness:.25,clearcoat:1})),-.9,1.89+.215,a)),e.add(qt([I(-1.77,1.89+.19,a+l*.7),I(-1.4,1.89+.19,a+l),I(-.6,1.89+.19,a+l),I(-.1,1.89+.175,a+l*.82),I(.05,1.89+.165,a)],.009,X.alu,50));for(let c of[-1.35,-.55])e.add(E(D(.09,.05,.02,.008,X.krom),c,1.89+.17,a+l+.005))}t.sp_last==="cyklar"&&[["#f0720c",.36],["#0fa3a3",-.36]].forEach(([i,r],o)=>{let a=this.cykel(i);a.position.set(o?-.95:-.85,1.89+.02,r),o&&(a.rotation.y=Math.PI),e.add(a)})}cykel(t){let e=new ut,n=it({color:t,roughness:.25,metalness:.3,clearcoat:1}),i=.315,r=X.svart,o=I(-.5,i,0),a=I(.52,i,0),l=I(-.06,.29,0),c=I(-.2,.8,0),h=I(.33,.82,0),u=(f,g,x,d)=>{let _=f.distanceTo(g),m=new K(new pe(x,x,_,10),d);m.position.copy(f).add(g).multiplyScalar(.5),m.quaternion.setFromUnitVectors(I(0,1,0),g.clone().sub(f).normalize()),e.add(m)};for(let f of[o,a]){let g=new K(new me(i-.02,.024,10,40),X.gummi),x=new K(new me(i-.045,.009,6,40),X.alu);e.add(E(g,f.x,f.y,0),E(x,f.x,f.y,0));for(let _=0;_<9;_++){let m=_/9*Math.PI;u(I(f.x+Math.cos(m)*(i-.05),f.y+Math.sin(m)*(i-.05),0),I(f.x-Math.cos(m)*(i-.05),f.y-Math.sin(m)*(i-.05),0),.0025,X.alu)}let d=new K(new pe(.022,.022,.09,12),X.alu);d.rotation.x=Math.PI/2,e.add(E(d,f.x,f.y,0))}u(l,c,.018,n),u(l,I(.36,.7,0),.022,n),u(I(-.18,.73,0),h,.02,n);for(let f of[-.035,.035])u(I(-.5,i,f),I(-.05,.29,f*.5),.01,n),u(I(-.5,i,f),I(-.17,.72,f*.4),.009,n),u(I(.52,i,f),I(.36,.68,f),.013,r);u(I(.38,.66,0),I(.31,.92,0),.016,r),u(I(.31,.91,-.26),I(.31,.91,.26),.012,r),e.add(E(D(.24,.04,.1,.02,r),-.22,.83,0));let p=new K(new me(.075,.012,8,28),r);return e.add(E(p,-.06,.29,.045)),u(I(-.06,.29,.06),I(.06,.18,.06),.01,r),u(I(-.06,.29,-.06),I(-.18,.4,-.06),.01,r),e}reserv(t,e){if(t==="ingen"||!t)return;let n=-2.42,i=.98,r=new ut;if(e.add(E(D(.16,.3,.3,.04,X.svart),-2.3,i,0)),t==="hjul")r.add(Er("terrang",.37,.24,"#9aa3ad",X.svart));else{r.add(Ke([[0,.135],[.26,.13],[.345,.1],[.375,.05],[.385,-.1]].reverse(),this.lack,64));let o=Ke([[.24,.134],[.255,.138],[.27,.1315]].reverse(),X.krom,64);r.add(o,Ke([[.365,-.12],[.372,-.02]].reverse(),X.gummi,48))}r.position.set(n,i,0),r.rotation.y=-Math.PI/2,e.add(r)}front(t,e){if(t==="ingen"||!t)return;let n=X.svart,i=2.56;for(let r of[-1,1])e.add(qt([I(2.36,.52,r*.3),I(i,.56,r*.32),I(i+.02,.85,r*.33),I(i-.01,1.04,r*.32),I(i-.02,1.075,r*.25),I(i-.02,1.08,0)],.032,n,40),qt([I(i+.01,.6,r*.32),I(i-.01,.62,r*.6),I(i-.08,.74,r*.82),I(i-.13,.92,r*.8),I(i-.06,.985,r*.58),I(i,.95,r*.33)],.022,n,40));if(e.add(qt([I(i+.015,.74,-.33),I(i+.03,.74,0),I(i+.015,.74,.33)],.024,n,12)),e.add(Pe([[i-.03,.4],[i+.02,.42],[i+.04,.58],[i,.62],[i-.05,.6]],0,.84,X.alu,.008)),t==="vinsch"){let r=new K(new pe(.062,.062,.34,24),it({color:"#3a3027",roughness:.7}));r.rotation.x=Math.PI/2,e.add(E(D(.16,.15,.62,.03,n),i+.02,.655,0),E(r,i+.085,.665,0));for(let a=0;a<11;a++){let l=new K(new me(.064,.01,6,24),X.alu);e.add(E(l,i+.085,.665,-.14+a*.028))}for(let a of[-.24,.24])e.add(E(Ke([[0,.03],[.07,.03],[.078,.015],[.078,-.05]].reverse(),it({color:"#d3201c",roughness:.3,clearcoat:1}),28),i+.085,.665,a));e.add(qt([I(i+.14,.64,.02),I(i+.16,.56,.02),I(i+.15,.52,.02)],.009,X.alu,10));let o=new K(new me(.036,.012,8,24,4.6),it({color:"#d3201c",roughness:.3,clearcoat:1}));o.rotation.z=2.4,e.add(E(o,i+.15,.475,.02))}}snorkel(t){let e=it({color:"#1c1f24",roughness:.5,clearcoat:.3}),n=.975;t.add(qt([I(1.3,1.02,n-.02),I(1.28,1.13,n-.01),I(1.2,1.2,n-.03),I(1.02,1.36,.915),I(.62,1.68,.845),I(.45,1.82,.825),I(.42,1.95,.82)],.038,e,60)),t.add(E(D(.2,.12,.05,.03,e),1.31,1.02,n-.01));let i=D(.19,.15,.13,.04,e);t.add(E(i,.455,2.01,.82));for(let r=0;r<4;r++)t.add(E(D(.012,.012,.1,.004,X.alu),.555,1.965+r*.03,.82));for(let[r,o,a]of[[1.02,1.36,.915],[.62,1.68,.845]])t.add(E(D(.06,.035,.09,.01,X.alu),r,o,a-.02))}lyktor(t,e){let n=this.framl;this.lyktM=this.xM=null;let i=()=>new we({color:"#e9eef2",roughness:.12,metalness:.1,clearcoat:1,emissive:"#fff4d8",emissiveIntensity:.05}),r=(o,a,l,c,h,u)=>{let p=new ut,f=new K(new me(c,c*.13,12,44),u?X.svart:X.krom),g=ie(1,h,32,18),x=new K(new pe(c*1.06,c*.8,c*1.1,36),X.svart);g.scale.set(c*.95,c*.95,c*.34),x.rotation.x=Math.PI/2,x.position.z=-c*.55,p.add(f,g,x),p.position.set(o,a,l),p.rotation.y=Math.PI/2,n.add(p)};if(t==="rund"){this.lyktM=i();for(let o of[-1,1])r(this.hit([3.2,.87,o*.6],[-1,0,0]).x+.015,.87,o*.6,.125,this.lyktM)}if(t==="offroad"){let o=this.xM=i();n.add(qt([I(2.4,.66,-.52),I(2.5,.67,-.45),I(2.53,.67,0),I(2.5,.67,.45),I(2.4,.66,.52)],.018,X.svart,30));for(let a of[-.36,-.12,.12,.36])r(2.56,.755,a,.078,o,!0)}}};function _v(s,t){let e=s.side,n=s.top,i=s.front,r=s.rear,o="#070b10",a="rgba(0,0,0,.92)",l="#15171a",c=t.livery;Wi(s,c,{tx:.3,ty:.74,tty:.74,px:96,by:.88,hx:1.72,hfl:.25,fl:[1,.18,1,.28]}),e.fill([[-2.55,0],[2.75,0],[2.75,.5],[2,.49],[1.8,.44],[-1.8,.44],[-2,.49],[-2.55,.5]],l,te),e.line([[-.92,.452],[.92,.452]],"rgba(255,255,255,.25)",.006);let h=[[1.13,1.19],[.8,1.5,.47,1.695],[.36,1.735,.12,1.74],[-1.93,1.715],[-2.1,1.69,-2.09,1.55],[-2.17,1.22],[-2,1.185],[1.13,1.19]];e.fill(h,"#07080a",re),e.line(h,"#050607",.03,te,!0),[[[.98,1.225],[.74,1.46,.44,1.655],[.34,1.695,.16,1.698],[-.27,1.7],[-.27,1.225]],[[-.38,1.225],[-.38,1.7],[-1.1,1.695],[-1.16,1.6,-1.18,1.225]],[[-1.29,1.225],[-1.27,1.6,-1.21,1.69],[-1.86,1.672],[-1.98,1.64,-2.03,1.24]]].forEach(m=>e.fill(m,o,Ye)),e.line([[-2.1,1.195],[1.08,1.195]],"#c9ced4",.012);let u=(m,y,M)=>e.line(M||[[m,1.18],[m,.5],[m-.04,.46,m-.1,.46],[y+.1,.46],[y+.03,.46,y,.55],[y,1.18]],a,.012,Ce);e.line([[1.02,1.18],[1.04,.8,.92,.52],[.88,.46,.8,.46],[-.24,.46],[-.325,.46,-.325,.55],[-.325,1.18]],a,.012,Ce),e.line([[-.325,.55],[-.325,.46,-.42,.46],[-.86,.46],[-.94,.56,-1,.72],[-1.1,.95,-1.23,1],[-1.235,1.18]],a,.012,Ce);for(let m of[-.14,-1.06])e.line([[m-.06,1.02],[m+.13,1.022]],"rgba(0,0,0,.7)",.04,te),e.line([[m-.055,1.024],[m+.125,1.026]],"#c9ced4",.014);e.line([[1.86,1.03],[1.92,.8,1.9,.52]],a,.009,Ce),e.line([[-1.92,1.1],[-1.95,.8,-1.93,.52]],a,.009,Ce);{let[m,y]=Xi[t.engine],[M,S]=e.map(-2,.92);e.g.fillStyle="#f4f6f8",e.g.beginPath(),e.g.roundRect(M-40,S-16,80,32,8),e.g.fill(),ui(e,m,-2,.918,28,y)}let p=[[1.235,-.74],[1.3,0,1.235,.74],[.88,.73,.46,.655],[.5,0,.46,-.655],[.88,-.73,1.235,-.74]];n.fill(p,o,Ye),n.line(p,"#050607",.035,te,!0);{let m=[[.18,-.5],[.21,0,.18,.5],[-.55,.5],[-.55,-.5]];n.fill(m,o,re),n.line(m,"#050607",.02,te,!0)}for(let m of[-1,1])n.line([[1.34,m*.8],[1.75,m*.8,2.1,m*.7],[2.24,m*.6,2.27,0]],a,.012,Ce),n.line([[1.4,m*.42],[1.8,m*.44,2.2,m*.38]],"rgba(0,0,0,.35)",.01),n.line([[-1.8,m*.28],[0,m*.3]],"rgba(0,0,0,.28)",.01);n.fill([[1.28,-.62],[1.33,0,1.28,.62],[1.36,.62],[1.41,0,1.36,-.62]],"#0a0b0d",te),i.fill([[-1.1,0],[1.1,0],[1.1,.6],[.62,.6],[.5,.66],[-.5,.66],[-.62,.6],[-1.1,.6]],l,te),i.fill([[-.86,.785],[.86,.785],[.86,.95],[-.86,.95]],"#0a0c0f",re),i.fill([[-.4,.48],[.4,.48],[.44,.6],[-.44,.6]],"#030405",te);for(let m=0;m<4;m++)i.line([[-.38,.5+m*.028],[.38,.5+m*.028]],"#2d323a",.008);for(let m of[-1,1])i.fill([[m*.5,.49],[m*.72,.5],[m*.72,.585],[m*.5,.585]],"#050607",te);let f=t.head,g="#ffffff";f!=="rund"&&i.line([[-.42,.868],[.42,.868]],"#eef6ff",.01,Xt);for(let m of[-1,1]){let y=(M,S,b,v,T,C)=>i.fill([[m*M,b],[m*S,b],[m*S,v],[m*M,v]],T,C);if(f==="fyrkant"||f==="offroad"){y(.48,.84,.8,.94,"#1c2229",re),i.line([[m*.495,.812],[m*.745,.812],[m*.745,.928],[m*.495,.928]],g,.016,Xt,!0);for(let M of[.565,.675]){let[S,b]=i.map(m*M,.87);[[30,"#4a545f",re],[20,g,Xt]].forEach(([v,T,C])=>{i.g.fillStyle=T,i.k.fillStyle=C,[i.g,i.k].forEach(R=>{R.beginPath(),R.arc(S,b,v*.8,0,7),R.fill()})})}}if(f==="matris")for(let M=0;M<6;M++)for(let S=0;S<3;S++)y(.5+M*.042,.532+M*.042,.812+S*.042,.842+S*.042,g,Xt);f==="smal"&&(i.line([[m*.46,.905],[m*.765,.925]],g,.022,Xt),i.line([[m*.6,.835],[m*.755,.84]],g,.012,Xt),i.line([[m*.765,.925],[m*.75,.81]],g,.014,Xt))}f!=="rund"&&(e.fill([[2.19,.8],[2.4,.8],[2.4,.945],[2.16,.95]],"#0a0c0f",re),e.line([[2.2,.925],[2.4,.925]],g,.014,Xt)),r.fill([[-1.1,0],[1.1,0],[1.1,.6],[.66,.6],[.58,.66],[-.58,.66],[-.66,.6],[-1.1,.6]],l,te);let x=[[-.66,1.24],[.66,1.24],[.68,1.26],[.58,1.64],[.5,1.67,.4,1.67],[-.4,1.67],[-.5,1.67,-.58,1.64],[-.68,1.26]];r.fill([[-.84,1.18],[.84,1.18],[.66,1.72],[-.66,1.72]],"#07080a",re),r.fill(x,o,Ye),r.line(x,"#050607",.02,te,!0),r.line([[-.7,1.16],[-.7,.68],[.7,.68],[.7,1.16]],a,.01,Ce),r.fill([[-.17,.665],[.17,.665],[.17,.7],[-.17,.7]],"#c9ced4"),r.fill([[-.26,.74],[.26,.74],[.26,.84],[-.26,.84]],"#f3f5f7"),ui(r,"BUS 717",0,.79,42,"#15171b"),r.line([[-.4,1.1],[.4,1.1]],"rgba(255,255,255,.0)",.01);let d="#ff1a14",_=t.tail;for(let m of[-1,1]){let y=(M,S,b,v,T,C)=>r.fill([[m*M,b],[m*S,b],[m*S,v],[m*M,v]],T,C);if(_!=="stav"&&y(.715,.95,.83,1.14,"#1a0304",re),_==="fyrkant"&&(r.line([[m*.735,.985],[m*.83,.985],[m*.83,1.115],[m*.735,1.115]],d,.02,Xt,!0),y(.758,.808,1.02,1.08,d,Xt)),_==="stack")for(let M=0;M<4;M++)y(.73,.835,.972+M*.042,1+M*.042,d,Xt);_==="list"&&(r.line([[m*.82,1.12],[m*.82,.975]],d,.022,Xt),r.line([[m*.82,1.12],[m*.74,1.12]],d,.018,Xt),r.line([[m*.765,1.075],[m*.765,.975]],d,.012,Xt))}if(_==="stav"){r.fill([[-.86,.98],[.86,.98],[.86,1.13],[-.86,1.13]],"#120204",re),r.line([[-.82,1.06],[.82,1.06]],d,.028,Xt);for(let m of[-1,1])r.line([[m*.82,1.1],[m*.82,.9]],d,.02,Xt)}e.fill([[-2.4,.86],[-2.14,.86],[-2.12,1.13],[-2.4,1.13]],"#1a0304",re),e.line([[-2.17,.98],[-2.16,1.11]],d,.016,Xt)}di.VY={hel:[.62,.12,[0,.88,0],10.6],head:[1,.1,[2.1,.85,.25],4.6],tail:[-2.2,.1,[-2.1,.98,.1],5],hood:[.95,.36,[1.6,1.08,0],5],roof:[.72,.2,[-.35,1.68,0],6.6],wing:[-2.45,.16,[-1.7,1.72,0],6.6],wheels:[.2,.05,[1.4,.42,.85],2.9],sp_last:[.72,.22,[-.75,2,0],7.4],sp_bak:[-2.2,.14,[-2,.98,0],6],sp_front:[.95,.1,[2.2,.72,.1],5],sp_snorkel:[.55,.14,[.9,1.42,.5],6.2]};di.LUCKVY={dorr:[.55,.12],motor:[.95,.42],bak:[-2.25,.16]};di.kon=[2.62,.84,.6];var xv=[-1.5,1.5],vv=[.415,.415],yv=[.49,.49],Mv=-2.8,Sv=2.8,bv=2,Tv=1.12,wv=[-2.36,-2.1,-1.5,-.8,-.3,.2,.8,1.5,1.98,2.2,2.3],lp={y0:[.46,.42,.38,.37,.36,.36,.36,.38,.4,.43,.46],z0:[.74,.78,.78,.8,.8,.8,.8,.78,.76,.72,.68],y1:[.52,.5,.47,.44,.43,.43,.43,.47,.48,.5,.52],z1:[.9,.94,.96,.95,.945,.945,.945,.965,.94,.89,.82],y2:[.8,.8,.8,.79,.79,.79,.79,.8,.79,.78,.78],z2:[.935,.97,.995,.975,.965,.965,.97,1,.965,.915,.85],y3:[1.12,1.12,1.12,1.12,1.12,1.12,1.12,1.12,1.1,1.07,1.04],z3:[.935,.97,.985,.98,.975,.975,.98,.99,.95,.9,.84],y4:[1.215,1.215,1.215,1.215,1.215,1.215,1.215,1.21,1.175,1.14,1.11],z4:[.91,.945,.95,.95,.945,.94,.93,.92,.88,.835,.78],y5:[1.225,1.225,1.225,1.225,1.225,1.23,1.24,1.24,1.2,1.155,1.12],z5:[.6,.62,.64,.64,.64,.64,.64,.6,.58,.56,.5],y6:[1.225,1.225,1.225,1.225,1.23,1.245,1.265,1.265,1.225,1.175,1.135]},Fe={};for(let s in lp)Fe[s]=Be(wv,lp[s]);var uu=s=>bn([[Fe.y0(s),0],[Fe.y0(s),Fe.z0(s)*.6],[Fe.y0(s),Fe.z0(s)],[Fe.y1(s),Fe.z1(s)],[Fe.y2(s),Fe.z2(s)],[Fe.y3(s)-.1,Fe.z3(s)-.002],[Fe.y3(s),Fe.z3(s)+.01],[Fe.y3(s)+.014,Fe.z3(s)+.002],[Fe.y4(s)-.02,Fe.z4(s)+.012],[Fe.y4(s),Fe.z4(s)],[Fe.y4(s)+.008,Fe.z4(s)-.05],[Fe.y5(s),Fe.z5(s)],[Fe.y6(s),Fe.z5(s)*.45],[Fe.y6(s),0]],78),Av=(s,t)=>Gi(uu(s),t),hp=(s,t)=>Vi(uu(s),t),Ev=()=>Xn(-2.36,2.3,176,14,uu,(s,t)=>cn(s,-2.36,-1,t,.82,.045,.06,.008,0),(s,t)=>cn(s,2.3,1,t,.8,.085,.11,.05,-.04),78),du=[-.27,-.12,.2,.5,.68,.94,1.2,1.36],Rv=Be(du,[1.745,1.79,1.81,1.785,1.72,1.52,1.32,1.2]),cp=Be(du,[.875,.89,.9,.895,.885,.865,.84,.81]),Cv=Be(du,[.7,.725,.735,.73,.725,.72,.72,.72]),Pv=s=>{let t=hp(s,Math.min(cp(s),.9))-.05,e=Rv(s),n=cp(s),i=Cv(s),r=Math.max(.02,e-t);return bn([[t,n+.015],[t+r*.2,n],[t+r*.5,n-(n-i)*.36],[t+r*.8,i+.05],[e-.06,i+.012],[e-.018,i-.05],[e-.003,i*.72],[e,i*.35],[e,0]],52)},Iv=()=>Xn(-.27,1.36,110,12,Pv,(s,t)=>cn(s,-.27,-1,t,1.17,.05,.07,.012,.04),null,52),Lv={namn:"pickup",WX:xv,WR:vv,ARCH:yv,X0:Mv,X1:Sv,Y1:bv,Z1:Tv,DORR:null,huvPa:"motor",spegelPa:1,luckor:[{g:"dorr",typ:"sida",z:.705,p:[[1.1,.6],[1.15,.9],[1.15,1.26],[.94,1.52],[.66,1.7],[.36,1.755],[-.15,1.755],[-.205,1.6],[-.205,.54],[.96,.54]],nav:[1.12,.8,.92],vrid:(s,t,e)=>s.rotation.set(0,e*1.05*t,0)},{g:"motor",typ:"topp",lim:1,p:[[1.46,-.1],[1.46,.8],[1.86,.8],[2.1,.72],[2.25,.6],[2.285,.3],[2.29,-.1]],nav:[1.46,1.25,0],vrid:(s,t)=>s.rotation.set(0,0,1*t)},{g:"bak",typ:"bak",lim:-2.3,p:[[-.1,.725],[.735,.725],[.735,1.4],[-.1,1.4]],nav:[-2.36,.725,0],vrid:(s,t)=>s.rotation.set(0,0,1.5*t)}],txt:[.36,.8,.52,.18],emb:[-.62,1,.12,.045],hyttBak:-.272,fram:2.304,bak:-2.364,botten:.47,ler:1,kantY:.39,kupe:"if(abs(vP.z) < .815 && n.y > .3 && vP.y > 1.02 && (vP.x < 1.10 && vP.x > -.17 || vP.x < -.40 && vP.x > -2.30)) discard;",topY:hp,sideZ:Av,bodyGeo:Ev,cabGeo:Iv},ti=(s,t)=>it({color:s,roughness:t??.3,clearcoat:1}),Go=-2.66,Ps=.47,qn=(s,t,e,n,i,r)=>{let o=new K(new pe(n,n,t.distanceTo(e),r||12),i);return o.position.copy(t).add(e).multiplyScalar(.5),o.quaternion.setFromUnitVectors(I(0,1,0),e.clone().sub(t).normalize()),s.add(o),o},pn=(s,t,e,n)=>{let i=ie(1,s);return i.scale.set(t,e,n),i},Is=class extends di{get F(){return Lv}arken(t,e){Dv(t,e)}fixed(){let t=this.body,e=it({color:"#191b1f",roughness:.62,clearcoat:.15}),n=it({color:"#24272c",roughness:.7});for(let r of[-1,1]){let o=D(.12,.22,.2,.05,this.lack);o.rotation.y=r*.16;let a=D(.012,.18,.165,.02,X.krom);a.rotation.y=r*.16,this.pa("dorr",r).add(E(o,1.03,1.385,r*1.06),E(a,.963,1.385,r*1.06),qt([I(1.1,1.26,r*.87),I(1.08,1.29,r*.94),I(1.05,1.33,r*1.01)],.026,e,10)),t.add(E(D(1.98,.035,.13,.014,e),-1.335,1.232,r*.885),E(D(1.94,.42,.03,.01,n),-1.35,1.02,r*.825),E(D(.78,.26,.2,.06,n),-1.5,.93,r*.74));for(let l of[-.6,-2.05]){let c=new K(new me(.03,.008,8,18),X.krom);t.add(E(c,l,1.12,r*.8))}t.add(qt([I(-.86,.4,r*.97),I(-.8,.385,r*1),I(.8,.385,r*1),I(.86,.4,r*.97)],.042,X.krom,40));for(let l of[-.3,.52])t.add(E(D(.26,.02,.1,.006,e),l,.43,r*1))}t.add(E(D(1.94,.03,1.66,.01,n),-1.35,.815,0),E(D(.03,.44,1.66,.01,n),-.395,1.02,0)),this.pa("bak").add(E(D(.03,.42,1.46,.01,n),-2.31,1.02,0),E(D(.07,.035,1.46,.014,e),-2.335,1.232,0));for(let r of[-1,1])t.add(E(D(.06,.42,.1,.01,n),-2.3,1.02,r*.78),E(D(.07,.035,.17,.014,e),-2.33,1.232,r*.815));for(let r=0;r<9;r++)t.add(E(D(1.88,.014,.05,.005,n),-1.35,.834,-.6+r*.15));let i=(r,o)=>{let a=[];for(let c=0;c<=12;c++){let h=-1+c/6;a.push(I(r-o*.16*Math.abs(h)**4,.6,h*.93))}let l=new K(new dn(new rn(a),50,.105,14),X.krom);l.scale.y=1,t.add(l)};i(2.42,1),i(-2.44,-1),t.add(E(D(.08,.1,1.1,.03,e),2.44,.47,0),E(D(.14,.025,.62,.01,e),-2.46,.7,0)),t.add(E(D(.34,.06,.09,.02,e),-2.5,.41,0),E(ie(.036,X.krom),Go,Ps,0)),qn(t,I(Go,.41,0),I(Go,Ps,0),.018,X.krom);for(let r of[-.42,.42]){let o=new K(new me(.045,.013,8,24),ti("#d3201c"));o.rotation.y=Math.PI/2,t.add(E(o,2.54,.47,r))}}inside(){let t=this.inre=new ut,e=it({color:"#15171b",roughness:.8}),n=it({color:"#4a3a2c",roughness:.55,clearcoat:.2});this.body.add(t),t.add(E(D(1.3,.05,1.58,.02,e),.42,.56,0),E(D(.4,.3,1.56,.1,e),1.14,1.13,0),E(D(.05,.13,.22,.02,it({color:"#101a2a",roughness:.1,emissive:"#1c4f8a",emissiveIntensity:.5})),.935,1.2,0));for(let h of[-.4,.4]){let u=D(.15,.6,.58,.07,n),p=D(.1,.15,.28,.05,n);u.rotation.z=.12,p.rotation.z=.1,t.add(E(D(.5,.16,.6,.06,n),.4,.84,h),E(u,.13,1.14,h),E(p,.075,1.51,h))}let i=new ut,r=new K(new me(.17,.018,10,32),X.svart);r.rotation.y=Math.PI/2,i.add(r,D(.03,.06,.32,.01,X.svart)),i.rotation.z=-.42,t.add(E(i,.88,1.24,-.4)),oe(t);let o=this.forare=new ut,a=Hi("#e6b48c","#8a5a2b","#b8452e",!1);a.position.set(.42,.59,-.4);let l=Ke([[0,.06],[.115,.045],[.128,0],[.128,-.01]].reverse(),ti("#2f7d3a",.7),28);l.rotation.x=0;let c=D(.12,.015,.17,.007,ti("#2f7d3a",.7));o.add(a,E(l,.315,1.565,-.4),E(c,.45,1.565,-.4)),t.add(o)}get motP(){return[1.86,.62,0,.9]}lampplats(){let t=[];for(let e of[-1,1])t.push(["ind",.16,.035,[3.2,.755,e*.64],[-1,0,0],.5,"#ff9a20"],["ind",.1,.045,[-3.2,.845,e*.84],[1,0,0],.5,"#ff9a20"],["rev",.1,.04,[-3.2,.785,e*.84],[1,0,0],.55,"#ffffff"],["dimF",.11,.06,[3.2,.6,e*.66],[-1,0,0],.6,"#fff0b0"]);return t.push(["dimR",.16,.035,[-3.2,.6,-.6],[1,0,0],.6,"#ff2a18"]),t}get spegelBlink(){return[1.1,1.385,1.1]}get skenF(){return[2.52,.95,.66]}get skenB(){return[-2.5,1.02,.84]}takPlats(t){return[.2,1.8]}vinge(t,e,n){let i=this.lv||(this.lv=new ut);i.parent||this.pa("bak").parent.add(i),i.clear();let r=this.c.sp_kapa==="kapa",o=r?1.79:1.225;if(t!=="ingen"){if(t==="lapp"){let a=fn(1.62,.24,.032,this.lack,.16,-.03);a.rotation.z=-.1,(r?this.parts:i).add(E(a,-2.36,o+.05,0));return}r||this.parts.add(E(D(.3,.05,1.84,.02,X.svart),-1.98,1.265,0)),Object.getPrototypeOf(di.prototype).vinge.call(this,t,-.12,o-.8)}}avgas(t){super.avgas(t),this.pipes.position.set(-.16,-.09,.5),this.pipes.scale.setScalar(1)}huv(t){t!=="standard"&&Object.getPrototypeOf(di.prototype).huv.call(this,t,.4,.565,.09)}egna(t,e,n){n("kjol",[t.sp_flak,t.sp_kapa,t.head==="offroad",t.color],()=>{let o=this.kjol;o.clear(),this.bM=null,t.sp_flak&&t.sp_flak!=="ingen"&&this["last_"+t.sp_flak](o,t.sp_kapa),t.sp_kapa==="kapa"&&this.kapa(o),t.sp_kapa==="bage"&&this.bagen(o),oe(o),this.glasas(o)}),this.slap||(this.slap=new ut,this.root.add(this.slap));let i=t.sp_slap&&t.sp_slap!=="ingen"?t.sp_slap:"";n("slap",[i,t.wheels,t.color],()=>{this.slap.clear(),this.slapSpin=[],i&&this.slapvagn(i,t)}),this.slap.position.set(Go,Ps+Math.max(0,this.lift)*0,0),this.led=i?{h:-Go,a:1.84}:null,this.mitt=i?[-1.72,1.64]:[0,1];let r=e.lights&&e.lights!=="av";this.bM&&(this.bM.emissiveIntensity=r?3:.12),this.sM&&(this.sM.emissiveIntensity=r?2.2:.15)}glasas(t){t.children.forEach(e=>{e.material&&e.material.transparent&&(e.renderOrder=4)})}get ruta2(){return this._r2||(this._r2=new we({color:"#0b141c",roughness:.03,clearcoat:1,transparent:!0,opacity:.45,envMapIntensity:1.4,depthWrite:!1}))}kapa(t){let e=this.lack,n=1.245;t.add(E(D(2.02,.09,1.72,.04,e),-1.345,1.765,0),E(D(2.02,.06,.05,.02,e),-1.345,n+.03,.875),E(D(2.02,.06,.05,.02,e),-1.345,n+.03,-.875));for(let o of[-1,1]){for(let[c,h]of[[-.385,.1],[-1.345,.06],[-2.305,.1]]){let u=D(h,.53,.045,.015,e);u.rotation.x=-o*.035,t.add(E(u,c,1.505,o*.855))}let a=D(1.86,.46,.012,.01,this.ruta2);a.rotation.x=-o*.035,t.add(E(a,-1.345,1.51,o*.857));let l=qt([I(-2.25,1.83,o*.66),I(-2.15,1.86,o*.66),I(-.55,1.86,o*.66),I(-.45,1.83,o*.66)],.015,X.alu,40);t.add(l)}let r=D(.012,.46,1.58,.01,this.ruta2);t.add(E(r,-2.335,1.5,0),E(D(.05,.06,1.72,.02,e),-2.33,n+.03,0),E(D(.03,.035,.16,.01,X.krom),-2.36,n+.05,0));for(let o of[-.83,.83])t.add(E(D(.05,.5,.08,.02,e),-2.33,1.5,o))}bagen(t){let e=X.svart;for(let i of[-.52,-.66])t.add(qt([I(i,1.24,-.86),I(i+.02,1.6,-.79),I(i+.03,1.8,-.7),I(i+.03,1.84,-.55),I(i+.03,1.84,.55),I(i+.03,1.8,.7),I(i+.02,1.6,.79),I(i,1.24,.86)],.034,e,70));for(let i of[-1,1])t.add(qt([I(-.64,1.74,i*.74),I(-1,1.5,i*.82),I(-1.45,1.26,i*.87)],.028,e,24));let n=this.bM=new we({color:"#e9eef2",roughness:.12,clearcoat:1,emissive:"#fff4d8",emissiveIntensity:.12});for(let i of[-.36,.36])for(let r of[-.1,.1]){let o=new K(new pe(.085,.06,.1,28),e);o.rotation.z=-Math.PI/2,t.add(E(o,-.55,1.955,i+r));let a=pn(n,.02,.074,.074);t.add(E(a,-.5,1.955,i+r))}}last_timmer(t){let e=it({color:"#7a5230",roughness:.95}),n=ln(128,128),i=n.getContext("2d");i.fillStyle="#e3bd84",i.fillRect(0,0,128,128),i.strokeStyle="#b98a50",i.lineWidth=2;for(let c=8;c<62;c+=8)i.beginPath(),i.ellipse(64,64,c,c*.96,0,0,7),i.stroke();let r=new $e(n);r.colorSpace=Ue;let o=it({map:r,roughness:.8}),a=0,l=(c,h,u)=>{let p=2.06+a%3*.1,f=-1.4-a%2*.07,g=new K(new pe(u,u*1.05,p,22,1,!0),e);g.rotation.z=Math.PI/2,t.add(E(g,f,c,h));for(let x of[-1,1]){let d=new K(new Pn(x<0?u*1.05:u,24),o);d.rotation.y=x*Math.PI/2,t.add(E(d,f+x*p/2,c,h))}a++};for(let c of[-.42,-.14,.14,.42])l(.975,c,.135);for(let c of[-.28,0,.28])l(1.215,c,.135);for(let c of[-.14,.14])l(1.45,c,.13);for(let c of[-.95,-1.85])t.add(qt([I(c,1.2,-.8),I(c,1.36,-.44),I(c,1.59,-.17),I(c,1.6,.17),I(c,1.36,.44),I(c,1.2,.8)],.014,ti("#f0720c",.6),40))}last_hund(t){let e=it({color:"#c07a3e",roughness:.85}),n=it({color:"#8a5428",roughness:.85}),i=it({color:"#f3e2cc",roughness:.85}),r=it({color:"#17110f",roughness:.2,clearcoat:1}),o=new ut,a=(c,h,u,p,f)=>{f&&(c.rotation.z=f),o.add(E(c,h,u,p))};a(pn(e,.2,.3,.17),0,.36,0,-.35),a(pn(i,.1,.2,.12),.13,.4,0,-.25),a(pn(e,.17,.15,.2),-.1,.14,0);for(let c of[-.09,.09])a(pn(e,.05,.22,.05),.17,.2,c),a(pn(i,.08,.04,.055),.2,.03,c),a(pn(e,.13,.055,.06),.04,.04,c*1.9);a(ie(.165,e),.12,.78,0),a(pn(i,.11,.075,.085),.26,.735,0),a(ie(.03,r,14,10),.365,.765,0);for(let c of[-1,1]){a(ie(.021,r,12,10),.255,.83,c*.065);let h=pn(n,.055,.14,.035);h.rotation.x=-c*.25,a(h,.07,.74,c*.165)}a(pn(it({color:"#e8607a",roughness:.5}),.05,.012,.035),.29,.672,0,-.5),o.add(qt([I(-.2,.16,0),I(-.34,.26,.03),I(-.38,.42,.06)],.035,e,14));let l=new K(new me(.12,.02,8,28),ti("#d3201c"));l.rotation.x=Math.PI/2,l.rotation.y=.3,a(l,.06,.63,0),a(ie(.026,X.krom,12,10),.19,.585,0),o.position.set(-1.35,.83,.3),o.scale.setScalar(1.05),o.rotation.y=-.35,t.add(o)}last_surf(t,e){let n=ln(512,128),i=n.getContext("2d");i.fillStyle="#12a7a5",i.fillRect(0,0,512,128),i.fillStyle="#ffffff",i.fillRect(0,54,512,20),i.fillStyle="#ffc21e",i.fillRect(0,40,512,8),i.fillRect(0,80,512,8),i.fillStyle="#f4f6f8",i.fillRect(400,0,26,128);let r=new $e(n);r.colorSpace=Ue;let o=it({map:r,roughness:.2,clearcoat:1}),a=new Je(1,60,24),l=a.attributes.position,c=a.attributes.uv;for(let p=0;p<l.count;p++){let f=l.getX(p),g=l.getY(p),x=l.getZ(p);l.setXYZ(p,f*1.25,g*.035+.1*Math.max(0,f)**3,x*.28*(1-.15*f)),c.setXY(p,f*.5+.5,x*.5+.5)}a.computeVertexNormals();let h=new ut;h.add(new K(a,o));for(let p of[-.1,0,.1])h.add(Pe([[-1.02,-.02],[-.86,-.02],[-1,-.15,-1.08,-.17]],p,.008,ti("#0b5a59"),.003));h.position.set(-1.38,e==="kapa"?1.26:1.36,-.18),h.scale.setScalar(e==="kapa"?.74:1),h.rotation.set(.1,.16,.07),t.add(h);let u=h.clone();u.position.z+=.52,u.position.y-=.05,u.position.x-=.06,u.rotation.y=-.04,t.add(u)}last_cross(t,e){let n=new ut,i=ti("#f0720c"),r=X.svart,o=.31,a=I(-.62,o,0),l=I(.66,o-.01,0);for(let[h,u]of[[a,.062],[l,.05]]){let p=new K(new me(o-u,u,12,44),X.gummi);n.add(E(p,h.x,h.y,0));for(let g=0;g<24;g++){let x=g/24*6.283,d=D(.035,.025,u*1.5,.004,X.gummi);d.rotation.z=x+Math.PI/2,n.add(E(d,h.x+Math.cos(x)*o,h.y+Math.sin(x)*o,0))}let f=new K(new me(o-u*2-.005,.012,8,36),X.alu);n.add(E(f,h.x,h.y,0));for(let g=0;g<9;g++){let x=g/9*Math.PI,d=o-u*2;qn(n,I(h.x+Math.cos(x)*d,h.y+Math.sin(x)*d,0),I(h.x-Math.cos(x)*d,h.y-Math.sin(x)*d,0),.003,X.alu,6)}}n.add(E(D(.34,.26,.22,.05,it({color:"#5a626c",metalness:.8,roughness:.4})),0,.42,0),E(D(.16,.2,.16,.02,X.alu),.1,.62,0));for(let h=0;h<5;h++)n.add(E(D(.19,.01,.19,.003,r),.1,.56+h*.034,0));for(let h of[-.05,.05])qn(n,I(-.62,o,h*1.6),I(-.12,.4,h),.022,X.alu),qn(n,I(.66,o,h*1.8),I(.46,.95,h*1.5),.022,X.krom),qn(n,I(-.15,.38,h),I(.44,.86,h*.5),.022,i),qn(n,I(-.2,.72,h),I(.44,.86,h*.5),.018,i);n.add(Pe([[.4,.92],[.14,.95,-.02,.84],[-.1,.7,.16,.66],[.34,.66,.46,.76]],0,.24,i,.03),Pe([[.02,.86],[-.34,.88,-.62,.9],[-.64,.84,-.3,.78],[0,.76]],0,.17,r,.025),Pe([[-.46,.86],[-.7,.9,-1,1],[-.72,.82,-.46,.8]],0,.15,i,.012),Pe([[.4,.74],[.66,.78,1.04,.72],[.8,.84,.5,.84]],0,.13,i,.012));let c=Pe([[-.02,-.1],[.02,.1],[.03,.1],[0,-.1]],0,.2,ti("#f4f6f8"),.01);c.rotation.z=.2,n.add(E(c,.56,.94,0)),qn(n,I(.4,1.02,-.34),I(.4,1.02,.34),.014,r),qn(n,I(.46,.95,0),I(.4,1.02,0),.02,r);for(let h of[-.3,.3])qn(n,I(.4,1.02,h-.06),I(.4,1.02,h+.06),.021,i);n.add(qt([I(.18,.54,.1),I(.24,.32,.14),I(-.08,.3,.15),I(-.4,.6,.13),I(-.62,.7,.12)],.028,X.krom,40)),n.position.set(-1.36,.83,0),n.scale.setScalar(e==="kapa"?.84:.98),n.rotation.x=.08,t.add(n),t.add(qt([I(-.95,1.2,-.8),I(-1.02,1.55,0),I(-.95,1.2,.8)],.01,ti("#ffc21e",.6),20))}last_gran(t,e){let n=new ut,i=[it({color:"#1f6b2c",roughness:.9,side:Ie}),it({color:"#2f8a3a",roughness:.9,side:Ie})],r=it({color:"#6b4226",roughness:.9});qn(n,I(0,0,0),I(.4,0,0),.05,r);let o=9;for(let f=0;f<o;f++){let g=.28+f*.2,x=.5*(1-f/(o+.3))+.03,d=new Qn(x,.4,28,3,!0),_=d.attributes.position;for(let y=0;y<_.count;y++){let M=Math.atan2(_.getZ(y),_.getX(y)),S=1+(Math.round(M/6.283*28)%2?.16:-.1)*(_.getY(y)<0?1:.3);_.setX(y,_.getX(y)*S),_.setZ(y,_.getZ(y)*S),_.setY(y,_.getY(y)-(Math.round(M/6.283*28)%2?.035:0))}d.computeVertexNormals();let m=new K(d,i[f%2]);m.rotation.z=-Math.PI/2,n.add(E(m,g+.12,0,0))}let a=["#e0261c","#1f5fd0","#ffc21e","#c23ad0"].map(f=>it({color:f,metalness:.4,roughness:.12,clearcoat:1})),l=new we({color:"#fff3c0",emissive:"#ffd860",emissiveIntensity:2.2});for(let f=0;f<44;f++){let g=f/44,x=f*2.4,d=.5*(1-g)+.05,_=.26+g*1.75;n.add(E(ie(f%2?.017:.042,f%2?l:a[(f>>1)%4],12,9),_,Math.cos(x)*d,Math.sin(x)*d))}let c=new nn;for(let f=0;f<10;f++){let g=f/10*6.283,x=f%2?.06:.14;c[f?"lineTo":"moveTo"](Math.cos(g)*x,Math.sin(g)*x)}c.closePath();let h=new Mn(c,{depth:.03,bevelEnabled:!0,bevelSize:.01,bevelThickness:.015,bevelSegments:2}),u=new K(h,new we({color:"#ffc21e",metalness:.6,roughness:.2,emissive:"#ffb020",emissiveIntensity:.6}));n.add(E(u,2.26,0,0));let p=e==="kapa";n.position.set(-2.52,p?1.3:1.32,0),n.rotation.z=p?0:.2,n.scale.set(p?.86:1,p?.8:1,p?.9:1),t.add(n)}slapvagn(t,e){let n=this.slap,i=.34,r=-1.84,o=new ut,a=X.svart,l=it({color:"#8d97a3",metalness:.9,roughness:.38});n.add(o),o.add(E(D(.16,.07,.09,.02,a),-.02,.02,0));for(let p of[-1,1])qn(o,I(-.06,0,p*.02),I(-.95,-.02,p*.52),.032,l);qn(o,I(-.62,.02,0),I(-.62,-.24,0),.022,l);let c=new K(new me(.055,.026,8,20),X.gummi);o.add(E(c,-.62,-.3,0));let h=it({color:"#191b1f",roughness:.6});for(let p of[-1,1]){let f=new pe(i+.075,i+.075,.27,32,1,!0,0,Math.PI),g=new K(f,it({color:"#191b1f",roughness:.6,side:Ie}));g.rotation.set(Math.PI/2,0,0),g.rotation.order="ZXY",g.rotation.set(Math.PI/2,Math.PI/2,0),g.position.set(r,i-Ps,p*.92),o.add(g);let x=sp[e.wheels],d=oe(Er(x==="terrang"?"vanliga":x,i,.2,x==="guld"?"#d9a637":"#c3c9d0",a)),_=new ut;_.add(d),_.position.set(r,i-Ps,p*.92),p<0&&(_.rotation.y=Math.PI),n.add(_),this.slapSpin.push([d,p])}qn(o,I(r,i-Ps,-.85),I(r,i-Ps,.85),.035,a);let u=this.sM=new we({color:"#5a0c0a",emissive:"#ff1a10",emissiveIntensity:.15,roughness:.2,clearcoat:1});this[t==="bat"?"bat":"hast"](o,l,u),oe(o),this.glasas(o)}bat(t,e,n){for(let x of[-.5,.5])t.add(E(D(2.45,.07,.07,.015,e),-2.12,-.02,x));for(let x of[-1.05,-1.85,-2.75])t.add(E(D(.07,.06,1.05,.015,e),x,-.02,0));for(let x of[-.42,.42])t.add(E(D(.06,.06,.16,.015,n),-3.36,-.01,x));t.add(E(D(.05,.1,1.2,.015,X.svart),-3.33,-.02,0));let i=it({color:"#f2f4f6",roughness:.18,clearcoat:1}),r=ti("#1f5fd0",.2),o=it({color:"#dfe4e8",roughness:.6,side:Ie}),a=[];for(let x=0;x<=50;x++)a.push(x/50);let l=x=>.8*Math.pow(Math.max(0,1-Math.pow(x,3.2)),.55),c=x=>Ei(a,_=>{let m=Math.max(.004,l(_)-x),y=.1+.34*Math.pow(_,2.6)+x,M=.74+.1*_*_,S=-3.42+2.62*_+.1*_;return bn([[y,0],[y+.02,m*.45],[y+.14*(1-_*.3),m*.86],[y+(M-y)*.6,m*.97],[M,m]],20).map(b=>[b[0],b[1],S+(b[0]-y)*.35*_*_])},20),h=new K(c(0),i);h.material.side=Ie;let u=new K(c(.045),o);u.position.y=.012,t.add(h,u);let p=[];for(let x of[-1,1]){let d=[];for(let m=0;m<=40;m++){let y=m/40,M=.74+.1*y*y,S=.1+.34*Math.pow(y,2.6);d.push(I(-3.42+2.72*y+(M-S)*.35*y*y,M,x*Math.max(.004,l(y))))}t.add(new K(new dn(new rn(d),90,.028,10),r));let _=d.map((m,y)=>{let M=y/40;return I(m.x-.02*M,m.y-.15,m.z+x*.004*(1-M))});t.add(new K(new dn(new rn(_.slice(0,36)),80,.022,8),r))}t.add(E(D(.05,.58,1.52,.02,i),-3.4,.44,0),E(D(2,.04,1.3,.02,o),-2.45,.3,0),E(D(.95,.05,.95,.03,i),-1.32,.77,0));for(let x of[-.32,.32]){let d=it({color:"#1f5fd0",roughness:.6}),_=D(.1,.36,.42,.04,d);_.rotation.z=.12,t.add(E(D(.4,.14,.42,.05,d),-2.3,.52,x),E(_,-2.5,.7,x))}t.add(E(D(.4,.16,1.36,.05,it({color:"#1f5fd0",roughness:.6})),-3.1,.5,0));let f=D(.012,.3,1.15,.02,this.ruta2);f.rotation.z=.55,t.add(E(f,-1.78,.94,0)),t.add(qt([I(-1.7,.8,-.6),I(-1.86,1.08,-.57),I(-1.86,1.09,.57),I(-1.7,.8,.6)],.014,X.krom,40));let g=new K(new me(.13,.014,8,28),X.svart);g.rotation.y=Math.PI/2,g.rotation.order="ZYX",g.rotation.z=-.35,t.add(E(g,-1.98,.8,-.32)),t.add(qt([I(-.98,.86,-.3),I(-.9,.98,-.24),I(-.76,1,0),I(-.9,.98,.24),I(-.98,.86,.3)],.014,X.krom,40)),t.add(E(D(.3,.36,.34,.09,X.svart),-3.62,.92,0),E(D(.305,.05,.345,.02,ti("#d3201c")),-3.62,.86,0),E(D(.14,.6,.14,.04,X.svart),-3.58,.5,0),E(D(.3,.1,.07,.03,X.svart),-3.6,.19,0));for(let x=0;x<3;x++){let d=pn(X.alu,.02,.1,.04);d.rotation.x=x/3*6.283,d.position.set(-3.77,.19+Math.cos(x/3*6.283)*.07,Math.sin(x/3*6.283)*.07),t.add(d)}for(let x of[-1.5,-2.9])t.add(qt([I(x,.02,-.84),I(x,.5,-.86),I(x,.84,-.76),I(x,.86,0),I(x,.84,.76),I(x,.5,.86),I(x,.02,.84)],.011,ti("#f0720c",.6),50))}hast(t,e,n){let i=it({color:"#f2f4f6",roughness:.2,clearcoat:1}),r=-3.3,o=-.86,a=-.06,l=1.62,c=o-r,h=(r+o)/2,u=X.svart,p=.82;t.add(E(D(c,.08,1.66,.02,e),h,a,0),E(D(c+.02,.16,1.7,.07,i),h,l,0));for(let m of[-1,1]){let y=(S,b,v,T,C)=>t.add(E(D(b-S,T-v,.05,.012,C||i),(S+b)/2,(v+T)/2,m*p));y(r,o,0,.92),y(r,o,1.4,1.58),y(r,r+.14,.9,1.42),y(o-.14,o,.9,1.42),y(-2.36,-2.16,.9,1.42),t.add(E(D(c+.01,.16,.06,.012,this.lack),h,.64,m*(p+.004)));let M=D(c-.2,.5,.012,.02,this.ruta2);t.add(E(M,h,1.16,m*(p-.005))),t.add(E(D(.1,.03,.02,.008,X.krom),-1.2,.8,m*(p+.035)))}t.add(E(D(.05,1,1.6,.015,i),o,.46,0),E(D(.05,.22,1.6,.015,i),o,1.48,0),E(D(.012,.46,1.5,.01,this.ruta2),o+.01,1.17,0));for(let m of[-.78,.78])t.add(E(D(.05,.5,.09,.02,i),o,1.17,m));let f=D(.05,1.02,1.54,.02,it({color:"#c9ced4",roughness:.5,metalness:.3}));t.add(E(f,r-.01,.47,0));for(let m=0;m<6;m++)t.add(E(D(.02,.025,1.4,.008,u),r-.045,.1+m*.14,0));for(let m of[-.79,.79])t.add(E(D(.06,.6,.09,.02,i),r,1.26,m),E(D(.03,.16,.1,.02,n),r-.04,.24,m*.97));t.add(E(D(.05,.1,1.7,.02,u),r-.02,-.04,0));let g=it({color:"#7d4a24",roughness:.7}),x=it({color:"#2a1a12",roughness:.9}),d=it({color:"#f3ece2",roughness:.8}),_=(m,y,M)=>{let S=new ut,b=(v,T,C,R,U)=>{U&&(v.rotation.z=U),S.add(E(v,T,C,R||0))};b(pn(M,.62,.3,.25),-.55,.72,0),b(pn(M,.17,.4,.13),.02,.98,0,-.55),b(pn(M,.24,.12,.1),.3,1.24,0,-.42),b(pn(M,.1,.085,.085),.45,1.16,0,-.3),b(pn(d,.13,.03,.045),.33,1.325,0,-.45);for(let v of[-1,1]){b(ie(.02,X.krom,10,8),.28,1.305,v*.088),b(ie(.019,u,10,8),.283,1.305,v*.092);let T=new K(new Qn(.035,.12,12),M);T.rotation.x=v*.2,b(T,.14,1.4,v*.055),b(ie(.012,u,8,6),.53,1.16,v*.035)}for(let v=0;v<7;v++)b(pn(x,.07,.09,.03),.11-v*.055,1.34-v*.085,0,-.5);for(let v of[-.95,-.18])for(let T of[-1,1])b(pn(M,.06,.32,.06),v,.3,T*.13);S.position.set(m,.02,y),S.scale.setScalar(.93),t.add(S)};_(-1.62,-.38,g),_(-1.7,.38,it({color:"#c9b39a",roughness:.7}))}lyktor(t,e){let n=this.framl;this.lyktM=this.xM=null;let i=()=>new we({color:"#e9eef2",roughness:.12,metalness:.1,clearcoat:1,emissive:"#fff4d8",emissiveIntensity:.05}),r=(a,l,c,h,u,p)=>{let f=new ut,g=new K(new me(h,h*(p==="retro"?.2:.13),14,44),p==="svart"?X.svart:X.krom),x=ie(1,u,32,18),d=new K(new pe(h*1.06,h*.8,h*1.1,36),X.svart);x.scale.set(h*.95,h*.95,h*.34),d.rotation.x=Math.PI/2,d.position.z=-h*.55,f.add(g,x,d),f.position.set(a,l,c),f.rotation.y=Math.PI/2,n.add(f)},o=(a,l)=>this.hit([3.2,a,l],[-1,0,0]).x;if(t==="rund"){this.lyktM=i();for(let a of[-1,1])r(o(.95,a*.66)+.015,.95,a*.66,.125,this.lyktM)}if(t==="retro"){this.lyktM=i();for(let a of[-1,1]){r(o(.96,a*.65)+.02,.96,a*.65,.145,this.lyktM,"retro");let l=D(.1,.03,.3,.012,X.krom);n.add(E(l,o(1.09,a*.62)+.03,1.115,a*.63))}n.add(E(D(.05,.035,.9,.012,X.krom),2.445,1.04,0),E(D(.05,.035,.9,.012,X.krom),2.445,.87,0))}if(t==="offroad"){let a=this.xM=i();n.add(qt([I(2.42,.74,-.6),I(2.54,.76,-.5),I(2.57,.76,0),I(2.54,.76,.5),I(2.42,.74,.6)],.02,X.svart,30));for(let l of[-.39,-.13,.13,.39])r(2.6,.86,l,.085,a,"svart")}}};function Dv(s,t){let e=s.side,n=s.top,i=s.front,r=s.rear,o="#070b10",a="rgba(0,0,0,.92)",l="#15171a";Wi(s,t.livery,{tx:.36,ty:.8,px:96,by:.95,hx:1.86,hfl:.28,fl:[1,.24,1,.36]}),e.fill([[-2.8,0],[2.8,0],[2.8,.53],[2.05,.53],[1.9,.5],[-1.9,.5],[-2.05,.53],[-2.8,.53]],l,te);let c=[[1.16,1.275],[.92,1.5,.66,1.665],[.54,1.705,.36,1.71],[-.06,1.7],[-.13,1.69,-.13,1.62],[-.13,1.275]];e.fill(c,o,Ye),e.line(c,"#050607",.03,te,!0),e.line([[-.13,1.262],[1.17,1.262]],"#c9ced4",.012),e.fill([[.8,1.28],[.83,1.28],[.83,1.6],[.8,1.62]],"#0a0b0d",te),e.line([[1.14,1.25],[1.16,.9,1.02,.58],[.98,.53,.9,.53],[-.1,.53],[-.2,.53,-.2,.62],[-.2,1.25]],a,.012,Ce),e.line([[-.09,1.075],[.12,1.077]],"rgba(0,0,0,.7)",.044,te),e.line([[-.085,1.079],[.115,1.081]],"#c9ced4",.015),e.fill([[-.345,.48],[-.315,.48],[-.315,1.24],[-.345,1.24]],"#030404",te),e.line([[1.98,1.13],[2.03,.85,2,.55]],a,.009,Ce),e.line([[-2.2,1],[-2.22,.75,-2.2,.56]],a,.009,Ce);{let[d,_]=e.map(-2.08,1.02);e.g.strokeStyle=a,e.k.strokeStyle=Ce,[e.g,e.k].forEach(m=>{m.lineWidth=3,m.beginPath(),m.arc(d,_,30,0,7),m.stroke()})}e.line([[-2.4,.665],[-1.98,.665]],"rgba(0,0,0,.25)",.008),e.line([[-.93,.665],[.95,.665]],"rgba(0,0,0,.25)",.008);{let[d,_]=Xi[t.engine],[m,y]=e.map(-.62,1);e.g.fillStyle="#f4f6f8",e.g.beginPath(),e.g.roundRect(m-40,y-16,80,32,8),e.g.fill(),ui(e,d,-.62,.998,28,_)}let h=[[1.335,-.74],[1.4,0,1.335,.74],[1.05,.73,.74,.655],[.78,0,.74,-.655],[1.05,-.73,1.335,-.74]];n.fill(h,o,Ye),n.line(h,"#050607",.035,te,!0);for(let d of[-1,1])n.line([[1.46,d*.82],[1.86,d*.82,2.16,d*.74],[2.3,d*.64,2.33,0]],a,.012,Ce),n.line([[1.5,d*.4],[1.9,d*.42,2.28,d*.36]],"rgba(0,0,0,.35)",.01);n.fill([[1.4,-.62],[1.45,0,1.4,.62],[1.48,.62],[1.53,0,1.48,-.62]],"#0a0b0d",te),i.fill([[-1.12,0],[1.12,0],[1.12,.7],[-1.12,.7]],l,te),i.fill([[-.8,.805],[.8,.805],[.8,1.085],[-.8,1.085]],"#0a0c0f",re),i.line([[-.8,.805],[.8,.805],[.8,1.085],[-.8,1.085]],"#c9ced4",.014,null,!0);for(let d=0;d<5;d++)i.line([[-.46,.845+d*.052],[.46,.845+d*.052]],"#39414b",.016);let u=t.head,p="#fffaf0";for(let d of[-1,1]){let _=(y,M,S,b,v,T)=>i.fill([[d*y,S],[d*M,S],[d*M,b],[d*y,b]],v,T),m=(y,M,S,b)=>{_(y,M,S,b,"#e2e7ec",re),_(y+.02,M-.02,S+.02,b-.02,p,Xt);for(let v=1;v<4;v++)i.line([[d*(y+(M-y)*v/4),S+.02],[d*(y+(M-y)*v/4),b-.02]],"rgba(90,100,112,.55)",.006)};(u==="fyrkant"||u==="offroad")&&m(.52,.775,.83,1.06),u==="kvadrat"&&(m(.53,.775,.83,.935),m(.53,.775,.955,1.06))}let f=[[-.62,1.3],[.62,1.3],[.56,1.68],[-.56,1.68]];r.fill([[-.8,1.255],[.8,1.255],[.64,1.73],[-.64,1.73]],"#07080a",re),r.fill(f,o,Ye),r.line(f,"#050607",.02,te,!0),r.fill([[-1.12,0],[1.12,0],[1.12,.7],[-1.12,.7]],l,te),r.line([[-.74,1.2],[-.74,.72],[.74,.72],[.74,1.2]],a,.012,Ce),r.fill([[-.13,1.1],[.13,1.1],[.13,1.16],[-.13,1.16]],"#0a0b0d",te),r.line([[-.1,1.13],[.1,1.13]],"#c9ced4",.014),r.line([[-.66,1.03],[.66,1.03]],"rgba(0,0,0,.28)",.01),r.line([[-.66,.8],[.66,.8]],"rgba(0,0,0,.28)",.01),r.fill([[-.26,.85],[.26,.85],[.26,.95],[-.26,.95]],"#f3f5f7"),ui(r,"BUS 727",0,.9,42,"#15171b");let g="#ff1a14",x=t.tail;for(let d of[-1,1]){let _=(y,M,S,b,v,T)=>r.fill([[d*y,S],[d*M,S],[d*M,b],[d*y,b]],v,T),m=(y,M)=>{let[S,b]=r.map(d*.835,y);[[M,g,Xt],[M*.62,"#2a0305",re],[M*.3,g,Xt]].forEach(([v,T,C])=>{r.g.fillStyle=T,r.k.fillStyle=C,[r.g,r.k].forEach(R=>{R.beginPath(),R.arc(S,b,v,0,7),R.fill()})})};if(_(.76,1,.75,1.18,"#1a0304",re),x==="fyrkant"&&(r.line([[d*.785,.9],[d*.885,.9],[d*.885,1.155],[d*.785,1.155]],g,.02,Xt,!0),_(.81,.86,.95,1.1,g,Xt)),x==="stack")for(let y=0;y<6;y++)_(.785,.89,.895+y*.045,.925+y*.045,g,Xt);x==="rund"&&m(1.03,27),x==="dubbel"&&(m(1.095,21),m(.965,21))}e.fill([[-2.55,.77],[-2.3,.77],[-2.3,1.17],[-2.55,1.17]],"#1a0304",re),e.line([[-2.335,.92],[-2.335,1.14]],g,.016,Xt)}Is.VY={hel:[.62,.12,[0,.88,0],11],head:[1,.1,[2.1,.92,.25],4.8],tail:[-2.2,.14,[-2.2,.98,.1],5],hood:[.95,.34,[1.75,1.18,0],5],roof:[.72,.18,[.1,1.72,0],5.8],wing:[-2.45,.18,[-1.8,1.45,0],7],wheels:[.2,.05,[1.5,.43,.85],3],sp_flak:[.85,.3,[-1.2,1.32,0],6.8],sp_kapa:[-2.55,.18,[-1.1,1.4,0],7.2],sp_slap:[.45,.12,[-2.9,.85,0],13.2]};Is.LUCKVY={dorr:[.55,.12],motor:[.95,.4],bak:[-2.25,.22]};Is.kon=[2.66,.93,.64];var up=[-1.684,1.684],dp=[.375,.36],Nv=-2.6,Uv=3,Fv=1.75,Ov=1.08,fu=.95,mu=[-2.12,-1.9,-1.3,-.6,-.1,.35,.72,1.1,1.684,2.2,2.5,2.62],Bv=Be(mu,[.27,.21,.13,.11,.11,.11,.12,.145,.225,.255,.245,.245]),kv=Be(mu,[.4,.46,.54,.625,.66,.665,.65,.615,.535,.43,.36,.33]),zv=Be(mu,[.075,.11,.22,.33,.35,.345,.31,.265,.185,.13,.105,.095]),gu=s=>{let t=Bv(s),e=kv(s),n=zv(s),i=e-t;return bn([[t,0],[t,n*.55],[t+i*.04,n*.86],[t+i*.26,n*.98],[t+i*.55,n],[t+i*.8,n*.96],[e-i*.03,n*.8],[e,n*.5],[e,0]],40)},dc=[-1.72,-1.3,-.8,-.3,.1,.4],Gv=Be(dc,[.21,.37,.57,.69,.73,.73]),Vv=Be(dc,[.37,.45,.53,.572,.585,.58]),Hv=Be(dc,[.15,.13,.12,.13,.15,.2]),Wv=Be(dc,[.02,.06,.13,.18,.19,.14]),_u=s=>{let t=Gv(s),e=Vv(s),n=Hv(s),i=Wv(s),r=e-n;return bn([[n,0],[n,(t-i)*.7],[n,t-i],[n+r*.22,t-i*.92],[n+r*.46,t-i*.25],[n+r*.66,t],[e-r*.14,t],[e-r*.01,t-.045],[e+.004,t-.16],[e+.012,.2],[e,0]],56)},Xv=(s,t)=>Math.max(s>-2.12&&s<2.62?Gi(gu(s),t):0,s>-1.72&&s<.42?Gi(_u(s),t):0),uc=(s,t)=>Math.max(Vi(gu(s),t),s>-1.72&&s<.42?Vi(_u(s),t):0),qv=()=>rc([Xn(-2.12,2.62,150,12,gu,(s,t)=>cn(s,-2.12,-1,t,.34,.04,.12,.01,0),(s,t)=>cn(s,2.62,1,t,.285,.1,.3,.02,0),40),Xn(-1.72,.4,70,10,_u,(s,t)=>cn(s,-1.72,-1,t,.26,.06,.2,.01,0),(s,t)=>cn(s,.4,1,t,.4,.045,.1,.015,.1),56)]),fc=[-1.98,-1.6,-1.2,-.8,-.5,-.36],Yv=Be(fc,[.5,.6,.73,.875,.975,1]),Zv=Be(fc,[.34,.38,.42,.46,.48,.5]),$v=Be(fc,[.09,.16,.24,.3,.3,.26]),Jv=Be(fc,[.04,.055,.075,.1,.115,.115]),Kv=s=>{let t=Zv(s),e=Yv(s),n=e-t,i=$v(s),r=Jv(s);return bn([[t,i],[t+n*.22,i*.93],[t+n*.46,(i+r)*.47],[t+n*.68,r*1.05],[t+n*.88,r],[e-n*.015,r*.72],[e,r*.3],[e,0]],40)},jv=()=>Xn(-1.98,-.36,80,10,Kv,(s,t)=>cn(s,-1.98,-1,t,.42,.05,.2,.01,0),(s,t)=>cn(s,-.36,1,t,.78,.035,.07,.005,0),40),pu={namn:"formel",fri:!0,alt:fu,WX:up,WR:dp,ARCH:[.1,.1],X0:Nv,X1:Uv,Y1:Fv,Z1:Ov,DORR:null,txt:[-.34,.38,.68,.2],emb:[-.98,.7,.14,.05],hyttBak:-99,fram:2.625,bak:-2.125,botten:.165,ler:.48,lerZ:.07,kantY:.13,kupe:"if(vP.x > -.30 && vP.x < .60 && abs(vP.z) < .245 - max(0., vP.x - .30) * .42 && n.y > .3 && vP.y > .50) discard;",topY:uc,sideZ:Xv,bodyGeo:qv,cabGeo:jv},hc=(s,t)=>it({color:s,roughness:t??.25,clearcoat:1}),Qv={mjuk:"#e8302a",medium:"#f5c02e",hard:"#f4f6f8",regn:"#2f8fe8"},Cr=(s,t,e,n,i,r)=>{let o=new K(new pe(n,n,t.distanceTo(e),10),i);return o.position.copy(t).add(e).multiplyScalar(.5),o.quaternion.setFromUnitVectors(I(0,1,0),e.clone().sub(t).normalize()),r&&(o.scale.x=r),s.add(o),o},Ls=class extends Wn{constructor(t){super(t),this.neon.forEach(e=>{e.position.x=-.36,e.position.y=.07}),this.taket.position.set(-.7,.912,0),this.taket.scale.setScalar(.62),this.mitt=[.15,1.12],this.bakl=new ut,this.body.add(this.bakl)}get F(){return pu}get metall(){return .2}get hjulM(){return[[.785,.37],[.8,.29]]}arken(t,e){ty(t,e)}set(t,e){this.farg2(t),super.set(t,e),this.mitt=[.15,1.12],this.forare.visible=!0,t.head==="ingen"&&this.fram.forEach(i=>{i.visible=!1});let n=e&&e.lights&&e.lights!=="av";this.bakM.emissiveIntensity=n?3.2:.35}farg2(t){if(t.sp_monster&&t.sp_monster!=="ingen")this.lack2.color.set(t.sp_farg2||"#f4f6f8"),this.lack2.metalness=.08;else{this.lacks.indexOf(this.lack2)<0&&this.lacks.push(this.lack2);return}let e=this.lacks.indexOf(this.lack2);e>=0&&this.lacks.splice(e,1)}fixed(){let t=this.body,e=X.kol,n=X.svart,i=this.lack2=it({color:"#d3201c",metalness:.2,roughness:.3,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:1.15});this.bakM=new we({color:"#8a120c",roughness:.25,clearcoat:1,emissive:"#ff1a10",emissiveIntensity:.35}),t.add(Rr([[.62,.3],[.55,.62,.36,.78],[-1.02,.79],[-1.14,.76,-1.18,.56],[-1.95,.46],[-1.95,-.46],[-1.18,-.56],[-1.14,-.76,-1.02,-.79],[.36,-.78],[.55,-.62,.62,-.3]],.075,.022,e),E(D(2.5,.016,.28,.006,it({color:"#b98a52",roughness:.8})),-.55,.066,0));for(let u of[-1,1]){t.add(Pe([[.4,.09],[-.95,.09],[-.98,.135],[-.55,.15],[.2,.165],[.4,.2]],u*.782,.01,e,.002));for(let _=0;_<4;_++){let m=Pe([[.62,.1],[.46,.1],[.42,.4-_*.05],[.52,.38-_*.05]],0,.008,e,.002),y=new ut;y.add(m),y.rotation.y=-u*.22,t.add(E(y,.06,0,u*(.4+_*.09)))}let p=D(.02,.2,.34,.07,X.inre),f=D(.03,.225,.37,.085,this.lack);t.add(E(f,.446,.465,u*.515),E(p,.456,.465,u*.515));for(let _=0;_<3;_++)t.add(E(D(.012,.008,.31,.003,n),.468,.41+_*.055,u*.515));let g=ie(1,this.lack,24,16);g.scale.set(.075,.042,.1);let x=ie(1,X.krom,20,12);x.scale.set(.01,.034,.085),t.add(E(g,.58,.765,u*.6),E(x,.511,.765,u*.6)),Cr(t,I(.56,.6,u*.3),I(.57,.745,u*.55),.01,n,1.8),Cr(t,I(.42,.57,u*.56),I(.55,.735,u*.6),.009,n,1.8),t.add(Pe([[2.74,.075],[2.74,.15],[2.62,.27,2.4,.3],[2.24,.3],[2.24,.09],[2.36,.075]],u*.93,.016,i,.004),Pe([[2.62,.13],[2.4,.13],[2.38,.32],[2.6,.3]],u*.085,.014,n));let d=fn(.1,.46,.012,e,.1,0);t.add(E(d,2.48,.078,u*.965));for(let _ of[.12,.28,.44])t.add(Pe([[-1.86,.08],[-2.26,.2],[-2.26,.3],[-2.05,.26],[-1.86,.15]],u*_,.01,e,.002))}let r=Rr([[-1.9,-.47],[-2.27,-.47],[-2.27,.47],[-1.9,.47]],0,.012,e),o=new ut;o.add(r),o.position.set(-1.9,.095,0),r.position.x=1.9,o.rotation.z=-.42,t.add(o,E(D(.035,.045,.98,.012,n),-2.255,.265,0));let a=(u,p,f,g,x,d)=>{let _=fn(f,g,.022,x,.12,-.05);_.rotation.z=-d,t.add(E(_,u,p,0))};a(2.6,.115,1.84,.24,e,.04),a(2.44,.15,1.84,.16,i,.2);for(let u of[-1,1])for(let[p,f,g,x]of[[2.345,.195,e,.34],[2.275,.24,this.lack,.44]]){let d=fn(.76,.11,.016,g,.12,0);d.rotation.z=-x,t.add(E(d,p,f,u*.54))}let l=it({color:"#1a1c20",roughness:.35,metalness:.3,clearcoat:.6});for(let u of[-1,1])t.add(qt([I(.47,.905,0),I(.43,.915,u*.1),I(.28,.925,u*.215),I(.02,.915,u*.262),I(-.22,.875,u*.262),I(-.36,.79,u*.25),I(-.42,.66,u*.24)],.027,l,50));t.add(qt([I(.7,.63,0),I(.62,.74,0),I(.53,.85,0),I(.45,.912,0)],.021,l,20));for(let u of[-1,1]){let p=[];for(let f of[-.3,-.15,0,.15,.3,.42,.52,.585]){let g=.245-Math.max(0,f-.3)*.42;p.push(I(f,uc(f,g)+.004,u*g))}p.push(I(.605,uc(.605,0)+.004,0)),t.add(qt(p,.02,n,50)),t.add(E(D(.42,.1,.07,.03,it({color:"#22252a",roughness:.85})),-.09,.655,u*.215))}let c=ie(1,X.inre,28,18);c.scale.set(.016,.066,.082);let h=new K(new me(.082,.011,10,40),e);h.rotation.y=Math.PI/2,h.scale.set(1,.82,1),t.add(E(c,-.322,.905,0),E(h,-.318,.905,0)),t.add(E(D(.012,.13,.012,.003,n),-.312,.905,0)),t.add(Pe([[-.92,.8],[-1.05,.84,-1.3,.84],[-1.88,.8],[-2,.6],[-1.96,.48],[-1.5,.58]],0,.014,i,.004));for(let u of[-1,1])t.add(E(D(.3,.05,.012,.02,X.inre),-1.48,.515,u*.165))}inside(){let t=this.inre=new ut,e=it({color:"#17191d",roughness:.8});this.body.add(t),t.add(E(D(.95,.03,.56,.01,e),.12,.2,0));let n=D(.12,.56,.4,.05,e);n.rotation.z=.42,t.add(E(n,-.16,.45,0));let i=new ut;i.add(D(.035,.12,.24,.03,X.svart),E(D(.012,.055,.1,.008,it({color:"#101a2a",emissive:"#39d0ff",emissiveIntensity:.8,roughness:.2})),-.022,.012,0));for(let[x,d,_]of[[-.03,.07,"#e8302a"],[-.03,-.07,"#43d05a"],[.03,.085,"#f5c02e"],[.03,-.085,"#2f8fe8"]])i.add(E(ie(.01,hc(_),10,8),-.022,x,d));i.rotation.z=-.35,t.add(E(i,.4,.64,0)),oe(t);let r=this.forare=new ut;this.hj=hc("#f5c02e",.16),this.hj2=hc("#e8473c",.16);let o=it({color:"#e9edf1",roughness:.75}),a=it({color:"#20242a",roughness:.7}),l=ie(1,o);l.scale.set(.15,.18,.205),r.add(E(l,-.06,.56,0));for(let x of[-1,1])r.add(qt([I(-.04,.62,x*.17),I(.16,.55,x*.2),I(.36,.64,x*.12)],.042,o,14),E(ie(.038,a,14,10),.385,.645,x*.115));let c=ie(.135,this.hj,40,28);c.scale.set(1.06,1.05,.95);let h=ie(1,this.hj,24,16);h.scale.set(.07,.06,.082);let u=new K(new Je(.1395,36,12,Math.PI-1.25,2.5,1.18,.5),it({color:"#0b0e14",roughness:.04,clearcoat:1,metalness:.3}));u.scale.set(1.06,1.05,.95);let p=new K(new Je(.1368,40,8,0,6.283,.52,.2),this.hj2);p.scale.set(1.06,1.05,.95);let f=new K(new Je(.1368,24,8,0,6.283,0,.22),this.hj2);f.scale.copy(p.scale);let g=new ut;g.add(c,E(h,.066,-.07,0),u,p,f),g.position.set(0,.805,0),g.rotation.z=-.06,r.add(g),oe(r),t.add(r)}lampplats(){let t=[];for(let e of[-1,1])t.push(["ind",.022,.07,[2.752,.115,e*.93],[-1,0,0],.45,"#ff9a20"],["ind",.09,.03,[-2.278,.265,e*.43],[1,0,0],.45,"#ff9a20"],["rev",.09,.03,[-2.278,.265,e*.27],[1,0,0],.5,"#ffffff"],["dimF",.08,.022,[2.728,.12,e*.52],[-1,0,0],.5,"#fff0b0"]);return t.push(["dimR",.2,.03,[-2.278,.265,0],[1,0,0],.55,"#ff2a18"]),t}hit(t,e){return Math.abs(t[0])>2.2?I(...t):super.hit(t,e)}get spegelBlink(){return[.6,.765,.7]}get skenF(){return[2.42,.345,.16]}get skenB(){return[-2.27,.36,.1]}hjulhus(){this.arch.clear(),this.U.uA0.value.set(-1.684,-9,.01),this.U.uA1.value.set(1.684,-9,.01)}fjadring(t){let e=this.susp,n=it({color:"#1b1d21",roughness:.4,metalness:.2,clearcoat:.5}),i=this.lift,r=it({color:"#f28a1e",roughness:.3,metalness:.4,clearcoat:1});up.forEach((o,a)=>{let l=a?[.485,.175]:[.45,.15],c=a?[.27,.165]:[.25,.16],h=a?.67:.62,u=a?.24:.3;for(let p of[-1,1]){for(let g of[-1,1])Cr(e,I(o+g*u,l[0]+i,p*l[1]),I(o,t[a]+.11,p*h),.013,n,1.7),Cr(e,I(o+g*u,c[0]+i,p*c[1]),I(o,t[a]-.12,p*h),.013,n,1.7);Cr(e,I(o+(a?.05:.12),l[0]+i+.015,p*l[1]),I(o,t[a]-.1,p*(h-.03)),.011,n),Cr(e,I(o-(a?.14:.2),(a?.4:.33)+i,p*.17),I(o-.12,t[a]+.02,p*h),.009,X.alu);let f=new K(new pe(t[a]*.5,t[a]*.46,.13,32),X.kol);if(f.rotation.x=p*Math.PI/2,e.add(E(f,o,t[a],p*(h+.03))),i>.05){let g=I(o+.02,l[0]+i+.02,p*(l[1]+.06)),x=I(o+.02,t[a]-.06,p*(h-.1)),d=[],_=x.clone().sub(g),m=I(1,0,0),y=_.clone().normalize().cross(m);for(let M=0;M<=110;M++){let S=M/110*6.283*8;d.push(g.clone().addScaledVector(_,M/110).addScaledVector(m,Math.cos(S)*.038).addScaledVector(y,Math.sin(S)*.038))}e.add(new K(new dn(new rn(d),170,.01,6),r))}}})}egna(t,e,n){n("hjalm",t.sp_hjalm,()=>{let i=t.sp_hjalm||"#f5c02e";this.hj.color.set(i),this.hj2.color.set(i==="#e8473c"?"#2f6fd6":"#e8473c")}),n("dack",[this.key.hjul,t.sp_dack],()=>{let i=t.sp_dack||"mjuk",r=it({color:Qv[i],roughness:.7}),o=it({color:"#3a3e45",roughness:.9});this.spin.forEach(([a],l)=>{let c=l>>1,h=JSON.parse(this.key.hjul)[1]*dp[c],u=this.hjulM[c][1]/2;a.children.filter(g=>g.userData.ring).forEach(g=>a.remove(g));let p=new ut,f=u*1.043;if(p.userData.ring=1,p.add(Ke([[h*.835,f-.004],[h*.85,f+.002],[h*.905,f+.002],[h*.92,f-.006]].reverse(),r,80)),i==="regn")for(let g=0;g<30;g++)for(let x of[-1,1]){let d=g/30*6.283,_=new K(new mn(.016,.006,u*.8),o);_.position.set(Math.cos(d)*h,Math.sin(d)*h,x*u*.45),_.rotation.set(0,0,d+Math.PI/2),_.rotateY(x*.5),p.add(_)}oe(p),p.userData.ring=1,a.add(p)})}),n("kjol",[t.sp_kamera],()=>{let i=this.kjol;if(i.clear(),t.sp_kamera==="ja"){i.add(E(D(.05,.07,.022,.008,X.svart),-.5,1,0),E(D(.1,.045,.26,.018,X.svart),-.49,1.045,0));for(let r of[-1,1]){i.add(E(D(.102,.047,.035,.015,hc("#f5c02e")),-.49,1.045,r*.115));let o=ie(1,X.glas,16,10);o.scale.set(.012,.016,.016),i.add(E(o,-.44,1.047,r*.075))}oe(i)}}),n("bakl",t.tail,()=>{let i=this.bakl,r=X.svart,o=this.bakM,a=-2.19;if(i.clear(),i.add(E(D(.12,.085,.09,.02,r),-2.14,.345,0)),t.tail==="regn"){i.add(E(D(.03,.125,.125,.012,r),a,.37,0));for(let l=0;l<4;l++)for(let c=0;c<4;c++)i.add(E(D(.012,.021,.021,.004,o),a-.018,.328+l*.028,(c-1.5)*.028))}if(t.tail==="list"&&i.add(E(D(.03,.05,.54,.016,r),a,.37,0),E(D(.012,.02,.5,.007,o),a-.017,.37,0)),t.tail==="trekant"){i.add(Pe([[0,0],[.001,0],[.001,.001]],0,.001,r));let l=new nn;l.moveTo(-.095,.06),l.lineTo(.095,.06),l.lineTo(0,-.085),l.closePath();let c=new Fi;c.moveTo(-.05,.036),c.lineTo(0,-.04),c.lineTo(.05,.036),c.closePath();let h=new K(new Mn(l,{depth:.02,bevelEnabled:!0,bevelSize:.014,bevelThickness:.004,bevelSegments:2}),r);h.rotation.y=-Math.PI/2,i.add(E(h,a+.01,.385,0)),l.holes.push(c);let u=new K(new Mn(l,{depth:.012,bevelEnabled:!1}),o);u.rotation.y=-Math.PI/2,i.add(E(u,a-.012,.385,0))}oe(i)})}takPlats(){return[0,0]}takdel(t,e){super.takdel(t,e),t!=="inget"&&this.taket.add(E(D(.26,.08,.2,.03,X.svart),-.02,-.03,0))}vinge(t){let e=this.parts,n=this.lack,i=this.lack2,r=X.kol,o=(l,c,h,u,p,f,g)=>{let x=fn(l,c,g||.03,p,.16,0);x.rotation.z=-f,e.add(E(x,h,u,0))},a=(l,c)=>{for(let h of[-1,1])e.add(Pe([[-1.84,.44],[-1.74,.46],[l+.16,c-.12,l+.06,c],[l-.06,c],[l+.02,c-.16,-1.84,.44]],h*.05,.012,r,.003))};if(t==="lapp"){o(.92,.22,-2.12,.545,n,.1),o(.92,.1,-2.25,.585,r,.3,.016),e.add(E(D(.2,.06,.06,.02,r),-2.02,.5,0));for(let l of[-1,1])e.add(Pe([[-1.98,.5],[-2.3,.5],[-2.32,.64],[-2.05,.6]],l*.465,.012,i))}if(t==="hog"){a(-2.1,1.05),o(1.16,.32,-2.12,1.07,n,.1,.036);for(let l of[-1,1])e.add(Pe([[-1.94,1],[-1.93,1.09],[-2.3,1.17],[-2.32,1.02],[-2.1,.97]],l*.585,.014,i))}if(t==="dubbel"){a(-2.08,.98),o(1.06,.3,-2.08,.8,r,.08,.034),o(1.06,.28,-2.14,1.04,n,.12,.034);for(let l of[-1,1])e.add(Pe([[-1.9,.74],[-1.92,.9],[-1.99,1.1,-2.1,1.13],[-2.32,1.14],[-2.32,.74]],l*.535,.014,i))}if(t==="gt"){a(-2.1,.88),o(1,.36,-2.11,.885,n,.1,.036),o(1,.17,-2.32,.965,r,.52,.02),o(.98,.17,-2.2,.5,r,.25,.018),e.add(E(D(.1,.03,.035,.012,r),-2.26,.975,0));for(let l of[-1,1]){e.add(Pe([[-1.89,.8],[-1.9,.96],[-1.98,1.02,-2.1,1.03],[-2.42,1.04],[-2.43,.72],[-2.4,.56,-2.33,.5],[-2.3,.33],[-2.12,.33],[-2.1,.52,-1.98,.64]],l*.505,.016,i));for(let c=0;c<3;c++)e.add(E(D(.1,.01,.004,.002,X.inre),-2.34,.82-c*.035,l*.516))}}}huv(t){let e=this.parts;if(t==="scoop"){let n=new K(new Je(1,40,20,0,6.283,0,1.571),this.lack);n.scale.set(.24,.085,.125),n.rotation.z=-.12,e.add(E(n,1.02,.6,0));let i=ie(1,X.inre,24,14);i.scale.set(.035,.032,.085),e.add(E(i,1.215,.612,0),E(D(.01,.006,.15,.002,X.krom),1.248,.61,0))}if(t==="kupol"){let n=new K(new Je(1,44,20,0,6.283,0,1.571),this.lack);n.scale.set(.4,.075,.17),n.rotation.z=-.13,e.add(E(n,1.18,.585,0));for(let i of[-1,1])e.add(qt([I(.9,.672,i*.055),I(1.15,.668,i*.06),I(1.42,.612,i*.05)],.006,X.krom,20))}if(t==="ventiler")for(let n of[-1,1])for(let i=0;i<6;i++){let r=.05-i*.125,o=.5-i*.012,a=fn(.24-i*.012,.085,.012,X.kol,.1,0);a.rotation.z=.24,e.add(E(a,r,uc(r,o)+.014,n*o))}}avgas(t){let e={el:[],v6:[[.47,0]],v8:[[.47,-.052],[.47,.052]],v12:[[.445,-.046],[.445,.046],[.53,-.046],[.53,.046]],diesel:[[.48,0]]}[t],n={v12:.74,v8:.85,diesel:1.45}[t]||1.15;e.forEach(([i,r])=>{let o=Ke([[.04,-.16],[.047,.07],[.052,.076],[.047,.08],[.04,.06],[.036,-.12]],t==="diesel"?X.alu:X.krom,36);o.rotation.set(0,0,Math.PI/2),o.scale.set(n,1,n),this.pipes.add(E(o,-2.12,i,r));let a=new K(new Pn(.038*n,24),X.inre);a.rotation.y=-Math.PI/2,this.pipes.add(E(a,-2.175,i,r))})}lyktor(t){let e=this.framl;if(this.lyktM=null,t==="ingen")return;let n=this.lyktM=new we({color:"#e9eef2",roughness:.12,clearcoat:1,emissive:"#f4f8ff",emissiveIntensity:.05}),i=X.svart;if(t==="smal")for(let r of[-1,1]){let o=D(.26,.055,.06,.022,i),a=D(.17,.016,.012,.006,n),l=D(.014,.032,.042,.008,n);o.rotation.y=a.rotation.y=r*.1,o.rotation.z=a.rotation.z=-.14,e.add(E(o,2.26,.355,r*.142),E(a,2.27,.357,r*.174),E(l,2.392,.337,r*.132))}if(t==="stav"){e.add(E(D(.045,.042,.66,.016,i),2.58,.395,0),E(D(.012,.02,.62,.007,n),2.604,.395,0));for(let r of[-1,1])e.add(E(D(.03,.07,.014,.005,i),2.55,.35,r*.06))}}};function ty(s,t){let e=s.side,n=s.top,i=s.front,r=s.rear,o="rgba(0,0,0,.85)",a=t.sp_farg2||"#f4f6f8",l=t.sp_monster;if(l==="halv"&&(e.fill([[.12,0],[.46,1.75],[-2.6,1.75],[-2.6,0]],a),n.fill([[.25,-1.1],[.25,1.1],[-2.6,1.1],[-2.6,-1.1]],a),r.fill([[-1.1,0],[1.1,0],[1.1,1.7],[-1.1,1.7]],a),e.line([[.12,0],[.46,1.75]],"#111317",.016),n.line([[.25,-1.1],[.25,1.1]],"#111317",.016)),l==="pil"&&(e.fill([[2.8,.27],[1,.42],[.3,.4],[-2.3,.6],[-2.3,.4],[.3,.27],[1,.32],[2.8,.25]],a),e.fill([[-.36,.7],[-2.1,.52],[-2.1,.4],[-.36,.84]],a),n.fill([[2.75,0],[1.2,.1],[.55,.3],[.3,.62],[-1.75,.38],[-1.75,.2],[.1,.4],[.75,0],[.1,-.4],[-1.75,-.2],[-1.75,-.38],[.3,-.62],[.55,-.3],[1.2,-.1]],a)),l==="rand"){for(let[S,b]of[[.3,.37],[.42,.465]])e.fill([[2.8,S-.02],[.5,S+.05],[-2.4,S+.02],[-2.4,b+.02],[.5,b+.05],[2.8,b-.02]],a);e.fill([[-.3,.8],[-2.1,.47],[-2.1,.51],[-.3,.87]],a);for(let S of[-1,1])n.fill([[2.8,S*.03],[2.8,S*.06],[-2.4,S*.11],[-2.4,S*.05]],a),n.fill([[.5,S*.46],[.5,S*.56],[-1.8,S*.3],[-1.8,S*.22]],a);i.fill([[-.06,0],[-.03,0],[-.03,1],[-.06,1]],a),i.fill([[.06,0],[.03,0],[.03,1],[.06,1]],a)}Wi(s,t.livery,{tx:0,ty:.3,px:62,by:.42,hx:1.32,hfl:0,fl:[.95,-.05,.72,.04],rad:[.075,.03],rb:.085,opx:46,utanText:1}),e.line([[.72,.12],[.74,.66]],o,.008,Ce),e.line([[1.98,.22],[2,.5]],o,.009,Ce),n.line([[1.99,-.2],[1.99,.2]],o,.009,Ce);for(let S=0;S<5;S++)e.line([[-.62-S*.07,.74],[-.66-S*.07,.64]],"#07080a",.018,te);for(let S of[-1,1])n.line([[.36,S*.3],[-.6,S*.32],[-1.6,S*.15]],"rgba(0,0,0,.45)",.008);e.fill([[-1.62,.4],[-1.78,.28],[-1.9,.28],[-1.75,.42]],"#050607",te);let c=e.c.width/e.w,[h,u,p,f]=pu.emb,[g,x,d,_]=pu.txt;for(let[S,b,v,T]of[[g,x,d,_],[h,u,p,f]]){let[C,R]=e.map(S-v-.02,b+T+.02),[U,G]=e.map(S+v+.02,b-T-.02),[,F]=e.map(S,b+T+.02+fu);for(let V of[e.g,e.k])V.drawImage(V.canvas,C*c,R*c,(U-C)*c,(G-R)*c,C,F,U-C,G-R)}let m=(S,b,v)=>[0,1].forEach(T=>{let[C,R]=e.map(S,b+T*fu);e.g.save(),e.g.translate(C,R),e.g.scale(T?-1:1,1.16),e.g.textAlign="center",e.g.textBaseline="middle",v(e.g),e.g.restore()}),y=t.sp_nr&&t.sp_nr!=="ingen"?t.sp_nr:"",M={polis:["POLIS","#0d3f96"],taxi:["TAXI","#15171b"]}[t.livery];if(M&&m(-.1,.32,S=>{S.font="900 62px Arial, sans-serif",S.lineWidth=7,S.lineJoin="round",S.strokeStyle="#fff",S.strokeText(M[0],0,0),S.fillStyle=M[1],S.fillText(M[0],0,0)}),y&&m(M?-.7:-.22,.43,S=>{S.fillStyle="#f6f7f9",S.beginPath(),S.arc(0,0,49,0,7),S.fill(),S.lineWidth=5,S.strokeStyle="#15171b",S.stroke(),S.fillStyle="#15171b",S.font=`900 ${y.length>1?56:72}px Arial, sans-serif`,S.fillText(y,0,3)}),y&&!M){let[S,b]=n.map(1.38,0);n.g.save(),n.g.translate(S,b),n.g.rotate(Math.PI/2),n.g.scale(1,-1),n.g.fillStyle="#f6f7f9",n.g.beginPath(),n.g.ellipse(0,0,50,46,0,0,7),n.g.fill(),n.g.fillStyle="#15171b",n.g.font=`900 ${y.length>1?54:70}px Arial, sans-serif`,n.g.textAlign="center",n.g.textBaseline="middle",n.g.fillText(y,0,4),n.g.restore()}{let[S,b]=Xi[t.engine];m(h,u,v=>{v.fillStyle="#f4f6f8",v.beginPath(),v.roundRect(-36,-14,72,28,8),v.fill(),v.fillStyle=b,v.font="900 24px Arial, sans-serif",v.fillText(S,0,1)})}}Ls.VY={hel:[.66,.2,[0,.48,0],8.8],head:[.8,.26,[2.2,.3,.1],4.6],tail:[-1.8,.16,[-2.1,.48,0],3.7],hood:[.95,.42,[.85,.55,0],5.6],roof:[.72,.22,[-.35,.92,0],4.2],wing:[-2.35,.22,[-1.95,.72,0],5.2],wheels:[.2,.05,[1.684,.37,.8],2.7],sp_monster:[.62,.24,[.15,.48,0],9.4],sp_nr:[.3,.16,[-.1,.5,.5],4.6],sp_dack:[.24,.05,[1.684,.37,.8],2.7],sp_kamera:[.75,.24,[-.25,.92,0],3.4]};Ls.FLIK={tail:[-1.82,.14],engine:[-1.85,.2]};Ls.kon=[2.88,.33,.16];var pp=[-1.336,1.336],ey=[.404,.404],ny=-2.5,iy=3,sy=3,ry=1.2,Ds=-2.16,Pr=2.58,pc=.72,as=[1.5,.9,.3,-.3,-.9,-1.5],Nn={fram:.6,off:-3.22,hx:-2.44,hy:.55},oy=[[.3,0],[.3,.6],[.3,.92],[.34,.985],[.62,1.012],[1.05,1.015],[1.45,1],[1.8,.97],[1.96,.94],[2.055,.86],[2.09,.62],[2.1,.3],[2.1,0]],mp=s=>1-.035*Math.max(0,(s-1.7)/.88)**2-.02*Math.max(0,(-s-1.5)/.66)**2,Vo=s=>bn(oy.map(t=>[t[0],t[1]*mp(s)]),64),ay=[[1.95,0],[1.95,.6],[1.955,.92],[2.03,.985],[2.3,.975],[2.52,.955],[2.68,.92],[2.775,.84],[2.81,.6],[2.82,.3],[2.82,0]],ly=s=>bn(ay.map(t=>[t[0],t[1]*mp(s)]),48),gp=(s,t)=>cn(s,Ds,-1,t,1.2,.1,.09,.015,.015),_p=(s,t)=>Gi(Vo(s),t),cy=(s,t)=>Vi(Vo(s),t),hy=()=>Xn(Ds,Pr,96,14,Vo,gp,(s,t)=>cn(s,Pr,1,t,1.2,.15,.1,.05,-.095),64),uy=()=>Xn(Ds,Pr-.07,60,12,ly,(s,t)=>cn(s,Ds,-1,t,2.36,.1,.16,.015,0),(s,t)=>cn(s,Pr-.07,1,t,2.36,.13,.17,.05,-.1),48),dy=()=>Xn(Ds,Nn.fram,60,14,Vo,gp,null,64),fp={namn:"buss",skift:[1.825,2.445,2.4],WX:pp,WR:ey,ARCH:[.47,.47],X0:ny,X1:iy,Y1:sy,Z1:ry,DORR:null,luckor:[{g:"dorr",typ:"sida",sidor:[1],p:[[1.85,.375],[2.139,.375],[2.139,1.79],[1.85,1.79]],nav:[2,1,1],vrid:(s,t,e,n)=>s.position.set(n[0]-.27*Math.max(0,t-.25)/.75,n[1],n[2]+.075*Math.min(1,t*4))},{g:"dorr",typ:"sida",sidor:[1],p:[[2.141,.375],[2.43,.375],[2.43,1.79],[2.141,1.79]],nav:[2.3,1,1],vrid:(s,t,e,n)=>s.position.set(n[0]+.2*Math.max(0,t-.25)/.75,n[1],n[2]+.075*Math.min(1,t*4))},{g:"motor",typ:"bak",lim:-2.12,p:[[-.1,.52],[.7,.52],[.7,1.05],[-.1,1.05]],nav:[-2.24,1.055,0],vrid:(s,t)=>s.rotation.set(0,0,-1.35*t)}],txt:[.42,.66,.48,.13],emb:[-1.98,.84,.12,.05],hyttBak:Ds-.004,hyttFram:Pr-.066,fram:Pr+.004,bak:Ds-.004,botten:.33,ler:1,kantY:.305,kupe:"",topY:cy,sideZ:_p,bodyGeo:hy,cabGeo:uy},xu={},xp=(s,t)=>xu[s]||(xu[s]=it({color:s,roughness:t||.8})),Tn=(s,t,e,n,i,r,o,a)=>{let l=ie(1,xp(t),14,10);return l.scale.set(s*(r||1),s*(o||1),s*(a||1)),E(l,e,n,i)},fy=["#f0c8a0","#c98a5e","#8a5a3a","#e6b48c"],py=["#4a2a16","#d9a13a","#1c1614","#a8481f","#8b8f96"],vp=["#e8473c","#2f6fd6","#f5c02e","#43b55a","#9a5bd6","#2bb3b1"];function my(s){let t=new ut,e=fy[s%4],n=py[s%5],i=vp[s%6];t.add(Tn(.17,i,-.12,.62,0,.9,1.35,1.2),Tn(.125,e,-.08,.93,0),Tn(.134,n,-.105,.965,0,1,.92,1.02),Tn(.022,e,.05,.92,0));for(let r of[-1,1])t.add(Tn(.016,"#1a1214",.038,.945,r*.042));if(s%3===1)for(let r of[-1,1])t.add(Tn(.05,n,-.13,.92,r*.14,1,1.7,1));return s%4===2&&t.add(Tn(.13,i,-.1,1.035,0,1.05,.55,1.05),Tn(.035,"#f4f6f8",-.1,1.12,0)),t}function gy(s){let t=s%6,e=new ut,n=["#e8943c","#8a5a2b","#f4f1ec","#6cc04a","#ffa9b8","#9c9cae"][t],i=["#fff1dc","#d9b083","#ffffff","#d3f0b8","#ff86a0","#d8d8e2"][t];if(e.add(Tn(.17,vp[(s*5+1)%6],-.12,.62,0,.9,1.35,1.2),Tn(.145,n,-.08,.94,0),Tn(.07,i,.045,.9,0,.9,.75,1.1)),t!==3&&e.add(Tn(.022,t===4?"#c4506e":"#1a1214",.105,.915,0,.8,.8,1.2)),t!==3)for(let o of[-1,1])e.add(Tn(.018,"#1a1214",.048,.985,o*.055));let r=(o,a,l,c,h,u,p)=>{for(let f of[-1,1])e.add(Tn(p||.05,u||n,-.1,.94+o,f*a,l,c,h))};if(t===0)for(let o of[-1,1]){let a=new K(new Qn(.05,.12,10),xp(n));a.rotation.x=o*.25,e.add(E(a,-.09,1.1,o*.085))}if(t===1&&r(.125,.105,.6,1,1),t===2&&r(.24,.055,.5,2.6,.75),t===3){r(.135,.075,1,1,1);for(let o of[-1,1])e.add(Tn(.028,"#ffffff",-.062,1.085,o*.075),Tn(.016,"#1a1214",-.038,1.088,o*.075))}return t===4&&r(.12,.09,.5,.9,.8),t===5&&r(-.01,.145,.8,1.8,.55,"#6e6e80"),e}var Ns=class extends Wn{constructor(t){super(t),this.U.uTx={value:.42},this.U.uNo={value:1};let e=this.glas=new K(this.skal.geometry,ko(this.sheets,this.U,!1,"ruta",0,fp));e.renderOrder=4,this.body.add(e),this.slap=new ut,this.slap.position.set(Nn.hx,Nn.hy,0),this.inre2=new ut,this.inre2.position.set(Nn.off-Nn.hx,-Nn.hy,0),this.slap.add(this.inre2),this.body.add(this.slap),this.slapK=1,this.slapSpin=[],this.vg=new ut,this.pass=new ut,this.body.add(this.pass),this.upp=new ut,this.upp.position.y=pc,this.body.add(this.upp),this.bakre=[this.rum.motor,this.gang.find(n=>n.l.g==="motor").o].concat(this.body.children.filter(n=>(n.isSprite||n.isMesh&&n.material&&Object.values(this.L).includes(n.material))&&n.position.x<-2)),this.klimat()}get F(){return fp}get metall(){return .12}get zoom(){return .9}get hjulM(){return[[.865,.3],[.865,.27]]}arken(t,e){_y(t,e)}set(t,e){let n=t.sp_modell,i=n==="led",r=n==="dubbel";this.dub=r,this.ledd=i,super.set(t,e),this.hytt.visible=this.ruta.visible=this.upp.visible=r,this.slap.visible=i,this.led=i?{h:-Nn.hx,a:Nn.hx-(pp[0]+Nn.off)}:null,this.avx=i?Nn.off:0,this.mitt=i?[-1.37,1.56,0]:r?[.22,1.1,.34,1.2]:[.22,1.04,0];let o=i?this.inre2:this.body;[...this.bakre,this.pipes,this.vg].forEach(l=>{l.parent!==o&&o.add(l)}),this.taket.position.y=this.ac.position.y=r?pc:0,this.U.uTx.value=i?.03:.42,this.U.uNo.value=i||t.livery==="flammor"?0:1;let a=!!(e&&e.natt&&e.drive);this.innM.emissiveIntensity=a?2.2:.55,a!==this._natt&&(this._natt=a,[...Object.values(xu),this.stM].forEach(l=>{l.emissive.copy(l.color),l.emissiveIntensity=a?.32:0}))}fixed(){let t=this.body,e=X.svart;for(let n of[-1,1]){t.add(qt([I(2.6,1.9,n*.8),I(2.8,1.93,n*.93),I(2.95,1.84,n*1.04),I(2.96,1.66,n*1.07)],.022,e,24),E(D(.09,.36,.19,.05,e),2.95,1.47,n*1.075),E(D(.012,.31,.15,.03,X.krom),2.902,1.47,n*1.075)),t.add(E(D(.02,.02,.02,.004,e),2.75,1,n*.3));let i=this.hit([4,1.1,n*.52],[-1,0,0]),r=this.hit([4,1.44,n*.1],[-1,0,0]);t.add(qt([I(i.x+.015,1.03,n*.45),I(i.x+.02,1.1,n*.43),I(r.x+.02,1.44,n*.06)],.01,e,12))}t.add(E(D(.05,.05,1.1,.02,X.krom),2.735,.575,0))}klimat(){let t=this.ac=new ut,e=it({color:"#d5dae0",roughness:.4,clearcoat:.3});this.body.add(t);let n=D(1.35,.15,1,.06,e);t.add(E(n,-.85,2.15,0));for(let i=0;i<9;i++)t.add(E(D(.05,.012,.72,.004,X.inre),-.42-i*.108,2.226,0));for(let i of[-1,1])for(let r=0;r<8;r++)t.add(E(D(.06,.06,.008,.003,X.inre),-.46-r*.108,2.15,i*.5));t.add(E(D(.5,.035,.56,.015,e),.72,2.11,0)),oe(t)}inside(){let t=this.inre=new ut,e=it({color:"#2a2e35",roughness:.85}),n=it({color:"#2f5fae",roughness:.75}),i=it({color:"#f5c02e",roughness:.35,clearcoat:.6}),r=this.innM=new we({color:"#fff6e0",emissive:"#ffeac0",emissiveIntensity:.55});this.body.add(t);let o=(y,M,S,b)=>{let v=D(.09,.46,.34,.04,n),T=D(.07,.1,.22,.03,n);v.rotation.z=.12,y.add(E(D(.34,.1,.34,.04,n),M+.02,b+.34,S),E(v,M-.17,b+.6,S),E(T,M-.205,b+.87,S))},a=(y,M,S,b)=>{for(let v of M)for(let T of[-1,1])for(let C of b||[.4,.76])o(y,v,T*C,S)};this.satsa=a,this.stM=n,t.add(E(D(4.5,.04,.96,.01,e),.15,.46,0),E(D(.6,.04,1.92,.01,e),2.14,.455,0),E(D(1.55,.04,1.92,.01,e),0,.455,0)),a(t,as.slice(1),.6);for(let y of[1.62,.62,-.6,-1.8])for(let M of[-1,1])t.add(qt([I(y,.48,M*.2),I(y,1.96,M*.2)],.016,i,4));for(let y of[-1,1])t.add(qt([I(-2,1.86,y*.24),I(1.8,1.86,y*.24)],.013,i,6),E(D(4,.02,.1,.008,r),0,2.045,y*.5));t.add(E(D(.34,.42,1.72,.08,e),2.44,.78,0),E(D(.1,.52,.46,.05,n),1.78,1.1,-.5),E(D(.42,.12,.46,.05,n),1.98,.86,-.5),E(D(.03,1,.75,.01,e),1.6,.98,-.55));let l=new ut,c=new K(new me(.2,.018,10,32),X.svart);c.rotation.y=Math.PI/2,l.add(c,D(.03,.06,.38,.01,X.svart)),l.rotation.z=-.95,t.add(E(l,2.3,1.1,-.5)),oe(t);let h=this.forare=new ut,u=Hi("#e6b48c","#4a2a16","#27406e",!1),p=it({color:"#1c2f57",roughness:.6}),f=new K(new pe(.145,.125,.07,26),p),g=D(.13,.012,.18,.006,X.svart);u.scale.setScalar(1.05),u.position.set(1.93,.62,-.5),h.add(u,E(f,1.82,1.69,-.5),E(g,1.965,1.66,-.5)),t.add(h);let x=(y,M)=>{let S=ln(y,M),b=new $e(S);return b.colorSpace=Ue,b.anisotropy=4,{c:S,t:b,m:new un({map:b,toneMapped:!1})}};this.sk={lang:x(640,96),kort:x(160,96)};let d=(y,M,S,b,v,T,C,R,U)=>{let G=new ut;G.add(E(D(y+.03,M+.03,.03,.012,X.svart),0,0,-.014),E(new K(new In(y,M),S),0,0,.0045)),G.rotation.order="YXZ",G.rotation.set(R,C,0),G.position.set(b,v,T),U.add(G)},_=this.hit([4,1.855,0],[-1,0,0]);d(1.1,.165,this.sk.lang.m,_.x+.008,1.855,0,Math.PI/2,-.1,this.body);for(let y of[-1,1])d(1,.15,this.sk.lang.m,.92,1.855,y*(_p(.92,1.855)+.012),y>0?0:Math.PI,-.13,this.body);this.bakS=new ut;let m=this.hit([-4,1.7,0],[1,0,0]);d(.27,.16,this.sk.kort.m,m.x-.012,1.855,0,-Math.PI/2,0,this.bakS),this.body.add(this.bakS)}skylta(t){let e={1:"Centrum",4:"Stranden",7:"Zoo",12:"Lekparken",23:"Flygplatsen",99:"Specialtur"},n=(i,r)=>{let o=i.c.getContext("2d"),a=i.c.width;o.fillStyle="#0c0b09",o.fillRect(0,0,a,96),o.fillStyle="#ffae1a",o.font="800 74px Arial, sans-serif",o.textAlign="center",o.textBaseline="middle",o.fillText(r,a/2,52,a-24),o.fillStyle="rgba(0,0,0,.38)";for(let l=0;l<a;l+=6)o.fillRect(l,0,1.6,96);for(let l=0;l<96;l+=6)o.fillRect(0,l,a,1.6);i.t.needsUpdate=!0};n(this.sk.lang,t+" "+(e[t]||"")),n(this.sk.kort,t)}get motP(){return[-1.93,.4,0,.8]}utrymmen(){let t=this.rum.motor,e=it({color:"#15171b",roughness:.85});t.add(E(D(.62,.02,1.4,.01,e),-1.92,.385,0),E(D(.02,.62,1.4,.01,e),-1.6,.7,0),E(D(.62,.02,1.4,.01,e),-1.92,1.005,0));for(let n of[-1,1])t.add(E(D(.62,.62,.02,.01,e),-1.92,.7,n*.7));t.add(E(D(.22,.22,.16,.02,it({color:"#20242a",roughness:.5})),-2.05,.51,.54),E(D(.225,.03,.165,.01,it({color:"#e8473c",roughness:.4})),-2.05,.625,.54),E(new K(new pe(.09,.09,.3,28),it({color:"#e9eef0",roughness:.3})),-2.02,.56,-.52))}lampplats(){let t=[];for(let e of[-1,1])t.push(["ind",.13,.035,[4,.595,e*.76],[-1,0,0],.55,"#ff9a20"],["ind",.11,.04,[-4,.7,e*.85],[1,0,0],.5,"#ff9a20"],["rev",.11,.036,[-4,.645,e*.85],[1,0,0],.55,"#ffffff"],["dimF",.1,.05,[4,.5,e*.74],[-1,0,0],.6,"#fff0b0"]);return t.push(["dimR",.16,.035,[-4,.52,.62],[1,0,0],.6,"#ff2a18"]),t}get spegelBlink(){return[2.99,1.33,1.08]}get skenF(){return[2.84,.745,.72]}get skenB(){return[-2.36,.93,.86]}egna(t,e,n){let i=t.sp_modell;n("skylt",t.sp_skylt,()=>this.skylta(t.sp_skylt||"4")),this.bakre&&!this.bakre.includes(this.bakS)&&this.bakre.push(this.bakS),n("pass",[t.sp_pass,i],()=>{let r=t.sp_pass==="djur"?gy:my,o=!t.sp_pass||t.sp_pass==="tom",a=(u,p,f,g,x)=>{if(o)return;let d=g;for(let _ of p)for(let m of[1,-1]){let y=r(d++);y.scale.setScalar(x),y.position.set(_+.11,f,m*.72),u.add(y)}},l=this.pass;l.clear(),a(l,as.slice(1),.61,1,.98),oe(l);let c=this.upp;c.clear(),i==="dubbel"&&(this.satsa(c,as,.86,[.34,.7]),c.add(E(D(4.4,.02,1.7,.01,it({color:"#2a2e35",roughness:.85})),.1,1.41,0),E(D(3.8,.015,.1,.006,this.innM),0,2.05,0)),a(c,as,.83,4,.92),oe(c));let h=this.inre2;if(this.slapP&&h.remove(this.slapP),this.slapP=null,i==="led"){let u=this.slapP=new ut;this.satsa(u,as.slice(2),.6);let p=it({color:"#2a2e35",roughness:.85});u.add(E(D(2.7,.04,.96,.01,p),-.78,.46,0),E(D(1.3,.04,1.92,.01,p),-.12,.455,0),E(D(2.5,.02,.1,.008,this.innM),-.8,2.045,.5),E(D(2.5,.02,.1,.008,this.innM),-.8,2.045,-.5)),a(u,as.slice(2),.61,3,.98),oe(u),h.add(u)}}),n("led",[i,this.key.hjul,this.key.hus,this.lift],()=>{let r=this.inre2;if(this.ldel&&r.remove(this.ldel),this.bal&&this.slap.remove(this.bal),this.ldel=this.bal=null,this.slapSpin=[],i!=="led")return;let o=this.ldel=new ut,a=this.sg||(this.sg=dy()),l=new K(a,this.glas.material);l.renderOrder=4,o.add(new K(a,this.skal.material),l);{let g=this.arch,x=this.arch=new ut;this.hjulhus(this._ra),this.arch=g;let d=new On;[...x.children].forEach(_=>{d.setFromObject(_).max.x>0&&x.remove(_)}),oe(x),o.add(x)}this.wheels.children.slice(0,2).forEach((g,x)=>{let d=g.clone();d.position.y-=this.lift,o.add(d),this.slapSpin.push([d.children[0],x?1:-1])}),r.add(o);let c=-2.13-Nn.hx,h=Nn.fram+Nn.off-.05-Nn.hx,u=24,p=[];for(let g=0;g<=u;g++)p.push(h+(c-h)*g/u);let f=Ei(p,(g,x)=>Vo(0).map(d=>{let _=x%2?.985:.925;return[1.2+(d[0]-1.2)*_-Nn.hy,d[1]*_]}),64);this.bal=new K(f,this.balM||(this.balM=it({color:"#23262b",roughness:.85,side:Ie}))),this.slap.add(this.bal)})}hjulhus(t){this._ra=t,super.hjulhus(t)}takPlats(){return[1.52,2.095]}vinge(t){let e=this.parts,n=this.parts=new ut;super.vinge(t,.02,1.215+(this.dub?pc:0)),this.parts=e,oe(n),this.vg.clear(),this.vg.add(n)}huv(t){if(t==="standard")return;let e=this.parts.children.length;super.huv(t,t==="ventiler"?-.7:-.62,1.425,.17),this.dub&&this.parts.children.slice(e).forEach(n=>{n.position.y+=pc})}avgas(t){super.avgas(t),this.pipes.position.set(.03,-.075,.3),this.pipes.scale.setScalar(1)}lyktor(t){let e=this.framl;if(this.lyktM=null,t!=="rund"&&t!=="retro")return;let n=this.lyktM=new we({color:"#e9eef2",roughness:.12,clearcoat:1,emissive:"#fff4d8",emissiveIntensity:.05}),i=t==="rund"?.115:.135;for(let r of[-1,1]){let o=new ut,a=ie(1,n,32,18),l=new K(new pe(i*1.06,i*.8,i*.9,36),X.svart),c=this.hit([4,.76,r*.72],[-1,0,0]);a.scale.set(i*.95,i*.95,i*.34),l.rotation.x=Math.PI/2,l.position.z=-i*.45,o.add(new K(new me(i,i*(t==="retro"?.2:.12),14,44),X.krom),a,l),o.position.set(c.x+.015,.76,r*.72),o.rotation.y=Math.PI/2-r*.1,e.add(o),t==="retro"&&e.add(E(D(.09,.028,.3,.012,X.krom),c.x+.02,.915,r*.71))}if(t==="retro")for(let r of[.7,.82])e.add(E(D(.03,.028,.95,.012,X.krom),2.755-(r-.7)*.1,r,0))}static mini(t,e){return t.sp_modell==="led"&&!(e==="hel"||e==="sp_modell"||e==="livery")?Object.assign({},t,{sp_modell:"vanlig"}):t}};function _y(s,t){let e=s.side,n=s.top,i=s.front,r=s.rear,o="#070b10",a="rgba(0,0,0,.85)",l="#1b1e22",c=t.sp_modell==="led",h=(d,_,m,y,M,S,b,v)=>{let T=S;d.fill([[_+T,y],[m-T,y],[m,y,m,y+T],[m,M-T],[m,M,m-T,M],[_+T,M],[_,M,_,M-T],[_,y+T],[_,y,_+T,y]],b,v)};Wi(s,t.livery,{tx:c?.03:.42,ty:.68,tty:.655,px:84,by:.77,hx:.25,fl:[1,.12,.95,.28]}),e.fill([[-2.5,1.005],[3,1.005],[3,1.055],[-2.5,1.055]],"#f4f6f8"),e.fill([[-2.5,0],[3,0],[3,.47],[-2.5,.47]],l,te),e.line([[-2.5,.478],[3,.478]],"#aab1ba",.01);for(let d of[-.72,-.12,.56])e.line([[d,.5],[d,.985]],"rgba(0,0,0,.35)",.006);e.line([[-1.92,.5],[-1.92,.985]],a,.007,Ce);for(let d=0;d<4;d++)e.line([[-2.12,.56+d*.035],[-1.98,.56+d*.035]],"#0a0b0d",.012,te);e.fill([[-2.6,1.1],[1.84,1.1],[1.84,1.765],[-2.6,1.765]],"#08090b",re);for(let d of as)h(e,d-.272,d+.272,1.135,1.735,.05,o,Ye);h(e,-2.1,-1.8,1.135,1.735,.05,o,Ye),h(e,1.835,2.445,.36,1.8,.03,"#0b0c0f",te);for(let[d,_]of[[1.862,2.128],[2.152,2.418]])h(e,d,_,.4,1.775,.03,"#16181c",te),h(e,d+.035,_-.035,.52,1.74,.04,o,Ye);e.line([[2.112,.95],[2.112,1.25]],"#f5c02e",.014),e.line([[2.168,.95],[2.168,1.25]],"#f5c02e",.014),e.fill([[2.44,1],[3,1],[3,1.8],[2.44,1.8]],"#08090b",re),e.fill([[-2.6,2.1],[3,2.1],[3,2.6],[-2.6,2.6]],"#08090b",re);for(let d of[...as,2.12])h(e,d-.272,d+.272,2.13,2.572,.05,o,Ye);h(e,-2.1,-1.8,2.13,2.572,.05,o,Ye),e.line([[-2.5,2.01],[3,2.01]],"rgba(0,0,0,.35)",.008);{let[d,_]=Xi[t.engine],[m,y]=e.map(-1.98,.84);e.g.fillStyle="#f4f6f8",e.g.beginPath(),e.g.roundRect(m-40,y-16,80,32,8),e.g.fill(),ui(e,d,-1.98,.838,28,_)}n.line([[-1.9,-.86],[2.3,-.86]],"rgba(0,0,0,.25)",.008),n.line([[-1.9,.86],[2.3,.86]],"rgba(0,0,0,.25)",.008),i.fill([[-1.2,0],[1.2,0],[1.2,.47],[-1.2,.47]],l,te),i.fill([[-1.2,.985],[1.2,.985],[1.2,1.985],[-1.2,1.985]],"#08090b",re),h(i,-.86,.86,1.03,1.755,.09,o,Ye),i.fill([[-.4,.635],[.4,.635],[.4,.8],[-.4,.8]],"#0a0c0f",te);for(let d=0;d<4;d++)i.line([[-.37,.66+d*.038],[.37,.66+d*.038]],"#3a424c",.012);i.fill([[-.24,.355],[.24,.355],[.24,.445],[-.24,.445]],"#f3f5f7");{let[d,_]=i.map(0,.4);i.g.save(),i.g.translate(d,_),i.g.scale(-1,1),i.g.fillStyle="#15171b",i.g.font="900 38px Arial, sans-serif",i.g.textAlign="center",i.g.textBaseline="middle",i.g.fillText("BUS 747",0,0),i.g.restore()}i.fill([[-1.2,2.1],[1.2,2.1],[1.2,2.62],[-1.2,2.62]],"#08090b",re),h(i,-.8,.8,2.135,2.585,.08,o,Ye);let u=t.head,p="#fffdf4";for(let d of[-1,1]){let _=(m,y,M,S,b,v)=>i.fill([[d*m,M],[d*y,M],[d*y,S],[d*m,S]],b,v);if(u!=="rund"&&u!=="retro"&&_(.52,.94,.645,.865,"#0a0c0f",re),u==="fyrkant"){_(.56,.87,.675,.835,"#39424c",re),_(.58,.85,.693,.817,p,Xt);for(let m=1;m<4;m++)i.line([[d*(.58+m*.0675),.69],[d*(.58+m*.0675),.82]],"rgba(80,90,100,.6)",.006)}if(u==="kvadrat")for(let m of[.555,.725])_(m,m+.145,.685,.83,"#39424c",re),_(m+.016,m+.129,.7,.815,p,Xt);if(u==="smal"){i.line([[d*.56,.83],[d*.89,.835]],p,.022,Xt),i.line([[d*.89,.835],[d*.87,.69]],p,.018,Xt);for(let m of[.62,.74])_(m,m+.07,.69,.76,p,Xt)}}r.fill([[-1.2,0],[1.2,0],[1.2,.47],[-1.2,.47]],l,te),r.fill([[-1.2,1.1],[1.2,1.1],[1.2,1.97],[-1.2,1.97]],"#08090b",re),h(r,-.8,.8,1.15,1.74,.08,o,Ye),r.line([[-.7,1.05],[-.7,.52],[.7,.52],[.7,1.05]],a,.01,Ce,!0);for(let d=0;d<5;d++)r.line([[-.5,.57+d*.036],[.5,.57+d*.036]],"#0a0b0d",.018,te);r.fill([[-.26,.82],[.26,.82],[.26,.92],[-.26,.92]],"#f3f5f7"),ui(r,"BUS 747",0,.87,42,"#15171b"),r.fill([[-1.2,2.1],[1.2,2.1],[1.2,2.62],[-1.2,2.62]],"#08090b",re),h(r,-.8,.8,2.135,2.585,.08,o,Ye);let f="#ff1a14",g=t.tail,x=(d,_,m,y)=>{let[M,S]=r.map(d,_);[[m,y||f,Xt],[m*.62,"#2a0305",re],[m*.34,y||f,Xt]].forEach(([b,v,T])=>{r.g.fillStyle=v,r.k.fillStyle=T,[r.g,r.k].forEach(C=>{C.beginPath(),C.arc(M,S,b,0,7),C.fill()})})};for(let d of[-1,1]){let _=(m,y,M,S,b,v)=>r.fill([[d*m,M],[d*y,M],[d*y,S],[d*m,S]],b,v);_(.755,.945,.755,1.09,"#1a0304",re),g==="fyrkant"&&(r.line([[d*.785,.8],[d*.91,.8],[d*.91,1.055],[d*.785,1.055]],f,.02,Xt,!0),_(.82,.875,.86,.995,f,Xt)),g==="torn"&&[[1.035,f],[.925,"#ff8a10"],[.815,"#ffffff"]].forEach(([m,y])=>{let[M,S]=r.map(d*.85,m);r.g.fillStyle=y,r.k.fillStyle=Xt,[r.g,r.k].forEach(b=>{b.beginPath(),b.arc(M,S,20,0,7),b.fill()})}),g==="rund"&&x(d*.85,.925,36),g==="dubbel"&&(x(d*.85,1.005,30),x(d*.85,.84,30))}}Ns.VY={hel:[.62,.12,[0,1.06,0],11.4],head:[1,.06,[2.4,.9,.2],5],tail:[-2.2,.08,[-2.1,.98,.1],5.4],hood:[.75,.42,[.7,2.1,0],5.6],roof:[.72,.2,[1.45,2.12,0],5.4],wing:[-2.45,.2,[-1.8,2.3,0],6.4],wheels:[.2,.05,[1.336,.43,.85],2.9],sp_skylt:[.22,.05,[.92,1.76,.9],3.7],sp_pass:[.42,.06,[.1,1.42,.8],6]};Ns.LUCKVY={dorr:[.5,.08],motor:[-2,.16]};Ns.kon=[2.98,.75,.7];var Ho=new N;function ei(s,t,e,n,i,r){let o=2*Math.PI*i/4,a=Math.max(r-2*i,0),l=Math.PI/4;Ho.copy(t),Ho[n]=0,Ho.normalize();let c=.5*o/(o+a),h=1-Ho.angleTo(s)/l;return Math.sign(Ho[e])===1?h*c:a/(o+a)+c+c*(1-h)}var mc=class s extends mn{constructor(t=1,e=1,n=1,i=2,r=.1){let o=i*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:i,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new N,c=new N,h=new N(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,x=new N,d=.5/o;for(let _=0,m=0;_<u.length;_+=3,m+=2)switch(l.fromArray(u,_),c.copy(l),c.x-=Math.sign(c.x)*d,c.y-=Math.sign(c.y)*d,c.z-=Math.sign(c.z)*d,c.normalize(),u[_+0]=h.x*Math.sign(l.x)+c.x*r,u[_+1]=h.y*Math.sign(l.y)+c.y*r,u[_+2]=h.z*Math.sign(l.z)+c.z*r,p[_+0]=c.x,p[_+1]=c.y,p[_+2]=c.z,Math.floor(_/g)){case 0:x.set(1,0,0),f[m+0]=ei(x,c,"z","y",r,n),f[m+1]=1-ei(x,c,"y","z",r,e);break;case 1:x.set(-1,0,0),f[m+0]=1-ei(x,c,"z","y",r,n),f[m+1]=1-ei(x,c,"y","z",r,e);break;case 2:x.set(0,1,0),f[m+0]=1-ei(x,c,"x","z",r,t),f[m+1]=ei(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[m+0]=1-ei(x,c,"x","z",r,t),f[m+1]=1-ei(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[m+0]=1-ei(x,c,"x","y",r,t),f[m+1]=1-ei(x,c,"y","x",r,e);break;case 5:x.set(0,0,-1),f[m+0]=ei(x,c,"x","y",r,t),f[m+1]=1-ei(x,c,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var ls={sport:Wn,suv:di,lastbil:Is,buss:Ns,formel:Ls};function xy(s){let t=new Ni,e=(h,u,p,f,g,x,d,_)=>{let m=new K(new mn(h,u,p),new un({color:new Ht(_||"#ffffff").multiplyScalar(d)}));m.position.set(f,g,x),t.add(m)},n=s==="ute",i=s==="natt"?.25:1,[r,o,a,l]=n?[".09,.13,.05",".22,.30,.14",".95,1.05,1.15",".20,.42,.85"]:[".10,.105,.115",".2,.21,.23",".62,.68,.76",".16,.18,.21"],c=new K(new mn(24,10,24),new Ln({side:gn,uniforms:{k:{value:s==="natt"?.12:n?1.25:1}},vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 p; uniform float k; void main(){ float y = p.y / 5.; vec3 c = y < -.2 ? mix(vec3(${r}), vec3(${o}), smoothstep(-1., -.2, y)) : mix(vec3(${a}), vec3(${l}), smoothstep(-.2, .5, y)); gl_FragColor = vec4(c * k, 1.); }`}));return c.position.y=3.9,t.add(c),n?(e(2.6,.1,2.6,5,8.4,5,60,"#fff4dc"),e(9,.1,3,-3,8.4,-2,3.2),e(5,.1,2,3,8,7,2.4)):(e(9,.1,1.1,0,7.6,0,13*i),e(9,.1,.5,0,6.6,4.4,10*i),e(9,.1,.5,0,6.6,-4.4,10*i),e(.1,2.6,5,11,3.2,3,3.2*i,"#dfeaff"),e(.1,2.6,5,-11,3.2,-2,1.4*i,"#f4f6ff"),e(7,1.4,.1,-1,3.4,11.4,2.6*i),e(7,1.4,.1,2,3.4,-11.4,2.2*i)),t}var vu=(s,t,e)=>{let n=ln(s,t),i=n.getContext("2d");return e(i,s,t),new $e(n)},_c=(s,t,e,n,i)=>{let r=new K(new In(s,t),e);return r.rotation.x=-Math.PI/2,r.position.y=n,r.renderOrder=i,r},Ut=null,yp=!1;function vy(){if(Ut||yp)return Ut;let s;try{s=new Tr({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{return yp=!0,null}s.toneMapping=Ao,s.toneMappingExposure=.92,s.setClearColor(0,0),s.autoClear=!0,s.domElement.className="bg-gl",s.setPixelRatio(1),s.setSize(640,420,!1);let t=new os(s),e={};for(let r of["verk","ute","natt"])e[r]=t.fromScene(xy(r),.012).texture;t.dispose();let n=vu(256,140,(r,o,a)=>{for(let l=0;l<26;l++){let c=l/25;r.fillStyle=`rgba(6,8,12,${.012+c*.062})`,r.beginPath(),r.roundRect(4+c*26,4+c*26,o-8-c*52,a-8-c*52,30-c*12),r.fill()}}),i=vu(256,128,(r,o,a)=>{r.translate(o/2,a/2),r.scale(o/2,a/2);let l=r.createRadialGradient(0,0,0,0,0,1);l.addColorStop(0,"rgba(255,255,255,1)"),l.addColorStop(.55,"rgba(255,255,255,.55)"),l.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=l,r.fillRect(-1,-1,2,2)});return Ut={R:s,env:e,sk:n,nt:i,tum:{},ko:[],kopior:new Map,scen:null},Ut}var xc=class{constructor(t,e){this.s=new Ni,this.vag=new ut,this.s.add(this.vag),this.bil=new ls[e](t),this.vag.add(this.bil.root),this.sol=new es("#ffffff",1.1),this.sol.position.set(3,7,5),this.s.add(this.sol),this.sk=_c(5.7,3.1,new un({map:Ut.sk,transparent:!0,depthWrite:!1,toneMapped:!1}),.006,2),this.ne=_c(6.4,3.9,new un({map:Ut.nt,transparent:!0,depthWrite:!1,blending:ns,toneMapped:!1}),.008,3),this.nl=new ys("#fff",0,4),this.nl.position.set(0,.06,0),this.vag.add(this.sk,this.ne,this.nl)}set(t,e,n){this.bil.set(t,e),this.sk.scale.x=1+(this.bil.mitt[1]-1)*.95,this.sk.position.x=this.bil.mitt[0],this.s.environment=Ut.env[n],this.s.environmentIntensity=n==="natt"?.9:1,this.sol.intensity={verk:1.1,ute:2.2,natt:.3}[n];let i=this.bil.neonCol;this.ne.visible=!!i,this.nl.intensity=i?4:0,i&&(this.ne.material.color.set(i),this.ne.material.opacity=n==="natt"?.9:.75,this.nl.color.set(i))}},gc={color:[.62,.13],livery:[.62,.13],special:[.62,.16],roof:[.75,.24],wing:[-2.42,.2],hood:[1,.3],head:[1.02,.16],tail:[-2.25,.12],wheels:[.28,.06],engine:[-2.35,.12],neon:[.62,.14],chassi:[.42,.06]},Un=new en(20,1.5,.5,60),yy=(s,t,e,n)=>[s,e,n,...["color","livery","roof","wing","hood","head","tail","wheels","engine","neon","height","wsize"].map(i=>t[i]),...Object.keys(t).filter(i=>i.startsWith("sp_")).sort().map(i=>i+t[i]),(t.dirt||[]).map(i=>Math.round(i*4)).join("")].join("|"),yu=(s,t)=>(s.dirt||[]).map((e,n)=>t&&t[n]?[...t[n],e]:null);function My(s){if(s.motor)return Sy(s);let{duk:t,typ:e,vy:n,lys:i}=s,r=ls[e].mini?ls[e].mini(s.c,n):s.c,o=t.width,a=t.height,l=yy(e,r,n,i)+o+a,c=t.getContext("2d");if(Ut.kopior.has(l)){c.drawImage(Ut.kopior.get(l),0,0);return}let h=Ut.tum[e]||(Ut.tum[e]=new xc(.5,e)),u=ls[e].VY,p=Ut.R,f=h.bil;h.set(r,{lights:i||"av"},"verk"),f.dirt(yu(r,s.fl)),f.lucka("dorr",n==="sp_dorr"?1:0),f.slap&&(f.slap.visible=!u[n]||n==="hel"||n==="sp_slap"||n==="sp_modell"||e==="buss"&&f.ledd);let[g,x,d,_]=u[n]||u.hel,m=!u[n]||n==="hel",y=m?[d[0]+f.mitt[0],d[1]+(f.mitt[2]||0),d[2]]:d,M=m?_*(f.mitt[3]||1+(f.mitt[1]-1)*.95):_,S=n==="wheels"?0:f.lift;Un.aspect=o/a,Un.clearViewOffset(),Un.updateProjectionMatrix();let b=M*Math.max(1,1.45/Un.aspect);Un.position.set(y[0]+Math.sin(g)*Math.cos(x)*b,y[1]+S+Math.sin(x)*b,y[2]+Math.cos(g)*Math.cos(x)*b),Un.lookAt(y[0],y[1]+S,y[2]);let v=p.getSize(new ot);(v.x<o||v.y<a)&&(p.setSize(Math.max(v.x,o),Math.max(v.y,a),!1),Ut.scen&&(Ut.scen.storlek=""));let T=p.getSize(new ot).y;p.setViewport(0,0,o,a),p.setScissor(0,0,o,a),p.setScissorTest(!0),p.render(h.s,Un),c.clearRect(0,0,o,a),c.drawImage(p.domElement,0,T-a,o,a,0,0,o,a),p.setScissorTest(!1);let C=ln(o,a);C.getContext("2d").drawImage(t,0,0),Ut.kopior.size>60&&Ut.kopior.delete(Ut.kopior.keys().next().value),Ut.kopior.set(l,C),Ut.scen&&(Ut.scen.smuts=!0)}function Sy(s){let{duk:t,motor:e}=s,n=t.width,i=t.height,r=t.getContext("2d"),o="motor"+e+n+i,a=Ut.R;if(Ut.kopior.has(o)){r.drawImage(Ut.kopior.get(o),0,0);return}let l=new Ni,c=ac(e),h=new es("#ffffff",1.6);h.position.set(2,5,4),l.environment=Ut.env.verk,l.environmentIntensity=1.15,l.add(c,h);let u=_c(1.15,.8,new un({map:Ut.sk,transparent:!0,depthWrite:!1,toneMapped:!1}),.001,2);l.add(u);let p=new On().setFromObject(c),f=p.getCenter(new N),g=.8,x=.36,d=Math.max(p.max.y*2.9,(p.max.x-p.min.x)*2.35)+.15;Un.aspect=n/i,Un.clearViewOffset(),Un.near=.1,Un.updateProjectionMatrix(),Un.position.set(f.x+Math.sin(g)*Math.cos(x)*d,f.y+Math.sin(x)*d,f.z+Math.cos(g)*Math.cos(x)*d),Un.lookAt(f.x,f.y-.01,f.z);let _=a.getSize(new ot);(_.x<n||_.y<i)&&(a.setSize(Math.max(_.x,n),Math.max(_.y,i),!1),Ut.scen&&(Ut.scen.storlek=""));let m=a.getSize(new ot).y;a.setViewport(0,0,n,i),a.setScissor(0,0,n,i),a.setScissorTest(!0),a.render(l,Un),Un.near=.5,r.clearRect(0,0,n,i),r.drawImage(a.domElement,0,m-i,n,i,0,0,n,i),a.setScissorTest(!1);let y=ln(n,i);y.getContext("2d").drawImage(t,0,0),Ut.kopior.set(o,y),Ut.scen&&(Ut.scen.smuts=!0)}function Mp(){Ut&&Ut.ko.length&&!Ut.gar&&(Ut.gar=requestAnimationFrame(function s(){if(!Ut)return;let t=performance.now();for(;Ut.ko.length&&performance.now()-t<14;){let e=Ut.ko.shift();if(e.duk.isConnected||!e.vantat){if(!e.duk.isConnected){e.vantat=1,Ut.ko.push(e);break}My(e)}}Ut.scen&&Ut.scen.rita(),Ut.gar=Ut.ko.length?requestAnimationFrame(s):0}))}var Sp={typer:Object.keys(ls),kan(s){return!Sp.typer.includes(s)||window.HLK_INTE3D?!1:!!vy()},miniatyr(s,t,e,n,i){let r=ln(300,e==="hel"?174:190);return r.className="bg-mini3",Ut.ko.push({duk:r,typ:s,c:JSON.parse(JSON.stringify(t)),vy:e||"hel",lys:n,fl:i}),Mp(),r},motorbild(s){let t=ln(320,220);return t.className="bg-mini3",Ut.ko.push({duk:t,motor:s}),Mp(),t},scen(s,t){t=t||"sport";let e=ls[t].kon,n=new xc(1,t),i=Ut.R,r=new en(24,1,.5,80),o=new Ms(-1,1,1,-1,-50,50),a=-.25,l=.1,c=gc.color,h=null,u="verk",p=null,f=null,g={},x=null,d=new Cn(4,4,{samples:0,type:Hn}),_=vu(512,512,(O,k)=>{let J=O.createRadialGradient(k/2,k/2,10,k/2,k/2,k/2);J.addColorStop(0,"#c3ccd6"),J.addColorStop(.6,"#97a2af"),J.addColorStop(1,"#78838f"),O.fillStyle=J,O.fillRect(0,0,k,k),O.strokeStyle="rgba(255,255,255,.10)",O.lineWidth=1;for(let W=20;W<k/2;W+=5)O.beginPath(),O.arc(k/2,k/2,W,0,7),O.stroke();O.strokeStyle="#f2b91e",O.lineWidth=9,O.beginPath(),O.arc(k/2,k/2,k/2-13,0,7),O.stroke(),O.strokeStyle="#1d232b";for(let W=0;W<36;W++)O.beginPath(),O.arc(k/2,k/2,k/2-13,W/36*6.283,W/36*6.283+.087),O.stroke()});_.colorSpace=Ue,_.anisotropy=8;let m=new un({map:_}),y={value:new ot(1,1)},M={value:1};m.onBeforeCompile=O=>{O.uniforms.sp={value:d.texture},O.uniforms.res=y,O.uniforms.mork=M,O.fragmentShader=O.fragmentShader.replace("#include <common>",`#include <common>
uniform sampler2D sp; uniform vec2 res; uniform float mork;`).replace("#include <opaque_fragment>",`vec4 q = texture2D(sp, gl_FragCoord.xy / res) * .5; vec2 e = 1.6 / res; q += texture2D(sp, gl_FragCoord.xy / res + e * vec2(2., 1.)) * .25 + texture2D(sp, gl_FragCoord.xy / res - e * vec2(2., 1.)) * .25; outgoingLight = outgoingLight * mork * (1. - q.a * .34) + q.rgb * .34;
#include <opaque_fragment>`)};let S=new ut,b=new K(new Pn(2.62,96),m),v=new K(new pe(2.62,2.68,.1,96,1,!0),new Mi({color:"#8b96a3",metalness:.9,roughness:.3}));b.rotation.x=-Math.PI/2,v.position.y=-.05;let T=_c(7.4,6.4,new un({map:Ut.nt,color:"#0a0d12",transparent:!0,opacity:.5,depthWrite:!1,toneMapped:!1}),-.1,0);S.add(b,v,T),n.s.add(S);let C=[-1,1].map(O=>{let k=new pe(.05,.75,3.4,28,1,!0);k.rotateZ(Math.PI/2),k.translate(1.7,0,0);let J={k:{value:1}},W=new K(k,new Ln({uniforms:J,transparent:!0,depthWrite:!1,side:Ie,blending:ns,vertexShader:"varying float x; void main(){ x = position.x / 3.4; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying float x; uniform float k; void main(){ gl_FragColor = vec4(1., .95, .78, k * pow(1. - clamp(x, 0., 1.), 1.6) * smoothstep(0., .06, x) * .15); }"}));return W.position.set(e[0],e[1],O*e[2]),W.renderOrder=5,n.bil.body.add(W),W});s.prepend(i.domElement);let R=O=>{u!=="verk"||O.target.closest("button")||(h=[O.clientX,O.clientY,a,l,O.pointerId],c=null)},U=O=>{!h||O.pointerId!==h[4]||(a=h[2]-(O.clientX-h[0])*.009,l=Math.max(.03,Math.min(.42,h[3]+(O.clientY-h[1])*.004)),H.smuts=!0)},G=()=>{h=null};s.addEventListener("pointerdown",R),window.addEventListener("pointermove",U),window.addEventListener("pointerup",G),window.addEventListener("pointercancel",G);let F={dorr:0,motor:0,bak:0},V=0,H={smuts:!0,storlek:"",bil:n.bil,oppna(O,k,J){F[O]=k?1:0;let W=ls[t].LUCKVY;k&&J!==!1&&W&&W[O]&&H.flik(null,W[O])},varv(O){V=O},satt(O,k,J){f=O,g=k,x=J||x;let W=u==="kor"&&g.natt;n.set(f,g,u==="kor"?W?"natt":"ute":"verk"),u!=="kor"&&(n.vag.position.x=u==="verk"?-n.bil.mitt[0]:0,S.scale.set(n.bil.mitt[1],1,n.bil.mitt[1]),n.bil.slap&&(n.bil.slap.rotation.z=0)),n.bil.dirt(yu(f,x));let nt=g.lights&&g.lights!=="av";C.forEach(ht=>{ht.visible=nt&&u!=="kor"&&f.head!=="ingen",ht.material.uniforms.k.value=g.lights==="hel"?1.5:.8,ht.scale.set(g.lights==="hel"?1.25:.8,1,1),ht.rotation.z=g.lights==="hel"?0:-.1}),g.natt&&u==="kor"&&(n.s.environmentIntensity=1.4),H.smuts=!0},lage(O){if(u=O,O!=="verk")for(let k in F)F[k]=0,n.bil.oppet[k]&&n.bil.lucka(k,0);S.visible=O==="verk",n.sk.visible=!0,O==="verk"&&(n.vag.matrixAutoUpdate=!0,n.vag.position.set(0,0,0),n.vag.rotation.set(0,0,0),n.vag.scale.setScalar(1),c=c||gc.color),H.smuts=!0},flik(O,k){c=k||(ls[t].FLIK||{})[O]||gc[O]||gc.color,Math.abs(c[0]-a)>Math.PI&&(a+=Math.sign(c[0]-a)*2*Math.PI),H.smuts=!0},vy(O,k){a=O,l=k,c=null,H.smuts=!0},matt(O){p=O,H.smuts=!0},smutsa(O){n.bil.dirt(yu({dirt:O},x)),H.smuts=!0},blink(O){Object.assign(g,O),n.bil.blink(g),H.smuts=!0},skaka(O){n.bil.body.position.y=n.bil.lift+O/89,n.bil.oppet.motor&&(n.bil.motG.position.y=n.bil.motY+O/60,n.bil.motG.rotation.x=O/90),H.smuts=!0},rulla(O){n.bil.rulla(O),H.smuts=!0},slap(O){n.bil.slap&&(n.bil.slap.rotation.z=O)},vag(O,k,J,W,nt,ht,vt){let j=n.vag;j.matrixAutoUpdate=!1;let xt=new ve,Ct=new ve;xt.makeTranslation(O,ht-k,0).multiply(Ct.makeRotationZ(-J)).multiply(Ct.makeRotationX(.09)).multiply(Ct.makeRotationY(-.3)).multiply(Ct.makeScale(W/Math.cos(.3),W/Math.cos(.3),W/Math.cos(.3))),j.matrix.copy(xt),j.matrixWorldNeedsUpdate=!0,o.left=0,o.right=nt,o.top=ht,o.bottom=0,o.near=-900,o.far=900,o.position.set(0,0,0),o.updateProjectionMatrix(),H.smuts=!0},punkt(O){let k=new N(...O).applyMatrix4(n.bil.body.matrixWorld).project(r);return p?[(k.x*.5+.5)*p.w,(.5-k.y*.5)*p.h]:[0,0]},steg(O){for(let k in F){let J=n.bil.oppet[k];if(J!==F[k]){let W=O*1.6,nt=F[k]>J?Math.min(1,J+W):Math.max(0,J-W);n.bil.oppet[k]=nt;let ht=Object.assign({},n.bil.oppet);for(let vt in ht)n.bil.oppet[vt]=ht[vt]>=1?1:ht[vt]*ht[vt]*(3-2*ht[vt]);n.bil.stall(),Object.assign(n.bil.oppet,ht),H.smuts=!0}}if(V>40&&n.bil.oppet.motor&&n.bil.flakt&&(n.bil.flakt.rotation.x-=O*Math.min(26,4+V/160),H.smuts=!0),H.smuts&&O>0&&(Ut.trog=(Ut.trog||0)*.97+(O>.04?.03:0),Ut.trog>.6&&(Ut.kval||0)<3&&(Ut.kval=(Ut.kval||0)+1,Ut.trog=0)),c&&u==="verk"){let k=c[0]-a,J=c[1]-l;if(Math.abs(k)+Math.abs(J)>.002){let W=Math.min(1,O*5);a+=k*W,l+=J*W,H.smuts=!0}}H.rita()},rita(){if(!H.smuts||!p||!f||s.isConnected===!1)return;H.smuts=!1;let O=Ut.kval||0,k=Math.min([u==="kor"?1.5:2,1.35,1,1][O],window.devicePixelRatio||1),J=Math.max(2,Math.round(p.w*k)),W=Math.max(2,Math.round(p.h*k)),nt=J+"x"+W;if(H.storlek!==nt&&(H.storlek=nt,i.setSize(J,W,!1),d.setSize(Math.ceil(J/2),Math.ceil(W/2)),y.value.set(J,W)),i.setViewport(0,0,J,W),u==="kor"){i.render(n.s,o);return}let ht=u==="tvatt"?0:a,vt=u==="tvatt"?.035:l,Jt=89*p.u*(u==="tvatt"?1:.94*(n.bil.zoom||1)),j=p.h/(2*Jt*Math.tan(r.fov*Math.PI/360));r.aspect=p.w/p.h,r.position.set(Math.sin(ht)*Math.cos(vt)*j,.5+Math.sin(vt)*j,Math.cos(ht)*Math.cos(vt)*j),r.lookAt(0,.5,0);let xt=u==="tvatt"?p.my:Math.min(p.my,p.h-Jt*(2.95*n.bil.mitt[1]*Math.sin(vt)+.26));if(r.setViewOffset(p.w,p.h,p.w/2-p.mx,p.h/2-(xt-.5*Jt),p.w,p.h),r.updateMatrixWorld(),S.visible&&O>2)i.setRenderTarget(d),i.clear(),i.setRenderTarget(null);else if(S.visible){let Ct=n.vag,kt=[S,n.sk,n.ne,...C],Tt=kt.map(Ot=>Ot.visible);kt.forEach(Ot=>{Ot.visible=!1}),Ct.scale.y=-1,i.setRenderTarget(d),i.setViewport(0,0,d.width,d.height),i.clear(),i.render(n.s,r),i.setRenderTarget(null),Ct.scale.y=1,kt.forEach((Ot,Le)=>{Ot.visible=Tt[Le]}),i.setViewport(0,0,J,W),M.value=1}i.render(n.s,r)},slut(){s.removeEventListener("pointerdown",R),window.removeEventListener("pointermove",U),window.removeEventListener("pointerup",G),window.removeEventListener("pointercancel",G),i.domElement.remove(),d.dispose(),Ut&&Ut.scen===H&&(Ut.scen=null)},info:()=>i.info.render};return Ut.scen=H,H},slut(){if(!Ut)return;let s=Ut.R;Ut.ko.length=0,cancelAnimationFrame(Ut.gar||0),Ut=null;try{s.dispose(),s.forceContextLoss()}catch{}}};window.BIL3D=Sp;window.HLK_THREE={Scene:Ni,PerspectiveCamera:en,WebGLRenderer:Tr,Color:Ht,Fog:jr,Mesh:K,Group:ut,BufferGeometry:Se,Float32BufferAttribute:Vt,MeshLambertMaterial:yo,MeshStandardMaterial:Mi,MeshBasicMaterial:un,ShaderMaterial:Ln,SphereGeometry:Je,CylinderGeometry:pe,ConeGeometry:Qn,TorusGeometry:me,BoxGeometry:mn,PlaneGeometry:In,CircleGeometry:Pn,IcosahedronGeometry:_o,ExtrudeGeometry:Mn,Shape:nn,Path:Fi,InstancedMesh:no,Object3D:Ze,Vector2:ot,Vector3:N,Euler:Kn,Quaternion:Jn,Raycaster:Ss,HemisphereLight:So,DirectionalLight:es,SpotLight:To,PointLight:ys,CanvasTexture:$e,Points:so,PointsMaterial:pr,LineSegments:io,LineBasicMaterial:fr,PMREMGenerator:os,TubeGeometry:dn,CatmullRomCurve3:rn,RoundedBoxGeometry:mc};})();
